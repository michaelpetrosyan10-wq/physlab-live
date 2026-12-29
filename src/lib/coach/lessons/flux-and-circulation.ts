/** Outflow and circling: sums along a path, flux, Gauss, growing balls, how heat spreads, circulation, Stokes, and what the edge knows. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num as write, PEOPLE, raised, round } from "../write";

/** Three digits that count, and four from 1,000 up, so that a sum on paper gives what is written: 1,607 and not 1,610. */
const num = (x: number, digits = Math.abs(x) >= 1000 && Math.abs(x) < 1e6 ? 4 : 3) => write(x, digits);
/** "+ 5" or "− 5", for the middle of a line. */
const plus = (n: number, digits?: number) => `${n < 0 ? "−" : "+"} ${num(Math.abs(n), digits)}`;
/** "1 degree", "2.5 degrees". */
const deg = (n: number, digits?: number) => `${num(n, digits)} ${Math.abs(n) === 1 ? "degree" : "degrees"}`;
/** ε₀ with the digits that the questions give, so that everybody gets the same result. */
const EPSILON = 8.85e-12;

const mistakes: Mistake[] = [
  {
    id: "path-matters", habit: "everyday", name: "Let the route decide",
    thinking: "A longer route costs you more steps, more time and more fuel, so it feels like more should add up along it. For your legs, that's true.",
    why: [
      "Take the winding road up a mountain, or take the steep path. Your legs can tell the difference, but the summit is just as high either way. If a detour climbs an extra 50 m, it has to come back down those 50 m too.",
      "Slopes add up to the difference between the two ends. If two routes gave two different results, you could go up by one and down by the other, and end up higher than before at the very same spot.",
    ],
    fix: "First ask whether the field is the slope of something. If it is, look only at the two ends.",
    always: "Adding up slopes gives end minus start, whatever lies between.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one part",
    thinking: "One piece stands out, maybe because the most goes through it or because you worked it out first. The others are quieter, so it's easy to pass them over.",
    why: [
      "If you looked only at the money leaving your bank account, you'd think you were going broke. The pay coming in belongs to the same sum, and one line of the list can't tell you the total.",
      "A box has six sides and a square loop has four. Each of them gets its turn, even if some of them turn out to give zero.",
    ],
    fix: "Sketch the box or the loop and write a number on every side, zeros included. Only then add.",
    always: "Write a number on every side before you add.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of plus and minus",
    thinking: "A flow of 5 looks the same on paper whether it comes in or goes out, or whether you walk with it or against it. The direction is easy to lose, and that's how a sign gets flipped.",
    why: [
      "Say 5 liters flow into a bag each second and 5 flow out. If both counted as plus, you'd think there was a tap of 10 liters in there, when the water is only passing through.",
      "A loop works the same way. If you walk with a steady wind and then back against it, the way back has to take away what you gained going out. Otherwise a steady wind would seem to blow in circles.",
    ],
    fix: "Out is plus and in is minus. On a loop, going with the flow is plus and going against it is minus. Decide this for each side before you calculate.",
    always: "Out is plus, in is minus. With the flow is plus, against it is minus.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it changes in step",
    thinking: "Twice as far, so half as much. Twice as thick, so twice as long. So many things in daily life work that way that it feels like a law.",
    why: [
      "Shine a lamp through a square frame onto a wall 1 m away, then 2 m away. The bright patch gets twice as wide and also twice as high, so the same light has to cover four times the area.",
      "Heat takes its time in a thick slab for two reasons. If it's twice as thick, there's twice as much to warm up, and the slope that drives the heat is only half as steep. Together that makes it four times as long.",
    ],
    fix: "Before you scale anything, find the power in the rule. The skin of a ball grows with r², and the time heat needs grows with the distance squared.",
    always: "Ask for the power first. Skins and spreading times go with the square.",
  },
  {
    id: "wrong-round-measure", habit: "names", name: "Took the wrong circle or ball formula",
    thinking: "There's one formula for the distance around, one for a flat disk, one for a skin and one for the space inside. They all have π and r in them, so it's easy to grab the wrong one.",
    why: [
      "The units tell them apart. 2π r is a length, in meters. π r² and 4π r² are areas, in square meters. (4/3) π r³ is a volume, in cubic meters.",
      "The skin of a ball is exactly four times as large as a flat slice through its middle. You can try it with an orange: peel it, lay the pieces flat, and they fill about four circles as wide as the orange.",
    ],
    fix: "Say what you need: a distance around, a flat area, a skin or a volume. Then take the formula whose unit fits.",
    always: "Distance around 2π r, disk π r², skin of a ball 4π r².",
  },
  {
    id: "passing-is-starting", habit: "names", name: "Took passing through for starting there",
    thinking: "A fast river, a wide opening or a bulging shape catches the eye. When a lot is streaming through a place, it seems that a lot must be coming from there.",
    why: [
      "Stand on a bridge over a big river. An enormous amount of water passes under you, but none of it is made there. Whatever leaves on one side came in on the other.",
      "If you turn or stretch a net bag in the river, the water crosses it in different places. But everything that enters still has to leave, so the total stays zero.",
    ],
    fix: "Don't ask how much passes through. Ask how much more goes out than comes in.",
    always: "Out minus in tells you what starts there, not how much passes.",
  },
  {
    id: "always-cancels", habit: "limits", name: "Expected everything to cancel",
    thinking: "So much cancels in this lesson, like the flow through a bag in a river or around a loop in an even wind. So zero looks like a safe answer whenever nothing special seems to be going on.",
    why: [
      "A bag in a river gives zero for only one reason: the water leaves just as fast as it came in. If it's faster where it leaves, more goes out than comes in.",
      "Walk 10 m with a wind of 3 m/s, then 10 m back where the wind against you is only 2 m/s. You gain 30 and lose 20, so 10 is left over, even though all the air is moving in straight lines.",
    ],
    fix: "Work out both sides with their own numbers. They only cancel if they're equal.",
    always: "It cancels only if both sides are equal, so check both.",
  },
  {
    id: "round-means-curl", habit: "picture", name: "Took every bend for curl",
    thinking: "When water moves in a curve or belongs to a whirlpool, it seems that something must be going around at every spot in it. The picture of a whirlpool is hard to shake off.",
    why: [
      "Think of a car on a big Ferris wheel. It carries you around in a great circle, but your head points up the whole time. Going around something and turning yourself are two different things.",
      "Outside the core of a whirlpool, the water nearer the middle is faster, which would turn a tiny wheel one way. The bend of the path would turn it the other way, just as strongly, so the wheel doesn't turn. That's why a loop that leaves out the core collects as much minus as plus.",
    ],
    fix: "Draw the loop and ask what's inside it. If the core isn't in there, the curl inside is zero, and so is the circulation.",
    always: "Don't ask \"does it bend?\" Ask \"is there curl inside my loop?\"",
  },
  {
    id: "larger-sheet", habit: "part", name: "More area, so more goes through",
    thinking: "A larger net catches more fish, and a larger window lets in more light. So it makes sense to expect more to go through the larger surface.",
    why: [
      "Hold a hoop in a river, first with a flat net on it and then with a deep bag. All the water that goes through the hoop goes through the net either way. The bag has much more cloth, but its sides lie nearly along the flow, so little goes through each patch.",
      "This works for anything that doesn't start or end between the two surfaces. It's true of water, of a curl and of a magnetic field.",
    ],
    fix: "Ask whether anything starts or ends between the two surfaces. If not, the same amount goes through both.",
    always: "With the same rim and no source in between, the flux is the same.",
  },
  {
    id: "open-or-closed", habit: "names", name: "Mixed up open and closed surfaces",
    thinking: "You remembered that a closed surface gives zero, and this surface is curved. It's easy to take curved and closed for the same thing.",
    why: [
      "A bowl is curved, but it has a rim, so an ant can walk from the inside over the edge to the outside. A ball has no rim, and an ant inside would never get out. That's what closed means.",
      "The flux of a curl through a sheet is the circulation around its rim. With no rim there's nothing to walk around, so the flux is zero. But as long as there's a rim, it can be anything.",
    ],
    fix: "Look for a rim. If there is one, the surface is open, and Stokes's theorem is the rule to use.",
    always: "If it has a rim, it isn't closed.",
  },
  {
    id: "too-small-to-count", habit: "adding", name: "Too small to count",
    thinking: "Each piece is so tiny that it seems safe to drop it. In many estimates, that's exactly what we do.",
    why: [
      "A drop of water is tiny too, but enough of them fill a bathtub. When you cut something into more and more pieces, each one gets smaller, but there are also more of them.",
      "You can drop something only if it cancels, or if all the pieces together still shrink to nothing. It isn't enough that each one is small.",
    ],
    fix: "Ask how many there are, because small times many can be anything.",
    always: "Small, but how many? Multiply before you drop it.",
  },
  {
    id: "imagined-wall", habit: "picture", name: "Took an imagined box for a real one",
    thinking: "In the drawing the box has lines around it, and lines look like walls. So it seems that nothing can get through them.",
    why: [
      "The border of a country is a line on a map too, and the wind blows right across it. We only imagine the box so that we can count what crosses it.",
      "If the box were real, it would get in the way of the flow. Then our count would tell us about the box and not about the water.",
    ],
    fix: "Think of the box as lines drawn on a photograph. Everything passes through them freely, and all we do is count.",
    always: "The box is only imagined. Everything passes through, and we count.",
  },
  {
    id: "fan-forgotten", habit: "picture", name: "Forgot that the arrows fan out",
    thinking: "You looked at how the speed changes as you go outward. In a straight pipe that's all there is, and there you'd be right.",
    why: [
      "Spread the fingers of one hand. Near the palm they touch, but at the tips there are wide gaps, even though every finger is straight. Straight streams that fan out from a point do the same, so to close the gaps you'd need more of them farther out.",
      "The distance around a circle grows with r, and the skin of a ball with r². So even at a steady speed, more goes out through the outer one than comes in through the inner one.",
    ],
    fix: "Follow what crosses the whole circle or the whole ball. That's r v on a flat plate and r² v in space, and its slope is what you need.",
    always: "In round flows, follow r v or r² v, never v alone.",
  },
  {
    id: "rule-without-if", habit: "limits", name: "Used a rule outside its limits",
    thinking: "The rule itself is right, and you've seen it work. What's easy to lose is the short condition that came with it, about when it holds.",
    why: [
      "\"No curl means it's a gradient\" was shown with loops that you can fill with a sheet. You can't fill a loop around the core of a whirlpool without hitting the core, so the rule doesn't apply there. Nothing is wrong with the rule. It was used outside its limits.",
      "You do this right every day without thinking. \"Green means go\" is a good rule, but nobody steps into the street when a fire engine comes around the corner.",
    ],
    fix: "Say the condition along with the rule: for loops you can fill, for every volume, for the same κ everywhere.",
    always: "Never say the rule without its \"if\".",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. It's a number from the middle of the calculation, but after some work it can easily feel like the end.",
    why: [
      "The unit gives it away. Square meters aren't watts per square meter yet, a slope isn't a flow yet, and the amount for one cubic meter isn't the amount for the whole box yet.",
      "You can also test it by changing the question. If the body were ten times as large, should the answer change? If your number doesn't notice, a step is missing.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers, but one of them ended up on the wrong side of the fraction. With all these squares and π's around, that happens easily.",
    why: [
      "Make one number huge and see what happens. Very far from a heater, hardly any heat can arrive. If your formula gives more and more, it's upside down.",
      "Or take a material where heat spreads very quickly, with a large D. It has to need less time, not more, so D must be on the bottom.",
    ],
    fix: "Say it in words first: if there's more of this, should there be more or less of that? Then check that your formula does the same.",
    always: "Make one number huge, and see if the answer moves the right way.",
  },
];

type V = readonly [number, number, number];
type Flow = (x: number, y: number, z: number) => V;
/** A number inside a product: 3, but (−3). */
const p = (n: number, digits?: number) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
/** 3 and "x", −1 and "y" become "3x − y". What is zero is left out. */
const terms = (...list: [number, string][]) => list.filter(([n]) => n !== 0).map(([n, letter], i) => `${n < 0 ? (i ? "− " : "−") : i ? "+ " : ""}${letter && Math.abs(n) === 1 ? "" : num(Math.abs(n))}${letter}`).join(" ") || "0";
/** 6, −4, 3 become "6 − 4 + 3". */
const chain = (list: readonly number[]) => list.map((n, i) => (i ? plus(n) : num(n))).join(" ");
const PI = Math.PI;
const near = (n: number) => Math.round(n * 1e6) / 1e6;

/** What leaves through the six sides of a box, each side cut into 20 × 20 patches. */
const outOfBox = (v: Flow, [x1, y1, z1]: V, [x2, y2, z2]: V) => {
  let sum = 0;
  for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) {
    const [s, t] = [(i + 0.5) / 20, (j + 0.5) / 20], [x, y, z] = [x1 + s * (x2 - x1), y1 + s * (y2 - y1), z1 + t * (z2 - z1)], w = y1 + t * (y2 - y1);
    sum += ((v(x2, y, z)[0] - v(x1, y, z)[0]) * (y2 - y1) * (z2 - z1) + (v(x, y2, z)[1] - v(x, y1, z)[1]) * (x2 - x1) * (z2 - z1) + (v(x, w, z2)[2] - v(x, w, z1)[2]) * (x2 - x1) * (y2 - y1)) / 400;
  }
  return sum;
};
/** Walks once around through these corners in small steps and adds up the part of the flow along each step. */
const roundTrip = (v: (x: number, y: number) => readonly [number, number], corners: readonly (readonly [number, number])[], steps = 200) => {
  let sum = 0;
  corners.forEach(([x1, y1], i) => {
    const [x2, y2] = corners[(i + 1) % corners.length], [dx, dy] = [(x2 - x1) / steps, (y2 - y1) / steps];
    for (let n = 0; n < steps; n++) { const [vx, vy] = v(x1 + (n + 0.5) * dx, y1 + (n + 0.5) * dy); sum += vx * dx + vy * dy; }
  });
  return sum;
};
/** The corners of a circle, so many that nobody can tell. */
const circle = (r: number, count = 720): [number, number][] => Array.from({ length: count }, (_, i) => [r * Math.cos((2 * PI * i) / count), r * Math.sin((2 * PI * i) / count)]);

type Slip = { value: number; why: string; mistake: string; work?: string[] };
/** The number pad of a phone has no minus sign. So only an answer above zero is typed. */
function asked(r: Random, unit: string, hint: string, right: { value: number; why: string }, wrong: Slip[], typed = 0.6): Pick<Made, "right" | "wrong" | "typed"> {
  const text = (n: number) => (unit === "1/s" ? `${num(n)} per second` : `${num(n)}${unit === "°" || !unit ? "" : " "}${unit}`);
  if (right.value > 0 && r.chance(typed)) return { right, wrong, typed: { unit, hint } };
  return { right: { ...right, text: text(right.value) }, wrong: wrong.map((w) => ({ ...w, text: text(w.value) })) };
}

