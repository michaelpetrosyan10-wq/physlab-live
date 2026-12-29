/** The coach of "Real water". The model for all coaches is newtons-laws.ts. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num as plain, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "small-friction", habit: "limits", name: "A little friction can be left out",
    thinking: "Leaving out something tiny is a good habit, and it nearly always works. So with hardly any friction, water should behave almost like dry water, and the less friction it has, the closer it should get.",
    why: [
      "But the water still sticks to the wall, no matter how little friction it has, so the speed has to climb from zero to full somewhere. With less friction the layer where it climbs gets thinner, and the climb gets steeper. In that layer, friction counts as much as anything else.",
      "You can see it in a river. Water has very little friction, and there's a wild wake behind every stone. Honey is ten thousand times as viscous, and a slow stream of it closes quietly behind the stone.",
    ],
    fix: "Look for the place where the speed has to change quickly. There's always one next to a wall, and what starts there fills the wake.",
    always: "Less friction means a thinner layer and a wilder wake, never no wake.",
  },
  {
    id: "slips-along", habit: "everyday", name: "Water slips along the wall",
    thinking: "Water feels slippery, and everything seems to glide off a polished surface. So it's natural to think that water or air can slip past a smooth wall without holding on to it.",
    why: [
      "Look at the blades of a fan that has been running for weeks. They're covered with dust, even though they cut through the air all day. If the air slid along the blade it would sweep the dust off, but the air right at the blade goes around with it.",
      "Polishing doesn't help. The last layer of molecules sticks to every ordinary surface, rough or smooth.",
    ],
    fix: "Start every picture of a flow at the wall, and write \"speed zero\" there. If the wall moves, the fluid touching it moves along.",
    always: "At a wall, the fluid moves exactly as the wall does.",
  },
  {
    id: "sticky-or-quick", habit: "names", name: "Took the more viscous fluid for the quicker one",
    thinking: "Water is about fifty times as viscous as air. So it seems that water should be better at everything friction does, including passing motion on to its neighbors.",
    why: [
      "How hard a layer pulls is one thing, and how much mass the next layer has is another. A cubic meter of air has a mass of 1.2 kg, and a cubic meter of water has 1,000. So even the weak pull of the air gets its light neighbor moving sooner.",
      "It's like a small engine in a toy car and a big engine in a truck. The big one pulls harder, but the toy car may still get away first.",
    ],
    fix: "For a force, use η. For how fast motion spreads, use η divided by ρ, which is 1 mm² per second for water and 15 for air.",
    always: "Force goes with η. Spreading goes with η over ρ.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in proportion",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true so often that you used it here too, but this case isn't that simple. Most often there's a power or a root in the rule.",
    why: [
      "Try drinking a milkshake through a thin straw and then through a wide one. The wide one is only a little wider, but the drink comes much more easily. At twice the width you'd get sixteen times as much for the same effort.",
      "Or watch ink spread in still water. If it gets a little way in one minute, it needs four minutes to get twice as far, not two.",
    ],
    fix: "Before you scale anything, ask which power the rule has: radius to the fourth, distance as the square root of time, speed squared at a high Reynolds number.",
    always: "Name the power first, then scale.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stood out, and you went with it. Something else matters here too, and it's easy to miss because the question doesn't point to it.",
    why: [
      "Make a tube narrower. Everybody sees that there's less room, but the liquid that's left also runs closer to the walls, so it moves more slowly. Both effects cut the flow, and together they do far more than the smaller opening alone.",
      "A raindrop is like that too. A wider drop is heavier, but it also meets more air, and you can only tell which one wins if you count both.",
    ],
    fix: "Go through the formula letter by letter, and ask of each one whether it has changed.",
    always: "Always ask: what else changes along with it?",
  },
  {
    id: "coasts-on", habit: "everyday", name: "Things keep coasting when the push ends",
    thinking: "You push off from the wall of a pool and glide, and a boat keeps going when the motor stops. So it feels right that a quick, hard stroke gets you farther than a slow one, and that whatever is moving keeps going on its own.",
    why: [
      "Pull a spoon through cold honey and let go. It stops at once, because the friction is so much larger than anything its mass can do. For a bacterium, water is like that.",
      "A quick stroke does push harder there, but it's over sooner by the same factor. All that counts in the end is the path, and the path back undoes the path there.",
    ],
    fix: "Look at the Reynolds number first. If it's far below 1, forget about mass. Then speed doesn't matter, only the path.",
    always: "Far below R = 1 nothing coasts, and going back undoes going there.",
  },
  {
    id: "wrong-drag-rule", habit: "limits", name: "Used the drag rule for the other case",
    thinking: "There are two rules for drag. In one it grows with the speed, in the other with the speed squared. Both are right, each in its own range, and you took the one that belongs to the other range.",
    why: [
      "Fog, dust, and a ball in honey live where only friction counts. Their drag is 6 π η a v, so twice the speed means twice the drag.",
      "A flagpole, a car, and you on a bicycle live where the stream breaks up into whirls. There the drag is ½ C ρ V² times the area, so twice the speed means four times the drag. If a cyclist could use the first rule, going fast would be far too easy.",
    ],
    fix: "Work out or estimate the Reynolds number. Below 1, use Stokes. Above about 1,000, use speed squared with the drag coefficient C.",
    always: "First ask how large R is, then choose the rule.",
  },
  {
    id: "formula-slipped", habit: "sums", name: "One piece of the rule slipped",
    thinking: "You had the right idea, but one piece slipped. A factor got lost or came in twice, something that belongs on the bottom ended up on top, or two numbers were combined the wrong way.",
    why: [
      "An extreme case will show it. Make a film of oil a thousand times thinner, and the plate must get much harder to pull, not easier. If your rule says the opposite, it's upside down.",
      "You can test the Reynolds number the same way. Honey is very viscous and flows quietly, so its number has to be small, and that means η belongs on the bottom.",
    ],
    fix: "Say the rule in words first: does more of this give more or less of that? Then put in the numbers.",
    always: "Make one thing huge and see if the answer goes the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true. But it's a number from partway through, or it has a different unit than the question wants, or it answers a question right next to this one. It feels like the answer because it took some work to get there.",
    why: [
      "The pull on one square meter isn't the force on the plate yet, and how many times faster something goes isn't its speed yet.",
      "The units give it away. If a question wants newtons, newtons per square meter can't be the answer, and if it wants seconds, \"25 times\" can't be.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "units-slipped", habit: "units", name: "Mixed up meters and millimeters",
    thinking: "We think of thin things in millimeters or centimeters, but the formulas work in meters. It's easy to forget to convert, on the way in or on the way out.",
    why: [
      "A film of oil that's 1 mm thick is 0.001 m thick. If you put in 1, you've calculated a film as thick as a door is wide.",
      "The result usually gives it away. A wire that hums with half a whirl a second makes no sound at all, and it's hard to believe that a plate on oil slides under the weight of a hair.",
    ],
    fix: "Rewrite every length in meters before you touch the formula: 1 mm is 0.001 m, 1 cm is 0.01 m, and 1 cm² is 0.0001 m². What comes out is in meters too, so convert it to the unit the question wants.",
    always: "Convert to meters first, and at the end to the unit you're asked for.",
  },
  {
    id: "only-faster", habit: "change", name: "Faster is the same, only faster",
    thinking: "Open a tap further and more water comes. So when the speed goes up, it seems that everything just happens faster while the picture stays the same.",
    why: [
      "Blow out a candle in a still room and watch the smoke. It rises as a smooth thread, speeds up, and then at some height it breaks up into curls. It's the same smoke, but not the same picture.",
      "Friction keeps a flow orderly, and the mass of the moving fluid breaks it up. The faster it goes, the more the mass wins, and every so often a new pattern appears.",
    ],
    fix: "When the speed goes up, work out the Reynolds number. If it has passed one of the limits, expect a new picture.",
    always: "A new Reynolds number can mean a new picture.",
  },
  {
    id: "one-switch", habit: "picture", name: "Smooth or wild, with nothing in between",
    thinking: "In a pipe the flow is smooth at first, and then rather suddenly it's wild. So it's natural to expect a single switch like that everywhere.",
    why: [
      "Behind a post it happens in stages. First the water closes smoothly, then two whirls sit still behind it, and then the whirls leave one by one, left and right, in a street as regular as a zipper. Only after that does it get ragged.",
      "You can see the middle stages from space. Behind mountainous islands, the clouds line up in neat rows of whirls that are neither smooth nor wild.",
    ],
    fix: "Ask what comes in between. For a post, the changes come at about 5, 50, and a few hundred.",
    always: "Between smooth and wild there are often several orderly stages.",
  },
  {
    id: "no-throw", habit: "part", name: "Forgot that circling fluid gets thrown outward",
    thinking: "For friction, only one thing counts: how fast the two walls slide past each other. So it seems to make no difference which cylinder turns, or you picked the one that's easier to turn.",
    why: [
      "Anything that goes around in a circle has to be held in, or it flies off. In a fluid the pressure does that, and at each place it's just enough for the speed the fluid has there.",
      "If you turn the inner cylinder, the fast fluid is on the inside. A bit of it that strays outward is too fast for its new place, so it gets thrown out even farther. If you turn the outer one, a bit that strays outward is too slow and gets pushed back. The sliding is the same, but what happens isn't.",
    ],
    fix: "Imagine a small bit straying outward. It keeps its speed × distance. Is it faster or slower than the fluid that belongs there?",
    always: "Fast fluid on the inside gets thrown out. Fast fluid on the outside stays put.",
  },
  {
    id: "side-effect", habit: "cause", name: "Took something small for the reason",
    thinking: "What you named is really there, or at least it sounds like it could be, so it's tempting to take it for the reason. But it's far too small, or it works in the other direction.",
    why: [
      "The dimples of a golf ball take away about a hundredth of its mass, but they cut its drag in half. The first can't explain the second. Besides, the same air would slow a lighter ball more, not less.",
      "This happens all over physics. There are always ten true things to say about a situation, and only one or two are big enough to matter.",
    ],
    fix: "Ask how big the effect is and which way it works. Would it be enough by itself?",
    always: "Ask of every reason: is it big enough, and does it point the right way?",
  },
  {
    id: "drag-is-rubbing", habit: "cause", name: "Drag comes from rubbing along the surface",
    thinking: "Friction is rubbing, and air rubs along everything that moves through it. So a smoother or smaller surface seems like the way to get less drag. For a slow ball in honey, that's nearly right.",
    why: [
      "Hold a flat board into the wind, first edge-on and then face-on. The surface is the same both times, but the second push is far larger, because a wide wake opens up behind the board.",
      "At a high Reynolds number most of the drag comes from that: high pressure in front and low pressure in the wake. A little more rubbing can even lower the drag, if it makes the wake narrower.",
    ],
    fix: "Ask how wide the wake is. That decides most of the drag on cars, balls, posts, and people.",
    always: "Look behind the body: a wide wake means a large drag.",
  },
  {
    id: "width-for-radius", habit: "reading", name: "Took the width for the radius",
    thinking: "One of these lengths goes across the whole circle and the other only halfway, and it's easy to put one in where the formula wants the other.",
    why: [
      "A tube that's 2 mm wide has a radius of 1 mm. Usually that slip costs you a factor of 2, but in the rule for pipes the radius counts four times, so there it costs a factor of 16.",
      "It happens the other way around too. The Reynolds number of a post uses its whole width D, not its radius.",
    ],
    fix: "Draw the circle and mark the length the formula means. The width goes from wall to wall, the radius from the middle to the wall.",
    always: "Before you use a formula for a circle, ask: radius or width?",
  },
];

/** The tests in this file go a different way than the formulas: they stack thin layers, add up shells, or count time. */
const PI = Math.PI;
/** Thin films and sticky fluids: 0.0005 and 0.000018 are easier to read than powers, and safe below a line. Longer ones stay powers of ten. */
const num = (x: number, digits = 3): string => (Math.abs(x) < 1e-3 && Math.abs(x) >= 1e-6 && Math.abs(round(x, 2) - x) < 1e-9 * Math.abs(x) ? round(x, 2).toFixed(8).replace(/0+$/, "").replace("-", "−") : plain(x, digits));
/** Below a line a power of ten needs a bracket. */
const under = (x: number, digits = 3): string => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
/** Sum over many thin layers of the pull, divided by the stickiness of each. That is how much the speed grows from bottom to top. */
const gain = (pull: number, layers: readonly (readonly [number, number])[]) => layers.reduce((v, [eta, d]) => v + area(() => pull / eta, 0, d, 100), 0);
/** What a tube pours out in a second. The speed is added up from the wall inward, and the flow ring by ring. */
function poured(P: number, R: number, eta: number, L: number) {
  const n = 1500, dr = R / n;
  let v = 0, Q = 0;
  for (let i = n - 1; i >= 0; i--) { const r = (i + 0.5) * dr, steep = (P * r) / (2 * eta * L); v += (steep * dr) / 2; Q += 2 * PI * r * dr * v; v += (steep * dr) / 2; }
  return Q;
}
/** Speed at r in a tube, added up from the wall inward. */
const inTube = (P: number, R: number, eta: number, L: number, r: number) => area((q) => (P * q) / (2 * eta * L), r, R, 500);
/** How long motion needs to soak in to a depth: each further step takes longer, in step with the depth already reached. In s, with mm²/s and mm. */
const soakTime = (nu: number, depth: number) => area((s) => (2 * s) / nu, 0, depth, 500);
/** The Reynolds number as a ratio of two times: how long turning needs to soak through the body, and how long the stream needs to pass it. */
const reynolds = (rho: number, V: number, D: number, eta: number) => (D * D) / (eta / rho) / (D / V);
/** Stokes's drag, added up over the skin of the ball: the pressure and the friction on each ring. */
const syrupDrag = (eta: number, a: number, v: number) => area((n) => 2 * PI * a * a * (((3 * eta * v) / (2 * a)) * n * n + ((3 * eta * v) / (2 * a)) * (1 - n * n)), -1, 1, 400);

const STICKY = [["olive oil", 0.1], ["machine oil", 0.2], ["glycerin", 1.5], ["syrup", 2], ["honey", 10], ["water", 0.001]] as const;
const PLATES = [["A glass plate", [0.01, 0.02, 0.04, 0.05]], ["A flat metal plate", [0.02, 0.05, 0.1, 0.2]], ["A flat board", [0.1, 0.2, 0.3, 0.5]], ["A tile", [0.01, 0.04, 0.09]]] as const;

function sliding(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [liquid, eta] = r.pick(STICKY), [plate, sizes] = r.pick(PLATES), A = r.pick(sizes), v = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), d = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), F = (eta * A * v) / (d / 1000);
    if (F < 0.02 || F > 90 || Math.abs(round(F, 4) - F) > 1e-9) return null;
    if (r.chance(0.65)) return {
      question: `${plate} of ${num(A)} m² slides at ${num(v)} m/s on a film of ${liquid} ${num(d)} mm thick. For ${liquid}, η = ${num(eta)} Pa·s. How hard do you have to pull?`,
      right: { value: F, why: `F = η A v / d = ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d / 1000)} = ${num(F)} N.` },
      wrong: [
        { value: F / 1000, why: `The film is ${num(d)} mm thick, which is ${num(d / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under(d)} = ${num(F / 1000)}`] },
        { value: F / A, why: "That's the pull on one square meter. Now multiply it by the area of the plate.", mistake: "stopped-early", work: [`${num(eta)} × ${num(v)} / ${under(d / 1000)} = ${num(F / A)} Pa`] },
        { value: (eta * A) / (d / 1000), why: "You left out the speed. When you pull faster, the layers slide over each other faster and hold back more.", mistake: "one-part-only", work: [`${num(eta)} × ${num(A)} / ${under(d / 1000)} = ${num((eta * A) / (d / 1000))}`] },
        { value: (eta * A * v * d) / 1000, why: "You multiplied by the thickness. But a thicker film makes it easier, so the thickness goes on the bottom.", mistake: "formula-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} × ${num(d / 1000)} = ${num((eta * A * v * d) / 1000)}`] },
      ],
      typed: { unit: "N", hint: "The pull on each square meter is η times how much the speed changes per meter upward. Watch the millimeters." },
      solution: [`The ${liquid} touching the table is at rest, and the ${liquid} touching the plate moves at ${num(v)} m/s. Between them there's ${num(d)} mm, or ${num(d / 1000)} m.`, `So the speed changes by ${num(v)} / ${under(d / 1000)} = ${num(v / (d / 1000))} m/s for each meter up.`, `Multiply by η to get the pull on each square meter: ${num(eta)} × ${num(v / (d / 1000))} = ${num(F / A)} Pa.`, `The plate has an area of ${num(A)} m², so F = ${num(F / A)} × ${num(A)} = ${num(F)} N.`],
      sense: `That's about the weight of ${F < 9 ? `${num(F * 100, 2)} grams` : `${num(F / 10, 2)} kg`}.${eta === 0.001 ? " A plate slides very easily on water." : ` On a film of water it would be ${num(eta / 0.001)} times easier.`}`,
      proof: () => A * solve((p) => gain(p, [[eta, d / 1000]]) - v, 0, 1e5),
    };
    return {
      question: `${plate} of ${num(A)} m² slides on a film of an unknown liquid, ${num(d)} mm thick. It takes a pull of ${num(F)} N to move it at ${num(v)} m/s. What is the viscosity η of the liquid?`,
      right: { value: eta, why: `η = F d / (A v) = ${num(F)} × ${num(d / 1000)} / (${num(A)} × ${num(v)}) = ${num(eta)} Pa·s.` },
      wrong: [
        { value: eta * 1000, why: `${num(d)} mm is ${num(d / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`${num(F)} × ${num(d)} / (${num(A)} × ${num(v)}) = ${num(eta * 1000)}`] },
        { value: (F * d) / 1000 / v, why: "You left out the area. What counts is the pull on one square meter.", mistake: "one-part-only", work: [`${num(F)} × ${num(d / 1000)} / ${under(v)} = ${num((F * d) / 1000 / v)}`] },
        { value: F / A, why: "That's the pull on each square meter. Now divide it by how much the speed changes per meter.", mistake: "stopped-early", work: [`${num(F)} / ${under(A)} = ${num(F / A)} Pa`] },
        { value: 1 / eta, why: "Your fraction is upside down. A more viscous liquid needs a harder pull.", mistake: "formula-slipped", work: [`${num(A)} × ${num(v)} / (${num(F)} × ${num(d / 1000)}) = ${num(1 / eta)}`] },
      ],
      typed: { unit: "Pa·s", hint: "The pull on each square meter is η × speed / thickness. Solve that for η." },
      solution: [`The pull on each square meter is ${num(F)} / ${under(A)} = ${num(F / A)} Pa.`, `The speed changes by ${num(v)} m/s over ${num(d / 1000)} m, which is ${num(v / (d / 1000))} m/s per meter.`, `η is the pull divided by that: ${num(F / A)} / ${under(v / (d / 1000))} = ${num(eta)} Pa·s.`],
      sense: `Water has 0.001, olive oil 0.1, and honey about 10, so this could be ${liquid}.`,
      proof: () => 1 / solve((q) => gain(F / A, [[1 / q, d / 1000]]) - v, 1e-6, 1e5),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const k = r.pick([2, 3, 4, 5]), m = r.pick([2, 3, 4, 5]), heat = r.chance(0.5), thin = r.chance(0.6), F0 = r.pick([2, 3, 4, 5, 6, 8, 10]), v0 = r.pick([0.1, 0.2, 0.5]), film = thin ? m : 1 / m, f = heat ? k * k * film : k * film, base = heat ? F0 * v0 : F0, times = (n: number) => (n === 2 ? "twice" : `${n} times`), out = base * f;
      if (Math.abs(round(out, 4) - out) > 1e-9 || Math.abs(f - 1) < 0.1 || Math.abs(k * film - 1) < 0.1) return null;
      return {
        question: `It takes a pull of ${F0} N to slide a plate over a film of oil at ${num(v0)} m/s${heat ? `, and that heats the oil with ${num(base)} ${base === 1 ? "watt" : "watts"}` : ""}. Now you slide it ${times(k)} as fast, over a film that's ${thin ? (m === 2 ? "half as thick" : `only 1/${m} as thick`) : `${times(m)} as thick`}. ${heat ? "How many watts heat the oil now?" : "How hard do you have to pull now?"}`,
        right: { value: out, why: heat ? `The pull is now ${k} × ${thin ? m : `1/${m}`} = ${num(k * film)} times what it was. Watts are pull × speed, and the speed is ${k} times as large too: ${num(f)} × ${num(base)} = ${num(out)} W.` : `The pull goes as speed over thickness, so it's now ${k} × ${thin ? m : `1/${m}`} = ${num(f)} times what it was. That's ${num(out)} N.` },
        wrong: [
          ...(heat ? [{ value: base * k * film, why: `You counted only how the pull changes. But the plate also moves ${times(k)} as far each second, and that brings in the speed once more.`, mistake: "one-part-only", work: [`${num(k * film)} × ${num(base)} = ${num(base * k * film)} W`] }] : [{ value: base * k * k * film, why: "Between sliding layers, the pull goes as the speed, not its square. There are no whirls here.", mistake: "wrong-drag-rule", work: [`${k}² × ${thin ? m : `1/${m}`} × ${F0} = ${num(base * k * k * film)} N`] }]),
          { value: base * (heat ? k * k : k), why: "You counted only the speed, but the thickness of the film has changed too.", mistake: "one-part-only", work: [`${heat ? `${k}²` : k} × ${num(base)} = ${num(base * (heat ? k * k : k))}`] },
          { value: (base * (heat ? k * k : k)) / film, why: `You have the thickness upside down. A ${thin ? "thinner film makes it harder" : "thicker film makes it easier"}.`, mistake: "formula-slipped", work: [`${heat ? `${k}²` : k} ${thin ? "/" : "×"} ${m} × ${num(base)} = ${num((base * (heat ? k * k : k)) / film)}`] },
        ],
        typed: { unit: heat ? "W" : "N", hint: heat ? "Watts are force times speed. How does each of the two change?" : "The pull goes as speed divided by thickness. How does each of the two change?" },
        solution: ["The pull is F = η A v / d. The liquid and the plate stay the same, so look at v and d.", `The speed makes the pull ${k} times as large, and the ${thin ? "thinner" : "thicker"} film ${thin ? `${m} times as large again` : `${m} times smaller`}. So the pull is ${num(F0 * k * film)} N.`, ...(heat ? [`The work done each second is force × speed: ${num(F0 * k * film)} N × ${num(v0 * k)} m/s = ${num(out)} W.`] : [`Together that's ${k} ${thin ? "×" : "/"} ${m} = ${num(f)} times ${F0} N.`]), heat ? "All of that work ends up as heat in the oil." : "No whirls form in such a thin film, so nothing goes as the speed squared."],
        sense: heat ? "That's why a fast bearing gets hot and its oil has to be cooled." : `Speed and thickness matter only as speed / thickness, which is how steeply the speed changes.`,
        proof: () => { const slope0 = v0 / 0.001, eta = F0 / slope0, d2 = 0.001 / film, F = solve((q) => gain(q, [[eta, d2]]) - v0 * k, 0, 1e4); return heat ? F * v0 * k : F; },
      };
    }
    const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), L = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([0.1, 0.2, 0.25, 0.5]), n = r.pick([5, 10, 20, 25, 30, 50]), eta = r.pick([0.05, 0.1, 0.2]), v = (2 * PI * a * n) / 100, pull = (eta * v) / (d / 1000), A = (2 * PI * a * L) / 1e4, F = pull * A, T = (F * a) / 100;
    if (T < 0.02 || T > 20) return null;
    return {
      question: `A steel shaft with a radius of ${num(a)} cm turns ${n} times a second in a sleeve ${L} cm long. The ${num(d)} mm gap between them is filled with oil, η = ${num(eta)} Pa·s. How large is the twist, in newton meters, that the oil puts on the shaft?`,
      right: { value: T, why: `The surface of the shaft moves at ${num(v)} m/s, so the oil pulls with ${num(pull, 4)} Pa on ${num(A, 4)} m². That's ${num(F)} N, acting ${num(a / 100)} m from the axis: ${num(T)} N·m.` },
      wrong: [
        { value: F, why: "That's the force along the surface, in newtons. The twist is force times the distance from the axis.", mistake: "stopped-early", work: [`${num(pull, 4)} × ${num(A, 4)} = ${num(F)} N`] },
        { value: T / (2 * PI), why: "In one turn, a point on the surface travels 2 π a, not a.", mistake: "formula-slipped", work: [`v = ${num(a / 100)} × ${n} = ${num((a * n) / 100)} m/s`, `The rest as before: ${num(T / (2 * PI))} N·m`] },
        { value: T / 1000, why: `The gap is ${num(d)} mm, which is ${num(d / 1000)} m.`, mistake: "units-slipped", work: [`${num(eta)} × ${num(v)} / ${under(d)} = ${num(pull / 1000)}`, `The rest as before: ${num(T / 1000)}`] },
        { value: 8 * T, why: "You took the radius for the width and doubled it. It comes in three times: in the speed, in the area, and in the distance from the axis.", mistake: "width-for-radius", work: [`With ${num(2 * a)} cm: 2 × 2 × 2 = 8 times as much, ${num(8 * T)} N·m`] },
      ],
      typed: { unit: "N·m", hint: "Imagine the oil film rolled out flat. How fast does the surface of the shaft move, and how large is it? The twist is force times radius." },
      solution: [`The gap is thin, so we can think of the film as rolled out flat. The surface of the shaft moves at 2 π × ${num(a / 100)} × ${n} = ${num(v, 4)} m/s.`, `Pull on each square meter: η v / d = ${num(eta)} × ${num(v, 4)} / ${under(d / 1000)} = ${num(pull, 4)} Pa.`, `Area: 2 π × ${num(a / 100)} × ${num(L / 100)} = ${num(A, 4)} m². So the force along the surface is ${num(F)} N.`, `Twist: force × radius = ${num(F)} × ${num(a / 100)} = ${num(T)} N·m.`],
      sense: `Multiply the twist by the turning rate and you get ${num(T * 2 * PI * n)} W, all of which heats the oil.`,
      // The two cylinders again, with a gap ten thousand times thinner, so that its bend does not matter. The twist goes as one over the gap.
      proof: () => { const R = a / 100, small = d / 1e7; return (2 * PI * n) / area((q) => 1 / (2 * PI * eta * (L / 100) * q ** 3), R, R + small, 200) / 1e4; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [[one, e1], [two, e2]] = r.pick([[["honey", 10], ["olive oil", 0.1]], [["glycerin", 1.5], ["olive oil", 0.1]], [["syrup", 2], ["machine oil", 0.2]], [["honey", 10], ["machine oil", 0.2]]] as const), d1 = r.pick([1, 2, 3, 4, 5]), d2 = r.pick([0.5, 1, 2]), v = r.pick([0.01, 0.02, 0.05, 0.1]), s1 = d1 / 1000 / e1, s2 = d2 / 1000 / e2, pull = v / (s1 + s2), u = pull * s1, ask = r.chance(0.5);
    // The runny film on top must really do most of the sliding, for that is what the texts say.
    if ((ask && u * 1000 < 0.05) || s2 < 3 * s1) return null;
    const wrongSum = v * (1 / s1 + 1 / s2), mean = ((e1 + e2) / 2) * (v / ((d1 + d2) / 1000));
    return {
      question: `A film of ${one} ${num(d1)} mm thick (η = ${num(e1)} Pa·s) lies on a table, with a film of ${two} ${num(d2)} mm thick (η = ${num(e2)} Pa·s) on top of it. A plate on top of both is pulled steadily at ${num(v * 100)} cm/s. ${ask ? "How fast, in millimeters per second, does the liquid move where the two films meet?" : "How large is the pull on each square meter of the plate?"}`,
      right: { value: ask ? u * 1000 : pull, why: ask ? `Both films feel the same pull, ${num(pull)} Pa. Across the ${one}, that adds a speed of ${num(pull)} × ${num(d1 / 1000)} / ${under(e1)} = ${num(u, 4)} m/s, or ${num(u * 1000)} mm/s.` : `Both films feel the same pull p, and the speeds it makes add up: p × (${num(d1 / 1000)} / ${under(e1)} + ${num(d2 / 1000)} / ${under(e2)}) = ${num(v)}. So p = ${num(pull)} Pa.` },
      wrong: ask
        ? [
          { value: ((v * d1) / (d1 + d2)) * 1000, why: `You let the speed grow evenly through both films. But the ${one} is more viscous, so its layers slide less over each other.`, mistake: "grows-evenly", work: [`${num(v * 1000)} × ${num(d1)} / ${under(d1 + d2)} = ${num(((v * d1) / (d1 + d2)) * 1000)} mm/s`] },
          { value: (v - u) * 1000, why: `That's how much the speed grows inside the ${two}. Where the films meet, the liquid has only the speed gained in the ${one} below.`, mistake: "stopped-early", work: [`${num(v * 1000)} − ${num(u * 1000)} = ${num((v - u) * 1000)} mm/s`] },
          { value: v * 1000, why: `That's the speed of the plate. On the way down through the ${two} most of it is lost.`, mistake: "one-part-only", work: [`${num(v * 100)} cm/s = ${num(v * 1000)} mm/s`] },
        ]
        : [
          { value: wrongSum, why: "You gave each film the whole speed and added the pulls. But the films share the speed, and the pull is the same in both.", mistake: "formula-slipped", work: [`${num(e1)} × ${num(v)} / ${under(d1 / 1000)} + ${num(e2)} × ${num(v)} / ${under(d2 / 1000)} = ${num(wrongSum)} Pa`] },
          { value: mean, why: "You averaged the two viscosities. But the film that slides more easily takes most of the speed, so it counts for more.", mistake: "formula-slipped", work: [`${num((e1 + e2) / 2)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(mean)} Pa`] },
          { value: v / s2, why: `You counted only the ${two}. A small part of the speed is gained in the ${one}, so the pull is a bit less.`, mistake: "one-part-only", work: [`${num(e2)} × ${num(v)} / ${under(d2 / 1000)} = ${num(v / s2)} Pa`] },
          { value: v / s1, why: `You counted only the ${one}. The ${two} on top slides much more easily.`, mistake: "one-part-only", work: [`${num(e1)} × ${num(v)} / ${under(d1 / 1000)} = ${num(v / s1)} Pa`] },
        ],
      typed: { unit: ask ? "mm/s" : "Pa", hint: "Each layer passes on exactly what it gets. So which is the same in both films, the pull or the speed?" },
      solution: ["No layer is speeding up, so each one passes on exactly the pull it gets. That means the pull p on each square meter is the same in both films.", `In the ${one} the speed grows by p × ${num(d1 / 1000)} / ${under(e1)}, in the ${two} by p × ${num(d2 / 1000)} / ${under(e2)}.`, `Together that has to make ${num(v)} m/s. So p × ${num(s1 + s2)} = ${num(v)}, and p = ${num(pull)} Pa.`, ...(ask ? [`Where they meet, only the ${one} below has added its share: ${num(pull)} × ${num(s1)} = ${num(u, 4)} m/s, or ${num(u * 1000)} mm/s.`] : [`Both films slide under this one pull.`])],
      sense: `The ${two} is ${num(e1 / e2)} times less viscous, so most of the sliding happens there. That's why a drop of oil helps so much.`,
      proof: () => { const p = solve((q) => gain(q, [[e1, d1 / 1000], [e2, d2 / 1000]]) - v, 0, 1e5); return ask ? gain(p, [[e1, d1 / 1000]]) * 1000 : p; },
    };
  }
  if (kind === 1) {
    const [liquid, eta] = r.pick([["olive oil", 0.1], ["machine oil", 0.2], ["glycerin", 1.5], ["honey", 10]] as const), A = r.pick([0.01, 0.02, 0.03, 0.05]), v = r.pick([0.02, 0.05, 0.1, 0.2]), [d1, d2] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [2, 6], [3, 6], [2, 2], [1, 1], [3, 3]] as const), F1 = (eta * A * v) / (d1 / 1000), F2 = (eta * A * v) / (d2 / 1000), F = F1 + F2, all = (eta * A * v) / ((d1 + d2) / 1000);
    if (F > 60 || F < 0.05) return null;
    return {
      question: `A thin metal sheet is pulled lengthwise through a narrow slot filled with ${liquid}, η = ${num(eta)} Pa·s. ${d1 === d2 ? `On each side of the sheet there's a ${d1} mm layer of ${liquid}` : `The layer of ${liquid} is ${d1} mm thick on one side and ${d2} mm on the other`}, and the walls of the slot stand still. ${num(A)} m² of the sheet is in the slot. How hard do you have to pull to move it at ${num(v)} m/s?`,
      right: { value: F, why: `Each side holds it back with η A v / d, which is ${num(F1)} N and ${num(F2)} N. Together that's ${num(F)} N.` },
      wrong: [
        { value: F1, why: "That's only one side. The liquid on the other side holds the sheet back too.", mistake: "one-part-only", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under(d1 / 1000)} = ${num(F1)} N`] },
        { value: all, why: "You added the two gaps as if the films lay on top of each other. But the sheet slides on both at once, so it's the forces that add up.", mistake: "formula-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(all)} N`] },
        { value: 2 * all, why: "You remembered both sides, but you gave each of them both gaps. Each side has its own.", mistake: "formula-slipped", work: [`2 × ${num(eta)} × ${num(A)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(2 * all)} N`] },
        { value: F / 1000, why: "The gaps are in millimeters, so convert them to meters first.", mistake: "units-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} × (1/${d1} + 1/${d2}) = ${num(F / 1000)}`] },
      ],
      typed: { unit: "N", hint: "The sheet has two sides. Work out how hard each of them is held back." },
      solution: ["The sheet has two sides, and the liquid sticks to both.", `One side: ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d1 / 1000)} = ${num(F1)} N.`, `Other side: ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d2 / 1000)} = ${num(F2)} N.`, `Both hold it back at once: ${num(F1)} + ${num(F2)} = ${num(F)} N.`],
      sense: d1 === d2 ? "The two sides are the same, so it's twice the pull of one." : "The narrower side holds it back more, so most of the force comes from there.",
      proof: () => A * (solve((q) => gain(q, [[eta, d1 / 1000]]) - v, 0, 1e5) + solve((q) => gain(q, [[eta, d2 / 1000]]) - v, 0, 1e5)),
    };
  }
  const [liquid, eta] = r.pick([["olive oil", 0.1], ["machine oil", 0.2], ["glycerin", 1.5], ["syrup", 2]] as const), [a, b] = r.pick([[2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6], [5, 6]] as const), L = r.pick([5, 8, 10, 12, 15]), w = r.pick([2, 3, 4, 5, 6, 8, 10]), A = a / 100, B = b / 100, T = (4 * PI * eta * (L / 100) * w * A * A * B * B) / (B * B - A * A), flat = (2 * PI * A * (L / 100) * eta * w * B * A) / (B - A);
  return {
    question: `Two upright cylinders stand one inside the other, with radii of ${a} cm and ${b} cm. The gap is filled with ${liquid}, η = ${num(eta)} Pa·s, to a height of ${L} cm. The outer one turns at ${w} radians per second. How large is the twist on the inner one, in thousandths of a newton meter? The twist is T = 4 π η L ω a² b² / (b² − a²).`,
    right: { value: T * 1000, why: `In meters: 4 π × ${num(eta)} × ${num(L / 100)} × ${w} × ${num(A)}² × ${num(B)}² / (${num(B)}² − ${num(A)}²) = ${num(T)} N·m, or ${num(T * 1000)} thousandths.` },
    wrong: [
      { value: flat * 1000, why: "You rolled the gap out flat, as if it were a thin film. But this gap is wide, and the shells farther out are larger, so the sliding isn't the same everywhere.", mistake: "one-part-only", work: [`2 π a L × η ω b / (b − a) × a = ${num(flat)} N·m = ${num(flat * 1000)} thousandths`] },
      { value: (T * 1000 * (B * B - A * A)) / (B - A) ** 2, why: `You squared the difference of the radii. The rule wants the difference of the squares, ${b * b} − ${a * a}, not ${b - a}².`, mistake: "formula-slipped", work: [`(${num(B)} − ${num(A)})² = ${num((B - A) ** 2)} on the bottom`, `That gives ${num((T * 1000 * (B * B - A * A)) / (B - A) ** 2)} thousandths`] },
      { value: 4 * T * 1000, why: "You doubled the radii, but the formula already wants radii.", mistake: "width-for-radius", work: [`With ${2 * a} and ${2 * b} cm: 4 times as much, ${num(4 * T * 1000)} thousandths`] },
      { value: (T * 1000) / (2 * PI), why: "ω is already in radians per second. You treated it as turns per second, or lost a 2 π along the way.", mistake: "formula-slipped", work: [`${num(T * 1000)} / (2 π) = ${num((T * 1000) / (2 * PI))}`] },
    ],
    typed: { unit: "thousandths of a N·m", hint: "Convert all lengths to meters. Then work out the top and the bottom of the fraction separately." },
    solution: ["Each shell of liquid passes on exactly the twist it gets. Adding up all the shells from a to b gave us T = 4 π η L ω a² b² / (b² − a²).", `The top: 4 π × ${num(eta)} × ${num(L / 100)} × ${w} × ${num(A * A)} × ${num(B * B)} = ${num(4 * PI * eta * (L / 100) * w * A * A * B * B)}.`, `The bottom: ${num(B * B)} − ${num(A * A)} = ${num(B * B - A * A)}.`, `T = ${num(T)} N·m, or ${num(T * 1000)} thousandths of a newton meter.`],
    sense: `You'd get the same twist by hanging ${num((T / A) * 100, 2)} grams on a thread wound around the inner cylinder.`,
    proof: () => 1000 / (area((q) => 1 / (2 * PI * eta * (L / 100) * q ** 3), A, B, 4000) / w),
  };
}

