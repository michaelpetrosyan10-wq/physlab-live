/** The coach of "Real water". The model for all coaches is newtons-laws.ts. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num as plain, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "small-friction", habit: "limits", name: "A little friction can be left out",
    thinking: "Leaving out what is tiny is a good habit, and it nearly always works. So with hardly any friction the water should behave nearly like dry water, and with less friction still more so.",
    why: [
      "The water still sticks to the wall, however runny it is. So between the wall and the stream the speed has to climb from zero. The less friction there is, the thinner is the layer in which it climbs, and the steeper is the climb. In that layer friction counts as much as anything.",
      "Look at a river. Water has very little friction, and behind every stone there is a wild wake. In honey, ten thousand times stickier, a slow stream closes quietly behind the stone.",
    ],
    fix: "Ask where the speed must change quickly. Next to a wall there is always such a place, and what is born there fills the wake.",
    always: "Less friction means a thinner skin and a wilder wake, never no wake.",
  },
  {
    id: "slips-along", habit: "everyday", name: "Water slips along the wall",
    thinking: "Water feels slippery, and on a polished surface everything seems to glide off. So it looks as if water or air could slip past a smooth wall without holding on to it.",
    why: [
      "Look at the blades of a fan that has run for weeks. They are covered with dust, though they cut through the air all day. If the air slid along the blade, it would sweep the dust off. Right at the blade the air goes around together with it.",
      "It is not a question of polish. The last layer of molecules sticks to every ordinary surface, rough or smooth.",
    ],
    fix: "Begin every picture of a flow at the wall, and write \"speed zero\" there. If the wall moves, the fluid at it moves along.",
    always: "At a wall the fluid has the speed of the wall.",
  },
  {
    id: "sticky-or-quick", habit: "names", name: "Took the stickier fluid for the quicker one",
    thinking: "Water is more sticky than air, about fifty times. So it seems that water must be better at everything that friction does, also at passing a motion on to its neighbors.",
    why: [
      "How hard a layer pulls is one thing. How much the next layer has to get moving is another. A cubic meter of air has 1.2 kg, a cubic meter of water has 1,000. So the weak pull of the air still gets its light neighbor going sooner.",
      "It is like a small engine in a toy car and a large engine in a truck. The large one pulls harder, and still the toy car may be off first.",
    ],
    fix: "For a force use η. For how fast motion spreads use η divided by ρ, which is 1 for water and 15 for air, in mm² per second.",
    always: "Force goes with η. Spreading goes with η over ρ.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing gives twice as much of the other. That is true so often that you used it here too. But this rule has a power in it, or a root.",
    why: [
      "Sip a milkshake through a thin straw and through a wide one. The wide one is only a little wider, and the drink comes much more easily. With twice the width you get sixteen times as much for the same effort.",
      "Or watch ink spread in still water. After a minute it has got a little way. For twice that way you must wait four minutes, not two.",
    ],
    fix: "Before you scale anything, ask which power the rule holds: radius to the fourth, distance as a root of time, speed squared at a large Reynolds number.",
    always: "Name the power first, then scale.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stands out, and you went by that. A second one has a hand in it as well, and it is easy to miss, because the question does not point at it.",
    why: [
      "Make a tube narrower. There is less room, everybody sees that. But the liquid that is left also runs closer to the walls, and so it goes slower. Both cut the flow, and together they do far more than the smaller opening alone.",
      "A raindrop is the same kind of case. A wider drop is heavier, and it also meets more air. Which of the two wins can only be seen if both are counted.",
    ],
    fix: "Go through the formula letter by letter, and ask for each letter whether it has changed.",
    always: "Ask twice: what else changes along with it?",
  },
  {
    id: "coasts-on", habit: "everyday", name: "Things coast on when the push ends",
    thinking: "You push off from the wall of a pool and glide. A boat goes on when the motor stops. So a quick hard stroke should bring more than a slow one, and what has been set moving should go on by itself.",
    why: [
      "Pull a spoon through cold honey and let go. It stops at once. Nothing coasts there, because friction is so much larger than anything that the mass can do. For a bacterium water is like that.",
      "There a quick stroke does push harder, but it is over sooner, by the same factor. In the end only the way counts, and the way back undoes the way there.",
    ],
    fix: "Look at the Reynolds number first. Far below 1, forget the mass. The speed does not matter then, only the path.",
    always: "Far below R = 1 nothing coasts, and every way back undoes the way there.",
  },
  {
    id: "wrong-drag-rule", habit: "limits", name: "Used the drag rule of the other world",
    thinking: "There are two rules for drag. In one it goes with the speed, in the other with the square of the speed. Both are right, each in its own place, and you took the one that belongs to the other place.",
    why: [
      "Fog, dust and a ball in honey live where only sticking counts. The drag is 6 π η a v: twice the speed, twice the drag.",
      "A flagpole, a car and you on a bicycle live where the stream breaks up into whirls. There the drag is ½ C ρ V² times the area: twice the speed, four times the drag. If a cyclist used the first rule, going fast would be far too easy.",
    ],
    fix: "Work out or guess the Reynolds number. Below 1 use Stokes. Above about 1,000 use speed squared with the drag number C.",
    always: "First ask how large R is, then choose the rule.",
  },
  {
    id: "formula-slipped", habit: "sums", name: "One piece of the rule slipped",
    thinking: "You had the right idea, and one piece slipped: a factor got lost or came in twice, something that belongs below the line went above it, or two numbers were put together in the wrong way.",
    why: [
      "Test it with an extreme case. Make a film of oil a thousand times thinner. It must get much harder to pull the plate, not easier. If your rule says the opposite, it stands on its head.",
      "The Reynolds number can be tested in the same way. Honey is very sticky and flows quietly, so for honey the number must be small. That means that η has to stand below the line.",
    ],
    fix: "Say the rule in words: more of this gives more or less of that? Then put in the numbers.",
    always: "Make one thing huge and see if the answer goes the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true. But it is a number from the middle of the way, or it has another unit than the question wants, or it answers a question that lies right beside this one. It feels like the answer because it took some work to get there.",
    why: [
      "The pull on one square meter is not yet the force on the plate. And how many times faster something goes is not yet its speed.",
      "Units show it at once. A question that wants newtons cannot be answered with newtons for each square meter, and a question that wants seconds cannot be answered with \"25 times\".",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "units-slipped", habit: "units", name: "Mixed up meters and millimeters",
    thinking: "Thin things are given in millimeters or centimeters, because that is how one thinks of them, and the formulas work in meters. The step from one to the other is quickly forgotten, on the way in or on the way out.",
    why: [
      "A film of oil is 1 mm thick, and that is 0.001 m. If you put in 1, you have calculated a film that is as thick as a door is wide.",
      "The result gives it away. A wire that hums with half a whirl a second makes no sound at all, and a plate that slides on oil under the weight of a hair is hard to believe.",
    ],
    fix: "Rewrite every length in meters before you touch the formula. 1 mm is 0.001 m, 1 cm is 0.01 m, 1 cm² is 0.0001 m². What comes out is in meters too, so turn it into the unit that is asked.",
    always: "All lengths into meters first, and at the end into the unit that is asked.",
  },
  {
    id: "only-faster", habit: "change", name: "Faster is the same, only faster",
    thinking: "Turn up a tap, and more water comes. Turn up the speed, and it seems that everything just happens faster while the picture stays the same.",
    why: [
      "Watch the smoke of a candle that has just been blown out, in a still room. It rises as a smooth thread, gets faster, and then at some height it breaks up into curls. It is the same smoke, but not the same picture.",
      "Friction keeps a flow orderly, and the mass of the moving fluid breaks it up. With more speed the mass wins in more and more ways, and each time a new pattern appears.",
    ],
    fix: "When the speed goes up, work out the Reynolds number. If it has passed one of the limits, expect a new picture.",
    always: "A new Reynolds number can mean a new picture.",
  },
  {
    id: "one-switch", habit: "picture", name: "Smooth or wild, with nothing in between",
    thinking: "In a pipe the flow is smooth at first, and then rather suddenly it is wild. So it is natural to expect one switch everywhere, off or on.",
    why: [
      "Behind a post it goes by steps. First the water closes smoothly. Then two whirls sit still behind it. Then the whirls leave by turns, in a street as regular as a zipper. Only after that does it become ragged.",
      "You can see the middle steps from space. Behind mountain islands there are clouds in neat rows of whirls. They are neither smooth nor wild.",
    ],
    fix: "Ask for the steps in between. For a post they come at about 5, 50 and a few hundred.",
    always: "Between smooth and wild there are often several orderly steps.",
  },
  {
    id: "no-throw", habit: "part", name: "Forgot that what circles is thrown outward",
    thinking: "For friction only one thing counts: how fast the two walls slide past each other. So it seems to make no difference which cylinder turns, or you took the one that is handier to turn.",
    why: [
      "Everything that goes around has to be held in, or it flies off. The pressure in the fluid does that, and it does just enough for the speed that belongs to each place.",
      "Turn the inner cylinder, and the fast fluid is inside. A bit of it that strays outward is too fast for its new place and is thrown on. Turn the outer one, and a bit that strays outward is too slow and falls back. The sliding is the same, but the outcome is not.",
    ],
    fix: "Let a small bit stray outward in your mind. It keeps its speed × distance. Is it faster or slower than the fluid that belongs there?",
    always: "Fast fluid inside is thrown out. Fast fluid outside stays put.",
  },
  {
    id: "side-effect", habit: "cause", name: "Took something small and true for the reason",
    thinking: "What you named is really there, or at least it sounds as if it could be. So it is tempting to take it for the reason. But it is far too small, or it works in the other direction.",
    why: [
      "The dimples of a golf ball take away about a hundredth of its mass, but they halve its drag. The first cannot explain the second. And a lighter ball would be slowed down more by the same air, not less.",
      "The same happens all over physics. There are always ten true things to say about a case, and only one or two of them are large enough to matter.",
    ],
    fix: "Ask how large the effect is, and which way it works. Would it be enough by itself?",
    always: "Ask of every reason: is it large enough, and does it point the right way?",
  },
  {
    id: "drag-is-rubbing", habit: "cause", name: "Drag comes from rubbing along the skin",
    thinking: "Friction is rubbing, and air rubs along everything that moves through it. So it seems that a smoother or smaller skin is the way to less drag. For a slow ball in honey that is nearly right.",
    why: [
      "Hold a flat board into the wind, first with its edge to the wind and then with its face. The skin is the same both times. The push is far larger the second time, because a wide wake opens behind the board.",
      "At a large Reynolds number most of the drag is of this kind: high pressure in front, low pressure in the wake. A little more rubbing can even lower the drag, if it makes the wake narrower.",
    ],
    fix: "Ask how wide the wake is. That decides most of the drag of cars, balls, posts and people.",
    always: "Look behind the body: a wide wake means a large drag.",
  },
  {
    id: "width-for-radius", habit: "reading", name: "Took the width for the radius",
    thinking: "The question gives the width of the tube or the ball, and the formula asks for the radius. Both are lengths across a circle, so one slips in for the other.",
    why: [
      "A tube that is 2 mm wide has a radius of 1 mm. Usually such a slip costs a factor of 2. In the rule for pipes the radius counts four times over, and there it costs a factor of 16.",
      "The other way around it happens as well. The Reynolds number of a post is made with its whole width D, not with its radius.",
    ],
    fix: "Draw the circle and mark which length the formula means. From wall to wall is the width, from the middle to the wall is the radius.",
    always: "Before a formula with a circle: radius or width?",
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
      question: `${plate} of ${num(A)} m² slides at ${num(v)} m/s on a film of ${liquid} that is ${num(d)} mm thick. For ${liquid} take η = ${num(eta)} Pa·s. How hard must you pull?`,
      right: { value: F, why: `F = η A v / d = ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d / 1000)} = ${num(F)} N.` },
      wrong: [
        { value: F / 1000, why: `The film is ${num(d)} mm thick, and that is ${num(d / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under(d)} = ${num(F / 1000)}`] },
        { value: F / A, why: "That is the pull on one square meter. The plate is smaller, so multiply by its area.", mistake: "stopped-early", work: [`${num(eta)} × ${num(v)} / ${under(d / 1000)} = ${num(F / A)} Pa`] },
        { value: (eta * A) / (d / 1000), why: "You left out the speed. Pull faster, and the layers slide faster over each other and hold back more.", mistake: "one-part-only", work: [`${num(eta)} × ${num(A)} / ${under(d / 1000)} = ${num((eta * A) / (d / 1000))}`] },
        { value: (eta * A * v * d) / 1000, why: "You multiplied by the thickness. A thicker film makes it easier, not harder, so the thickness goes below the line.", mistake: "formula-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} × ${num(d / 1000)} = ${num((eta * A * v * d) / 1000)}`] },
      ],
      typed: { unit: "N", hint: "Pull on each square meter: η times how much the speed changes for each meter upward. The film is thin, so watch the millimeters." },
      solution: [`Right at the table the ${liquid} rests, right at the plate it moves at ${num(v)} m/s. In between lie ${num(d)} mm, or ${num(d / 1000)} m.`, `So the speed changes by ${num(v)} / ${under(d / 1000)} = ${num(v / (d / 1000))} for each meter.`, `Times η that is the pull on each square meter: ${num(eta)} × ${num(v / (d / 1000))} = ${num(F / A)} Pa.`, `The plate has ${num(A)} m², so F = ${num(F / A)} × ${num(A)} = ${num(F)} N.`],
      sense: `That is about the weight of ${F < 9 ? `${num(F * 100, 2)} grams` : `${num(F / 10, 2)} kg`}.${eta === 0.001 ? " On water a plate slides very easily." : ` On a film of water it would be ${num(eta / 0.001)} times easier.`}`,
      proof: () => A * solve((p) => gain(p, [[eta, d / 1000]]) - v, 0, 1e5),
    };
    return {
      question: `${plate} of ${num(A)} m² slides on a film of an unknown liquid, ${num(d)} mm thick. To move it at ${num(v)} m/s you must pull with ${num(F)} N. How large is the viscosity η of the liquid?`,
      right: { value: eta, why: `η = F d / (A v) = ${num(F)} × ${num(d / 1000)} / (${num(A)} × ${num(v)}) = ${num(eta)} Pa·s.` },
      wrong: [
        { value: eta * 1000, why: `${num(d)} mm is ${num(d / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`${num(F)} × ${num(d)} / (${num(A)} × ${num(v)}) = ${num(eta * 1000)}`] },
        { value: (F * d) / 1000 / v, why: "You left out the area. The pull on one square meter counts.", mistake: "one-part-only", work: [`${num(F)} × ${num(d / 1000)} / ${under(v)} = ${num((F * d) / 1000 / v)}`] },
        { value: F / A, why: "That is the pull on each square meter. Divide it by how fast the speed changes from layer to layer.", mistake: "stopped-early", work: [`${num(F)} / ${under(A)} = ${num(F / A)} Pa`] },
        { value: 1 / eta, why: "The fraction is upside down. A stickier liquid needs a harder pull.", mistake: "formula-slipped", work: [`${num(A)} × ${num(v)} / (${num(F)} × ${num(d / 1000)}) = ${num(1 / eta)}`] },
      ],
      typed: { unit: "Pa·s", hint: "Pull on each square meter = η × speed / thickness. Solve it for η." },
      solution: [`The pull on each square meter is ${num(F)} / ${under(A)} = ${num(F / A)} Pa.`, `The speed changes by ${num(v)} m/s over ${num(d / 1000)} m, so by ${num(v / (d / 1000))} for each meter.`, `η is the first divided by the second: ${num(F / A)} / ${under(v / (d / 1000))} = ${num(eta)} Pa·s.`],
      sense: `Water has 0.001, olive oil 0.1 and honey about 10. This one could be ${liquid}.`,
      proof: () => 1 / solve((q) => gain(F / A, [[1 / q, d / 1000]]) - v, 1e-6, 1e5),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const k = r.pick([2, 3, 4, 5]), m = r.pick([2, 3, 4, 5]), heat = r.chance(0.5), thin = r.chance(0.6), F0 = r.pick([2, 3, 4, 5, 6, 8, 10]), v0 = r.pick([0.1, 0.2, 0.5]), film = thin ? m : 1 / m, f = heat ? k * k * film : k * film, base = heat ? F0 * v0 : F0, times = (n: number) => (n === 2 ? "twice" : `${n} times`), out = base * f;
      if (Math.abs(round(out, 4) - out) > 1e-9 || Math.abs(f - 1) < 0.1 || Math.abs(k * film - 1) < 0.1) return null;
      return {
        question: `To slide a plate over a film of oil at ${num(v0)} m/s takes a pull of ${F0} N${heat ? `, and that warms the oil with ${num(base)} ${base === 1 ? "watt" : "watts"}` : ""}. Now the plate shall move ${times(k)} as fast, over a film that is ${thin ? (m === 2 ? "half as thick" : `only 1/${m} as thick`) : `${times(m)} as thick`}. ${heat ? "With how many watts is the oil warmed then?" : "How hard must one pull then?"}`,
        right: { value: out, why: heat ? `The pull grows ${k} × ${thin ? m : `1/${m}`} = ${num(k * film)} times. The watts are pull × speed, and the speed is ${k} times as large as well: ${num(f)} × ${num(base)} = ${num(out)} W.` : `Pull goes with speed over thickness: ${k} × ${thin ? m : `1/${m}`} = ${num(f)} times. That is ${num(out)} N.` },
        wrong: [
          ...(heat ? [{ value: base * k * film, why: `That is how much the pull grows. The plate also moves ${times(k)} as far in each second, so the work in each second grows once more.`, mistake: "one-part-only", work: [`${num(k * film)} × ${num(base)} = ${num(base * k * film)} W`] }] : [{ value: base * k * k * film, why: "Between sliding layers the pull goes with the speed, not with its square. There are no whirls here.", mistake: "wrong-drag-rule", work: [`${k}² × ${thin ? m : `1/${m}`} × ${F0} = ${num(base * k * k * film)} N`] }]),
          { value: base * (heat ? k * k : k), why: "You counted only the speed. The thickness of the film has changed too.", mistake: "one-part-only", work: [`${heat ? `${k}²` : k} × ${num(base)} = ${num(base * (heat ? k * k : k))}`] },
          { value: (base * (heat ? k * k : k)) / film, why: `The thickness is turned around. A ${thin ? "thinner film makes it harder" : "thicker film makes it easier"}.`, mistake: "formula-slipped", work: [`${heat ? `${k}²` : k} ${thin ? "/" : "×"} ${m} × ${num(base)} = ${num((base * (heat ? k * k : k)) / film)}`] },
        ],
        typed: { unit: heat ? "W" : "N", hint: heat ? "Watts are force times speed. How does each of the two change?" : "The pull goes with speed divided by thickness. How does each of the two change?" },
        solution: ["The pull is F = η A v / d. Liquid and plate stay the same, so look at v and d.", `The speed makes the pull ${k} times as large, and the ${thin ? "thinner" : "thicker"} film ${thin ? `${m} times as large again` : `${m} times smaller`}. So the pull is ${num(F0 * k * film)} N.`, ...(heat ? [`The work in each second is force × speed: ${num(F0 * k * film)} N × ${num(v0 * k)} m/s = ${num(out)} W.`] : [`Together that is ${k} ${thin ? "×" : "/"} ${m} = ${num(f)} times ${F0} N.`]), heat ? "All of this work ends up as heat in the oil." : "No whirls form in such a thin film, so nothing goes with the square of the speed."],
        sense: heat ? "So a fast bearing gets hot, and its oil must be cooled." : `Speed and thickness come in only as speed / thickness, the slope of the speed.`,
        proof: () => { const slope0 = v0 / 0.001, eta = F0 / slope0, d2 = 0.001 / film, F = solve((q) => gain(q, [[eta, d2]]) - v0 * k, 0, 1e4); return heat ? F * v0 * k : F; },
      };
    }
    const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), L = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([0.1, 0.2, 0.25, 0.5]), n = r.pick([5, 10, 20, 25, 30, 50]), eta = r.pick([0.05, 0.1, 0.2]), v = (2 * PI * a * n) / 100, pull = (eta * v) / (d / 1000), A = (2 * PI * a * L) / 1e4, F = pull * A, T = (F * a) / 100;
    if (T < 0.02 || T > 20) return null;
    return {
      question: `A steel shaft with a radius of ${num(a)} cm turns ${n} times a second in a sleeve that is ${L} cm long. The gap of ${num(d)} mm between them is filled with oil, η = ${num(eta)} Pa·s. How large is the twist, in newton meters, with which the oil holds the shaft back?`,
      right: { value: T, why: `The skin of the shaft moves at ${num(v)} m/s, so the oil pulls with ${num(pull, 4)} Pa on ${num(A, 4)} m². That is ${num(F)} N, at ${num(a / 100)} m from the axle: ${num(T)} N·m.` },
      wrong: [
        { value: F, why: "That is the force along the skin, in newtons. A twist is force times the distance from the axle.", mistake: "stopped-early", work: [`${num(pull, 4)} × ${num(A, 4)} = ${num(F)} N`] },
        { value: T / (2 * PI), why: "In one turn a point of the skin goes 2 π a, not a.", mistake: "formula-slipped", work: [`v = ${num(a / 100)} × ${n} = ${num((a * n) / 100)} m/s`, `The rest as before: ${num(T / (2 * PI))} N·m`] },
        { value: T / 1000, why: `The gap is ${num(d)} mm, and that is ${num(d / 1000)} m.`, mistake: "units-slipped", work: [`${num(eta)} × ${num(v)} / ${under(d)} = ${num(pull / 1000)}`, `The rest as before: ${num(T / 1000)}`] },
        { value: 8 * T, why: "You took the radius for the width and doubled it. It comes in three times: in the speed, in the area and in the distance from the axle.", mistake: "width-for-radius", work: [`With ${num(2 * a)} cm: 2 × 2 × 2 = 8 times as much, ${num(8 * T)} N·m`] },
      ],
      typed: { unit: "N·m", hint: "Roll the oil film flat. How fast does the skin of the shaft move, and how large is it? The twist is force times radius." },
      solution: [`The gap is thin, so think of the film rolled out flat. The skin of the shaft moves at 2 π × ${num(a / 100)} × ${n} = ${num(v, 4)} m/s.`, `Pull on each square meter: η v / d = ${num(eta)} × ${num(v, 4)} / ${under(d / 1000)} = ${num(pull, 4)} Pa.`, `Area: 2 π × ${num(a / 100)} × ${num(L / 100)} = ${num(A, 4)} m². So the force along the skin is ${num(F)} N.`, `Twist: force × radius = ${num(F)} × ${num(a / 100)} = ${num(T)} N·m.`],
      sense: `Twist times turning rate gives ${num(T * 2 * PI * n)} W, and all of it warms the oil.`,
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
      question: `On a table lies a film of ${one}, ${num(d1)} mm thick (η = ${num(e1)} Pa·s), and on it a film of ${two}, ${num(d2)} mm thick (η = ${num(e2)} Pa·s). A plate on top is pulled steadily at ${num(v * 100)} cm/s. ${ask ? "How fast does the layer move where the two liquids meet, in millimeters a second?" : "How large is the pull on each square meter of the plate?"}`,
      right: { value: ask ? u * 1000 : pull, why: ask ? `The same pull goes through both films, ${num(pull)} Pa. In the ${one} it makes ${num(pull)} × ${num(d1 / 1000)} / ${under(e1)} = ${num(u, 4)} m/s, or ${num(u * 1000)} mm/s.` : `The same pull p goes through both films. The speeds that it makes add up: p × (${num(d1 / 1000)} / ${under(e1)} + ${num(d2 / 1000)} / ${under(e2)}) = ${num(v)}. So p = ${num(pull)} Pa.` },
      wrong: ask
        ? [
          { value: ((v * d1) / (d1 + d2)) * 1000, why: `You let the speed grow evenly through both. But the ${one} is stickier, so its layers slide less over each other.`, mistake: "grows-evenly", work: [`${num(v * 1000)} × ${num(d1)} / ${under(d1 + d2)} = ${num(((v * d1) / (d1 + d2)) * 1000)} mm/s`] },
          { value: (v - u) * 1000, why: `That is how much the speed grows inside the ${two}. The layer where they meet has only what the ${one} below has gained.`, mistake: "stopped-early", work: [`${num(v * 1000)} − ${num(u * 1000)} = ${num((v - u) * 1000)} mm/s`] },
          { value: v * 1000, why: `That is the speed of the plate. The layers of the ${two} slide over each other on the way down.`, mistake: "one-part-only", work: [`${num(v * 100)} cm/s = ${num(v * 1000)} mm/s`] },
        ]
        : [
          { value: wrongSum, why: "You gave each film the whole speed and added the pulls. But the speed is shared between them, and the pull is the same in both.", mistake: "formula-slipped", work: [`${num(e1)} × ${num(v)} / ${under(d1 / 1000)} + ${num(e2)} × ${num(v)} / ${under(d2 / 1000)} = ${num(wrongSum)} Pa`] },
          { value: mean, why: "You took the average of the two viscosities. The film that slides more easily takes most of the speed, so it counts for more.", mistake: "formula-slipped", work: [`${num((e1 + e2) / 2)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(mean)} Pa`] },
          { value: v / s2, why: `You counted only the ${two}. A small part of the speed is made in the ${one}, so the pull is a bit less.`, mistake: "one-part-only", work: [`${num(e2)} × ${num(v)} / ${under(d2 / 1000)} = ${num(v / s2)} Pa`] },
          { value: v / s1, why: `You counted only the ${one}. The ${two} on top slides much more easily.`, mistake: "one-part-only", work: [`${num(e1)} × ${num(v)} / ${under(d1 / 1000)} = ${num(v / s1)} Pa`] },
        ],
      typed: { unit: ask ? "mm/s" : "Pa", hint: "Each layer hands on just what it gets. So which is the same in both films, the pull or the speed?" },
      solution: ["No layer gets faster, so each one passes on just the pull that it gets. The pull p on each square meter is the same in both films.", `In the ${one} the speed grows by p × ${num(d1 / 1000)} / ${under(e1)}, in the ${two} by p × ${num(d2 / 1000)} / ${under(e2)}.`, `Together this must be ${num(v)} m/s. So p × ${num(s1 + s2)} = ${num(v)}, and p = ${num(pull)} Pa.`, ...(ask ? [`Where they meet, only the ${one} below has added its part: ${num(pull)} × ${num(s1)} = ${num(u, 4)} m/s, or ${num(u * 1000)} mm/s.`] : [`Both films slide together under this one pull.`])],
      sense: `The ${two} is ${num(e1 / e2)} times runnier, so nearly all of the sliding happens in it. That is why a drop of oil helps so much.`,
      proof: () => { const p = solve((q) => gain(q, [[e1, d1 / 1000], [e2, d2 / 1000]]) - v, 0, 1e5); return ask ? gain(p, [[e1, d1 / 1000]]) * 1000 : p; },
    };
  }
  if (kind === 1) {
    const [liquid, eta] = r.pick([["olive oil", 0.1], ["machine oil", 0.2], ["glycerin", 1.5], ["honey", 10]] as const), A = r.pick([0.01, 0.02, 0.03, 0.05]), v = r.pick([0.02, 0.05, 0.1, 0.2]), [d1, d2] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [2, 6], [3, 6], [2, 2], [1, 1], [3, 3]] as const), F1 = (eta * A * v) / (d1 / 1000), F2 = (eta * A * v) / (d2 / 1000), F = F1 + F2, all = (eta * A * v) / ((d1 + d2) / 1000);
    if (F > 60 || F < 0.05) return null;
    return {
      question: `A thin metal sheet is pulled lengthwise through a narrow slot filled with ${liquid}, η = ${num(eta)} Pa·s. ${d1 === d2 ? `On both sides of it there are ${d1} mm of ${liquid}` : `There are ${d1} mm of ${liquid} on one side of it and ${d2} mm on the other`}, and beyond that the walls stand still. ${num(A)} m² of the sheet are in the slot. How hard must one pull to move it at ${num(v)} m/s?`,
      right: { value: F, why: `Each side holds it back by η A v / d: ${num(F1)} N and ${num(F2)} N. Together ${num(F)} N.` },
      wrong: [
        { value: F1, why: "That is one side only. The liquid on the other side holds the sheet back as well.", mistake: "one-part-only", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under(d1 / 1000)} = ${num(F1)} N`] },
        { value: all, why: "You added the two gaps as if they lay on top of each other. The sheet slides on both at once, so the forces add up and not the gaps.", mistake: "formula-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(all)} N`] },
        { value: 2 * all, why: "You remembered both sides, but gave each of them both gaps. Each side has its own gap.", mistake: "formula-slipped", work: [`2 × ${num(eta)} × ${num(A)} × ${num(v)} / ${under((d1 + d2) / 1000)} = ${num(2 * all)} N`] },
        { value: F / 1000, why: "The gaps are in millimeters. Turn them into meters first.", mistake: "units-slipped", work: [`${num(eta)} × ${num(A)} × ${num(v)} × (1/${d1} + 1/${d2}) = ${num(F / 1000)}`] },
      ],
      typed: { unit: "N", hint: "The sheet has two sides. Work out for each of them how hard it is held back." },
      solution: ["The sheet has two sides, and the liquid sticks to both of them.", `One side: ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d1 / 1000)} = ${num(F1)} N.`, `Other side: ${num(eta)} × ${num(A)} × ${num(v)} / ${under(d2 / 1000)} = ${num(F2)} N.`, `Both hold it back at the same time: ${num(F1)} + ${num(F2)} = ${num(F)} N.`],
      sense: d1 === d2 ? "Two equal sides, so twice the pull of one." : "The narrower side holds it back more. Most of the force comes from there.",
      proof: () => A * (solve((q) => gain(q, [[eta, d1 / 1000]]) - v, 0, 1e5) + solve((q) => gain(q, [[eta, d2 / 1000]]) - v, 0, 1e5)),
    };
  }
  const [liquid, eta] = r.pick([["olive oil", 0.1], ["machine oil", 0.2], ["glycerin", 1.5], ["syrup", 2]] as const), [a, b] = r.pick([[2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6], [5, 6]] as const), L = r.pick([5, 8, 10, 12, 15]), w = r.pick([2, 3, 4, 5, 6, 8, 10]), A = a / 100, B = b / 100, T = (4 * PI * eta * (L / 100) * w * A * A * B * B) / (B * B - A * A), flat = (2 * PI * A * (L / 100) * eta * w * B * A) / (B - A);
  return {
    question: `Two upright cylinders stand one inside the other, with radii of ${a} cm and ${b} cm. The gap is filled with ${liquid}, η = ${num(eta)} Pa·s, to a height of ${L} cm. The outer one turns with ${w} radians a second. How large is the twist on the inner one, in thousandths of a newton meter? The twist is T = 4 π η L ω a² b² / (b² − a²).`,
    right: { value: T * 1000, why: `In meters: 4 π × ${num(eta)} × ${num(L / 100)} × ${w} × ${num(A)}² × ${num(B)}² / (${num(B)}² − ${num(A)}²) = ${num(T)} N·m, or ${num(T * 1000)} thousandths.` },
    wrong: [
      { value: flat * 1000, why: "You rolled the gap out flat, as for a thin film. Here it is wide, and the shells farther out are larger. So the sliding is not the same everywhere.", mistake: "one-part-only", work: [`2 π a L × η ω b / (b − a) × a = ${num(flat)} N·m = ${num(flat * 1000)} thousandths`] },
      { value: (T * 1000 * (B * B - A * A)) / (B - A) ** 2, why: `You squared the difference of the radii. The rule wants the difference of the squares: ${b * b} − ${a * a} and not ${b - a}².`, mistake: "formula-slipped", work: [`(${num(B)} − ${num(A)})² = ${num((B - A) ** 2)} below the line`, `That gives ${num((T * 1000 * (B * B - A * A)) / (B - A) ** 2)} thousandths`] },
      { value: 4 * T * 1000, why: "You doubled the radii, as if they were half of what the formula wants. Radii are what it asks for.", mistake: "width-for-radius", work: [`With ${2 * a} and ${2 * b} cm: 4 times as much, ${num(4 * T * 1000)} thousandths`] },
      { value: (T * 1000) / (2 * PI), why: "ω is in radians a second already. You took it for turns, or lost a 2 π on the way.", mistake: "formula-slipped", work: [`${num(T * 1000)} / (2 π) = ${num((T * 1000) / (2 * PI))}`] },
    ],
    typed: { unit: "thousandths of a N·m", hint: "Turn all lengths into meters. Then work out the top and the bottom of the fraction separately." },
    solution: ["Each shell of liquid passes on just the twist that it gets. Adding up all the shells from a to b gave T = 4 π η L ω a² b² / (b² − a²).", `Above the line: 4 π × ${num(eta)} × ${num(L / 100)} × ${w} × ${num(A * A)} × ${num(B * B)} = ${num(4 * PI * eta * (L / 100) * w * A * A * B * B)}.`, `Below the line: ${num(B * B)} − ${num(A * A)} = ${num(B * B - A * A)}.`, `T = ${num(T)} N·m, or ${num(T * 1000)} thousandths of a newton meter.`],
    sense: `It is as if a weight of ${num((T / A) * 100, 2)} grams hung on a thread wound around the inner cylinder.`,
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
      question: `Through ${tube} ${num(Q)} cm³ of ${liquid} flow quietly in each second. ${wider ? "In another one" : "In a narrower one"} of the same length, with the same push, the ${word} is ${change}. How many cm³ flow in each second there?`,
      right: { value: out, why: `The flow goes with the fourth power of the ${word}: ${num(k)}⁴ = ${num(k ** 4)}. So it is ${num(Q)} ${wider ? "×" : "/"} ${num(k ** 4)} = ${num(out)} cm³.` },
      wrong: [
        { value: wider ? Q * k * k : Q / (k * k), why: "You counted only the opening. But the liquid is also closer to the walls or farther from them, and that changes how fast it runs.", mistake: "one-part-only", work: [`${num(k)}² = ${num(k * k)}`, `${num(Q)} ${wider ? "×" : "/"} ${num(k * k)} = ${num(wider ? Q * k * k : Q / (k * k))} cm³`] },
        { value: wider ? Q * k : Q / k, why: `You let the flow go evenly with the ${word}. It goes with its fourth power.`, mistake: "grows-evenly", work: [`${num(Q)} ${wider ? "×" : "/"} ${num(k)} = ${num(wider ? Q * k : Q / k)} cm³`] },
        { value: Q / f, why: `It is the other way around. A ${wider ? "wider" : "narrower"} tube lets ${wider ? "more" : "less"} through.`, mistake: "formula-slipped", work: [`${num(Q)} ${wider ? "/" : "×"} ${num(k ** 4)} = ${num(Q / f)} cm³`] },
        ...(byWidth ? [{ value: wider ? (Q * k ** 4) / 16 : Q / k ** 4 / 16, why: "You turned the width into a radius and divided by 2 four times. But both tubes are given by their width, so only the ratio counts.", mistake: "width-for-radius", work: [`${num(out)} / 16 = ${num(out / 16)} cm³`] }] : []),
      ],
      typed: { unit: "cm³", hint: "How does the opening change? And how does the speed change, now that the walls are nearer or farther away?" },
      solution: [`The ${word} is ${num(k)} times ${wider ? "larger" : "smaller"}. The opening goes with its square, and that is one factor of ${num(k)}² = ${num(k * k)}.`, `The speed in the middle also goes with the square, for the middle is ${wider ? "farther from" : "closer to"} the walls. That is ${num(k * k)} once more.`, `Together ${num(k * k)} × ${num(k * k)} = ${num(k ** 4)}. So ${num(Q)} ${wider ? "×" : "/"} ${num(k ** 4)} = ${num(out)} cm³ in each second.`],
      sense: wider ? "A little more width does more than a lot more push." : tube.includes("artery") ? "That is why a clogged vessel is so dangerous, long before it is closed." : "A tube that looks only a little narrower can let far less through.",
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
        question: `A tube ${num(D)} mm wide and ${num(L)} m long is full of ${liquid}, η = ${num(eta)} Pa·s. The pressure at one end is greater by ${num(P)} Pa. ${askMid ? `How fast does the ${liquid} run in the middle of the tube, in cm/s?` : "How many cm³ come out in each second?"}`,
        right: { value: out, why: askMid ? `v = P R² / (4 η L) with R = ${num(R * 1000)} mm: ${num(P)} × ${num(R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid)} m/s, or ${num(mid * 100)} cm/s.` : `In the middle it runs at ${num(mid * 100)} cm/s, on average at half of that. Times the opening of ${num(PI * R * R * 1e4)} cm² that is ${num(Q)} cm³.` },
        wrong: askMid
          ? [
            { value: out * 4, why: `${num(D)} mm is the width. The formula wants the radius, ${num(R * 1000)} mm, and it is squared.`, mistake: "width-for-radius", work: [`${num(P)} × ${num(4 * R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid * 4)} m/s = ${num(mid * 400)} cm/s`] },
            { value: out / 2, why: "That is the average speed. In the middle it is twice as large.", mistake: "stopped-early", work: [`P R² / (8 η L) = ${num(mid / 2)} m/s = ${num(mid * 50)} cm/s`] },
            { value: out * 2, why: "There is a 4 below the line. One 2 comes from the balance of the rod, the other from adding up toward the wall.", mistake: "formula-slipped", work: [`P R² / (2 η L) = ${num(mid * 2)} m/s = ${num(mid * 200)} cm/s`] },
          ]
          : [
            { value: Q * 16, why: `${num(D)} mm is the width. The radius is ${num(R * 1000)} mm, and it counts four times over.`, mistake: "width-for-radius", work: [`2⁴ = 16 times as much: ${num(Q * 16)} cm³`] },
            { value: Q * 2, why: "You let all of it run as fast as in the middle. Toward the wall it gets slower, and on average it is half.", mistake: "one-part-only", work: [`${num(mid * 100)} cm/s × ${num(PI * R * R * 1e4)} cm² = ${num(Q * 2)} cm³`] },
            { value: (mid * 100) / 2, why: "That is the average speed in cm/s. Multiply it by the opening.", mistake: "stopped-early", work: [`${num(mid * 100)} / 2 = ${num(mid * 50)} cm/s`] },
          ],
        typed: { unit: askMid ? "cm/s" : "cm³", hint: askMid ? "v = P R² / (4 η L). Take the radius, and turn it into meters." : "First the speed in the middle, P R² / (4 η L), with the radius in meters. The average is half of it. Then times the opening." },
        solution: [`The tube is ${num(D)} mm wide, so R = ${num(R * 1000)} mm = ${num(R)} m.`, `In the middle: v = P R² / (4 η L) = ${num(P)} × ${num(R * R)} / (4 × ${num(eta)} × ${num(L)}) = ${num(mid)} m/s, or ${num(mid * 100)} cm/s.`, ...(askMid ? ["At the wall the speed is zero, and in between it is a parabola."] : [`On average it is half of that, ${num(mid * 50)} cm/s.`, `The opening is π R² = ${num(PI * R * R * 1e4)} cm². So ${num(mid * 50)} × ${num(PI * R * R * 1e4)} = ${num(Q)} cm³ come out in each second.`])],
        sense: `The Reynolds number is about ${num((rho * (mid / 2) * D) / 1000 / eta, 1)}, ${(rho * (mid / 2) * D) / 1000 / eta < 300 ? "far " : ""}below 2,000. So the flow is quiet, and the rule may be used.`,
        proof: () => (askMid ? inTube(P, R, eta, L, 0) * 100 : poured(P, R, eta, L) * 1e6),
      };
    }
    if (kind === 1) {
      const top = r.pick([4, 8, 10, 12, 16, 20, 24, 40]), f = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), v = top * (1 - f * f), R = r.pick([1, 2, 3, 4, 5, 10]), at = round(f * R, 4);
      return {
        question: `A liquid runs quietly through a tube with a radius of ${R} mm. In the middle it moves at ${top} cm/s. How fast does it move ${num(at)} mm from the middle?`,
        right: { value: v, why: `The share that is lost is r²/R² = ${num(f)}² = ${num(f * f)}. What is left is ${top} × ${num(1 - f * f)} = ${num(v)} cm/s.` },
        wrong: [
          { value: top * (1 - f), why: "You let the speed fall evenly from the middle to the wall. It falls as a parabola: slowly at first, and steeply near the wall.", mistake: "grows-evenly", work: [`${top} × (1 − ${num(f)}) = ${num(top * (1 - f))} cm/s`] },
          { value: top * f * f, why: "That is how much is lost on the way from the middle to this place. The question asks what is left.", mistake: "stopped-early", work: [`${top} × ${num(f * f)} = ${num(top * f * f)} cm/s`] },
          { value: top / 2, why: "That is the average over the whole opening. At this place it is another number.", mistake: "stopped-early", work: [`${top} / 2 = ${num(top / 2)} cm/s`] },
          { value: top, why: "Only right in the middle it is so fast. The nearer to the wall, the slower.", mistake: "slips-along", work: [`The same everywhere: ${top} cm/s`] },
        ],
        typed: { unit: "cm/s", hint: "Which share of the speed is lost at the distance r? At the wall it is all of it, and the share goes with r²." },
        solution: ["In the middle nothing is lost, and at the wall everything is. In between the lost share is r²/R².", `Here r/R = ${num(at)} / ${R} = ${num(f)}, and its square is ${num(f * f)}.`, `So ${num(1 - f * f)} of the speed is left: ${top} × ${num(1 - f * f)} = ${num(v)} cm/s.`],
        sense: f < 0.45 ? "Not far from the middle, so hardly slower than there." : f < 0.7 ? "More than half the speed is still there. The steep fall comes near the wall." : "Close to the wall it must be much slower, for at the wall it is zero.",
        proof: () => (top * inTube(1, 1, 1, 1, f)) / inTube(1, 1, 1, 1, 0),
      };
    }
    const cut = r.pick([10, 20, 25, 30, 40, 50]), left = 1 - cut / 100, [tube, liquid, pushes] = r.pick([["an artery", "blood", [0.1, 0.2, 0.3, 0.4, 0.5]], ["a water pipe", "water", [1, 2, 4, 5, 8]], ["a fuel line", "fuel", [1, 2, 4, 5, 8, 10]]] as const), P = r.pick(pushes), out = P / left ** 4;
    return {
      question: `Deposits make ${tube} narrower: its width shrinks by ${cut}%. To drive the same amount of ${liquid} through it as before took ${num(P)} kPa from one end to the other. How many kilopascals does it take now? The flow is quiet.`,
      right: { value: out, why: `The width is ${num(left)} of what it was. ${num(left)}⁴ = ${num(left ** 4)}, so the same push would drive only this share. The push must be ${num(P)} / ${under(left ** 4)} = ${num(out)} kPa.` },
      wrong: [
        { value: P / left ** 2, why: "You counted only the smaller opening. In the narrow tube the liquid is also closer to the walls.", mistake: "one-part-only", work: [`${num(P)} / ${under(left)}² = ${num(P / left ** 2)} kPa`] },
        { value: P / left, why: "You let the push grow evenly with the width. The width counts four times over.", mistake: "grows-evenly", work: [`${num(P)} / ${under(left)} = ${num(P / left)} kPa`] },
        { value: P * left ** 4, why: "That would be a weaker push. A narrower tube needs a stronger one.", mistake: "formula-slipped", work: [`${num(P)} × ${num(left ** 4)} = ${num(P * left ** 4)} kPa`] },
        ...(cut < 40 ? [{ value: P / (cut / 100) ** 4, why: `The width has not shrunk to ${cut}%, but by ${cut}%. So ${100 - cut}% are left.`, mistake: "stopped-early", work: [`${num(P)} / ${under(cut / 100)}⁴ = ${num(P / (cut / 100) ** 4)} kPa`] }] : []),
      ],
      typed: { unit: "kPa", hint: "With the same push, which share of the flow would be left? The push has to make up for it." },
      solution: [`${cut}% are gone, so the width is ${num(left)} times what it was.`, `The flow at the same push goes with the fourth power: ${num(left)}⁴ = ${num(left ** 4)}.`, `The flow also goes evenly with the push. To get the old flow back, the push must be ${num(1 / left ** 4)} times as large.`, `${num(P)} / ${under(left ** 4)} = ${num(out)} kPa.`],
      sense: `${cut}% less width, and ${num(1 / left ** 4, 2)} times the push. ${tube.includes("artery") ? "That is why doctors take a slightly narrower artery seriously." : "A thin layer on the wall is enough to make a pump work hard."}`,
      proof: () => solve((p) => poured(p, 0.001 * left, 0.001, 1) - poured(P, 0.001, 0.001, 1), 0, 1e6),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const n = r.pick([4, 9, 16, 25, 100]), [what, liquid, Q] = r.pick([["One wide tube", "water", r.pick([4, 5, 8, 9, 10, 12, 18, 20])], ["One wide oil pipe", "oil", r.pick([20, 36, 40, 50, 60, 72, 90, 100, 200])], ["One wide vessel in an artificial kidney", "blood", r.pick([2, 3, 4, 5, 6])], ["One wide cooling channel in an engine", "oil", r.pick([10, 12, 18, 20, 30, 45])]] as const);
    return {
      question: `${what} is replaced by ${n} thin ones, just as long. Together the thin ones have the same opening as the wide one, and the push is the same. Through the wide one ran ${Q} cm³ of ${liquid} in each second, quietly. How many cm³ run through all the thin ones together?`,
      right: { value: Q / n, why: `Each thin one has 1/${n} of the opening, so its radius squared is 1/${n}, and the fourth power is 1/${num(n * n)}. There are ${n} of them: ${n} / ${under(n * n)} = 1/${n}.` },
      wrong: [
        { value: Q, why: "The opening is the same, that is true. But in the thin ones all the liquid runs close to a wall, so it is slower.", mistake: "one-part-only", work: [`The same opening, so still ${Q} cm³`] },
        { value: Q / (n * n), why: `That is what one thin tube carries. There are ${n} of them.`, mistake: "stopped-early", work: [`${Q} / ${under(n * n)} = ${num(Q / (n * n))} cm³`] },
        { value: Q / Math.sqrt(n), why: `The radius is ${num(Math.sqrt(n))} times smaller, but the speed goes with the square of the radius.`, mistake: "grows-evenly", work: [`√${n} = ${num(Math.sqrt(n))}`, `${Q} / ${under(Math.sqrt(n))} = ${num(Q / Math.sqrt(n))} cm³`] },
        { value: (Q / n) * (n * n), why: "More tubes do not carry more here, for each of them is much narrower.", mistake: "formula-slipped", work: [`${Q} × ${n} = ${num(Q * n)} cm³`] },
      ],
      typed: { unit: "cm³", hint: "How large is the radius squared of one thin tube? And its fourth power? How many tubes are there?" },
      solution: [`One thin tube has 1/${n} of the opening. The opening goes with R², so R² is 1/${n} of that of the wide tube.`, `The flow goes with R⁴, which is R² × R². So one thin tube carries 1/${n} × 1/${n} = 1/${num(n * n)} of ${Q} cm³.`, `All ${n} together carry ${n} × 1/${num(n * n)} = 1/${n} of it.`, `${Q} / ${n} = ${num(Q / n)} cm³ in each second.`],
      sense: "It is the same in your body. It takes a heart to push blood through billions of the finest vessels, though together they are far wider than the main artery.",
      proof: () => { const wide = poured(100, 0.001, 0.001, 1); return (Q * n * poured(100, 0.001 / Math.sqrt(n), 0.001, 1)) / wide; },
    };
  }
  if (kind === 1) {
    const k = r.pick([2, 3, 1.5]), part = r.pick([0.5, 0.25, 0.1, 0.2]), [tube, liquid, most] = r.pick(TUBES), Q = r.pick([2, 3, 4, 5, 8, 10, 12, 17, 20, 34, 40, 50, 60, 82, 100].filter((q) => q <= most && q >= most / 30)), hard = 1 - part + part * k ** 4, out = Q / hard, share = { 0.5: "half", 0.25: "a quarter", 0.1: "a tenth", 0.2: "a fifth" }[part]!;
    return {
      question: `Through ${tube} ${Q} cm³ of ${liquid} flow in each second, quietly. Now ${share} of its length gets narrower: there the radius is ${k === 2 ? "half" : k === 3 ? "a third of" : "two thirds of"} what it was. The push from end to end stays the same. How many cm³ flow in each second now?`,
      right: { value: out, why: `The narrow part needs ${num(k ** 4)} times the push for the same flow. In all the tube is ${num(1 - part)} + ${num(part)} × ${num(k ** 4)} = ${num(hard)} times as hard to push through: ${Q} / ${under(hard)} = ${num(out)} cm³.` },
      wrong: [
        { value: Q / k ** 4, why: `That would be right if the whole tube were narrow. Here only ${share} of it is.`, mistake: "one-part-only", work: [`${Q} / ${under(k ** 4)} = ${num(Q / k ** 4)} cm³`] },
        { value: Q * (1 - part + part / k ** 4), why: "You took the average of the two flows. But every drop must pass both parts, so it is the pushes that add up, not the flows.", mistake: "formula-slipped", work: [`${num(1 - part)} × ${Q} + ${num(part)} × ${num(Q / k ** 4)} = ${num(Q * (1 - part + part / k ** 4))} cm³`] },
        { value: Q / (1 - part + part * k * k), why: "In the narrow part you counted only the smaller opening. The radius counts four times over.", mistake: "one-part-only", work: [`${num(1 - part)} + ${num(part)} × ${num(k * k)} = ${num(1 - part + part * k * k)}`, `${Q} / ${under(1 - part + part * k * k)} = ${num(Q / (1 - part + part * k * k))} cm³`] },
      ],
      typed: { unit: "cm³", hint: "The same amount runs through both parts. What push would each part need for it? The two pushes must add up to the whole." },
      solution: ["In each second the same amount runs through both parts. So ask what push each of them needs for it.", `The wide part has ${num(1 - part)} of the length, so it needs ${num(1 - part)} of the push that the old tube needed for the same flow.`, `The narrow part would need ${num(part)} as well. But there R⁴ is ${num(k ** 4)} times smaller, so it needs ${num(part)} × ${num(k ** 4)} = ${num(part * k ** 4)}.`, `Together ${num(hard)} times the push. With the old push only 1/${num(hard)} of the flow comes: ${Q} / ${under(hard)} = ${num(out)} cm³.`],
      sense: `The narrow part takes ${num((100 * part * k ** 4) / hard, 2)}% of the push for itself. One tight place decides nearly everything.`,
      proof: () => { const all = 100, R = 0.001, full = poured(all, R, 0.001, 1), split = solve((p) => poured(p, R, 0.001, 1 - part) - poured(all - p, R / k, 0.001, part), 0, all); return (Q * poured(split, R, 0.001, 1 - part)) / full; },
    };
  }
  const cm = r.pick([1, 1.5, 2, 2.5, 4, 5]), [liquid, rho, eta] = r.pick([["water", 1000, 0.001], ["olive oil", 900, 0.1], ["machine oil", 880, 0.2], ["milk", 1030, 0.002]] as const), V = (2000 * eta) / (rho * (cm / 100)), askFlow = r.chance(0.4), Q = V * PI * (cm / 200) ** 2 * 1e6;
  if (V > 12) return null;
  return {
    question: `A pipe is ${num(cm)} cm wide. For ${liquid} take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s. The parabola in the pipe holds only as long as the Reynolds number, made with the average speed and the width, is below 2,000. ${askFlow ? "How many cm³ can one send through quietly in each second?" : "Up to which average speed is the flow quiet, in cm/s?"}`,
    right: { value: askFlow ? Q : V * 100, why: askFlow ? `V = 2,000 η / (ρ D) = ${num(V)} m/s. Times the opening of ${num(PI * (cm / 2) ** 2)} cm² that is ${num(Q)} cm³.` : `V = 2,000 η / (ρ D) = 2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s, or ${num(V * 100)} cm/s.` },
    wrong: askFlow
      ? [
        { value: V * 100, why: "That is the speed in cm/s. Multiply it by the opening of the pipe.", mistake: "stopped-early", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s = ${num(V * 100)} cm/s`] },
        { value: 4 * Q, why: `You used the ${num(cm)} cm as a radius for the opening. They are the width.`, mistake: "width-for-radius", work: [`π × ${num(cm)}² = ${num(PI * cm * cm)} cm²`, `${num(V * 100)} × ${num(PI * cm * cm)} = ${num(4 * Q)} cm³`] },
        { value: Q / 2, why: "You halved the speed once more. The speed in the rule is the average already.", mistake: "formula-slipped", work: [`${num(V * 50)} × ${num(PI * (cm / 2) ** 2)} = ${num(Q / 2)} cm³`] },
      ]
      : [
        { value: V * 200, why: "You put in the radius. The Reynolds number of a pipe is made with its whole width.", mistake: "width-for-radius", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 200)}) = ${num(V * 2)} m/s = ${num(V * 200)} cm/s`] },
        { value: V, why: "In the formula everything is in meters, so the speed comes out in meters per second. The question asks for centimeters per second.", mistake: "units-slipped", work: [`2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)}`] },
        { value: 1 / V, why: "The fraction is upside down. A stickier liquid may run faster before it gets wild.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(cm / 100)} / (2,000 × ${num(eta)}) = ${num(1 / V)}`] },
      ],
    typed: { unit: askFlow ? "cm³" : "cm/s", hint: "R = ρ V D / η. Set it to 2,000 and solve for V. All lengths in meters." },
    solution: ["The Reynolds number is ρ V D / η. At the limit it is 2,000.", `So V = 2,000 × η / (ρ D) = 2,000 × ${num(eta)} / (${num(rho)} × ${num(cm / 100)}) = ${num(V)} m/s, or ${num(V * 100)} cm/s.`, ...(askFlow ? [`The opening is π × ${num(cm / 2)}² = ${num(PI * (cm / 2) ** 2)} cm².`, `${num(V * 100)} × ${num(PI * (cm / 2) ** 2)} = ${num(Q)} cm³ in each second.`] : ["Faster than that, the parabola is gone. The flow whirls, and it takes much more push."])],
    sense: liquid === "water" || liquid === "milk" ? "That is slow. In the pipes of a house the water nearly always whirls." : "Sticky oil stays quiet up to quite high speeds.",
    proof: () => { const v = solve((u) => reynolds(rho, u, cm / 100, eta) - 2000, 0.0001, 1000); return askFlow ? v * area((q) => 2 * PI * q, 0, cm / 200, 500) * 1e6 : v * 100; },
  };
}

const NU = [["water", 1], ["air", 15], ["olive oil", 110], ["honey", 7000]] as const;

function soaking(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [fluid, pairs, unit, tUnit] = r.pick([["still water", [[1, 1], [2, 3], [2, 4], [3, 6], [3, 9]], "mm", "seconds"], ["still air", [[4, 1], [8, 3], [8, 4], [10, 5], [12, 8]], "mm", "seconds"], ["a tank of olive oil", [[1, 1], [2, 3], [2, 4], [3, 6], [3, 9]], "cm", "seconds"], ["a deep lake", [[30, 1], [40, 2], [50, 3], [60, 3], [60, 4]], "cm", "days"]] as const), [small, time] = r.pick<readonly [number, number]>(pairs), k = r.pick([2, 3, 4, 5, 6, 10]), forTime = r.chance(0.55);
    const many = (n: number) => `${num(n)} ${n === 1 ? tUnit.slice(0, -1) : tUnit}`, mover = r.pick(["A plate", "A wall", "A smooth board"]);
    const start = fluid === "a deep lake" ? "The wind begins to drag the surface of a deep lake along. Suppose that only friction passes the motion down." : `${mover} in ${fluid} begins to slide sideways at a steady speed.`;
    if (forTime) return {
      question: `${start} After ${many(time)} the motion has soaked ${small} ${unit} into the ${fluid === "still air" ? "air" : fluid.includes("oil") ? "oil" : "water"}. After how many ${tUnit}, counted from the beginning, has it reached ${small * k} ${unit}?`,
      right: { value: time * k * k, why: `${k} times as deep takes ${k} × ${k} = ${k * k} times as long: ${many(time * k * k)}.` },
      wrong: [
        { value: time * k, why: "You let the depth grow evenly with the time. The deeper it is, the more slowly it gets on.", mistake: "grows-evenly", work: [`${k} × ${time} = ${many(time * k)}`] },
        { value: k * k, why: `That is how many times as long it takes. The first ${small} ${unit} took ${many(time)}.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
        { value: time * Math.sqrt(k), why: "The root is on the wrong side. The depth goes as the root of the time, so the time goes as the square of the depth.", mistake: "formula-slipped", work: [`√${k} × ${time} = ${num(time * Math.sqrt(k))}`] },
        { value: time * k * k - time, why: "That is how much longer one has to wait from now on. The question counts from the beginning.", mistake: "stopped-early", work: [`${num(time * k * k)} − ${time} = ${num(time * k * k - time)}`] },
      ],
      typed: { unit: tUnit, hint: "The depth goes as the square root of the time. How many times as deep is it?" },
      solution: [`The depth goes as the root of the time. So the time goes as the square of the depth.`, `${small * k} ${unit} is ${k} times as deep as ${small} ${unit}, so it takes ${k}² = ${k * k} times as long.`, `${k * k} × ${time} = ${num(time * k * k)} ${tUnit}.`],
      sense: "Friction alone is slow over long ways. That is why one stirs.",
      proof: () => soakTime((small * small) / time, small * k),
    };
    return {
      question: `${start} After ${many(time)} the motion has soaked in ${small} ${unit}. How deep has it soaked after ${many(time * k * k)}?`,
      right: { value: small * k, why: `The time is ${k * k} times as long, and √${k * k} = ${k}. So it is ${k} times as deep: ${small * k} ${unit}.` },
      wrong: [
        { value: small * k * k, why: "You let the depth grow evenly with the time. It grows as the root of the time.", mistake: "grows-evenly", work: [`${k * k} × ${small} = ${num(small * k * k)} ${unit}`] },
        { value: k, why: `That is how many times as deep it is. It began with ${small} ${unit}.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
        { value: small * (k - 1), why: "That is how much has been added since then. The question asks for the whole depth.", mistake: "stopped-early", work: [`${small * k} − ${small} = ${small * (k - 1)} ${unit}`] },
      ],
      typed: { unit, hint: "How many times as long is it? The depth goes as the square root of the time." },
      solution: [`The time is ${num(time * k * k)} / ${time} = ${k * k} times as long.`, `The depth goes as the root of the time: √${k * k} = ${k}.`, `${k} × ${small} = ${small * k} ${unit}.`],
      sense: "It gets on, but more and more slowly.",
      proof: () => solve((d) => soakTime((small * small) / time, d) - time * k * k, 0, small * 200),
    };
  }
  if (level === 2) {
    const [fluid, nu] = r.pick(NU);
    if (r.chance(0.5)) {
      const t = r.pick(nu > 1000 ? [1, 2, 5, 10] : [2, 4, 5, 9, 10, 16, 20, 25, 30, 60]), d = Math.sqrt(nu * t), [other, nuo] = r.pick(NU.filter((x) => x[0] !== fluid && x[1] / nu < 200 && nu / x[1] < 200));
      return {
        question: `A plate in still ${fluid} begins to slide. About how many millimeters deep has its motion soaked in after ${t} ${t === 1 ? "second" : "seconds"}? For ${fluid} η/ρ is ${num(nu)} mm² per second. (Take depth² = η/ρ × time.)`,
        right: { value: d, why: `depth² = ${num(nu)} × ${t} = ${num(nu * t)} mm², and the root is ${num(d)} mm.` },
        wrong: [
          { value: nu * t, why: "That is the square of the depth, in square millimeters. The root is still missing.", mistake: "stopped-early", work: [`${num(nu)} × ${t} = ${num(nu * t)}`] },
          { value: Math.sqrt(nu) * t, why: "The root must be taken of the time as well.", mistake: "grows-evenly", work: [`√${num(nu)} × ${t} = ${num(Math.sqrt(nu) * t)}`] },
          { value: Math.sqrt(nu / t), why: "The time belongs above the line. The longer you wait, the deeper it gets.", mistake: "formula-slipped", work: [`√(${num(nu)} / ${t}) = ${num(Math.sqrt(nu / t))}`] },
        ],
        typed: { unit: "mm", hint: "The unit helps: mm² per second, times seconds, gives mm². What must you still do to get mm?" },
        solution: [`In each second the square of the depth grows by ${num(nu)} mm².`, `After ${t} s it is ${num(nu)} × ${t} = ${num(nu * t)} mm².`, `The root of that is ${num(d)} mm.`],
        sense: `In ${other} it would be about ${num(Math.sqrt(nuo * t), 2)} mm. What counts is not how sticky a fluid is, but how sticky it is for its mass.`,
        proof: () => solve((s) => soakTime(nu, s) - t, 0, 5000),
      };
    }
    const [one, e1, rho1, two, e2, rho2] = r.pick([["water", 0.001, 1000, "air", 0.000018, 1.2], ["glycerin", 1.5, 1260, "olive oil", 0.1, 900], ["olive oil", 0.1, 900, "water", 0.001, 1000], ["mercury", 0.0015, 13600, "water", 0.001, 1000], ["honey", 10, 1400, "air", 0.000018, 1.2]] as const), n1 = (e1 / rho1) * 1e6, n2 = (e2 / rho2) * 1e6, f = Math.sqrt(n2 / n1), mm = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]);
    const out = mm * f;
    return {
      question: `In ${one} (η = ${num(e1)} Pa·s, ${num(rho1)} kg/m³) the motion of a plate has soaked in ${mm} mm after some time. How many millimeters would it be after the same time in ${two} (η = ${num(e2)} Pa·s, ${num(rho2)} kg/m³)?`,
      right: { value: out, why: `η/ρ is ${num(n1)} mm² per second for ${one} and ${num(n2)} for ${two}. The depth goes with the root of it: √(${num(n2)} / ${under(n1)}) = ${num(f)} times ${mm} mm.` },
      wrong: [
        { value: mm * Math.sqrt(e2 / e1), why: "You compared only the stickiness. How much mass has to be dragged along counts just as much.", mistake: "sticky-or-quick", work: [`√(${num(e2)} / ${under(e1)}) = ${num(Math.sqrt(e2 / e1))}`, `${num(Math.sqrt(e2 / e1))} × ${mm} = ${num(mm * Math.sqrt(e2 / e1))} mm`] },
        { value: (mm * n2) / n1, why: "The depth goes as a root, both of the time and of η/ρ.", mistake: "grows-evenly", work: [`${num(n2)} / ${under(n1)} × ${mm} = ${num((mm * n2) / n1)} mm`] },
        { value: mm / f, why: "The two fluids changed places. The larger η/ρ is, the farther the motion gets.", mistake: "formula-slipped", work: [`√(${num(n1)} / ${under(n2)}) × ${mm} = ${num(mm / f)} mm`] },
      ],
      typed: { unit: "mm", hint: "How quickly motion spreads depends on η divided by ρ. Work that out for both. The depth goes as its root." },
      solution: ["A sticky fluid passes the motion on with more force, but a dense one has more mass to get moving. So η/ρ counts.", `For ${one}: ${num(e1)} / ${under(rho1)} = ${num(e1 / rho1)} m²/s, or ${num(n1)} mm² per second. For ${two}: ${num(n2)} mm² per second.`, `The square of the depth goes with η/ρ. So the depth is √(${num(n2)} / ${under(n1)}) = ${num(f)} times as large.`, `${num(f)} × ${mm} = ${num(out)} mm.`],
      sense: two === "air" && one === "water" ? "Air is the weaker fluid, and still it passes motion on farther, because it has so little mass." : "Compare the two values of η/ρ, and you know at once which one is quicker.",
      proof: () => { const t = soakTime(n1, mm); return solve((s) => soakTime(n2, s) - t, 0, 1e5); },
    };
  }
  const [thing, fluid, nu, D, V] = r.pick([["A wing", "air", 15, r.pick([1, 1.5, 2, 3, 4]), r.pick([40, 50, 60, 80, 100])], ["The roof of a car", "air", 15, r.pick([1.5, 2, 3]), r.pick([15, 20, 25, 30])], ["The rudder of a boat", "water", 1, r.pick([0.2, 0.3, 0.5, 1]), r.pick([2, 4, 5, 8, 10])], ["The fin of a fish", "water", 1, r.pick([0.05, 0.08, 0.1, 0.2]), r.pick([0.5, 1, 2])], ["A leaf in the wind", "air", 15, r.pick([0.05, 0.08, 0.1]), r.pick([1, 2, 3, 5])]] as const), t = D / V, d = Math.sqrt(nu * t);
  if (r.chance(0.6)) return {
    question: `${thing} is ${num(D)} m long from front to back, and the ${fluid} streams along it at ${num(V)} m/s. About how thick, in millimeters, is the skin of slowed ${fluid} at its back edge? For ${fluid} η/ρ is ${nu} mm² per second. (Take depth² = η/ρ × time, and suppose that the skin stays quiet.)`,
    right: { value: d, why: `The ${fluid} needs ${num(D)} / ${under(V)} = ${num(t)} s to pass. In this time the turning soaks √(${nu} × ${num(t)}) = ${num(d)} mm outward.` },
    wrong: [
      { value: nu * t, why: "That is the square of the thickness, in square millimeters. The root is still missing.", mistake: "stopped-early", work: [`${nu} × ${num(t)} = ${num(nu * t)}`] },
      { value: Math.sqrt((nu * V) / D), why: "You turned the time upside down. Passing takes distance divided by speed.", mistake: "formula-slipped", work: [`√(${nu} × ${num(V)} / ${under(D)}) = ${num(Math.sqrt((nu * V) / D))}`] },
      { value: Math.sqrt(nu * D), why: "You put in the length instead of the time. The faster the stream, the less time the turning has to soak outward.", mistake: "one-part-only", work: [`√(${nu} × ${num(D)}) = ${num(Math.sqrt(nu * D))}`] },
    ],
    typed: { unit: "mm", hint: "How long does the fluid stay beside the body? That is all the time that the turning has to soak outward." },
    solution: ["At the wall the fluid sticks, and from there the turning soaks outward. But it has only as long as the fluid is beside the body.", `Passing takes ${num(D)} / ${under(V)} = ${num(t)} s.`, `depth² = ${nu} × ${num(t)} = ${num(nu * t)} mm².`, `The root is ${num(d)} mm.`],
    sense: `The Reynolds number is ${num((V * D * 1e6) / nu, 2)}, and ${num(D * 1000)} mm divided by its root gives the same ${num(d, 2)} mm. A careful calculation makes it a few times thicker.`,
    proof: () => (D * 1000) / Math.sqrt(reynolds(1, V, D, nu / 1e6)),
  };
  const k = r.pick([4, 9, 16, 2.25, 6.25]), change = r.pick(["speed", "length", "both"] as const), first = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), root = Math.sqrt(k), m = r.pick([2, 3, 4].filter((x) => Math.abs(x - k) > 0.1)), f = change === "speed" ? 1 / root : change === "length" ? root : Math.sqrt(m / k);
  if (Math.abs(f - 1) < 0.1) return null;
  const say = change === "speed" ? `the ${fluid} streams past ${num(k)} times as fast` : change === "length" ? `the body is ${num(k)} times as long from front to back` : `the body is ${m} times as long from front to back and the ${fluid} streams ${num(k)} times as fast`;
  return {
    question: `At the back edge of a slim body in a stream of ${fluid} the skin of slowed ${fluid} is ${num(first)} mm thick. How thick is it if ${say}? Suppose that the skin stays quiet.`,
    right: { value: first * f, why: `The skin has ${change === "both" ? `${m} / ${under(k)} times` : change === "speed" ? `1/${num(k)} of` : `${num(k)} times`} the time to soak outward, and its thickness goes as the root of that: ${num(f)} × ${num(first)} = ${num(first * f)} mm.` },
    wrong: [
      { value: first * f * f, why: "You let the thickness go evenly with the time. It goes as the root.", mistake: "grows-evenly", work: [`${num(f * f)} × ${num(first)} = ${num(first * f * f)} mm`] },
      { value: first / f, why: "It is the other way around. More time beside the body makes the skin thicker, and a faster stream leaves less time.", mistake: "formula-slipped", work: [`${num(first)} / ${under(f)} = ${num(first / f)} mm`] },
      ...(change === "both" ? [{ value: first / root, why: "You counted only the speed. The body is longer too.", mistake: "one-part-only", work: [`${num(first)} / ${under(root)} = ${num(first / root)} mm`] }, { value: first * Math.sqrt(m), why: "You counted only the length. The stream is faster too.", mistake: "one-part-only", work: [`√${m} × ${num(first)} = ${num(first * Math.sqrt(m))} mm`] }] : [{ value: first, why: `The ${fluid} is the same, but the time that it spends beside the body is not.`, mistake: "one-part-only", work: [`The same ${fluid}, so the same ${num(first)} mm`] }]),
    ],
    typed: { unit: "mm", hint: "How does the time change that the fluid spends beside the body? The thickness goes as the root of this time." },
    solution: ["The turning soaks outward from the wall for as long as the fluid is beside the body.", `This time is length divided by speed. Here it becomes ${change === "both" ? `${m} / ${under(k)} = ${num(f * f)} times` : change === "speed" ? `1/${num(k)} of` : `${num(k)} times`} what it was.`, `The thickness goes as the root of the time, so by the factor ${num(f)}.`, `${num(f)} × ${num(first)} = ${num(first * f)} mm.`],
    sense: "In letters it is √(η D / (ρ V)). A faster stream has a thinner skin, but it never has none.",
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
      question: still ? `${what} ${num(round(shown, 4))} ${unit} ${across} stands in a stream of ${fluidIs} at ${num(V)} m/s. How large is the Reynolds number? For ${fluidIs} take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.` : `${what} ${num(round(shown, 4))} ${unit} ${across} moves through ${fluidIs} at ${num(V)} m/s. How large is the Reynolds number? For ${fluidIs} take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.`,
      right: { value: R, why: `R = ρ V D / η = ${num(rho)} × ${num(V)} × ${num(D)} / ${under(eta)} = ${num(R)}.` },
      wrong: [
        ...(unit === "m" ? [] : [{ value: (R * shown) / D, why: `${num(round(shown, 4))} ${unit} is ${num(D)} m. You put in the ${unit === "cm" ? "centimeters" : "millimeters"}.`, mistake: "units-slipped", work: [`${num(rho)} × ${num(V)} × ${num(round(shown, 4))} / ${under(eta)} = ${num((R * shown) / D)}`] }]),
        { value: 1 / R, why: "The fraction is upside down. A sticky fluid makes the number small, so η goes below the line.", mistake: "formula-slipped", work: [`${num(eta)} / (${num(rho)} × ${num(V)} × ${num(D)}) = ${num(1 / R)}`] },
        { value: (V * D) / eta, why: "You left out the density. How much mass is moving counts just as much as how sticky it is.", mistake: "one-part-only", work: [`${num(V)} × ${num(D)} / ${under(eta)} = ${num((V * D) / eta)}`] },
        { value: R / 2, why: "You took half of the size. The Reynolds number is made with the whole width or length.", mistake: "width-for-radius", work: [`${num(rho)} × ${num(V)} × ${num(D / 2)} / ${under(eta)} = ${num(R / 2)}`] },
      ],
      typed: { unit: "", hint: "R = ρ V D / η, with the size in meters. All units must cancel." },
      solution: [`The Reynolds number says how strongly the mass goes on, compared with how strongly the fluid sticks: R = ρ V D / η.`, ...(unit === "m" ? [] : [`The size in meters: ${num(round(shown, 4))} ${unit} = ${num(D)} m.`]), `R = ${num(rho)} × ${num(V)} × ${num(D)} / ${under(eta)} = ${num(R)}.`],
      sense: R < 0.1 ? "Far below 1, so here only sticking counts. Nothing coasts." : R < 1 ? "Below 1, so sticking has the upper hand, and there are no whirls." : R < 50 ? "Not far above 1. Sticking still has a strong say, and the wake is quiet." : R < 2000 ? "Well above 1, so the mass has the say, and there are whirls behind it." : "Far above 1. Outside the thin skin and the wake the friction hardly counts.",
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
        question: `For ${real} the stream has ${num(V)} m/s. Engineers test a model ${k} times smaller, in the same ${fluid}. How fast must the ${fluid} stream past the model for the flow to look the same?`,
        right: { value: out, why: `R = ρ V D / η must be the same. The size is ${k} times smaller, so the speed must be ${k} times larger: ${num(out)} m/s.` },
        wrong: [
          { value: V, why: "The same speed gives another Reynolds number, for the size has changed. Then the flow looks different.", mistake: "one-part-only", work: [`The same ${fluid}, the same ${num(V)} m/s`] },
          { value: V / k, why: "A small model seems to ask for a small speed. But speed × size must stay the same, so what the size loses the speed must gain.", mistake: "formula-slipped", work: [`${num(V)} / ${k} = ${num(V / k)} m/s`] },
          { value: V * Math.sqrt(k), why: "There is no root in it. Speed and size stand side by side in R, each of them once.", mistake: "formula-slipped", work: [`√${k} × ${num(V)} = ${num(V * Math.sqrt(k))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "Two flows of the same shape look the same if ρ V D / η is the same. What changes here, and what must make up for it?" },
        solution: ["Two flows of the same shape are the same flow if their Reynolds numbers are equal.", `The ${fluid} is the same, so ρ and η drop out. Speed × size must stay the same.`, `The size is ${k} times smaller. So the speed must be ${k} times as large: ${k} × ${num(V)} = ${num(out)} m/s.`],
        sense: `That is ${num(out * 3.6)} km/h. ${out > 25 ? "That is hard to do, and the reason why test channels use cold or compressed gas." : "That can be done in a test channel."}`,
        proof: () => { const [rho, eta] = FLUIDS[fluid], want = reynolds(rho, V, 1, eta); return solve((u) => reynolds(rho, u, 1 / k, eta) - want, 0, 10000); },
      };
    }
    const [A, B] = r.pick([["air", "water"], ["water", "air"], ["olive oil", "water"], ["water", "olive oil"], ["honey", "olive oil"], ["glycerin", "olive oil"], ["glycerin", "water"]] as const), [r1, e1] = FLUIDS[A], [r2, e2] = FLUIDS[B], n1 = e1 / r1, n2 = e2 / r2, size = r.pick([1, 1, 2, 5, 10, 0.5]), V = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 30]), out = ((V * n2) / n1) * size;
    if (out > 60 || out < 0.002 || (A === "air" && V < 1) || (A !== "air" && V > 5) || Math.abs(out / V - 1) < 0.1) return null;
    const ball = r.pick(["A ball", "A round post", "A small wing", "A toy fish"]);
    return {
      question: `${ball} stands in a stream of ${A} at ${num(V)} m/s. Now you want to see the same picture of the flow in ${B}, with a copy ${size === 1 ? "of the same size" : size > 1 ? `${size} times smaller` : "twice as large"}. How fast must the ${B} stream? Take ${num(r1)} kg/m³ and ${num(e1)} Pa·s for ${A}, and ${num(r2)} kg/m³ and ${num(e2)} Pa·s for ${B}.`,
      right: { value: out, why: `V D ρ/η must stay the same. η/ρ goes from ${num(n1 * 1e6)} to ${num(n2 * 1e6)} mm² per second, so the speed must change by the factor ${num(n2 / n1)}${size === 1 ? "" : ` × ${num(size)}`}: ${num(out)} m/s.` },
      wrong: [
        { value: V * size, why: size === 1 ? `The same speed gives another Reynolds number, for ${B} has another density and another stickiness.` : `You made up for the size only. ${capital(B)} also has another density and another stickiness.`, mistake: "one-part-only", work: [size === 1 ? `The same size, so the same ${num(V)} m/s` : `${num(size)} × ${num(V)} = ${num(V * size)} m/s`] },
        { value: ((V * e2) / e1) * size, why: "You compared only the stickiness. The densities differ as well.", mistake: "sticky-or-quick", work: [`${num(e2)} / ${under(e1)} = ${num(e2 / e1)}`, `${num(e2 / e1)}${size === 1 ? "" : ` × ${num(size)}`} × ${num(V)} = ${num(((V * e2) / e1) * size)} m/s`] },
        { value: ((V * n1) / n2) * size, why: `The two fluids changed places. In the fluid with the larger η/ρ the stream must be faster.`, mistake: "formula-slipped", work: [`${num(n1 * 1e6)} / ${under(n2 * 1e6)}${size === 1 ? "" : ` × ${num(size)}`} × ${num(V)} = ${num(((V * n1) / n2) * size)} m/s`] },
        ...(size === 1 ? [] : [{ value: (V * n2) / n1 / size, why: `The size went the wrong way. A ${size > 1 ? "smaller copy needs a faster" : "larger copy needs a slower"} stream.`, mistake: "formula-slipped", work: [`${num(n2 / n1)} / ${under(size)} × ${num(V)} = ${num((V * n2) / n1 / size)} m/s`] }]),
      ],
      typed: { unit: "m/s", hint: "Work out η/ρ for both fluids. V D divided by it must be the same." },
      solution: ["The same picture needs the same Reynolds number, V D divided by η/ρ.", `η/ρ is ${num(n1 * 1e6)} mm² per second for ${A} and ${num(n2 * 1e6)} for ${B}. That is ${num(n2 / n1)} times as much.`, size === 1 ? "The size stays the same. So the speed must change by just this factor." : `The size is ${size > 1 ? `${size} times smaller, and that asks for ${size} times the speed on top` : "twice as large, and that allows half the speed"}.`, `${num(V)} × ${num(n2 / n1)}${size === 1 ? "" : ` × ${num(size)}`} = ${num(out)} m/s.`],
      sense: `Then every line of the flow has the same shape in both pictures, though one is made of ${A} and the other of ${B}.`,
      proof: () => { const want = reynolds(r1, V, 1, e1); return solve((u) => reynolds(r2, u, 1 / size, e2) - want, 0, 1e4); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5]), act = "a whirl leaves the same side", [real, periods] = r.pick([["a tower in the wind", [10, 12, 16, 20, 25, 40, 50]], ["a bridge pier", [4, 5, 8, 10, 12, 16, 20]], ["a chimney", [2, 2.5, 4, 5, 6, 8, 10]]] as const), back = r.chance(0.4), T = r.pick(periods) / (back ? k * k : 1), each = T === 1 ? "every second" : `every ${num(T)} seconds`, fluid = real.includes("pier") ? "water" : "air", out = back ? T * k * k : T / (k * k);
    if (Math.abs(round(T, 3) - T) > 1e-9) return null;
    return {
      question: back ? `Behind a model of ${real}, ${k} times smaller, ${act} ${each}. The model stands in the same ${fluid}, and the speed has been chosen so that the Reynolds number is the same. After how many seconds does this happen each time behind the real one?` : `Behind ${real} ${act} ${each}. In the same ${fluid} stands a model ${k} times smaller, and the speed is chosen so that the Reynolds number is the same. After how many seconds does it happen each time behind the model?`,
      right: { value: out, why: `The clock of a flow ticks in units of D/V. The model has 1/${k} of the size and ${k} times the speed, so everything there happens ${k * k} times as fast. ${num(T)} ${back ? "×" : "/"} ${k * k} = ${num(out)} s.` },
      wrong: [
        { value: back ? T * k : T / k, why: `You counted only the size. The stream past the model is also ${k} times as fast.`, mistake: "one-part-only", work: [`${num(T)} ${back ? "×" : "/"} ${k} = ${num(back ? T * k : T / k)} s`] },
        { value: T, why: "The picture is the same, but not the time that it takes. A small thing in a fast stream lives faster.", mistake: "one-part-only", work: [`The same Reynolds number, so the same ${num(T)} s`] },
        { value: back ? T / (k * k) : T * k * k, why: "It is the other way around. Behind the small model everything happens sooner.", mistake: "formula-slipped", work: [`${num(T)} ${back ? "/" : "×"} ${k * k} = ${num(back ? T / (k * k) : T * k * k)} s`] },
      ],
      typed: { unit: "s", hint: "With the same Reynolds number all times are the same if you count them in D/V, the time that the stream needs to pass." },
      solution: [`The same ${fluid} and the same Reynolds number: speed × size is the same. So the stream past the model is ${k} times as fast.`, "With the same Reynolds number the two flows are the same flow, if lengths are counted in D and times in D/V.", `D/V is ${k} × ${k} = ${k * k} times smaller for the model.`, `So behind the ${back ? `real one it takes ${k * k} times as long: ${num(T)} × ${k * k}` : `model it takes ${k * k} times less: ${num(T)} / ${k * k}`} = ${num(out)} s.`],
      sense: "A film of the model, played slowly enough, cannot be told from a film of the real thing.",
      proof: () => { const [rho, eta] = FLUIDS[fluid], D = 1, V = 1, u = solve((x) => reynolds(rho, x, D / k, eta) - reynolds(rho, V, D, eta), 0, 1000), passReal = D / V, passModel = D / k / u; return back ? (T / passModel) * passReal : (T / passReal) * passModel; },
    };
  }
  if (kind === 1) {
    const fluid = r.pick(["water", "air"] as const), other = r.chance(0.55), k = r.pick(other && fluid === "water" ? [2, 3] : [2, 3, 4, 5]), F = r.pick([20, 50, 80, 120, 200, 300, 450, 600]), real = r.pick(fluid === "water" ? ["a diving bell on its way down", "a bridge pier", "a slow boat's rudder"] : ["a lamp post", "the mirror of a car", "a round tank"]);
    const m: Fluid = other ? (fluid === "water" ? "air" : "water") : fluid, [r1, e1] = FLUIDS[m], [r2, e2] = FLUIDS[fluid], f = (e2 * e2) / r2 / ((e1 * e1) / r1), out = F * f;
    return {
      question: `The drag on ${real} in ${fluid} is to be found with a model of it, ${k} times smaller, in ${other ? m : `the same ${fluid}`}. The Reynolds number is the same. On the model one measures ${F} N. How large is the drag on the real thing?${other ? " Take 1,000 kg/m³ and 0.001 Pa·s for water, 1.2 kg/m³ and 0.000018 Pa·s for air." : ""}`,
      right: { value: out, why: `The same R means the same C, so the drag goes as ρ V² D². And V D is ${other ? `R η/ρ, so ρ V² D² goes as η²/ρ. From ${m} to ${fluid} that is ${num(f)} times` : "the same, so V² D² is the same too"}: ${num(out)} N.` },
      wrong: [
        { value: F * k * k, why: `You counted only the area, ${k} × ${k} times as large. But the stream past the model is faster, and its square makes up for that.`, mistake: "one-part-only", work: [`${k}² × ${F} = ${num(F * k * k)} N`] },
        { value: other ? F : F * k ** 3, why: other ? "That would be right in the same fluid. Here the fluid is another one." : "You let the drag go with the volume. It goes with the area and with the square of the speed.", mistake: other ? "one-part-only" : "grows-evenly", work: [other ? `The same Reynolds number, so the same ${F} N` : `${k}³ × ${F} = ${num(F * k ** 3)} N`] },
        ...(other ? [{ value: (F * r2) / r1, why: "You compared only the densities. The speeds are different too, and they come in with their square.", mistake: "one-part-only", work: [`${num(r2)} / ${under(r1)} × ${F} = ${num((F * r2) / r1)} N`] }] : [{ value: F / (k * k), why: "Something large in the stream does not feel less than its small model. Follow both, the area and the speed.", mistake: "formula-slipped", work: [`${F} / ${k}² = ${num(F / (k * k))} N`] }]),
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. With the same Reynolds number C is the same. What happens to V × D?" },
      solution: ["The same Reynolds number means the same picture, and so the same drag number C.", `The drag is ½ C ρ V² times an area. The area goes as D², so F goes as ρ (V D)².`, other ? `V D is R η/ρ, and R is the same. So F goes as ρ (η/ρ)², which is η²/ρ.` : `In the same fluid the same R means the same V D. The model has 1/${k} of the size and ${k} times the speed.`, other ? `For ${fluid} that is ${num(e2)}² / ${under(r2)} = ${num((e2 * e2) / r2)}, for ${m} ${num(e1)}² / ${under(r1)} = ${num((e1 * e1) / r1)}. The ratio is ${num(f)}.` : `So (V D)² is the same, and so is the force.`, `The drag on the real thing is ${other ? `${num(f)} × ${F} = ${num(out)} N` : `${num(out)} N, just as on the model`}.`],
      sense: other ? `With such a trick one can measure in ${m} what will happen in ${fluid}.` : "It is a surprise the first time. The small model must be built as strongly as the real thing.",
      proof: () => { const D = 1, V = 1, u = solve((x) => reynolds(r1, x, D / k, e1) - reynolds(r2, V, D, e2), 1e-9, 1e6); const push = (rho: number, speed: number, size: number) => area(() => 0.5 * rho * speed * speed * size, 0, size, 50); return (F * push(r2, V, D)) / push(r1, u, D / k); },
    };
  }
  const [from, to, what] = r.pick([[5, 50, "the two whirls behind a round post can no longer hold on and begin to leave"], [50, 5, "two whirls appear behind a round post"], [50, 300, "the neat street of whirls behind a round post becomes ragged"]] as const), [fluid, D] = r.pick([["water", r.pick([0.5, 1, 2, 5])], ["air", r.pick([1, 2, 5, 10])], ["olive oil", r.pick([5, 10, 20])]] as const), [rho, eta] = FLUIDS[fluid], V = (to * eta) / (rho * (D / 1000));
  if (V > 5) return null;
  return {
    question: `At a Reynolds number of about ${to} ${what}. At which speed, in millimeters per second, does this happen if the post is ${num(D)} mm thick and stands in ${fluid}? Take ${num(rho)} kg/m³ and η = ${num(eta)} Pa·s.`,
    right: { value: V * 1000, why: `V = R η / (ρ D) = ${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)} m/s, or ${num(V * 1000)} mm/s.` },
    wrong: [
      { value: V, why: "The thickness went in as millimeters, or the result was read as millimeters. In the formula everything is in meters.", mistake: "units-slipped", work: [`${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)}`] },
      { value: V * 2000, why: "You put in the radius. The Reynolds number of a post is made with its whole thickness.", mistake: "width-for-radius", work: [`${to} × ${num(eta)} / (${num(rho)} × ${num(D / 2000)}) = ${num(V * 2)} m/s = ${num(V * 2000)} mm/s`] },
      { value: (V * 1000 * from) / to, why: `That is the speed for R = ${from}, where ${from < to ? "an earlier" : "a later"} change happens.`, mistake: "stopped-early", work: [`${from} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num((V * from) / to)} m/s = ${num((V * 1000 * from) / to)} mm/s`] },
    ],
    typed: { unit: "mm/s", hint: "Set ρ V D / η equal to the given number and solve for V. Use meters, and turn the result into millimeters at the end." },
    solution: [`R = ρ V D / η must be ${to}.`, `So V = ${to} × η / (ρ D). The thickness is ${num(D / 1000)} m.`, `V = ${to} × ${num(eta)} / (${num(rho)} × ${num(D / 1000)}) = ${num(V)} m/s, or ${num(V * 1000)} mm/s.`],
    sense: fluid === "water" || fluid === "air" ? "That is slow. In water and air the quiet flows are only found around very thin or very slow things." : "In a sticky oil the quiet pictures last up to higher speeds.",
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
        question: `A ${thing} ${mm} mm wide is drawn slowly through ${liquid}, η = ${eta} Pa·s, at ${v} mm/s. How hard does the ${liquid} hold it back? Give it in millinewtons (thousandths of a newton).`,
        right: { value: F, why: `F = 6 π η a v = 18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N, or ${num(F)} mN.` },
        wrong: [
          { value: 2 * F, why: `${mm} mm is the width. The formula wants the radius, ${num(mm / 2)} mm.`, mistake: "width-for-radius", work: [`18.85 × ${eta} × ${num(mm / 1000)} × ${num(v / 1000)} = ${num((2 * F) / 1000)} N = ${num(2 * F)} mN`] },
          { value: F / (6 * PI), why: "The 6 π is missing. The pressure in front, the low pressure behind and the friction all around make the drag that large.", mistake: "formula-slipped", work: [`${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000 / (6 * PI))} N = ${num(F / (6 * PI))} mN`] },
          { value: F / 1000, why: "That is in newtons. The question asks for thousandths of a newton.", mistake: "stopped-early", work: [`18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N`] },
        ],
        typed: { unit: "mN", hint: "Stokes: F = 6 π η a v, with the radius and with meters." },
        solution: [`It is slow and the ${liquid} is sticky, so only sticking counts, and Stokes's rule holds: F = 6 π η a v.`, `The radius is ${num(mm / 2)} mm = ${num(a)} m, and the speed ${num(v / 1000)} m/s.`, `F = 18.85 × ${eta} × ${num(a)} × ${num(v / 1000)} = ${num(F / 1000)} N, or ${num(F)} mN.`],
        sense: `That is the weight of ${num(F / 10, 2)} grams. The Reynolds number is only about ${num((1350 * v * mm) / 1e6 / eta, 1)}, so the rule may be used.`,
        proof: () => syrupDrag(eta, a, v / 1000) * 1000,
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5]), m = r.pick([1, 2, 3, 4]), F0 = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 4, 5]), [ball, liquid] = r.pick([["a small ball", "honey"], ["a glass bead", "syrup"], ["a grain", "thick oil"], ["a bacterium", "water"]] as const), unit = ball.includes("bact") ? "pN" : "mN", out = F0 * k * m;
      return {
        question: `The Reynolds number is far below 1. ${capital(ball)} feels a drag of ${num(F0)} ${unit} in ${liquid}. Now ${m === 1 ? "it moves" : `one ${m === 2 ? "twice" : `${m} times`} as wide moves`} ${k === 2 ? "twice" : `${k} times`} as fast. How large is the drag then?${unit === "pN" ? " (1 pN is 10⁻¹² N.)" : ""}`,
        right: { value: out, why: `When only sticking counts, F = 6 π η a v. ${m === 1 ? "" : `${m} times the radius and `}${k} times the speed make ${num(k * m)} times the drag: ${num(out)} ${unit}.` },
        wrong: [
          { value: F0 * k * k * m * m, why: "You used the square of the speed, as for a car or a flagpole. There the stream breaks up into whirls. Here it only sticks.", mistake: "wrong-drag-rule", work: [`${m === 1 ? "" : `${m}² × `}${k}² × ${num(F0)} = ${num(F0 * k * k * m * m)} ${unit}`] },
          m === 1 ? { value: F0, why: "A faster ball makes the layers slide faster over each other, and they hold it back more.", mistake: "one-part-only", work: [`The same ball, so still ${num(F0)} ${unit}`] } : { value: F0 * k * m * m, why: "The skin does grow with the square of the width. But farther from the wall of a larger ball the speed changes more gently. So the drag grows only with the width itself.", mistake: "one-part-only", work: [`${m}² × ${k} × ${num(F0)} = ${num(F0 * k * m * m)} ${unit}`] },
          ...(m === 1 ? [{ value: F0 / k, why: "Faster means more drag, not less.", mistake: "formula-slipped", work: [`${num(F0)} / ${k} = ${num(F0 / k)} ${unit}`] }] : [{ value: F0 * k, why: "You counted only the speed. The ball is wider too.", mistake: "one-part-only", work: [`${k} × ${num(F0)} = ${num(F0 * k)} ${unit}`] }]),
        ],
        typed: { unit, hint: "Which rule for drag holds far below R = 1? How do radius and speed come in?" },
        solution: ["The Reynolds number is far below 1, so the mass does not count, and Stokes's rule holds: F = 6 π η a v.", `The liquid is the same. ${m === 1 ? `The speed is ${k} times as large.` : `The radius is ${m} times and the speed ${k} times as large.`}`, `So the drag is ${m === 1 ? k : `${m} × ${k} = ${m * k}`} times as large: ${num(out)} ${unit}.`],
        sense: "In this world everything goes in step with the speed. The square belongs to larger and faster things.",
        proof: () => (F0 * syrupDrag(1, m, k)) / syrupDrag(1, 1, 1),
      };
    }
    const um = r.pick([2, 3, 4, 5, 6, 8]), k = r.pick([2, 3, 4, 5]), quick = r.pick([0.1, 0.2]), quickFirst = r.chance(0.6), [who, tail] = r.pick([["A tiny swimmer", "one stiff tail on a hinge"], ["A tiny robot in water", "one stiff paddle on a hinge"], ["A tiny creature in pond water", "one stiff hair on a hinge"]] as const);
    const gain1 = quickFirst ? um - um / k : um - um * k, place = (x: number) => `${x < 0 ? "Behind" : "Ahead of"} its start, by ${num(Math.abs(x))} micrometer${Math.abs(x) === 1 ? "" : "s"}`;
    return {
      question: `${who}, a tenth of a millimeter long, has ${tail}. A ${quickFirst ? "quick" : "slow"} stroke to the left takes ${num(quickFirst ? quick : quick * k)} s and moves it ${um} micrometers ahead. The stroke back to the right goes over the same path but takes ${quickFirst ? "" : "only "}${num(quickFirst ? quick * k : quick)} s. Where is it after both strokes?`,
      right: { text: "Back at its start, 0 micrometers away", value: 0, why: "When only sticking counts, the way is all that matters and not the time. The way back is the way there in reverse." },
      wrong: [
        { text: place(gain1), value: gain1, why: `You let the quick stroke count ${k} times as much. It does push ${k} times as hard, but only for 1/${k} of the time.`, mistake: "coasts-on", work: [`The stroke back brings ${quickFirst ? `${um} / ${k}` : `${k} × ${um}`} = ${num(quickFirst ? um / k : um * k)}`, `${um} − ${num(quickFirst ? um / k : um * k)} = ${num(gain1)}`] },
        { text: place(quickFirst ? um : -um), value: quickFirst ? um : -um, why: "You counted only the quick stroke. The water holds the tail during the slow one, too, and that moves the body just as far.", mistake: "one-part-only", work: ["Only the quick stroke counts"] },
        { text: place(2 * um), value: 2 * um, why: "The two strokes do not add up. The tail goes back over the same way, so the body goes back as well.", mistake: "formula-slipped", work: [`${um} + ${um} = ${2 * um}`] },
      ].slice(0, r.pick([2, 3])),
      solution: ["For something so small the Reynolds number is far below 1. Nothing coasts, and the water stops as soon as the tail does.", `The quick stroke pushes ${k} times as hard, but only for 1/${k} of the time. So both strokes move the body equally far, ${um} micrometers, in opposite directions.`, "The flow of the way back is the flow of the way there in reverse. It is where it began."],
      sense: "So bacteria turn a corkscrew. Turning on is not the same as turning back.",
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
        question: `${bit} sinks through ${medium} at a steady ${num(v)} ${unit}. How fast does one ${wider ? `${k === 2 ? "twice" : `${k} times`} as wide` : `${k} times narrower`} sink, of the same stuff? Only sticking counts here.`,
        right: { value: out, why: `It weighs ${k ** 3} times ${wider ? "as much" : "less"}, and at the same speed it feels ${k} times ${wider ? "the" : "less"} drag. So it sinks ${k ** 3} / ${k} = ${k * k} times ${wider ? "as fast" : "more slowly"}: ${num(out)} ${unit}.` },
        wrong: [
          { value: wider ? v * k ** 3 : v / k ** 3, why: `You counted only the weight. The drag also changes with the width.`, mistake: "one-part-only", work: [`${k}³ = ${k ** 3}`, `${num(v)} ${wider ? "×" : "/"} ${k ** 3} = ${num(wider ? v * k ** 3 : v / k ** 3)} ${unit}`] },
          { value: wider ? v * k : v / k, why: "You let the speed go evenly with the width. The weight goes with its third power and the drag with its first, so the speed goes with the square.", mistake: "grows-evenly", work: [`${num(v)} ${wider ? "×" : "/"} ${k} = ${num(wider ? v * k : v / k)} ${unit}`] },
          { value: v, why: "Without air all things fall alike. But here the fluid holds them back, and it holds back the small ones more, for their weight.", mistake: "one-part-only", work: [`All things fall alike: ${num(v)} ${unit}`] },
          { value: v / (out / v), why: `It is the other way around. The ${wider ? "wider one sinks faster" : "narrower one sinks more slowly"}.`, mistake: "formula-slipped", work: [`${num(v)} ${wider ? "/" : "×"} ${k * k} = ${num((v * v) / out)} ${unit}`] },
        ],
        typed: { unit, hint: "Two things change with the width: the weight goes with its third power. And the drag at the same speed?" },
        solution: ["It sinks steadily when the drag equals the weight.", `The weight goes with the volume, so with the third power of the width: ${k ** 3} times ${wider ? "as much" : "less"}.`, `The drag 6 π η a v goes with the width itself: ${k} times ${wider ? "as much" : "less"} at the same speed.`, `So the speed must make up for ${k ** 3} / ${k} = ${k * k}: ${num(v)} ${wider ? "×" : "/"} ${k * k} = ${num(out)} ${unit}.`],
        sense: wider ? "That is why drizzle comes down and fog hangs in the air." : "The finest dust hardly sinks at all.",
        proof: () => { const w = wider ? k : 1 / k, eta = 1 / syrupDrag(1, 1, v); return solve((u) => syrupDrag(eta, w, u) - w ** 3, 0, 1e5); },
      };
    }
    if (kind === 1) {
      const [bit, stuff, medium, eta, a, low, unit, scale] = r.pick([["A droplet of water", 1000, "air", 0.000018, r.pick([4, 5, 6, 8, 10, 12, 15, 20]), 0, "mm/s", 1000], ["A grain of silt", 2600, "water", 0.001, r.pick([5, 8, 10, 15, 20]), 1000, "mm/s", 1000], ["A steel ball", 7800, "honey", 10, r.pick([1000, 1500, 2000, 3000]), 1400, "mm/s", 1000], ["A speck of clay", 2500, "water", 0.001, r.pick([1, 2, 3, 4]), 1000, "µm/s", 1e6]] as const), R = a / 1e6, heavy = stuff - low, v = (2 * heavy * 10 * R * R) / (9 * eta), W = (4 / 3) * PI * R ** 3 * heavy * 10, big2 = Math.sqrt((2 * W) / ((low || 1.2) * PI * R * R)), big = a >= 1000, size = big ? `${num(a / 1000)} mm` : `${a} micrometers`;
      return {
        question: `${bit} with a radius of ${size} sinks through ${medium}, η = ${num(eta)} Pa·s. It has ${num(stuff)} kg/m³${low ? `, and the ${medium} ${num(low)}` : ""}. How fast does it sink in the end, in ${unit === "mm/s" ? "millimeters" : "micrometers"} per second? Take g = 10.${big ? "" : " (A micrometer is 10⁻⁶ m.)"}`,
        right: { value: v * scale, why: `The weight ${low ? `less the lift of the ${medium} ` : ""}is ${num(W)} N. The drag is 6 π η a v = ${num(6 * PI * eta * R)} × v. They are equal at ${num(v)} m/s, or ${num(v * scale)} ${unit}.` },
        wrong: [
          ...(low ? [{ value: ((v * stuff) / heavy) * scale, why: `You left out that the ${medium} carries a part of the weight. It pushes up with the weight of the ${medium} that had to make room.`, mistake: "one-part-only", work: [`With ${num(stuff)} instead of ${num(heavy)} kg/m³: ${num(((v * stuff) / heavy) * scale)} ${unit}`] }] : []),
          { value: 4 * v * scale, why: `${capital(size)} is the radius already. You doubled it, and the speed goes with its square.`, mistake: "width-for-radius", work: [`2² = 4 times as fast: ${num(4 * v * scale)} ${unit}`] },
          { value: big2 * scale, why: "You used the drag with the square of the speed. For something so small and slow only sticking counts.", mistake: "wrong-drag-rule", work: [`${num(W)} = ½ ρ v² × π a², with C = 1`, `v = ${num(big2)} m/s = ${num(big2 * scale)} ${unit}`] },
        ],
        typed: { unit, hint: `It sinks steadily when the drag 6 π η a v equals the weight.${low ? ` Do not forget that the ${medium} carries a part of it.` : ""}` },
        solution: [`Volume: 4/3 π a³ = ${num((4 / 3) * PI * R ** 3)} m³.`, low ? `Every cubic meter of it is ${num(heavy)} kg heavier than the ${medium}. So it is pulled down with ${num((4 / 3) * PI * R ** 3)} × ${num(heavy)} × 10 = ${num(W)} N.` : `Weight: ${num((4 / 3) * PI * R ** 3)} × ${num(stuff)} × 10 = ${num(W)} N. (The air carries next to nothing.)`, `Drag: 6 π × ${num(eta)} × ${num(R)} × v = ${num(6 * PI * eta * R)} × v.`, `In steady sinking the two are equal: v = ${num(W)} / ${under(6 * PI * eta * R)} = ${num(v)} m/s, or ${num(v * scale)} ${unit}.`],
        sense: `The Reynolds number is about ${num(((low || 1.2) * v * 2 * R) / eta, 1)}, below 1. So it was right to leave out the mass.`,
        proof: () => scale * solve((u) => syrupDrag(eta, R, u) - area((z) => PI * (R * R - z * z) * heavy * 10, -R, R, 400), 0, 10),
      };
    }
    const n1 = r.pick([3, 4, 5, 6, 8, 10]), n2 = r.int(1, n1 - 1), s1 = r.pick([10, 20, 30]), s2 = r.pick([5, 60, 90]), liquid = r.pick(["syrup", "glycerin", "thick clear oil"]), who = r.pick(PEOPLE);
    if (n1 === 2 * n2 || n1 - n2 === 1) return null;
    return {
      question: `Between two glass cylinders there is ${liquid} with a drop of color in it. ${who} turns the inner cylinder ${n1} times to the left, ${s1} seconds for each turn, and the drop is smeared out. Then ${who} turns it back ${n2} ${n2 === 1 ? "time" : "times"}, ${s2} seconds for each turn. How many more turns back does it take until the drop is there again?`,
      right: { value: n1 - n2, why: `Only the way counts, not the time. ${n1} turns there need ${n1} turns back, and ${n2} ${n2 === 1 ? "is" : "are"} done.` },
      wrong: [
        { value: n1, why: `The ${n2} ${n2 === 1 ? "turn" : "turns"} back ${n2 === 1 ? "has" : "have"} already undone as many of the first ones.`, mistake: "one-part-only", work: [`${n1} there, ${n1} back`] },
        { value: (n1 * s1) / s2, why: "You counted the seconds. But how fast it is turned does not matter here. Each bit of the liquid just follows the cylinder.", mistake: "coasts-on", work: [`${n1} × ${s1} / ${s2} = ${num((n1 * s1) / s2)}`] },
        { value: n1 + n2, why: "Turning back takes away from the smear, it does not add to it.", mistake: "formula-slipped", work: [`${n1} + ${n2} = ${n1 + n2}`] },
      ],
      typed: { unit: "turns", hint: "Does it matter here how quickly somebody turns? What undoes what?" },
      solution: [`${capital(liquid)} is sticky and the turning is slow. So R is far below 1, and only sticking counts.`, "Then every bit of the liquid moves only as long as the wall moves. Turn the wall back, and each bit goes back the way it came.", `So ${n1} turns to the left are undone by ${n1} turns to the right, no matter how fast.`, `${n2 === 1 ? "One is" : `${n2} are`} done, so ${n1} − ${n2} = ${n1 - n2} are left.`],
      sense: "With milk in tea it never works. There the liquid coasts on and whirls.",
      proof: () => { const where = (r0: number, turns: readonly number[]) => turns.reduce((at, t) => at + t * r0, 0); return solve((x) => -where(0.37, [n1, -n2, -x]), 0, 40); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const n = r.pick([8, 27, 64, 1000]), root = Math.round(Math.cbrt(n)), v = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2]), [drops, medium] = r.pick([["droplets of fog", "air"], ["drops of water", "olive oil"], ["droplets of mist", "air"]] as const);
    if (v * root * root > (medium === "air" ? 40 : 5)) return null;
    return {
      question: `Tiny ${drops}, all alike, sink through ${medium} at ${num(v)} mm/s. Then ${num(n)} of them run together into one. How fast does the large drop sink? Only sticking counts, before and after.`,
      right: { value: v * root * root, why: `${num(n)} times the volume is ${root} times the width. The speed goes with the square of the width: ${root * root} × ${num(v)} = ${num(v * root * root)} mm/s.` },
      wrong: [
        { value: v * n, why: `It is ${num(n)} times as heavy, that is true. But it is also wider, so the drag is larger too.`, mistake: "one-part-only", work: [`${num(n)} × ${num(v)} = ${num(v * n)} mm/s`] },
        { value: v * root, why: `${root} is how much wider it gets. The speed goes with the square of that.`, mistake: "grows-evenly", work: [`${root} × ${num(v)} = ${num(v * root)} mm/s`] },
        { value: v, why: "They are of the same stuff, but the large one has less skin and less width for its weight.", mistake: "one-part-only", work: [`The same water, so still ${num(v)} mm/s`] },
      ],
      typed: { unit: "mm/s", hint: "How many times as wide is the large drop? Then weigh its weight against its drag." },
      solution: [`The large drop has ${num(n)} times the volume. ${root} × ${root} × ${root} = ${num(n)}, so it is ${root} times as wide.`, `Its weight is ${num(n)} times as large.`, `The drag at the same speed goes with the width, so it is ${root} times as large.`, `The speed must make up for the rest: ${num(n)} / ${root} = ${root * root} times. ${root * root} × ${num(v)} = ${num(v * root * root)} mm/s.`],
      sense: "So rain begins when droplets run together. As long as they stay small, the cloud stays up.",
      proof: () => { const eta = 1 / syrupDrag(1, 1, v), wide = solve((w) => w ** 3 - n, 0, 100); return solve((u) => syrupDrag(eta, wide, u) - n, 0, 1e6); },
    };
  }
  if (kind === 1) {
    const [ball, rhoB, mm] = r.pick([["steel ball", 7800, r.pick([2, 3, 4, 5, 6])], ["glass bead", 2500, r.pick([3, 4, 5, 6, 8])], ["lead ball", 11300, r.pick([2, 3, 4])]] as const), rhoL = r.pick([1200, 1250, 1300, 1400]), cm = r.pick([5, 10, 20]), t = r.pick([5, 8, 10, 20, 25, 40, 50]), v = cm / 100 / t, a = mm / 2000, eta = (2 * (rhoB - rhoL) * 10 * a * a) / (9 * v);
    if ((rhoL * v * mm) / 1000 / eta > 0.5 || eta > 60) return null;
    return {
      question: `To measure how sticky a syrup is, a ${ball} ${mm} mm wide is dropped into it. After a short while it sinks steadily, ${cm} cm in ${t} seconds. The ${ball} has ${num(rhoB)} kg/m³ and the syrup ${num(rhoL)}. How large is η? Take g = 10.`,
      right: { value: eta, why: `Weight less lift equals 6 π η a v. That gives η = 2 × ${num(rhoB - rhoL)} × 10 × ${num(a)}² / (9 × ${num(v)}) = ${num(eta)} Pa·s.` },
      wrong: [
        { value: (eta * rhoB) / (rhoB - rhoL), why: "You left out that the syrup carries a part of the ball. Only the difference of the densities pulls it down.", mistake: "one-part-only", work: [`2 × ${num(rhoB)} × 10 × ${num(a)}² / (9 × ${num(v)}) = ${num((eta * rhoB) / (rhoB - rhoL))}`] },
        { value: 4 * eta, why: `${mm} mm is the width. The radius is ${num(mm / 2)} mm, and it comes in squared.`, mistake: "width-for-radius", work: [`2 × ${num(rhoB - rhoL)} × 10 × ${num(mm / 1000)}² / (9 × ${num(v)}) = ${num(4 * eta)}`] },
        { value: 1 / eta, why: "The fraction is upside down. The faster it sinks, the less sticky the syrup is.", mistake: "formula-slipped", work: [`9 × ${num(v)} / (2 × ${num(rhoB - rhoL)} × 10 × ${num(a)}²) = ${num(1 / eta)}`] },
      ],
      typed: { unit: "Pa·s", hint: "In steady sinking the drag 6 π η a v equals the weight less the lift. Solve for η. The 4/3 π a³ of the ball leaves an a² behind." },
      solution: [`It sinks steadily at ${num(cm / 100)} / ${t} = ${num(v)} m/s.`, `Pulled down: 4/3 π a³ × (${num(rhoB)} − ${num(rhoL)}) × 10. Held back: 6 π η a v. The two are equal.`, "Divide both by 6 π a v: η = 2 × (difference of the densities) × g × a² / (9 v).", `With a = ${num(a)} m: η = 2 × ${num(rhoB - rhoL)} × 10 × ${num(a * a)} / (9 × ${num(v)}) = ${num(eta)} Pa·s.`],
      sense: `Glycerin has 1.5 and honey about 10. The Reynolds number is ${num((rhoL * v * mm) / 1000 / eta, 1)}, so Stokes's rule holds.`,
      proof: () => solve((e) => syrupDrag(e, a, v) - area((z) => PI * (a * a - z * z) * (rhoB - rhoL) * 10, -a, a, 400), 0, 1000),
    };
  }
  const per = r.pick([0.2, 0.3, 0.4, 0.5]), rate = r.pick([50, 80, 100, 120, 200]), k = r.pick([2, 3, 4, 5]), slow = r.chance(0.5), s = r.pick([2, 3, 5, 10]), now = per * rate * s, rate2 = slow ? rate / k : rate * k;
  if (!Number.isInteger(rate2) || rate2 > 400) return null;
  return {
    question: `A bacterium drives itself with a corkscrew tail. At ${rate} turns a second it gets ${num(now)} micrometers ahead in ${s} seconds. Later it turns the tail at ${num(rate2)} turns a second and makes ${num(rate * s)} turns in all. How far does it get with them?`,
    right: { value: now, why: `When only sticking counts, each turn brings it on by the same way, fast or slow. ${num(rate * s)} turns were just what it made before.` },
    wrong: [
      { value: now * (rate2 / rate), why: `It does swim ${slow ? "more slowly" : "faster"}. But it ${slow ? "also takes longer" : "is also done sooner"} with its ${num(rate * s)} turns.`, mistake: "one-part-only", work: [`${num(now)} ${slow ? "/" : "×"} ${k} = ${num(now * (rate2 / rate))}`] },
      { value: now * (rate2 / rate) ** 2, why: "You used a push that goes with the square of the speed. Here there are no whirls, and everything goes in step with the speed.", mistake: "wrong-drag-rule", work: [`${num(now)} ${slow ? "/" : "×"} ${k}² = ${num(now * (rate2 / rate) ** 2)}`] },
      { value: now * (rate / rate2), why: slow ? "You let the long time count, but not that it is slower during this time." : "You let the short time count, but not that it is faster during this time.", mistake: "one-part-only", work: [`${num(now)} ${slow ? "×" : "/"} ${k} = ${num((now * rate) / rate2)}`] },
    ],
    typed: { unit: "micrometers", hint: "How far does one turn bring it? Does that depend on how fast it turns?" },
    solution: [`At first it made ${rate} × ${s} = ${num(rate * s)} turns and got ${num(now)} micrometers ahead. That is ${num(per)} for each turn.`, "Far below R = 1 all forces go in step with the speed. So the balance of push and drag is the same at any speed, and the flow has the same shape.", "Nothing coasts either. So one turn brings it on by the same way, quick or slow.", `${num(rate * s)} turns bring it ${num(rate * s)} × ${num(per)} = ${num(now)} micrometers ahead again.`],
    sense: "A screw in wood does the same. Its way depends on the number of turns and not on how fast you turn it.",
    proof: () => { let x = 0; const dt = 1 / rate2 / 100, speed = per * rate2, total = (rate * s) / rate2; for (let time = 0; time < total - dt / 2; time += dt) x += speed * dt; return x; },
  };
}

function onAPost(r: Random, level: Level): Made | null {
  const POSTS = [["A flagpole", [0.06, 0.08, 0.1, 0.12], [4, 5, 6, 8]], ["A lamp post", [0.1, 0.12, 0.15, 0.2], [4, 6, 8]], ["A mast", [0.1, 0.15, 0.2], [6, 8, 10, 12]], ["A young tree trunk without leaves", [0.05, 0.08, 0.1], [2, 3, 4]]] as const;
  if (level === 1) {
    if (r.chance(0.5)) {
      const [wire, mm] = r.pick([["A telephone wire", [3, 4, 5]], ["A steel cable", [5, 8, 10, 16, 20]], ["A thin branch", [4, 5, 8, 10]], ["A guitar string", [0.5, 1]], ["A ship's rope", [10, 20, 25]]] as const), D = r.pick(mm), V = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), f = (0.2 * V) / (D / 1000);
      return {
        question: `${wire} ${num(D)} mm thick is in a wind of ${V} m/s. Whirls come off at f = 0.2 V/D. How many times a second is it tugged there and back?`,
        right: { value: f, why: `0.2 × ${V} / ${under(D / 1000)} = ${num(f)} times a second.` },
        wrong: [
          { value: f / 1000, why: `${num(D)} mm is ${num(D / 1000)} m. You put in the millimeters.`, mistake: "units-slipped", work: [`0.2 × ${V} / ${under(D)} = ${num(f / 1000)}`] },
          { value: 5 * f, why: "The 0.2 is missing. The stream moves on by five widths between two whirls from the same side.", mistake: "formula-slipped", work: [`${V} / ${under(D / 1000)} = ${num(5 * f)}`] },
          { value: 2 * f, why: "You counted the whirls of both sides. One tug there and one back make one time.", mistake: "one-part-only", work: [`2 × 0.2 × ${V} / ${under(D / 1000)} = ${num(2 * f)}`] },
          { value: (0.2 * D) / 1000 / V, why: "The fraction is upside down. More wind makes a higher note.", mistake: "formula-slipped", work: [`0.2 × ${num(D / 1000)} / ${V} = ${num((0.2 * D) / 1000 / V)}`] },
        ],
        typed: { unit: "Hz", hint: "Turn the thickness into meters. Between two whirls from the same side the wind moves on by five widths." },
        solution: [`Between two whirls that leave on the same side the wind moves on by five widths: 5 × ${num(D / 1000)} = ${num((5 * D) / 1000)} m.`, `At ${V} m/s that takes ${num((5 * D) / 1000 / V)} s.`, `So it happens 1 / ${under((5 * D) / 1000 / V)} = ${num(f)} times a second.`],
        sense: f < 20 ? "That is too slow to hear. One can see such a thing sway." : f < 3000 ? "That is a note that you can hear." : "That is a very high whistle.",
        proof: () => { let t = 0, x = 0; const dt = D / 1000 / V / 5000; while (x < (5 * D) / 1000) { x += V * dt; t += dt; } return 1 / t; },
      };
    }
    const [post, widths, heights] = r.pick(POSTS), D = r.pick(widths), L = r.pick(heights), V = r.pick([5, 8, 10, 12, 15, 20, 25]), C = r.pick([1, 1.1, 1.2]), F = 0.5 * C * 1.2 * V * V * D * L;
    if ((1.2 * V * D) / 0.000018 > 220000) return null;
    return {
      question: `${post} is ${num(D * 100)} cm thick and ${L} m high. The wind blows at ${V} m/s. Take the drag number C = ${num(C)} and air of 1.2 kg/m³. How hard does the wind push on it?`,
      right: { value: F, why: `F = ½ C ρ V² D L = ½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N.` },
      wrong: [
        { value: 2 * F, why: "The ½ got lost. A stream that is stopped makes the pressure ½ ρ V².", mistake: "formula-slipped", work: [`${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(2 * F)} N`] },
        { value: F / V, why: "The speed has to be squared. At this size the drag goes with the square of the speed.", mistake: "wrong-drag-rule", work: [`½ × ${num(C)} × 1.2 × ${V} × ${num(D)} × ${L} = ${num(F / V)}`] },
        { value: PI * F, why: "You used the whole skin, once around. What counts is the area that faces the wind, thickness times height.", mistake: "drag-is-rubbing", work: [`π × ${num(D)} × ${L} = ${num(PI * D * L)} m²`, `${num(0.5 * C * 1.2 * V * V)} × ${num(PI * D * L)} = ${num(PI * F)} N`] },
        { value: F * 100, why: `${num(D * 100)} cm is ${num(D)} m.`, mistake: "units-slipped", work: [`½ × ${num(C)} × 1.2 × ${V * V} × ${num(D * 100)} × ${L} = ${num(F * 100)}`] },
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. The area is the one that faces the wind." },
      solution: [`A stream that is stopped makes the pressure ½ ρ V² = ½ × 1.2 × ${V}² = ${num(0.6 * V * V)} Pa.`, `The area that faces the wind is ${num(D)} × ${L} = ${num(D * L)} m².`, `Pressure × area is ${num(0.6 * V * V * D * L)} N. ${C === 1 ? `With C = 1 the post feels just that: ${num(F)} N.` : `The post really feels C = ${num(C)} times that: ${num(F)} N.`}`],
      sense: `That is like the weight of ${num(F / 10, 2)} kg. Air without any friction would not push at all.`,
      proof: () => area((z) => C * 0.5 * 1.2 * V * V * (z >= 0 ? D : 0), 0, L, 100),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const D = r.pick([2, 3, 4, 5, 6, 8, 10]), V = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20]), f = (200 * V) / D, L = r.pick([10, 20, 30, 50]), F = 0.5 * 1.2 * V * V * (D / 1000) * L;
      if (Math.abs(round(f, 4) - f) > 1e-9) return null;
      return {
        question: `A wire ${D} mm thick hums in the wind with ${num(f)} Hz. Whirls come off at f = 0.2 V/D. How hard does the wind push on ${L} m of this wire? Take C = 1 and air of 1.2 kg/m³.`,
        right: { value: F, why: `The note gives the wind: V = f D / 0.2 = ${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s. Then F = ½ × 1 × 1.2 × ${V * V} × ${num(D / 1000)} × ${L} = ${num(F)} N.` },
        wrong: [
          { value: 0.5 * 1.2 * (f * D / 1000) ** 2 * (D / 1000) * L, why: "The 0.2 got lost on the way to the wind. Between two whirls the wind moves on by five widths, not by one.", mistake: "formula-slipped", work: [`${num(f)} × ${num(D / 1000)} = ${num((f * D) / 1000)} m/s`, `½ × 1.2 × ${num((f * D) / 1000)}² × ${num(D / 1000)} × ${L} = ${num(0.6 * ((f * D) / 1000) ** 2 * (D / 1000) * L)} N`] },
          { value: 0.6 * V * (D / 1000) * L, why: "The speed has to be squared in the drag of a wire.", mistake: "wrong-drag-rule", work: [`½ × 1.2 × ${V} × ${num(D / 1000)} × ${L} = ${num(0.6 * V * (D / 1000) * L)}`] },
          { value: V, why: "That is the speed of the wind in m/s. One step is left: the push.", mistake: "stopped-early", work: [`${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s`] },
          { value: F * 2, why: "The ½ of ½ C ρ V² got lost.", mistake: "formula-slipped", work: [`1.2 × ${V * V} × ${num(D / 1000)} × ${L} = ${num(2 * F)} N`] },
        ],
        typed: { unit: "N", hint: "The note tells you how fast the wind is. Solve f = 0.2 V/D for V first." },
        solution: [`Solve f = 0.2 V/D for the wind: V = f D / 0.2.`, `V = ${num(f)} × ${num(D / 1000)} / 0.2 = ${V} m/s.`, `The area that faces the wind is ${num(D / 1000)} × ${L} = ${num((D / 1000) * L)} m².`, `F = ½ × 1 × 1.2 × ${V}² × ${num((D / 1000) * L)} = ${num(F)} N.`],
        sense: "So one can hear how hard the wind pulls at a power line.",
        proof: () => { const v = solve((u) => 1 / ((5 * D) / 1000 / u) - f, 0.01, 500); return area(() => 0.5 * 1.2 * v * v * (D / 1000), 0, L, 100); },
      };
    }
    if (kind === 1) {
      const k = r.pick([1.5, 2, 2.5, 3, 4]), m = r.pick([1, 1, 2, 3, 0.5]), F0 = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), out = F0 * k * k * m, what = r.pick(["a round post", "a flagpole", "a thick cable", "a chimney pipe"]);
      if (Math.abs(out / F0 - 1) < 0.1) return null;
      return {
        question: `The wind pushes on ${what} with ${F0} N. How hard does it push when it blows ${k === 2 ? "twice" : `${num(k)} times`} as fast${m === 1 ? "" : `, on ${what} ${m === 2 ? "twice" : m === 3 ? "three times" : "half"} as thick`}? The drag number C is the same.`,
        right: { value: out, why: `The push goes with the square of the speed, ${num(k * k)} times${m === 1 ? "" : `, and with the thickness, ${num(m)} times`}: ${num(out)} N.` },
        wrong: [
          { value: F0 * k * m, why: "You let the push grow evenly with the speed. That is so only far below R = 1.", mistake: "wrong-drag-rule", work: [`${num(k)}${m === 1 ? "" : ` × ${num(m)}`} × ${F0} = ${num(F0 * k * m)} N`] },
          m === 1 ? { value: F0 * k ** 3, why: "That is how the power grows, force times speed. The force itself grows with the square.", mistake: "formula-slipped", work: [`${num(k)}³ × ${F0} = ${num(F0 * k ** 3)} N`] } : { value: F0 * k * k * m * m, why: "The thickness comes in once. It is the area that faces the wind, and the height has not changed.", mistake: "formula-slipped", work: [`${num(k)}² × ${num(m)}² × ${F0} = ${num(F0 * k * k * m * m)} N`] },
          { value: F0 * (m === 1 ? 1 : m), why: "You left out the speed. The faster the wind, the harder each kilogram of air hits, and the more kilograms arrive.", mistake: "one-part-only", work: [m === 1 ? `The same post, so still ${F0} N` : `${num(m)} × ${F0} = ${num(F0 * m)} N`] },
          ...(m === 1 ? [] : [{ value: F0 * k * k, why: "You left out the thickness. A thicker post stands in the way of more wind.", mistake: "one-part-only", work: [`${num(k)}² × ${F0} = ${num(F0 * k * k)} N`] }]),
        ],
        typed: { unit: "N", hint: "F = ½ C ρ V² D L. Which of the letters change, and with which power do they come in?" },
        solution: ["F = ½ C ρ V² D L. The air, C and the height stay the same.", `The speed comes in squared: ${num(k)}² = ${num(k * k)}.`, m === 1 ? "The thickness stays the same too." : `The thickness comes in once: ${num(m)}.`, `So the push is ${num(k * k)}${m === 1 ? "" : ` × ${num(m)}`} × ${F0} = ${num(out)} N.`],
        sense: "Twice the wind means four times the push. So storms do so much more harm than a stiff breeze.",
        // Count the air that is stopped: in each second a column as long as V arrives, and every kilogram brings V.
        proof: () => { const push = (v: number, d: number) => { let sum = 0; for (let i = 0; i < 100; i++) sum += ((v * d) / 100) * v; return sum; }; return (F0 * push(k, m)) / push(1, 1); },
      };
    }
    const f = r.pick([50, 100, 200, 250, 400, 500, 800, 1000]), V = r.pick([4, 5, 8, 10, 15, 20]), D = (0.2 * V) / f, what = r.pick(["A wire", "A taut string", "A thin cable"]);
    if (D < 0.0004 || D > 0.03) return null;
    return {
      question: `${what} sings with ${num(f)} Hz in a wind of ${V} m/s. Whirls come off at f = 0.2 V/D. How thick is it, in millimeters?`,
      right: { value: D * 1000, why: `D = 0.2 V / f = 0.2 × ${V} / ${under(f)} = ${num(D)} m, or ${num(D * 1000)} mm.` },
      wrong: [
        { value: D, why: "That is in meters. The question asks for millimeters.", mistake: "units-slipped", work: [`0.2 × ${V} / ${under(f)} = ${num(D)}`] },
        { value: D * 5000, why: "The 0.2 got lost. The wind moves on by five widths between two whirls, so the wire is only a fifth of that way thick.", mistake: "formula-slipped", work: [`${V} / ${under(f)} = ${num(V / f)} m = ${num((V / f) * 1000)} mm`] },
        { value: (0.2 * f) / V, why: "The fraction is upside down. A higher note comes from a thinner wire.", mistake: "formula-slipped", work: [`0.2 × ${num(f)} / ${V} = ${num((0.2 * f) / V)}`] },
      ],
      typed: { unit: "mm", hint: "How far does the wind move on during one tug there and back? This way is five widths of the wire." },
      solution: [`One time there and back takes 1/${num(f)} s. In this time the wind moves on by ${V} / ${under(f)} = ${num(V / f)} m.`, "That is five widths of the wire.", `So the wire is ${num(V / f)} / 5 = ${num(D)} m thick, or ${num(D * 1000)} mm.`],
      sense: "A thick rope hums low and a thin wire whistles.",
      proof: () => solve((d) => (5 * d) / 1000 / V - 1 / f, 0.01, 1000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const C1 = r.pick([1.2, 1.1, 1]), C2 = r.pick([0.3, 0.35, 0.4]), k = r.pick([1.5, 1.6, 1.75, 1.8, 2, 2.5]), F1 = r.pick([100, 120, 200, 240, 300, 400, 500, 600]), out = (F1 * C2 * k * k) / C1, what = r.pick(["a smooth round post", "a smooth steel pipe", "a smooth round mast"]);
    if (Math.abs(out / F1 - 1) < 0.08) return null;
    return {
      question: `The wind pushes on ${what} with ${F1} N, and its drag number is C = ${num(C1)}. Then the wind grows to ${num(k)} times its speed. The skin of air on it becomes turbulent, the wake gets narrower, and C falls to ${num(C2)}. How hard does the wind push now?`,
      right: { value: out, why: `V² grows ${num(k * k)} times, and C changes by ${num(C2)} / ${under(C1)}. So the push is ${F1} × ${num(k * k)} × ${num(C2)} / ${under(C1)} = ${num(out)} N.` },
      wrong: [
        { value: F1 * k * k, why: "You let only the speed grow. The drag number has changed as well, and by a lot.", mistake: "one-part-only", work: [`${num(k)}² × ${F1} = ${num(F1 * k * k)} N`] },
        { value: (F1 * C2) / C1, why: "You counted only the smaller drag number. The wind is also faster.", mistake: "one-part-only", work: [`${num(C2)} / ${under(C1)} × ${F1} = ${num((F1 * C2) / C1)} N`] },
        { value: (F1 * C2 * k) / C1, why: "The speed has to be squared. C only tells which share of ½ ρ V² the post feels.", mistake: "wrong-drag-rule", work: [`${num(k)} × ${num(C2)} / ${under(C1)} × ${F1} = ${num((F1 * C2 * k) / C1)} N`] },
      ],
      typed: { unit: "N", hint: "F = ½ C ρ V² D L. Two of the letters change, one up and one down." },
      solution: ["F = ½ C ρ V² D L. The air and the post stay the same, but V and C change.", `V² grows by ${num(k)}² = ${num(k * k)}.`, `C falls from ${num(C1)} to ${num(C2)}, by the factor ${num(C2 / C1)}.`, `${F1} × ${num(k * k)} × ${num(C2 / C1)} = ${num(out)} N.`],
      sense: out < F1 ? "The wind blows harder and pushes less. This is no trick of the formula. It has been measured." : "The push has grown, but far less than the square of the speed would say.",
      proof: () => { const push = (c: number, v: number) => area(() => c * v * v, 0, 1, 50); return (F1 * push(C2, k)) / push(C1, 1); },
    };
  }
  if (kind === 1) {
    const V = r.pick([5, 6, 8, 10, 12]), k = r.pick([1.25, 1.5, 2]), CA = r.pick([0.3, 0.4, 0.5]), P = 0.6 * CA * V ** 3, ask = r.chance(0.5), out = ask ? P : P * k ** 3, who = r.pick(PEOPLE);
    if (out > 1300) return null;
    return {
      question: ask ? `${who} rides a bicycle at ${V} m/s in still air. The drag number times the area that faces the air is ${num(CA)} m², and the air has 1.2 kg/m³. How many watts does it take to push the air aside?` : `${who} rides a bicycle at ${V} m/s in still air and puts ${num(P)} watts into pushing the air aside. How many watts would that take at ${num(V * k)} m/s? The drag number stays the same.`,
      right: { value: out, why: ask ? `The drag is ½ × 1.2 × ${num(CA)} × ${V}² = ${num(P / V)} N. Times ${V} m/s that is ${num(P)} W.` : `The drag grows with the square of the speed, and the watts are drag × speed. So they grow with the cube: ${num(k)}³ = ${num(k ** 3)}, and ${num(k ** 3)} × ${num(P)} = ${num(out)} W.` },
      wrong: ask
        ? [
          { value: P / V, why: "That is the drag in newtons. The watts are force times speed.", mistake: "stopped-early", work: [`½ × 1.2 × ${num(CA)} × ${V}² = ${num(P / V)} N`] },
          { value: 2 * P, why: "The ½ of ½ C ρ V² got lost.", mistake: "formula-slipped", work: [`1.2 × ${num(CA)} × ${V}³ = ${num(2 * P)}`] },
          { value: P / V / V, why: "The speed got lost twice: once as a square in the drag, and once in the watts.", mistake: "wrong-drag-rule", work: [`½ × 1.2 × ${num(CA)} × ${V} = ${num(P / V / V)}`] },
        ]
        : [
          { value: P * k * k, why: "That is how the drag grows. In each second the bicycle also goes farther against it, and that brings the speed in once more.", mistake: "one-part-only", work: [`${num(k)}² × ${num(P)} = ${num(P * k * k)} W`] },
          { value: P * k, why: "You let it grow evenly with the speed.", mistake: "grows-evenly", work: [`${num(k)} × ${num(P)} = ${num(P * k)} W`] },
          { value: P, why: "Faster means more drag, and more way in each second.", mistake: "one-part-only", work: [`The same rider, so still ${num(P)} W`] },
        ],
      typed: { unit: "W", hint: "First the drag. Then: the work in each second is force × speed." },
      solution: ask ? [`The drag is ½ ρ V² times ${num(CA)} m²: ½ × 1.2 × ${V}² × ${num(CA)} = ${num(P / V)} N.`, `In each second the bicycle goes ${V} m against it.`, `The work in each second is ${num(P / V)} × ${V} = ${num(P)} W.`] : ["The drag grows with the square of the speed.", "The work in each second is drag × speed. So the speed comes in three times in all.", `${num(k)}³ = ${num(k ** 3)}, and ${num(k ** 3)} × ${num(P)} = ${num(out)} W.`],
      sense: `A trained rider keeps up 200 to 300 watts. ${out > 400 ? "So this is only for a sprint." : "So this can be done."}`,
      proof: () => { const v = ask ? V : V * k; let work = 0; const n = 1000, dt = 1 / n; for (let i = 0; i < n; i++) work += 0.5 * 1.2 * CA * v * v * (v * dt); return work; },
    };
  }
  const [post, widths, heights] = r.pick(POSTS), D = r.pick(widths), L = r.pick(heights), V = r.pick([10, 12, 15, 20]), C = r.pick([1, 1.2]), F = 0.6 * C * V * V * D * L, M = (F * L) / 2;
  if ((1.2 * V * D) / 0.000018 > 220000) return null;
  return {
    question: `${post} is ${num(D * 100)} cm thick and ${L} m high. The wind blows equally fast everywhere, at ${V} m/s. Take C = ${num(C)} and air of 1.2 kg/m³. With how large a twist, in newton meters, does the wind try to break it off at its foot?`,
    right: { value: M, why: `The push is ½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N. On average it acts at half the height, ${num(L / 2)} m above the foot: ${num(M)} N·m.` },
    wrong: [
      { value: F * L, why: "You let all of the push act at the top. It is spread over the whole height, so on average it acts at half of it.", mistake: "one-part-only", work: [`${num(F)} × ${L} = ${num(F * L)} N·m`] },
      { value: F, why: "That is the push in newtons. The twist is force times distance from the foot.", mistake: "stopped-early", work: [`½ × ${num(C)} × 1.2 × ${V * V} × ${num(D)} × ${L} = ${num(F)} N`] },
      { value: M / V, why: "The speed has to be squared in the drag of a post.", mistake: "wrong-drag-rule", work: [`½ × ${num(C)} × 1.2 × ${V} × ${num(D)} × ${L} × ${num(L / 2)} = ${num(M / V)}`] },
    ],
    typed: { unit: "N·m", hint: "First the whole push. Then ask at which height it acts, on average." },
    solution: [`The area that faces the wind is ${num(D)} × ${L} = ${num(D * L)} m².`, `The push is ½ × ${num(C)} × 1.2 × ${V}² × ${num(D * L)} = ${num(F)} N.`, `It is spread evenly from the foot to the top. So on average it acts at ${num(L / 2)} m.`, `Twist = ${num(F)} × ${num(L / 2)} = ${num(M)} N·m.`],
    sense: "Twice as high means twice the push, at twice the height, so four times the twist. High masts need ropes.",
    proof: () => area((z) => 0.5 * C * 1.2 * V * V * D * z, 0, L, 1000),
  };
}

const skinAndWake = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["the blades of a fan", "the blades of a wind turbine", "the roof of a car that drives every day", "the propeller of a small plane"]);
      return {
        question: `There is fine dust on ${thing}, though the air rushes past it. Why is the dust not blown off?`,
        right: ["Right at the surface the air does not move past it", "The last layer of air sticks to the surface and goes along with it. The finest dust lies inside this layer."],
        wrong: [["The surface is not polished enough for the air to slip along it", "Air sticks to a polished surface just as well. Even glass and new paint get dusty.", "slips-along"], ["The air is too light to move any dust", "A little farther out it carries sand and leaves. What is missing right at the surface is not strength but speed.", "side-effect"]],
        solution: ["Go down through the air toward the surface, layer by layer. The speed gets smaller and smaller.", "The last layer has just the speed of the surface itself.", "So dust that is finer than this slow layer feels no wind. Larger grains reach out of it and are carried off."],
        sense: "One stroke of a finger does what a whole day of wind cannot.",
        because: "If the air slid along at the surface, its speed would jump from full to zero across nothing, and the pull of friction there would be endless.",
      };
    },
    (r) => {
      const [pipe, v] = [r.pick(["a polished steel pipe", "a smooth glass tube", "a new copper pipe", "a smooth plastic hose"]), r.pick([1, 2, 3, 5])];
      return {
        question: `Water rushes through ${pipe}, with ${v} m/s in the middle. How fast does it move right at the wall?`,
        right: ["Not at all, because water sticks to the wall", "It does so on every ordinary wall, smooth or rough. The speed climbs from zero at the wall."],
        wrong: [[`With ${v} m/s as well, because the wall is so smooth`, "The smoothness does not matter. The molecules at the wall are held there, and the next ones slide over them.", "slips-along"], ["Only a little slower than in the middle", "Very close to the wall that may be so. But right at the wall it is zero, in every pipe that has ever been measured.", "slips-along"]],
        solution: ["Begin at the wall. The last layer of water sticks to it.", "The next layer slides over this one and is a little faster, and so on.", "So the speed climbs from zero to its full value. How steeply depends on the flow, but it always begins with zero."],
        sense: "That is why pipes need a push at all. If water slipped along the wall, it would coast through for ever.",
        because: "The pressure falls along every real pipe. Something must hold the water back, and that is the wall, through the layers that slide over each other.",
      };
    },
    (r) => {
      const ball = r.pick(["a golf ball", "an orange", "a tennis ball"]);
      return {
        question: `Two balls of the size of ${ball} fly equally fast, fast enough to have a wide wake. One is polished. The other has a rough skin that makes the thin layer of air on it turbulent. Which one feels less drag?`,
        right: ["The rough one, because its wake is narrower", "The turbulent layer mixes in fast air from outside, so it holds on longer and comes off farther back."],
        wrong: [["The polished one, because less air rubs along it", "It does rub less. But at this speed nearly all of the drag comes from the wake, and that is wider behind the polished ball.", "drag-is-rubbing"], ["Both the same, because they are equally large", "The size is the same, but the drag also depends on where the layer of air comes off.", "one-part-only"]],
        solution: ["At this speed the drag comes from the wake: pressure in front, and little pressure behind.", "How wide the wake is depends on where the thin skin of air comes off the ball.", "A turbulent skin is fed with fast air from outside. So it gets farther around to the back before it comes off.", "The wake is narrower and the drag smaller, though the skin rubs a little more."],
        sense: "This is the trick of the dimples. A golf ball without them flies only about half as far.",
        because: "Look at the two wakes in a wind tunnel with smoke. The one behind the rough ball is clearly thinner, and a thinner wake means less air that has been dragged along.",
      };
    },
    (r) => {
      const [thing, where] = r.pick([["a flat board", "the wind"], ["a plate", "a river"], ["a thin tray", "the wind"], ["a flat paddle", "the water beside a boat"]] as const);
      return {
        question: `Hold ${thing} into ${where}, once with its edge to the stream and once with its flat face. The skin is the same both times. When is it pushed harder?`,
        right: ["With the face to the stream, because a wide wake opens behind it", "The stream cannot close behind the wide face. High pressure in front and low pressure behind make most of the drag."],
        wrong: [["Equally hard, because the same skin rubs", "The rubbing is small both times. The push on the face comes from the pressure, and that is much stronger.", "drag-is-rubbing"], ["With the edge to the stream, because then it rubs along both sides", "It does rub along both sides. But rubbing is weak in air and water, and there is hardly any wake.", "drag-is-rubbing"]],
        solution: ["There are two kinds of drag: rubbing along the skin, and pressure in front with a wake behind.", "In wind and water the rubbing on something so small is weak, both times.", "With the face to the stream a wide wake opens. The pressure in front is not balanced from behind.", "So the push is far larger then."],
        sense: "Try it with your flat hand out of the window of a slow car.",
        because: "With the edge to the stream the water behind flows on as before. With the face to the stream it whirls wildly, and the energy for these whirls must come from somebody who holds the thing.",
      };
    },
    (r) => {
      const what = r.pick(["a bridge pier", "a big stone", "a tree trunk", "a post"]);
      return {
        question: `Water has very little friction. Now ${what} stands in a river. What does the water look like behind it?`,
        right: ["Full of whirls, even though the friction is so small", "Next to the skin even a tiny friction counts. There the whirls are born, and the stream carries them off."],
        wrong: [["Nearly as smooth as in front, because the friction is so small", "It would be so in dry water. But real water sticks to the skin, and that changes everything behind it.", "small-friction"], ["As in honey, where the stream closes quietly behind it", "Honey is ten thousand times stickier. With so little friction as in water the skin comes off and breaks up into whirls.", "small-friction"]],
        solution: ["The water sticks to the skin and is fast a little farther out. In this thin layer it is full of turning.", "On the rear side the layer comes off and goes out into the stream.", "Friction is small, so the whirls live long and drift far."],
        sense: "Stand on any bridge and look down on the side where the water leaves.",
        because: "The Reynolds number of such a thing is a hundred thousand or more. For so large a number a quiet flow has never been seen behind a blunt body.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(["The body of a fast plane", "The body of a trout", "The body of a dolphin", "A submarine"]);
      return {
        question: `${who} is rounded in front and ends in a long slim tail. Why is the tail so slim, and not cut off short?`,
        right: ["So that the stream can close without coming off", "Along a slim tail the pressure rises gently. The slow skin gets through to the end, and hardly any wake is left."],
        wrong: [["So that there is less skin to rub along", "A long tail has more skin and not less. It is worth it, because the wake is so much smaller.", "drag-is-rubbing"], ["So that it can cut through the stream more easily", "Cutting would be the task of the front. And the front may be quite round. What happens behind matters more.", "side-effect"]],
        solution: ["Behind the thickest place the pressure rises again. The slow skin has to get up against it.", "If the body ends quickly, the pressure rises steeply. The skin gets stuck, comes off and makes a wide wake.", "If the body gets thinner slowly, the pressure rises gently, and the skin stays on nearly to the end."],
        sense: "Round in front and slim behind: the shape of a trout, and not that of an arrow.",
        because: "Turn such a body around, with the slim end first, and its drag grows a lot, though the skin has stayed the same.",
      };
    },
    (r) => {
      const place = r.pick(["between the wings of old airplanes", "to hold the tails of early airplanes", "on the frames of early gliders"]);
      return {
        question: `Thin round wires were used ${place}. A strut with a section like a slim drop can be about ten times as thick and still feel no more drag than the wire. How can that be?`,
        right: ["The wire leaves a wide wake, the strut hardly any", "The skin comes off the round wire on its rear side. On the slim drop it stays on nearly to the end."],
        wrong: [["The strut is smoother, so less air rubs along it", "The strut has far more skin than the wire, so the rubbing on it is even stronger. The difference is the wake.", "drag-is-rubbing"], ["The strut is stiffer and does not shake in the wind", "That is true, but shaking takes only a little. The steady push comes from the wake.", "side-effect"]],
        solution: ["The drag of blunt things comes from the wake: low pressure behind them.", "A round wire ends quickly. The skin of air comes off, and the wake is about as wide as the wire.", "Behind the drop the stream closes gently, and the wake is only a thin thread.", "So a tenfold thickness is made up for by a drag number ten times smaller."],
        sense: "When people noticed this, the wires disappeared from airplanes.",
        because: "In the formula F = ½ C ρ V² D L the drop has a large D and a tiny C. The product can well be the same.",
      };
    },
    (r) => {
      const [k, root] = r.pick([[4, 2], [9, 3], [25, 5], [100, 10]] as const), thing = r.pick(["a post", "a long round rod", "an upright pipe"]);
      return {
        question: `Around ${thing} streams a liquid with a large Reynolds number. Now take a liquid that is ${k} times less sticky, equally dense and equally fast. What happens to the thin skin on the front side and to the wake?`,
        right: [`The skin gets ${root} times thinner, and the wake stays`, `The thickness goes as D/√R. ${k} times the R means 1/${root} of it. But thin or not, the skin comes off at the rear and fills the wake.`],
        wrong: [["The skin disappears, and the wake with it", "It gets thinner, but it never disappears, for the liquid still sticks to the wall. So there is always something that comes off.", "small-friction"], [`The skin gets ${k} times thinner, and the wake narrower in step`, `The thickness goes with the root, so it is ${root} times. And the width of the wake depends on where the skin comes off, not on how thick it is.`, "grows-evenly"]],
        solution: [`${k} times less sticky means ${k} times the Reynolds number.`, `The skin has the thickness D/√R, so it gets √${k} = ${root} times thinner.`, "However thin it is, in it the speed climbs from zero to full, and there the turning is made.", "At the rear it comes off as before. So the wake stays, and it gets wilder."],
        sense: "That is why real water never becomes dry water, however runny it is.",
        because: "The drag number of a post stays near 1 over a hundredfold range of Reynolds numbers. If the wake went away with the friction, C would have to go to zero.",
      };
    },
    (r) => {
      const ring = r.pick(["a box with a round hole, filled with smoke", "a soft plastic bottle with a little smoke in it", "a paper cup with a hole in the bottom and a sheet of rubber on top, filled with fog"]);
      return {
        question: `Tap ${ring}, and a ring of whirling smoke comes out. Air without friction could never start to whirl. Where does the turning in the ring come from?`,
        right: ["From the slowed air that comes off at the edge", "At the wall of the hole the air sticks, and a little farther in it is fast. This thin layer is full of turning, and it rolls up when it comes off."],
        wrong: [["From the pressure of the tap, which twists the air", "Pressure pushes straight and cannot twist. In the equation for the turning it has dropped out.", "side-effect"], ["From the smoke, whose grains drag the air around", "The smoke only makes the ring visible. Without it the ring comes out all the same, and can blow out a candle.", "side-effect"]],
        solution: ["Only friction at a wall can bring turning into air of even density.", "In the hole the air sticks to the wall and rushes through the middle. So the layer at the wall is full of turning.", "At the edge this layer comes off, all around at the same time, and rolls up into a ring."],
        sense: "From then on friction hardly matters. The ring keeps its turning for many meters.",
        because: "Take the curl of the whole equation. Pressure and gravity drop out, and the only term that can bring in something new is the friction, which works at the walls.",
      };
    },
    (r) => {
      const [who, front] = r.pick([["A cyclist", "another cyclist"], ["A speed skater", "another skater"], ["A small car", "a big truck"], ["A runner in a strong headwind", "another runner"]] as const);
      return {
        question: `${who} close behind ${front} needs much less effort at the same speed. Why?`,
        right: ["The air in the wake moves along, which means less wind", "The one in front has set this air moving. The drag goes with the square of the speed of the air that one meets."],
        wrong: [["The air has been rubbed thin and slips past more easily", "The air in the wake is as dense and as sticky as any other. It only moves along.", "drag-is-rubbing"], ["The one in front pulls with the draft, as with a rope", "There is lower pressure there, but it is no rope. The main thing is that less wind meets the one behind.", "side-effect"]],
        solution: ["Behind a blunt body there is a wake. In it the air whirls and moves along with the body.", "Whoever is in the wake meets this air at a lower speed.", "The drag goes with the square of that speed, so a little less wind is a lot less drag."],
        sense: "Racing cyclists save a third of the effort or more in this way, and take turns in front.",
        because: "Think of the energy. The one in front pays for setting the air in motion. The one behind finds it moving already.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["a smooth ball", "a smooth round post", "a smooth round tower model"]);
      return {
        question: `The wind on ${thing} in a wind tunnel is turned up slowly. In a certain range of speeds the push gets smaller, though the wind gets stronger. What is going on?`,
        right: ["The thin skin becomes turbulent, and the wake gets narrower", "A turbulent skin mixes in fast air from outside. So it gets farther up against the rising pressure behind."],
        wrong: [["The friction has become so small that the air flows as if it had none", "Then the push would have to go to zero. But it falls to about a quarter and then rises again.", "small-friction"], ["At such a speed the air slips along the surface", "It sticks at every speed. What changes is the state of the layer above the last molecules.", "slips-along"]],
        solution: ["The push is ½ C ρ V² times the area. V² grows, so C must fall quickly.", "C depends on the wake, and the wake depends on where the skin comes off.", "At a Reynolds number of a few hundred thousand the skin itself becomes turbulent. It is fed with fast air and holds on longer.", "The wake gets narrower and C falls to about a quarter. In this range that beats the growth of V²."],
        sense: "Dimples and rough skins bring this about at a lower speed.",
        because: "Glue a thin wire around the ball, a little in front of its middle. It makes the skin turbulent by force, and the drag drops at a speed where it would not have dropped yet.",
      };
    },
    (r) => {
      const [fins, on, it] = r.pick([["Rows of small upright fins stand", "the wings of some planes", "They clearly add"], ["Small upright tabs stand", "the blades of some wind turbines", "They clearly add"], ["A strip of rough tape is glued", "the front of the wings of some model gliders", "It clearly adds"]] as const);
      return {
        question: `${fins} on ${on}, to stir up the thin layer of air at the skin. ${it} some rubbing. What ${it.startsWith("It") ? "is it" : "are they"} good for?`,
        right: ["The stirred skin comes off the surface later", "So the stream holds on even when the surface is tilted steeply. The skin mixes in fast air from outside, and with that it gets farther up against the rising pressure."],
        wrong: [["The air is led along without friction", "The friction gets a little larger, not smaller. And still it is worth it, because the wide wake is avoided.", "slips-along"], ["The surface gets larger, and so it lifts more", "It gets larger by far too little for that. What counts is what happens to the layer of air behind.", "side-effect"]],
        solution: ["On a wing that is tilted steeply the pressure rises quickly along the top side, toward the back.", "A slow, quiet skin cannot get up there. It comes off, a wide wake opens, and the lift breaks down.", "Stirring brings fast air from outside down to the skin. The skin now has enough speed to get to the back edge.", "A little more rubbing is the price for a much smaller wake."],
        sense: "It is the dimple of the golf ball again, in another place.",
        because: "It shows in the numbers. With a stirred skin the wing can be tilted more steeply before the stream comes off.",
      };
    },
    (r) => {
      const [n, things] = r.pick([["a million", ["the wing of a glider", "a cyclist", "a bridge pier"]], ["ten million", ["a bus", "the wing of a passenger plane", "a large sailboat"]], ["a hundred thousand", ["the wing of a gull", "a kicked football", "a flagpole in the wind"]]] as const), R = n, thing = r.pick(things);
      return {
        question: `In the equation without meters friction has the factor 1/R in front of ∇²v. For ${thing} at a Reynolds number of ${R}, why may one not cross out this term?`,
        right: ["Because in the thin skin ∇²v is about as large as R", `There it is about ${n}, so the product is about 1. The speed climbs from 0 to 1 within a tiny distance. Two slopes in a row make an enormous number of that.`],
        wrong: [[`One may. The error is only one part in ${n}`, "That is true far from the wall. In the skin the other factor is just as enormous as this one is tiny, and the skin fills the whole wake.", "small-friction"], ["Because friction gets stronger, the larger R is", "R has the stickiness below the line. A larger R means that friction has less weight, and still it cannot be crossed out.", "formula-slipped"]],
        solution: ["Count lengths in D and speeds in V. At the wall the speed is 0, and a little farther out it is 1.", "It climbs within a layer of the thickness 1/√R.", "The slope there is about √R. The slope changes by that much within 1/√R, so ∇²v is about R.", "Then (1/R) ∇²v is about 1, as large as all the other terms."],
        sense: "A tiny number times an enormous one need not be small.",
        because: "Cross it out, and the equation allows the fluid to slide along the wall. Then the drag comes out as zero, and nobody has ever measured that.",
      };
    },
    (r) => {
      const body = r.pick(["a round post", "a ball", "an egg-shaped balloon"]);
      return {
        question: `The thin skin of slowed air stays on the front side of ${body} and comes off on the rear side. Why there?`,
        right: ["On the rear side it has to run up from low pressure to high", "It is too slow for that, because it has lost its speed by rubbing. The stream outside is fast enough to get through."],
        wrong: [["The stream presses it on in front, and there is nothing to press it on behind", "The pressure at the back of the body would even be high, if the stream closed. What counts is how the pressure changes along the way.", "side-effect"], ["On the rear side the rubbing is stronger", "It is even weaker there. The skin does not come off because it is held too firmly, but because it gets stuck and turns back.", "drag-is-rubbing"]],
        solution: ["From the front to the side the stream speeds up. So the pressure falls along the way, and it pushes the skin on.", "From the side to the back the stream slows down again. So the pressure rises along the way, and it pushes the skin back.", "The fast stream has enough motion to get up there. The slow skin has not. It stops, turns back, and lifts off."],
        sense: "It is like rolling up a hill: whoever is too slow at the foot does not reach the top.",
        because: "A slim tail makes the hill gentle, and then the skin stays on. A blunt end makes it steep, and then it comes off at once.",
      };
    },
    (r) => {
      const big = r.pick(["A truck", "A bus", "A delivery van"]);
      return {
        question: `${big} has a rounded front and a flat back like a box. Which helps more against its drag on the highway: polishing its sides, or flaps at the back that make it narrower toward the end?`,
        right: ["The flaps, because they make the wake narrower", "The box leaves a wake as large as its back. If the stream can turn inward a little before it comes off, the wake shrinks."],
        wrong: [["Polishing, because then the air slides past better", "At this speed the rubbing is only a small part. Most of the drag is the low pressure behind the flat back.", "drag-is-rubbing"], ["Neither, because at this speed the friction of the air is as good as zero", "The friction is small, and still it makes the skin that comes off at the edges. Without it there would be no drag at all.", "small-friction"]],
        solution: ["The Reynolds number is in the millions, so the drag comes from the wake.", "Behind a flat back the stream comes off at the edges. The wake is as wide and as high as the box.", "Flaps that lead inward let the stream close a little before it comes off.", "A smaller wake means less low pressure behind, and less drag."],
        sense: "Many trucks have such flaps today. They save several percent of the fuel.",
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
        ["two whirls sit still behind it", "The whirls leave by turns, left and right, in a neat street", "The same two whirls, only turning faster", "Wild chaos at once, with no order in between"],
        ["whirls leave it left and right by turns, in a neat street", "The street gets ragged, with threads and curls of all sizes", "The same neat street, only faster and faster", "The stream closes smoothly again"],
      ] as const), post = r.pick(["a round post", "a thick wire", "a round rod"]);
      return {
        question: `In a stream past ${post} ${now}. The stream slowly gets faster and faster. What is the next new picture behind it?`,
        right: [next, "The Reynolds number grows and passes the next limit. Each time a new pattern appears."],
        wrong: [[same, "For a while that is so. But when the Reynolds number passes a limit, the picture itself changes.", "only-faster"], [chaos, chaos.startsWith("The stream") ? "With more speed friction does count for less. But the skin still comes off the post, and the flow gets wilder and not calmer." : "Between smooth and wild there are orderly steps for a post, and each lasts over a wide range of speeds.", chaos.startsWith("The stream") ? "small-friction" : "one-switch"]],
        solution: ["More speed means a larger Reynolds number, for V stands above the line in ρ V D / η.", "Below about 5 the water closes smoothly. From about 5 to 50 two whirls sit there and stay.", "Above about 50 they leave by turns, and above a few hundred the street gets ragged."],
        sense: "All of this is in one short equation, with one number turned up.",
        because: "Photos of the flow, taken at the same Reynolds number in air, water and oil, always show the same picture in this order.",
      };
    },
    (r) => {
      const smoke = r.pick(["a candle that has just been blown out", "an incense stick", "a match that has just gone out"]);
      return {
        question: `In a still room the smoke of ${smoke} rises as a smooth thread. Some way up it breaks into curls. Why there?`,
        right: ["On the way up its Reynolds number grows", "It gets faster and wider as it rises. Where ρ V D / η passes its limit, friction can no longer keep the thread in order."],
        wrong: [["Up there the air is less sticky", "The air of the room is the same everywhere. A little cooling of the smoke changes its stickiness hardly at all.", "side-effect"], ["Every smooth flow breaks up after a certain time", "Time does not do it. Oil in a thin pipe stays smooth for kilometers. What counts is the Reynolds number.", "side-effect"]],
        solution: ["Warm smoke is lighter than the air, so it is pushed up and gets faster and faster.", "It also gets wider, because it drags air along.", "V and D both grow, so the Reynolds number grows too.", "At a certain height it passes the limit, and the thread breaks up."],
        sense: "Every small draft makes it happen a bit lower.",
        because: "Make the thread weaker, with a smaller glow, and the smooth part gets longer, for then it takes a longer way to reach the same number.",
      };
    },
    (r) => {
      const quiet = r.chance(0.5), R = quiet ? r.pick([200, 500, 800, 1200, 1500]) : r.pick([8000, 20000, 50000, 100000]), where = r.pick(["a water pipe", "an oil pipe", "a glass tube"]);
      return {
        question: `In ${where} the Reynolds number, made with the width of the pipe, is ${num(R)}. What does the flow look like?`,
        right: quiet ? ["Quiet, fastest in the middle, along a parabola", "Below about 2,000 friction keeps the flow in order."] : ["Wild, with whirls of many sizes", "Far above 2,000 friction can no longer keep the flow in order."],
        wrong: quiet ? [["Wild, because water and oil always whirl a little", "Small whirls do turn up. But below about 2,000 every one of them dies out again.", "side-effect"], ["Equally fast everywhere, right up to the wall", "The liquid sticks to the wall. So it is at rest there and fastest in the middle.", "slips-along"]] : [["Quiet, along a parabola, only faster", "The parabola holds only below about 2,000. Above that, the picture itself changes.", "only-faster"], ["In neat rings, one behind the other", "Neat rings appear between two turning cylinders. In a pipe there is no such orderly step.", "side-effect"]],
        solution: ["For a pipe the limit is about 2,000.", quiet ? `${num(R)} is below it. Any small whirl is eaten up by friction.` : `${num(R)} is far above it. Small whirls grow and break up into more.`, quiet ? "So the layers slide quietly over each other: still at the wall, fastest in the middle." : "So the parabola is gone, and much more push is needed than in a quiet flow."],
        sense: quiet ? "You find such flows in thin tubes, in slow oil and in the small vessels of the body." : "So it is in the water pipes of every house.",
        because: quiet ? "Let a thread of color into the pipe. It runs through as a straight line without mixing." : "Let a thread of color into the pipe. After a short way the whole pipe is colored.",
      };
    },
    (r) => {
      const tap = r.pick(["a kitchen tap", "a garden tap", "a bathroom tap"]);
      return {
        question: `Open ${tap} a little, and the water falls like a rod of clear glass. Open it wide, and it is rough and noisy. What has changed?`,
        right: ["The speed, and with it the Reynolds number", "With ρ V D / η above its limit, the mass of the water wins against its friction, and the flow gets wild."],
        wrong: [["Nothing but the amount. It is the same flow, only faster", "Look at it: one is clear and quiet, the other is full of whirls. A new Reynolds number has brought a new picture.", "only-faster"], ["The water has become less sticky", "It is the same water at the same temperature. Its η has not changed.", "side-effect"]],
        solution: ["The water is the same, so ρ and η stay as they are.", "But it runs faster, and that makes ρ V D / η larger.", "Above the limit small whirls are no longer eaten up by friction. They grow, and the stream gets rough."],
        sense: "Any tap shows the change, if you turn it slowly.",
        because: "Do the same with syrup. However wide you open the tap, it stays smooth, because there the number stays small.",
      };
    },
    (r) => {
      const cup = r.pick(["water", "thin oil", "alcohol"]);
      return {
        question: `The gap between two upright cylinders is filled with ${cup}. The outer one stands still, and the inner one is turned, first slowly, then faster and faster. What happens?`,
        right: ["Quiet circles, and then neat rings", "The rings lie stacked like doughnuts. The fast fluid is on the inside and wants to get out. Above a certain speed friction can no longer stop it."],
        wrong: [["Quiet circles all the time, only faster", "Up to a certain speed that is so. Then the fluid begins to roll in and out as well.", "only-faster"], ["Quiet circles, and then chaos at once", "Chaos comes too, but later. In between there are neat rings, and then rings that wave.", "one-switch"]],
        solution: ["The fluid at the inner cylinder is the fastest. Everything that circles is thrown outward, and the fast fluid most of all.", "As long as it is slow, friction keeps the order.", "Above a certain speed the fluid breaks out at regular places and comes back in between. That makes rings."],
        sense: "G. I. Taylor worked out the speed of the first rings, and then he saw them just there.",
        because: "What flows outward in one place must come back in another. So the fluid has to split up into rolling rings.",
      };
    },
  ],
  2: [
    (r) => {
      const inner = r.chance(0.5), liquid = r.pick(["water", "oil", "alcohol"]);
      return {
        question: `Between two upright cylinders there is ${liquid}. Only the ${inner ? "inner" : "outer"} one turns. By chance a small bit of ${liquid} slips a little outward. What happens to it?`,
        right: inner ? ["It is thrown on outward, because it is too fast for its new place", "It keeps speed × distance, so it loses only a little speed. The fluid that belongs there is much slower, and the pressure is made for that."] : ["It is pushed back, because it is too slow for its new place", "It keeps speed × distance, so it gets a little slower. But the fluid that belongs there is faster, and the pressure is made for that."],
        wrong: inner ? [["It is pushed back, because the pressure is higher farther out", "The pressure is higher there, but only enough for the slow fluid that belongs there. For this fast bit it is too weak.", "no-throw"], ["It stays at its new place, because only the sliding of the layers counts", "Friction alone would allow that. But the bit circles, and too fast for this place.", "no-throw"]] : [["It is thrown on outward, as in every circle", "Everything that circles is thrown outward, that is true. But the pressure here is made for faster fluid, so it holds this slow bit more than enough.", "no-throw"], ["It stays at its new place, because only the sliding of the layers counts", "Friction alone would allow that. But the pressure pushes inward here with more than this slow bit needs.", "no-throw"]],
        solution: ["The bit keeps its turning momentum, speed × distance from the middle. So farther out it is a little slower than before.", inner ? "The inner cylinder drags, so the fluid is fast inside and slow outside. At its new place the bit is faster than all around it." : "The outer cylinder drags, so the fluid is slow inside and fast outside. At its new place the bit is slower than all around it.", "The pressure at each place is just enough to hold in the fluid that belongs there.", inner ? "It is too weak for the fast bit, so the bit goes on outward. This flow breaks up easily." : "It is too strong for the slow bit, so the bit goes back. This flow stays quiet up to high speeds."],
        sense: `So whoever wants to measure stickiness at a high speed turns the outer cylinder.`,
        because: inner ? "Taylor's rings appear in just this case, and at a much lower speed than any trouble in the other one." : "With the outer cylinder turning, one gets to a far higher speed before anything goes wrong.",
      };
    },
    (r) => {
      const [thick, thin] = r.pick([["honey", "water"], ["syrup", "tea"], ["cold oil", "alcohol"]] as const);
      return {
        question: `Draw a spoon through a bowl of ${thick}, and then just as fast through a bowl of ${thin}. Behind the spoon the ${thin} is full of whirls, and the ${thick} is not. What decides it?`,
        right: [`The Reynolds number, which is far larger in the ${thin}`, "Size, speed and density are nearly the same. But the stickiness stands below the line, and it is very different."],
        wrong: [[`The weight, because the ${thick} is heavier`, "It is only a little denser, if at all. More density would even make the Reynolds number larger.", "side-effect"], [`Nothing special. The ${thick} whirls as well, only more slowly`, "Look closely: the lines close quietly behind the spoon. No whirl is born there.", "only-faster"]],
        solution: ["R = ρ V D / η compares how strongly the liquid goes on with how strongly it sticks.", `The spoon and its speed are the same, and the densities are nearly the same.`, `But ${thick} is hundreds of times stickier or more. So R is small there, and friction eats up every whirl.`],
        sense: `Pull the spoon through the ${thick} a thousand times faster, and there would be whirls as well.`,
        because: "Choose sizes and speeds so that R becomes equal in both, and the two pictures become the same.",
      };
    },
    (r) => {
      const [a, b, numbers] = r.pick([["a wire 1 mm thick in water", "a pole 20 cm thick in thick oil", [20, 100, 150]], ["a hair in the wind", "a finger in olive oil", [20, 30]], ["a straw in slow water", "a tree trunk in very thick syrup", [20, 100, 150]]] as const), R = r.pick(numbers);
      return {
        question: `Two round things stand in streams: ${a}, and ${b}. In both cases the Reynolds number is ${R}. How do the two flows compare?`,
        right: ["They look the same, only the scale differs", "With lengths counted in D and speeds in V, both obey the same equation with the same number in it."],
        wrong: [["The one around the thicker thing is wilder", "Size is only one of the four things that count. The others have made up for it, or R would not be equal.", "one-part-only"], ["The one in the stickier liquid is quieter", "Stickiness is only one of the four things that count. Here size and speed make up for it.", "one-part-only"]],
        solution: ["Four things can differ: density, speed, size and stickiness.", "In the equation without meters they appear only together, as R = ρ V D / η.", `R is ${R} both times, and both things are round. So it is one and the same flow at two sizes.`],
        sense: R < 50 ? "Behind both of them sit two whirls that stay." : "Behind both of them there is a neat street of whirls.",
        because: "Photos of the two, enlarged to the same size, cannot be told apart. That is how models in wind tunnels can teach something about real things.",
      };
    },
    (r) => {
      const wire = r.pick(["a telephone wire", "the rope of a ship", "a thin bare branch"]);
      return {
        question: `A steady wind blows, and ${wire} hums with a clear note. Where does the regular tugging come from, if the wind is steady?`,
        right: ["Whirls leave it by turns, left and right, and each one tugs", "At a medium Reynolds number the wake has an order of its own, and it beats like a clock."],
        wrong: [["The air rubs along it like the bow on a violin", "A bow sticks and slips. Air does not slip along a surface. It is the whirls behind that do the tugging.", "drag-is-rubbing"], ["The wind is never quite steady, and its gusts pluck at it", "Gusts come at random and make no clear note. The note is there in a perfectly steady wind tunnel, too.", "side-effect"]],
        solution: [`Behind ${wire} the whirls cannot stay. They leave by turns, one on the left and one on the right.`, "Each one that goes off turning leaves a circling of the other sense behind, around the thing itself. A stream with circling pushes to the side.", `So ${wire} is tugged to one side and then to the other, f = 0.2 V/D times a second.`],
        sense: "More wind makes the note higher. The thicker the thing, the lower the note.",
        because: "The note follows the wind smoothly up and down, as 0.2 V/D says, whatever the wire is made of.",
      };
    },
    (r) => {
      const low = r.chance(0.5), R = low ? r.pick([300, 600, 900]) : r.pick([5000, 10000, 40000]);
      return {
        question: `Someone taps against a pipe in which water runs at a Reynolds number of ${num(R)}. The tap makes a small whirl in the water. What becomes of it?`,
        right: low ? ["It dies out, and the flow is quiet again", "Far below 2,000 friction eats up a whirl faster than it can grow."] : ["It breaks up into more whirls, and the flow stays wild", "Far above 2,000 whirls take energy from the stream faster than friction can eat it up."],
        wrong: low ? [["It grows until the whole pipe whirls", "The stream does feed it, that is true. But friction eats it up at the same time, and at this number friction wins.", "one-part-only"], ["It drifts along unchanged for ever", "That would be so in dry water. Here friction works on it all the time.", "small-friction"]] : [["It dies out quickly, because every fluid has friction", "Friction is there, but at this number it is too weak for large whirls. They live on the stream.", "one-part-only"], ["It drifts along alone, in an otherwise quiet flow", "At this number the flow is hardly ever quiet. One whirl makes the next.", "only-faster"]],
        solution: ["Two things work on a small whirl. The stream can feed it, and friction eats it up.", `The Reynolds number tells who is stronger. For a pipe the limit is about 2,000.`, low ? `${num(R)} is below it, so friction wins, and the whirl is gone after a short way.` : `${num(R)} is above it, so the stream wins, and the whirl grows and breaks up.`],
        sense: low ? "Quiet flow is quiet because it repairs itself." : "In a very smooth pipe, with great care, one can keep it quiet for a while. One small tap, and that is over.",
        because: low ? "A colored thread in the water wobbles once after the tap and then runs straight on." : "Behind the tap a colored thread is torn apart and never becomes a thread again.",
      };
    },
  ],
  3: [
    (r) => {
      const r1 = r.pick([10, 12, 15, 20]), r2 = r1 + r.pick([2, 3, 4, 5]), v1 = r.pick([0.6, 0.8, 1, 1.2, 1.5, 2]), keep = (v1 * r1) / r2, there = round(keep * r.pick([0.4, 0.6, 0.75, 1.2, 1.4, 1.8]), 2), out = there < keep;
      return {
        question: `A fluid goes around in circles. ${r1} cm from the middle it moves at ${num(v1)} m/s, and ${r2} cm from the middle at ${num(there)} m/s. A small bit from the inner place gets out to ${r2} cm by chance. What does it do there, if friction is too weak to matter?`,
        right: out ? ["It is thrown on outward", `It keeps speed × distance, so it still has ${num(keep)} m/s. That is faster than the ${num(there)} m/s of the fluid that belongs there.`] : ["It is pushed back inward", `It keeps speed × distance, so it has only ${num(keep)} m/s. That is slower than the ${num(there)} m/s of the fluid that belongs there.`],
        wrong: [
          out ? ["It is pushed back inward", `The pressure there is made for ${num(there)} m/s. For a bit with ${num(keep)} m/s it is too weak.`, "no-throw"] : ["It is thrown on outward", `The pressure there is made for ${num(there)} m/s. For a bit with only ${num(keep)} m/s it is more than enough.`, "no-throw"],
          ["It just goes along with its new neighbors", "Friction would do that in the end. But here it is too weak, so the bit keeps its own turning momentum.", "no-throw"],
        ],
        solution: ["The pressure pushes straight in or out, so it cannot change the turning momentum of the bit. Speed × distance stays the same.", `At ${r2} cm the bit has ${num(v1)} × ${r1} / ${r2} = ${num(keep)} m/s.`, `The pressure there is just enough to hold in fluid with ${num(there)} m/s.`, out ? "The bit is faster, so the pressure cannot hold it. It goes on outward, and the flow breaks up." : "The bit is slower, so the pressure pushes it back. The flow lasts."],
        sense: `A quick test: compare speed × distance. Inside it is ${num(v1 * r1)}, outside ${num(there * r2)}. If it is larger outside, the flow lasts.`,
        because: out ? "To hold it on this circle it would take a push that goes with the square of its speed, and the fluid around it needs less." : "The push that goes with the square of the speed is smaller for the bit than for the fluid around it, and the pressure gives the larger one.",
      };
    },
    (r) => {
      const [what, where] = r.pick([["how much push it takes to send water wildly through a pipe", "a wide water main"], ["how large the drag of a car is", "a new car"], ["when the wake behind a post gets narrower", "a smooth post"]] as const);
      return {
        question: `The equation of real water fits on one line. Can one work out from it, with pencil and paper alone, ${what}?`,
        right: ["No. One has to measure it, or let a computer follow the flow", `For ${where} people do just that. The equation is complete as far as we know. But nobody can read off what it does when the flow is wild.`],
        wrong: [["Yes. Whoever knows the law knows everything that follows from it", "Knowing a law and knowing what follows from it are two things. It took a hundred years and wind tunnels to find even the street of whirls in it.", "one-part-only"], ["No, because some force is still missing from the equation", "As far as we know nothing is missing for ordinary water. Where a computer can follow every curl, the result fits what is measured.", "side-effect"]],
        solution: ["The equation says what happens in the next moment at every place.", "In a wild flow the whirls of all sizes work on each other, because v appears twice in one term. So one cannot add up simple answers.", "Computers can follow it step by step, as long as the smallest curls are not too small.", "For the rest there are measured tables, and good guesses for the average of the small curls."],
        sense: "Everybody who builds a pipeline or a plane lives with this.",
        because: "There is a prize of a million dollars for a much smaller question: whether the equation always has a smooth answer.",
      };
    },
    (r) => {
      const place = r.pick(["Behind a ship", "In a stirred cup", "Behind a bridge pier"]);
      return {
        question: `${place} large whirls break up into smaller ones, and these into still smaller ones. Where does the energy of the large whirls go in the end?`,
        right: ["Into heat, by friction in the smallest whirls", "In a tiny whirl the speed changes over a tiny distance. There even a small friction works strongly."],
        wrong: [["It stays in the whirls, because water has so little friction", "In the large whirls friction does little. But they hand their energy down to smaller and smaller ones, until friction can grip.", "small-friction"], ["Only the walls take it, by rubbing", "The walls take a part. But a wake in open water, far from any wall, dies down as well.", "drag-is-rubbing"]],
        solution: ["Friction goes with the change of the change of the speed. For a whirl of the size D that is about V/D².", "In a large whirl this is tiny, so it loses hardly anything by itself.", "But it breaks up. The smaller the whirls, the steeper the changes, until their own Reynolds number is about 1.", "There friction is as strong as the mass, and it turns the motion into heat."],
        sense: "The warming is tiny. A cup of tea gets warmer by less than a thousandth of a degree from stirring.",
        because: "The Reynolds number of a whirl is made with its own size and speed. It gets smaller from step to step, and at about 1 the breaking up must end.",
      };
    },
    (r) => {
      const big = r.pick(["a whole airplane", "a large ship", "a storm over a city"]);
      return {
        question: `A computer can follow every curl in a thin pipe at a Reynolds number of a few thousand. Why can it not do the same for ${big}?`,
        right: ["Its smallest curls would need far too many boxes", "The larger R is, the smaller are the smallest curls compared with the whole. Each curl must be larger than a box. With R in the millions, that takes more boxes than any computer has."],
        wrong: [["At such a size the equation has to be changed", "It stays the same short equation. What changes is the number in it.", "side-effect"], ["It would have to follow every molecule", "The molecules are hidden in ρ and η. Even without them the boxes would be too many.", "side-effect"]],
        solution: ["The computer cuts space into boxes, and in each it keeps one value of the speed and the pressure.", "The boxes must be smaller than the smallest curls.", "Large whirls break up until friction stops it. With a larger R that goes on to much smaller sizes.", "The number of boxes grows even faster than R itself. So one guesses an average for the small curls."],
        sense: "The guesses are good enough to build planes, and still they are guesses.",
        because: "Double the Reynolds number, and one needs several times as many boxes, and more and shorter steps in time as well.",
      };
    },
    (r) => {
      const [slow, quick] = r.pick([["syrup", "tea"], ["glycerin", "water"], ["honey", "coffee"]] as const);
      return {
        question: `Stir a drop of color into ${slow}, slowly, and then stir back the same way. The drop comes together again. In ${quick} this never works. What is the difference?`,
        right: [`In ${quick} the liquid coasts on, and in ${slow} it does not`, "Far below R = 1 turning the push around turns the whole flow around. With mass in play, the term with v twice does not change its sign."],
        wrong: [[`${capital(slow)} is thicker, so the color cannot spread in it`, "The color was smeared out by the stirring, just as in the other. It is the way back that is different.", "side-effect"], [`In ${quick} one would only have to stir back faster`, "Faster stirring makes more whirls. The whirls of the first stirring do not run backward.", "coasts-on"]],
        solution: [`In ${slow} the Reynolds number is far below 1. What is left of the equation is ∇p = η ∇²v.`, "Turn the push around, and −v fits to −p. So every bit goes back the way it came.", `In ${quick} the number is in the thousands. The term (v · ∇) v has v in it twice, and it keeps its sign when v is turned around.`, "So the flow back is not the flow there in reverse, and the liquid coasts on by itself."],
        sense: "So a film of the first can be run backward and nobody notices. With the second everybody does.",
        because: "Two minus signs make a plus. The mass term does not care which way the liquid runs, so it cannot undo what it has done.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "sliding-layers", name: "Layers that slide over each other",
    spot: "Something slides or turns on a thin film of liquid, and you want the pull, the twist, the heat or the viscosity η.",
    teach: [
      "Put a deck of cards on the table and push the top card slowly to the side. The bottom card stays, the top card goes with your hand, and every card in between slides a little over the one below. A film of oil does the same, only with countless cards.",
      "How hard must you push? That depends on how fast neighbors slide over each other, and not on the whole speed. Say the top moves at 0.2 m/s and the film is 1 mm thick. Then the speed changes by 200 m/s for each meter upward. Make the film half as thick, and it is 400. Each layer pulls with η times this number on every square meter.",
      "Each layer hands on just the pull that it gets, or it would get faster and faster. So the pull is the same in the whole film. If two different liquids lie on top of each other, both feel the same pull, and the runnier one does most of the sliding.",
      "Bend the film around a shaft, and nothing else changes: speed of the skin, divided by the gap, times η, times the area.",
    ],
    plan: [
      "Turn all lengths into meters, above all the thin film.",
      "Slope of the speed: difference of the speeds divided by the thickness.",
      "Times η is the pull on each square meter.",
      "Times the area is the force. Times the distance from the axle is the twist. Times the speed is the heat in each second.",
      "Several films on top of each other share the speed. Films side by side share the force.",
    ],
    say: {
      ask: "Why does a machine run hotter if its oil film gets very thin?",
      points: ["The speed of the shaft stays the same", "It has to change over a shorter distance", "So the layers slide faster over each other and pull harder", "The work against this pull becomes heat"],
      model: "The shaft turns as fast as before, and the sleeve stands still. In a thinner film the speed has to change over a shorter distance, so neighboring layers slide faster over each other. They pull harder, in step with that. The motor must work against this pull, and all of this work ends up as heat in the oil.",
    },
    step: "How sticky is it?",
    before: { lesson: "tensors", what: "a sideways push on each square meter, the stress" },
    make: sliding,
  },
  {
    id: "narrow-tubes", name: "The fourth power of a narrow tube",
    spot: "A liquid is pushed quietly through a tube or a pipe, and the width, the length or the push changes.",
    teach: [
      "Drink water through a normal straw, and then through one of the thin tubes for stirring coffee. The second one is about a third as wide. For the same gulp it takes some eighty times the effort. This is one of the steepest rules you will ever meet in a kitchen.",
      "Two things happen when a tube gets narrower. There is less opening, and that goes with the square of the radius. And everywhere in the tube a wall is closer by, and walls hold the liquid back. So it also runs more slowly, and that goes with the square once more. Half the radius: a quarter of the opening, a quarter of the speed, a sixteenth of the flow.",
      "Inside, the speed is zero at the wall and greatest in the middle, along a parabola: what is lost at the distance r is the share r²/R². Halfway to the wall only a quarter is lost.",
      "If parts of different width lie one after the other, the same amount runs through all of them, and the pushes add up. The narrow part takes nearly all of the push.",
    ],
    see: {
      demo: { plot: "pipe" },
      guess: "The rule under the graph compares with a tube of 5 mm. Set the radius to 2.5 mm, half as much. How many percent will be left? Guess before you look: 50, 25 or less?",
      saw: "Only 6.3 percent, one sixteenth. The curve has become narrower and also lower. The narrower tube loses twice: it has less opening, and what is in it runs more slowly.",
    },
    plan: [
      "Is the width or the radius given? For a comparison both do, for the formula take the radius.",
      "Radius to the fourth, push to the first, length below the line.",
      "Tubes side by side: add the flows. Parts one after the other: add the pushes.",
      "For the speed at some place, take away the share r²/R² of the speed in the middle.",
      "Check that the flow is quiet: ρ V D / η below 2,000.",
    ],
    say: {
      ask: "Why is an artery that has lost only a fifth of its width already a problem?",
      points: ["The flow goes with the fourth power of the width", "0.8 to the fourth is about 0.4", "At the same push less than half the blood gets through", "To keep the flow, the heart must push about two and a half times as hard"],
      model: "A fifth less width sounds harmless. But the flow goes with the fourth power of the width, and 0.8 times itself four times is only about 0.4. The opening is smaller, and the blood that is left runs closer to the walls and is held back more. To send the same amount through, the heart has to push about two and a half times as hard in that place.",
    },
    step: "The fourth power",
    make: narrowPipes,
  },
  {
    id: "soaking-outward", name: "Motion soaks outward like heat",
    spot: "A wall begins to move, or a stream passes a body, and you want to know how far the motion or the turning has got into the fluid.",
    teach: [
      "Put a drop of ink on a paper towel. At first the spot grows quickly, and then more and more slowly. To get twice as far it needs four times as long.",
      "Motion spreads through a still fluid in the same way. The layer at the wall drags the next one along, that one the next, and so on. The farther the motion has got, the gentler is its slope, and the weaker is the pull that carries it on. So the depth grows as the root of the time: depth² = η/ρ × time.",
      "Why η/ρ and not η alone? The pull is set by the stickiness, but it has to get mass moving. Air is fifty times less sticky than water, but it has 800 times less mass. So motion spreads faster in air: 15 mm² per second against 1.",
      "In a stream the turning has only as long as the fluid is beside the body, D/V. A faster stream leaves less time, so the skin is thinner. That is the boundary layer.",
    ],
    see: {
      demo: { plot: "wallskin" },
      guess: "Water, after 5 seconds: read off where the motion has fallen to half of the plate's speed. Then set the time to 20 seconds, four times as long. Will this place be four times as far out?",
      saw: "It moves from 2.1 mm to 4.3 mm, only twice as far. Now go back to 5 seconds and take air, with 15 mm² per second. Half the speed is found at 8.3 mm, almost four times as far as in water after the same time.",
    },
    plan: [
      "What is asked: a depth or a time? Depth goes as the root of time, time as the square of depth.",
      "For two fluids compare η/ρ and not η.",
      "In a stream the time is length divided by speed.",
      "With numbers: depth² = η/ρ × time. In mm² per second it is 1 for water and 15 for air.",
      "At the end take the root, so that mm² become mm.",
    ],
    say: {
      ask: "Air is far less sticky than water. Why does a moving wall set air in motion to a greater depth?",
      points: ["Each layer has to drag the next one along", "A stickier fluid pulls harder", "But the next layer also has mass that must get moving", "Air has 800 times less mass, and that wins"],
      model: "Every layer has to get its neighbor moving. Water pulls about fifty times harder than air. But a layer of water also has some 800 times as much mass to get going. So in water the pull has more trouble with its task. What counts is stickiness divided by density, and that is fifteen times larger for air.",
    },
    step: "How fast do they soak?",
    before: { lesson: "diffusion", what: "why spreading gets on only as the square root of the time" },
    make: soaking,
  },
  {
    id: "one-number", name: "One number decides the picture",
    spot: "Size, speed and fluid are given, and the question is what kind of flow it is, or how a model must be tested.",
    teach: [
      "In every flow two things pull against each other. The mass of the fluid wants to go on as it was. The stickiness wants every bit to move like its neighbors. Think of a crowd in a hall. If everybody runs, it gets wild. If all hold hands, it stays in order.",
      "The Reynolds number compares the two: ρ V D / η. Above the line stands what makes it wild, much mass, high speed, large size. Below the line stands the stickiness. A goldfish has some 10,000, a spoon in honey less than 1.",
      "Another way to read it is as two clocks. The stream needs the time D/V to pass the body. Turning needs the time D² divided by η/ρ to soak through a distance as large as the body. The Reynolds number says how many times longer the second one is. If it is large, the stream is gone long before friction has got anywhere.",
      "Nothing else counts. If two flows of the same shape have the same number, they are the same flow at another scale. So a model that is ten times smaller needs ten times the speed. And its whirls leave a hundred times as often.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "The slider counts powers of ten. Set it to 0.5, then 1.3, then 2, and read what the flow behind the post does. Which of these three pictures would you expect behind a telephone wire in the wind, with a Reynolds number of about 1,300? Then set the slider to 3.1.",
      saw: "At 0.5 the water closes smoothly, at 1.3 two whirls stay, at 2 there is a neat street. At 3.1, which is about 1,300, the wake is wide and ragged. The graph needs no word about the fluid, the size or the speed. The one number is enough.",
    },
    plan: [
      "Turn size and speed into meters and seconds, and take the whole width as size.",
      "R = ρ V D / η. All units must cancel.",
      "Same picture means same R. Write it down for both flows and cross out what is equal.",
      "Lengths go with D, times with D/V, forces with ρ V² D².",
      "Check: smaller model, faster stream. Stickier fluid, smaller R.",
    ],
    say: {
      ask: "Why must a small model of a ship be pulled faster than the real ship, and not slower?",
      points: ["The flow looks the same only if the Reynolds number is the same", "In the same water that means the same speed × size", "The model has less size", "So it needs more speed"],
      model: "I want to see the same whirls around the model as around the ship. For that the balance of mass and stickiness must be the same, and that is the Reynolds number. The water is the same in both cases, so speed times size must be equal. The model is smaller, so it has to go faster by the same factor.",
    },
    step: "One number",
    make: oneNumber,
  },
  {
    id: "only-sticking", name: "When only sticking counts",
    spot: "Something tiny, slow or in a very sticky liquid: fog, dust, bacteria, a ball in honey. The Reynolds number is far below 1.",
    teach: [
      "Imagine you had to swim in a pool full of cold honey. You push, and you move. You stop pushing, and you stop, right there. Nothing glides on. A quick stroke and a slow stroke over the same way bring you equally far. And if you take the stroke back, you are back where you were. That is how water feels for a bacterium.",
      "In this world the drag goes in step with the speed and with the radius: F = 6 π η a v. There is no square in it, for no whirls are made. The 6 π comes from adding up pressure and friction over the skin.",
      "Now let a droplet fall. It gets faster until the drag equals its weight. Make it twice as wide. It weighs 8 times as much, but at the same speed it feels only twice the drag. So it falls 4 times as fast. Fine mist hangs in the air, and drizzle comes down.",
      "Always check at the end that ρ v D / η is really below 1. If it is not, whirls come in, and this rule is no longer true.",
    ],
    plan: [
      "Is R far below 1? Then leave out the mass.",
      "Drag: 6 π η a v, with the radius. Speed and radius come in once each.",
      "Steady sinking: drag = weight, less what the fluid carries.",
      "If only the size changes, the speed goes with the square of the width.",
      "For strokes and stirring: only the way counts, not the time. The way back undoes the way there.",
    ],
    say: {
      ask: "Why can a bacterium not swim by flapping a stiff tail, as a fish does?",
      points: ["For something so small only sticking counts", "Nothing coasts, neither the bacterium nor the water", "The stroke back undoes just what the stroke there has done, fast or slow", "It needs a motion that is not the same backward, such as a corkscrew"],
      model: "A fish throws water back, and the water keeps going. For a bacterium the water stops as soon as the tail does, because friction is so much stronger than anything the mass can do. So the stroke back moves it back by just as much as the stroke there moved it ahead, however quick or slow. It needs a motion that is different backward, and a turning corkscrew is one.",
    },
    step: "A ball in syrup",
    make: onlySticking,
  },
  {
    id: "stream-on-a-post", name: "Drag and tugging in a fast stream",
    spot: "Wind or water pushes on a post, a wire, a cyclist or a mast, or a wire hums. The Reynolds number is large.",
    teach: [
      "Hold your hand out of the window of a car, at 50 km/h and then at 100. The second push is not twice as strong, it is four times. In each second twice as much air comes along, and every kilogram of it arrives twice as fast.",
      "So the push goes as ρ V² times the area that faces the stream. We write it as ½ C ρ V² D L. The number C says how the body deals with the air. A round post has about 1 over a wide range. It is so large because of the wake: high pressure in front, low pressure behind.",
      "C is not a constant of nature. It depends on the Reynolds number. For a smooth round post it drops to a quarter at a few hundred thousand, when the skin gets turbulent and the wake narrows. There the push can fall while the wind grows.",
      "The wake also beats. Whirls leave by turns, left and right, and a whirl leaves the same side again when the stream has moved on by five widths. So the post is tugged there and back 0.2 V/D times a second. That is the hum of a wire.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Set the slider to 5.3, a Reynolds number of about 200,000, and read off C. Now let the wind grow to twice its speed, so that R is 400,000, or 5.6. Will the push on the post be four times as large?",
      saw: "C falls from 1.2 to 0.3. The square of the speed makes the push four times as large, and C makes it four times smaller. So with twice the wind the push is about the same as before. On the way there it first grows, and then, while C drops, it falls although the wind still gets stronger.",
    },
    plan: [
      "Large Reynolds number? Then the drag goes with the square of the speed.",
      "The area is the one that faces the stream: thickness × length.",
      "F = ½ C ρ V² D L, all in meters. Ask whether C changes.",
      "For the hum: f = 0.2 V/D. Thickness in meters.",
      "Watts are force × speed, so they go with the third power of the speed.",
    ],
    say: {
      ask: "Why does it take so much more strength to cycle at 40 km/h than at 20?",
      points: ["The drag of the air goes with the square of the speed", "Twice the speed means four times the drag", "In each second the way is also twice as long", "So the work in each second is about eight times as large"],
      model: "At twice the speed I meet twice as much air in each second, and all of it comes at twice the speed. That makes the drag four times as strong. And in each second I also go twice as far against it. So my legs have to give about eight times as much power for the air. That is why racers ride in the wake of others.",
    },
    step: "What drag is made of",
    before: { lesson: "momentum", what: "force as momentum given in each second" },
    make: onAPost,
  },
  {
    id: "skin-and-wake", name: "The thin skin and the wake", concept: true,
    spot: "The question is where whirls or drag come from, why a shape or a rough skin helps, or why very little friction is not the same as none.",
    teach: [
      "Lie down flat on a windy beach. The wind that tugs at everybody's hat hardly touches your face. Near the sand the air is held back, and right at the grains it stands still. Around a ball, a wing or a post it is the same, only much thinner: within a millimeter or a few centimeters the speed climbs from zero to full. In this thin skin all the turning is made.",
      "What matters is what becomes of this skin. In front it is drawn along by the falling pressure. Behind the thickest place the pressure rises again and pushes against it, like a headwind that gets stronger and stronger. The stream outside is fast enough to get through. The skin is tired from rubbing. It is stopped and even blown back, so it lifts off and rolls out into the stream. There begins the wake.",
      "The wake makes most of the drag of everything that is blunt and fast. So there are two ways to help. Let the pressure rise gently, with a long slim tail. Or feed the skin with fast air, by making it turbulent, as the dimples of a golf ball do.",
      "And with less and less friction? The skin gets thinner, but the water still sticks to the wall. So there is always a skin, it always comes off, and there is always a wake.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Go to 3 on the slider, a Reynolds number of 1,000, and then to 5, which means a hundred times less friction. If little friction were nearly the same as none, C would have to fall toward zero. Does it?",
      saw: "C is about 1 at 1,000 and 1.2 at 100,000. With a hundred times less friction the drag number has not fallen at all. Only beyond 200,000 does it drop to about 0.3, because the skin gets turbulent, and after that it rises again. It never goes to zero.",
    },
    plan: [
      "Begin at the wall: there the fluid has the speed of the wall.",
      "Follow the skin along the body. Where does the pressure rise?",
      "Ask where the skin comes off. That sets the width of the wake.",
      "Wide wake, large drag. Narrow wake, small drag.",
      "Less friction makes the skin thinner, never gone.",
    ],
    say: {
      ask: "If water had a thousand times less friction, would ships glide along almost without drag?",
      points: ["The water would still stick to the hull", "The skin of slowed water would be thinner, but still there", "It would still come off at the stern and make a wake", "The drag of a blunt body would hardly fall"],
      model: "No. The water would still stick to the hull, so there would still be a thin layer in which the speed climbs from zero. It would be about thirty times thinner, but it would still come off where the hull ends, and fill the wake with whirls. A blunt body gets most of its drag from the wake, so that would hardly change. And the waves that a ship makes cost as much as before.",
    },
    step: "The skin comes off",
    make: skinAndWake,
  },
  {
    id: "quiet-or-wild", name: "Quiet, orderly or wild", concept: true,
    spot: "The question is how a flow changes when it gets faster, whether a small disturbance dies out or grows, or what can and cannot be foreseen.",
    teach: [
      "Put a marble into a bowl and nudge it. It comes back. Put it on top of an upturned bowl and nudge it. It is gone. A flow can be like either one. Small disturbances are always there. What matters is whether the flow takes them back or lets them grow.",
      "Friction takes them back. The mass of the moving fluid lets them grow. The Reynolds number says who is stronger. In a pipe the limit is about 2,000. Behind a post there are steps: smooth, two whirls that stay, a street of whirls, and then ragged.",
      "Between two turning cylinders you can work it out. Everything there circles and must be held in by the pressure. If the inner one turns, the fast fluid is inside. A bit that strays outward is too fast for its new place and flies on. So rings appear. If the outer one turns, a bit that strays outward is too slow and falls back. That flow stays quiet.",
      "All of this is in one short equation. But the equation does not tell you by itself which picture comes. People had to look first.",
    ],
    see: {
      demo: { plot: "postdrag" },
      guess: "Move the slider slowly from the left end to the right and watch the words for the flow behind the post. How many different pictures will there be between smooth and wild: none, or several?",
      saw: "Several. Up to about 5 the water closes smoothly, then two whirls stay, from about 50 a neat street leaves, and above a few hundred the wake is ragged. The two whirls and the street are orderly pictures in between. The flow does not switch from smooth to wild in one step.",
    },
    plan: [
      "Work out or guess the Reynolds number.",
      "Compare it with the limits: 2,000 for a pipe, about 5, 50 and a few hundred for a post.",
      "Let a small bit stray in your mind. Does something push it back?",
      "In a circling flow compare speed × distance. If it grows outward, the flow lasts.",
      "Expect a new picture, not only a faster one.",
    ],
    say: {
      ask: "We know the equation of water. Why can nobody work out with it how large the drag of a new car will be?",
      points: ["The equation is short, and nothing seems to be missing", "At a high Reynolds number there are whirls of all sizes that work on each other", "Even the largest computers cannot follow the smallest ones for a whole car", "So people measure in the wind tunnel or use good guesses"],
      model: "The equation tells what happens in the next moment at every place, and as far as we know it is complete. But around a car there are whirls of all sizes, from meters down to a tiny fraction of a millimeter, and they all work on each other. No computer has room for all of them. So one guesses an average for the small ones, and checks it in a wind tunnel.",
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
      solution: ["At the table the oil rests, at the plate it moves at 0.2 m/s. In between is 1 mm, or 0.001 m.", "So the speed changes by 0.2 / 0.001 = 200 m/s for each meter upward.", "Times η that is the pull on each square meter: 0.1 × 200 = 20 Pa.", "The plate has 0.5 m², so the force is 20 × 0.5 = 10 N."],
      sense: "It is the weight of a liter of milk. Without the oil, the scraping of metal on metal would need far more.",
      typed: [
        { value: 0.01, why: "The film is 1 mm thick, and that is 0.001 m. You put in the 1.", mistake: "units-slipped", work: ["0.1 × 0.5 × 0.2 / 1 = 0.01"] },
        { value: 20, why: "That is the pull on one square meter. The plate has only half a square meter.", mistake: "stopped-early", work: ["0.1 × 0.2 / 0.001 = 20 Pa"] },
        { value: 50, why: "You left out the speed. A slow plate is easier to pull than a fast one.", mistake: "one-part-only", work: ["0.1 × 0.5 / 0.001 = 50"] },
        { value: 0.00001, why: "You multiplied by the thickness. A thicker film makes it easier, so the thickness stands below the line.", mistake: "formula-slipped", work: ["0.1 × 0.5 × 0.2 × 0.001 = 0.00001"] },
      ],
    },
    // Fat narrows an artery to half its radius.
    "1m0p0g2": {
      idea: "narrow-tubes", level: 1,
      solution: ["Half the radius leaves a quarter of the opening.", "But the blood that is left also runs closer to the walls. The speed in the middle goes with the square of the radius too, so it is a quarter as well.", "A quarter of the opening times a quarter of the speed is one sixteenth of the flow."],
      sense: "The rule says R⁴: ½ × ½ × ½ × ½ = 1/16. To get the old flow back the heart would have to push sixteen times as hard at this place.",
      options: [{ mistake: "grows-evenly", work: ["Half the radius, half the flow"] }, { mistake: "one-part-only", work: ["½ × ½ = ¼ of the opening"] }, null],
    },
    // After 1 second the motion has soaked 1 mm into the water. After how many seconds 5 mm?
    ciktbu: {
      idea: "soaking-outward", level: 1,
      solution: ["Motion soaks into a fluid as heat soaks into metal. The depth goes as the square root of the time.", "So the time goes as the square of the depth.", "5 mm is five times as deep as 1 mm. That takes 5 × 5 = 25 times as long: 25 s."],
      sense: "For 4 cm it would be 40 × 40 = 1,600 seconds. Over long ways friction alone is very slow.",
      typed: [
        { value: 5, why: "You let the depth grow evenly with the time. The farther it has got, the more slowly it gets on.", mistake: "grows-evenly", work: ["5 × 1 = 5 s"] },
        { value: 2.236, why: "The root is on the wrong side. The depth goes as the root of the time, so the time goes as the square of the depth.", mistake: "formula-slipped", work: ["√5 = 2.24 s"] },
        { value: 24, why: "That is how much longer one has to wait after the first second. The question counts from the beginning.", mistake: "stopped-early", work: ["25 − 1 = 24 s"] },
      ],
    },
    // A model is 1/10 the size of a submarine that goes 2 m/s.
    "16oyg97": {
      idea: "one-number", level: 2,
      solution: ["The flow looks the same if the Reynolds number ρ V D / η is the same.", "The water is the same, so ρ and η drop out. Speed × size must stay the same.", "The model has a tenth of the size. So it needs ten times the speed: 20 m/s."],
      sense: "That is 72 km/h under water, hard to do. That is why some test channels use very cold or compressed air instead.",
      typed: [
        { value: 0.2, why: "A small model seems to ask for a small speed. But what the size loses, the speed must gain.", mistake: "formula-slipped", work: ["2 / 10 = 0.2 m/s"] },
        { value: 2, why: "At the same speed the small model has a Reynolds number ten times smaller. Then the flow looks different.", mistake: "one-part-only", work: ["The same water, the same 2 m/s"] },
        { value: 200, why: "You used the factor 10 twice. Speed and size stand side by side in R, each of them once.", mistake: "formula-slipped", work: ["2 × 10 × 10 = 200 m/s"] },
      ],
    },
    // A tiny swimmer flaps its stiff tail quickly to the left and slowly back to the right.
    uszi1a: {
      idea: "only-sticking", level: 2,
      solution: ["For something so small the Reynolds number is far below 1. Only sticking counts, and nothing coasts.", "The drag goes in step with the speed. A stroke that is three times as quick pushes three times as hard, but only for a third of the time.", "So a stroke moves the body by a way that depends only on the way of the tail.", "The slow stroke takes the tail back over the same way. So it takes the body back too, and it is where it began."],
      sense: "Think of moving your arm in cold honey. Quick or slow, going back undoes going there.",
      options: [{ mistake: "coasts-on", work: ["A harder push brings it farther"] }, null, { mistake: "coasts-on", work: ["Something small swims as we do, only less far"] }],
    },
    // A fog droplet falls at 1.2 cm/s. How fast does one three times as wide fall?
    "8dt641": {
      idea: "only-sticking", level: 2,
      solution: ["A droplet falls steadily when the drag equals its weight.", "Three times as wide means 3 × 3 × 3 = 27 times the volume, so 27 times the weight.", "The drag 6 π η a v goes with the radius. At the same speed it is 3 times as large.", "So the speed must be 27 / 3 = 9 times as large: 9 × 1.2 = 10.8 cm/s."],
      sense: "Fine mist hangs in the air and drizzle comes down. In general the speed goes with the square of the width.",
      typed: [
        { value: 3.6, why: "You let the speed go evenly with the width. The weight goes with the third power and the drag with the first, so the speed goes with the square.", mistake: "grows-evenly", work: ["3 × 1.2 = 3.6 cm/s"] },
        { value: 32.4, why: "You counted only the weight. A wider droplet also feels more drag.", mistake: "one-part-only", work: ["27 × 1.2 = 32.4 cm/s"] },
        { value: 1.2, why: "Without air all things fall alike. Here the air holds them back, and for a small droplet the drag is large compared with its weight.", mistake: "one-part-only", work: ["All things fall alike, so 1.2 cm/s"] },
        { value: 2.078, why: "You weighed 27 against a drag that goes with the square of width and speed. That is the rule for large things. A droplet of fog only sticks.", mistake: "wrong-drag-rule", work: ["27 / 9 = 3, and √3 × 1.2 = 2.08 cm/s"] },
      ],
    },
    // What happens to the flow behind a post as the speed goes up?
    b8hv2f: {
      idea: "quiet-or-wild", level: 1,
      solution: ["More speed means a larger Reynolds number.", "Below about 5 friction rules, and the water closes smoothly behind the post.", "From about 5 to 50 two whirls sit behind it. Above 50 they leave by turns and make a street.", "Above a few hundred the street gets ragged, and in the end there is chaos."],
      sense: "It is one and the same equation all the time, with one number turned up.",
      options: [null, { mistake: "only-faster", work: ["More speed, the same picture"] }, { mistake: "one-switch", work: ["Smooth, and then wild"] }],
    },
    // A telephone wire 4 mm thick in a wind of 10 m/s.
    "1mjoqac": {
      idea: "stream-on-a-post", level: 1,
      solution: ["A whirl leaves the same side again each time the wind has moved on by five widths of the wire.", "Five widths are 5 × 0.004 = 0.02 m.", "At 10 m/s that takes 0.002 s.", "So it happens 1 / 0.002 = 500 times a second. The formula 0.2 V/D says the same."],
      sense: "500 Hz is in the middle of what we hear, a bit above the note that an orchestra tunes to.",
      typed: [
        { value: 0.5, why: "4 mm is 0.004 m. You put in the 4.", mistake: "units-slipped", work: ["0.2 × 10 / 4 = 0.5"] },
        { value: 2500, why: "The 0.2 is missing. The wind moves on by five widths between two whirls from the same side, not by one.", mistake: "formula-slipped", work: ["10 / 0.004 = 2,500"] },
        { value: 1000, why: "You counted the whirls of both sides. One tug there and one back make one time.", mistake: "one-part-only", work: ["2 × 500 = 1,000"] },
      ],
    },
    // Wind at 20 m/s hits a flagpole 0.1 m thick and 5 m tall.
    "1wolvl5": {
      idea: "stream-on-a-post", level: 1,
      solution: ["A stream that is stopped makes the pressure ½ ρ V² = ½ × 1.2 × 20² = 240 Pa.", "The area that faces the wind is 0.1 × 5 = 0.5 m².", "Pressure times area is 240 × 0.5 = 120 N.", "The post feels C = 1.2 times that: 144 N. It is more than 1 because the low pressure behind pulls as well."],
      sense: "That is the weight of 14 kg, on a thin pole. Without friction it would be nothing at all.",
      typed: [
        { value: 288, why: "The ½ got lost. A stream that is stopped makes the pressure ½ ρ V².", mistake: "formula-slipped", work: ["1.2 × 1.2 × 400 × 0.1 × 5 = 288 N"] },
        { value: 7.2, why: "The speed has to be squared. In step with the speed goes only the drag of tiny or very slow things.", mistake: "wrong-drag-rule", work: ["½ × 1.2 × 1.2 × 20 × 0.1 × 5 = 7.2"] },
        { value: 120, why: "You left out the drag number C = 1.2, or the density. Both happen to be 1.2 here, and both belong into the formula.", mistake: "one-part-only", work: ["½ × 1.2 × 400 × 0.1 × 5 = 120 N"] },
        { value: 452.4, why: "You took the whole skin of the pole, once around. What counts is the area that faces the wind.", mistake: "drag-is-rubbing", work: ["π × 0.1 × 5 = 1.57 m²", "288 × 1.57 = 452 N"] },
      ],
    },
    // Why does a golf ball have dimples?
    s5yax1: {
      idea: "skin-and-wake", level: 1,
      solution: ["At the speed of a golf ball most of the drag comes from the wake: high pressure in front, low pressure behind.", "How wide the wake is depends on where the thin skin of slowed air comes off the ball.", "The dimples make this skin turbulent. It then mixes in fast air from outside and holds on longer.", "The wake gets narrower, and the drag is about half that of a smooth ball."],
      sense: "The dimples even add a little rubbing. That costs far less than the wake would.",
      options: [{ mistake: "slips-along", work: ["Rough or smooth, the air should glide past"] }, null, { mistake: "side-effect", work: ["Less stuff, so less weight"] }],
    },
    // A liquid's viscosity is made a thousand times smaller. Is the flow then closer to dry water?
    "1iugtpd": {
      idea: "skin-and-wake", level: 3,
      solution: ["A thousand times less η means a Reynolds number a thousand times larger, for η stands below the line.", "The liquid still sticks to the post. So in a thin skin the speed climbs from zero, and there the turning is made.", "The skin gets thinner, but it still comes off on the rear side.", "With so little friction the whirls in the wake live longer and break up into finer ones. So it gets wilder, not calmer."],
      sense: "In dry water there is no wake at all. Here there is a wild one. So the two do not approach each other.",
      options: [{ mistake: "small-friction", work: ["Hardly any friction is nearly none"] }, { mistake: "formula-slipped", work: ["Less stickiness, so a smaller number"] }, null],
    },
    // Which cylinder should you turn to keep the flow quiet at a high speed?
    "1t4wgau": {
      idea: "quiet-or-wild", level: 2,
      solution: ["Everything between the cylinders goes in circles, so the pressure must hold it in. At each place it does just enough for the speed there.", "Let a bit of fluid stray outward by chance. It keeps speed × distance, so its speed falls only a little.", "If the inner cylinder turns, the bit comes from the fast side. It is too fast for its new place, flies on, and rings appear.", "If the outer cylinder turns, the bit comes from the slow side. It is too slow for its new place and is pushed back. So the flow stays quiet."],
      sense: "In the calculation of η only the sliding counts, so both ways would give the same number, as long as the flow is quiet.",
      options: [null, { mistake: "no-throw", work: ["The inner one is smaller and easier to turn"] }, { mistake: "no-throw", work: ["The layers slide equally fast in both cases"] }],
    },
  },
};