const ideas: Idea[] = [
  {
    id: "along-a-path", name: "Slopes along a path add up to the difference",
    spot: "You go from one place to another where something like height, temperature or voltage changes along the way, and you need to add up the rises and drops.",
    teach: [
      "Think of an elevator on a busy day. It starts on floor 3, goes up 5 floors, down 2, up 4 and down 7. Where is it now? Add up the rides: 5 − 2 + 4 − 7 = 0, so it's back on floor 3. You don't need to know where it stopped or how long it took, because the rides always add up to the last floor minus the first.",
      "A path through a field works the same way. For each piece, multiply the slope along the piece by its length. That's one ride. All the rides together give the value at the end minus the value at the start. In the sum ∫ ∇ψ · ds every place in the middle drops out, because one step ends where the next one begins.",
      "Watch the words \"along the piece\". If you walk around a hill at the same height, the ground may be steep, but you're not climbing, so that piece counts as zero. The dot in ∇ψ · ds takes care of that.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "One curve is the height of a hill and the other is its slope, along a path of 10 km. Add up slope times distance from the left edge to the top at 5 km. What should come out if the hill has a height of 1? And what about the whole path, to the right edge? Then make the hill narrower. Does the sum up to the top grow, because it's steeper?",
      saw: "Up to the top the sum is 1, the height of the top minus the height at the edge. Over the whole path it's 0, because the downhill side takes everything back. A narrower hill is steeper, but the climb is also shorter, so the area under the slope stays the same. Only the two ends count.",
    },
    plan: [
      "Is the field the slope of something? Then only the two ends count.",
      "Cut the path into pieces with one slope each.",
      "For each piece, multiply the slope along the path by the length, and keep the sign. A level piece gives zero.",
      "Add the pieces. The sum is the end minus the start.",
      "If the path is closed, the slopes have to add up to zero.",
    ],
    say: {
      ask: "Two hikers go from the same hut to the same summit, one by the steep path and one by the long road. If you count every rise as plus and every drop as minus, who climbs more?",
      points: ["Each step adds a small rise or drop", "Each step ends where the next one starts", "So only the summit and the hut are left", "Both get the same sum"],
      model: "They climb the same. Each step adds a small rise or takes away a small drop, and it ends where the next one starts. So all the heights in between cancel, and only the summit minus the hut is left. The long road has more pieces, but more of them go down again. If the two sums were different, the summit would have to have two heights.",
    },
    step: "Adding up slopes along a path",
    before: { lesson: "conservative-forces", what: "why the work done by gravity doesn't depend on the route" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [tell, unit, slopes, lengths, per, last] = r.pick([
          [(who: string) => `${who} carries a thermometer through a hall.`, "°", [-1.5, -1, -0.5, 0, 0.5, 1, 2], [2, 3, 4, 5, 6], "degrees per meter", "How much warmer is the end than the start? (A negative number means colder.)"],
          [(who: string) => `${who} rides along a hilly road.`, "m", [-60, -40, -20, 0, 20, 30, 50], [1, 2, 3, 4, 5], "meters per kilometer", "How much higher is the end than the start? (A negative number means lower.)"],
          [(who: string) => `${who} carries a voltmeter along a path through an electric field.`, "V", [-20, -10, -5, 0, 5, 10, 30], [1, 2, 3, 4], "volts per meter", "How much higher is the voltage at the end than at the start? (A negative number means lower.)"],
        ] as const);
        const s: number[] = [0, 0, 0].map(() => r.pick(slopes)), l: number[] = [0, 0, 0].map(() => r.pick(lengths)), parts = s.map((n, i) => near(n * l[i])), value = near(parts.reduce((a, b) => a + b, 0)), far = unit === "m" ? "km" : "m";
        if (value === 0 || new Set(s).size < 3 || !s.some((n) => n < 0)) return null;
        const piece = (i: number) => (s[i] === 0 ? `${l[i]} ${far} with no slope` : `${l[i]} ${far} with a slope of ${num(s[i])} ${Math.abs(s[i]) === 1 ? per.replace("s per", " per") : per}`), plain = parts.reduce((a, b) => a + Math.abs(b), 0);
        return {
          question: `${tell(r.pick(PEOPLE))} The path has three pieces: ${piece(0)}, ${piece(1)} and ${piece(2)}. ${last}`,
          ...asked(r, unit, "For each piece, multiply the slope along the path by the length. Then add them up, keeping the signs.", { value, why: `${s.map((n, i) => `${p(n)} × ${l[i]}`).join(" + ")} = ${chain(parts)} = ${num(value)}.` }, [
            { value: plain, why: "Where the slope is negative you're going down, so that piece has to be subtracted.", mistake: "lost-direction", work: [`${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(plain)}`] },
            { value: near(s.reduce((a, b) => a + b, 0)), why: "You added the slopes. A slope is the change over one unit of distance, so you need to multiply each one by the length of its piece.", mistake: "stopped-early", work: [`${chain(s)} = ${num(near(s.reduce((a, b) => a + b, 0)))}`] },
            { value: parts[0], why: "That's only the first piece. There are two more after it.", mistake: "one-side-only", work: [`${p(s[0])} × ${l[0]} = ${num(parts[0])}`] },
          ]),
          solution: [`Multiply slope by length for each piece: ${s.map((n, i) => `${p(n)} × ${l[i]} = ${num(parts[i])}`).join(", ")}.`, `Add them up: ${chain(parts)} = ${num(value)}${unit === "°" ? "°" : ` ${unit}`}.`],
          sense: "Any other route between the same two places would give the same result.",
          proof: () => { let at = 100; s.forEach((n, i) => { for (let q = 0; q < l[i] * 100; q++) at += n / 100; }); return at - 100; },
        };
      }
      if (level === 2) {
        const warm = r.chance(0.5), step = warm ? 0.5 : 1, most = warm ? 3 : 6, g = [r.not(-most, most, [0]) * step, r.not(-most, most, [0]) * step] as const, east = r.int(1, 6), north = r.int(1, 6), back = r.int(1, 4), one = g[0] * east, two = g[1] * north, three = -g[0] * back, value = one + two + three, go = (n: number, way: string) => `${n > 0 ? "rises" : "falls"} by ${many(Math.abs(n), way)}`;
        const [field, unit, name] = warm ? ["temperature", "°", "degree"] : ["voltage", "V", "volt"];
        if (value === 0 || back === east) return null;
        return {
          question: `Everywhere in a room, the ${field} ${go(g[0], name)} for each meter east and ${go(g[1], name)} for each meter north. You walk ${east} m east, then ${north} m north, then ${back} m back west. How much higher is the ${field} where you end up than where you started? (A negative number means lower.)`,
          ...asked(r, unit, "For each of the three pieces, multiply the slope along your step by its length. When you go west, the slope to the east changes sign.", { value, why: `${num(one)} ${plus(two)} ${plus(three)} = ${num(value)}. Or look at the ends: you're ${east - back === 0 ? "" : `${Math.abs(east - back)} m ${east > back ? "east" : "west"} and `}${north} m north of the start.` }, [
            { value: one + two - three, why: "Going west, you walk against the direction of the first slope, so this piece counts with the opposite sign.", mistake: "lost-direction", work: [`${num(one)} ${plus(two)} ${plus(-three)} = ${num(one + two - three)}`] },
            { value: one + two, why: `You left out the walk back west, where the ${field} changes again.`, mistake: "one-side-only", work: [`${num(one)} ${plus(two)} = ${num(one + two)}`] },
            { value: g[0] + g[1], why: "Those are the slopes for a single meter. Multiply each one by its distance.", mistake: "stopped-early", work: [`${num(g[0])} ${plus(g[1])} = ${num(g[0] + g[1])}`] },
          ]),
          solution: [`East: ${p(g[0])} × ${east} = ${num(one)}. North: ${p(g[1])} × ${north} = ${num(two)}.`, `West: in this direction the slope is ${num(-g[0])}, so ${p(-g[0])} × ${back} = ${num(three)}.`, `Add them up: ${num(one)} ${plus(two)} ${plus(three)} = ${num(value)}.`],
          sense: `The direct route to the same spot gives the same number: ${p(g[0])} × ${p(east - back)} + ${p(g[1])} × ${north} = ${num(value)}.`,
          proof: () => { const at = (x: number, y: number) => g[0] * x + g[1] * y; return at(east - back, north) - at(0, 0); },
        };
      }
      if (r.chance(0.5)) {
        const E = r.pick([100, 200, 300, 400, 500, 800]), R = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), value = E * 2 * R;
        return {
          question: `The electric field between two large plates is the same everywhere, ${E} volts per meter, and it points to the right. A small charge is carried along a half circle of radius ${R} m, from its left end to its right end. How many volts does the voltage drop along the way? (E = −∇φ.)`,
          right: { value, why: `Only the two ends count. They're ${num(2 * R)} m apart along the field, so ${E} × ${num(2 * R)} = ${num(value)} V.` },
          wrong: [
            { value: E * PI * R, why: "You used the length of the half circle. Much of that path leads across the field, where the voltage doesn't change.", mistake: "path-matters", work: [`π × ${R} = ${num(PI * R, 4)} m`, `${E} × ${num(PI * R, 4)} = ${num(E * PI * R)} V`] },
            { value: E * R, why: `From the left end to the right end is twice the radius.`, mistake: "one-side-only", work: [`${E} × ${R} = ${num(E * R)} V`] },
            { value: E, why: "That's the drop over a whole meter along the field.", mistake: "stopped-early" },
          ],
          typed: { unit: "V", hint: "E comes from the slopes of the voltage. So does the route matter, or only the two ends?" },
          solution: ["E is minus the gradient of the voltage, so the sum along the path depends only on the two ends.", `So take the easiest route, straight along the field from the left end to the right end. It's 2 × ${R} = ${num(2 * R)} m long.`, `The voltage drops by ${E} volts for each meter: ${E} × ${num(2 * R)} = ${num(value)} V.`],
          sense: "The half circle also carries the charge sideways and back again, but only the forward part counts.",
          // Along the half circle after all, in 20,000 small steps.
          proof: () => { let sum = 0; for (let i = 0; i < 20000; i++) { const t = (PI * (i + 0.5)) / 20000; sum += E * R * Math.sin(t) * (PI / 20000); } return sum; },
        };
      }
      const a = r.pick([1, 2, 3]), b = r.not(-4, 5, [0]), P = [r.int(0, 2), r.int(0, 3)], Q = [r.int(2, 4), r.int(1, 4)], f = (x: number, y: number) => a * x * x * y + b * y, value = f(Q[0], Q[1]) - f(P[0], P[1]), law = terms([a, "x² y"], [b, "y"]);
      if (value === 0 || f(P[0], P[1]) === 0 || Math.abs(value) > 150) return null;
      return {
        question: `At each point, ψ has the value ψ = ${law}. Someone adds up ∇ψ · ds along a winding path from the point (${P.join(", ")}) to the point (${Q.join(", ")}). What do they get?`,
        ...asked(r, "", "You don't know the path, and you don't need it. What do all the small rises add up to?", { value, why: `The sum is ψ(end) − ψ(start) = ${num(f(Q[0], Q[1]))} − ${p(f(P[0], P[1]))} = ${num(value)}.` }, [
          { value: f(Q[0], Q[1]), why: "That's the value at the end. The sum gives the change, so you still have to subtract the value at the start.", mistake: "one-side-only", work: [`ψ(${Q.join(", ")}) = ${num(f(Q[0], Q[1]))}`] },
          { value: -value, why: "You swapped start and end. The sum is the end minus the start.", mistake: "lost-direction", work: [`${num(f(P[0], P[1]))} − ${p(f(Q[0], Q[1]))} = ${num(-value)}`] },
          { value: f(Q[0], Q[1]) + f(P[0], P[1]), why: "You added the two values. A climb is the difference between two heights.", mistake: "lost-direction", work: [`${num(f(Q[0], Q[1]))} + ${p(f(P[0], P[1]))} = ${num(f(Q[0], Q[1]) + f(P[0], P[1]))}`] },
        ], 0.4),
        solution: ["We don't know the path, but we don't have to. For a gradient, the sum depends only on the two ends.", `At the end: ψ = ${terms([a, ""])} × ${Q[0]}² × ${Q[1]} ${b < 0 ? "−" : "+"} ${Math.abs(b)} × ${Q[1]} = ${num(f(Q[0], Q[1]))}.`, `At the start: ψ = ${terms([a, ""])} × ${P[0]}² × ${P[1]} ${b < 0 ? "−" : "+"} ${Math.abs(b)} × ${P[1]} = ${num(f(P[0], P[1]))}.`, `The sum is ${num(f(Q[0], Q[1]))} − ${p(f(P[0], P[1]))} = ${num(value)}.`],
        sense: "Even if the question gave you a particular path, you could still use this shortcut.",
        // Really walk, first along y and then along x, and add up the slopes.
        proof: () => { const [dx, dy] = [(Q[0] - P[0]) / 4000, (Q[1] - P[1]) / 4000]; let sum = 0; for (let i = 0; i < 4000; i++) sum += (a * P[0] ** 2 + b) * dy + 2 * a * (P[0] + (i + 0.5) * dx) * Q[1] * dx; return near(sum); },
      };
    },
  },
  {
    id: "in-and-out", name: "Out minus in",
    spot: "Something flows into a closed space and out of it, and you want to know what starts or ends inside, or how fast the amount in there changes.",
    teach: [
      "A guard stands at every door of a museum and counts. In one hour, 130 people go in and 150 come out. What does that tell you? There are two possibilities. Either there are now 20 fewer people inside, or the number is the same and 20 people got in some other way, through a door without a guard.",
      "That's all there is to flux. Out counts as plus, in counts as minus, and you add over the whole skin. If nothing can pile up inside, the total tells you how strong the tap in there is. If there's no tap, it tells you how fast the amount inside is running down. If both are going on, what comes out is what's made, plus what the inside loses.",
      "The same equation works for water, heat, charge and air, as long as nothing can vanish without leaving. For heat it's ∫ h · n dA = −dQ/dt, and if there's a heater inside, you add its power on the right.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the even stream, where water rushes through the ring all the time. What will the flux out of the ring be? Then choose the tap and put the ring next to it, and after that around it.",
      saw: "In the even stream the flux is 0, because what comes in on the left leaves on the right. Next to the tap it's 0 too, even though water streams through the ring. Around the tap it's 10, and it stays 10 when you make the ring larger. Only what starts inside shows up.",
    },
    plan: [
      "Draw the closed surface and find every place where something crosses it.",
      "Out is plus, in is minus. Add them all up.",
      "Can the amount inside change? If not, the sum is the strength of the source.",
      "If it can, the change is what's made inside minus the flux out.",
      "Watch the units: per second, per minute, per degree.",
    ],
    say: {
      ask: "More water leaves a lake through its outlet than all its streams bring in. What can you conclude?",
      points: ["Out minus in is positive", "Either the lake is losing water", "or there's a source you can't see, like rain or a spring at the bottom", "If the level stays the same, it must be the source"],
      model: "Something has to make up the difference. If the lake's level is sinking, the water comes from the lake itself, and there's no mystery. If the level stays the same, water must be coming in somewhere I haven't counted, like a spring at the bottom, or rain. And the count at the edge tells me exactly how much, without having to dive.",
    },
    step: "Flux, written down",
    before: { lesson: "electromagnetism", what: "flux, the flow out of a closed surface" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [place, unit, flows, thing, f] = r.pick([["A lake stays at the same level", "m³/s", ["a stream", "a second stream", "the outlet"], "springs at its bottom", 1], ["A tank stays exactly full", "L/min", ["a hose", "a thin pipe", "a drain"], "a hidden pipe", 1], ["The air in a hall gets neither denser nor thinner", "m³/s", ["the front door", "a window", "the chimney"], "a fan that blows in air from outside", 0.5], ["The number of cars in a village stays the same", "cars/min", ["the road from the west", "the road from the south", "the road to the north"], "a side road that nobody counted", 1]] as const);
        const a = r.int(2, 14) * f, b = r.int(2, 9) * f, value = r.int(1, 9) * f, out = a + b + value, second = flows[1].replace(/^a /, "the ");
        if (value === 1) return null;
        return {
          question: `${place}. You measure ${num(a)} ${unit} coming in through ${flows[0]}, another ${num(b)} ${unit} coming in through ${flows[1]}, and ${num(out)} ${unit} going out through ${flows[2]}. How much must come from ${thing}, in ${unit}?`,
          right: { value, why: `Out minus in: ${num(out)} − ${num(a)} − ${num(b)} = ${num(value)}. Nothing piles up inside, so that much is still missing from the count.` },
          wrong: [
            { value: out - a, why: `You left out what comes in through ${second}.`, mistake: "one-side-only", work: [`${num(out)} − ${num(a)} = ${num(out - a)}`] },
            { value: out + a + b, why: "You added what comes in to what goes out. In counts as minus.", mistake: "lost-direction", work: [`${num(out)} + ${num(a)} + ${num(b)} = ${num(out + a + b)}`] },
            { value: out, why: "That's everything that leaves. Most of it only passes through.", mistake: "passing-is-starting", work: [`${num(out)} going out`] },
            { value: a + b, why: "That's what comes in at the places you counted. Now compare it with what goes out.", mistake: "stopped-early", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
          ],
          typed: { unit, hint: "Out is plus, in is minus. Count every place where something crosses the edge." },
          solution: [`Coming in: ${num(a)} + ${num(b)} = ${num(a + b)}. Going out: ${num(out)}.`, `The amount inside doesn't change, so the missing part has to make up the difference: ${num(out)} − ${num(a + b)} = ${num(value)} ${unit}.`],
          sense: "You didn't have to look inside. The edge told you.",
          proof: () => solve((s) => { let stock = 1000; for (let t = 0; t < 100; t++) stock += (a + b + s - out) / 100; return stock - 1000; }, 0, 100),
        };
      }
      if (level === 2 && r.chance(0.35)) {
        const [q1, q2] = [r.pick([20, 50, 80, 100, 200, 500]), r.pick([5, 10, 20, 40, 60, 100])], t = r.pick([2, 3, 4, 5, 8, 10]), start = r.pick([50, 100, 200, 400]), up = r.chance(0.5), into = up ? Math.max(q1, q2) : Math.min(q1, q2), out = up ? Math.min(q1, q2) : Math.max(q1, q2), value = start + (into - out) * t;
        if (into === out || value <= 0) return null;
        return {
          question: `A metal ball holds a charge of ${start} μC (millionths of a coulomb). One wire brings in ${into} μC each second, and another carries off ${out} μC each second. How much charge is on the ball ${t} seconds later, in μC?`,
          right: { value, why: `Each second it changes by ${into} − ${out} = ${num(into - out)} μC. After ${t} s it holds ${start} ${plus((into - out) * t)} = ${num(value)} μC.` },
          wrong: [
            { value: Math.abs(into - out) * t, why: `That's only how much it changes. The ball already had ${start} μC.`, mistake: "stopped-early", work: [`${Math.abs(into - out)} × ${t} = ${num(Math.abs(into - out) * t)}`] },
            { value: start - (into - out) * t, why: "You gave the change the wrong sign. What flows onto the ball makes its charge grow.", mistake: "lost-direction", work: [`${start} ${plus(-(into - out) * t)} = ${num(start - (into - out) * t)}`] },
            { value: start + into * t, why: "You left out the wire that carries charge off.", mistake: "one-side-only", work: [`${start} + ${into} × ${t} = ${num(start + into * t)}`] },
            { value: start, why: "The charge would stay the same only if the two currents were equal, and here they aren't.", mistake: "always-cancels" },
          ].filter((w) => w.value > 0),
          typed: { unit: "μC", hint: "Charge can't be created or destroyed. Whatever flows on and doesn't flow off stays on the ball." },
          solution: ["Charge can't be created or destroyed, so the ball keeps the difference between what comes in and what goes out.", `Each second that's ${into} − ${out} = ${num(into - out)} μC.`, `In ${t} seconds that makes ${num((into - out) * t)} μC.`, `Add that to the ${start} μC it started with, and you get ${num(value)} μC.`],
          sense: "This is ∂ρ/∂t = −∇ · j for a whole body: whatever current flows out of it is charge it loses.",
          proof: () => { let q = start; for (let i = 0; i < 1000; i++) { q += (into * t) / 1000; q -= (out * t) / 1000; } return q; },
        };
      }
      if (level === 2) {
        const [thing, C, made, lost, how] = r.pick([["A pot of soup", r.pick([8000, 10000, 12000, 16000]), r.pick([0, 100, 200, 300]), r.pick([400, 500, 600, 800]), "The stove"], ["A closed room full of furniture", r.pick([200000, 300000, 400000, 500000]), r.pick([200, 500, 800, 1500]), r.pick([1000, 1200, 2000, 2400]), "A heater"], ["A water tank", r.pick([400000, 500000, 800000]), r.pick([1000, 2000, 3000]), r.pick([200, 300, 500]), "A heating coil"]] as const);
        const net = made - lost, value = (net * 60) / C;
        if (Math.abs(net) < 100) return null;
        return {
          question: `${thing} loses ${num(lost)} joules of heat each second through its surface. ${how} gives it ${made ? `${num(made)} joules each second` : "nothing, because it's off"}. It takes ${num(C)} joules to warm it by one degree. By how many degrees does its temperature change in one minute? (A negative number means it drops.)`,
          ...asked(r, "°", "First find what comes in each second minus what goes out. Then find the total for a minute, and divide by the joules it takes for each degree.", { value, why: `Each second ${num(made)} − ${num(lost)} = ${num(net)} J, in a minute ${num(net * 60)} J, and ${num(net * 60)} / ${num(C)} = ${num(value)}°.` }, [
            { value: -value, why: `The size is right. ${net < 0 ? "More goes out than comes in, so it must get colder." : "More comes in than goes out, so it must get warmer."}`, mistake: "lost-direction", work: [`${num(lost)} − ${num(made)} = ${num(-net)}`] },
            { value: (-lost * 60) / C, why: made ? "You counted only the heat that's lost. Heat also comes in." : "", mistake: "one-side-only", work: [`−${num(lost)} × 60 / ${num(C)} = ${num((-lost * 60) / C)}`] },
            { value: ((made + lost) * 60) / C, why: "You added what goes out to what comes in. It has to be subtracted.", mistake: "lost-direction", work: [`${num(made)} + ${num(lost)} = ${num(made + lost)}`] },
            { value: net / C, why: "That's the change in one second, and a minute has 60 of them.", mistake: "stopped-early", work: [`${num(net)} / ${num(C)} = ${num(net / C)}`] },
          ].filter((w) => w.why)),
          solution: [`Energy doesn't vanish. Each second ${num(made)} J come in and ${num(lost)} J go out, so the heat inside changes by ${num(net)} J.`, `In 60 seconds that's ${num(net * 60)} J.`, `One degree takes ${num(C)} J, so the temperature changes by ${num(net * 60)} / ${num(C)} = ${deg(value)}.`],
          sense: `${net < 0 ? "It cools" : "It warms up"}, because ${net < 0 ? "more goes out than comes in" : "more comes in than goes out"}.`,
          proof: () => { let T = 50; for (let s = 0; s < 60; s++) { T += made / C; T -= lost / C; } return T - 50; },
        };
      }
      if (r.chance(0.5)) {
        const faces = [r.int(-9, 12), r.int(-9, 12), r.int(-6, 9), r.int(-6, 9), r.int(-5, 8), r.int(-5, 8)].map((n) => n * 10), flux = faces.reduce((a, b) => a + b, 0), value = EPSILON * flux, text = (n: number) => `${num(round(n, 3))} C`, plain = faces.reduce((a, b) => a + Math.abs(b), 0), most = Math.max(...faces);
        if (Math.abs(flux) < 40 || !faces.some((n) => n < 0) || faces.includes(0)) return null;
        return {
          question: `The electric flux out through each of the six sides of a closed box is measured: ${faces.map((n) => num(n)).join(", ")}, in V·m. A negative number means the field goes in. How much charge is in the box? (Flux out = charge inside / ε₀, with ε₀ = 8.85 × 10⁻¹².)`,
          right: { text: text(value), value, why: `All six sides add up to ${num(flux)} V·m, and ε₀ times that is ${num(round(value, 3))} C.` },
          wrong: r.some([
            { text: text(EPSILON * plain), value: EPSILON * plain, why: "Where the field goes in, the side counts as minus. You counted every side as plus.", mistake: "lost-direction", work: [`${faces.map((n) => Math.abs(n)).join(" + ")} = ${num(plain)}`] },
            { text: text(EPSILON * most), value: EPSILON * most, why: "You used only the side with the largest flux. The box has six.", mistake: "one-side-only", work: [`ε₀ × ${num(most)}`] },
            { text: text(flux / EPSILON), value: flux / EPSILON, why: "You divided by ε₀. But if flux = q / ε₀, then q = ε₀ × flux.", mistake: "turned-over", work: [`${num(flux)} / ε₀ = ${num(round(flux / EPSILON, 3))}`] },
            { text: text(-value), value: -value, why: `The size is right. But overall, more field goes ${flux > 0 ? "out than in, which means positive" : "in than out, which means negative"} charge inside.`, mistake: "lost-direction" },
          ], 3),
          solution: [`Add up all six sides with their signs: ${chain(faces)} = ${num(flux)} V·m.`, "By the first law of electricity, this is the charge inside divided by ε₀.", `So q = ε₀ × ${p(flux)} = 8.85 × 10⁻¹² × ${p(flux)} = ${num(round(value, 3))} C.`],
          sense: `${flux < 0 ? "More field goes in than out, so there's negative charge inside." : "More field goes out than in, so there's positive charge inside."} That's about ${num(Math.abs(value) / 1.602e-19 / 1e9, 2)} billion elementary charges.`,
          proof: () => { let q = 0; for (const side of faces) for (let i = 0; i < 100; i++) q += (EPSILON * side) / 100; return q; },
        };
      }
      const [stuff, C] = r.pick([["steel", 3.6e6], ["aluminum", 2.4e6], ["copper", 3.4e6], ["brick", 1.6e6]] as const), edge = r.pick([0.05, 0.1, 0.2]), h = r.pick([200, 500, 800, 1000, 1500, 2000]), made = r.pick([10, 20, 50, 100, 200, 400]), minutes = r.pick([1, 5, 10]);
      const skin = 6 * edge * edge, lost = near(h * skin), net = near(made - lost), need = near(C * edge ** 3), value = (net * minutes * 60) / need, long = minutes === 1 ? "a minute" : `${minutes} minutes`;
      if (Math.abs(net) < 0.15 * lost || Math.abs(value) > 40 || Math.abs(value) < 0.2) return null;
      return {
        question: `A cube of ${stuff} with edges of ${edge} m stands in a cold draft. Each square meter of its skin loses ${num(h)} joules of heat every second, while a heating wire inside gives it ${made} joules a second. It takes ${num(C)} joules to warm one cubic meter of ${stuff} by one degree. If this goes on, by how many degrees does the temperature of the cube change in ${long}? (A negative number means it drops.)`,
        ...asked(r, "°", "Start with the flux out: how many square meters of skin does a cube have? Then compare it with what the wire gives. Last, how much heat does this small cube need for one degree?", { value, why: `The flux out is ${num(h)} × ${num(skin)} = ${num(lost)} J a second, and the wire makes ${made}. So the cube ${net > 0 ? "gains" : "loses"} ${num(Math.abs(net))} J a second. One degree takes ${num(need)} J, so in ${long} that makes ${num(value)}°.` }, [
          { value: ((made - h * edge * edge) * minutes * 60) / need, why: "That's the heat leaving through one side. A cube has six.", mistake: "one-side-only", work: [`${num(h)} × ${num(edge * edge)} = ${num(h * edge * edge)} J/s`, `${made} − ${num(h * edge * edge)} = ${num(made - h * edge * edge)} J/s`] },
          { value: -value, why: net > 0 ? "The size is right. But more is made inside than leaves, so the cube must get warmer." : "The size is right. But more leaves than is made inside, so the cube must get colder.", mistake: "lost-direction", work: [`${num(lost)} − ${made} = ${num(-net)} J/s`] },
          { value: (-lost * minutes * 60) / need, why: "You left out the wire. The cube loses only what the wire doesn't make up for.", mistake: "one-side-only", work: [`−${num(lost)} × ${minutes * 60} / ${num(need)} = ${num((-lost * minutes * 60) / need)}`] },
          { value: net / need, why: `That's the change in one second. The question asks for ${long}.`, mistake: "stopped-early", work: [`${num(net)} / ${num(need)} = ${num(net / need)}`] },
        ]),
        solution: [
          `The skin of the cube is 6 × ${edge} × ${edge} = ${num(skin)} m², so the flux out is ${num(h)} × ${num(skin)} = ${num(lost)} J a second.`,
          `Energy doesn't vanish, so the heat inside changes by what's made minus what goes out. That's ${made} − ${num(lost)} = ${num(net)} J a second.`,
          `In ${long} it adds up to ${num(net)} × ${minutes * 60} = ${num(net * minutes * 60)} J.`,
          `The cube has ${edge} × ${edge} × ${edge} = ${num(edge ** 3)} m³, so one degree takes ${num(C)} × ${num(edge ** 3)} = ${num(need)} J.`,
          `${num(net * minutes * 60)} / ${num(need)} = ${deg(value)}.`,
        ],
        sense: `This is ∫ h · n dA = −dQ/dt with a heater inside. The temperature would hold steady if the wire gave ${num(lost)} J a second.`,
        // Six faces, second by second.
        proof: () => { let T = 40; for (let s = 0; s < minutes * 60; s++) { for (let face = 0; face < 6; face++) T -= (h * edge * edge) / need; T += made / need; } return T - 40; },
      };
    },
  },
  {
    id: "skin-and-inside", name: "The skin knows the sum of the inside",
    spot: "You want the flux out of a box, a ball or an odd shape, and you know the divergence inside or can find it. Or you're asked why the inside walls cancel.",
    teach: [
      "A hundred people stand in a hall and pass coins to their neighbors. Afterward, each of them writes down how many coins they gave away, minus how many they got. Now add up all hundred numbers. A coin that went from Ana to Ben is +1 in Ana's number and −1 in Ben's, so it drops out. All that's left are the coins that went out through the doors, minus any that came in.",
      "Tiny boxes work like those people. The number for each box is its divergence times its volume. Add them all up, and everything that crosses a wall between two boxes drops out, so only the outer skin is left. That's Gauss's theorem, and there's nothing more to it.",
      "So there are two ways to work out a flux. Along the skin, multiply the part of v that points out by the area of each side. Or go inside: take the divergence times the volume if it's the same everywhere, and add it up piece by piece if it isn't. Use the easier way, and check with the other.",
      "If the divergence is the same everywhere, the shape doesn't matter at all. A potato and a cube with the same volume have the same flux.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Spreading and make the ring small. Then make it as large as you can, so it's 7 times as wide and has 49 times the area. What happens to the flow out divided by the area? And what must have happened to the flow out itself?",
      saw: "The number stays 2, so the flow out itself has grown 49 times, just like the area. Every small patch inside the ring adds its share, and the edge shows the sum. Moving the ring changes nothing, because here the divergence is 2 everywhere.",
    },
    plan: [
      "Find the divergence. Is it the same everywhere inside?",
      "If it is, the flux out is the divergence times the volume, whatever the shape.",
      "If it isn't, go along the skin, or add up thin slices.",
      "Along the skin, only the part of v that points straight out counts. Sides that lie along the flow give zero.",
      "Do it the other way too, and compare.",
    ],
    say: {
      ask: "How can the skin of a body know what's going on deep inside, when nobody looks in there?",
      points: ["Cut the body into tiny boxes", "What leaves one box enters the next, so the inside walls cancel", "Whatever starts in a box gets passed on from box to box", "It can only end up at the skin"],
      model: "Imagine the body cut into tiny boxes. If water wells up in one of them, it has to go somewhere, so it's passed on to the next box, and the next, until it gets to the skin. When you add up all the boxes, every inside wall is counted twice, once as out and once as in, so it cancels. That's why the flow through the skin is the sum of everything that starts inside.",
    },
    step: "Gauss's theorem",
    before: { lesson: "fields", what: "how to work out a divergence from the slopes" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [a, b, c] = [r.int(-3, 6), r.int(-3, 6), r.int(-3, 5)], div = a + b + c, V = r.pick([0.2, 0.3, 0.5, 2, 3, 4, 5, 8]), value = near(div * V), body = r.pick(["a net shaped like a potato", "a lumpy net bag", "a wire cage", "a round net", "a net like a fish trap"]), side = Math.cbrt(V);
        if (div === 0 || [a, b, c].includes(0)) return null;
        return {
          question: `A flow has the velocity v = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}), in meters and seconds. Somewhere in it hangs ${body} with a volume of ${V} cubic meters. What is the flux out of it?`,
          ...asked(r, "m³/s", "You couldn't work your way along a skin like that. What does Gauss's theorem let you do instead?", { value, why: `The divergence is ${chain([a, b, c])} = ${num(div)} everywhere, so the flux is ${num(div)} × ${V} = ${num(value)} m³/s, whatever the shape.` }, [
            { value: div, why: "That's the divergence, the outflow from each cubic meter. Multiply it by the volume.", mistake: "stopped-early", work: [`${chain([a, b, c])} = ${num(div)}`] },
            { value: near((Math.abs(a) + Math.abs(b) + Math.abs(c)) * V), why: "At least one minus sign got lost. In that direction, the flow closes in.", mistake: "lost-direction", work: [`${[a, b, c].map((n) => Math.abs(n)).join(" + ")} = ${Math.abs(a) + Math.abs(b) + Math.abs(c)}`] },
            { value: near(a * V), why: "You counted only the flow along x. There's also flow along y and z.", mistake: "one-side-only", work: [`${num(a)} × ${V} = ${num(near(a * V))}`] },
            { value: div / V, why: "You divided by the volume. But a larger body has more sources in it, not fewer.", mistake: "turned-over", work: [`${num(div)} / ${V} = ${num(div / V)}`] },
          ]),
          solution: [`The divergence is ${chain([a, b, c])} = ${num(div)} per second, the same everywhere.`, `By Gauss, the flux out through the skin is the divergence added up over the inside: ${num(div)} × ${V} = ${num(value)} m³/s.`],
          sense: "Any other shape with the same volume, anywhere in this flow, would give the same.",
          // Take a cube with this volume at some odd place and count along its skin.
          proof: () => outOfBox((x, y, z) => [a * x, b * y, c * z], [0.7, -0.4, 1.3], [0.7 + side, -0.4 + side, 1.3 + side]),
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 6, -2, -3]), x1 = r.pick([0.5, 1, 1.5, 2, 3]), long = r.pick([0.5, 1, 2, 3]), wide = r.pick([1, 2, 3]), tall = r.pick([1, 2, 0.5]), x2 = x1 + long, A = wide * tall, value = k * long * A, shift = r.pick([0, 0, 2, 5]), v = (x: number) => k * x + shift, thing = r.pick(["Air", "Gas", "Smoke", "Steam"]);
        if (v(x1) === 0 || v(x2) === 0 || v(x1) * v(x2) < 0 || Math.abs(v(x2)) > 25) return null;
        return {
          question: `${thing} moves along x with v = (${terms([k, "x"], [shift, ""])}, 0, 0), in meters and seconds. A box reaches from x = ${num(x1)} m to x = ${num(x2)} m, and it's ${wide} m wide and ${tall} m high. What is the flux out of it?`,
          ...asked(r, "m³/s", "Only the two sides that face along x count. If v is positive, the flow goes in at the left one and out at the right one.", { value, why: `Skin: ${p(v(x2))} × ${num(A)} − ${p(v(x1))} × ${num(A)} = ${num(value)}. Inside: ${p(k)} × ${num(long * A)} = ${num(value)}.` }, [
            { value: v(x2) * A, why: `That's what goes through the side at x = ${num(x2)}. There's also a flow through the side at x = ${num(x1)}.`, mistake: "one-side-only", work: [`${p(v(x2))} × ${num(A)} = ${num(v(x2) * A)}`] },
            { value: (v(x2) + v(x1)) * A, why: "On one of the two sides it comes in, so that side counts with the opposite sign.", mistake: "lost-direction", work: [`${num(v(x2) * A)} + ${p(v(x1) * A)} = ${num((v(x2) + v(x1)) * A)}`] },
            { value: k, why: "That's the divergence, for one cubic meter. Multiply it by the volume of the box.", mistake: "stopped-early", work: [`slope of vx along x = ${num(k)}`] },
            { value: 0, why: `As much would come in as goes out only if the speed were the same on both sides. But it's ${num(v(x1))} on one and ${num(v(x2))} on the other.`, mistake: "always-cancels" },
          ]),
          solution: [`The side at x = ${num(x2)} has an area of ${num(A)} m², and v is ${num(v(x2))} there. So the outflow is ${p(v(x2))} × ${num(A)} = ${num(v(x2) * A)} m³/s.`, `At x = ${num(x1)}, outward is to the left, so v = ${num(v(x1))} counts with the opposite sign: ${num(-v(x1) * A)}.`, `The other four sides lie along the flow and give nothing. Add it up: ${num(v(x2) * A)} ${plus(-v(x1) * A)} = ${num(value)}.`, `Now the inside: the divergence is ${num(k)} and the volume is ${num(long)} × ${num(A)} = ${num(long * A)} m³, so ${p(k)} × ${num(long * A)} = ${num(value)}.`],
          sense: value > 0 ? `That doesn't mean there's a tap in there. ${thing} can expand, so it may be getting thinner.` : `It's negative, so more comes in than goes out. ${thing} can be squeezed, so it may be getting denser.`,
          proof: () => area(() => k * A, x1, x2, 100),
        };
      }
      if (r.chance(0.5)) {
        const c = r.pick([1, 2, 3, 0.5]), x1 = r.int(0, 3), x2 = x1 + r.int(1, 3), A = r.pick([0.5, 1, 2, 3, 4]), value = c * (x2 * x2 - x1 * x1) * A, long = x2 - x1;
        // Nobody stands in a wind of more than 30 m/s and reads off its speed.
        if (c * x2 * x2 > 30) return null;
        return {
          question: `Air moves along x with v = (${terms([c, "x²"])}, 0, 0), in meters and seconds. A box reaches from x = ${x1} m to x = ${x2} m, and each of its two ends has an area of ${A} square ${A === 1 ? "meter" : "meters"}. What is the flux out of it?`,
          right: { value, why: `Out at x = ${x2}: ${num(c * x2 * x2)} × ${A} = ${num(c * x2 * x2 * A)}. In at x = ${x1}: ${num(c * x1 * x1)} × ${A} = ${num(c * x1 * x1 * A)}. The difference is ${num(value)} m³/s.` },
          wrong: [
            { value: 2 * c * x2 * long * A, why: `You used the divergence at the right end for the whole box. But it's ${terms([2 * c, "x"])}, so it changes from place to place.`, mistake: "one-side-only", work: [`${num(2 * c * x2)} × ${num(long * A)} = ${num(2 * c * x2 * long * A)}`] },
            { value: 2 * c * x1 * long * A, why: `You used the divergence at the left end for the whole box. Farther along, it's larger.`, mistake: "one-side-only", work: [`${num(2 * c * x1)} × ${num(long * A)} = ${num(2 * c * x1 * long * A)}`] },
            { value: c * x2 * x2 * A, why: x1 ? "You left out what comes in at the other end." : "", mistake: "one-side-only", work: [`${num(c * x2 * x2)} × ${A} = ${num(c * x2 * x2 * A)}`] },
            { value: c * long * long * A, why: "You squared the length of the box. But the speeds at the ends go with x², each with its own x.", mistake: "grows-evenly", work: [`${terms([c, ""])} × ${long}² × ${A} = ${num(c * long * long * A)}`] },
            { value: c * (x2 * x2 + x1 * x1) * A, why: "You added what comes in. It has to be subtracted.", mistake: "lost-direction", work: [`${num(c * x2 * x2 * A)} + ${num(c * x1 * x1 * A)}`] },
          ].filter((w) => w.value > 0 && w.why),
          typed: { unit: "m³/s", hint: "The divergence isn't the same everywhere here, so go along the skin. How fast is the air at each of the two ends?" },
          solution: [`Go along the skin. At x = ${x2} the speed is ${terms([c, ""])} × ${x2}² = ${num(c * x2 * x2)} m/s, so the flow out is ${num(c * x2 * x2 * A)} m³/s.`, `At x = ${x1} it's ${num(c * x1 * x1)} m/s, so the flow in is ${num(c * x1 * x1 * A)} m³/s.`, `Out minus in: ${num(value)} m³/s.`, `The inside gives the same: the divergence ${terms([2 * c, "x"])} is ${num(c * (x1 + x2))} on average, and times the volume of ${num(long * A)} m³ that's ${num(value)}.`],
          sense: "A box twice as long wouldn't have twice the flux here, because the sources get stronger farther along.",
          // Add up the divergence over the inside, slice by slice.
          proof: () => area((x) => 2 * c * x * A, x1, x2),
        };
      }
      const h = r.pick([2, 3, 4, 5, 6, 9, 12]), A = r.pick([4, 5, 6, 8, 10, 15, 20, 30]), value = (h * A) / 3, base = r.pick(["a square", "a circle", "a star", "a triangle", "an oval"]);
      return {
        question: `A cone-shaped body has its tip at the center, x = y = z = 0, and widens upward to a flat top at a height of ${h} m. The top is ${base} with an area of ${A} square meters. In the field v = (x, y, z), every arrow points straight away from the center. Use Gauss's theorem to find the volume of the body.`,
        right: { value, why: `The flow only gets out through the top: ${h} × ${A} = ${h * A}. The divergence is 3, so 3 × volume = ${h * A}, and the volume is ${num(value)} m³.` },
        wrong: [
          { value: h * A, why: "That's the flux through the top. Because the divergence is 3, it's three times the volume.", mistake: "stopped-early", work: [`${h} × ${A} = ${h * A}`] },
          { value: 3 * h * A, why: "The 3 went to the wrong side. Flux = 3 × volume, so you have to divide the flux by 3.", mistake: "turned-over", work: [`3 × ${h * A} = ${num(3 * h * A)}`] },
        ],
        typed: { unit: "m³", hint: "Which way do the arrows run along the slanted sides? And how large is the upward part of v on the top, where z is the same everywhere?" },
        solution: ["The arrows point away from the tip, so on the slanted sides they lie along the surface, and nothing goes through.", `On the flat top z is ${h} everywhere, so the upward part of v is ${h}. The flux is ${h} × ${A} = ${h * A}.`, "Inside, the divergence is 1 + 1 + 1 = 3 everywhere, so the flux is 3 times the volume.", `So 3 × volume = ${h * A}, and the volume is ${num(value)} m³.`],
        sense: "That's one third of the base times the height. It works for every pyramid and every cone, and this is why.",
        // Stack thin slices, each a smaller copy of the top.
        proof: () => area((z) => A * (z / h) ** 2, 0, h),
      };
    },
  },
  {
    id: "growing-balls", name: "The same flow through larger and larger balls",
    spot: "Something like heat, light or an electric field spreads evenly in all directions from a small source, and you want to know how strong it is at some distance.",
    teach: [
      "Hang a lamp inside a small paper lantern, and hang that inside a much larger one. All the light passes through the small lantern, and a moment later the same light passes through the large one. Nothing gets lost in between, but the large lantern has more paper, so each piece of it gets less light.",
      "How much less? Make the lantern twice as wide, and its paper is twice as long around and twice as high. That's four times the area, so each patch gets a quarter of the light. At three times the distance it gets a ninth. The skin of a ball is 4π r², so the flow through each square meter is W / (4π r²).",
      "So the square doesn't come from anything special about heat. It comes from the skin of a ball. That's why heat, light, sound, gravity and the field of a charge all fall off the same way, as long as they spread in all directions and nothing is swallowed. If the source is a long pipe and not a point, the skin is a cylinder. That grows only as r, so the flow falls off as 1/r.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "Set the radius of the charged ball to 1. Outside, its field thins out over larger and larger balls, like the heat around a heater. It's 1 at a distance of 1. What will it be at 2, and at 4? Guess first, then read it off.",
      saw: "At 2 it's 0.25 and at 4 it's 0.06. Each time you double the distance, a quarter is left. It doesn't matter whether the charge fills the whole ball or sits only on its surface, because a larger ball around it catches the same flux.",
    },
    plan: [
      "Is the flow steady, and does it spread evenly in all directions? Then the same amount goes through every ball around the source.",
      "Work out the skin of the ball, 4π r². For a long pipe it's 2π r times the length.",
      "Divide the power of the source by this area.",
      "To compare two distances, take their ratio and square it.",
      "Check that it's weaker farther out.",
    ],
    say: {
      ask: "Why is the light of a lamp four times weaker at twice the distance, and not just half as strong?",
      points: ["No light gets lost along the way", "It's spread over the skin of a larger ball", "The skin grows with the square of the distance", "So each square meter gets a quarter"],
      model: "The light isn't used up as it goes out. It only gets spread thinner. At twice the distance it has to cover the skin of a ball that's twice as wide, and that skin is twice as large in one direction and twice as large in the other. That's four times the area for the same light, so each square meter gets a quarter.",
    },
    step: "A heater in the ground",
    before: { lesson: "electromagnetism", what: "how the field of a charge follows from the skin of a ball" },
    make: (r, level): Made | null => {
      const [source, powers, dists] = r.pick([["A small heater buried deep in the ground has been on for a long time. It gives off", [10, 20, 40, 60, 100], [0.2, 0.4, 0.5, 0.8, 1, 2]], ["A bare lamp in the middle of a dark hall gives off", [5, 8, 10, 15, 20], [1, 1.5, 2, 3, 4, 5]], ["A loudspeaker high above a field sends sound evenly in all directions. It gives off", [0.5, 2, 5, 10], [2, 5, 10, 20, 50]], ["A radio beacon in space sends evenly in all directions. It gives off", [50, 100, 200, 500], [10, 20, 50, 100]]] as const);
      const W: number = r.pick(powers), d: number = r.pick(dists), skin = 4 * PI * d * d, value = W / skin;
      /** Cuts the ball into rings and lets each one catch its share. */
      const spread = (power: number, radius: number) => power / area((t) => 2 * PI * radius * Math.sin(t) * radius, 0, PI, 400);
      if (level === 1) return {
        question: `${source} ${num(W)} joules each second. How many joules per second go through each square meter at a distance of ${num(d)} m?`,
        right: { value, why: `The ball around it has a skin of 4π × ${num(d)}² = ${num(skin, 4)} m², and ${num(W)} / ${num(skin, 4)} = ${num(value)} W for each square meter.` },
        wrong: [
          { value: W / (PI * d * d), why: "π r² is a flat disk. The flow goes out in all directions through the whole skin of a ball, and that's 4π r².", mistake: "wrong-round-measure", work: [`${num(W)} / (π × ${num(d)}²) = ${num(W / (PI * d * d))}`] },
          { value: W / (2 * PI * d), why: "2π r is the distance around a circle, in meters. You need an area.", mistake: "wrong-round-measure", work: [`${num(W)} / (2π × ${num(d)}) = ${num(W / (2 * PI * d))}`] },
          { value: W / (4 * PI * d), why: "You didn't square the distance. A skin grows in two directions at once.", mistake: "grows-evenly", work: [`${num(W)} / (4π × ${num(d)}) = ${num(W / (4 * PI * d))}`] },
          { value: W * skin, why: "You multiplied by the area. But the larger the ball, the less is left for each square meter.", mistake: "turned-over", work: [`${num(W)} × ${num(skin, 4)} = ${num(W * skin)}`] },
        ],
        typed: { unit: "W/m²", hint: "All of it goes through the skin of a ball with this radius. How many square meters is that?" },
        solution: [`Every second, all ${num(W)} J go through the skin of a ball with a radius of ${num(d)} m.`, `That skin has an area of 4π × ${num(d)}² = ${num(skin, 4)} m².`, `${num(W)} / ${num(skin, 4)} = ${num(value)} W for each square meter.`],
        sense: `At twice the distance it would be a quarter of that, ${num(value / 4)}.`,
        proof: () => spread(W, d),
      };
      if (level === 2) {
        const near1 = r.pick([1, 2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 1.5, 2.5]), far = near1 * k, h = r.pick([18, 36, 45, 72, 90, 100, 180, 200, 225]), kind = r.int(0, 1), [thing, what2] = r.pick([["A lamp", "light"], ["A campfire", "heat"], ["A siren on a roof", "sound"], ["A small hot stove", "heat"]] as const);
        const small = h / (k * k);
        if (kind === 0) return {
          question: `${thing} sends its ${what2} out evenly in all directions. At ${near1} m, each square meter gets ${h} units of it each second. How many does it get at ${num(far)} m?`,
          right: { value: small, why: `${num(far)} m is ${num(k)} times as far, so the ball has ${num(k)}² = ${num(k * k)} times the skin: ${h} / ${num(k * k)} = ${num(small)}.` },
          wrong: [
            { value: h / k, why: `You divided by ${num(k)}. But the skin of the ball grows in two directions, so ${num(k)} counts twice.`, mistake: "grows-evenly", work: [`${h} / ${num(k)} = ${num(h / k)}`] },
            { value: h / k ** 3, why: "You let it thin out with the volume. The flow goes through the skin, and that grows with the square.", mistake: "wrong-round-measure", work: [`${h} / ${num(k)}³ = ${num(h / k ** 3)}`] },
            { value: h * k * k, why: "It has to be weaker farther away, not stronger.", mistake: "turned-over", work: [`${h} × ${num(k * k)} = ${num(h * k * k)}`] },
          ],
          typed: { unit: "units", hint: "How many times as far is it? And how many times as large is the skin of the ball?" },
          solution: [`${num(far)} / ${near1} = ${num(k)} times as far.`, `The skin of a ball goes with the square of its radius, so it's ${num(k)} × ${num(k)} = ${num(k * k)} times as large.`, `The same ${what2} is spread over it: ${h} / ${num(k * k)} = ${num(small)}.`],
          sense: "Nothing was swallowed along the way. It just got spread thinner.",
          proof: () => spread(h * 4 * PI * near1 * near1, far),
        };
        const [star, dist, light] = r.pick([["The Sun", 1.5e11, 1360], ["The Sun, seen from Mars,", 2.28e11, 590], ["The Sun, seen from Venus,", 1.08e11, 2600], ["The Sun, seen from Jupiter,", 7.78e11, 50.5]] as const), all = light * 4 * PI * dist * dist;
        const text = (n: number) => `${num(round(n, 3))} W`;
        return {
          question: `${star} is ${num(dist)} m away, and each square meter facing it gets ${num(light)} joules of light each second. How much light does the Sun give off in total each second?`,
          right: { text: text(all), value: all, why: `A ball with this radius has a skin of 4π r² = ${num(round(4 * PI * dist * dist, 3))} m², and each square meter of it gets ${num(light)} W.` },
          wrong: r.some([
            { text: text(light * 4 * PI * dist), value: light * 4 * PI * dist, why: "The distance has to be squared, or you don't get an area.", mistake: "grows-evenly", work: [`${num(light)} × 4π r`] },
            { text: text(all * dist / 3), value: (all * dist) / 3, why: "That uses the volume of the ball. The light passes through its skin.", mistake: "wrong-round-measure", work: [`${num(light)} × (4/3) π r³`] },
            { text: text(all * 4), value: all * 4, why: "You used the full width of the ball where the radius belongs. Doubled and then squared, that's four times too much.", mistake: "wrong-round-measure", work: [`${num(light)} × 4π (2 r)²`] },
            { text: text(all / 4), value: all / 4, why: "π r² is a flat disk. The Sun shines in all directions, onto the whole skin of the ball.", mistake: "wrong-round-measure", work: [`${num(light)} × π r²`] },
          ], 3),
          solution: ["All the light goes through the skin of a ball around the Sun with this radius.", `Its skin is 4π × (${num(dist)})² = ${num(round(4 * PI * dist * dist, 3))} m².`, `Each square meter gets ${num(light)} W, so the total is ${num(round(all, 3))} W.`],
          sense: "Whichever planet you use, you get nearly the same power for the Sun. That's a good test of the idea.",
          proof: () => { const radius = dist; return light * area((t) => 2 * PI * radius * Math.sin(t) * radius, 0, PI, 400); },
        };
      }
      if (r.chance(0.5)) {
        const k = r.pick([1, 1.5, 2, 2.5, 3]), P = r.pick([20, 50, 100, 200, 300]), R = r.pick([0.2, 0.25, 0.5, 1, 2]), T0 = r.pick([8, 10, 12]), rise = P / (4 * PI * k * R);
        if (rise > 80 || rise < 0.5) return null;
        return {
          question: `A heater deep in the ground gives off ${P} W and has been on for months. The ground conducts heat with κ = ${k} W per meter and degree, and far away its temperature is ${T0} °C. How warm is it ${R} m from the heater? (There it's W / (4π κ r) warmer than far away.)`,
          right: { value: T0 + rise, why: `It's ${P} / (4π × ${k} × ${R}) = ${deg(rise)} warmer than far away, where it's ${T0} °C.` },
          wrong: [
            { value: T0 + rise / R, why: "You squared the distance. The flow of heat goes with 1/r², but the temperature goes with 1/r, because 1/r is the curve whose slope goes with 1/r².", mistake: "wrong-round-measure", work: [`${P} / (4π × ${k} × ${R}²) = ${num(rise / R)}`] },
            { value: rise, why: `That's how much warmer it is than far away, where it's already ${T0} °C.`, mistake: "stopped-early", work: [`${P} / (4π × ${k} × ${R}) = ${num(rise)}`] },
            { value: T0 + rise * k * k, why: "κ went to the wrong side. In ground that conducts well, the heat gets away easily and the ground stays cooler.", mistake: "turned-over", work: [`${P} × ${k} / (4π × ${R}) = ${num(rise * k * k)}`] },
            { value: T0 + 4 * rise, why: "The 4 is missing. The heat goes through the skin of a ball, 4π r².", mistake: "wrong-round-measure", work: [`${P} / (π × ${k} × ${R}) = ${num(4 * rise)}`] },
          ],
          typed: { unit: "°C", hint: "First work out how much warmer it is. Then add the temperature the ground has anyway." },
          solution: [`At a distance r the heat flow is W / (4π r²), and that's κ times how steeply T falls.`, `The curve with this slope is W / (4π κ r). It tells you how much warmer it is than far away.`, `Here that's ${P} / (4π × ${k} × ${R}) = ${deg(rise)}.`, `Add the ${T0} °C the ground has anyway, and you get ${num(T0 + rise)} °C.`],
          sense: `At twice the distance it's only half as much warmer, ${deg(rise / 2)}. The voltage around a charge falls off the same way.`,
          // Add up the slope from far outside to here, in ever smaller steps on the way in.
          proof: () => { let T: number = T0; const n = 20000; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n / R; T += (P / (4 * PI * k * (1 / u) ** 2)) * (1 / (u * u)) * (1 / R / n); } return T; },
        };
      }
      const [pipe, per, R] = r.pick([["A long hot pipe", r.pick([20, 40, 60, 80, 100]), r.pick([0.1, 0.2, 0.3, 0.5, 1])], ["A long buried power cable", r.pick([10, 20, 30, 50]), r.pick([0.1, 0.2, 0.4, 0.5])], ["A long glowing tube", r.pick([10, 15, 20, 30]), r.pick([0.5, 1, 2, 3])]] as const), value3 = per / (2 * PI * R), noun = pipe.split(" ").at(-1);
      return {
        question: `${pipe} gives off ${per} watts from each meter of its length, evenly in all directions around it. How much goes through each square meter at a distance of ${R} m from it?`,
        right: { value: value3, why: `A cylinder around one meter of it has a skin of 2π × ${R} = ${num(2 * PI * R, 4)} m², and ${per} / ${num(2 * PI * R, 4)} = ${num(value3)} W.` },
        wrong: [
          { value: per / (4 * PI * R * R), why: "That's a ball around a small source. Around something long the flow goes out through a cylinder, and its skin grows only with r.", mistake: "wrong-round-measure", work: [`${per} / (4π × ${R}²) = ${num(per / (4 * PI * R * R))}`] },
          { value: per / (PI * R * R), why: "π r² is the flat end of the cylinder, and nothing flows out there. It all goes out through the curved side.", mistake: "wrong-round-measure", work: [`${per} / (π × ${R}²) = ${num(per / (PI * R * R))}`] },
          { value: per * 2 * PI * R, why: "You multiplied by the area. But the larger the skin, the less goes through each square meter.", mistake: "turned-over", work: [`${per} × ${num(2 * PI * R, 4)} = ${num(per * 2 * PI * R)}`] },
        ],
        typed: { unit: "W/m²", hint: "Put a cylinder around one meter of it. What's the area of its curved side?" },
        solution: [`Put a cylinder of radius r around one meter of the ${noun}. The flow goes straight away from the ${noun}, so all of it leaves through the curved side.`, `Rolled out flat, that side is 2π × ${R} = ${num(2 * PI * R, 4)} m by 1 m.`, `${per} / ${num(2 * PI * R, 4)} = ${num(value3)} W for each square meter.`],
        sense: `At twice the distance it's half, not a quarter, because the cylinder gets wider but not longer.`,
        // Cut the pipe into short pieces, each a small source, and add up the parts that point away from it.
        proof: () => area((s) => ((per / (4 * PI * (R * R + s * s))) * R) / Math.sqrt(R * R + s * s), -400 * R, 400 * R, 40000),
      };
    },
  },
  {
    id: "spreading-slowly", name: "How heat spreads, and how long it takes",
    spot: "Heat, ink or a smell spreads through something, and you want to know how long it takes, how fast a place warms up, or whether it changes at all.",
    teach: [
      "Why does a potato cook so much faster when you cut it in half? Think of the distance to the middle. If it's twice as long, two things get worse. There's twice as much potato to warm up along the way, and the same difference in temperature is stretched over twice the distance. So the slope is half as steep and drives only half the heat each second. Twice the work at half the rate takes four times as long.",
      "So the time goes with the square of the distance, about d² / D. The D belongs to the material. It's large when heat gets through easily and it doesn't take much to warm the stuff up. In square centimeters per second, D is about 1.2 for copper, 0.14 for steel and 0.01 for rock.",
      "What about one small place? If more heat comes in on one side than goes out on the other, it warms up, and if less comes in, it cools. On a straight slope of temperature the two are equal, so nothing changes, even though heat runs through it all the time. Only a bend in the curve makes a difference, and that's what ∂T/∂t = D ∇²T says.",
    ],
    see: {
      demo: { plot: "heatspot" },
      guess: "With D = 1.2, the spot is 1 cm wide at the start, and after 6 seconds it has a spread of 3.9 cm. How long will it take to get about twice as wide as that? Would 12 seconds be enough? Guess, then move the time.",
      saw: "At 12 seconds it's only at 5.5 cm, and it takes 26 seconds to get to 8 cm. Getting twice as wide takes about four times as long. That's why small spots fade quickly and large ones stay around.",
    },
    plan: [
      "Is the question how long it takes? Then the time goes with the distance squared, divided by D.",
      "In the same material, only the ratio of the distances matters. Square it.",
      "In another material, a larger D means less time.",
      "Is the question whether a place changes? Compare what flows in with what flows out.",
      "Watch the units: if D is in square centimeters per second, you need centimeters.",
    ],
    say: {
      ask: "Why is a deep cellar cool in summer, but not freezing in winter?",
      points: ["Heat needs time to get down, and the time goes with the square of the depth", "A few meters of ground take months or even years", "Before the summer's warmth arrives, winter has come", "So down there you only find the average of the year"],
      model: "The ground passes heat on very slowly, and twice the depth takes four times as long. The warmth of summer needs many months to get through a few meters of earth. By then it's winter up above, and the cold is already on its way down behind it. The two mostly cancel each other out, so what's left deep down is the average of the whole year.",
    },
    step: "Why spreading is so slow",
    before: { lesson: "diffusion", what: "why a wandering molecule takes four times as long to get twice as far" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [tell, unit, thing, pairs, times] = r.pick([["Heat takes about TIME to get through a stone slab ONE thick.", "min", "cm", [[1, 1], [2, 4], [2, 5], [3, 10]], [2, 3, 4, 5, 0.5]], ["The middle of a roast ONE thick is done after TIME in the oven.", "min", "cm", [[6, 40], [6, 50], [8, 70], [8, 80]], [0.5, 1.5, 2]], ["A drop of ink takes about TIME to spread ONE through still water.", "h", "mm", [[2, 1], [2, 2], [4, 5]], [2, 3, 4, 5, 0.5]], ["The cold of the night takes about TIME to get through a clay wall ONE thick.", "h", "cm", [[5, 1], [8, 3], [10, 4], [10, 5]], [2, 3, 4, 0.5]], ["After it's poured, a candle ONE thick takes about TIME to harden all the way to the middle.", "min", "cm", [[2, 15], [2, 20], [3, 40], [4, 60]], [2, 3, 4, 0.5]]] as const);
        const [one, t] = r.pick<readonly [number, number]>(pairs), k: number = r.pick(times), other = one * k, value = t * k * k, word = unit === "h" ? (t === 1 ? "hour" : "hours") : t === 1 ? "minute" : "minutes";
        return {
          question: `${tell.replace("TIME", `${t} ${word}`).replace("ONE", `${one} ${thing}`)} How long does it take for ${num(other)} ${thing}, if everything else stays the same?`,
          right: { value, why: `${k === 0.5 ? "Half" : `${num(k)} times`} the distance takes ${num(k)}² = ${num(k * k)} times as long: ${t} × ${num(k * k)} = ${num(value)} ${unit}.` },
          wrong: [
            { value: t * k, why: "You let the time change in step with the distance. But a longer distance takes more to warm up or fill, and the slope gets gentler too, so the factor counts twice.", mistake: "grows-evenly", work: [`${t} × ${num(k)} = ${num(t * k)}`] },
            { value: t / (k * k), why: k > 1 ? "It has to take longer to get farther, not less time." : "A shorter distance has to take less time, not more.", mistake: "turned-over", work: [`${t} / ${num(k * k)} = ${num(t / (k * k))}`] },
          ],
          typed: { unit, hint: "How many times as far is it? The time goes with the square of that." },
          solution: [`${num(other)} ${thing} is ${k === 0.5 ? "half of" : `${num(k)} times`} ${one} ${thing}.`, `The time goes with the distance squared, so it gets multiplied by ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${t} × ${num(k * k)} = ${many(value, unit === "h" ? "hour" : "minute")}.`],
          sense: k > 1 ? `${num(k)} times the distance takes ${num(k * k)} times as long, so the farther heat or ink gets, the more slowly it moves on.` : "Half the distance takes only a quarter of the time. That's why cooks in a hurry cut things small.",
          // Let heat walk in from the surface, slab by slab, and measure how long a slab needs that is k times as thick.
          proof: () => { const wait = (cells: number) => { const T = new Array(cells + 1).fill(0); T[0] = 1; let n = 0; while (T[cells] < 0.5 && n < 1e6) { const old = [...T]; for (let i = 1; i < cells; i++) T[i] = old[i] + 0.25 * (old[i - 1] - 2 * old[i] + old[i + 1]); T[cells] = old[cells] + 0.5 * (old[cells - 1] - old[cells]); n++; } return n; }; const small = k < 1 ? 24 : 12; return (t * wait(small * k)) / wait(small); },
        };
      }
      const MATERIALS = [["copper", 1.2], ["aluminum", 0.97], ["steel", 0.14], ["granite", 0.012], ["brick", 0.005], ["potato", 0.0014], ["still water", 0.0014]] as const;
      if (level === 2) {
        const [stuff, D] = r.pick(MATERIALS), d = D > 0.1 ? r.pick([5, 8, 10, 12, 15, 20, 25, 30]) : D > 0.002 ? r.pick([5, 8, 10, 15, 20, 30, 50]) : r.pick([1, 1.5, 2, 2.5, 3, 4]), seconds = (d * d) / D, [per, unit] = seconds < 300 ? [1, "s"] as const : seconds < 20000 ? [60, "min"] as const : seconds < 400000 ? [3600, "h"] as const : [86400, "days"] as const;
        const show = (n: number) => n / per, value = show(seconds), long = { s: "seconds", min: "minutes", h: "hours", days: "days" }[unit];
        return {
          question: `In ${stuff}, D is about ${D} square centimeters per second. Roughly how many ${long} does it take heat to get ${num(d)} cm far? (Use time ≈ distance² / D.)`,
          right: { value, why: `${num(d)}² / ${D} = ${num(seconds)} seconds${per > 1 ? `, which is ${num(value)} ${long}` : ""}.` },
          wrong: [
            { value: show(d / D), why: "You didn't square the distance. Twice as far takes four times as long, not twice.", mistake: "grows-evenly", work: [`${num(d)} / ${D} = ${num(d / D)} s`] },
            { value: show(d * d * D), why: "You multiplied by D. But where heat spreads easily, it needs less time.", mistake: "turned-over", work: [`${num(d)}² × ${D} = ${num(d * d * D)} s`] },
            ...(per > 1 ? [{ value: seconds, why: `That's in seconds. The question asks for ${long}.`, mistake: "stopped-early", work: [`${num(d)}² / ${D} = ${num(seconds)} s`] }] : [{ value: d * d, why: "That's the square of the distance. You haven't used the material yet.", mistake: "stopped-early", work: [`${num(d)}² = ${num(d * d)}`] }]),
          ],
          typed: { unit, hint: `Square the distance in centimeters, and divide by D.${per > 1 ? ` Then turn the seconds into ${long}.` : ""}` },
          solution: [`Square the distance: ${num(d)}² = ${num(d * d)} square centimeters.`, `Divide by D: ${num(d * d)} / ${D} = ${num(seconds)} seconds.`, ...(per > 1 ? [`One ${{ min: "minute", h: "hour", days: "day" }[unit as "min"]} has ${num(per)} seconds, so that's ${num(value)} ${long}.`] : [`The distance counts twice, so half of it would take only a quarter of the time, ${num(seconds / 4)} seconds.`])],
          sense: "This rule only gives you the rough size. The exact number depends on the shape, and on how much warming you want to wait for.",
          proof: () => solve((t) => Math.sqrt(D * t * per) - d, 1e-6, 1e8),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const thick = r.pick([1, 2, 4, 5, 10]), inn = r.pick([200, 300, 400, 500, 800]), out = r.pick([100, 150, 200, 250, 350, 600]), [stuff, C] = r.pick([["brick", 1.6e6], ["steel", 3.6e6], ["wood", 1e6], ["aluminum", 2.4e6]] as const), net = inn - out, perHour = (net * 3600) / ((C * thick) / 100);
        if (Math.abs(net) < 50 || Math.abs(perHour) > 60) return null;
        return {
          question: `A thin layer of ${stuff} is ${thick} cm thick. Each second, ${inn} joules of heat enter through each square meter on one side, and ${out} leave on the other. It takes ${num(C)} joules to warm one cubic meter of ${stuff} by one degree. If this goes on, by how many degrees does the temperature of the layer change in an hour? (A negative number means it cools.)`,
          ...asked(r, "°", "Take one square meter of the layer. How much heat stays in it each second, and how much material has to share it?", { value: perHour, why: `Each second ${num(Math.abs(net))} J ${net > 0 ? "stay in" : "go missing from"} ${num(thick / 100)} m³, which needs ${num((C * thick) / 100)} J for each degree. In 3,600 s that makes ${num(perHour)}°.` }, [
            { value: (inn * 3600) / ((C * thick) / 100), why: "You counted only the heat that enters. Some of it leaves again on the other side.", mistake: "one-side-only", work: [`${inn} × 3,600 = ${num(inn * 3600)} J`] },
            { value: -perHour, why: net > 0 ? "More comes in than goes out, so it has to get warmer." : "More goes out than comes in, so it has to get colder.", mistake: "lost-direction" },
            { value: (net * 3600) / C, why: `That would be right for a layer 1 m thick. This one has only ${num(thick / 100)} m³ behind each square meter, so there's less material to share the heat.`, mistake: "stopped-early", work: [`${num(net * 3600)} / (${num(C)}) = ${num((net * 3600) / C)}`] },
            { value: 0, why: "Nothing would change if as much went out as comes in. Here the two are different.", mistake: "always-cancels" },
          ]),
          solution: [`Take one square meter of the layer. Each second ${inn} J come in and ${out} J go out, so ${num(Math.abs(net))} J ${net > 0 ? "stay" : "go missing"}.`, `In an hour that's ${num(net)} × 3,600 = ${num(net * 3600)} J.`, `This piece has a volume of ${num(thick / 100)} m³, so one degree takes ${num(C)} × ${num(thick / 100)} = ${num((C * thick) / 100)} J.`, `${num(net * 3600)} / ${num((C * thick) / 100)} = ${deg(perHour)}.`],
          sense: "This is ∂q/∂t = −∇ · h at work. The outflow minus the inflow, divided by the thickness, is the divergence.",
          proof: () => { let T = 20; for (let s = 0; s < 3600; s++) T += (inn - out) / (C * (thick / 100)); return T - 20; },
        };
      }
      if (kind === 1) {
        const [[one, D1], [two, D2]] = r.some(MATERIALS.filter(([, D]) => D > 0.004), 2), k = r.pick([2, 3, 4]), t = r.pick([2, 5, 10, 20, 30]), value = (t * k * k * D1) / D2;
        if (value < 0.05 || value > 100000) return null;
        return {
          question: `You put the end of ${an(one)} rod into a fire, and a place near that end feels it after ${t} seconds. How long does it take in a rod of ${two}, at a place ${k} times as far away? D is ${D1} cm² per second for ${one} and ${D2} for ${two}.`,
          right: { value, why: `The time goes with distance² / D: ${t} × ${k}² × ${D1} / ${D2} = ${num(value)} s.` },
          wrong: [
            { value: (t * k * D1) / D2, why: `You have to square the distance: ${k} times as far takes ${k * k} times as long.`, mistake: "grows-evenly", work: [`${t} × ${k} × ${D1} / ${D2} = ${num((t * k * D1) / D2)} s`] },
            { value: (t * k * k * D2) / D1, why: `You swapped the two D's. Where D is larger, heat needs less time.`, mistake: "turned-over", work: [`${t} × ${k * k} × ${D2} / ${D1} = ${num((t * k * k * D2) / D1)} s`] },
            { value: t * k * k, why: "That would be right in the same material, but here the material changes too.", mistake: "one-side-only", work: [`${t} × ${k * k} = ${t * k * k} s`] },
          ],
          typed: { unit: "s", hint: "Two things change, the distance and D. Take them one at a time." },
          solution: [`First change the distance and keep the material: ${k}² = ${k * k} times as long, so ${t * k * k} s.`, `Now change the material. The time goes with 1 / D, so multiply by ${D1} / ${D2} = ${num(D1 / D2, 4)}.`, `${t * k * k} × ${num(D1 / D2, 4)} = ${num(value)} s.`],
          sense: `${capital(two)} passes heat on more ${D2 < D1 ? "slowly, so it takes even longer" : `quickly, and that ${value < t ? "more than makes up for" : "makes up for part of"} the longer distance`}.`,
          // First find the distance from the time in one rod, then the time from the distance in the other.
          proof: () => { const far = k * solve((d) => (d * d) / D1 - t, 0, 1000); return solve((s) => Math.sqrt(D2 * s) - far, 0, 1e7); },
        };
      }
      const [stuff, D] = r.pick([["dry soil", 0.003], ["wet soil", 0.007], ["rock", 0.01], ["ice", 0.012]] as const), days = r.pick([1, 7, 30, 90, 180, 365]), value = Math.sqrt(D * days * 86400), k = r.pick([2, 3]);
      return {
        question: `In ${stuff}, D is about ${D} square centimeters per second. Roughly how deep does warmth from the surface get in ${days} ${days === 1 ? "day" : "days"}, in centimeters? (1 day has 86,400 seconds.)`,
        right: { value, why: `If time ≈ distance² / D, then distance ≈ √(D × time) = √(${D} × ${num(days * 86400)}) = ${num(value)} cm.` },
        wrong: [
          { value: value * value, why: "That's the square of the distance. You still have to take the root.", mistake: "stopped-early", work: [`${D} × ${num(days * 86400)} = ${num(value * value)}`] },
          { value: Math.sqrt((days * 86400) / D), why: "D went to the wrong side. A large D has to take the heat farther, not less far.", mistake: "turned-over", work: [`√(${num(days * 86400)} / ${D}) = ${num(Math.sqrt((days * 86400) / D))}`] },
          { value: Math.sqrt(D * days), why: "D is given per second, so you first have to turn the days into seconds.", mistake: "stopped-early", work: [`√(${D} × ${days}) = ${num(Math.sqrt(D * days))}`] },
        ],
        typed: { unit: "cm", hint: "Turn the rule around: distance² ≈ D × time. Use seconds." },
        solution: [`Solve time ≈ distance² / D for the distance, and you get distance² ≈ D × time.`, `The time is ${days} × 86,400 = ${num(days * 86400)} seconds.`, `D × time = ${D} × ${num(days * 86400)} = ${num(value * value)} square centimeters, and the root is ${num(value)} cm.`],
        sense: `To get ${k} times as far, it would take ${k * k} times as long, ${num(days * k * k)} days.`,
        proof: () => solve((d) => (d * d) / D - days * 86400, 0, 1e5),
      };
    },
  },
  {
    id: "around-a-loop", name: "Once around the loop",
    spot: "You want a circulation around a square, a rectangle or a circle, in a stream, in a whirlpool or on something that spins. Or you want to find the curl from it.",
    teach: [
      "Two moving walkways run side by side in an airport. You walk in a loop: along the first one, across the hall, back along the second one, and across again. The first one carries you forward at 1 m/s for 50 m, and that counts as 1 × 50. If the second one runs in the same direction, it works against you on the way back and takes away 1 × 50, so nothing is left. If it runs only half as fast, half is left over. That's the circulation: once around, everything that helps you minus everything that holds you back.",
      "Crossing the hall counts as zero, because only the part of the flow along your steps matters.",
      "Now fill the loop with tiny loops. Where two of them touch, you walk once up and once down, so that part cancels. The circulation around the large loop is the sum over all the small ones, and each small one gives its area times the curl there. That's Stokes's theorem.",
      "A solid thing spinning at ω has the speed ω r at a distance r. Around a circle that gives ω r × 2π r. Divide by the area π r², and you're left with 2 ω. So the curl is twice the rate of turning.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "Set the radius of the core to 4 cm. A loop of 4 cm runs right around the edge of the core, and its circulation is 1. Now take a loop of 2 cm, where the water is half as fast. Is the circulation half as large? And what about a loop of 8 cm?",
      saw: "At 2 cm it's only 0.25, because the water is half as fast and the loop is also half as long. Stokes gives the same: the loop holds a quarter of the area, so a quarter of the curl. At 8 cm it's 1, just like at 4 cm. The loop is twice as long but the water is half as fast, and no new curl has come in.",
    },
    plan: [
      "Choose which direction around the loop counts as plus, usually counterclockwise.",
      "For each piece of the loop, multiply the part of the flow along your step by the length. With you is plus, against you is minus, across is zero.",
      "Add them up, once all the way around.",
      "Or use Stokes: curl × area, if the curl is the same everywhere inside.",
      "For something solid spinning at ω, the curl is 2 ω.",
    ],
    say: {
      ask: "A river flows perfectly straight. How can there be a circulation around a loop in it?",
      points: ["The two long sides of the loop lie in water of different speeds", "The water helps you on one side and works against you on the other", "If one side is faster, something is left over", "Nothing has to go around in a circle"],
      model: "Walk around the loop and add up the water along your steps. The side near the middle of the river is in fast water, and the side near the bank is in slow water. One of them carries you forward and the other works against you, but they aren't equally fast, so they don't cancel. Something is left over, even though all the water is flowing straight ahead.",
    },
    step: "Stokes's theorem",
    before: { lesson: "fields", what: "the curl, and what makes a tiny paddle wheel turn" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [stuff, v, R] = r.pick([["Tea in a cup goes around", r.pick([0.1, 0.15, 0.2, 0.3]), r.pick([0.02, 0.03, 0.04])], ["The water above a drain goes around", r.pick([0.1, 0.2, 0.4, 0.5]), r.pick([0.05, 0.1, 0.15])], ["The air in a dust devil goes around", r.pick([5, 8, 10, 12]), r.pick([1, 2, 3, 4])], ["The water in a round pool goes around", r.pick([0.2, 0.3, 0.5]), r.pick([1, 1.5, 2])]] as const), value = v * 2 * PI * R;
          return {
            question: `${stuff} at ${v} m/s on a circle of radius ${R} m. What is the circulation around that circle?`,
            right: { value, why: `The flow runs along the circle all the way, so it's speed × length: ${v} × 2π × ${R} = ${num(value)} m²/s.` },
            wrong: [
              { value: v * PI * R * R, why: "You used the area of the circle. But you're walking along the edge, so what counts is its length, 2π r.", mistake: "wrong-round-measure", work: [`${v} × π × ${R}² = ${num(v * PI * R * R)}`] },
              { value: v * R, why: "That's the speed times just one radius. Once around is 2π times as far.", mistake: "stopped-early", work: [`${v} × ${R} = ${num(v * R)}`] },
              { value: v * PI * R, why: "That's only half of the circle.", mistake: "one-side-only", work: [`${v} × π × ${R} = ${num(v * PI * R)}`] },
            ],
            typed: { unit: "m²/s", hint: "How long is the circle? And how much of the flow runs along your steps?" },
            solution: [`The circle is 2π × ${R} = ${num(2 * PI * R, 4)} m long.`, `The flow is with you at every step, at ${v} m/s. So the circulation is ${v} × ${num(2 * PI * R, 4)} = ${num(value)} m²/s.`],
            sense: "Nothing cancels here, because on this loop you never walk against the flow.",
            proof: () => roundTrip((x, y) => [(-v * y) / R, (v * x) / R], circle(R), 1),
          };
        }
        const south = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), north = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), L = r.pick([2, 3, 4, 5, 10, 20]), W = r.pick([1, 2, 3]), value = near((south - north) * L);
        if (value === 0 || L === W) return null;
        return {
          question: `${r.pick(["A river flows", "The wind blows", "The water in a canal flows"])} straight east. Picture a rectangle in it, ${L} m long from west to east and ${W} m wide. The speed is ${south} m/s along its south side and ${north} m/s along its north side. What is the circulation around it, counterclockwise as seen from above?`,
          ...asked(r, "m²/s", "Counterclockwise, you walk east along the south side and west along the north side. The other two sides lie across the flow.", { value, why: `On the south side ${south} × ${L} = ${num(south * L)} is with you, and on the north side ${num(north * L)} is against you. ${num(south * L)} − ${num(north * L)} = ${num(value)}.` }, [
            { value: near((south + north) * L), why: "On the north side you walk back west, against the flow. That has to be subtracted.", mistake: "lost-direction", work: [`${num(south * L)} + ${num(north * L)} = ${num(near((south + north) * L))}`] },
            { value: 0, why: "It would be zero if both sides had the same speed. Here one of them is faster, so something is left over.", mistake: "always-cancels" },
            { value: -value, why: "That's what you'd get going around clockwise.", mistake: "lost-direction", work: [`${num(north * L)} − ${num(south * L)} = ${num(-value)}`] },
            { value: south * L, why: "That's only the south side. On the north side the flow is against you.", mistake: "one-side-only", work: [`${south} × ${L} = ${num(south * L)}`] },
          ], 0.4),
          solution: [`Going east along the south side, the flow is with you: ${south} × ${L} = ${num(south * L)}.`, `Along the two short sides the flow only crosses your path, so you collect 0.`, `Going west along the north side, it's against you: −${north} × ${L} = ${num(-north * L)}.`, `Add them up: ${num(south * L)} ${plus(-north * L)} = ${num(value)} m²/s.`],
          sense: `${value > 0 ? "It's positive, so a tiny paddle wheel in there would turn counterclockwise." : "It's negative, so a tiny paddle wheel in there would turn clockwise."} But nothing in this stream goes around. It all flows straight.`,
          proof: () => near(roundTrip((_, y) => [south + ((north - south) * y) / W, 0], [[0, 0], [L, 0], [L, W], [0, W]])),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, w, R] = r.pick([["A record", 3.5, r.pick([0.05, 0.1, 0.15])], ["A merry-go-round", r.pick([0.5, 0.8, 1, 1.2]), r.pick([1, 2, 3, 4])], ["The floor of a revolving restaurant", r.pick([0.002, 0.003]), r.pick([5, 8, 10])], ["A pottery wheel", r.pick([10, 15, 20]), r.pick([0.05, 0.1, 0.15])], ["Water in a bucket that's been turning for a while", r.pick([2, 3, 5, 8]), r.pick([0.05, 0.1, 0.12])]] as const), A = PI * R * R, value = 2 * w * A;
          return {
            question: `${thing} turns at ${w} rad/s (radians per second). What is the circulation of the velocity around a circle of radius ${R} m ${thing.startsWith("Water") ? "in" : "on"} it, centered on its axis?`,
            right: { value, why: `The speed there is ${w} × ${R} = ${num(w * R)} m/s, and the circle is 2π × ${R} = ${num(2 * PI * R, 4)} m long. Multiply them, and you get ${num(value)} m²/s.` },
            wrong: [
              { value: w * A, why: "The curl of a spinning body is twice its rate of turning, and you used it only once.", mistake: "stopped-early", work: [`${w} × π × ${R}² = ${num(w * A)}`] },
              { value: w * 2 * PI * R, why: `You used ${w} as the speed, but that's the rate of turning. The speed is ${w} × ${R} m/s.`, mistake: "stopped-early", work: [`${w} × 2π × ${R} = ${num(w * 2 * PI * R)}`] },
              { value: 2 * w, why: "That's the curl, for each square meter. You still have to multiply it by the area of the circle.", mistake: "stopped-early", work: [`2 × ${w} = ${num(2 * w)}`] },
              { value: w * R * PI * R * R, why: "You multiplied the speed by the area. Along a loop, it's the length that counts.", mistake: "wrong-round-measure", work: [`${num(w * R)} × ${num(A, 4)} = ${num(w * R * A)}`] },
            ],
            typed: { unit: "m²/s", hint: "How fast does a point at this distance move? And how long is the circle?" },
            solution: [`A point at a distance of ${R} m moves at ${w} × ${R} = ${num(w * R, 4)} m/s, along the circle.`, `The circle is 2π × ${R} = ${num(2 * PI * R, 4)} m long, so the circulation is ${num(w * R, 4)} × ${num(2 * PI * R, 4)} = ${num(value)} m²/s.`, `Check it with Stokes: the curl is 2 × ${w} = ${num(2 * w)}, the area is π × ${R}² = ${num(A, 4)}, and ${num(2 * w)} × ${num(A, 4)} = ${num(value)}.`],
            sense: "A circle twice as wide would have four times the circulation, because it's twice as long and the speed there is twice as high.",
            proof: () => roundTrip((x, y) => [-w * y, w * x], circle(R), 1),
          };
        }
        const k = r.pick([2, 3, 4, 5, -2, -3, -4]), x1 = r.pick([0.5, 1, 2, 3]), wide = r.pick([0.1, 0.2, 0.5, 1, 2]), tall = r.pick([0.1, 0.2, 0.5, 1, 3]), x2 = x1 + wide, value = near(k * wide * tall);
        if (Math.abs(k * x2) > 12) return null;
        return {
          question: `Water moves with v = (0, ${terms([k, "x"])}, 0), in meters and seconds. A flat rectangle in it reaches from x = ${num(x1)} m to x = ${num(x2)} m and is ${num(tall)} m long in the y direction. What is the circulation around it, counterclockwise?`,
          ...asked(r, "m²/s", "Counterclockwise, you go up on the right side and down on the left. Or use Stokes: curl times area.", { value, why: `Going up the right side gives ${num(k * x2 * tall)}, and coming down the left side gives ${num(-k * x1 * tall)}. That makes ${num(value)}, the same as curl × area = ${p(k)} × ${num(wide * tall)}.` }, [
            { value: k * x2 * tall, why: "That's only the right side. You also have to come down the left side, where there's a flow too.", mistake: "one-side-only", work: [`${num(k * x2)} × ${num(tall)} = ${num(k * x2 * tall)}`] },
            { value: near(k * (x1 + x2) * tall), why: "When you come down the left side, the flow counts with the opposite sign. So you have to subtract it, not add it.", mistake: "lost-direction", work: [`${num(k * x2 * tall)} + ${p(k * x1 * tall)} = ${num(near(k * (x1 + x2) * tall))}`] },
            { value: k, why: "That's the curl, for one square meter. Multiply it by the area of the rectangle.", mistake: "stopped-early", work: [`slope of vy along x = ${num(k)}`] },
            { value: 0, why: "All the water flows straight, but not at the same speed everywhere. So the two long sides don't cancel.", mistake: "always-cancels" },
          ], 0.4),
          solution: [`On the right side, x = ${num(x2)}, you go up, and v is ${num(k * x2)}. That gives ${p(k * x2)} × ${num(tall)} = ${num(k * x2 * tall)}.`, `On the left side, x = ${num(x1)}, you come down, so ${p(k * x1)} × ${num(tall)} counts with the opposite sign: ${num(-k * x1 * tall)}.`, "The other two sides lie across the flow and give nothing.", `Add them up: ${num(k * x2 * tall)} ${plus(-k * x1 * tall)} = ${num(value)}. Stokes agrees: the curl is ${num(k)}, the area is ${num(wide * tall)}, and multiplied that's ${num(value)}.`],
          sense: `You could put the rectangle anywhere in this flow. Only its area counts, because the curl is ${num(k)} everywhere.`,
          proof: () => near(roundTrip((x) => [0, k * x], [[x1, 0], [x2, 0], [x2, tall], [x1, tall]])),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b] = [r.not(-5, 6, [0]), r.not(-5, 6, [0])], c = r.int(-3, 4), curl = b - a, [shape, S, pts] = r.pick([["a triangle with corners at (0, 0), (4, 0) and (0, 3)", 6, [[0, 0], [4, 0], [0, 3]]], ["a triangle with corners at (1, 1), (5, 1) and (3, 4)", 6, [[1, 1], [5, 1], [3, 4]]], ["a four-sided figure with corners at (0, 0), (3, 1), (4, 4) and (1, 3)", 8, [[0, 0], [3, 1], [4, 4], [1, 3]]], ["an L-shaped path through (0, 0), (3, 0), (3, 1), (1, 1), (1, 3) and (0, 3)", 5, [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]]], ["a circle of radius 2 around the point (5, 1)", 4 * PI, circle(2).map(([x, y]) => [x + 5, y + 1])]] as const), value = curl * S;
        if (curl === 0) return null;
        return {
          question: `A flow over a flat surface has the velocity v = (${terms([c, "x"], [a, "y"])}, ${terms([b, "x"])}), in meters and seconds. What is the circulation, counterclockwise, around ${shape}?`,
          ...asked(r, "m²/s", "Going around the edge step by step would be a lot of work. What does Stokes's theorem let you do instead?", { value, why: `The curl is ${num(b)} − ${p(a)} = ${num(curl)} everywhere, and the area inside is ${num(S, 4)} m²: ${p(curl)} × ${num(S, 4)} = ${num(value)}.` }, [
            { value: (a + b) * S, why: "In the curl, you subtract the slope of vx along y. You added it.", mistake: "lost-direction", work: [`${num(b)} + ${p(a)} = ${num(a + b)}`] },
            { value: curl, why: "That's the curl, for one square meter. Multiply it by the area inside the loop.", mistake: "stopped-early", work: [`${num(b)} − ${p(a)} = ${num(curl)}`] },
            { value: b * S, why: "You counted only how vy changes along x. The way vx changes along y turns the water too.", mistake: "one-side-only", work: [`${p(b)} × ${num(S, 4)} = ${num(b * S)}`] },
          ], 0.4),
          solution: ["By Stokes, the circulation around the edge is the curl added up over the inside.", `The curl is ∂vy/∂x − ∂vx/∂y = ${num(b)} − ${p(a)} = ${num(curl)}, the same everywhere.${c ? ` The term ${terms([c, "x"])} doesn't count, because it doesn't change along y.` : ""}`, `The area inside is ${S === 4 * PI ? "π × 2² = 12.57" : num(S)} m².`, `${p(curl)} × ${num(S, 4)} = ${num(value)} m²/s.`],
          sense: "Any other shape with the same area would give the same, because the edge only knows the sum of what's inside.",
          proof: () => near(roundTrip((x, y) => [c * x + a * y, b * x], pts as readonly (readonly [number, number])[], pts.length > 100 ? 2 : 200)),
        };
      }
      if (kind === 1) {
        const c = r.pick([1, 2, 3, 0.5]), x1 = r.int(0, 3), x2 = x1 + r.int(1, 3), h = r.pick([0.5, 1, 2, 3]), value = c * (x2 * x2 - x1 * x1) * h, wide = x2 - x1;
        return {
          question: `Water moves with v = (0, ${terms([c, "x²"])}, 0), in centimeters and seconds. A flat rectangle in it reaches from x = ${x1} cm to x = ${x2} cm and is ${num(h)} cm long in the y direction. What is the circulation around it, counterclockwise?`,
          right: { value, why: `Going up the right side, you collect ${num(c * x2 * x2)} × ${num(h)} = ${num(c * x2 * x2 * h)}. Coming down the left side, ${num(c * x1 * x1 * h)} is against you. The difference is ${num(value)}.` },
          wrong: [
            { value: 2 * c * x2 * wide * h, why: `You used the curl at the right side for the whole rectangle. But it's ${terms([2 * c, "x"])}, so it's smaller farther left.`, mistake: "one-side-only", work: [`${num(2 * c * x2)} × ${num(wide * h)} = ${num(2 * c * x2 * wide * h)}`] },
            { value: 2 * c * x1 * wide * h, why: `You used the curl at the left side for the whole rectangle. Farther right, it's larger.`, mistake: "one-side-only", work: [`${num(2 * c * x1)} × ${num(wide * h)} = ${num(2 * c * x1 * wide * h)}`] },
            { value: c * wide * wide * h, why: "You squared the width of the rectangle. But the two speeds go with x², each with its own x.", mistake: "grows-evenly", work: [`${terms([c, ""])} × ${wide}² × ${num(h)} = ${num(c * wide * wide * h)}`] },
            { value: c * (x2 * x2 + x1 * x1) * h, why: "On the left side you walk down, against the flow. That has to be subtracted.", mistake: "lost-direction", work: [`${num(c * x2 * x2 * h)} + ${num(c * x1 * x1 * h)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "cm²/s", hint: "The curl isn't the same everywhere here. So walk around the edge, up on the right and down on the left." },
          solution: [`Going up the right side, v = ${terms([c, ""])} × ${x2}² = ${num(c * x2 * x2)}, and times ${num(h)} cm that's ${num(c * x2 * x2 * h)}.`, x1 ? `Coming down the left side, v = ${num(c * x1 * x1)} is against you: −${num(c * x1 * x1 * h)}.` : "Coming down the left side, at x = 0, the water stands still, so you collect nothing.", `The other two sides lie across the flow, so the total is ${num(c * x2 * x2 * h)} − ${num(c * x1 * x1 * h)} = ${num(value)} cm²/s.`, `The inside gives the same: the curl ${terms([2 * c, "x"])} is ${num(c * (x1 + x2))} on average, and you multiply that by the area ${num(wide * h)}.`],
          sense: "The farther right you go, the faster the speed grows, and the stronger the curl.",
          proof: () => area((x) => 2 * c * x * h, x1, x2),
        };
      }
      const turns = r.pick([1, 10, 50, 100, 200]), side = r.pick([0.05, 0.1, 0.2, 0.3]), B1 = r.pick([0, 0.1, 0.2, 0.5]), B2 = r.pick([0.4, 0.6, 0.8, 1, 1.2]), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.5]), rate = (B2 - B1) / t, one = rate * side * side, value = one * turns;
      if (B2 <= B1 || value > 5000 || value < 0.01) return null;
      return {
        question: `A square coil with sides of ${side} m has ${turns} ${turns === 1 ? "turn" : "turns"} of wire. A magnetic field goes straight through it and grows steadily from ${B1} to ${B2} tesla in ${t} s. How large is the voltage, which is the circulation of E along the whole wire? (∇ × E = −∂B/∂t. Leave out the sign.)`,
        right: { value, why: `The size of the curl of E is ${num(B2 - B1)} / ${t} = ${num(rate)}. By Stokes, one turn gives ${num(rate)} × ${num(side * side)} = ${num(one)} V${turns > 1 ? `, and ${turns} turns give ${num(value)} V` : ""}.` },
        wrong: [
          { value: one, why: turns > 1 ? `That's one turn. The wire goes around ${turns} times.` : "", mistake: "stopped-early", work: [`${num(rate)} × ${num(side * side)} = ${num(one)} V`] },
          { value: rate, why: "That's the curl of E, for one square meter. Multiply it by the area of the coil.", mistake: "stopped-early", work: [`${num(B2 - B1)} / ${t} = ${num(rate)}`] },
          { value: rate * 4 * side * turns, why: "You multiplied the curl by the length around the coil. Stokes needs the area.", mistake: "wrong-round-measure", work: [`${num(rate)} × 4 × ${side} = ${num(rate * 4 * side)}`, ...(turns > 1 ? [`${num(rate * 4 * side)} × ${turns} = ${num(rate * 4 * side * turns)}`] : [])] },
        ].filter((w) => w.why),
        typed: { unit: "V", hint: "First find how fast B changes, which gives you the curl of E. Then use Stokes: what's the circulation around one turn?" },
        solution: [`B changes by ${num(B2 - B1)} T in ${t} s, so ∂B/∂t = ${num(rate)} T/s. That's the size of the curl of E, and it's the same all over the coil.`, `By Stokes, the circulation of E around one turn is curl × area = ${num(rate)} × ${side}² = ${num(one)} V.`, turns > 1 ? `The wire goes around ${turns} times, and each turn adds the same amount: ${turns} × ${num(one)} = ${num(value)} V.` : "There's only one turn, so that's the whole voltage."],
        sense: "Generators and transformers work like this. With many turns, you get a high voltage.",
        // Let the flux grow in small steps, turn by turn.
        proof: () => { let volts = 0; for (let n = 0; n < turns; n++) { let flux = 0; for (let i = 0; i < 100; i++) flux += ((B2 - B1) / 100) * side * side; volts += flux / t; } return volts; },
      };
    },
  },
  {
    id: "round-sums", name: "Divergence and curl in round flows",
    spot: "A flow goes straight outward from a middle, or around it, and its speed depends only on the distance r. You want the divergence or the curl, or the speed it must have if there isn't any.",
    teach: [
      "Suppose people leave a stage in all directions, all at the same pace, shoulder to shoulder in one closed ring. When they get to 20 m, the ring is twice as long as it was at 10 m, so there are gaps. To keep it closed at the same pace, new people have to step in all along the way. So a steady speed outward needs a source everywhere.",
      "How many people cross a circle each second? That goes with speed times length, v × 2π r. So don't follow v, follow r v. If r v grows on the way out, something is being added, and if it stays the same, nothing is. Its slope, divided by r, is the divergence. In space the circles become balls, and their skin goes with r². So there you follow r² v, and divide its slope by r².",
      "A flow around the middle works the same way. Along a circle of radius r, its circulation is v × 2π r. If r v is larger on the outer edge of a narrow ring than on the inner edge, something is left over, and that means curl. In a whirlpool where the speed falls as 1/r, r v is the same everywhere, so there's no curl.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "Apart from a fixed factor, the curve of the circulation around a loop is just r v. Set the core to 3 cm. The curl is the slope of this curve, divided by r. So where is there curl, and where isn't there any?",
      saw: "Inside the core the curve climbs, from 0 up to 1 at 3 cm, so the water there has curl. Outside it's flat, so there's no curl, even though the water goes around and its speed keeps falling. The speed alone would have fooled you, because out there it changes while r v doesn't.",
    },
    plan: [
      "Is it flat or in space? On a flat surface, follow r v. Straight outward in space, follow r² v.",
      "Write down that product with the given speed.",
      "Take its slope along r.",
      "Divide by r on a flat surface, by r² in space.",
      "If there's no source and no curl, the product must be the same at every r.",
    ],
    say: {
      ask: "Water runs outward over a plate at the same speed everywhere. Why isn't the divergence zero?",
      points: ["The speed is the same, but each circle is longer than the last one", "So more water crosses the outer circles", "That water has to come from somewhere in between", "So water would have to well up everywhere"],
      model: "Take two circles, one twice as wide as the other. The outer one is twice as long, so at the same speed and depth, twice as much water crosses it. That means water was added between the two circles, and that's exactly what the divergence counts. It would be zero only if the water got slower or shallower on its way out, so that the same amount crossed every circle.",
    },
    step: "Going deeper: the sums in round coordinates",
    before: { lesson: "fields", what: "divergence and curl along straight axes, and why round flows can fool you" },
    make: (r, level): Made | null => {
      /** Counts what crosses the two edges of a thin ring or shell, for each unit of what lies in between. */
      const count = (v: (q: number) => number, at: number, space: boolean) => { const [a, b] = [at - at * 1e-4, at + at * 1e-4], e = space ? 2 : 1; return (b ** e * v(b) - a ** e * v(a)) / ((b ** (e + 1) - a ** (e + 1)) / (e + 1)); };
      if (level === 1) {
        const space = r.chance(0.5), v = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), at = r.pick([0.5, 2, 4, 5, 8, 10]), value = ((space ? 2 : 1) * v) / at, [cm, tell] = space ? ["m", "m/s"] : ["cm", "cm/s"], story = space ? r.pick(["Air streams straight out from a point in space, in all directions", "Gas from a small source spreads out in all directions", "Dust flies away from a point in space in all directions"]) : r.pick(["Water spreads straight outward over a flat plate in a layer of even depth", "Oil runs straight outward between two flat plates", "Smoke spreads straight outward under a flat ceiling in a layer of even depth"]);
        return {
          question: `${story}, at ${v} ${tell} everywhere. What is the divergence ${num(at)} ${cm} from the middle?`,
          ...asked(r, "1/s", space ? "In space follow r² v. Take its slope along r and divide by r²." : "On a flat plate follow r v. Take its slope along r and divide by r.", { value, why: space ? `r² v = ${v === 1 ? "" : `${v} `}r² has the slope ${2 * v} r, and divided by r² that's ${2 * v}/r. At ${num(at)} m that gives ${num(value)}.` : `r v = ${v === 1 ? "" : `${v} `}r has the slope ${v}, and divided by r that's ${v}/r. At ${num(at)} cm that gives ${num(value)}.` }, [
            { value: 0, why: "The speed doesn't change, but the arrows fan out. So more crosses a circle or a ball farther out than farther in.", mistake: "fan-forgotten" },
            { value: ((space ? 1 : 2) * v) / at, why: space ? "That would be right on a flat plate. In space the skin grows in two directions, so you get twice as much." : "That would be right in space. On a flat plate the circles grow in only one direction.", mistake: "wrong-round-measure", work: [`${(space ? 1 : 2) * v} / ${num(at)} = ${num(((space ? 1 : 2) * v) / at)}`] },
            { value: v, why: "That's the speed. The divergence tells you how much is added along the way, for each unit of space.", mistake: "stopped-early" },
            { value: v * at, why: "You multiplied by the distance. But farther out the arrows fan out less, so the divergence gets smaller.", mistake: "turned-over", work: [`${v} × ${num(at)} = ${num(v * at)}`] },
          ], 0.4),
          solution: space ? [`The skin of a ball goes with r², so follow r² v = ${v === 1 ? "" : `${v} `}r².`, `Its slope along r is ${2 * v} r. Divide by r²: ${2 * v} / r.`, `At r = ${num(at)} m that's ${2 * v} / ${num(at)} = ${num(value)} per second.`] : [`The length of a circle goes with r, so follow r v = ${v === 1 ? "" : `${v} `}r.`, `Its slope along r is ${v}. Divide by r: ${v} / r.`, `At r = ${num(at)} cm that's ${v} / ${num(at)} = ${num(value)} per second.`],
          sense: "That makes sense, because the arrows are nearly parallel far out, and there the divergence should be small.",
          proof: () => count(() => v, at, space),
        };
      }
      if (level === 2) {
        const c = r.pick([1, 2, 3, 4, 5]), n = r.pick([1, 2, 3]), at = r.pick([1, 2, 3, 0.5]), kind = r.pick(["flat", "space", "around"] as const), e = kind === "space" ? 2 : 1, factor = c * (n + e), value = factor * at ** (n - 1), term = (q: number, m: number) => (m === 0 ? num(q) : `${q === 1 ? "" : num(q)}r${m === 1 ? "" : raised(m)}`), law = term(c, n), what = kind === "around" ? "curl" : "divergence";
        const [story, long, m] = { flat: r.pick([["Water runs straight outward over a flat plate in a layer of even depth", "centimeters", "cm"], ["Oil is squeezed straight outward between two plates", "centimeters", "cm"]] as const), space: r.pick([["Gas streams straight out from a point in all directions", "meters", "m"], ["In an exploding cloud everything flies straight away from the center", "meters", "m"]] as const), around: r.pick([["Water in a round tub goes around the middle", "centimeters", "cm"], ["Stirred coffee in a cup goes around the middle", "centimeters", "cm"]] as const) }[kind], plain = c * n * at ** (n - 1);
        return {
          question: `${story}. At a distance r, the speed is ${law}, in ${long} and seconds. What is the ${what} at r = ${num(at)} ${m}?`,
          right: { value, why: `r${e === 2 ? "²" : ""} v = ${term(c, n + e)} has the slope ${term(factor, n + e - 1)}. Divided by r${e === 2 ? "²" : ""} that's ${term(factor, n - 1)}, and at ${num(at)} ${m} it gives ${num(value)}.` },
          wrong: [
            { value: plain, why: `You used the slope of the speed alone. But ${kind === "around" ? "the outer circle is also longer" : "the arrows also fan out"}, and that adds v/r${e === 2 ? " twice" : ""}.`, mistake: "fan-forgotten", work: [`slope of ${law} = ${term(c * n, n - 1)}`, `at ${num(at)} ${m}: ${num(plain)}`] },
            { value: c * (n + 3 - e) * at ** (n - 1), why: e === 2 ? "That's the rule for a flat plate, with r v. In space the skin grows as r²." : "That's the rule for space, with r² v. On a flat surface, a circle grows as r.", mistake: "wrong-round-measure", work: [n === 1 ? `${term(c * (n + 3 - e), 0)}, the same at every r` : `${term(c * (n + 3 - e), n - 1)} at ${num(at)} ${m}: ${num(c * (n + 3 - e) * at ** (n - 1))}`] },
            { value: factor * at ** (n + e - 1), why: `That's the slope of r${e === 2 ? "²" : ""} v. You still have to divide it by r${e === 2 ? "²" : ""}.`, mistake: "stopped-early", work: [`${term(factor, n + e - 1)} at ${num(at)} ${m}: ${num(factor * at ** (n + e - 1))}`] },
            { value: c * at ** n, why: `That's the speed at this place, not the ${what}.`, mistake: "stopped-early", work: [`v = ${num(c * at ** n)}`] },
          ],
          typed: { unit: "1/s", hint: `${kind === "space" ? "Follow r² v" : "Follow r v"}: write it down, take its slope along r, and divide by r${e === 2 ? "²" : ""}.` },
          solution: [`${kind === "space" ? "What goes out through a ball is speed times skin, so follow r² v" : kind === "flat" ? "What goes out through a circle is speed times length, so follow r v" : "The circulation around a circle is speed times length, so follow r v"} = ${term(c, n + e)}.`, `Its slope along r is ${term(factor, n + e - 1)}.`, `Divide by r${e === 2 ? "²" : ""}: the ${what} is ${term(factor, n - 1)}.`, `At r = ${num(at)} ${m} that's ${num(value)} per second.`],
          sense: kind === "around" && n === 1 ? `The liquid turns like a solid disk, at ${c} rad/s. The curl is twice that, as it should be.` : `The slope of the speed alone would give ${num(plain)}. The rest comes from the ${kind === "around" ? "longer circle" : "arrows fanning out"}.`,
          proof: () => count((q) => c * q ** n, at, e === 2),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4, 5, 2.5]), r1 = r.pick([2, 4, 5, 6, 10, 20]), r2 = r1 * k, v1 = r.pick([6, 12, 18, 24, 30, 36, 60, 90]), space = r.chance(0.4), swirl = !space && r.chance(0.5), value = v1 / k ** (space ? 2 : 1);
        const story = space ? "Air streams straight out from a small source in all directions, and nothing is added along the way" : swirl ? "Around the core of a whirlpool the water goes in circles, and outside the core it has no curl" : "Water runs straight outward over a plate in a layer of even depth, and none wells up along the way";
        return {
          question: `${story}. At ${r1} cm from the middle it moves at ${v1} cm/s. How fast is it at ${num(r2)} cm?`,
          right: { value, why: `${space ? "r² v" : "r v"} has to stay the same, so ${num(k)} times as far out the speed is ${num(k)}${space ? "² = " + num(k * k) : ""} times smaller: ${num(value)} cm/s.` },
          wrong: [
            { value: v1, why: `At a steady speed ${swirl ? "the longer circle would have more circulation, and that would mean curl" : "more and more would cross each larger " + (space ? "ball" : "circle") + ", and that would need a source"}.`, mistake: "fan-forgotten" },
            { value: v1 / k ** (space ? 1 : 2), why: space ? "The skin of a ball grows with the square of the distance, so the factor counts twice." : "The square is for balls in space. These are circles, and they grow in step with r.", mistake: "wrong-round-measure", work: [`${v1} / ${num(k ** (space ? 1 : 2))} = ${num(v1 / k ** (space ? 1 : 2))}`] },
            { value: v1 * k, why: "It has to get slower on the way out, not faster.", mistake: "turned-over", work: [`${v1} × ${num(k)} = ${num(v1 * k)}`] },
          ],
          typed: { unit: "cm/s", hint: `If the ${swirl ? "curl" : "divergence"} is zero, what has to be the same at every distance?` },
          solution: [`No ${swirl ? "curl" : "divergence"} means that ${space ? "r² v" : "r v"} has no slope, so it's the same at every distance.`, `At ${r1} cm it's ${space ? `${r1}² × ${v1}` : `${r1} × ${v1}`} = ${num(r1 ** (space ? 2 : 1) * v1)}.`, `At ${num(r2)} cm it has to be the same, so v = ${num(r1 ** (space ? 2 : 1) * v1)} / ${space ? `${num(r2)}²` : num(r2)} = ${num(value)} cm/s.`],
          sense: swirl ? "The circle gets longer and the speed drops by the same factor, so the circulation doesn't change." : "Just as much goes through the large one as through the small one. It just moves more slowly.",
          proof: () => solve((v) => (space ? r2 * r2 : r2) * v - (space ? r1 * r1 : r1) * v1, 0, 1000),
        };
      }
      if (kind === 1) {
        const [thing, s, a, round3] = r.pick([["A thick copper bar carries a strong current", r.pick([2, 4, 5, 8]) * 1e4, r.pick([0.01, 0.02, 0.05]), false], ["The wire of a toaster glows", r.pick([2, 3, 5]) * 1e8, r.pick([0.0002, 0.00025, 0.0005]), false], ["A round compost heap is warm inside", r.pick([200, 300, 400]), r.pick([0.6, 0.75, 0.9, 1.2]), true], ["A tiny ball of uranium oxide in a reactor makes heat", r.pick([1, 2, 3]) * 1e8, r.pick([0.0003, 0.0006]), true]] as const), value = (s * a) / (round3 ? 3 : 2), shape = round3 ? "ball" : "long cylinder", other = (s * a) / (round3 ? 2 : 3);
        return {
          question: `${thing}. Every second, each cubic meter of it makes ${num(s)} joules of heat, and it has stopped getting warmer. It's a ${shape} with a radius of ${num(a)} m. How much heat leaves through each square meter of its surface each second?`,
          right: { value, why: `What's made inside has to leave through the skin. For a ${shape}, the inside divided by the skin is ${round3 ? "r / 3" : "r / 2"}: ${num(s)} × ${num(a)} / ${round3 ? 3 : 2} = ${num(value)} W.` },
          wrong: [
            { value: s * a, why: `That would be right for a flat plate that lets its heat out on only one side. In a ${shape}, the parts farther in have less volume.`, mistake: "fan-forgotten", work: [`${num(s)} × ${num(a)} = ${num(s * a)}`] },
            { value: other, why: round3 ? "That's a long cylinder. A ball narrows toward the middle in three directions, not two." : "That's a ball. A long cylinder narrows toward the middle in only two directions.", mistake: "wrong-round-measure", work: [`${num(s)} × ${num(a)} / ${round3 ? 2 : 3} = ${num(other)}`] },
            { value: s, why: "That's what each cubic meter makes. How much of it goes to each square meter of skin depends on the size.", mistake: "stopped-early" },
          ],
          typed: { unit: "W/m²", hint: `∇ · h is the heat made in each cubic meter. In a ${shape} that's the slope of ${round3 ? "r² h, divided by r²" : "r h, divided by r"}. Or compare the inside with the skin.` },
          solution: round3 ? [`All the heat made in the ball leaves through its skin. The inside is (4/3) π r³, and the skin is 4π r².`, "The inside divided by the skin is r / 3.", `So each square meter gets the heat from r / 3 cubic meters: ${num(s)} × ${num(a)} / 3 = ${num(value)} W.`, "Check: if h = s r / 3, then r² h = s r³ / 3 has the slope s r², and dividing by r² gives the divergence s."] : [`Take one meter of its length. The inside is π r² × 1, and the curved skin is 2π r × 1.`, "The inside divided by the skin is r / 2.", `So each square meter gets the heat from r / 2 cubic meters: ${num(s)} × ${num(a)} / 2 = ${num(value)} W.`, "Check: if h = s r / 2, then r h = s r² / 2 has the slope s r, and dividing by r gives the divergence s."],
          sense: "If it were twice as thick, each square meter of the surface would have to let out twice as much. That's why large things that make heat get hot inside.",
          // Build it up from thin shells, each adding its own heat to what comes from farther in.
          proof: () => { const e = round3 ? 2 : 1; return area((q) => s * q ** e, 0, a) / a ** e; },
        };
      }
      const v0 = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), at = r.pick([0.5, 1, 2, 4, 5]), grow = r.pick([0.5, 1, 2, 3]), value = grow + v0 / at;
      return {
        question: `The air in a dust devil goes around the middle. At r = ${num(at)} m it moves at ${v0} m/s, and its speed there grows by ${num(grow)} m/s for each meter farther out. What is its curl there?`,
        right: { value, why: `The slope of r v is v + r × (slope of v). Divided by r, that's ${num(grow)} + ${v0} / ${num(at)} = ${num(value)} per second.` },
        wrong: [
          { value: grow, why: "That's only the change of the speed. The path also bends, so the outer side of a loop is longer, and that adds v/r.", mistake: "fan-forgotten", work: [`slope of v = ${num(grow)}`] },
          { value: v0 / at, why: "That's only the part from the longer outer path. The air there is also faster, and that adds to the curl.", mistake: "one-side-only", work: [`${v0} / ${num(at)} = ${num(v0 / at)}`] },
          { value: v0 / at - grow, why: "The two parts add up here. The outer path is longer and the air there is faster, so both turn a wheel in the same direction.", mistake: "lost-direction", work: [`${num(v0 / at)} − ${num(grow)} = ${num(v0 / at - grow)}`] },
          { value: (2 * v0) / at, why: "That would be right for air that turns like a solid disk, with a speed proportional to r. Here the speed grows differently.", mistake: "grows-evenly", work: [`2 × ${v0} / ${num(at)} = ${num((2 * v0) / at)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "1/s", hint: "curl = (1/r) × slope of (r v). When r grows, r v grows for two reasons, so there are two parts." },
        solution: ["curl = (1/r) × ∂(r v)/∂r.", "When r grows a little, r v grows for two reasons: r is larger, and v is larger too. So its slope is v + r × (slope of v).", `Divide by r, and you get v/r + (slope of v) = ${v0} / ${num(at)} + ${num(grow)}.`, `So the curl is ${num(v0 / at)} + ${num(grow)} = ${num(value)} per second.`],
        sense: `A tiny wheel would turn at half of that, ${num(value / 2)} rad/s.`,
        proof: () => count((q) => v0 + grow * (q - at), at, false),
      };
    },
  },
  {
    id: "edge-knows", name: "What the edge knows, and what it doesn't", concept: true,
    spot: "You compare two loops, two films or two surfaces, or a source or core lies inside or outside. Or you're asked what follows when a curl or a divergence is zero.",
    teach: [
      "Imagine a fence around a field, with a guard at every gate. From the counts at the gates, the guards know how many more sheep are in the field than before. But they can't know where in the field the sheep are standing, and they don't notice a flock outside the fence. The edge knows the sum of what's inside, and nothing else.",
      "So for every loop and every surface, first ask what's inside. A core outside the loop adds nothing, even if its water streams through. And you can move a tap around inside a bag without changing the flux.",
      "Two sheets with the same rim belong together. A flat film and a dome over the same ring make a closed bag between them. A curl never starts or ends in that bag, so the same amount goes through both. Only the rim counts.",
      "If the curl is zero everywhere, every loop gives zero. Then any two routes between two points give the same sum, and you can give every point its own number, like a height. But watch out for holes. If there's a core you can't enter, a loop around it can still have circulation, even though there's no curl anywhere along your path.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the whirl and put the ring next to the shaded core. All the water in the ring is moving in curves around that core. What's the circulation around the ring? Then slide the ring slowly over the core.",
      saw: "Next to the core it's 0. As the core slides in, the number climbs, and once the whole core is inside it's 10. It stays 10 when the ring grows or moves, as long as the core stays in. So the loop doesn't care how fast the water is. It only counts how much curl is inside.",
    },
    plan: [
      "Is it a loop, an open sheet with a rim, or a closed surface?",
      "What's inside: a tap, a charge, a core, or nothing?",
      "Only that counts. The shape, size and place of the edge don't.",
      "If two sheets have the same rim, the flux of a curl through them is the same.",
      "Zero everywhere? Look for holes before you say it's a gradient or a curl.",
    ],
    say: {
      ask: "Water goes around outside the core of a whirlpool, but the curl there is zero. How can both be true?",
      points: ["Curl asks whether a tiny loop at that place has a circulation", "On a small loop next to the core, plus and minus cancel", "Only a loop around the core has a circulation", "It comes from the curl inside the core"],
      model: "They answer different questions. Curl is about one place, and asks whether a tiny wheel there turns on its own axle. Next to the core it doesn't, because the faster water on the near side and the bend of the path cancel. The going around belongs to large loops with the core inside. All the curl is in the core, and every loop around it counts that same amount.",
    },
    step: "Fields with no curl, fields with no divergence",
    before: { lesson: "fields", what: "why the curl of a gradient and the divergence of a curl are both zero" },
    make: fromCases({
      1: [
        (r) => {
          const [bag, stream, change] = r.pick([["A closed net bag", "a steady river", "turned on its side"], ["A closed fish trap made of wire", "a steady stream", "bent into another shape"], ["A closed net balloon", "a steady wind", "pulled long and thin"], ["A closed wire cage", "an even current in the sea", "moved a meter to the left"]] as const);
          return {
            question: `${bag} hangs in ${stream}. There's no source in it, and the total flow out through its skin is zero. Then it's ${change}. What is the total flow out now?`,
            right: ["Still zero", "Everything that comes in has to leave again, no matter where it crosses the skin."],
            wrong: [["It depends on how large the side facing the flow is", "A larger front catches more, but then that much more also leaves at the back.", "passing-is-starting"], ["More than zero, because now more passes through", "More may pass through, but in and out grow together. What you're counting is out minus in.", "passing-is-starting"]],
            solution: ["Nothing starts or ends inside, and nothing can pile up there.", "So as much leaves as enters, whatever the shape and wherever it hangs.", "That makes out minus in zero, before and after."],
            sense: "The skin tells you only how much starts inside. There was nothing before, and there's nothing now.",
            because: "By Gauss, the flux is the divergence added up over the inside, and in an even stream the divergence is zero everywhere.",
          };
        },
        (r) => {
          const what = r.pick(["water", "air", "heat", "oil"]);
          return {
            question: `To prove Gauss's theorem, we imagine cutting a body into tiny boxes while ${what} flows through it. What happens to the flows through the inside walls when we add up all the boxes?`,
            right: ["Each one is counted once as out and once as in, so it cancels", "What leaves one box enters its neighbor. It's one and the same flow."],
            wrong: [["They're so small that we can leave them out", "Each one is small, but there are very many. They drop out because they cancel, not because they're small.", "too-small-to-count"], [`They're zero, because no ${what} gets through the walls`, "We only imagine the walls. Everything passes through them freely.", "imagined-wall"]],
            solution: ["Look at the wall between two boxes.", "Whatever goes through it to the right is outflow for the left box, and the same flow is inflow for the right box.", "One counts as plus and one as minus, so they cancel in the sum. Only the outer skin is left."],
            sense: "It works the same with ten boxes or a billion.",
            because: "Try it with two boxes: what crosses the wall between them doesn't change how much there is in both together.",
          };
        },
        (r) => {
          const [stream, form] = r.pick([["an even wind over a plain", "a triangle"], ["a wide, even ocean current", "a circle"], ["an even stream of warm air", "a crooked loop"], ["a perfectly even river", "a square"]] as const);
          return {
            question: `In ${stream}, the velocity is the same everywhere. You go once around ${form} and add up the part of the velocity along your steps, times the length of each step. What do you get?`,
            right: ["Zero", "You end where you started, so whatever you gain with the stream, you lose again going against it."],
            wrong: [["The speed times the length of the loop", "That would be right if the stream went with you at every step. On a closed loop in an even stream, it can't.", "one-side-only"], ["It depends on the shape of the loop", "The shape changes where you walk with the stream and where against it, but not the total.", "path-matters"]],
            solution: ["The velocity is the same at every step, so you only have to add up the steps themselves.", "On a closed loop, all the steps together take you nowhere.", "So the sum is zero for every loop."],
            sense: "Beads on a closed ring of wire would be pushed forward on one side and back on the other, just as hard.",
            because: "An even stream has no curl anywhere, and by Stokes, the circulation is the curl added up inside the loop.",
          };
        },
        (r) => {
          const [q, first, second] = r.pick([["an electric charge", "a ball", "a cube of the same height"], ["a small heater in the ground", "a small ball", "a much larger ball"], ["a tiny leak in a hose under water", "a ball", "a lumpy potato"], ["a charged grain of dust", "a cube", "a long box"]] as const);
          return {
            question: `You imagine two closed surfaces around ${q}: ${first} and ${second}. Which one has more flow going out through it?`,
            right: ["It's the same for both", "Both have the same source inside, and nothing starts or ends between them."],
            wrong: [["The larger one", "It has more area, but the flow is thinner there, and the two make up for each other.", "larger-sheet"], ["The one closer to the source", "The flow is stronger there, but there's less area. What counts is what's inside.", "one-side-only"]],
            solution: ["The flux out of a closed surface counts what starts inside.", "Both surfaces have the same source inside.", "Whatever goes out through one also has to get out through the other."],
            sense: "Otherwise something would have to appear or vanish in the empty space between them.",
            because: "Look at the space between the two surfaces. It has no source, so as much enters it from inside as leaves it outward.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, core, stuff] = r.pick([["a bathtub whirlpool", "the core of the whirlpool", "water"], ["a tornado, seen from above,", "the core of the storm", "air"], ["the small whirlpool behind a paddle", "the core of that whirlpool", "water"]] as const);
          return {
            question: `In ${place} all the curl is in the core. Outside, the speed falls as 1/r. You draw one loop next to the core and one around it. What can you say about their circulations?`,
            right: ["Zero for the loop next to it, not zero for the loop around it", `Only the second loop has ${core} inside.`],
            wrong: [[`Neither is zero, because the ${stuff} moves in curves in both places`, "For the loop next to the core, the near side is faster and the far side is longer, and the two cancel exactly.", "round-means-curl"], ["Both are zero, because there's no curl on either loop", "It doesn't matter whether there's curl on the loop itself. What counts is the curl inside, and the second loop has the core inside.", "always-cancels"]],
            solution: ["By Stokes, the circulation is the curl added up over the inside of the loop.", "The loop next to the core has none inside, so it gives zero.", "The other loop has the whole core inside, so it isn't zero, however large the loop is."],
            sense: "A tiny paddle wheel next to the core is carried around without turning on its own axle.",
            because: "Outside the core, r v is the same everywhere. So on a loop made of two arcs and two straight ends, you collect as much on the outer arc as you lose on the inner one.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["a flat drum skin", "the same skin, pushed in like a bowl"], ["a flat net on a hoop", "a deep bag on the same hoop"], ["a flat soap film on a ring", "a large bubble still hanging from that ring"], ["a flat sheet over a bucket", "the inside wall and the bottom of that bucket"]] as const), field = r.pick(["the curl of the wind", "a magnetic field, which never starts or ends", "the curl of some flow"]);
          return {
            question: `Take ${field}. Through which of two sheets with the same rim does more of its flux go: ${a}, or ${b}?`,
            right: ["It's the same through both", "The field doesn't start or end between the two sheets, so what enters through one leaves through the other."],
            wrong: [["More through the deeper one, because it has more area", "It has more area, but its sides lie more along the field, so less goes straight through each patch.", "larger-sheet"], ["None goes through the deeper one, because it's curved", "Only a closed surface, one without any rim, has to give zero. This one is open.", "open-or-closed"]],
            solution: ["Put the two sheets together, and they form a closed bag.", "This field has no divergence, so the total flux out of the bag is zero.", "So whatever goes in through one sheet comes out through the other."],
            sense: "For a curl, this is Stokes's theorem: both give the circulation around the same rim.",
            because: "The rim hasn't moved, and the circulation depends only on the flow along the rim.",
          };
        },
        (r) => {
          const [field, name, who] = r.pick([["the electric field of charges at rest", "voltage", "a charge"], ["the gravity field of a planet", "potential", "a stone"], ["a steady force field with no curl", "potential energy", "a bead"]] as const);
          return {
            question: `For ${field}, the circulation around every loop is zero. Why does that mean you can give every point its own ${name}?`,
            right: ["Because any two routes between two points give the same sum", "Going there by one route and back by the other is a loop, and that gives zero. So the sum depends only on the two points."],
            wrong: [["Because then the field is zero, and so is the sum", "Zero circulation only says that plus and minus cancel around a loop. The field itself can be strong.", "always-cancels"], ["Because you take the shortest route, and there's only one", "You can take the shortest route, but every other route would give the same. That's the point.", "path-matters"]],
            solution: ["Choose a starting point, and go to a point P by two different routes.", "Going there by one and back by the other makes a closed loop, so the sum is zero.", `So both routes give the same number, and we can call it the ${name} of P.`],
            sense: `If it weren't true, you could send ${who} around a loop again and again, and it would gain energy each time.`,
            because: "A mountain works the same way. Each point has one height, because every path up from the sea climbs the same amount in total.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), k = r.pick(["a thousand", "ten thousand", "a million"]);
          return {
            question: `${who} cuts a body into ${k} tiny boxes and says, "On the round skin my boxes make a staircase. Its corners are wrong everywhere, so the theorem is only roughly true." What is the best answer?`,
            right: ["With smaller boxes, the gap between stairs and skin shrinks away to nothing", "What crosses the stairs also crosses the skin, unless something starts in the gap. And in the end there's no room left in the gap."],
            wrong: [["The gap is small, and we can always leave small things out", "There are very many stairs, so that isn't enough. You have to see that all the gaps together shrink to nothing.", "too-small-to-count"], [`${who} is right, and the theorem only works for shapes made of boxes`, "Then it would fail for the ball with v = (x, y, z). But there both sides give exactly 4π R³.", "rule-without-if"]],
            solution: ["There's a thin gap between the staircase and the skin.", "The flow through the stairs and the flow through the skin differ only by what starts in that gap.", "With smaller and smaller boxes, the volume of the whole gap goes to zero, and so does whatever starts in it."],
            sense: "So the theorem works for balls and potatoes too, not just for things made of boxes.",
            because: "If you halve the edges of the boxes, there are four times as many at the skin, but each has an eighth of the volume. So all together they have half.",
          };
        },
        (r) => {
          const [body, source] = r.pick([["a bag in the sea", "a tap"], ["a closed box", "an electric charge"], ["a block of stone", "a small heater that's been on for a long time"]] as const);
          return {
            question: `In ${body} there's ${source}. You move it from the middle to a place close to one side, still inside. How does the total flux out through the skin change, once everything has settled?`,
            right: ["Not at all", "The total counts how much starts inside, not where it starts."],
            wrong: [["It grows, because the source is closer to the skin", "More goes out through the near side now, but less goes out through the others. The total stays the same.", "one-side-only"], ["It drops, because most of it goes out through only one side", "It doesn't matter which side it leaves through, because all of it has to leave.", "one-side-only"]],
            solution: ["By Gauss, the flux through the closed skin is everything that starts inside.", "The source is as strong as before, and it's still inside.", "Only the share of each side changes, not the total."],
            sense: "If you moved it out through the skin, the total would drop to zero.",
            because: "Cut the body into tiny boxes. When you add up all the boxes, it makes no difference which one has the source in it.",
          };
        },
      ],
      3: [
        {
          question: "Outside the core of a whirlpool, the curl is zero everywhere. Can the velocity there be the gradient of something that has one fixed number at each point, all the way around the core?",
          right: ["No, because going once around the core doesn't add up to zero", "The numbers would have to grow all the way around, and then be the same again at the start. The core makes a hole in the region."],
          wrong: [["Yes, because no curl always means it's a gradient", "That's only true if you can fill every loop with a sheet that has no curl. For a loop around the core, you can't.", "rule-without-if"], ["No, because the water moves in curves, so it has curl", "It has no curl there. The trouble isn't at any single place, and only a loop around the core shows it.", "round-means-curl"]],
          solution: ["A gradient gives zero around every loop.", "Around the core the circulation isn't zero, even though there's no curl along the path.", "So it can't be a gradient all the way around the core. It can be one in a region that doesn't surround the core."],
          sense: "It's like a spiral staircase. At each place there's an ordinary slope, but once around, you're one floor higher.",
          because: "Use the angle around the core as the number. It has the right slopes everywhere, but after a full turn it has grown by 360°, so the same point would need two numbers.",
        },
        (r) => {
          const b = r.pick([2, 4, 6, 8]), [who, other] = r.some(PEOPLE, 2);
          return {
            question: `B = (0, 0, ${b}) is the same everywhere. ${who} says it's the curl of A = (0, ${b}x, 0), and ${other} says it's the curl of A = (${terms([-b / 2, "y"])}, ${terms([b / 2, "x"])}, 0). Who is right?`,
            right: ["Both", `Both have the curl (0, 0, ${b}). Many fields can have the same curl.`],
            wrong: [[`Only ${who}`, `Work out the other one: ∂Ay/∂x − ∂Ax/∂y = ${b / 2} − (−${b / 2}) = ${b}. It's right too.`, "one-side-only"], [`Only ${other}`, `Work out the first one: ∂Ay/∂x − ∂Ax/∂y = ${b} − 0 = ${b}. It doesn't have to look like a whirlpool.`, "round-means-curl"], ["Neither, because an even field can't be a curl", "B itself has no curl. But it has no divergence either, so it can be the curl of another field.", "rule-without-if"]],
            solution: [`In the first field, Ay = ${b}x grows by ${b} for each meter along x, and Ax is zero. So the z part of the curl is ${b}.`, `In the second field, Ay grows by ${b / 2} for each meter along x, and Ax falls by ${b / 2} for each meter along y. That gives ${b / 2} + ${b / 2} = ${b}.`, "The other parts are zero in both cases, so both are right."],
            sense: "You always have this freedom. You can add any gradient to A, because the curl of a gradient is zero.",
            because: `The difference between the two is (${terms([b / 2, "y"])}, ${terms([b / 2, "x"])}, 0). That's the gradient of ${terms([b / 2, "x y"])}, and a gradient has no curl.`,
          };
        },
        {
          question: "Outside a charge at rest, E has no divergence. So in the empty space all around the charge, is E the curl of another field?",
          right: ["No, because its flux out of a ball around the charge isn't zero", "The flux of a curl out of every closed surface is zero. But here it's q / ε₀."],
          wrong: [["Yes, because no divergence always means it's a curl", "That's only true if there's no divergence anywhere inside any closed surface. Here the charge sits inside the ball.", "rule-without-if"], ["No, because the field has a divergence there", "In the empty space it has none. E falls off as 1/r², so r² E is the same everywhere.", "fan-forgotten"]],
          solution: ["Suppose E were a curl. Then its flux out of every closed surface would be zero.", "Take a ball around the charge. Its skin lies in empty space, but the flux is q / ε₀.", "So E isn't a curl there, even though its divergence is zero everywhere outside the charge."],
          sense: "The whirlpool sets the same trap. There a loop goes around a hole, and here a ball encloses one.",
          because: "Cut the skin of the ball into two bowls. For a curl the two would cancel, because they share one rim. But E points out through both of them.",
        },
        (r) => {
          const [law, long, short] = r.pick([["the first law of electricity", "the flux of E out of a volume is the charge inside, divided by ε₀", "∇ · E = ρ / ε₀"], ["the law of heat in a body at a steady temperature", "the flux of h out of a volume is the heat made inside", "∇ · h = the heat made in each cubic meter"]] as const);
          return {
            question: `We know from ${law} that ${long}. By Gauss, both sides are sums over the inside. Why can we drop the sums and write ${short} at each point?`,
            right: ["Because the two sums agree for every volume, even a tiny one around a point", "In a tiny volume hardly anything varies, so the two things we're adding up must be equal there."],
            wrong: [["Because if two sums are equal, all of their pieces have to be equal too", "2 + 5 equals 3 + 4, but the pieces are different. It works because you can choose any volume you like.", "rule-without-if"], ["Because the sums are both zero anyway once the volume is tiny", "Both go to zero, but we compare them per unit of volume, and that doesn't go to zero.", "too-small-to-count"]],
            solution: ["For just one volume, equal sums wouldn't tell us much about the pieces.", "But the law holds for every volume you can draw.", "So draw a tiny one around a point. Inside it, both things are practically constant, and the volume cancels on both sides."],
            sense: "The form with the volume is good for finding fields, and the form with the point tells you what's going on right there. They're the same law.",
            because: "If the two sides differed at some point, they'd differ in the same direction in a small ball around it, and then the law would be wrong for that ball.",
          };
        },
        (r) => {
          const [body, why2] = r.pick([["a wall that's half brick and half foam", "In the foam κ is small, and in the brick it's large."], ["a log that's dry on one side and wet on the other", "Wet wood conducts better than dry wood."], ["a rod that's copper at one end and gradually turns into steel", "Here κ changes all along the rod."]] as const);
          return {
            question: `Someone uses ∂T/∂t = D ∇²T, with one fixed D, for ${body}. What goes wrong?`,
            right: ["κ changes from place to place, so you can't pull it out of ∇ · (κ ∇T)", `${why2} So ∇ works on κ as well as on ∇T.`],
            wrong: [["Nothing, you only have to use the average of κ in the equation", "Then a straight slope of temperature would be steady. But the same heat flow needs a steeper slope where κ is small, so the line has a bend.", "rule-without-if"], ["Heat can get lost in a body like that", "Heat is conserved in every material. That part of the equation, ∂q/∂t = −∇ · h, is still true.", "rule-without-if"]],
            solution: ["The equation is built from two facts: no heat is lost, ∂q/∂t = −∇ · h, and heat flows down the slope, h = −κ ∇T.", "Together they give C ∂T/∂t = ∇ · (κ ∇T), which holds even when κ changes.", "You can move κ in front of the first ∇ only if it's the same everywhere. Then ∇ · ∇T becomes ∇²T."],
            sense: "Always ask what a formula assumed along the way. Here it was the same material everywhere.",
            because: "In a steady state, the heat flow κ × slope is the same all the way along. Where κ is different, the slope has to be different too, so ∇²T isn't zero there even though nothing is changing.",
          };
        },
        (r) => {
          const [a, b, c] = r.pick([[1, 1, -2], [2, -1, -1], [1, 2, -3], [3, -1, -2]] as const), bad = r.pick([2, 3]);
          return {
            question: `Which of these fields can be the curl of another field everywhere: P = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}) or Q = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c + bad, "z"])})?`,
            right: ["Only P", `The divergence of P is ${chain([a, b, c])} = 0. For Q it's ${bad}.`],
            wrong: [["Only Q", "Q has a divergence, so something starts everywhere in it. A curl never starts or ends.", "passing-is-starting"], ["Neither, because the arrows point outward or inward", "A curl can have any shape. The only thing it can't have is a divergence.", "round-means-curl"], ["Both, because every field is the curl of something", "Then every field would have zero divergence.", "rule-without-if"]],
            solution: ["The divergence of a curl is zero, so check the divergence first.", `P: ${chain([a, b, c])} = 0. Q: ${chain([a, b, c + bad].filter((n) => n !== 0))} = ${bad}.`, "So Q can't be a curl. For P, the recipe from the lesson builds a field with this curl, because its divergence is zero everywhere and there's no hole."],
            sense: "One slope from each component is enough to decide. You don't have to find the field behind it.",
            because: `Draw a closed box anywhere. The flux of Q out of it is ${bad} times its volume, but for a curl it would have to be zero.`,
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "flux-and-circulation", mistakes, ideas,
  questions: {
    // You carry a thermometer along a path.
    "1k8vx7s": {
      idea: "along-a-path", level: 1,
      typed: [
        { value: 8, why: "On the last piece it gets colder, so that one has to be subtracted.", mistake: "lost-direction", work: ["6 + 0 + 2 = 8"] },
        { value: 6, why: "That's only the first piece. On the last 4 m it gets colder again.", mistake: "one-side-only", work: ["2 × 3 = 6"] },
        { value: 1.5, why: "You added the slopes. You need to multiply each one by the length of its piece.", mistake: "stopped-early", work: ["2 + 0 − 0.5 = 1.5"] },
      ],
      solution: ["For each piece, multiply the slope along the path by the length.", "The first piece gives 2 × 3 = 6. The second follows a line of equal temperature, so it gives 0. The third gives −0.5 × 4 = −2.", "Add them up: 6 + 0 − 2 = 4, so the end is 4 degrees warmer."],
      sense: "Anyone who takes another route between the same two places finds the same 4 degrees.",
    },
    // A closed bag lies in a steady river.
    "136zzzc": {
      idea: "in-and-out", level: 1, options: [null, { mistake: "passing-is-starting" }, { mistake: "passing-is-starting" }],
      solution: ["There's no tap or drain in the bag, and water can hardly be squeezed.", "So the bag always holds the same amount, and as much has to leave as comes in.", "That makes out minus in zero, whatever the shape of the bag and however fast the river is."],
      sense: "A faster river sends more water in, but also just as much more out.",
    },
    // Into a box flows 7 liters a second, and out flow 10.
    "1h23w29": {
      idea: "in-and-out", level: 1,
      typed: [
        { value: 17, why: "You added the two. But the water flowing in only passes through, so it has to be subtracted.", mistake: "lost-direction", work: ["10 + 7 = 17"] },
        { value: 10, why: "That's everything that flows out. But 7 of those 10 liters came in from outside.", mistake: "passing-is-starting", work: ["10 liters come out"] },
        { value: 7, why: "That's what flows in. The tap makes up the rest of the 10.", mistake: "one-side-only" },
      ],
      solution: ["Each second 10 liters flow out, but only 7 flow in.", "The box can't make up the difference for long, so the rest has to start inside: 10 − 7 = 3 liters each second."],
      sense: "Without the tap, out and in would be equal.",
    },
    // Why do the flows between neighboring boxes cancel?
    "1e979bi": {
      idea: "skin-and-inside", level: 1, options: [{ mistake: "too-small-to-count" }, { mistake: "imagined-wall" }, null],
      solution: ["Look at the wall between two boxes, with water going through it from the left box into the right one.", "For the left box this is outflow, so it counts as plus. For the right box the same water is inflow, so it counts as minus.", "When you add up all the boxes, the two cancel. Only the flow through the outer skin has no partner."],
      sense: "It's like two people in a family handing each other money. The family as a whole has just as much as before.",
    },
    // Air moves along x, v = (4x, 0, 0), a cube from x = 1 m to x = 3 m.
    "1gui99": {
      idea: "skin-and-inside", level: 2,
      typed: [
        { value: 48, why: "That's what goes out on the right. On the left, 16 cubic meters come in each second.", mistake: "one-side-only", work: ["12 × 4 = 48"] },
        { value: 64, why: "You added the two sides. The air comes in on the left, so that side counts as minus.", mistake: "lost-direction", work: ["48 + 16 = 64"] },
        { value: 4, why: "That's the divergence, for one cubic meter. The cube has 8 of them.", mistake: "stopped-early", work: ["slope of 4x = 4"] },
        { value: 8, why: "You used the speeds at the two sides, but not their area of 4 square meters.", mistake: "stopped-early", work: ["12 − 4 = 8"] },
      ],
      solution: ["Only the two sides that face along x count, because the other four lie along the flow.", "On the right, at x = 3, the speed is 12 m/s and the area is 2 × 2 = 4 m², so 48 m³ go out each second.", "On the left, at x = 1, the speed is 4 m/s, so 16 m³ come in.", "The flux is 48 − 16 = 32 m³ per second.", "Now the inside: the divergence is 4 everywhere and the volume is 2 × 2 × 2 = 8 m³, and 4 × 8 = 32."],
      sense: "Both ways agree, as Gauss's theorem says. Either the air is getting thinner in there, or something is blowing it in.",
    },
    // The heater gives off 10 watts. How much flows through each square meter at 0.5 m?
    fwh3bv: {
      idea: "growing-balls", level: 1,
      typed: [
        { value: 12.73, why: "You used a flat disk, π r². The heat goes out in all directions through the whole skin of a ball, and that's four times as much.", mistake: "wrong-round-measure", work: ["π × 0.25 = 0.785", "10 / 0.785 = 12.7"] },
        { value: 1.592, why: "You didn't square the distance. A skin is an area, so it needs meters times meters.", mistake: "grows-evenly", work: ["4π × 0.5 = 6.28", "10 / 6.28 = 1.59"] },
        { value: 31.4, why: "You multiplied by the area. The heat is spread over it, so you have to divide.", mistake: "turned-over", work: ["10 × 3.14 = 31.4"] },
        { value: 19.1, why: "You divided by the volume of the ball. The heat goes through its skin.", mistake: "wrong-round-measure", work: ["(4/3) π × 0.125 = 0.524", "10 / 0.524 = 19.1"] },
      ],
      solution: ["Nothing is warming up anymore, so each second all 10 J go out through a ball of radius 0.5 m around the heater.", "Its skin is 4π × 0.5² = 3.14 m².", "10 / 3.14 = 3.18 W for each square meter."],
      sense: "At 1 m the skin is four times as large, so only 0.8 W go through each square meter.",
    },
    // A slab of stone 1 cm thick takes 1 minute. 3 cm?
    im7hru: {
      idea: "spreading-slowly", level: 1,
      typed: [
        { value: 3, why: "You let the time change in step with the thickness. But there's three times as much stone to warm, and the slope that drives the heat is also three times gentler.", mistake: "grows-evenly", work: ["3 × 1 = 3 minutes"] },
        { value: 27, why: "You used the cube of the thickness, and it should be the square. There's more stone to warm and the slope is gentler, so the 3 counts twice, not three times.", mistake: "wrong-round-measure", work: ["3 × 3 × 3 = 27"] },
        { value: 1 / 9, why: "It has to take longer to get through a thicker slab, not less time.", mistake: "turned-over", work: ["1 / 9 = 0.111"] },
      ],
      solution: ["3 cm is 3 times as thick as 1 cm.", "The time goes with the distance squared, so it takes 3 × 3 = 9 times as long.", "That's 9 × 1 = 9 minutes."],
      sense: "There's three times as much to warm, and only a third of the heat arrives each second. That makes nine.",
    },
    // In a wall the temperature falls in a straight line from 20° to 0°.
    "4e54vl": {
      idea: "spreading-slowly", level: 2, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["Look at a thin layer in the middle. Heat comes in from the warm side and leaves on the cold side.", "The flow is κ times the slope, and because the line is straight, the slope is the same on both sides of the layer.", "So as much heat goes out as comes in, and the temperature doesn't change."],
      sense: "The equation agrees. A straight line has no bend, so ∇²T is zero, and so is ∂T/∂t.",
    },
    // Water flows along y, v = (0, 3x, 0), a square from x = 1 m to x = 1.1 m.
    "106hh6y": {
      idea: "around-a-loop", level: 2,
      typed: [
        { value: 0.33, why: "That's only the right side. Coming down the left side, you walk against the water.", mistake: "one-side-only", work: ["3.3 × 0.1 = 0.33"] },
        { value: 0.63, why: "You added the two sides. On the left you're walking down, against the flow, so it counts as minus.", mistake: "lost-direction", work: ["0.33 + 0.30 = 0.63"] },
        { value: 3, why: "That's the curl, the circulation for each square meter. The square has an area of only 0.01.", mistake: "stopped-early", work: ["slope of 3x = 3"] },
        { value: 0.3, why: "One factor of 0.1 is missing. The speeds differ by 0.3 m/s, and the edge is only 0.1 m long. Or by Stokes, it's the curl times the area, and the area is 0.1 × 0.1.", mistake: "stopped-early", work: ["3 × 0.1 = 0.3"] },
      ],
      solution: ["Go around counterclockwise. Along the bottom and the top you only cross the flow, so they give nothing.", "Going up the right side, the water is with you at 3 × 1.1 = 3.3 m/s, which gives 3.3 × 0.1 = 0.33.", "Coming down the left side, it's against you at 3 m/s, which gives −3 × 0.1 = −0.30.", "That adds up to 0.03. Stokes agrees: the curl is 3 and the area is 0.1 × 0.1 = 0.01, so 3 × 0.01 = 0.03."],
      sense: "It's a small number because the loop is small. A loop with 100 times the area would have 100 times as much.",
    },
    // A record turns at 3 radians per second. Circle of radius 0.5 m.
    iq5x98: {
      idea: "around-a-loop", level: 2,
      typed: [
        { value: 2.356, why: "You used 3 as the curl. But the curl of a spinning body is twice its rate of turning.", mistake: "stopped-early", work: ["3 × 0.785 = 2.36"] },
        { value: 9.42, why: "You used 3 as the speed, but that's the rate of turning. At 0.5 m the speed is 1.5 m/s.", mistake: "stopped-early", work: ["3 × 3.14 = 9.42"] },
        { value: 1.178, why: "You multiplied the speed by the area of the circle. Along a loop, it's the length that counts.", mistake: "wrong-round-measure", work: ["1.5 × 0.785 = 1.18"] },
        { value: 1.5, why: "That's the speed on this circle. You still have to multiply it by the length of the circle.", mistake: "stopped-early", work: ["3 × 0.5 = 1.5"] },
      ],
      solution: ["At 0.5 m from the center, a point moves at 3 × 0.5 = 1.5 m/s, along the circle.", "The circle is 2π × 0.5 = 3.14 m long.", "The velocity is with you all the way around, so the circulation is 1.5 × 3.14 = 4.71 m²/s.", "Check it with Stokes: the curl is 2 × 3 = 6, the area is π × 0.5² = 0.785 m², and 6 × 0.785 = 4.71."],
      sense: "Two different methods give the same result, and that's a very good check.",
    },
    // In that whirl you draw a small loop outside the core.
    "43u3qm": {
      idea: "edge-knows", level: 2, options: [{ mistake: "round-means-curl" }, { mistake: "round-means-curl" }, null],
      solution: ["By Stokes, the circulation is the curl added up over the inside of the loop.", "All the curl of this whirlpool is in the core, and the core isn't inside your loop.", "So the sum is zero. The water is faster on the near side, but the path is longer on the far side, and the two cancel exactly."],
      sense: "A tiny paddle wheel there is carried around without turning on its own axle.",
    },
    // Air streams straight out from a point in space, 2 m/s everywhere. Divergence at 4 m.
    "179pfec": {
      idea: "round-sums", level: 2,
      typed: [
        { value: 0.5, why: "That's the rule for a flat plate, v/r. In space the skin of a ball grows in two directions, so it's 2 v/r.", mistake: "wrong-round-measure", work: ["2 / 4 = 0.5"] },
        { value: 2, why: "That's the speed. The divergence tells you how much new air each cubic meter needs every second.", mistake: "stopped-early" },
        { value: 16, why: "That's the slope of r² v. You still have to divide it by r², which is 16 here.", mistake: "stopped-early", work: ["4 r = 4 × 4 = 16"] },
        { value: 4, why: "You divided 4 r by r. In space you have to divide by r².", mistake: "wrong-round-measure", work: ["4 r / r = 4"] },
      ],
      solution: ["In space the skin of a ball grows with r², so follow r² v = 2 r².", "Its slope along r is 4 r.", "Divide by r², and you get 4 r / r² = 4 / r. At r = 4 m that's 1 per second."],
      sense: "The speed never changes, but the arrows fan out, so new air has to appear everywhere. Farther out it takes less.",
    },
    // A flat soap film in a ring bulges into a dome.
    "1uokgyq": {
      idea: "edge-knows", level: 2, options: [null, { mistake: "larger-sheet" }, { mistake: "open-or-closed" }],
      solution: ["By Stokes, the flux of a curl through a sheet is the circulation around its rim.", "The rim is the wire ring, and it hasn't moved.", "So the flux is the same through the flat film, the dome and any other film on this ring."],
      sense: "The film and the dome together make a closed bag. A curl never starts or ends in it, so what enters below leaves above.",
    },
  },
};