/** Tubes with the most that runs through them quietly, in cm³ per second. */
const TUBES = [["an artery", "blood", 60], ["a drinking straw", "juice", 12], ["a fuel line", "gasoline", 16], ["a drip line in a hospital", "salt water", 4], ["a glass tube", "water", 10], ["an oil pipe", "oil", 1700]] as const;

function narrowPipes(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [tube, liquid, most] = r.pick(TUBES), k = r.pick([2, 3, 1.5, 4, 1.2]), wider = r.chance(0.4), byWidth = r.chance(0.5), Q = r.pick([0.1, 0.2, 0.5, 1, 1.6, 2, 3, 3.2, 4, 5, 8, 8.1, 10, 16, 20, 32, 40, 80, 100]), f = wider ? k ** 4 : 1 / k ** 4, out = Q * f, word = byWidth ? "width" : "radius";
    if (Math.max(Q, out) > most || Math.max(Q, out) < most / 100) return null;
    const change = wider ? `${num(k)} times as large` : k === 2 ? "half as large" : k === 1.5 ? "two thirds as large" : k === 1.2 ? "only five sixths as large" : `only 1/${num(k)} as large`;
    return {
      question: `Each second, ${num(Q)} cm³ of ${liquid} flows smoothly through ${tube}. ${wider ? "Another one" : "A narrower one"} has the same length and the same push, but its ${word} is ${change}. How many cm³ flow through that one each second?`,
      right: { value: out, why: `The flow goes as the fourth power of the ${word}, and ${num(k)}⁴ = ${num(k ** 4)}. So it's ${num(Q)} ${wider ? "×" : "/"} ${num(k ** 4)} = ${num(out)} cm³.` },
      wrong: [
        { value: wider ? Q * k * k : Q / (k * k), why: "You counted only the opening. But the liquid's distance from the walls changes too, and that changes how fast it moves.", mistake: "one-part-only", work: [`${num(k)}² = ${num(k * k)}`, `${num(Q)} ${wider ? "×" : "/"} ${num(k * k)} = ${num(wider ? Q * k * k : Q / (k * k))} cm³`] },
        { value: wider ? Q * k : Q / k, why: `You let the flow grow in proportion to the ${word}. It goes as the fourth power.`, mistake: "grows-evenly", work: [`${num(Q)} ${wider ? "×" : "/"} ${num(k)} = ${num(wider ? Q * k : Q / k)} cm³`] },
        { value: Q / f, why: `It's the other way around. A ${wider ? "wider" : "narrower"} tube lets ${wider ? "more" : "less"} through.`, mistake: "formula-slipped", work: [`${num(Q)} ${wider ? "/" : "×"} ${num(k ** 4)} = ${num(Q / f)} cm³`] },
        ...(byWidth ? [{ value: wider ? (Q * k ** 4) / 16 : Q / k ** 4 / 16, why: "You turned the width into a radius and divided by 2 four times. But you're comparing two widths, so only the ratio counts.", mistake: "width-for-radius", work: [`${num(out)} / 16 = ${num(out / 16)} cm³`] }] : []),
      ],
      typed: { unit: "cm³", hint: "How does the opening change? And how does the speed change, now that the walls are closer or farther away?" },
      solution: [`The ${word} is ${num(k)} times ${wider ? "larger" : "smaller"}. The opening goes as its square, which gives us one factor of ${num(k)}² = ${num(k * k)}.`, `The speed in the middle goes as the square too, because the middle is ${wider ? "farther from" : "closer to"} the walls. That's ${num(k * k)} once more.`, `Together that's ${num(k * k)} × ${num(k * k)} = ${num(k ** 4)}. So ${num(Q)} ${wider ? "×" : "/"} ${num(k ** 4)} = ${num(out)} cm³ each second.`],
      sense: wider ? "A little more width does more than a lot more push." : tube.includes("artery") ? "That's why a clogged artery is so dangerous long before it closes." : "A tube that looks only a little narrower can let far less through.",
      proof: () => { const R = 0.001, full = poured(100, R, 0.001, 1); return (Q * poured(100, wider ? R * k : R / k, 0.001, 1)) / full; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [liquid, eta, rho, mm, lengths, pushes] = r.pick([["water", 0.001, 1000, [1, 1.2, 1.6, 2], [0.5, 1, 2], [50, 100, 200, 500]], ["olive oil", 0.1, 900, [4, 6, 8, 10], [0.5, 1, 2], [200, 500, 1000, 2000]], ["syrup", 2, 1350, [10, 20, 30], [0.2, 0.5, 1], [500, 1000, 2000]]] as const), D = r.pick(mm), L = r.pick(lengths), P = r.pick(pushes), R = D / 2000, Q = (PI * P * R ** 4) / (8 * eta * L) * 1e6, mid = (P * R * R) / (4 * eta * L), askMid = r.chance(0.4);
      if ((rho * mid * D) / 1000 / eta > 1500 || Q < 0.004 || Q > 300) return null;
      const out = askMid ? mid * 100 : Q;
      return {
        question: `A tube ${num(D)} mm wide and ${num(L)} m long is full of ${liquid}, η = ${num(eta)} Pa·s. The pressure at one end is higher by ${num(P)} Pa. ${askMid ? `How fast does the ${liquid} move in the middle of the tube, in cm/s?` : "How many cm³ come out each second?"}`,
        right: { value: out, why: askMid ? `v = P R² / (4 η L) with R = ${num(R * 1000)} mm: ${num(P)} × ${num(R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid)} m/s, or ${num(mid * 100)} cm/s.` : `It moves at ${num(mid * 100)} cm/s in the middle and half of that on average. Times the opening of ${num(PI * R * R * 1e4)} cm², that's ${num(Q)} cm³.` },
        wrong: askMid
          ? [
            { value: out * 4, why: `${num(D)} mm is the width. The formula wants the radius, ${num(R * 1000)} mm, and squares it.`, mistake: "width-for-radius", work: [`${num(P)} × ${num(4 * R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid * 4)} m/s = ${num(mid * 400)} cm/s`] },
            { value: out / 2, why: "That's the average speed. In the middle it's twice as large.", mistake: "stopped-early", work: [`P R² / (8 η L) = ${num(mid / 2)} m/s = ${num(mid * 50)} cm/s`] },
            { value: out * 2, why: "There's a 4 on the bottom. One 2 comes from balancing push and drag on the rod, the other from adding up toward the wall.", mistake: "formula-slipped", work: [`P R² / (2 η L) = ${num(mid * 2)} m/s = ${num(mid * 200)} cm/s`] },
          ]
          : [
            { value: Q * 16, why: `${num(D)} mm is the width. The radius is ${num(R * 1000)} mm, and it counts four times.`, mistake: "width-for-radius", work: [`2⁴ = 16 times as much: ${num(Q * 16)} cm³`] },
            { value: Q * 2, why: "You let all of it move as fast as in the middle. It slows down toward the wall, and the average is half.", mistake: "one-part-only", work: [`${num(mid * 100)} cm/s × ${num(PI * R * R * 1e4)} cm² = ${num(Q * 2)} cm³`] },
            { value: (mid * 100) / 2, why: "That's the average speed in cm/s. Now multiply it by the opening.", mistake: "stopped-early", work: [`${num(mid * 100)} / 2 = ${num(mid * 50)} cm/s`] },
          ],
        typed: { unit: askMid ? "cm/s" : "cm³", hint: askMid ? "v = P R² / (4 η L). Take the radius, and convert it to meters." : "First find the speed in the middle, P R² / (4 η L), with the radius in meters. The average is half of that. Then multiply by the opening." },
        solution: [`The tube is ${num(D)} mm wide, so R = ${num(R * 1000)} mm = ${num(R)} m.`, `In the middle: v = P R² / (4 η L) = ${num(P)} × ${num(R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid)} m/s, or ${num(mid * 100)} cm/s.`, ...(askMid ? ["At the wall the speed is zero, and in between it follows a parabola."] : [`The average is half of that, ${num(mid * 50)} cm/s.`, `The opening is π R² = ${num(PI * R * R * 1e4)} cm². So ${num(mid * 50)} × ${num(PI * R * R * 1e4)} = ${num(Q)} cm³ comes out each second.`])],
        sense: `The Reynolds number is about ${num((rho * (mid / 2) * D) / 1000 / eta, 1)}, ${(rho * (mid / 2) * D) / 1000 / eta < 300 ? "far " : ""}below 2,000. So the flow is smooth, and we were allowed to use the rule.`,
        proof: () => (askMid ? inTube(P, R, eta, L, 0) * 100 : poured(P, R, eta, L) * 1e6),
      };
    }
    if (kind === 1) {
      const top = r.pick([4, 8, 10, 12, 16, 20, 24, 40]), f = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), v = top * (1 - f * f), R = r.pick([1, 2, 3, 4, 5, 10]), at = round(f * R, 4);
      return {
        question: `A liquid flows smoothly through a tube with a radius of ${R} mm. In the middle it moves at ${top} cm/s. How fast does it move ${num(at)} mm from the middle?`,
        right: { value: v, why: `The share that's lost is r²/R² = ${num(f)}² = ${num(f * f)}. What's left is ${top} × ${num(1 - f * f)} = ${num(v)} cm/s.` },
        wrong: [
          { value: top * (1 - f), why: "You let the speed fall evenly from the middle to the wall. It follows a parabola, falling slowly at first and steeply near the wall.", mistake: "grows-evenly", work: [`${top} × (1 − ${num(f)}) = ${num(top * (1 - f))} cm/s`] },
          { value: top * f * f, why: "That's how much is lost between the middle and here. The question asks what's left.", mistake: "stopped-early", work: [`${top} × ${num(f * f)} = ${num(top * f * f)} cm/s`] },
          { value: top / 2, why: "That's the average over the whole opening, not the speed at this place.", mistake: "stopped-early", work: [`${top} / 2 = ${num(top / 2)} cm/s`] },
          { value: top, why: "It's that fast only in the exact middle. The closer to the wall, the slower it gets.", mistake: "slips-along", work: [`The same everywhere: ${top} cm/s`] },
        ],
        typed: { unit: "cm/s", hint: "What share of the speed is lost at the distance r? At the wall it's all of it, and the share goes as r²." },
        solution: ["In the middle nothing is lost, and at the wall everything is. In between, the lost share is r²/R².", `Here r/R = ${num(at)} / ${R} = ${num(f)}, and its square is ${num(f * f)}.`, `So ${num(1 - f * f)} of the speed is left: ${top} × ${num(1 - f * f)} = ${num(v)} cm/s.`],
        sense: f < 0.45 ? "That's not far from the middle, so it's hardly slower there." : f < 0.7 ? "More than half the speed is still there. The steep drop comes near the wall." : "This close to the wall it has to be much slower, since the speed at the wall is zero.",
        proof: () => (top * inTube(1, 1, 1, 1, f)) / inTube(1, 1, 1, 1, 0),
      };
    }
    const cut = r.pick([10, 20, 25, 30, 40, 50]), left = 1 - cut / 100, [tube, liquid, pushes] = r.pick([["an artery", "blood", [0.1, 0.2, 0.3, 0.4, 0.5]], ["a water pipe", "water", [1, 2, 4, 5, 8]], ["a fuel line", "fuel", [1, 2, 4, 5, 8, 10]]] as const), P = r.pick(pushes), out = P / left ** 4;
    return {
      question: `Deposits build up in ${tube} and shrink its width by ${cut}%. Before, it took a push of ${num(P)} kPa from one end to the other to drive the ${liquid} through. How many kilopascals does it take now to get the same flow? The flow is smooth.`,
      right: { value: out, why: `The width is ${num(left)} of what it was, and ${num(left)}⁴ = ${num(left ** 4)}. The old push would drive only that share of the flow, so now it takes ${num(P)} / ${under(left ** 4)} = ${num(out)} kPa.` },
      wrong: [
        { value: P / left ** 2, why: "You counted only the smaller opening. In the narrower tube the liquid is also closer to the walls.", mistake: "one-part-only", work: [`${num(P)} / ${under(left)}² = ${num(P / left ** 2)} kPa`] },
        { value: P / left, why: "You used the width only once. It counts four times.", mistake: "grows-evenly", work: [`${num(P)} / ${under(left)} = ${num(P / left)} kPa`] },
        { value: P * left ** 4, why: "That would be a weaker push, and a narrower tube needs a stronger one.", mistake: "formula-slipped", work: [`${num(P)} × ${num(left ** 4)} = ${num(P * left ** 4)} kPa`] },
        ...(cut < 40 ? [{ value: P / (cut / 100) ** 4, why: `The width shrank by ${cut}%, not to ${cut}%. So ${100 - cut}% is left.`, mistake: "stopped-early", work: [`${num(P)} / ${under(cut / 100)}⁴ = ${num(P / (cut / 100) ** 4)} kPa`] }] : []),
      ],
      typed: { unit: "kPa", hint: "With the same push, what share of the flow would be left? The push has to make up for the rest." },
      solution: [`${cut}% is gone, so the width is ${num(left)} times what it was.`, `With the same push, the flow goes as the fourth power: ${num(left)}⁴ = ${num(left ** 4)}.`, `The flow is also proportional to the push. So to get the old flow back, the push has to be ${num(1 / left ** 4)} times as large.`, `${num(P)} / ${under(left ** 4)} = ${num(out)} kPa.`],
      sense: `${cut}% less width takes ${num(1 / left ** 4, 2)} times the push. ${tube.includes("artery") ? "That's why doctors take a slightly narrowed artery seriously." : "Even a thin layer on the wall makes a pump work hard."}`,
      proof: () => solve((p) => poured(p, 0.001 * left, 0.001, 1) - poured(P, 0.001, 0.001, 1), 0, 1e6),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const n = r.pick([4, 9, 16, 25, 100]), [what, liquid, Q] = r.pick([["One wide tube", "water", r.pick([4, 5, 8, 9, 10, 12, 18, 20])], ["One wide oil pipe", "oil", r.pick([20, 36, 40, 50, 60, 72, 90, 100, 200])], ["One wide vessel in an artificial kidney", "blood", r.pick([2, 3, 4, 5, 6])], ["One wide cooling channel in an engine", "oil", r.pick([10, 12, 18, 20, 30, 45])]] as const);
    return {
      question: `${what} is replaced by ${n} thin ones of the same length. Together they have the same opening as the wide one, and the push is the same. The wide one carried ${Q} cm³ of ${liquid} each second, in a smooth flow. How many cm³ do all the thin ones carry together?`,
      right: { value: Q / n, why: `Each thin one has 1/${n} of the opening, so its radius squared is 1/${n} and the fourth power is 1/${num(n * n)}. There are ${n} of them, and ${n} / ${under(n * n)} = 1/${n}.` },
      wrong: [
        { value: Q, why: "The opening is the same, that's true. But in the thin ones all the liquid is close to a wall, so it moves more slowly.", mistake: "one-part-only", work: [`The same opening, so still ${Q} cm³`] },
        { value: Q / (n * n), why: `That's what one thin tube carries, and there are ${n} of them.`, mistake: "stopped-early", work: [`${Q} / ${under(n * n)} = ${num(Q / (n * n))} cm³`] },
        { value: Q / Math.sqrt(n), why: `The radius is ${num(Math.sqrt(n))} times smaller, but the speed goes as the square of the radius.`, mistake: "grows-evenly", work: [`√${n} = ${num(Math.sqrt(n))}`, `${Q} / ${under(Math.sqrt(n))} = ${num(Q / Math.sqrt(n))} cm³`] },
        { value: (Q / n) * (n * n), why: "More tubes don't carry more here, because each one is so much narrower.", mistake: "formula-slipped", work: [`${Q} × ${n} = ${num(Q * n)} cm³`] },
      ],
      typed: { unit: "cm³", hint: "What is the radius squared of one thin tube, compared with the wide one? And the fourth power? How many tubes are there?" },
      solution: [`One thin tube has 1/${n} of the opening. The opening goes as R², so R² is 1/${n} of what it is in the wide tube.`, `The flow goes as R⁴, which is R² × R². So one thin tube carries 1/${n} × 1/${n} = 1/${num(n * n)} of ${Q} cm³.`, `All ${n} together carry ${n} × 1/${num(n * n)} = 1/${n} of it.`, `${Q} / ${n} = ${num(Q / n)} cm³ each second.`],
      sense: "Your body has the same problem. Its billions of tiny vessels together have a far larger opening than the main artery, and it still takes a heart to push blood through them.",
      proof: () => { const wide = poured(100, 0.001, 0.001, 1); return (Q * n * poured(100, 0.001 / Math.sqrt(n), 0.001, 1)) / wide; },
    };
  }
  if (kind === 1) {
    const k = r.pick([2, 3, 1.5]), part = r.pick([0.5, 0.25, 0.1, 0.2]), [tube, liquid, most] = r.pick(TUBES), Q = r.pick([2, 3, 4, 5, 8, 10, 12, 17, 20, 34, 40, 50, 60, 82, 100].filter((q) => q <= most && q >= most / 30)), hard = 1 - part + part * k ** 4, out = Q / hard, share = { 0.5: "half", 0.25: "a quarter", 0.1: "a tenth", 0.2: "a fifth" }[part]!;
    return {
      question: `Each second, ${Q} cm³ of ${liquid} flows smoothly through ${tube}. Now ${share} of its length gets narrower, with a radius ${k === 2 ? "half" : k === 3 ? "a third of" : "two thirds of"} what it was. The push from end to end stays the same. How many cm³ flow each second now?`,
      right: { value: out, why: `The narrow part needs ${num(k ** 4)} times the push for the same flow. So the whole tube is ${num(1 - part)} + ${num(part)} × ${num(k ** 4)} = ${num(hard)} times as hard to push through: ${Q} / ${under(hard)} = ${num(out)} cm³.` },
      wrong: [
        { value: Q / k ** 4, why: `That would be right if the whole tube were narrow, but only ${share} of it is.`, mistake: "one-part-only", work: [`${Q} / ${under(k ** 4)} = ${num(Q / k ** 4)} cm³`] },
        { value: Q * (1 - part + part / k ** 4), why: "You averaged the two flows. But every drop has to pass through both parts, so it's the pushes that add up, not the flows.", mistake: "formula-slipped", work: [`${num(1 - part)} × ${Q} + ${num(part)} × ${num(Q / k ** 4)} = ${num(Q * (1 - part + part / k ** 4))} cm³`] },
        { value: Q / (1 - part + part * k * k), why: "For the narrow part you counted only the smaller opening. The radius counts four times.", mistake: "one-part-only", work: [`${num(1 - part)} + ${num(part)} × ${num(k * k)} = ${num(1 - part + part * k * k)}`, `${Q} / ${under(1 - part + part * k * k)} = ${num(Q / (1 - part + part * k * k))} cm³`] },
      ],
      typed: { unit: "cm³", hint: "The same amount flows through both parts. How much push would each part need for it? The two have to add up to the whole push." },
      solution: ["The same amount flows through both parts each second, so ask how much push each of them needs for it.", `The wide part has ${num(1 - part)} of the length, so it needs ${num(1 - part)} of the push the old tube needed for the same flow.`, `The narrow part would need ${num(part)}, but its R⁴ is ${num(k ** 4)} times smaller, so it needs ${num(part)} × ${num(k ** 4)} = ${num(part * k ** 4)}.`, `Together that's ${num(hard)} times the push. So the old push gives only 1/${num(hard)} of the flow: ${Q} / ${under(hard)} = ${num(out)} cm³.`],
      sense: `The narrow part takes ${num((100 * part * k ** 4) / hard, 2)}% of the push all by itself. One tight spot decides almost everything.`,
      proof: () => { const all = 100, R = 0.001, full = poured(all, R, 0.001, 1), split = solve((p) => poured(p, R, 0.001, 1 - part) - poured(all - p, R / k, 0.001, part), 0, all); return (Q * poured(split, R, 0.001, 1 - part)) / full; },
    };
  }
  const cm = r.pick([1, 1.5, 2, 2.5, 4, 5]), [liquid, rho, eta] = r.pick([["water", 1000, 0.001], ["olive oil", 900, 0.1], ["machine oil", 880, 0.2], ["milk", 1030, 0.002]] as const), V = (2000 * eta) / (rho * (cm / 100)), askFlow = r.chance(0.4), Q = V * PI * (cm / 200) ** 2 * 1e6;
  if (V > 12) return null;
  return {
    question: `A pipe is ${num(cm)} cm wide. For ${liquid}, take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s. The flow stays smooth as long as the Reynolds number, calculated with the average speed and the width, is below 2,000. ${askFlow ? "How many cm³ can you send through each second before that ends?" : "Up to what average speed is that, in cm/s?"}`,
    right: { value: askFlow ? Q : V * 100, why: askFlow ? `V = 2,000 η / (ρ D) = ${num(V)} m/s. Times the opening of ${num(PI * (cm / 2) ** 2)} cm², that's ${num(Q)} cm³.` : `V = 2,000 η / (ρ D) = 2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s, or ${num(V * 100)} cm/s.` },
    wrong: askFlow
      ? [
        { value: V * 100, why: "That's the speed in cm/s. Now multiply it by the opening of the pipe.", mistake: "stopped-early", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s = ${num(V * 100)} cm/s`] },
        { value: 4 * Q, why: `You used the ${num(cm)} cm as the radius of the opening, but it's the width.`, mistake: "width-for-radius", work: [`π × ${num(cm)}² = ${num(PI * cm * cm)} cm²`, `${num(V * 100)} × ${num(PI * cm * cm)} = ${num(4 * Q)} cm³`] },
        { value: Q / 2, why: "You cut the speed in half once more. The speed in the rule is already the average.", mistake: "formula-slipped", work: [`${num(V * 50)} × ${num(PI * (cm / 2) ** 2)} = ${num(Q / 2)} cm³`] },
      ]
      : [
        { value: V * 200, why: "You put in the radius. The Reynolds number of a pipe uses its whole width.", mistake: "width-for-radius", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 200)}) = ${num(V * 2)} m/s = ${num(V * 200)} cm/s`] },
        { value: V, why: "Everything in the formula is in meters, so the speed comes out in meters per second. The question asks for centimeters per second.", mistake: "units-slipped", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)}`] },
        { value: 1 / V, why: "Your fraction is upside down. A more viscous liquid can go faster before it gets turbulent.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(cm / 100)} / (2,000 × ${num(eta)}) = ${num(1 / V)}`] },
      ],
    typed: { unit: askFlow ? "cm³" : "cm/s", hint: "R = ρ V D / η. Set it equal to 2,000 and solve for V, with all lengths in meters." },
    solution: ["The Reynolds number is ρ V D / η. At the limit it is 2,000.", `So V = 2,000 × η / (ρ D) = 2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s, or ${num(V * 100)} cm/s.`, ...(askFlow ? [`The opening is π × ${num(cm / 2)}² = ${num(PI * (cm / 2) ** 2)} cm².`, `${num(V * 100)} × ${num(PI * (cm / 2) ** 2)} = ${num(Q)} cm³ each second.`] : ["Any faster and the parabola is gone. The flow gets turbulent and takes much more push."])],
    sense: liquid === "water" || liquid === "milk" ? "That's slow. The water in the pipes of a house is nearly always turbulent." : "Viscous oil stays smooth up to quite high speeds.",
    proof: () => { const v = solve((u) => reynolds(rho, u, cm / 100, eta) - 2000, 0.0001, 1000); return askFlow ? v * area((q) => 2 * PI * q, 0, cm / 200, 500) * 1e6 : v * 100; },
  };
}

const NU = [["water", 1], ["air", 15], ["olive oil", 110], ["honey", 7000]] as const;

function soaking(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [fluid, pairs, unit, tUnit] = r.pick([["still water", [[1, 1], [2, 3], [2, 4], [3, 6], [3, 9]], "mm", "seconds"], ["still air", [[4, 1], [8, 3], [8, 4], [10, 5], [12, 8]], "mm", "seconds"], ["a tank of olive oil", [[1, 1], [2, 3], [2, 4], [3, 6], [3, 9]], "cm", "seconds"], ["a deep lake", [[30, 1], [40, 2], [50, 3], [60, 3], [60, 4]], "cm", "days"]] as const), [small, time] = r.pick<readonly [number, number]>(pairs), k = r.pick([2, 3, 4, 5, 6, 10]), forTime = r.chance(0.55);
    const many = (n: number) => `${num(n)} ${n === 1 ? tUnit.slice(0, -1) : tUnit}`, mover = r.pick(["A plate", "A wall", "A smooth board"]);
    const start = fluid === "a deep lake" ? "The wind starts to drag the surface of a deep lake along. Suppose friction alone passes the motion down." : `${mover} in ${fluid} starts to slide sideways at a steady speed.`;
    if (forTime) return {
      question: `${start} After ${many(time)} the motion has soaked ${small} ${unit} into the ${fluid === "still air" ? "air" : fluid.includes("oil") ? "oil" : "water"}. How many ${tUnit} after the start will it have reached ${small * k} ${unit}?`,
      right: { value: time * k * k, why: `Getting ${k} times as deep takes ${k} × ${k} = ${k * k} times as long, so ${many(time * k * k)}.` },
      wrong: [
        { value: time * k, why: "You let the depth grow in proportion to the time. But the deeper it gets, the more slowly it moves on.", mistake: "grows-evenly", work: [`${k} × ${time} = ${many(time * k)}`] },
        { value: k * k, why: `That's how many times as long it takes. The first ${small} ${unit} took ${many(time)}.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
        { value: time * Math.sqrt(k), why: "You have the root on the wrong side. The depth goes as the root of the time, so the time goes as the square of the depth.", mistake: "formula-slipped", work: [`√${k} × ${time} = ${num(time * Math.sqrt(k))}`] },
        { value: time * k * k - time, why: "That's how much longer you have to wait from now on. The question counts from the start.", mistake: "stopped-early", work: [`${num(time * k * k)} − ${time} = ${num(time * k * k - time)}`] },
      ],
      typed: { unit: tUnit, hint: "The depth goes as the square root of the time. How many times as deep is it?" },
      solution: [`The depth goes as the square root of the time, so the time goes as the square of the depth.`, `${small * k} ${unit} is ${k} times as deep as ${small} ${unit}, so it takes ${k}² = ${k * k} times as long.`, `${k * k} × ${time} = ${num(time * k * k)} ${tUnit}.`],
      sense: "Friction alone is slow over long distances, and that's why we stir.",
      proof: () => soakTime((small * small) / time, small * k),
    };
    return {
      question: `${start} After ${many(time)} the motion has soaked in ${small} ${unit}. How deep has it soaked after ${many(time * k * k)}?`,
      right: { value: small * k, why: `The time is ${k * k} times as long, and √${k * k} = ${k}. So it's ${k} times as deep: ${small * k} ${unit}.` },
      wrong: [
        { value: small * k * k, why: "You let the depth grow in proportion to the time. It grows as the square root of the time.", mistake: "grows-evenly", work: [`${k * k} × ${small} = ${num(small * k * k)} ${unit}`] },
        { value: k, why: `That's how many times as deep it is. It started with ${small} ${unit}.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
        { value: small * (k - 1), why: "That's how much has been added since then. The question asks for the whole depth.", mistake: "stopped-early", work: [`${small * k} − ${small} = ${small * (k - 1)} ${unit}`] },
      ],
      typed: { unit, hint: "How many times as long is that? The depth goes as the square root of the time." },
      solution: [`The time is ${num(time * k * k)} / ${time} = ${k * k} times as long.`, `The depth goes as the square root of the time: √${k * k} = ${k}.`, `${k} × ${small} = ${small * k} ${unit}.`],
      sense: "It keeps going, but more and more slowly.",
      proof: () => solve((d) => soakTime((small * small) / time, d) - time * k * k, 0, small * 200),
    };
  }
  if (level === 2) {
    const [fluid, nu] = r.pick(NU);
    if (r.chance(0.5)) {
      const t = r.pick(nu > 1000 ? [1, 2, 5, 10] : [2, 4, 5, 9, 10, 16, 20, 25, 30, 60]), d = Math.sqrt(nu * t), [other, nuo] = r.pick(NU.filter((x) => x[0] !== fluid && x[1] / nu < 200 && nu / x[1] < 200));
      return {
        question: `A plate in still ${fluid} starts to slide. About how many millimeters deep has its motion soaked in after ${t} ${t === 1 ? "second" : "seconds"}? For ${fluid}, η/ρ is ${num(nu)} mm² per second. (Use depth² = η/ρ × time.)`,
        right: { value: d, why: `depth² = ${num(nu)} × ${t} = ${num(nu * t)} mm², and the square root of that is ${num(d)} mm.` },
        wrong: [
          { value: nu * t, why: "That's the square of the depth, in square millimeters. You still have to take the root.", mistake: "stopped-early", work: [`${num(nu)} × ${t} = ${num(nu * t)}`] },
          { value: Math.sqrt(nu) * t, why: "You have to take the root of the time as well.", mistake: "grows-evenly", work: [`√${num(nu)} × ${t} = ${num(Math.sqrt(nu) * t)}`] },
          { value: Math.sqrt(nu / t), why: "The time belongs on top. The longer you wait, the deeper it gets.", mistake: "formula-slipped", work: [`√(${num(nu)} / ${t}) = ${num(Math.sqrt(nu / t))}`] },
        ],
        typed: { unit: "mm", hint: "Look at the units: mm² per second times seconds gives mm². How do you get from there to mm?" },
        solution: [`The square of the depth grows by ${num(nu)} mm² each second.`, `After ${t} s it's ${num(nu)} × ${t} = ${num(nu * t)} mm².`, `The square root of that is ${num(d)} mm.`],
        sense: `In ${other} it would be about ${num(Math.sqrt(nuo * t), 2)} mm. What counts isn't the viscosity alone, but the viscosity divided by the density.`,
        proof: () => solve((s) => soakTime(nu, s) - t, 0, 5000),
      };
    }
    const [one, e1, rho1, two, e2, rho2] = r.pick([["water", 0.001, 1000, "air", 0.000018, 1.2], ["glycerin", 1.5, 1260, "olive oil", 0.1, 900], ["olive oil", 0.1, 900, "water", 0.001, 1000], ["mercury", 0.0015, 13600, "water", 0.001, 1000], ["honey", 10, 1400, "air", 0.000018, 1.2]] as const), n1 = (e1 / rho1) * 1e6, n2 = (e2 / rho2) * 1e6, f = Math.sqrt(n2 / n1), mm = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]);
    const out = mm * f;
    return {
      question: `In ${one} (η = ${num(e1)} Pa·s, ${num(rho1)} kg/m³), the motion of a plate has soaked in ${mm} mm after some time. How many millimeters would it be after the same time in ${two} (η = ${num(e2)} Pa·s, ${num(rho2)} kg/m³)?`,
      right: { value: out, why: `η/ρ is ${num(n1)} mm² per second for ${one} and ${num(n2)} for ${two}. The depth goes as its square root, so it's √(${num(n2)} / ${under(n1)}) = ${num(f)} times ${mm} mm.` },
      wrong: [
        { value: mm * Math.sqrt(e2 / e1), why: "You compared only the viscosities. How much mass has to be dragged along counts just as much.", mistake: "sticky-or-quick", work: [`√(${num(e2)} / ${under(e1)}) = ${num(Math.sqrt(e2 / e1))}`, `${num(Math.sqrt(e2 / e1))} × ${mm} = ${num(mm * Math.sqrt(e2 / e1))} mm`] },
        { value: (mm * n2) / n1, why: "The depth goes as the square root, both of the time and of η/ρ.", mistake: "grows-evenly", work: [`${num(n2)} / ${under(n1)} × ${mm} = ${num((mm * n2) / n1)} mm`] },
        { value: mm / f, why: "You swapped the two fluids. The larger η/ρ is, the farther the motion gets.", mistake: "formula-slipped", work: [`√(${num(n1)} / ${under(n2)}) × ${mm} = ${num(mm / f)} mm`] },
      ],
      typed: { unit: "mm", hint: "How quickly motion spreads depends on η divided by ρ, so work that out for both. The depth goes as its square root." },
      solution: ["A viscous fluid passes the motion on with more force, but a dense one has more mass to get moving. So what counts is η/ρ.", `For ${one}: ${num(e1)} / ${under(rho1)} = ${num(e1 / rho1)} m²/s, or ${num(n1)} mm² per second. For ${two}: ${num(n2)} mm² per second.`, `The square of the depth goes as η/ρ. So the depth is √(${num(n2)} / ${under(n1)}) = ${num(f)} times as large.`, `${num(f)} × ${mm} = ${num(out)} mm.`],
      sense: two === "air" && one === "water" ? "Air has far less viscosity, but motion still spreads farther in it because it has so little mass." : "Compare the two values of η/ρ and you can tell right away which fluid is quicker.",
      proof: () => { const t = soakTime(n1, mm); return solve((s) => soakTime(n2, s) - t, 0, 1e5); },
    };
  }
  const [thing, fluid, nu, D, V] = r.pick([["A wing", "air", 15, r.pick([1, 1.5, 2, 3, 4]), r.pick([40, 50, 60, 80, 100])], ["The roof of a car", "air", 15, r.pick([1.5, 2, 3]), r.pick([15, 20, 25, 30])], ["The rudder of a boat", "water", 1, r.pick([0.2, 0.3, 0.5, 1]), r.pick([2, 4, 5, 8, 10])], ["The fin of a fish", "water", 1, r.pick([0.05, 0.08, 0.1, 0.2]), r.pick([0.5, 1, 2])], ["A leaf in the wind", "air", 15, r.pick([0.05, 0.08, 0.1]), r.pick([1, 2, 3, 5])]] as const), t = D / V, d = Math.sqrt(nu * t);
  if (r.chance(0.6)) return {
    question: `${thing} is ${num(D)} m long from front to back, and the ${fluid} streams along it at ${num(V)} m/s. About how many millimeters thick is the layer of slowed ${fluid} at its back edge? For ${fluid}, η/ρ is ${nu} mm² per second. (Use depth² = η/ρ × time, and suppose the layer stays smooth.)`,
    right: { value: d, why: `The ${fluid} takes ${num(D)} / ${under(V)} = ${num(t)} s to pass. In that time the vorticity soaks √(${nu} × ${num(t)}) = ${num(d)} mm outward.` },
    wrong: [
      { value: nu * t, why: "That's the square of the thickness, in square millimeters. You still have to take the root.", mistake: "stopped-early", work: [`${nu} × ${num(t)} = ${num(nu * t)}`] },
      { value: Math.sqrt((nu * V) / D), why: "You have the time upside down. The time to pass is distance divided by speed.", mistake: "formula-slipped", work: [`√(${nu} × ${num(V)} / ${under(D)}) = ${num(Math.sqrt((nu * V) / D))}`] },
      { value: Math.sqrt(nu * D), why: "You put in the length instead of the time. The faster the stream, the less time there is to soak outward.", mistake: "one-part-only", work: [`√(${nu} × ${num(D)}) = ${num(Math.sqrt(nu * D))}`] },
    ],
    typed: { unit: "mm", hint: "How much time does the fluid spend beside the body? That's all the vorticity has to soak outward." },
    solution: ["The fluid sticks to the wall, and from there vorticity soaks outward. But it has only as much time as the fluid spends beside the body.", `Passing it takes ${num(D)} / ${under(V)} = ${num(t)} s.`, `depth² = ${nu} × ${num(t)} = ${num(nu * t)} mm².`, `The square root of that is ${num(d)} mm.`],
    sense: `The Reynolds number is ${num((V * D * 1e6) / nu, 2)}, and if you divide ${num(D * 1000)} mm by its square root, you get the same ${num(d, 2)} mm. A careful calculation makes it a few times thicker.`,
    proof: () => (D * 1000) / Math.sqrt(reynolds(1, V, D, nu / 1e6)),
  };
  const k = r.pick([4, 9, 16, 2.25, 6.25]), change = r.pick(["speed", "length", "both"] as const), first = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), root = Math.sqrt(k), m = r.pick([2, 3, 4].filter((x) => Math.abs(x - k) > 0.1)), f = change === "speed" ? 1 / root : change === "length" ? root : Math.sqrt(m / k);
  if (Math.abs(f - 1) < 0.1) return null;
  const say = change === "speed" ? `the ${fluid} streams past ${num(k)} times as fast` : change === "length" ? `the body is ${num(k)} times as long from front to back` : `the body is ${m} times as long from front to back and the ${fluid} streams past ${num(k)} times as fast`;
  return {
    question: `A slim body sits in a stream of ${fluid}, and at its back edge the layer of slowed ${fluid} is ${num(first)} mm thick. How thick is it if ${say}? Suppose the layer stays smooth.`,
    right: { value: first * f, why: `The vorticity has ${change === "both" ? `${m} / ${under(k)} times` : change === "speed" ? `1/${num(k)} of` : `${num(k)} times`} the time to soak outward, and the thickness goes as the square root of that: ${num(f)} × ${num(first)} = ${num(first * f)} mm.` },
    wrong: [
      { value: first * f * f, why: "You let the thickness grow in proportion to the time. It goes as the square root.", mistake: "grows-evenly", work: [`${num(f * f)} × ${num(first)} = ${num(first * f * f)} mm`] },
      { value: first / f, why: "It's the other way around. More time beside the body makes the layer thicker, and a faster stream leaves less time.", mistake: "formula-slipped", work: [`${num(first)} / ${under(f)} = ${num(first / f)} mm`] },
      ...(change === "both" ? [{ value: first / root, why: "You counted only the speed, but the body is longer too.", mistake: "one-part-only", work: [`${num(first)} / ${under(root)} = ${num(first / root)} mm`] }, { value: first * Math.sqrt(m), why: "You counted only the length, but the stream is faster too.", mistake: "one-part-only", work: [`√${m} × ${num(first)} = ${num(first * Math.sqrt(m))} mm`] }] : [{ value: first, why: `It's the same ${fluid}, but the time it spends beside the body has changed.`, mistake: "one-part-only", work: [`The same ${fluid}, so the same ${num(first)} mm`] }]),
    ],
    typed: { unit: "mm", hint: "How does the time the fluid spends beside the body change? The thickness goes as the square root of it." },
    solution: ["The vorticity soaks outward from the wall for as long as the fluid is beside the body.", `That time is length divided by speed. Here it becomes ${change === "both" ? `${m} / ${under(k)} = ${num(f * f)} times` : change === "speed" ? `1/${num(k)} of` : `${num(k)} times`} what it was.`, `The thickness goes as the square root of the time, so it changes by a factor of ${num(f)}.`, `${num(f)} × ${num(first)} = ${num(first * f)} mm.`],
    sense: "In letters, the thickness is √(η D / (ρ V)). A faster stream makes the layer thinner, but there's always one.",
    proof: () => { const T = soakTime(nu, first), T2 = T * f * f; return solve((s) => soakTime(nu, s) - T2, 0, 1000); },
  };
}

const FLUIDS = { water: [1000, 0.001], air: [1.2, 0.000018], honey: [1400, 10], "olive oil": [900, 0.1], glycerin: [1260, 1.5] } as const;
type Fluid = keyof typeof FLUIDS;
/** What moves, in which fluid, how large in meters, how fast. */
const MOVERS: readonly (readonly [string, Fluid, readonly number[], string, readonly number[]])[] = [
  ["A goldfish", "water", [0.05, 0.08], "long", [0.1, 0.2, 0.5]], ["A dolphin", "water", [2, 2.5], "long", [2, 5, 8]], ["A bridge pier", "water", [0.5, 1, 2], "wide", [0.5, 1, 2]], ["A sand grain", "water", [0.0002, 0.0005], "wide", [0.02, 0.05]],
  ["A telephone wire", "air", [0.003, 0.004, 0.006], "thick", [3, 5, 10]], ["A tennis ball", "air", [0.066], "wide", [10, 20, 30]], ["A gnat", "air", [0.002, 0.003], "long", [0.3, 0.5, 1]], ["A round chimney", "air", [1, 2, 3], "wide", [10, 15, 20]],
  ["A spoon", "honey", [0.02, 0.03, 0.04], "wide", [0.01, 0.02, 0.05, 0.1]], ["A steel ball", "glycerin", [0.005, 0.01, 0.02], "wide", [0.02, 0.05, 0.1]], ["A marble", "olive oil", [0.01, 0.015, 0.02], "wide", [0.1, 0.2, 0.3]],
];

function oneNumber(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, fluid, sizes, across, speeds] = r.pick(MOVERS), D = r.pick(sizes), V = r.pick(speeds), [rho, eta] = FLUIDS[fluid], R = (rho * V * D) / eta, unit = D >= 0.5 ? "m" : D >= 0.01 ? "cm" : "mm", shown = D * (unit === "m" ? 1 : unit === "cm" ? 100 : 1000), still = /pier|wire|chimney/.test(what);
    const fluidIs = `${fluid === "honey" ? "honey" : fluid}`;
    return {
      question: still ? `${what} ${num(round(shown, 4))} ${unit} ${across} stands in a stream of ${fluidIs} at ${num(V)} m/s. What is its Reynolds number? For ${fluidIs}, take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.` : `${what} ${num(round(shown, 4))} ${unit} ${across} moves through ${fluidIs} at ${num(V)} m/s. What is its Reynolds number? For ${fluidIs}, take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.`,
      right: { value: R, why: `R = ρ V D / η = ${num(rho)} × ${num(V)} × ${num(D)} / ${under(eta)} = ${num(R)}.` },
      wrong: [
        ...(unit === "m" ? [] : [{ value: (R * shown) / D, why: `${num(round(shown, 4))} ${unit} is ${num(D)} m. You put in the ${unit === "cm" ? "centimeters" : "millimeters"}.`, mistake: "units-slipped", work: [`${num(rho)} × ${num(V)} × ${num(round(shown, 4))} / ${under(eta)} = ${num((R * shown) / D)}`] }]),
        { value: 1 / R, why: "Your fraction is upside down. A viscous fluid makes the number small, so η goes on the bottom.", mistake: "formula-slipped", work: [`${num(eta)} / (${num(rho)} × ${num(V)} × ${num(D)}) = ${num(1 / R)}`] },
        { value: (V * D) / eta, why: "You left out the density. How much mass is moving counts just as much as how viscous the fluid is.", mistake: "one-part-only", work: [`${num(V)} × ${num(D)} / ${under(eta)} = ${num((V * D) / eta)}`] },
        { value: R / 2, why: "You used half the size. The Reynolds number uses the whole width or length.", mistake: "width-for-radius", work: [`${num(rho)} × ${num(V)} × ${num(D / 2)} / ${under(eta)} = ${num(R / 2)}`] },
      ],
      typed: { unit: "", hint: "R = ρ V D / η, with the size in meters. All the units have to cancel." },
      solution: [`The Reynolds number compares how strongly the fluid tends to keep going with how strongly friction holds it back: R = ρ V D / η.`, ...(unit === "m" ? [] : [`The size in meters: ${num(round(shown, 4))} ${unit} = ${num(D)} m.`]), `R = ${num(rho)} × ${num(V)} × ${num(D)} / ${under(eta)} = ${num(R)}.`],
      sense: R < 0.1 ? "That's far below 1, so only friction counts here, and nothing coasts." : R < 1 ? "That's below 1, so friction has the upper hand and there are no whirls." : R < 50 ? "That's not far above 1. Friction still matters a lot, and the wake is quiet." : R < 2000 ? "That's well above 1, so the mass wins, and there are whirls behind it." : "That's far above 1. Outside the thin layer and the wake, friction hardly counts.",
      proof: () => reynolds(rho, V, D, eta),
    };
  }
  if (level === 2) {
    const k = r.pick([2, 4, 5, 8, 10, 20, 25, 50]);
    if (r.chance(0.5)) {
      const [real, fluid, speeds] = r.pick([["a submarine", "water", [2, 3, 4, 5]], ["a car", "air", [10, 15, 20]], ["a river barge", "water", [1, 1.5, 2]], ["a bridge pier in a river", "water", [0.5, 1, 1.5, 2]], ["a tall building in the wind", "air", [2, 3, 5]]] as const), V = r.pick(speeds), out = V * k;
      if (fluid === "air" && out > 90) return null;
      if (out > 40 && fluid === "water") return null;
      return {
        question: `The ${fluid} flows past ${real} at ${num(V)} m/s. Engineers test a model ${k} times smaller in the same ${fluid}. How fast must the ${fluid} flow past the model for the two flows to look the same?`,
        right: { value: out, why: `R = ρ V D / η has to be the same. The size is ${k} times smaller, so the speed must be ${k} times larger: ${num(out)} m/s.` },
        wrong: [
          { value: V, why: "The size has changed, so the same speed gives a different Reynolds number, and then the flow looks different.", mistake: "one-part-only", work: [`The same ${fluid}, the same ${num(V)} m/s`] },
          { value: V / k, why: "It feels like a small model needs a small speed. But speed × size has to stay the same, so the speed must gain what the size loses.", mistake: "formula-slipped", work: [`${num(V)} / ${k} = ${num(V / k)} m/s`] },
          { value: V * Math.sqrt(k), why: "There's no root here. R has the speed and the size in it once each.", mistake: "formula-slipped", work: [`√${k} × ${num(V)} = ${num(V * Math.sqrt(k))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "Two flows of the same shape look the same if ρ V D / η is the same. What changes here, and what has to make up for it?" },
        solution: ["Two flows of the same shape are the same flow if their Reynolds numbers are equal.", `It's the same ${fluid}, so ρ and η don't change, and speed × size has to stay the same.`, `The size is ${k} times smaller, so the speed must be ${k} times as large: ${k} × ${num(V)} = ${num(out)} m/s.`],
        sense: `That's ${num(out * 3.6)} km/h. ${out > 25 ? "It's hard to do, which is why some test channels use cold or compressed gas." : "A good test channel can do that."}`,
        proof: () => { const [rho, eta] = FLUIDS[fluid], want = reynolds(rho, V, 1, eta); return solve((u) => reynolds(rho, u, 1 / k, eta) - want, 0, 10000); },
      };
    }
    const [A, B] = r.pick([["air", "water"], ["water", "air"], ["olive oil", "water"], ["water", "olive oil"], ["honey", "olive oil"], ["glycerin", "olive oil"], ["glycerin", "water"]] as const), [r1, e1] = FLUIDS[A], [r2, e2] = FLUIDS[B], n1 = e1 / r1, n2 = e2 / r2, size = r.pick([1, 1, 2, 5, 10, 0.5]), V = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 30]), out = ((V * n2) / n1) * size;
    if (out > 60 || out < 0.002 || (A === "air" && V < 1) || (A !== "air" && V > 5) || Math.abs(out / V - 1) < 0.1) return null;
    const ball = r.pick(["A ball", "A round post", "A small wing", "A toy fish"]);
    return {
      question: `${ball} sits in a stream of ${A} at ${num(V)} m/s. You want to see the same flow pattern in ${B}, with a copy ${size === 1 ? "of the same size" : size > 1 ? `${size} times smaller` : "twice as large"}. How fast must the ${B} flow? Take ${num(r1)} kg/m³ and ${num(e1)} Pa·s for ${A}, and ${num(r2)} kg/m³ and ${num(e2)} Pa·s for ${B}.`,
      right: { value: out, why: `V D ρ/η has to stay the same. η/ρ goes from ${num(n1 * 1e6)} to ${num(n2 * 1e6)} mm² per second, so the speed must change by a factor of ${num(n2 / n1)}${size === 1 ? "" : ` × ${num(size)}`}: ${num(out)} m/s.` },
      wrong: [
        { value: V * size, why: size === 1 ? `The same speed gives a different Reynolds number, because ${B} has a different density and viscosity.` : `You made up only for the size. ${capital(B)} also has a different density and viscosity.`, mistake: "one-part-only", work: [size === 1 ? `The same size, so the same ${num(V)} m/s` : `${num(size)} × ${num(V)} = ${num(V * size)} m/s`] },
        { value: ((V * e2) / e1) * size, why: "You compared only the viscosities, but the densities are different too.", mistake: "sticky-or-quick", work: [`${num(e2)} / ${under(e1)} = ${num(e2 / e1)}`, `${num(e2 / e1)}${size === 1 ? "" : ` × ${num(size)}`} × ${num(V)} = ${num(((V * e2) / e1) * size)} m/s`] },
        { value: ((V * n1) / n2) * size, why: `You swapped the two fluids. The one with the larger η/ρ has to flow faster.`, mistake: "formula-slipped", work: [`${num(n1 * 1e6)} / ${under(n2 * 1e6)}${size === 1 ? "" : ` × ${num(size)}`} × ${num(V)} = ${num(((V * n1) / n2) * size)} m/s`] },
        ...(size === 1 ? [] : [{ value: (V * n2) / n1 / size, why: `You used the size the wrong way around. A ${size > 1 ? "smaller copy needs a faster" : "larger copy needs a slower"} stream.`, mistake: "formula-slipped", work: [`${num(n2 / n1)} / ${under(size)} × ${num(V)} = ${num((V * n2) / n1 / size)} m/s`] }]),
      ],
      typed: { unit: "m/s", hint: "Work out η/ρ for both fluids. V D divided by it has to be the same." },
      solution: ["For the same pattern you need the same Reynolds number, V D divided by η/ρ.", `η/ρ is ${num(n1 * 1e6)} mm² per second for ${A} and ${num(n2 * 1e6)} for ${B}, which is ${num(n2 / n1)} times as much.`, size === 1 ? "The size stays the same, so the speed has to change by exactly this factor." : `The size is ${size > 1 ? `${size} times smaller, so you need ${size} times the speed on top of that` : "twice as large, so half the speed is enough"}.`, `${num(V)} × ${num(n2 / n1)}${size === 1 ? "" : ` × ${num(size)}`} = ${num(out)} m/s.`],
      sense: `Then every line of the flow has the same shape in both, even though one is made of ${A} and the other of ${B}.`,
      proof: () => { const want = reynolds(r1, V, 1, e1); return solve((u) => reynolds(r2, u, 1 / size, e2) - want, 0, 1e4); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5]), act = "a whirl comes off on the same side", [real, periods] = r.pick([["a tower in the wind", [10, 12, 16, 20, 25, 40, 50]], ["a bridge pier", [4, 5, 8, 10, 12, 16, 20]], ["a chimney", [2, 2.5, 4, 5, 6, 8, 10]]] as const), back = r.chance(0.4), T = r.pick(periods) / (back ? k * k : 1), each = T === 1 ? "every second" : `every ${num(T)} seconds`, fluid = real.includes("pier") ? "water" : "air", out = back ? T * k * k : T / (k * k);
    if (Math.abs(round(T, 3) - T) > 1e-9) return null;
    return {
      question: back ? `Behind a model of ${real}, ${k} times smaller, ${act} ${each}. The model stands in the same ${fluid}, and the speed is chosen to give it the same Reynolds number. How many seconds apart are the whirls on one side of the real one?` : `Behind ${real}, ${act} ${each}. A model ${k} times smaller stands in the same ${fluid}, at a speed that gives it the same Reynolds number. How many seconds apart are the whirls on one side of the model?`,
      right: { value: out, why: `Times in a flow go as D/V. The model has 1/${k} of the size and ${k} times the speed, so everything happens ${k * k} times as fast there. ${num(T)} ${back ? "×" : "/"} ${k * k} = ${num(out)} s.` },
      wrong: [
        { value: back ? T * k : T / k, why: `You counted only the size. The stream past the model is also ${k} times as fast.`, mistake: "one-part-only", work: [`${num(T)} ${back ? "×" : "/"} ${k} = ${num(back ? T * k : T / k)} s`] },
        { value: T, why: "The pattern is the same, but the time it takes isn't. Around a small thing in a fast stream, everything happens sooner.", mistake: "one-part-only", work: [`The same Reynolds number, so the same ${num(T)} s`] },
        { value: back ? T / (k * k) : T * k * k, why: "It's the other way around. Everything happens sooner behind the small model.", mistake: "formula-slipped", work: [`${num(T)} ${back ? "/" : "×"} ${k * k} = ${num(back ? T / (k * k) : T * k * k)} s`] },
      ],
      typed: { unit: "s", hint: "At the same Reynolds number, all times are the same if you count them in units of D/V, the time the stream takes to pass." },
      solution: [`It's the same ${fluid} and the same Reynolds number, so speed × size is the same. That makes the stream past the model ${k} times as fast.`, "At the same Reynolds number the two are really the same flow, if you count lengths in units of D and times in units of D/V.", `D/V is ${k} × ${k} = ${k * k} times smaller for the model.`, `So behind the ${back ? `real one it takes ${k * k} times as long: ${num(T)} × ${k * k}` : `model it takes ${k * k} times less: ${num(T)} / ${k * k}`} = ${num(out)} s.`],
      sense: "If you film the model and play it slowly enough, you can't tell it from a film of the real thing.",
      proof: () => { const [rho, eta] = FLUIDS[fluid], D = 1, V = 1, u = solve((x) => reynolds(rho, x, D / k, eta) - reynolds(rho, V, D, eta), 0, 1000), passReal = D / V, passModel = D / k / u; return back ? (T / passModel) * passReal : (T / passReal) * passModel; },
    };
  }
  if (kind === 1) {
    const fluid = r.pick(["water", "air"] as const), other = r.chance(0.55), k = r.pick(other && fluid === "water" ? [2, 3] : [2, 3, 4, 5]), F = r.pick([20, 50, 80, 120, 200, 300, 450, 600]), real = r.pick(fluid === "water" ? ["a diving bell on its way down", "a bridge pier", "a slow boat's rudder"] : ["a lamp post", "the mirror of a car", "a round tank"]);
    const m: Fluid = other ? (fluid === "water" ? "air" : "water") : fluid, [r1, e1] = FLUIDS[m], [r2, e2] = FLUIDS[fluid], f = (e2 * e2) / r2 / ((e1 * e1) / r1), out = F * f;
    return {
      question: `To find the drag on ${real} in ${fluid}, you test a model ${k} times smaller in ${other ? m : `the same ${fluid}`}, at the same Reynolds number. The drag on the model is ${F} N. How large is it on the real thing?${other ? " Take 1,000 kg/m³ and 0.001 Pa·s for water, 1.2 kg/m³ and 0.000018 Pa·s for air." : ""}`,
      right: { value: out, why: `The same R means the same C, so the drag goes as ρ V² D². And V D is ${other ? `R η/ρ, so ρ V² D² goes as η²/ρ. Going from ${m} to ${fluid}, that's ${num(f)} times` : "the same, so V² D² is the same too"}: ${num(out)} N.` },
      wrong: [
        { value: F * k * k, why: `You counted only the area, which is ${k} × ${k} times as large. But the two speeds are different as well, and they come in squared.`, mistake: "one-part-only", work: [`${k}² × ${F} = ${num(F * k * k)} N`] },
        { value: other ? F : F * k ** 3, why: other ? "That would be right in the same fluid, but this is a different one." : "You let the drag go as the volume. It goes as the area and the speed squared.", mistake: other ? "one-part-only" : "grows-evenly", work: [other ? `The same Reynolds number, so the same ${F} N` : `${k}³ × ${F} = ${num(F * k ** 3)} N`] },
        ...(other ? [{ value: (F * r2) / r1, why: "You compared only the densities. The speeds are different too, and they come in squared.", mistake: "one-part-only", work: [`${num(r2)} / ${under(r1)} × ${F} = ${num((F * r2) / r1)} N`] }] : [{ value: F / (k * k), why: "The real thing doesn't feel less than its small model. Follow both the area and the speed.", mistake: "formula-slipped", work: [`${F} / ${k}² = ${num(F / (k * k))} N`] }]),
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. At the same Reynolds number C is the same. What happens to V × D?" },
      solution: ["The same Reynolds number means the same flow pattern, and so the same drag coefficient C.", `The drag is ½ C ρ V² times an area. The area goes as D², so F goes as ρ (V D)².`, other ? `V D is R η/ρ, and R is the same. So F goes as ρ (η/ρ)², which is η²/ρ.` : `In the same fluid, the same R means the same V D. The model has 1/${k} of the size and ${k} times the speed.`, other ? `For ${fluid} that's ${num(e2)}² / ${under(r2)} = ${num((e2 * e2) / r2)}, and for ${m} it's ${num(e1)}² / ${under(r1)} = ${num((e1 * e1) / r1)}. The ratio is ${num(f)}.` : `So (V D)² is the same, and the force is too.`, `The drag on the real thing is ${other ? `${num(f)} × ${F} = ${num(out)} N` : `${num(out)} N, the same as on the model`}.`],
      sense: other ? `So you can measure in ${m} what will happen in ${fluid}.` : "That's a surprise the first time you see it. The small model has to be built as strong as the real thing.",
      proof: () => { const D = 1, V = 1, u = solve((x) => reynolds(r1, x, D / k, e1) - reynolds(r2, V, D, e2), 1e-9, 1e6); const push = (rho: number, speed: number, size: number) => area(() => 0.5 * rho * speed * speed * size, 0, size, 50); return (F * push(r2, V, D)) / push(r1, u, D / k); },
    };
  }
  const [from, to, what] = r.pick([[5, 50, "the two whirls behind a round post can't hold on anymore and start to break away"], [50, 5, "two whirls appear behind a round post"], [50, 300, "the neat street of whirls behind a round post turns ragged"]] as const), [fluid, D] = r.pick([["water", r.pick([0.5, 1, 2, 5])], ["air", r.pick([1, 2, 5, 10])], ["olive oil", r.pick([5, 10, 20])]] as const), [rho, eta] = FLUIDS[fluid], V = (to * eta) / (rho * (D / 1000));
  if (V > 5) return null;
  return {
    question: `At a Reynolds number of about ${to}, ${what}. At what speed, in millimeters per second, does this happen if the post is ${num(D)} mm thick and stands in ${fluid}? Take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.`,
    right: { value: V * 1000, why: `V = R η / (ρ D) = ${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)} m/s, or ${num(V * 1000)} mm/s.` },
    wrong: [
      { value: V, why: "Either the thickness went in as millimeters, or you read the result as millimeters. Everything in the formula is in meters.", mistake: "units-slipped", work: [`${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)}`] },
      { value: V * 2000, why: "You put in the radius. The Reynolds number of a post uses its whole thickness.", mistake: "width-for-radius", work: [`${to} × ${num(eta)} / (${num(rho)} × ${num(D / 2000)}) = ${num(V * 2)} m/s = ${num(V * 2000)} mm/s`] },
      { value: (V * 1000 * from) / to, why: `That's the speed for R = ${from}, where ${from < to ? "an earlier" : "a later"} change happens.`, mistake: "stopped-early", work: [`${from} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num((V * from) / to)} m/s = ${num((V * 1000 * from) / to)} mm/s`] },
    ],
    typed: { unit: "mm/s", hint: "Set ρ V D / η equal to the given number and solve for V. Use meters, and convert the result to millimeters at the end." },
    solution: [`R = ρ V D / η has to be ${to}.`, `So V = ${to} × η / (ρ D). The thickness is ${num(D / 1000)} m.`, `V = ${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)} m/s, or ${num(V * 1000)} mm/s.`],
    sense: fluid === "water" || fluid === "air" ? "That's slow. In water and air you find these quiet flows only around things that are very thin or very slow." : "In a viscous oil, the quiet patterns last up to higher speeds.",
    proof: () => 1000 * solve((u) => reynolds(rho, u, D / 1000, eta) - to, 1e-9, 1000),
  };
}

function onlySticking(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [liquid, eta] = r.pick([["honey", 10], ["syrup", 2], ["glycerin", 1.5], ["cold tar", 100]] as const), mm = r.pick([4, 6, 8, 10, 20, 30]), a = mm / 2000, v = r.pick([1, 2, 5, 10, 20]), F = 6 * PI * eta * a * v, thing = r.pick(["marble", "steel ball", "glass bead", "ball of wax"]);
      if ((1400 * v * mm) / 1e6 / eta > 0.3) return null;
      return {
        question: `You pull a ${thing} ${mm} mm wide slowly through ${liquid}, η = ${eta} Pa·s, at ${v} mm/s. How hard does the ${liquid} hold it back? Give your answer in millinewtons (thousandths of a newton).`,
        right: { value: F, why: `F = 6 π η a v = 18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N, or ${num(F)} mN.` },
        wrong: [
          { value: 2 * F, why: `${mm} mm is the width. The formula wants the radius, ${num(mm / 2)} mm.`, mistake: "width-for-radius", work: [`18.85 × ${eta} × ${num(mm / 1000)} × ${num(v / 1000)} = ${num((2 * F) / 1000)} N = ${num(2 * F)} mN`] },
          { value: F / (6 * PI), why: "The 6 π is missing. It comes from adding up the high pressure in front, the low pressure behind, and the friction all around.", mistake: "formula-slipped", work: [`${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000 / (6 * PI))} N = ${num(F / (6 * PI))} mN`] },
          { value: F / 1000, why: "That's in newtons. The question asks for thousandths of a newton.", mistake: "stopped-early", work: [`18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N`] },
        ],
        typed: { unit: "mN", hint: "Stokes's formula is F = 6 π η a v. Use the radius, and put everything in meters." },
        solution: [`The ball is slow and the ${liquid} is viscous, so only friction counts and we can use Stokes's formula, F = 6 π η a v.`, `The radius is ${num(mm / 2)} mm = ${num(a)} m, and the speed is ${num(v / 1000)} m/s.`, `F = 18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N, or ${num(F)} mN.`],
        sense: `That's the weight of ${num(F / 10, 2)} grams. The Reynolds number is only about ${num((1350 * v * mm) / 1e6 / eta, 1)}, so we were allowed to use the formula.`,
        proof: () => syrupDrag(eta, a, v / 1000) * 1000,
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5]), m = r.pick([1, 2, 3, 4]), F0 = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 4, 5]), [ball, liquid] = r.pick([["a small ball", "honey"], ["a glass bead", "syrup"], ["a grain", "thick oil"], ["a bacterium", "water"]] as const), unit = ball.includes("bact") ? "pN" : "mN", out = F0 * k * m;
      return {
        question: `${capital(ball)} feels a drag of ${num(F0)} ${unit} in ${liquid}, at a Reynolds number far below 1. Now ${m === 1 ? "it moves" : `one ${m === 2 ? "twice" : `${m} times`} as wide moves`} ${k === 2 ? "twice" : `${k} times`} as fast. How large is the drag now?${unit === "pN" ? " (1 pN is 10⁻¹² N.)" : ""}`,
        right: { value: out, why: `When only friction counts, F = 6 π η a v. So ${m === 1 ? "" : `${m} times the radius and `}${k} times the speed gives ${num(k * m)} times the drag: ${num(out)} ${unit}.` },
        wrong: [
          { value: F0 * k * k * m * m, why: "You used the speed squared, as you would for a car or a flagpole. There the stream breaks up into whirls, but here only friction counts.", mistake: "wrong-drag-rule", work: [`${m === 1 ? "" : `${m}² × `}${k}² × ${num(F0)} = ${num(F0 * k * k * m * m)} ${unit}`] },
          m === 1 ? { value: F0, why: "When it moves faster, the layers around it slide over each other faster, and they hold it back more.", mistake: "one-part-only", work: [`The same ball, so still ${num(F0)} ${unit}`] } : { value: F0 * k * m * m, why: "The surface does grow as the square of the width. But around a larger ball the speed changes more gently, so the drag grows only in proportion to the width.", mistake: "one-part-only", work: [`${m}² × ${k} × ${num(F0)} = ${num(F0 * k * m * m)} ${unit}`] },
          ...(m === 1 ? [{ value: F0 / k, why: "Faster means more drag, not less.", mistake: "formula-slipped", work: [`${num(F0)} / ${k} = ${num(F0 / k)} ${unit}`] }] : [{ value: F0 * k, why: "You counted only the speed, but this one is wider too.", mistake: "one-part-only", work: [`${k} × ${num(F0)} = ${num(F0 * k)} ${unit}`] }]),
        ],
        typed: { unit, hint: "Which drag rule holds far below R = 1? How do the radius and the speed come in?" },
        solution: ["The Reynolds number is far below 1, so mass doesn't count and we can use Stokes's formula, F = 6 π η a v.", `The liquid is the same. ${m === 1 ? `The speed is ${k} times as large.` : `The radius is ${m} times as large and the speed ${k} times.`}`, `So the drag is ${m === 1 ? k : `${m} × ${k} = ${m * k}`} times as large: ${num(out)} ${unit}.`],
        sense: "Down here everything is proportional to the speed. The speed squared belongs to things that are larger and faster.",
        proof: () => (F0 * syrupDrag(1, m, k)) / syrupDrag(1, 1, 1),
      };
    }
    const um = r.pick([2, 3, 4, 5, 6, 8]), k = r.pick([2, 3, 4, 5]), quick = r.pick([0.1, 0.2]), quickFirst = r.chance(0.6), [who, tail] = r.pick([["A tiny swimmer", "one stiff tail on a hinge"], ["A tiny robot in water", "one stiff paddle on a hinge"], ["A tiny creature in pond water", "one stiff hair on a hinge"]] as const);
    const gain1 = quickFirst ? um - um / k : um - um * k, place = (x: number) => `${x < 0 ? "Behind" : "Ahead of"} its start by ${num(Math.abs(x))} micrometer${Math.abs(x) === 1 ? "" : "s"}`;
    return {
      question: `${who}, a tenth of a millimeter long, has ${tail}. A ${quickFirst ? "quick" : "slow"} stroke to the left takes ${num(quickFirst ? quick : quick * k)} s and moves it ${um} micrometers ahead. The stroke back to the right follows the same path but takes ${quickFirst ? "" : "only "}${num(quickFirst ? quick * k : quick)} s. Where is it after both strokes?`,
      right: { text: "Back at its start, 0 micrometers away", value: 0, why: "When only friction counts, the path is all that matters, not the time. And the path back is the path there in reverse." },
      wrong: [
        { text: place(gain1), value: gain1, why: `You let the quick stroke count ${k} times as much. It does push ${k} times as hard, but only for 1/${k} of the time.`, mistake: "coasts-on", work: [`The stroke back brings ${quickFirst ? `${um} / ${k}` : `${k} × ${um}`} = ${num(quickFirst ? um / k : um * k)}`, `${um} − ${num(quickFirst ? um / k : um * k)} = ${num(gain1)}`] },
        { text: place(quickFirst ? um : -um), value: quickFirst ? um : -um, why: "You counted only the quick stroke. The water pushes back during the slow one too, and that moves the body just as far.", mistake: "one-part-only", work: ["Only the quick stroke counts"] },
        { text: place(2 * um), value: 2 * um, why: "The two strokes don't add up. The second one goes back along the same path, so the body goes back too.", mistake: "formula-slipped", work: [`${um} + ${um} = ${2 * um}`] },
      ].slice(0, r.pick([2, 3])),
      solution: ["For something this small the Reynolds number is far below 1. Nothing coasts, and the water stops as soon as the stroke does.", `The quick stroke pushes ${k} times as hard, but only for 1/${k} of the time. So both strokes move the body ${um} micrometers, in opposite directions.`, "The flow on the way back is the flow on the way there in reverse, so it ends up where it started."],
      sense: "That's why many bacteria turn a corkscrew. Turning it further isn't the same as turning it back.",
      proof: () => { const steps = 4000, t1 = quickFirst ? quick : quick * k, t2 = quickFirst ? quick * k : quick; let x = 0; for (const [time, way] of [[t1, 1], [t2, -1]] as const) for (let i = 0; i < steps; i++) x += ((um * way) / time) * (time / steps); return Math.round(x * 1e6) / 1e6 + 0; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.pick([2, 3, 4, 5, 10]), v = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), wider = r.chance(0.6), [bit, medium, unit, top] = r.pick([["A droplet of fog", "air", "mm/s", 40], ["A grain of fine clay", "water", "µm/s", 200], ["A speck of dust", "air", "mm/s", 40], ["A small glass bead", "honey", "mm/s", 40], ["A grain of pollen", "air", "cm/s", 8]] as const), out = wider ? v * k * k : v / (k * k);
      // Faster than that, R would come near 1, and more than sticking would count.
      if (out > top) return null;
      return {
        question: `${bit} sinks through ${medium} at a steady ${num(v)} ${unit}. Another one is made of the same stuff but is ${wider ? `${k === 2 ? "twice" : `${k} times`} as wide` : `${k} times narrower`}. How fast does that one sink? Only friction counts here.`,
        right: { value: out, why: `It weighs ${k ** 3} times ${wider ? "as much" : "less"}, and at the same speed it feels ${k} times ${wider ? "the" : "less"} drag. So it sinks ${k ** 3} / ${k} = ${k * k} times ${wider ? "as fast" : "more slowly"}: ${num(out)} ${unit}.` },
        wrong: [
          { value: wider ? v * k ** 3 : v / k ** 3, why: `You counted only the weight. The drag changes with the width too.`, mistake: "one-part-only", work: [`${k}³ = ${k ** 3}`, `${num(v)} ${wider ? "×" : "/"} ${k ** 3} = ${num(wider ? v * k ** 3 : v / k ** 3)} ${unit}`] },
          { value: wider ? v * k : v / k, why: "You let the speed grow in proportion to the width. The weight goes as the width cubed and the drag as the width, so the speed goes as the square.", mistake: "grows-evenly", work: [`${num(v)} ${wider ? "×" : "/"} ${k} = ${num(wider ? v * k : v / k)} ${unit}`] },
          { value: v, why: "All things fall alike when nothing holds them back. Here the fluid does, and compared with their weight it holds the small ones back more.", mistake: "one-part-only", work: [`All things fall alike: ${num(v)} ${unit}`] },
          { value: v / (out / v), why: `It's the other way around. The ${wider ? "wider one sinks faster" : "narrower one sinks more slowly"}.`, mistake: "formula-slipped", work: [`${num(v)} ${wider ? "/" : "×"} ${k * k} = ${num((v * v) / out)} ${unit}`] },
        ],
        typed: { unit, hint: "Two things change with the width. The weight goes as the width cubed. What about the drag at the same speed?" },
        solution: ["It sinks at a steady speed when the drag equals the weight.", `The weight goes as the volume, which is the width cubed: ${k ** 3} times ${wider ? "as much" : "less"}.`, `The drag 6 π η a v is proportional to the width: ${k} times ${wider ? "as much" : "less"} at the same speed.`, `So the speed has to make up for ${k ** 3} / ${k} = ${k * k}: ${num(v)} ${wider ? "×" : "/"} ${k * k} = ${num(out)} ${unit}.`],
        sense: wider ? "That's why drizzle comes down while fog hangs in the air." : "The finest dust hardly sinks at all.",
        proof: () => { const w = wider ? k : 1 / k, eta = 1 / syrupDrag(1, 1, v); return solve((u) => syrupDrag(eta, w, u) - w ** 3, 0, 1e5); },
      };
    }
    if (kind === 1) {
      const [bit, stuff, medium, eta, a, low, unit, scale] = r.pick([["A droplet of water", 1000, "air", 0.000018, r.pick([4, 5, 6, 8, 10, 12, 15, 20]), 0, "mm/s", 1000], ["A grain of silt", 2600, "water", 0.001, r.pick([5, 8, 10, 15, 20]), 1000, "mm/s", 1000], ["A steel ball", 7800, "honey", 10, r.pick([1000, 1500, 2000, 3000]), 1400, "mm/s", 1000], ["A speck of clay", 2500, "water", 0.001, r.pick([1, 2, 3, 4]), 1000, "µm/s", 1e6]] as const), R = a / 1e6, heavy = stuff - low, v = (2 * heavy * 10 * R * R) / (9 * eta), W = (4 / 3) * PI * R ** 3 * heavy * 10, big2 = Math.sqrt((2 * W) / ((low || 1.2) * PI * R * R)), big = a >= 1000, size = big ? `${num(a / 1000)} mm` : `${a} micrometers`;
      return {
        question: `${bit} with a radius of ${size} sinks through ${medium}, η = ${num(eta)} Pa·s. Its density is ${num(stuff)} kg/m³${low ? `, and the density of the ${medium} is ${num(low)}` : ""}. What steady speed does it reach, in ${unit === "mm/s" ? "millimeters" : "micrometers"} per second? Take g = 10.${big ? "" : " (A micrometer is 10⁻⁶ m.)"}`,
        right: { value: v * scale, why: `The weight ${low ? `minus the upward push of the ${medium} ` : ""}is ${num(W)} N. The drag is 6 π η a v = ${num(6 * PI * eta * R)} × v. The two are equal at ${num(v)} m/s, or ${num(v * scale)} ${unit}.` },
        wrong: [
          ...(low ? [{ value: ((v * stuff) / heavy) * scale, why: `You left out that the ${medium} carries part of the weight. It pushes up with the weight of the ${medium} that had to make room.`, mistake: "one-part-only", work: [`With ${num(stuff)} instead of ${num(heavy)} kg/m³: ${num(((v * stuff) / heavy) * scale)} ${unit}`] }] : []),
          { value: 4 * v * scale, why: `${capital(size)} is already the radius. You doubled it, and the speed goes as its square.`, mistake: "width-for-radius", work: [`2² = 4 times as fast: ${num(4 * v * scale)} ${unit}`] },
          { value: big2 * scale, why: "You used the drag rule with the speed squared. For something this small or slow, only friction counts.", mistake: "wrong-drag-rule", work: [`${num(W)} = ½ ρ v² × π a², with C = 1`, `v = ${num(big2)} m/s = ${num(big2 * scale)} ${unit}`] },
        ],
        typed: { unit, hint: `It sinks at a steady speed when the drag 6 π η a v equals the weight.${low ? ` Don't forget that the ${medium} carries part of it.` : ""}` },
        solution: [`Volume: 4/3 π a³ = ${num((4 / 3) * PI * R ** 3)} m³.`, low ? `Each cubic meter of it is ${num(heavy)} kg heavier than the ${medium}. So it's pulled down with ${num((4 / 3) * PI * R ** 3)} × ${num(heavy)} × 10 = ${num(W)} N.` : `Weight: ${num((4 / 3) * PI * R ** 3)} × ${num(stuff)} × 10 = ${num(W)} N. (The air carries almost none of it.)`, `Drag: 6 π × ${num(eta)} × ${num(R)} × v = ${num(6 * PI * eta * R)} × v.`, `At a steady speed the two are equal: v = ${num(W)} / ${under(6 * PI * eta * R)} = ${num(v)} m/s, or ${num(v * scale)} ${unit}.`],
        sense: `The Reynolds number is about ${num(((low || 1.2) * v * 2 * R) / eta, 1)}, which is below 1. So it was right to leave out the mass.`,
        proof: () => scale * solve((u) => syrupDrag(eta, R, u) - area((z) => PI * (R * R - z * z) * heavy * 10, -R, R, 400), 0, 10),
      };
    }
    const n1 = r.pick([3, 4, 5, 6, 8, 10]), n2 = r.int(1, n1 - 1), s1 = r.pick([10, 20, 30]), s2 = r.pick([5, 60, 90]), liquid = r.pick(["syrup", "glycerin", "thick clear oil"]), who = r.pick(PEOPLE);
    if (n1 === 2 * n2 || n1 - n2 === 1) return null;
    return {
      question: `The gap between two glass cylinders is filled with ${liquid}, with a drop of color in it. ${who} turns the inner cylinder ${n1} times to the left, taking ${s1} seconds per turn, and the drop gets smeared out. Then ${who} turns it back ${n2} ${n2 === 1 ? "time" : "times"}, taking ${s2} seconds per turn. How many more turns back does it take until the drop reappears?`,
      right: { value: n1 - n2, why: `Only the path counts, not the time. ${n1} turns there need ${n1} turns back, and ${n2} ${n2 === 1 ? "is" : "are"} already done.` },
      wrong: [
        { value: n1, why: `The ${n2} ${n2 === 1 ? "turn" : "turns"} back ${n2 === 1 ? "has" : "have"} already undone that many of the first ones.`, mistake: "one-part-only", work: [`${n1} there, ${n1} back`] },
        { value: (n1 * s1) / s2, why: "You counted the seconds. But how fast you turn it doesn't matter here, because each bit of the liquid just follows the cylinder.", mistake: "coasts-on", work: [`${n1} × ${s1} / ${s2} = ${num((n1 * s1) / s2)}`] },
        { value: n1 + n2, why: "Turning back undoes the smearing. It doesn't add to it.", mistake: "formula-slipped", work: [`${n1} + ${n2} = ${n1 + n2}`] },
      ],
      typed: { unit: "turns", hint: "Does it matter here how fast you turn it? And what undoes what?" },
      solution: [`${capital(liquid)} is very viscous and the turning is slow, so R is far below 1 and only friction counts.`, "That means every bit of the liquid moves only while the wall moves. Turn the wall back, and each bit goes back the way it came.", `So ${n1} turns to the right undo ${n1} turns to the left, no matter how fast they are.`, `${n2 === 1 ? "One is" : `${n2} are`} already done, so ${n1} − ${n2} = ${n1 - n2} are left.`],
      sense: "It never works with milk in tea, because the tea keeps going and swirls on its own.",
      proof: () => { const where = (r0: number, turns: readonly number[]) => turns.reduce((at, t) => at + t * r0, 0); return solve((x) => -where(0.37, [n1, -n2, -x]), 0, 40); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const n = r.pick([8, 27, 64, 1000]), root = Math.round(Math.cbrt(n)), v = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2]), [drops, medium] = r.pick([["droplets of fog", "air"], ["drops of water", "olive oil"], ["droplets of mist", "air"]] as const);
    if (v * root * root > (medium === "air" ? 40 : 5)) return null;
    return {
      question: `Tiny ${drops}, all the same size, sink through ${medium} at ${num(v)} mm/s. Then ${num(n)} of them merge into one. How fast does the large drop sink? Only friction counts, before and after.`,
      right: { value: v * root * root, why: `${num(n)} times the volume means ${root} times the width. The speed goes as the width squared: ${root * root} × ${num(v)} = ${num(v * root * root)} mm/s.` },
      wrong: [
        { value: v * n, why: `It is ${num(n)} times as heavy, that's true. But it's also wider, so there's more drag too.`, mistake: "one-part-only", work: [`${num(n)} × ${num(v)} = ${num(v * n)} mm/s`] },
        { value: v * root, why: `${root} is how many times as wide it gets. The speed goes as the square of that.`, mistake: "grows-evenly", work: [`${root} × ${num(v)} = ${num(v * root)} mm/s`] },
        { value: v, why: "They're made of the same stuff, but the weight grows much more than the drag does.", mistake: "one-part-only", work: [`The same water, so still ${num(v)} mm/s`] },
      ],
      typed: { unit: "mm/s", hint: "How many times as wide is the large drop? Then compare its weight with its drag." },
      solution: [`The large drop has ${num(n)} times the volume. Since ${root} × ${root} × ${root} = ${num(n)}, it's ${root} times as wide.`, `Its weight is ${num(n)} times as large.`, `The drag at the same speed is proportional to the width, so it's ${root} times as large.`, `The speed has to make up for the rest: ${num(n)} / ${root} = ${root * root} times. ${root * root} × ${num(v)} = ${num(v * root * root)} mm/s.`],
      sense: "That's how drizzle starts, when droplets merge. As long as they stay small, the cloud stays up.",
      proof: () => { const eta = 1 / syrupDrag(1, 1, v), wide = solve((w) => w ** 3 - n, 0, 100); return solve((u) => syrupDrag(eta, wide, u) - n, 0, 1e6); },
    };
  }
  if (kind === 1) {
    const [ball, rhoB, mm] = r.pick([["steel ball", 7800, r.pick([2, 3, 4, 5, 6])], ["glass bead", 2500, r.pick([3, 4, 5, 6, 8])], ["lead ball", 11300, r.pick([2, 3, 4])]] as const), rhoL = r.pick([1200, 1250, 1300, 1400]), cm = r.pick([5, 10, 20]), t = r.pick([5, 8, 10, 20, 25, 40, 50]), v = cm / 100 / t, a = mm / 2000, eta = (2 * (rhoB - rhoL) * 10 * a * a) / (9 * v);
    if ((rhoL * v * mm) / 1000 / eta > 0.5 || eta > 60) return null;
    return {
      question: `To measure the viscosity of a syrup, you drop a ${ball} ${mm} mm wide into it. It soon sinks at a steady speed, ${cm} cm in ${t} seconds. The ${ball} has a density of ${num(rhoB)} kg/m³ and the syrup ${num(rhoL)}. What is η? Take g = 10.`,
      right: { value: eta, why: `The weight minus the upward push of the syrup equals 6 π η a v. That gives η = 2 × ${num(rhoB - rhoL)} × 10 × ${num(a)}² / (9 × ${num(v)}) = ${num(eta)} Pa·s.` },
      wrong: [
        { value: (eta * rhoB) / (rhoB - rhoL), why: "You left out that the syrup carries part of the ball. Only the difference of the densities pulls it down.", mistake: "one-part-only", work: [`2 × ${num(rhoB)} × 10 × ${num(a)}² / (9 × ${num(v)}) = ${num((eta * rhoB) / (rhoB - rhoL))}`] },
        { value: 4 * eta, why: `${mm} mm is the width. The radius is ${num(mm / 2)} mm, and it comes in squared.`, mistake: "width-for-radius", work: [`2 × ${num(rhoB - rhoL)} × 10 × ${num(mm / 1000)}² / (9 × ${num(v)}) = ${num(4 * eta)}`] },
        { value: 1 / eta, why: "Your fraction is upside down. The faster the ball sinks, the less viscous the syrup is.", mistake: "formula-slipped", work: [`9 × ${num(v)} / (2 × ${num(rhoB - rhoL)} × 10 × ${num(a)}²) = ${num(1 / eta)}`] },
      ],
      typed: { unit: "Pa·s", hint: "At a steady speed, the drag 6 π η a v equals the weight minus the upward push of the syrup. Solve that for η. The 4/3 π a³ of the ball leaves you with an a²." },
      solution: [`It sinks at a steady ${num(cm / 100)} / ${t} = ${num(v)} m/s.`, `The pull down is 4/3 π a³ × (${num(rhoB)} − ${num(rhoL)}) × 10, and the drag is 6 π η a v. The two are equal.`, "Divide both by 6 π a v: η = 2 × (difference of the densities) × g × a² / (9 v).", `With a = ${num(a)} m: η = 2 × ${num(rhoB - rhoL)} × 10 × ${num(a * a)} / (9 × ${num(v)}) = ${num(eta)} Pa·s.`],
      sense: `Glycerin has 1.5 and honey about 10. The Reynolds number is ${num((rhoL * v * mm) / 1000 / eta, 1)}, so Stokes's formula holds.`,
      proof: () => solve((e) => syrupDrag(e, a, v) - area((z) => PI * (a * a - z * z) * (rhoB - rhoL) * 10, -a, a, 400), 0, 1000),
    };
  }
  const per = r.pick([0.2, 0.3, 0.4, 0.5]), rate = r.pick([50, 80, 100, 120, 200]), k = r.pick([2, 3, 4, 5]), slow = r.chance(0.5), s = r.pick([2, 3, 5, 10]), now = per * rate * s, rate2 = slow ? rate / k : rate * k;
  if (!Number.isInteger(rate2) || rate2 > 400) return null;
  return {
    question: `A bacterium drives itself with a corkscrew tail. At ${rate} turns per second it gets ${num(now)} micrometers ahead in ${s} seconds. Later it turns the tail at ${num(rate2)} turns per second and makes ${num(rate * s)} turns in all. How far does that take it?`,
    right: { value: now, why: `When only friction counts, each turn takes it equally far, fast or slow. And ${num(rate * s)} turns is just what it made before.` },
    wrong: [
      { value: now * (rate2 / rate), why: `It does swim ${slow ? "more slowly" : "faster"}. But it also takes ${slow ? "longer" : "less time"} to make its ${num(rate * s)} turns.`, mistake: "one-part-only", work: [`${num(now)} ${slow ? "/" : "×"} ${k} = ${num(now * (rate2 / rate))}`] },
      { value: now * (rate2 / rate) ** 2, why: "You used a push that goes as the speed squared. Here there are no whirls, and everything is proportional to the speed.", mistake: "wrong-drag-rule", work: [`${num(now)} ${slow ? "/" : "×"} ${k}² = ${num(now * (rate2 / rate) ** 2)}`] },
      { value: now * (rate / rate2), why: slow ? "You counted the longer time, but not that it swims more slowly during that time." : "You counted the shorter time, but not that it swims faster during that time.", mistake: "one-part-only", work: [`${num(now)} ${slow ? "×" : "/"} ${k} = ${num((now * rate) / rate2)}`] },
    ],
    typed: { unit: "micrometers", hint: "How far does one turn take it? Does that depend on how fast it turns?" },
    solution: [`At first it made ${rate} × ${s} = ${num(rate * s)} turns and got ${num(now)} micrometers ahead. That's ${num(per)} for each turn.`, "Far below R = 1 all forces are proportional to the speed. So push and drag balance in the same way at any speed, and the flow has the same shape.", "Nothing coasts either, so one turn takes it equally far whether it's quick or slow.", `So ${num(rate * s)} turns take it ${num(rate * s)} × ${num(per)} = ${num(now)} micrometers ahead again.`],
    sense: "It's like a screw in wood. How far it goes in depends on the number of turns, not on how fast you turn it.",
    proof: () => { let x = 0; const dt = 1 / rate2 / 100, speed = per * rate2, total = (rate * s) / rate2; for (let time = 0; time < total - dt / 2; time += dt) x += speed * dt; return x; },
  };
}

function onAPost(r: Random, level: Level): Made | null {
  const POSTS = [["A flagpole", [0.06, 0.08, 0.1, 0.12], [4, 5, 6, 8]], ["A lamp post", [0.1, 0.12, 0.15, 0.2], [4, 6, 8]], ["A mast", [0.1, 0.15, 0.2], [6, 8, 10, 12]], ["A young tree trunk without leaves", [0.05, 0.08, 0.1], [2, 3, 4]]] as const;
  if (level === 1) {
    if (r.chance(0.5)) {
      const [wire, mm] = r.pick([["A telephone wire", [3, 4, 5]], ["A steel cable", [5, 8, 10, 16, 20]], ["A thin branch", [4, 5, 8, 10]], ["A guitar string", [0.5, 1]], ["A ship's rope", [10, 20, 25]]] as const), D = r.pick(mm), V = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), f = (0.2 * V) / (D / 1000);
      return {
        question: `${wire} ${num(D)} mm thick is in a wind of ${V} m/s. Whirls come off at f = 0.2 V/D. How many times a second is it tugged back and forth?`,
        right: { value: f, why: `0.2 × ${V} / ${under(D / 1000)} = ${num(f)} times a second.` },
        wrong: [
          { value: f / 1000, why: `${num(D)} mm is ${num(D / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`0.2 × ${V} / ${under(D)} = ${num(f / 1000)}`] },
          { value: 5 * f, why: "The 0.2 is missing. The wind travels five widths between one whirl on a given side and the next.", mistake: "formula-slipped", work: [`${V} / ${under(D / 1000)} = ${num(5 * f)}`] },
          { value: 2 * f, why: "You counted the whirls on both sides. One tug there and one back count as one time.", mistake: "one-part-only", work: [`2 × 0.2 × ${V} / ${under(D / 1000)} = ${num(2 * f)}`] },
          { value: (0.2 * D) / 1000 / V, why: "Your fraction is upside down. More wind makes a higher note.", mistake: "formula-slipped", work: [`0.2 × ${num(D / 1000)} / ${V} = ${num((0.2 * D) / 1000 / V)}`] },
        ],
        typed: { unit: "Hz", hint: "Convert the thickness to meters. The wind travels five widths between one whirl on a given side and the next." },
        solution: [`Between one whirl on a given side and the next, the wind travels five widths: 5 × ${num(D / 1000)} = ${num((5 * D) / 1000)} m.`, `At ${V} m/s that takes ${num((5 * D) / 1000 / V)} s.`, `So it happens 1 / ${under((5 * D) / 1000 / V)} = ${num(f)} times a second.`],
        sense: f < 20 ? "That's too slow to hear, but you can see something sway at that rate." : f < 3000 ? "That's a note you can hear." : "That's a very high whistle.",
        proof: () => { let t = 0, x = 0; const dt = D / 1000 / V / 5000; while (x < (5 * D) / 1000) { x += V * dt; t += dt; } return 1 / t; },
      };
    }
    const [post, widths, heights] = r.pick(POSTS), D = r.pick(widths), L = r.pick(heights), V = r.pick([5, 8, 10, 12, 15, 20, 25]), C = r.pick([1, 1.1, 1.2]), F = 0.5 * C * 1.2 * V * V * D * L;
    if ((1.2 * V * D) / 0.000018 > 220000) return null;
    return {
      question: `${post} is ${num(D * 100)} cm thick and ${L} m high, and the wind blows at ${V} m/s. Take a drag coefficient of C = ${num(C)} and air of 1.2 kg/m³. How hard does the wind push on it?`,
      right: { value: F, why: `F = ½ C ρ V² D L = ½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N.` },
      wrong: [
        { value: 2 * F, why: "The ½ got lost. When you bring a stream to a stop, the pressure is ½ ρ V².", mistake: "formula-slipped", work: [`${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(2 * F)} N`] },
        { value: F / V, why: "The speed has to be squared. At this size, the drag goes as the speed squared.", mistake: "wrong-drag-rule", work: [`½ × ${num(C)} × 1.2 × ${V} × ${num(D)} × ${L} = ${num(F / V)}`] },
        { value: PI * F, why: "You used the whole surface, all the way around. What counts is the area facing the wind, thickness times height.", mistake: "drag-is-rubbing", work: [`π × ${num(D)} × ${L} = ${num(PI * D * L)} m²`, `${num(0.5 * C * 1.2 * V * V)} × ${num(PI * D * L)} = ${num(PI * F)} N`] },
        { value: F * 100, why: `${num(D * 100)} cm is ${num(D)} m.`, mistake: "units-slipped", work: [`½ × ${num(C)} × 1.2 × ${V * V} × ${num(D * 100)} × ${L} = ${num(F * 100)}`] },
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. The area is the one facing the wind." },
      solution: [`When you bring a stream to a stop, the pressure is ½ ρ V² = ½ × 1.2 × ${V}² = ${num(0.6 * V * V)} Pa.`, `The area facing the wind is ${num(D)} × ${L} = ${num(D * L)} m².`, `Pressure × area is ${num(0.6 * V * V * D * L)} N. ${C === 1 ? `With C = 1, that's exactly what the post feels: ${num(F)} N.` : `The post actually feels C = ${num(C)} times that: ${num(F)} N.`}`],
      sense: `That's like the weight of ${num(F / 10, 2)} kg. Air without any friction wouldn't push at all.`,
      proof: () => area((z) => C * 0.5 * 1.2 * V * V * (z >= 0 ? D : 0), 0, L, 100),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const D = r.pick([2, 3, 4, 5, 6, 8, 10]), V = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20]), f = (200 * V) / D, L = r.pick([10, 20, 30, 50]), F = 0.5 * 1.2 * V * V * (D / 1000) * L;
      if (Math.abs(round(f, 4) - f) > 1e-9) return null;
      return {
        question: `A wire ${D} mm thick hums in the wind at ${num(f)} Hz. Whirls come off at f = 0.2 V/D. How hard does the wind push on ${L} m of this wire? Take C = 1 and air of 1.2 kg/m³.`,
        right: { value: F, why: `The note tells you the wind: V = f D / 0.2 = ${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s. Then F = ½ × 1 × 1.2 × ${V * V} × ${num(D / 1000)} × ${L} = ${num(F)} N.` },
        wrong: [
          { value: 0.5 * 1.2 * (f * D / 1000) ** 2 * (D / 1000) * L, why: "The 0.2 got lost when you worked out the wind. Between one whirl on a given side and the next, the wind travels five widths, not one.", mistake: "formula-slipped", work: [`${num(f)} × ${num(D / 1000)} = ${num((f * D) / 1000)} m/s`, `½ × 1.2 × ${num((f * D) / 1000)}² × ${num(D / 1000)} × ${L} = ${num(0.6 * ((f * D) / 1000) ** 2 * (D / 1000) * L)} N`] },
          { value: 0.6 * V * (D / 1000) * L, why: "For the drag of a wire, the speed has to be squared.", mistake: "wrong-drag-rule", work: [`½ × 1.2 × ${V} × ${num(D / 1000)} × ${L} = ${num(0.6 * V * (D / 1000) * L)}`] },
          { value: V, why: "That's the speed of the wind in m/s. There's one step left, the push.", mistake: "stopped-early", work: [`${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s`] },
          { value: F * 2, why: "The ½ of ½ C ρ V² got lost.", mistake: "formula-slipped", work: [`1.2 × ${V * V} × ${num(D / 1000)} × ${L} = ${num(2 * F)} N`] },
        ],
        typed: { unit: "N", hint: "The note tells you how fast the wind is. Start by solving f = 0.2 V/D for V." },
        solution: [`Solve f = 0.2 V/D for the wind: V = f D / 0.2.`, `V = ${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s.`, `The area facing the wind is ${num(D / 1000)} × ${L} = ${num((D / 1000) * L)} m².`, `F = ½ × 1 × 1.2 × ${V}² × ${num((D / 1000) * L)} = ${num(F)} N.`],
        sense: "So you can hear how hard the wind is pushing on a power line.",
        proof: () => { const v = solve((u) => 1 / ((5 * D) / 1000 / u) - f, 0.01, 500); return area(() => 0.5 * 1.2 * v * v * (D / 1000), 0, L, 100); },
      };
    }
    if (kind === 1) {
      const k = r.pick([1.5, 2, 2.5, 3, 4]), m = r.pick([1, 1, 2, 3, 0.5]), F0 = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), out = F0 * k * k * m, what = r.pick(["a round post", "a flagpole", "a thick cable", "a chimney pipe"]);
      if (Math.abs(out / F0 - 1) < 0.1) return null;
      return {
        question: `The wind pushes on ${what} with ${F0} N. How hard does it push if it blows ${k === 2 ? "twice" : `${num(k)} times`} as fast${m === 1 ? "" : `, on ${what} ${m === 2 ? "twice" : m === 3 ? "three times" : "half"} as thick`}? The drag coefficient C stays the same.`,
        right: { value: out, why: `The push goes as the speed squared, a factor of ${num(k * k)}${m === 1 ? "" : `, and as the thickness, a factor of ${num(m)}`}: ${num(out)} N.` },
        wrong: [
          { value: F0 * k * m, why: "You let the push grow in proportion to the speed. That's true only far below R = 1.", mistake: "wrong-drag-rule", work: [`${num(k)}${m === 1 ? "" : ` × ${num(m)}`} × ${F0} = ${num(F0 * k * m)} N`] },
          m === 1 ? { value: F0 * k ** 3, why: "That's how the power grows, which is force times speed. The force itself grows as the square.", mistake: "formula-slipped", work: [`${num(k)}³ × ${F0} = ${num(F0 * k ** 3)} N`] } : { value: F0 * k * k * m * m, why: "The thickness comes in once. It's part of the area facing the wind, and the height hasn't changed.", mistake: "formula-slipped", work: [`${num(k)}² × ${num(m)}² × ${F0} = ${num(F0 * k * k * m * m)} N`] },
          { value: F0 * (m === 1 ? 1 : m), why: "You left out the speed. In a faster wind each kilogram of air hits harder, and more kilograms arrive.", mistake: "one-part-only", work: [m === 1 ? `The same post, so still ${F0} N` : `${num(m)} × ${F0} = ${num(F0 * m)} N`] },
          ...(m === 1 ? [] : [{ value: F0 * k * k, why: "You left out the thickness. A thicker post gets in the way of more wind.", mistake: "one-part-only", work: [`${num(k)}² × ${F0} = ${num(F0 * k * k)} N`] }]),
        ],
        typed: { unit: "N", hint: "F = ½ C ρ V² D L. Which of the letters change, and with what power do they come in?" },
        solution: ["F = ½ C ρ V² D L. The air, C, and the height stay the same.", `The speed comes in squared: ${num(k)}² = ${num(k * k)}.`, m === 1 ? "The thickness stays the same too." : `The thickness comes in once: ${num(m)}.`, `So the push is ${num(k * k)}${m === 1 ? "" : ` × ${num(m)}`} × ${F0} = ${num(out)} N.`],
        sense: "Twice the wind means four times the push. That's why storms do so much more harm than a stiff breeze.",
        // Count the air that is stopped: in each second a column as long as V arrives, and every kilogram brings V.
        proof: () => { const push = (v: number, d: number) => { let sum = 0; for (let i = 0; i < 100; i++) sum += ((v * d) / 100) * v; return sum; }; return (F0 * push(k, m)) / push(1, 1); },
      };
    }
    const f = r.pick([50, 100, 200, 250, 400, 500, 800, 1000]), V = r.pick([4, 5, 8, 10, 15, 20]), D = (0.2 * V) / f, what = r.pick(["A wire", "A taut string", "A thin cable"]);
    if (D < 0.0004 || D > 0.03) return null;
    return {
      question: `${what} sings at ${num(f)} Hz in a wind of ${V} m/s. Whirls come off at f = 0.2 V/D. How thick is it, in millimeters?`,
      right: { value: D * 1000, why: `D = 0.2 V / f = 0.2 × ${V} / ${under(f)} = ${num(D)} m, or ${num(D * 1000)} mm.` },
      wrong: [
        { value: D, why: "That's in meters. The question asks for millimeters.", mistake: "units-slipped", work: [`0.2 × ${V} / ${under(f)} = ${num(D)}`] },
        { value: D * 5000, why: "The 0.2 got lost. The wind travels five widths between one whirl on a given side and the next, so the wire is only a fifth as thick as that distance.", mistake: "formula-slipped", work: [`${V} / ${under(f)} = ${num(V / f)} m = ${num((V / f) * 1000)} mm`] },
        { value: (0.2 * f) / V, why: "Your fraction is upside down. A higher note comes from a thinner wire.", mistake: "formula-slipped", work: [`0.2 × ${num(f)} / ${V} = ${num((0.2 * f) / V)}`] },
      ],
      typed: { unit: "mm", hint: "How far does the wind travel during one tug back and forth? That distance is five widths of the wire." },
      solution: [`One tug back and forth takes 1/${num(f)} s. In that time the wind travels ${V} / ${under(f)} = ${num(V / f)} m.`, "That's five widths of the wire.", `So the wire is ${num(V / f)} / 5 = ${num(D)} m thick, or ${num(D * 1000)} mm.`],
      sense: "A thick rope hums low, and a thin wire whistles.",
      proof: () => solve((d) => (5 * d) / 1000 / V - 1 / f, 0.01, 1000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const C1 = r.pick([1.2, 1.1, 1]), C2 = r.pick([0.3, 0.35, 0.4]), k = r.pick([1.5, 1.6, 1.75, 1.8, 2, 2.5]), F1 = r.pick([100, 120, 200, 240, 300, 400, 500, 600]), out = (F1 * C2 * k * k) / C1, what = r.pick(["a smooth round post", "a smooth steel pipe", "a smooth round mast"]);
    if (Math.abs(out / F1 - 1) < 0.08) return null;
    return {
      question: `The wind pushes on ${what} with ${F1} N, and the drag coefficient is C = ${num(C1)}. Then the wind grows to ${num(k)} times its speed. The thin layer of air on the surface becomes turbulent, the wake gets narrower, and C falls to ${num(C2)}. How hard does the wind push now?`,
      right: { value: out, why: `V² grows by a factor of ${num(k * k)}, and C changes by a factor of ${num(C2)} / ${under(C1)}. So the push is ${F1} × ${num(k * k)} × ${num(C2)} / ${under(C1)} = ${num(out)} N.` },
      wrong: [
        { value: F1 * k * k, why: "You counted only the speed. The drag coefficient has changed too, and by a lot.", mistake: "one-part-only", work: [`${num(k)}² × ${F1} = ${num(F1 * k * k)} N`] },
        { value: (F1 * C2) / C1, why: "You counted only the smaller drag coefficient, but the wind is faster too.", mistake: "one-part-only", work: [`${num(C2)} / ${under(C1)} × ${F1} = ${num((F1 * C2) / C1)} N`] },
        { value: (F1 * C2 * k) / C1, why: "The speed has to be squared. C only tells you how much of ½ ρ V² the post feels.", mistake: "wrong-drag-rule", work: [`${num(k)} × ${num(C2)} / ${under(C1)} × ${F1} = ${num((F1 * C2 * k) / C1)} N`] },
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. Two of the letters change, one going up and one going down." },
      solution: ["F = ½ C ρ V² D L. The air and the post stay the same, but V and C change.", `V² grows by a factor of ${num(k)}² = ${num(k * k)}.`, `C falls from ${num(C1)} to ${num(C2)}, a factor of ${num(C2 / C1)}.`, `${F1} × ${num(k * k)} × ${num(C2 / C1)} = ${num(out)} N.`],
      sense: out < F1 ? "The wind blows harder and pushes less. That isn't a trick of the formula. People have measured it." : "The push has grown, but far less than the speed squared would tell you.",
      proof: () => { const push = (c: number, v: number) => area(() => c * v * v, 0, 1, 50); return (F1 * push(C2, k)) / push(C1, 1); },
    };
  }
  if (kind === 1) {
    const V = r.pick([5, 6, 8, 10, 12]), k = r.pick([1.25, 1.5, 2]), CA = r.pick([0.3, 0.4, 0.5]), P = 0.6 * CA * V ** 3, ask = r.chance(0.5), out = ask ? P : P * k ** 3, who = r.pick(PEOPLE);
    if (out > 1300) return null;
    return {
      question: ask ? `${who} rides a bicycle at ${V} m/s in still air. The drag coefficient times the area facing the air is ${num(CA)} m², and the air has 1.2 kg/m³. How many watts does it take to push the air aside?` : `${who} rides a bicycle at ${V} m/s in still air and spends ${num(P)} watts on pushing the air aside. How many watts would that take at ${num(V * k)} m/s? The drag coefficient stays the same.`,
      right: { value: out, why: ask ? `The drag is ½ × 1.2 × ${num(CA)} × ${V}² = ${num(P / V)} N. Times ${V} m/s, that's ${num(P)} W.` : `The drag grows as the speed squared, and the watts are drag × speed, so they grow as the cube: ${num(k)}³ = ${num(k ** 3)}, and ${num(k ** 3)} × ${num(P)} = ${num(out)} W.` },
      wrong: ask
        ? [
          { value: P / V, why: "That's the drag in newtons. The watts are force times speed.", mistake: "stopped-early", work: [`½ × 1.2 × ${num(CA)} × ${V}² = ${num(P / V)} N`] },
          { value: 2 * P, why: "The ½ of ½ C ρ V² got lost.", mistake: "formula-slipped", work: [`1.2 × ${num(CA)} × ${V}³ = ${num(2 * P)}`] },
          { value: P / V / V, why: "The speed got lost twice, once in the drag, where it's squared, and once in the watts.", mistake: "wrong-drag-rule", work: [`½ × 1.2 × ${num(CA)} × ${V} = ${num(P / V / V)}`] },
        ]
        : [
          { value: P * k * k, why: "That's how the drag grows. But the bicycle also goes farther against it each second, and that brings in the speed once more.", mistake: "one-part-only", work: [`${num(k)}² × ${num(P)} = ${num(P * k * k)} W`] },
          { value: P * k, why: "You let it grow in proportion to the speed.", mistake: "grows-evenly", work: [`${num(k)} × ${num(P)} = ${num(P * k)} W`] },
          { value: P, why: "Going faster means more drag, and more distance each second.", mistake: "one-part-only", work: [`The same rider, so still ${num(P)} W`] },
        ],
      typed: { unit: "W", hint: "Find the drag first. Then remember that the work done each second is force × speed." },
      solution: ask ? [`The drag is ½ ρ V² times ${num(CA)} m²: ½ × 1.2 × ${V}² × ${num(CA)} = ${num(P / V)} N.`, `Each second, the bicycle goes ${V} m against it.`, `The work done each second is ${num(P / V)} × ${V} = ${num(P)} W.`] : ["The drag grows as the speed squared.", "The work done each second is drag × speed, so the speed comes in three times in all.", `${num(k)}³ = ${num(k ** 3)}, and ${num(k ** 3)} × ${num(P)} = ${num(out)} W.`],
      sense: `A trained rider can keep up 200 to 300 watts. ${out > 400 ? "So this is only for a sprint." : "So this can be done."}`,
      proof: () => { const v = ask ? V : V * k; let work = 0; const n = 1000, dt = 1 / n; for (let i = 0; i < n; i++) work += 0.5 * 1.2 * CA * v * v * (v * dt); return work; },
    };
  }
  const [post, widths, heights] = r.pick(POSTS), D = r.pick(widths), L = r.pick(heights), V = r.pick([10, 12, 15, 20]), C = r.pick([1, 1.2]), F = 0.6 * C * V * V * D * L, M = (F * L) / 2;
  if ((1.2 * V * D) / 0.000018 > 220000) return null;
  return {
    question: `${post} is ${num(D * 100)} cm thick and ${L} m high. The wind blows at ${V} m/s, the same at every height. Take C = ${num(C)} and air of 1.2 kg/m³. How large is the twist, in newton meters, with which the wind tries to break it off at the bottom?`,
    right: { value: M, why: `The push is ½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N. On average it acts at half the height, ${num(L / 2)} m up: ${num(M)} N·m.` },
    wrong: [
      { value: F * L, why: "You let the whole push act at the top. It's spread over the whole height, so on average it acts halfway up.", mistake: "one-part-only", work: [`${num(F)} × ${L} = ${num(F * L)} N·m`] },
      { value: F, why: "That's the push in newtons. The twist is force times the distance from the bottom.", mistake: "stopped-early", work: [`½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N`] },
      { value: M / V, why: "For the drag of a post, the speed has to be squared.", mistake: "wrong-drag-rule", work: [`½ × ${num(C)} × 1.2 × ${V} × ${num(D)} × ${L} × ${num(L / 2)} = ${num(M / V)}`] },
    ],
    typed: { unit: "N·m", hint: "Find the whole push first. Then ask how high up it acts, on average." },
    solution: [`The area facing the wind is ${num(D)} × ${L} = ${num(D * L)} m².`, `The push is ½ × ${num(C)} × 1.2 × ${V}² × ${num(D * L)} = ${num(F)} N.`, `It's spread evenly from bottom to top, so on average it acts at ${num(L / 2)} m.`, `Twist = ${num(F)} × ${num(L / 2)} = ${num(M)} N·m.`],
    sense: "A post twice as high gets twice the push at twice the height, so four times the twist. That's why high masts need ropes.",
    proof: () => area((z) => 0.5 * C * 1.2 * V * V * D * z, 0, L, 1000),
  };
}

const skinAndWake = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["the blades of a fan", "the blades of a wind turbine", "the roof of a car that drives every day", "the propeller of a small plane"]);
      return {
        question: `There's fine dust on ${thing}, even though air rushes past all the time. Why doesn't the dust get blown off?`,
        right: ["Right at the surface, the air doesn't move past it", "The last layer of air sticks to the surface and goes along with it, and the finest dust lies inside that layer."],
        wrong: [["The surface isn't polished enough for the air to slip along it", "Air sticks to a polished surface just as well. Even glass and new paint get dusty.", "slips-along"], ["The air is too light to move any dust", "A little farther out it carries sand and leaves. What's missing right at the surface is speed, not strength.", "side-effect"]],
        solution: ["Go down through the air toward the surface, layer by layer. The speed gets smaller and smaller.", "The last layer moves exactly as the surface itself does.", "So dust that's finer than this slow layer feels no wind, while larger grains stick out of it and get carried off."],
        sense: "One stroke of your finger does what a whole day of wind can't.",
        because: "If the air slid along the surface, its speed would jump from full to zero across no distance at all, and the friction there would be infinite.",
      };
    },
    (r) => {
      const [pipe, v] = [r.pick(["a polished steel pipe", "a smooth glass tube", "a new copper pipe", "a smooth plastic hose"]), r.pick([1, 2, 3, 5])];
      return {
        question: `Water rushes through ${pipe}, moving at ${v} m/s in the middle. How fast does it move right at the wall?`,
        right: ["Not at all, because water sticks to the wall", "It sticks to every ordinary wall, smooth or rough, and the speed climbs from zero there."],
        wrong: [[`At ${v} m/s too, because the wall is so smooth`, "Smoothness doesn't matter. The molecules at the wall are held there, and the next ones slide over them.", "slips-along"], ["Only a little slower than in the middle", "It's always slower near the wall, and right at the wall it's zero, in every ordinary pipe anyone has measured.", "slips-along"]],
        solution: ["Start at the wall. The last layer of water sticks to it.", "The next layer slides over that one and is a little faster, and so on.", "So the speed climbs from zero to its full value. How steeply depends on the flow, but it always starts at zero."],
        sense: "That's why pipes need a push at all. If water slipped along the wall, it would coast through forever.",
        because: "The pressure drops along every real pipe, so something must be holding the water back. That's the wall, acting through the layers that slide over each other.",
      };
    },
    (r) => {
      const ball = r.pick(["a golf ball", "an orange", "a tennis ball"]);
      return {
        question: `Two balls the size of ${ball} fly at the same speed, fast enough to have a wide wake. One is polished. The other has a rough surface that makes the thin layer of air on it turbulent. Which one feels less drag?`,
        right: ["The rough one, because its wake is narrower", "A turbulent layer mixes in fast air from outside, so it holds on longer and comes off farther back."],
        wrong: [["The polished one, because less air rubs along it", "It does rub less. But at this speed nearly all the drag comes from the wake, and the wake behind the polished ball is wider.", "drag-is-rubbing"], ["Both the same, because they're the same size", "The size is the same, but the drag also depends on where the layer of air comes off.", "one-part-only"]],
        solution: ["At this speed the drag comes from the wake: high pressure in front, low pressure behind.", "How wide the wake is depends on where the thin layer of air comes off the ball.", "A turbulent layer keeps getting fast air from outside, so it makes it farther around to the back before it comes off.", "That makes the wake narrower and the drag smaller, even though the surface rubs a little more."],
        sense: "That's what the dimples are for. Without them, a golf ball flies only about half as far.",
        because: "Put smoke in a wind tunnel and compare the two wakes. The one behind the rough ball is clearly thinner, and a thinner wake means that less air got dragged along.",
      };
    },
    (r) => {
      const [thing, where] = r.pick([["a flat board", "the wind"], ["a plate", "a river"], ["a thin tray", "the wind"], ["a flat paddle", "the water beside a boat"]] as const);
      return {
        question: `Hold ${thing} in ${where}, first edge-on to the stream and then face-on. The surface is the same both times. When does it get pushed harder?`,
        right: ["Face-on, because a wide wake opens up behind it", "The stream can't close behind the wide face. High pressure in front and low pressure behind make most of the drag."],
        wrong: [["The same both times, because the same surface rubs", "The rubbing is small both times. The push on the face comes from the pressure, and that's much stronger.", "drag-is-rubbing"], ["Edge-on, because then the stream rubs along both sides", "It does rub along both sides. But rubbing is weak in air and water, and there's hardly any wake.", "drag-is-rubbing"]],
        solution: ["There are two kinds of drag: rubbing along the surface, and high pressure in front with a wake behind.", "In wind and water, the rubbing on something this small is weak both times.", "Face-on, a wide wake opens up, and nothing behind balances the pressure in front.", "So the push is far larger that way."],
        sense: "You can feel it with your flat hand out of the window of a slow car.",
        because: "Edge-on, the stream behind flows on as before. Face-on, it whirls wildly, and the energy for those whirls has to come from somewhere.",
      };
    },
    (r) => {
      const what = r.pick(["a bridge pier", "a big stone", "a tree trunk", "a post"]);
      return {
        question: `Water has very little friction. What does the water look like behind ${what} in a river?`,
        right: ["Full of whirls, even though the friction is so small", "Right next to the surface even a tiny friction counts. That's where the whirls start, and the stream carries them off."],
        wrong: [["Nearly as smooth as in front, because the friction is so small", "That's how dry water would do it. But real water sticks to the surface, and that changes everything behind it.", "small-friction"], ["Like honey, where the stream closes quietly behind it", "Honey is ten thousand times as viscous. With as little friction as water has, the thin layer comes off and breaks up into whirls.", "small-friction"]],
        solution: ["The water sticks to the surface and moves fast a little farther out. So the thin layer in between is full of vorticity.", "On the back side, that layer comes off and drifts out into the stream.", "Friction is small, so the whirls live long and drift far."],
        sense: "Stand on any bridge and look down on the downstream side.",
        because: "The Reynolds number of something like this is a hundred thousand or more. Nobody has ever seen a quiet flow behind a blunt body at a number that large.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(["The body of a fast plane", "The body of a trout", "The body of a dolphin", "A submarine"]);
      return {
        question: `${who} is rounded in front and ends in a long slim tail. Why does it have that tail instead of being cut off short?`,
        right: ["So the stream can close without coming off", "Along a slim tail the pressure rises gently. The slow layer makes it to the end, and there's hardly any wake."],
        wrong: [["So there's less surface to rub along", "A long tail has more surface, not less. It's worth it because the wake is so much smaller.", "drag-is-rubbing"], ["So it can cut through the stream more easily", "Cutting would be the job of the front, and the front can be quite round. What happens behind matters more.", "side-effect"]],
        solution: ["Behind the thickest part the pressure rises again, and the slow layer has to run up against it.", "If the body ends abruptly, the pressure rises steeply. The layer stalls, comes off, and makes a wide wake.", "If the body narrows slowly, the pressure rises gently, and the layer stays on almost to the end."],
        sense: "Round in front and slim behind is the shape of a trout, not of an arrow.",
        because: "Turn a body like this around, slim end first, and its drag grows a lot, even though the surface is the same.",
      };
    },
    (r) => {
      const place = r.pick(["between the wings of old airplanes", "to hold the tails of early airplanes", "on the frames of early gliders"]);
      return {
        question: `People used thin round wires ${place}. A strut shaped like a slim drop can be about ten times as thick and still have no more drag than the wire. How can that be?`,
        right: ["The wire leaves a wide wake, and the strut hardly any", "The layer of air comes off the round wire at the back. On the slim drop it stays on almost to the end."],
        wrong: [["The strut is smoother, so less air rubs along it", "The strut has far more surface than the wire, so there's even more rubbing on it. The difference is the wake.", "drag-is-rubbing"], ["The strut is stiffer and doesn't shake in the wind", "It is stiffer, but the shaking costs very little. The steady push comes from the wake.", "side-effect"]],
        solution: ["The drag of blunt things comes from the wake, where the pressure is low.", "A round wire ends abruptly. The layer of air comes off, and the wake is about as wide as the wire.", "Behind the drop the stream closes gently, and the wake is only a thin thread.", "So a drag coefficient ten times smaller makes up for being ten times as thick."],
        sense: "Once people understood this, the wires disappeared from airplanes.",
        because: "In the formula F = ½ C ρ V² D L, the drop has a large D and a tiny C, so the product can come out the same.",
      };
    },
    (r) => {
      const [k, root] = r.pick([[4, 2], [9, 3], [25, 5], [100, 10]] as const), thing = r.pick(["a post", "a long round rod", "an upright pipe"]);
      return {
        question: `A liquid streams past ${thing} at a high Reynolds number. Now you use a liquid that's ${k} times less viscous, with the same density and speed. What happens to the thin layer on the front side and to the wake?`,
        right: [`The layer gets ${root} times thinner, and the wake stays`, `The thickness goes as D/√R, so ${k} times the R means 1/${root} of it. But even a thinner layer comes off at the back and fills the wake.`],
        wrong: [["The layer disappears, and the wake with it", "It gets thinner but never disappears, because the liquid still sticks to the wall. So there's always something to come off.", "small-friction"], [`The layer gets ${k} times thinner, and the wake narrows in step`, `The thickness goes as the square root, so it's ${root} times. And how wide the wake is depends on where the layer comes off, not on how thick it is.`, "grows-evenly"]],
        solution: [`${k} times less viscous means ${k} times the Reynolds number.`, `The layer has a thickness of D/√R, so it gets √${k} = ${root} times thinner.`, "However thin it is, the speed climbs from zero to full inside it, so it's full of vorticity.", "It comes off at the back just as before. So the wake stays, and it gets wilder."],
        sense: "That's why real water never turns into dry water, however little friction it has.",
        because: "The drag coefficient of a post stays near 1 while the Reynolds number grows a hundredfold. If the wake went away with the friction, C would have to go to zero.",
      };
    },
    (r) => {
      const ring = r.pick(["a box with a round hole, filled with smoke", "a soft plastic bottle with a little smoke in it", "a paper cup with a hole in the bottom and a sheet of rubber on top, filled with fog"]);
      return {
        question: `Tap ${ring}, and a ring of whirling smoke comes out. Air without friction could never start to whirl. Where does the whirling come from?`,
        right: ["From the slowed air that comes off at the edge", "The air sticks to the wall of the hole and moves fast a little farther in. That thin layer is full of vorticity, and it rolls up when it comes off."],
        wrong: [["From the pressure of the tap, which twists the air", "Pressure pushes but can't make the air spin. It dropped out of the equation for the vorticity.", "side-effect"], ["From the smoke, whose grains drag the air around", "The smoke only lets you see the ring. Without smoke the ring still comes out, and it can blow out a candle.", "side-effect"]],
        solution: ["In air of even density, vorticity can only come from friction at a wall.", "The air sticks to the wall of the hole and rushes through the middle, so the layer at the wall is full of vorticity.", "That layer comes off at the edge, all the way around at once, and rolls up into a ring."],
        sense: "After that, friction hardly matters, and the ring keeps spinning for many meters.",
        because: "Take the curl of the whole equation. Pressure and gravity drop out, and the only term that can bring in anything new is friction, which does it at the walls.",
      };
    },
    (r) => {
      const [who, front] = r.pick([["A cyclist", "another cyclist"], ["A speed skater", "another skater"], ["A small car", "a big truck"], ["A runner in a strong headwind", "another runner"]] as const);
      return {
        question: `${who} close behind ${front} needs much less effort at the same speed. Why?`,
        right: ["The air in the wake moves along, so there's less wind", "The one in front has already set that air moving. The drag goes as the square of the speed at which the air meets you."],
        wrong: [["The air has been rubbed thin and slips past more easily", "The air in the wake is as dense and as viscous as any other. It's just moving along.", "drag-is-rubbing"], ["The one in front pulls with the draft, like a rope", "There is lower pressure back there, but it's no rope. The main thing is that the one behind meets less wind.", "side-effect"]],
        solution: ["Behind a blunt body there's a wake, where the air whirls and moves along with the body.", "Anyone inside the wake meets that air at a lower speed.", "The drag goes as the square of that speed, so a little less wind is a lot less drag."],
        sense: "Racing cyclists save a third of the effort or more this way, and they take turns in front.",
        because: "Think of the energy. The one in front pays for setting the air in motion, and the one behind finds it already moving.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["a smooth ball", "a smooth round post", "a smooth round tower model"]);
      return {
        question: `You slowly turn up the wind on ${thing} in a wind tunnel. Over a certain range of speeds the push gets smaller, even though the wind gets stronger. What's going on?`,
        right: ["The thin layer turns turbulent, and the wake gets narrower", "A turbulent layer mixes in fast air from outside, so it makes it farther up against the rising pressure at the back."],
        wrong: [["There's so little friction now that the air flows as if it had none", "Then the push would have to go to zero. But C falls to about a quarter and later rises again.", "small-friction"], ["At a speed like that, the air slips along the surface", "It sticks at every speed. What changes is the layer above those last molecules.", "slips-along"]],
        solution: ["The push is ½ C ρ V² times the area. V² is growing, so C must be falling quickly.", "C depends on the wake, and the wake depends on where the layer comes off.", "At a Reynolds number of a few hundred thousand, the layer itself turns turbulent. It gets fast air from outside and holds on longer.", "The wake gets narrower and C falls to about a quarter. In this range, that beats the growth of V²."],
        sense: "Dimples and rough surfaces make this happen at a lower speed.",
        because: "Glue a thin wire around it, a little in front of the widest part. That trips the layer into turbulence, and the drag drops at a speed where it wouldn't have dropped yet.",
      };
    },
    (r) => {
      const [fins, on, it] = r.pick([["Rows of small upright fins stand", "the wings of some planes", "They clearly add"], ["Small upright tabs stand", "the blades of some wind turbines", "They clearly add"], ["A strip of rough tape is glued", "the front of the wings of some model gliders", "It clearly adds"]] as const);
      return {
        question: `${fins} on ${on} to stir up the thin layer of air at the surface. ${it} some rubbing. So what ${it.startsWith("It") ? "is it" : "are they"} good for?`,
        right: ["The stirred layer comes off the surface later", "So the stream holds on even when the surface is tilted steeply. The layer mixes in fast air from outside, and that takes it farther up against the rising pressure."],
        wrong: [["The air gets led along without friction", "The friction gets a little larger, not smaller. It's still worth it, because it avoids the wide wake.", "slips-along"], ["The surface gets larger, so it lifts more", "It hardly gets any larger. What counts is what happens to the layer of air farther back.", "side-effect"]],
        solution: ["On a wing that's tilted steeply, the pressure on the upper side rises quickly toward the back.", "A slow, quiet layer can't make it up there. It comes off, a wide wake opens up, and the lift breaks down.", "Stirring brings fast air from outside down to the surface, and now the layer has enough speed to reach the back edge.", "A little more rubbing is the price for a much smaller wake."],
        sense: "It's the golf ball's dimples again, in another place.",
        because: "You can measure it. With a stirred layer, the wing can be tilted more steeply before the stream comes off.",
      };
    },
    (r) => {
      const [n, things] = r.pick([["a million", ["the wing of a glider", "a cyclist", "a bridge pier"]], ["ten million", ["a bus", "the wing of a passenger plane", "a large sailboat"]], ["a hundred thousand", ["the wing of a gull", "a kicked football", "a flagpole in the wind"]]] as const), R = n, thing = r.pick(things);
      return {
        question: `In the equation without meters, friction has a factor of 1/R in front of ∇²v. For ${thing}, at a Reynolds number of ${R}, why can't you just cross out that term?`,
        right: ["Because in the thin layer ∇²v is about as large as R", `There it's about ${n}, so the product is about 1. The speed climbs from 0 to 1 within a tiny distance, and the slope of a slope divides by that distance twice.`],
        wrong: [[`You can. The error is only one part in ${n}`, "That's true far from the wall. In the thin layer, the other factor is as enormous as this one is tiny, and that layer feeds the whole wake.", "small-friction"], ["Because friction gets stronger, the larger R is", "R has the viscosity on the bottom, so a larger R means friction counts for less. You still can't cross it out.", "formula-slipped"]],
        solution: ["Measure lengths in units of D and speeds in units of V. The speed is 0 at the wall and 1 a little farther out.", "It climbs within a layer 1/√R thick.", "So the slope there is about √R. It changes by that much within 1/√R, which makes ∇²v about R.", "Then (1/R) ∇²v is about 1, as large as all the other terms."],
        sense: "A tiny number times an enormous one doesn't have to be small.",
        because: "If you cross it out, the equation lets the fluid slide along the wall. Then the drag comes out as zero, and nobody has ever measured that.",
      };
    },
    (r) => {
      const body = r.pick(["a round post", "a ball", "an egg-shaped balloon"]);
      return {
        question: `The thin layer of slowed air stays on the front of ${body} and comes off at the back. Why there?`,
        right: ["At the back it has to run from low pressure up to high", "It's too slow for that, because friction has used up its speed. The stream outside is fast enough to make it."],
        wrong: [["The stream holds it down in front, but nothing holds it down at the back", "If the stream closed, the pressure at the back would even be high. What counts is how the pressure changes along the way.", "side-effect"], ["There's more rubbing at the back", "There's even less rubbing there. The layer doesn't come off because it's held too tightly, but because it stalls and turns back.", "drag-is-rubbing"]],
        solution: ["From the front to the side the stream speeds up, so the pressure falls along the way and pushes the layer on.", "From the side to the back the stream slows down again, so the pressure rises along the way and pushes the layer back.", "The fast stream has enough speed to make it. The slow layer doesn't, so it stops, turns back, and lifts off."],
        sense: "It's like coasting up a hill. If you're too slow at the bottom, you don't reach the top.",
        because: "A slim tail makes the hill gentle, and the layer stays on. A blunt end makes it steep, and the layer comes off right away.",
      };
    },
    (r) => {
      const big = r.pick(["A truck", "A bus", "A delivery van"]);
      return {
        question: `${big} has a rounded front and a flat back, like a box. What helps more against its drag on the highway: polishing its sides, or adding flaps that narrow it toward the back?`,
        right: ["The flaps, because they make the wake narrower", "The box leaves a wake as large as its back. If the stream can turn inward a little before it comes off, the wake shrinks."],
        wrong: [["Polishing, because then the air slides past better", "At this speed the rubbing is only a small part. Most of the drag comes from the low pressure behind the flat back.", "drag-is-rubbing"], ["Neither, because at this speed the friction of the air is practically zero", "The friction is small, but it makes the layer that comes off at the edges. Without it there would be no drag at all.", "small-friction"]],
        solution: ["The Reynolds number is in the millions, so the drag comes from the wake.", "Behind a flat back the stream comes off at the edges, and the wake is as wide and as high as the box.", "Flaps that lead inward let the stream close a little before it comes off.", "That makes the area of low pressure behind smaller, so there's less drag."],
        sense: "Many trucks have flaps like these today, and they save several percent of the fuel.",
        because: "The engine pays for the whirls it leaves behind. Fewer and smaller whirls on the road mean less fuel, whatever the paint looks like.",
      };
    },
  ],
});

const quietOrWild = fromCases({
  1: [
    (r) => {
      const [now, next, same, chaos] = r.pick([
        ["the water closes smoothly behind it", "Two whirls that stay behind it", "The same smooth picture, only faster", "Wild whirls of all sizes at once"],
        ["two whirls sit still behind it", "The whirls leave one by one, left and right, in a neat street", "The same two whirls, only turning faster", "Wild chaos at once, with no order in between"],
        ["whirls leave it one by one, left and right, in a neat street", "The street gets ragged, with threads and curls of all sizes", "The same neat street, only faster and faster", "The stream closes smoothly again"],
      ] as const), post = r.pick(["a round post", "a thick wire", "a round rod"]);
      return {
        question: `In a stream past ${post}, ${now}. Then the stream slowly gets faster and faster. What's the next new picture behind it?`,
        right: [next, "The Reynolds number grows and passes the next limit, and a new pattern appears."],
        wrong: [[same, "That's true for a while. But when the Reynolds number passes a limit, the picture itself changes.", "only-faster"], [chaos, chaos.startsWith("The stream") ? "Friction does count for less at higher speed. But the thin layer still comes off the post, and the flow gets wilder, not calmer." : "A post has several orderly stages between smooth and wild, and each lasts over a wide range of speeds.", chaos.startsWith("The stream") ? "small-friction" : "one-switch"]],
        solution: ["More speed means a larger Reynolds number, since V is on top in ρ V D / η.", "Below about 5 the water closes smoothly. From about 5 to 50, two whirls sit there and stay.", "Above about 50 they leave one by one, left and right, and above a few hundred the street gets ragged."],
        sense: "All of this is in one short equation, with one number turned up.",
        because: "Photograph the flow at the same Reynolds number in air, water, and oil, and you always get the same picture.",
      };
    },
    (r) => {
      const smoke = r.pick(["a candle that has just been blown out", "an incense stick", "a match that has just gone out"]);
      return {
        question: `In a still room, the smoke of ${smoke} rises as a smooth thread. Some way up it breaks into curls. Why there?`,
        right: ["Because its Reynolds number grows on the way up", "It gets faster and wider as it rises. Where ρ V D / η passes its limit, friction can't keep the thread in order anymore."],
        wrong: [["Because the air is less viscous up there", "The air in the room is the same everywhere, and the little bit that the smoke cools hardly changes its viscosity.", "side-effect"], ["Because every smooth flow breaks up after a certain time", "Time alone doesn't do it. Oil in a thin pipe can stay smooth for kilometers. What counts is the Reynolds number.", "side-effect"]],
        solution: ["Warm smoke is lighter than the air, so it gets pushed up faster and faster.", "It also gets wider, because it drags air along.", "V and D both grow, so the Reynolds number grows too.", "At a certain height it passes the limit, and the thread breaks up."],
        sense: "Any small draft makes it happen a bit lower.",
        because: "With a smaller glow the thread is weaker, and the smooth part gets longer, because it takes more height to reach the same number.",
      };
    },
    (r) => {
      const quiet = r.chance(0.5), R = quiet ? r.pick([200, 500, 800, 1200, 1500]) : r.pick([8000, 20000, 50000, 100000]), where = r.pick(["a water pipe", "an oil pipe", "a glass tube"]);
      return {
        question: `In ${where}, the Reynolds number, calculated with the width of the pipe, is ${num(R)}. What does the flow look like?`,
        right: quiet ? ["Smooth, fastest in the middle, following a parabola", "Below about 2,000, friction keeps the flow in order."] : ["Wild, with whirls of many sizes", "Far above 2,000, friction can't keep the flow in order anymore."],
        wrong: quiet ? [["Wild, because water and oil always whirl a little", "Small whirls do turn up. But below about 2,000, every one of them dies out again.", "side-effect"], ["Equally fast everywhere, right up to the wall", "The liquid sticks to the wall, so it's at rest there and fastest in the middle.", "slips-along"]] : [["Smooth, following a parabola, only faster", "The parabola holds only below about 2,000. Above that, the picture itself changes.", "only-faster"], ["In neat rings, one behind the other", "You get neat rings between two turning cylinders. A pipe has no orderly stage like that.", "side-effect"]],
        solution: ["For a pipe the limit is about 2,000.", quiet ? `${num(R)} is below that, so friction uses up any small whirl.` : `${num(R)} is far above that, so small whirls grow and break up into more.`, quiet ? "So the layers slide smoothly over each other, at rest at the wall and fastest in the middle." : "So the parabola is gone, and it takes much more push than a smooth flow would."],
        sense: quiet ? "You find flows like this in thin tubes, in slow oil, and in the small vessels of your body." : "The water pipes in a house are usually like this.",
        because: quiet ? "Let a thread of color into the pipe, and it runs through as a straight line without mixing." : "Let a thread of color into the pipe, and after a short distance the whole pipe is colored.",
      };
    },
    (r) => {
      const tap = r.pick(["a kitchen tap", "a garden tap", "a bathroom tap"]);
      return {
        question: `Open ${tap} a little, and the water comes down like a rod of clear glass. Open it wide, and it's rough and noisy. What has changed?`,
        right: ["The speed, and with it the Reynolds number", "When ρ V D / η is above its limit, the mass of the water wins over the friction, and the flow gets wild."],
        wrong: [["Only the amount. It's the same flow, just faster", "Look at it: one is clear and quiet, and the other is full of whirls. A new Reynolds number has brought a new picture.", "only-faster"], ["The water has become less viscous", "It's the same water at the same temperature, so its η hasn't changed.", "side-effect"]],
        solution: ["The water is the same, so ρ and η don't change.", "But it moves faster, and that makes ρ V D / η larger.", "Above the limit, friction can't use up the small whirls anymore. They grow, and the stream gets rough."],
        sense: "You can watch the change at any tap if you turn it slowly.",
        because: "Try it with syrup. However wide you open the tap, it stays smooth, because its number stays small.",
      };
    },
    (r) => {
      const cup = r.pick(["water", "thin oil", "alcohol"]);
      return {
        question: `The gap between two upright cylinders is filled with ${cup}. The outer one stands still, and you turn the inner one, slowly at first and then faster and faster. What happens?`,
        right: ["Quiet circles, and then neat rings", "The rings are stacked like doughnuts. The fast fluid is on the inside and gets thrown outward, and above a certain speed friction can't stop it anymore."],
        wrong: [["Quiet circles all the time, only faster", "That's true up to a certain speed. Then the fluid starts to roll in and out as well.", "only-faster"], ["Quiet circles, and then chaos at once", "Chaos comes too, but later. First there are neat rings, and then rings that wave.", "one-switch"]],
        solution: ["The fluid next to the inner cylinder is the fastest. Anything that circles tends to fly outward, and the fast fluid most of all.", "As long as it's slow, friction keeps the order.", "Above a certain speed the fluid breaks out at regular places and comes back in between them. That makes the rings."],
        sense: "G. I. Taylor calculated the speed at which the first rings appear, and then he saw them there.",
        because: "What flows outward in one place has to come back in somewhere else, so the fluid has to split up into rolling rings.",
      };
    },
  ],
  2: [
    (r) => {
      const inner = r.chance(0.5), liquid = r.pick(["water", "oil", "alcohol"]);
      return {
        question: `Between two upright cylinders there's ${liquid}, and only the ${inner ? "inner" : "outer"} one turns. By chance, a small bit of ${liquid} slips a little outward. What happens to it?`,
        right: inner ? ["It gets thrown out farther, because it's too fast for its new place", "It keeps speed × distance, so it loses only a little speed. The fluid that belongs there is much slower, and the pressure is just enough for that."] : ["It gets pushed back, because it's too slow for its new place", "It keeps speed × distance, so it gets a little slower. But the fluid that belongs there is faster, and the pressure is strong enough for that."],
        wrong: inner ? [["It gets pushed back, because the pressure is higher farther out", "The pressure is higher there, but it's only enough for the slow fluid that belongs there. For this fast bit it's too weak.", "no-throw"], ["It stays at its new place, because only the sliding of the layers counts", "That would be true if only friction counted. But the bit is circling, and it's too fast for this place.", "no-throw"]] : [["It gets thrown out farther, as in every circle", "Everything that circles does tend to fly outward. But the pressure here is strong enough for faster fluid, so it more than holds this slow bit.", "no-throw"], ["It stays at its new place, because only the sliding of the layers counts", "That would be true if only friction counted. But the pressure here pushes inward with more than this slow bit needs.", "no-throw"]],
        solution: ["The bit keeps its angular momentum, mass × speed × distance from the middle. So farther out it's a little slower than before.", inner ? "The inner cylinder drags the fluid, so it's fast inside and slow outside. At its new place the bit is faster than everything around it." : "The outer cylinder drags the fluid, so it's slow inside and fast outside. At its new place the bit is slower than everything around it.", "The pressure at each place is just enough to hold in the fluid that belongs there.", inner ? "That's too weak for the fast bit, so it keeps going outward. This flow breaks up easily." : "That's more than the slow bit needs, so it gets pushed back. This flow stays quiet up to high speeds."],
        sense: `So if you want to measure viscosity at a high speed, turn the outer cylinder.`,
        because: inner ? "Taylor's rings appear in exactly this case, at a much lower speed than any trouble in the other one." : "With the outer cylinder turning, you get to a far higher speed before anything goes wrong.",
      };
    },
    (r) => {
      const [thick, thin] = r.pick([["honey", "water"], ["syrup", "tea"], ["cold oil", "alcohol"]] as const);
      return {
        question: `Pull a spoon through a bowl of ${thick}, and then just as fast through a bowl of ${thin}. Behind the spoon the ${thin} is full of whirls, but the ${thick} isn't. What makes the difference?`,
        right: [`The Reynolds number, which is far larger in the ${thin}`, "Size, speed, and density are nearly the same. But the viscosity is on the bottom, and it's very different."],
        wrong: [[`The weight, because the ${thick} is heavier`, "It's only a little denser, if at all. And more density would make the Reynolds number larger, not smaller.", "side-effect"], [`Nothing special. The ${thick} whirls as well, only more slowly`, "Look closely, and you'll see the lines close quietly behind the spoon. No whirl ever starts there.", "only-faster"]],
        solution: ["R = ρ V D / η compares how strongly the liquid tends to keep going with how strongly friction holds it back.", `The spoon and its speed are the same, and the densities are nearly the same.`, `But ${thick} is far more viscous, so R is small there, and friction uses up every whirl.`],
        sense: `If you could pull the spoon through the ${thick} thousands of times faster, you'd get whirls there too.`,
        because: "Choose the sizes and speeds so that R is the same in both, and the two flows look the same.",
      };
    },
    (r) => {
      const [a, b, numbers] = r.pick([["a wire 1 mm thick in water", "a pole 20 cm thick in thick oil", [20, 100, 150]], ["a hair in the wind", "a finger in olive oil", [20, 30]], ["a straw in slow water", "a tree trunk in very thick syrup", [20, 100, 150]]] as const), R = r.pick(numbers);
      return {
        question: `Two round things stand in streams: ${a}, and ${b}. The Reynolds number is ${R} in both cases. How do the two flows compare?`,
        right: ["They look the same, only the scale differs", "If you measure lengths in units of D and speeds in units of V, both obey the same equation with the same number in it."],
        wrong: [["The one around the thicker thing is wilder", "Size is only one of the four things that count. The others have made up for it, or R wouldn't be the same.", "one-part-only"], ["The one in the more viscous liquid is quieter", "Viscosity is only one of the four things that count. Here the size and speed make up for it.", "one-part-only"]],
        solution: ["Four things can differ: density, speed, size, and viscosity.", "In the equation without meters, they appear only together, as R = ρ V D / η.", `R is ${R} both times, and both things are round. So it's the same flow at two different sizes.`],
        sense: R < 50 ? "Behind each of them sit two whirls that stay." : "Behind each of them there's a neat street of whirls.",
        because: "Enlarge photos of the two to the same size, and you can't tell them apart. That's why a model in a wind tunnel can tell us about the real thing.",
      };
    },
    (r) => {
      const wire = r.pick(["a telephone wire", "the rope of a ship", "a thin bare branch"]);
      return {
        question: `A steady wind blows, and ${wire} hums with a clear note. If the wind is steady, where does the regular tugging come from?`,
        right: ["Whirls leave it left and right in turn, and each one tugs", "The wake has a rhythm of its own, and it beats like a clock."],
        wrong: [["The air rubs along it like a bow on a violin string", "A bow sticks and slips, but air doesn't slip along a surface. It's the whirls behind that do the tugging.", "drag-is-rubbing"], ["The wind is never quite steady, and its gusts pluck at it", "Gusts come at random and don't make a clear note. You also hear the note in a perfectly steady wind tunnel.", "side-effect"]],
        solution: [`Behind ${wire}, the whirls can't stay. They leave one by one, first on the left, then on the right.`, "Each whirl that leaves turning one way leaves the air around the thing circulating the other way. A stream with circulation pushes sideways.", `So ${wire} gets tugged to one side and then to the other, f = 0.2 V/D times a second.`],
        sense: "More wind makes the note higher, and a thicker wire or branch makes it lower.",
        because: "The note follows the wind up and down as 0.2 V/D says, whatever the thing is made of.",
      };
    },
    (r) => {
      const low = r.chance(0.5), R = low ? r.pick([300, 600, 900]) : r.pick([5000, 10000, 40000]);
      return {
        question: `Someone taps on a pipe where water flows at a Reynolds number of ${num(R)}. The tap makes a small whirl in the water. What becomes of it?`,
        right: low ? ["It dies out, and the flow is quiet again", "Far below 2,000, friction uses up a whirl faster than it can grow."] : ["It breaks up into more whirls, and the flow stays wild", "Far above 2,000, whirls take energy from the stream faster than friction can use it up."],
        wrong: low ? [["It grows until the whole pipe whirls", "The stream does feed it, that's true. But friction uses it up at the same time, and at this number friction wins.", "one-part-only"], ["It drifts along unchanged forever", "That's what would happen in dry water. Here friction works on it all the time.", "small-friction"]] : [["It dies out quickly, because every fluid has friction", "There is friction, but at this number it's too weak for large whirls, and the stream keeps feeding them.", "one-part-only"], ["It drifts along alone in an otherwise quiet flow", "At this number the flow is hardly ever quiet. One whirl makes the next.", "only-faster"]],
        solution: ["Two things happen to a small whirl. The stream can feed it, and friction uses it up.", `The Reynolds number tells you which one is stronger. For a pipe, the limit is about 2,000.`, low ? `${num(R)} is below that, so friction wins, and the whirl is gone after a short distance.` : `${num(R)} is above that, so the stream wins, and the whirl grows and breaks up.`],
        sense: low ? "A quiet flow stays quiet because it repairs itself." : "In a very smooth pipe, with great care, you can keep the flow quiet for a while. One small tap and that's over.",
        because: low ? "A thread of color in the water wobbles once after the tap and then runs straight on." : "Past the tap, a thread of color is torn apart and never becomes a thread again.",
      };
    },
  ],
  3: [
    (r) => {
      const r1 = r.pick([10, 12, 15, 20]), r2 = r1 + r.pick([2, 3, 4, 5]), v1 = r.pick([0.6, 0.8, 1, 1.2, 1.5, 2]), keep = (v1 * r1) / r2, there = round(keep * r.pick([0.4, 0.6, 0.75, 1.2, 1.4, 1.8]), 2), out = there < keep;
      return {
        question: `A fluid is going around in circles. It moves at ${num(v1)} m/s ${r1} cm from the middle, and at ${num(there)} m/s ${r2} cm from the middle. By chance, a small bit from the inner place gets out to ${r2} cm. What does it do there, if friction is too weak to matter?`,
        right: out ? ["It gets thrown out even farther", `It keeps speed × distance, so it still has ${num(keep)} m/s. That's faster than the ${num(there)} m/s of the fluid that belongs there.`] : ["It gets pushed back inward", `It keeps speed × distance, so it has only ${num(keep)} m/s. That's slower than the ${num(there)} m/s of the fluid that belongs there.`],
        wrong: [
          out ? ["It gets pushed back inward", `The pressure there is just enough for ${num(there)} m/s. For a bit moving at ${num(keep)} m/s it's too weak.`, "no-throw"] : ["It gets thrown out even farther", `The pressure there is strong enough for ${num(there)} m/s. For a bit moving at only ${num(keep)} m/s it's more than enough.`, "no-throw"],
          ["It just goes along with its new neighbors", "Friction would do that in the end. But here it's too weak, so the bit keeps its own angular momentum.", "no-throw"],
        ],
        solution: ["The pressure pushes straight in or out, so it can't change the bit's angular momentum. Speed × distance stays the same.", `At ${r2} cm the bit has ${num(v1)} × ${r1} / ${r2} = ${num(keep)} m/s.`, `The pressure there is just enough to hold in fluid moving at ${num(there)} m/s.`, out ? "The bit is faster, so the pressure can't hold it. It keeps going outward, and the flow breaks up." : "The bit is slower, so the pressure pushes it back. The flow lasts."],
        sense: `There's a quick test: compare speed × distance. It's ${num(v1 * r1)} inside and ${num(there * r2)} outside. If it's larger outside, the flow lasts.`,
        because: out ? "The force needed to hold something on a circle goes as its speed squared. The bit is faster than the fluid around it, so it needs more than the pressure gives." : "The force needed to hold something on a circle goes as its speed squared. The bit is slower than the fluid around it, so the pressure gives more than it needs.",
      };
    },
    (r) => {
      const [what, where] = r.pick([["how much push it takes to drive a turbulent flow through a pipe", "a wide water main"], ["how large the drag of a car is", "a new car"], ["when the wake behind a post gets narrower", "a smooth post"]] as const);
      return {
        question: `The equation of real water fits on one line. Can you work out from it, with nothing but pencil and paper, ${what}?`,
        right: ["No. You have to measure it, or let a computer follow the flow", `That's what people do for ${where}. The equation is complete as far as we know, but nobody can read off what it does when the flow is wild.`],
        wrong: [["Yes. If you know the law, you know everything that follows from it", "Knowing a law and knowing what follows from it are two different things. Even the street of whirls was seen first and connected to the equation afterward.", "one-part-only"], ["No, because some force is still missing from the equation", "As far as we know, nothing is missing for ordinary water. Where a computer can follow every curl, the result matches the measurements.", "side-effect"]],
        solution: ["The equation says what happens in the next moment at every place.", "In a wild flow, whirls of all sizes affect each other, because v appears twice in one term. So you can't just add up simple answers.", "Computers can follow it step by step, as long as the smallest curls aren't too small.", "For the rest there are measured tables, and good estimates of the average effect of the small curls."],
        sense: "Everyone who builds a pipeline or a plane has to live with this.",
        because: "There's even a prize of a million dollars for a more basic question: whether the equation always keeps a smooth flow smooth.",
      };
    },
    (r) => {
      const place = r.pick(["Behind a ship", "In a stirred cup", "Behind a bridge pier"]);
      return {
        question: `${place}, large whirls break up into smaller ones, and those into smaller ones still. Where does the energy of the large whirls end up?`,
        right: ["As heat, made by friction in the smallest whirls", "In a tiny whirl the speed changes over a tiny distance, so even a small friction has a strong effect."],
        wrong: [["It stays in the whirls, because water has so little friction", "Friction does little in the large whirls. But they hand their energy down to smaller and smaller ones, until friction can take over.", "small-friction"], ["Only the walls take it, by rubbing", "The walls take part of it. But a wake in open water, far from any wall, dies down too.", "drag-is-rubbing"]],
        solution: ["Friction goes as the slope of the slope of the speed. For a whirl of size D, that's about V/D².", "In a large whirl that's tiny, so it loses hardly any energy by itself.", "But it breaks up. The smaller the whirls, the steeper the changes, until their own Reynolds number is about 1.", "There friction is as strong as the effect of the mass, and it turns the motion into heat."],
        sense: "The warming is tiny. Stirring a cup of tea warms it by less than a thousandth of a degree.",
        because: "Each whirl has a Reynolds number of its own, from its own size and speed. It gets smaller from step to step, and at about 1 the breaking up has to end.",
      };
    },
    (r) => {
      const big = r.pick(["a whole airplane", "a large ship", "a storm over a city"]);
      return {
        question: `A computer can follow every curl in a thin pipe at a Reynolds number of a few thousand. Why can't it do the same for ${big}?`,
        right: ["It would take far too many boxes for the smallest curls", "The larger R is, the smaller the smallest curls are compared with the whole, and the boxes have to be smaller than the curls. With R in the millions, that takes more boxes than any computer can handle."],
        wrong: [["At that size, the equation itself has to be changed", "It's the same short equation. What changes is the number in it.", "side-effect"], ["It would have to follow every single molecule of the fluid", "The molecules are hidden in ρ and η. Even without them, there would be too many boxes.", "side-effect"]],
        solution: ["The computer cuts space into boxes and keeps one value of the speed and the pressure in each.", "The boxes have to be smaller than the smallest curls.", "Large whirls break up until friction stops them. With a larger R, that goes on down to much smaller sizes.", "The number of boxes grows even faster than R itself. So people estimate the average effect of the small curls."],
        sense: "The estimates are good enough to build planes, but they're still estimates.",
        because: "Double the Reynolds number, and you need several times as many boxes, and more and shorter time steps too.",
      };
    },
    (r) => {
      const [slow, quick] = r.pick([["syrup", "tea"], ["glycerin", "water"], ["honey", "coffee"]] as const);
      return {
        question: `Slowly stir a drop of color into ${slow}, and then stir back the same way. The drop comes together again. In ${quick} this never works. What's the difference?`,
        right: [`The ${quick} keeps going on its own, and the ${slow} doesn't`, "Far below R = 1, reversing the push reverses the whole flow. When mass matters, the term with v in it twice doesn't change its sign."],
        wrong: [[`${capital(slow)} is thicker, so the color can't spread in it`, "The stirring smeared the color out here too. What's different is the way back.", "side-effect"], [`In ${quick} you'd only have to stir back faster`, "Stirring faster only makes more whirls. The whirls from the first stirring don't run backward.", "coasts-on"]],
        solution: [`In ${slow} the Reynolds number is far below 1, and what's left of the equation is ∇p = η ∇²v.`, "If v goes with p, then −v goes with −p. So when you reverse the push, every bit goes back the way it came.", `In ${quick} the number is in the thousands. The term (v · ∇) v has v in it twice, so it keeps its sign when v is reversed.`, "So the flow back isn't the flow there in reverse, and the liquid keeps going on its own."],
        sense: "You could run a film of the first one backward and nobody would notice. With the second, everybody would.",
        because: "Two minus signs make a plus. The mass term doesn't care which way the liquid moves, so reversing the push can't undo what it has done.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "sliding-layers", name: "Layers that slide over each other",
    spot: "Something slides or turns on a thin film of liquid, and you want the pull, the twist, the heat, or the viscosity η.",
    teach: [
      "Put a deck of cards on the table and slowly push the top card sideways. The bottom card stays put, the top card goes with your hand, and every card in between slides a little over the one below. A film of oil does the same thing, only with countless cards.",
      "How hard do you have to push? That depends on how fast neighbors slide over each other, not on the whole speed. Say the top moves at 0.2 m/s and the film is 1 mm thick. Then the speed changes by 200 m/s for each meter upward. Make the film half as thick, and it's 400. Multiply that number by η and you have the pull on every square meter.",
      "Each layer passes on exactly the pull it gets, because otherwise it would be speeding up. So the pull is the same all through the film. If two different liquids lie on top of each other, both feel the same pull, and the less viscous one does most of the sliding.",
      "Bend the film around a shaft and nothing else changes. It's still the speed of the surface, divided by the gap, times η, times the area.",
    ],
    plan: [
      "Convert all lengths to meters, above all the thickness of the film.",
      "Divide the difference of the speeds by the thickness. That's how much the speed changes per meter.",
      "Multiply by η to get the pull on each square meter.",
      "Times the area, that's the force. Force times distance from the axis is the twist, and force times speed is the heat each second.",
      "Films on top of each other share the speed. Films side by side share the force.",
    ],
    say: {
      ask: "Why does a machine run hotter when its oil film gets very thin?",
      points: ["The speed of the shaft stays the same", "It has to change over a shorter distance", "So the layers slide over each other faster and pull harder", "The work done against that pull becomes heat"],
      model: "The shaft turns as fast as before, and the sleeve stands still. In a thinner film the speed has to change over a shorter distance, so neighboring layers slide over each other faster and pull harder. The motor has to work against that pull, and all of that work ends up as heat in the oil.",
    },
    step: "How sticky is it?",
    before: { lesson: "tensors", what: "a sideways push on each square meter, the stress" },
    make: sliding,
  },
  {
    id: "narrow-tubes", name: "The fourth power of a narrow tube",
    spot: "A liquid is pushed smoothly through a tube or a pipe, and the width, the length, or the push changes.",
    teach: [
      "Drink water through a normal straw, and then through one of those thin tubes for stirring coffee. The thin one is about a third as wide, and the same gulp takes some eighty times the effort. You won't find many rules in a kitchen that are as steep as this one.",
      "Two things happen when a tube gets narrower. The opening gets smaller, and that goes as the square of the radius. The liquid also gets closer to a wall everywhere, and since walls hold it back, it moves more slowly. That goes as the square once more. So half the radius means a quarter of the opening, a quarter of the speed, and a sixteenth of the flow.",
      "Inside the tube, the speed is zero at the wall and greatest in the middle, and it follows a parabola. At the distance r from the middle, the share r²/R² of the top speed is lost, so halfway to the wall it's only a quarter.",
      "If parts of different width come one after the other, the same amount flows through all of them and the pushes add up. The narrow part takes nearly all of the push.",
    ],
    see: {
      demo: { plot: "pipe" },
      guess: "The rule under the graph compares with a tube of 5 mm. Set the radius to 2.5 mm, half as much. What percentage of the flow will be left? Guess before you look: 50, 25, or less?",
      saw: "Only 6.3 percent, one sixteenth. The curve is narrower now, and also lower. The narrower tube loses twice, because it has less opening and the liquid in it moves more slowly.",
    },
    plan: [
      "Are you given the width or the radius? Either one works for a comparison, but the formula needs the radius.",
      "The radius counts to the fourth power, the push once, and the length goes on the bottom.",
      "For tubes side by side, add the flows. For parts one after the other, add the pushes.",
      "For the speed at some place, take the share r²/R² away from the speed in the middle.",
      "Check that the flow is smooth: ρ V D / η has to be below 2,000.",
    ],
    say: {
      ask: "Why is an artery that has lost only a fifth of its width already a problem?",
      points: ["The flow goes as the fourth power of the width", "0.8 to the fourth is about 0.4", "With the same push, less than half the blood gets through", "To keep the flow, the heart must push about two and a half times as hard"],
      model: "Losing a fifth of the width sounds harmless. But the flow goes as the fourth power of the width, and 0.8 multiplied by itself four times is only about 0.4. The opening is smaller, and the blood that's left is closer to the walls, which hold it back more. To send the same amount through that spot, the heart has to push about two and a half times as hard.",
    },
    step: "The fourth power",
    make: narrowPipes,
  },
  {
    id: "soaking-outward", name: "Motion soaks outward like heat",
    spot: "A wall starts to move, or a stream passes a body, and you want to know how far the motion or the vorticity has soaked into the fluid.",
    teach: [
      "Put a drop of ink on a paper towel. The spot grows quickly at first, and then more and more slowly. To get twice as far, it needs four times as long.",
      "Motion spreads through a still fluid the same way. The layer at the wall drags the next one along, that one drags the next, and so on. The farther the motion has spread, the more gently the speed changes from layer to layer, and the weaker the pull that carries it on. So the depth grows as the square root of the time: depth² = η/ρ × time.",
      "Why η/ρ and not just η? The viscosity sets the pull, but the pull has to get mass moving. Air is fifty times less viscous than water, but it also has 800 times less mass. So motion spreads faster in air, at 15 mm² per second against 1.",
      "In a stream, the vorticity from the wall has only as much time to soak outward as the fluid spends beside the body, D/V. A faster stream leaves less time, so the layer is thinner. That's the boundary layer.",
    ],
    see: {
      demo: { plot: "wallskin" },
      guess: "Start with water after 5 seconds, and read off where the motion has fallen to half the plate's speed. Then set the time to 20 seconds, four times as long. Will that place be four times as far out?",
      saw: "It moves from 2.1 mm to 4.3 mm, only twice as far. Now go back to 5 seconds and take air, with 15 mm² per second. You find half the speed at 8.3 mm, almost four times as far out as in water after the same time.",
    },
    plan: [
      "Are you asked for a depth or a time? The depth goes as the square root of the time, and the time as the square of the depth.",
      "To compare two fluids, use η/ρ and not η.",
      "In a stream, the time is the length divided by the speed.",
      "With numbers, use depth² = η/ρ × time. In mm² per second, η/ρ is 1 for water and 15 for air.",
      "Take the square root at the end, to get from mm² to mm.",
    ],
    say: {
      ask: "Air is far less viscous than water. So why does a moving wall set the air in motion to a greater depth?",
      points: ["Each layer has to drag the next one along", "A more viscous fluid pulls harder", "But the next layer also has mass that has to get moving", "Air has 800 times less mass, and that wins"],
      model: "Every layer has to get its neighbor moving. Water pulls about fifty times harder than air does, but a layer of water also has some 800 times as much mass to get going. So the pull has a harder job in water. What counts is the viscosity divided by the density, and that's fifteen times larger for air.",
    },
    step: "How fast do they soak?",
    before: { lesson: "diffusion", what: "why spreading grows only as the square root of the time" },
    make: soaking,
  },
  {
    id: "one-number", name: "One number decides the picture",
    spot: "You're given a size, a speed, and a fluid, and you want to know what kind of flow it is, or how to test a model.",
    teach: [
      "In every flow, two things pull against each other. The fluid's mass tends to keep going the way it was, and friction tries to make every bit move like its neighbors. Think of a crowd in a hall. If everybody runs, it gets wild, and if they all hold hands, it stays in order.",
      "The Reynolds number compares the two: ρ V D / η. On top is what makes the flow wild, a lot of mass, a high speed, and a large size. On the bottom is the viscosity. A goldfish has a Reynolds number of about 10,000, and a spoon in honey less than 1.",
      "You can also read it as two clocks. The stream takes the time D/V to pass the body, and vorticity takes the time D² divided by η/ρ to soak across a distance as large as the body. The Reynolds number says how many times longer the second one is. If it's large, the stream is gone long before friction has gotten anywhere.",
      "Nothing else counts. If two flows of the same shape have the same number, they're the same flow at a different size. So a model that's ten times smaller needs ten times the speed, and its whirls leave a hundred times as often.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "The slider counts powers of ten. Set it to 0.5, then 1.3, then 2, and read what the flow behind the post does. Which of these three pictures would you expect behind a telephone wire in the wind, with a Reynolds number of about 1,300? Then set the slider to 3.1.",
      saw: "At 0.5 the water closes smoothly, at 1.3 two whirls stay, and at 2 there's a neat street. At 3.1, which is about 1,300, the wake is wide and ragged, so it's none of the three. Notice that the graph never asks about the fluid, the size, or the speed. The one number is enough.",
    },
    plan: [
      "Convert the size and speed to meters and seconds, and use the whole width as the size.",
      "R = ρ V D / η. All the units have to cancel.",
      "The same picture means the same R. Write it down for both flows and cross out what's equal.",
      "Lengths go as D, times as D/V, and forces as ρ V² D².",
      "Check: a smaller model needs a faster stream, and a more viscous fluid has a smaller R.",
    ],
    say: {
      ask: "Why do you have to pull a small model of a ship faster than the real ship, and not slower?",
      points: ["The flows look the same only if the Reynolds number is the same", "In the same water that means the same speed × size", "The model is smaller", "So it needs more speed"],
      model: "I want to see the same whirls around the model as around the ship. For that, mass and friction have to balance in the same way, and that means the same Reynolds number. The water is the same in both cases, so speed times size has to be the same too. The model is smaller, so it has to go faster by the same factor.",
    },
    step: "One number",
    make: oneNumber,
  },
  {
    id: "only-sticking", name: "When only sticking counts",
    spot: "Something is tiny, slow, or in a very viscous liquid: fog, dust, bacteria, a ball in honey. The Reynolds number is far below 1.",
    teach: [
      "Imagine swimming in a pool full of cold honey. You push and you move, you stop pushing and you stop, right there. Nothing glides. A quick stroke and a slow stroke along the same path take you equally far, and if you take the stroke back, you're back where you were. That's how water feels to a bacterium.",
      "Here the drag is proportional to the speed and to the radius: F = 6 π η a v. Nothing is squared, because no whirls are made. The 6 π comes from adding up pressure and friction over the surface.",
      "Now let a droplet fall. It speeds up until the drag equals its weight. If you make it twice as wide, it weighs 8 times as much, but at the same speed it feels only twice the drag. So it falls 4 times as fast. That's why fine mist hangs in the air while drizzle comes down.",
      "At the end, always check that ρ v D / η really is below 1. If it isn't, mass matters too, and this rule no longer holds.",
    ],
    plan: [
      "Is R far below 1? Then you can leave out the mass.",
      "The drag is 6 π η a v, with the radius. The speed and the radius come in once each.",
      "At a steady sinking speed, the drag equals the weight, minus what the fluid carries.",
      "If only the size changes, the speed goes as the square of the width.",
      "For strokes and stirring, only the path counts, not the time. Going back undoes going there.",
    ],
    say: {
      ask: "Why can't a bacterium swim by flapping a stiff tail, the way a fish does?",
      points: ["For something that small, only friction counts", "Nothing coasts, neither the bacterium nor the water", "The stroke back undoes exactly what the stroke there did, fast or slow", "It needs a motion that looks different backward, such as a corkscrew"],
      model: "A fish throws water back, and that water keeps going. For a bacterium the water stops as soon as the tail does, because friction is so much stronger than anything the mass can do. So the stroke back moves it back by exactly as much as the first stroke moved it ahead, however quick or slow. It needs a motion that looks different when you run it backward, and a turning corkscrew is one.",
    },
    step: "A ball in syrup",
    make: onlySticking,
  },
  {
    id: "stream-on-a-post", name: "Drag and tugging in a fast stream",
    spot: "Wind or water pushes on a post, a wire, a cyclist, or a mast, or a wire hums. The Reynolds number is large.",
    teach: [
      "Hold your hand out of a car window at 50 km/h and then at 100. The second push isn't twice as strong, it's four times. Each second twice as much air comes along, and every kilogram of it arrives twice as fast.",
      "So the push goes as ρ V² times the area facing the stream, and we write it as ½ C ρ V² D L. The drag coefficient C says how much of that the body actually feels. For a round post it's about 1 over a wide range. It's that large because of the wake, with high pressure in front and low pressure behind.",
      "C isn't a constant of nature. It depends on the Reynolds number. For a smooth round post it drops to a quarter at a few hundred thousand, when the boundary layer gets turbulent and the wake narrows. There the push can fall even while the wind grows.",
      "The wake also has a beat. Whirls leave left and right in turn, and between one whirl on a given side and the next, the stream travels five widths of the post. So the post gets tugged back and forth 0.2 V/D times a second. That's the hum of a wire.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Set the slider to 5.3, a Reynolds number of about 200,000, and read off C. Now let the wind double, so that R is 400,000, or 5.6 on the slider. Will the push on the post be four times as large?",
      saw: "C falls from 1.2 to 0.3. The speed squared makes the push four times as large, and C makes it four times smaller. So at twice the wind, the push is about the same as before. On the way there it grows at first, but then, while C drops, it falls even though the wind is still getting stronger.",
    },
    plan: [
      "Is the Reynolds number large? Then the drag goes as the speed squared.",
      "The area is the one facing the stream, thickness × length.",
      "F = ½ C ρ V² D L, all in meters. Ask whether C changes.",
      "For the hum, use f = 0.2 V/D, with the thickness in meters.",
      "Watts are force × speed, so they go as the cube of the speed.",
    ],
    say: {
      ask: "Why does it take so much more power to cycle at 40 km/h than at 20?",
      points: ["The drag of the air goes as the speed squared", "Twice the speed means four times the drag", "You also go twice as far each second", "So the work done each second is about eight times as large"],
      model: "At twice the speed I meet twice as much air each second, and all of it hits me at twice the speed. That makes the drag four times as strong. I also go twice as far against it each second, so my legs have to put about eight times as much power into the air. That's why racers ride in each other's wake.",
    },
    step: "What drag is made of",
    before: { lesson: "momentum", what: "force as the momentum delivered each second" },
    make: onAPost,
  },
  {
    id: "skin-and-wake", name: "The thin layer and the wake", concept: true,
    spot: "You want to know where whirls or drag come from, why a shape or a rough surface helps, or why very little friction isn't the same as none.",
    teach: [
      "Lie down flat on a windy beach. The wind that tugs at everybody's hat hardly touches your face. Near the sand the air is held back, and right at the grains it stands still. It's the same around a ball, a wing, or a post, only much thinner: the speed climbs from zero to full within a few millimeters or centimeters. This is the boundary layer, and all the vorticity is made there.",
      "What matters is what happens to that layer. In front, falling pressure draws it along. Past the thickest part, the pressure rises again and pushes against it, like a headwind that keeps getting stronger. The stream outside is fast enough to get through, but the layer has lost its speed to friction. It stalls, gets blown back, and lifts off into the stream, and that's where the wake begins.",
      "For anything blunt and fast, the wake makes most of the drag. So there are two ways to help. You can let the pressure rise gently, with a long slim tail, or you can feed the layer with fast air by making it turbulent, as the dimples of a golf ball do.",
      "And what if there's less and less friction? The layer gets thinner, but the water still sticks to the wall. So there's always a layer, it still comes off, and there's still a wake.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Set the slider to 3, a Reynolds number of 1,000, and then to 5, which means a hundred times less friction. If a little friction were nearly the same as none, C would have to fall toward zero. Does it?",
      saw: "C is about 1 at 1,000 and 1.2 at 100,000, so with a hundred times less friction the drag coefficient hasn't fallen at all. Only beyond 200,000 does it drop to about 0.3, because the boundary layer gets turbulent, and after that it rises again. It never goes to zero.",
    },
    plan: [
      "Start at the wall, where the fluid moves exactly as the wall does.",
      "Follow the thin layer along the body. Where does the pressure rise?",
      "Ask where the layer comes off. That sets the width of the wake.",
      "A wide wake means a large drag, and a narrow wake a small one.",
      "Less friction makes the layer thinner, but it never goes away.",
    ],
    say: {
      ask: "If water had a thousand times less friction, would ships glide along with almost no drag?",
      points: ["The water would still stick to the hull", "The layer of slowed water would be thinner, but still there", "It would still come off at the stern and make a wake", "The drag of a blunt body would hardly drop"],
      model: "No. The water would still stick to the hull, so there would still be a thin layer where the speed climbs from zero. It would be about thirty times thinner, but it would still come off where the hull ends and fill the wake with whirls. A blunt body gets most of its drag from the wake, so that would hardly change. And the waves a ship makes would cost as much as before.",
    },
    step: "The skin comes off",
    make: skinAndWake,
  },
  {
    id: "quiet-or-wild", name: "Quiet, orderly, or wild", concept: true,
    spot: "You want to know how a flow changes when it gets faster, whether a small disturbance dies out or grows, or what can and can't be predicted.",
    teach: [
      "Put a marble in a bowl and nudge it, and it comes back. Put it on top of an upside-down bowl and nudge it, and it's gone. A flow can be like either one. There are always small disturbances, and what matters is whether the flow calms them down or lets them grow.",
      "Friction calms them down, and the mass of the moving fluid lets them grow. The Reynolds number says which one is stronger. In a pipe the limit is about 2,000. Behind a post there are several stages: smooth, two whirls that stay, a street of whirls, and then ragged.",
      "Between two turning cylinders you can work it out. Everything there is circling, and the pressure has to hold it in. If the inner cylinder turns, the fast fluid is on the inside. A bit that strays outward is too fast for its new place and gets thrown out farther, so rings appear. If the outer one turns, a bit that strays outward is too slow and gets pushed back, so the flow stays quiet.",
      "All of this is in one short equation. But the equation doesn't tell you by itself which picture comes next. For the most part, people had to look first.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Move the slider slowly from the left end to the right and watch what it says about the flow behind the post. How many different pictures will there be between smooth and wild: none, or several?",
      saw: "Several. Up to about 5 the water closes smoothly, then two whirls stay, from about 50 a neat street trails off, and above a few hundred the wake is ragged. The two whirls and the street are both orderly, so the flow doesn't switch from smooth to wild in one step.",
    },
    plan: [
      "Work out or estimate the Reynolds number.",
      "Compare it with the limits: 2,000 for a pipe, and about 5, 50, and a few hundred for a post.",
      "Imagine a small bit straying from its place. Does something push it back?",
      "In a circling flow, compare speed × distance. If it grows outward, the flow lasts.",
      "Expect a new picture, not just a faster one.",
    ],
    say: {
      ask: "We know the equation for water. So why can't anybody use it to work out exactly how large the drag of a new car will be?",
      points: ["The equation is short, and nothing seems to be missing", "At a high Reynolds number there are whirls of all sizes, and they affect each other", "Even the largest computers can't follow the smallest ones around a whole car", "So people measure in a wind tunnel or use good estimates"],
      model: "The equation tells you what happens in the next moment at every place, and as far as we know it's complete. But around a car there are whirls of all sizes, from meters down to a tiny fraction of a millimeter, and they all affect each other. No computer can handle all of them. So people estimate the average effect of the small ones, and check the result in a wind tunnel.",
    },
    step: "Why the rings appear",
    make: quietOrWild,
  },
];

export const coach: LessonCoach = {
  lesson: "wet-water", mistakes, ideas,
  questions: {
    // A plate of 0.5 m² slides at 0.2 m/s on a film of oil 1 mm thick.
    j3rrst: {
      idea: "sliding-layers", level: 1,
      solution: ["The oil touching the table is at rest, and the oil touching the plate moves at 0.2 m/s. Between them there's 1 mm, or 0.001 m.", "So the speed changes by 0.2 / 0.001 = 200 m/s for each meter upward.", "Multiply by η to get the pull on each square meter: 0.1 × 200 = 20 Pa.", "The plate has an area of 0.5 m², so the force is 20 × 0.5 = 10 N."],
      sense: "That's the weight of a liter of milk. Without the oil, metal would scrape on metal, and that would take far more.",
      typed: [
        { value: 0.01, why: "The film is 1 mm thick, which is 0.001 m. You put in the 1.", mistake: "units-slipped", work: ["0.1 × 0.5 × 0.2 / 1 = 0.01"] },
        { value: 20, why: "That's the pull on one square meter. The plate has only half a square meter.", mistake: "stopped-early", work: ["0.1 × 0.2 / 0.001 = 20 Pa"] },
        { value: 50, why: "You left out the speed. Pulling the plate slowly is easier than pulling it fast.", mistake: "one-part-only", work: ["0.1 × 0.5 / 0.001 = 50"] },
        { value: 0.00001, why: "You multiplied by the thickness. But a thicker film makes it easier, so the thickness goes on the bottom.", mistake: "formula-slipped", work: ["0.1 × 0.5 × 0.2 × 0.001 = 0.00001"] },
      ],
    },
    // Fat narrows an artery to half its radius.
    "1m0p0g2": {
      idea: "narrow-tubes", level: 1,
      solution: ["Half the radius leaves a quarter of the opening.", "But the blood that's left also runs closer to the walls. The speed in the middle goes as the square of the radius too, so it drops to a quarter as well.", "A quarter of the opening times a quarter of the speed is one sixteenth of the flow."],
      sense: "The rule says R⁴, and ½ × ½ × ½ × ½ = 1/16. To get the old flow back, the heart would have to push sixteen times as hard at that spot.",
      options: [{ mistake: "grows-evenly", work: ["Half the radius, half the flow"] }, { mistake: "one-part-only", work: ["½ × ½ = ¼ of the opening"] }, null],
    },
    // After 1 second the motion has soaked 1 mm into the water. After how many seconds 5 mm?
    ciktbu: {
      idea: "soaking-outward", level: 1,
      solution: ["Motion soaks into a fluid the way heat soaks into metal. The depth goes as the square root of the time.", "So the time goes as the square of the depth.", "5 mm is five times as deep as 1 mm, so it takes 5 × 5 = 25 times as long: 25 s."],
      sense: "For 4 cm it would be 40 × 40 = 1,600 seconds. Friction alone is very slow over long distances.",
      typed: [
        { value: 5, why: "You let the depth grow in proportion to the time. But the farther it gets, the more slowly it moves on.", mistake: "grows-evenly", work: ["5 × 1 = 5 s"] },
        { value: 2.236, why: "You have the root on the wrong side. The depth goes as the root of the time, so the time goes as the square of the depth.", mistake: "formula-slipped", work: ["√5 = 2.24 s"] },
        { value: 24, why: "That's how much longer you have to wait after the first second. The question counts from the start.", mistake: "stopped-early", work: ["25 − 1 = 24 s"] },
      ],
    },
    // A model is 1/10 the size of a submarine that goes 2 m/s.
    "16oyg97": {
      idea: "one-number", level: 2,
      solution: ["The flow looks the same if the Reynolds number ρ V D / η is the same.", "The water is the same, so ρ and η don't change, and speed × size has to stay the same.", "The model is a tenth of the size, so it needs ten times the speed: 20 m/s."],
      sense: "That's 72 km/h under water, which is hard to do. So some test channels use very cold or compressed air instead.",
      typed: [
        { value: 0.2, why: "It feels like a small model needs a small speed. But the speed has to gain what the size loses.", mistake: "formula-slipped", work: ["2 / 10 = 0.2 m/s"] },
        { value: 2, why: "At the same speed, the small model has a Reynolds number ten times smaller, and then the flow looks different.", mistake: "one-part-only", work: ["The same water, the same 2 m/s"] },
        { value: 200, why: "You used the factor 10 twice. R has the speed and the size in it once each.", mistake: "formula-slipped", work: ["2 × 10 × 10 = 200 m/s"] },
      ],
    },
    // A tiny swimmer flaps its stiff tail quickly to the left and slowly back to the right.
    uszi1a: {
      idea: "only-sticking", level: 2,
      solution: ["For something this small the Reynolds number is far below 1, so only friction counts and nothing coasts.", "The drag is proportional to the speed. A stroke that's three times as quick pushes three times as hard, but only for a third of the time.", "So how far a stroke moves the body depends only on the path of the tail.", "The slow stroke takes the tail back along the same path. That takes the body back too, so it ends up where it started."],
      sense: "Imagine moving your arm in cold honey. Quick or slow, going back undoes going there.",
      options: [{ mistake: "coasts-on", work: ["A harder push brings it farther"] }, null, { mistake: "coasts-on", work: ["Something small swims as we do, only less far"] }],
    },
    // A fog droplet falls at 1.2 cm/s. How fast does one three times as wide fall?
    "8dt641": {
      idea: "only-sticking", level: 2,
      solution: ["A droplet falls at a steady speed when the drag equals its weight.", "Three times as wide means 3 × 3 × 3 = 27 times the volume, so 27 times the weight.", "The drag 6 π η a v is proportional to the radius, so at the same speed it's 3 times as large.", "So the speed has to be 27 / 3 = 9 times as large: 9 × 1.2 = 10.8 cm/s."],
      sense: "That's why fine mist hangs in the air while drizzle comes down. In general, the speed goes as the square of the width.",
      typed: [
        { value: 3.6, why: "You let the speed grow in proportion to the width. The weight goes as the width cubed and the drag as the width, so the speed goes as the square.", mistake: "grows-evenly", work: ["3 × 1.2 = 3.6 cm/s"] },
        { value: 32.4, why: "You counted only the weight. A wider droplet also feels more drag.", mistake: "one-part-only", work: ["27 × 1.2 = 32.4 cm/s"] },
        { value: 1.2, why: "All things fall alike when no air holds them back. Here the air does, and for a small droplet the drag is large compared with its weight.", mistake: "one-part-only", work: ["All things fall alike, so 1.2 cm/s"] },
        { value: 2.078, why: "You balanced 27 against a drag that goes as the square of the width and the speed. That's the rule for large things. For a droplet of fog, only friction counts.", mistake: "wrong-drag-rule", work: ["27 / 9 = 3, and √3 × 1.2 = 2.08 cm/s"] },
      ],
    },
    // What happens to the flow behind a post as the speed goes up?
    b8hv2f: {
      idea: "quiet-or-wild", level: 1,
      solution: ["More speed means a larger Reynolds number.", "Below about 5, friction rules, and the water closes smoothly behind the post.", "From about 5 to 50, two whirls sit behind it. Above 50 they leave left and right in turn and make a street.", "Above a few hundred the street gets ragged, and it ends in chaos."],
      sense: "It's the same equation all the time, with one number turned up.",
      options: [null, { mistake: "only-faster", work: ["More speed, the same picture"] }, { mistake: "one-switch", work: ["Smooth, and then wild"] }],
    },
    // A telephone wire 4 mm thick in a wind of 10 m/s.
    "1mjoqac": {
      idea: "stream-on-a-post", level: 1,
      solution: ["Between one whirl on a given side and the next, the wind travels five widths of the wire.", "Five widths are 5 × 0.004 = 0.02 m.", "At 10 m/s that takes 0.002 s.", "So it happens 1 / 0.002 = 500 times a second. The formula 0.2 V/D says the same."],
      sense: "500 Hz is easy to hear, a bit above the A that an orchestra tunes to.",
      typed: [
        { value: 0.5, why: "4 mm is 0.004 m. You put in the 4.", mistake: "units-slipped", work: ["0.2 × 10 / 4 = 0.5"] },
        { value: 2500, why: "The 0.2 is missing. Between one whirl on a given side and the next, the wind travels five widths, not one.", mistake: "formula-slipped", work: ["10 / 0.004 = 2,500"] },
        { value: 1000, why: "You counted the whirls on both sides. One tug there and one back count as one time.", mistake: "one-part-only", work: ["2 × 500 = 1,000"] },
      ],
    },
    // Wind at 20 m/s hits a flagpole 0.1 m thick and 5 m tall.
    "1wolvl5": {
      idea: "stream-on-a-post", level: 1,
      solution: ["When you bring a stream to a stop, the pressure is ½ ρ V² = ½ × 1.2 × 20² = 240 Pa.", "The area facing the wind is 0.1 × 5 = 0.5 m².", "Pressure times area is 240 × 0.5 = 120 N.", "The post feels C = 1.2 times that, which is 144 N. It's more than 1 because the low pressure behind pulls too."],
      sense: "That's the weight of 14 kg, on a thin pole. Without friction it would be nothing at all.",
      typed: [
        { value: 288, why: "The ½ got lost. When you bring a stream to a stop, the pressure is ½ ρ V².", mistake: "formula-slipped", work: ["1.2 × 1.2 × 400 × 0.1 × 5 = 288 N"] },
        { value: 7.2, why: "The speed has to be squared. Only for tiny or very slow things is the drag proportional to the speed itself.", mistake: "wrong-drag-rule", work: ["½ × 1.2 × 1.2 × 20 × 0.1 × 5 = 7.2"] },
        { value: 120, why: "You left out the drag coefficient C = 1.2, or the density. Both happen to be 1.2 here, and both belong in the formula.", mistake: "one-part-only", work: ["½ × 1.2 × 400 × 0.1 × 5 = 120 N"] },
        { value: 452.4, why: "You used the whole surface of the pole, all the way around. What counts is the area facing the wind.", mistake: "drag-is-rubbing", work: ["π × 0.1 × 5 = 1.57 m²", "288 × 1.57 = 452 N"] },
      ],
    },
    // Why does a golf ball have dimples?
    s5yax1: {
      idea: "skin-and-wake", level: 1,
      solution: ["At the speed of a golf ball, most of the drag comes from the wake, with high pressure in front and low pressure behind.", "How wide the wake is depends on where the thin layer of slowed air comes off the ball.", "The dimples make this layer turbulent. Then it mixes in fast air from outside and holds on longer.", "That makes the wake narrower, and the drag is about half that of a smooth ball."],
      sense: "The dimples even add a little rubbing, but that costs far less than the wider wake would.",
      options: [{ mistake: "slips-along", work: ["Rough or smooth, the air should glide past"] }, null, { mistake: "side-effect", work: ["Less stuff, so less weight"] }],
    },
    // A liquid's viscosity is made a thousand times smaller. Is the flow then closer to dry water?
    "1iugtpd": {
      idea: "skin-and-wake", level: 3,
      solution: ["A thousand times less η means a Reynolds number a thousand times larger, because η is on the bottom.", "The liquid still sticks to the post. So the speed climbs from zero within a thin layer, and that layer is full of vorticity.", "The layer gets thinner, but it still comes off at the back.", "With so little friction, the whirls in the wake live longer and break up into finer ones. So the wake gets wilder, not calmer."],
      sense: "Dry water has no wake at all, and here there's a wild one. So you aren't getting closer to dry water.",
      options: [{ mistake: "small-friction", work: ["Hardly any friction is nearly none"] }, { mistake: "formula-slipped", work: ["Less viscosity, so a smaller number"] }, null],
    },
    // Which cylinder should you turn to keep the flow quiet at a high speed?
    "1t4wgau": {
      idea: "quiet-or-wild", level: 2,
      solution: ["Everything between the cylinders goes in circles, so the pressure has to hold it in. At each place it's just enough for the speed there.", "Imagine a bit of fluid straying outward by chance. It keeps speed × distance, so it slows down only a little.", "If the inner cylinder turns, the bit comes from the fast side. It's too fast for its new place, so it gets thrown out farther, and rings appear.", "If the outer cylinder turns, the bit comes from the slow side. It's too slow for its new place and gets pushed back, so the flow stays quiet."],
      sense: "For working out η only the sliding counts, so either way gives the same number as long as the flow is quiet.",
      options: [null, { mistake: "no-throw", work: ["The inner one is smaller and easier to turn"] }, { mistake: "no-throw", work: ["The layers slide equally fast in both cases"] }],
    },
  },
};
