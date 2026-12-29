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
    id: "path-matters", habit: "everyday", name: "Let the way decide",
    thinking: "A longer way costs more steps, more time and more fuel, so it seems that more must come together on it. For your legs that is true.",
    why: [
      "Take the winding road up a mountain or the steep path. Your feet know the difference, but the summit is equally high both ways. A detour that goes up 50 m also comes down those 50 m again.",
      "Slopes add up to the difference between the two ends. If two ways gave two results, you could go up by the one and down by the other, and be higher than before at the very same spot.",
    ],
    fix: "Ask first whether the field is a slope of something. If it is, look only at the two ends.",
    always: "Sum of slopes: end minus start, whatever lies between.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one part",
    thinking: "One piece stands out, because the most goes through it, or because it was the first one you worked out. The others are quiet, and they are easy to pass over.",
    why: [
      "Look only at the money that leaves your bank account, and you would think that you are ruined. The wages that come in belong to the same sum. One line of the list says nothing about the whole.",
      "The skin of a box has six sides, and a loop has four. Each of them gets its turn, even if the answer for some of them is zero.",
    ],
    fix: "Sketch the box or the loop and write a number at every side, also the zeros. Only then add.",
    always: "Write a number at every side before you add.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way counts as plus",
    thinking: "Your sizes are right. In the text a flow of 5 looks the same whether it comes in or goes out, or whether you walk with the stream or against it. So a sign got turned around.",
    why: [
      "Let 5 liters flow into a bag and 5 out of it each second. If both counted as plus, the bag would hide a tap of 10 liters. But the water only passes through.",
      "It is the same on a loop. Walk with the wind and back against it. The way back must take away what the way there has given, or a steady wind would seem to go around in circles.",
    ],
    fix: "Out is plus and in is minus. On a loop, going with the flow is plus and against it is minus. Decide this for each side before you calculate.",
    always: "Out plus, in minus. With the flow plus, against it minus.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as far, so half as much, or twice as thick, so twice as long. In daily life so many things go in step that it feels like a law.",
    why: [
      "Hold a lamp 1 m from a wall, then 2 m. The bright patch gets twice as wide and also twice as high. So the same light is spread over four times the area, not over twice as much.",
      "Heat in a thick slab is slow for two reasons. There is twice as much to warm up, and the slope that drives the heat is half as steep. Twice and twice makes four times as long.",
    ],
    fix: "Before you scale anything, find the power in the rule: a skin grows with r², a time of spreading with the distance squared.",
    always: "Ask for the power first. Skins and spreading times go with the square.",
  },
  {
    id: "wrong-round-measure", habit: "names", name: "Took the wrong round measure",
    thinking: "There is one rule for the way around, one for a flat area, one for a skin and one for the space inside. They look alike, and you took one of the others.",
    why: [
      "The units tell them apart. 2π r is a length, in meters. π r² and 4π r² are areas, in square meters. (4/3) π r³ is a volume, in cubic meters.",
      "The skin of a ball is exactly four times as large as a flat slice through its middle. Peel an orange and lay the pieces out: they fill about four circles as wide as the orange.",
    ],
    fix: "Say what you need: a way around, a flat area, a skin or a space. Then take the rule whose unit fits.",
    always: "Around 2π r, disk π r², skin of a ball 4π r².",
  },
  {
    id: "passing-is-starting", habit: "names", name: "Took passing through for starting",
    thinking: "A lot of water streams through, so it seems that a lot must come from there. A fast river, a wide opening or a bulging shape catches the eye.",
    why: [
      "Stand on a bridge over a big river. An enormous amount of water passes under you, and not a drop of it is made there. As much comes from the one side as goes to the other.",
      "Turn or stretch a net bag in the river, and the water crosses it in other places. But everything that enters still has to leave, so the total stays zero.",
    ],
    fix: "Do not ask how much passes. Ask how much more goes out than comes in.",
    always: "Out minus in tells what starts there, not how much passes.",
  },
  {
    id: "always-cancels", habit: "limits", name: "Let both sides cancel every time",
    thinking: "So much cancels in this lesson: a bag in a river, a loop in an even wind. So zero looks like a safe answer whenever the water runs straight and no tap is in sight.",
    why: [
      "A bag in a river gives zero for one reason only: the water is as fast on the one side as on the other. Let it be faster where it leaves, and more goes out than comes in.",
      "Walk 10 m with a wind of 3 m/s, and then 10 m back against a wind of 2 m/s. That is 30 less 20. The 10 that are left are not zero, though all the air moves straight ahead.",
    ],
    fix: "Work out both sides with their own numbers. Only equal ones cancel.",
    always: "It cancels only if both sides are equal. Look at both.",
  },
  {
    id: "round-means-curl", habit: "picture", name: "Took every bend for a whirl",
    thinking: "The water there belongs to a whirl, or it moves in a curve. So it seems that something must go around in there as well. The picture of a whirl is strong.",
    why: [
      "Sit in one car of a big Ferris wheel. You are carried around in a great circle, and still your head points up all the time. Going around and turning yourself are two things.",
      "Outside the core of a whirl, the water nearer to the middle is faster, and that would turn a tiny wheel one way. The bend of the path would turn it the other way. Both are equally strong, and the wheel does not turn. So a loop that leaves out the core gets as much help as hindrance.",
    ],
    fix: "Draw the loop and ask what lies inside it. Is the core in there? If not, the curl inside is zero, and so is the circulation.",
    always: "Not \"does it bend?\" but \"is there curl inside my loop?\"",
  },
  {
    id: "larger-sheet", habit: "part", name: "More area, so more goes through",
    thinking: "A larger net catches more fish, and a larger window lets in more light. So a film that bulges and grows should let more through.",
    why: [
      "Hold a hoop in a river, first with a flat net and then with a deep bag on it. All the water that goes through the hoop goes through the net, flat or deep. The deep bag has much more cloth, but its sides lie nearly along the water, and little goes through each patch.",
      "This holds for everything that neither starts nor ends on the way: water, a curl, a magnetic field. Then only the rim decides.",
    ],
    fix: "Ask whether something starts between the two sheets. If not, both let the same through.",
    always: "Same rim and no source between: same flux.",
  },
  {
    id: "open-or-closed", habit: "names", name: "Mixed up open and closed surfaces",
    thinking: "You remembered that something comes out as zero for a closed surface, and here a surface is curved. Curved and closed are easily taken for the same thing.",
    why: [
      "A bowl is curved, and it has a rim. An ant can walk over it from the inside to the outside. A ball has no rim, and the ant inside never gets out. That is what closed means.",
      "For a curl, the flux through a sheet is the circulation around its rim. With no rim, there is no circulation left, and the flux is zero. As long as there is a rim, it may be anything.",
    ],
    fix: "Look for a rim. If there is one, the surface is open, and Stokes is the rule to use.",
    always: "Has it a rim? Then it is not closed.",
  },
  {
    id: "too-small-to-count", habit: "adding", name: "Small, so it does not count",
    thinking: "Each piece is so tiny that it seems safe to drop it. In many estimates that is just what one does.",
    why: [
      "Drops are tiny as well, and a million of them fill a bathtub. When you cut a thing into more and more pieces, each piece gets smaller, but there are more and more of them.",
      "Something may be dropped only if it cancels, or if all the pieces together still shrink to nothing. That has to be shown, and it is not enough that each one is small.",
    ],
    fix: "Ask how many there are. Small times many can be anything.",
    always: "Small, but how many? Multiply before you drop it.",
  },
  {
    id: "imagined-wall", habit: "picture", name: "Took an imagined skin for a real wall",
    thinking: "In the drawing the box has lines around it, and lines look like walls. So it seems that nothing can get through, or that something builds up at them.",
    why: [
      "The boundary of your country is a line on a map too, and the wind blows across it without noticing. We draw the box in our mind, so that we can count what crosses it.",
      "If the box were real, it would change the flow, and then counting would tell us about the box and not about the water.",
    ],
    fix: "Think of the skin as a line drawn on a photograph. Everything passes through it freely, and we only count.",
    always: "The box is only drawn. Everything passes, and we count.",
  },
  {
    id: "fan-forgotten", habit: "picture", name: "Forgot that the arrows fan out",
    thinking: "You looked only at how the speed changes as you go outward. That is all there is in a straight pipe, and there it is right.",
    why: [
      "Spread the fingers of one hand. At the palm they touch, and at the tips there are wide gaps, though every finger is perfectly straight and equally thick. To close the gaps you would need more fingers farther out. It is the same with straight streams that fan out from one point.",
      "The way around a circle grows with r, and the skin of a ball with r². So even at a steady speed more goes out through the outer skin than comes in through the inner one.",
    ],
    fix: "Follow what crosses the whole circle or the whole ball: r v on a flat plate, r² v in space. Take the slope of that.",
    always: "In round flows follow r v or r² v, never v alone.",
  },
  {
    id: "rule-without-if", habit: "limits", name: "Used a rule without its condition",
    thinking: "The rule itself is right, and you have seen it work. What gets lost so easily is the small sentence that came with it: where it holds, and for what.",
    why: [
      "\"No curl means that it is a gradient\" was shown with loops that can be filled with a sheet. A loop around the core of a whirl cannot be filled without meeting the core, and there the rule breaks down. Nothing is wrong with it. It was used outside its place.",
      "In daily life you do this right without thinking. \"Green means go\" is a good rule, and still nobody walks off when a fire engine comes around the corner.",
    ],
    fix: "Say the condition along with the rule: for loops that can be filled, for every volume, for the same κ everywhere.",
    always: "Never say the rule without its \"if\".",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work.",
    why: [
      "The unit shows it. Square meters are not yet watts for each square meter. A slope is not yet a flow. A share for one cubic meter is not yet the amount for the whole box.",
      "Test it by changing the question. If the body were ten times as large, should the answer change? If your number does not notice, a step is missing.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers, and one of them went to the wrong side of the fraction. When there are squares and π about, that happens easily.",
    why: [
      "Make one number huge and look. Very far from a heater hardly any heat can arrive. If your way gives more and more, it is turned over.",
      "Or take a material in which heat spreads very quickly, with a large D. It must need less time, not more. So D has to divide.",
    ],
    fix: "Say it in words first: more of this, does it make more or less of that? Then see whether your sum does the same.",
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
    spot: "You go from one place to another through a field of slopes, such as height, temperature or voltage, and the rises and falls along the way are to be added up.",
    teach: [
      "Think of an elevator on a busy day. It starts on floor 3. It goes up 5 floors, down 2, up 4 and down 7. Where is it now? Add the rides: 5 − 2 + 4 − 7 = 0, so it is back on floor 3. Nobody needs to know where it stopped, how long it took or what the longest ride was. The rides add up to the last floor minus the first one.",
      "A path through a field works the same way. For each piece, take the slope along the piece times its length. That is one ride. All rides together are the value at the end minus the value at the start. In the sum ∫ ∇ψ · ds every place in the middle drops out, because one step ends where the next one begins.",
      "Mind the words \"along the piece\". Walk around a hill at the same height, and the ground may be steep, but along your step it does not rise. That piece counts as zero. The dot in ∇ψ · ds takes care of it.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "One curve is the height of a hill, the other its steepness, along a path of 10 km. Add up steepness times distance from the left edge to the top at 5 km. What must come out for a height of 1? And what comes out for the whole path, to the right edge? Then make the hill narrower. Does the sum to the top grow, because it gets steeper?",
      saw: "Up to the top the sum is 1, the height of the top less that of the edge. Over the whole path it is 0, as the minus part on the far side takes everything back. A narrower hill is steeper, but the climb is also shorter, and the area under the steepness stays the same. Only the two ends count.",
    },
    plan: [
      "Is the field a slope of something? Then only the two ends count.",
      "Cut the path into pieces with one slope each.",
      "For each piece: slope along the path × length, with its sign. A level piece gives zero.",
      "Add the pieces. The sum is the end minus the start.",
      "Is the path closed? Then the sum of the slopes must be zero.",
    ],
    say: {
      ask: "Two hikers go from the same hut to the same summit, one by the steep path and one by the long road. Who climbs more, when all rises and drops are counted with their signs?",
      points: ["Each step adds its small rise or drop", "The end of a step is the start of the next one", "So only the summit and the hut are left", "Both get the same sum"],
      model: "Both climb the same. Each step adds a small rise, or takes away a small drop. It ends where the next one starts, so all the heights in between cancel, and only the summit less the hut is left. The long road has more pieces, but more of them go down again. If the two sums differed, the summit would have two heights.",
    },
    step: "Adding up slopes along a path",
    before: { lesson: "conservative-forces", what: "why the work of gravity does not depend on the road" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [tell, unit, slopes, lengths, per, last] = r.pick([
          [(who: string) => `${who} carries a thermometer through a hall.`, "°", [-1.5, -1, -0.5, 0, 0.5, 1, 2], [2, 3, 4, 5, 6], "degrees per meter", "How much warmer is it at the end than at the start? (Below zero means colder.)"],
          [(who: string) => `${who} rides along a hilly road.`, "m", [-60, -40, -20, 0, 20, 30, 50], [1, 2, 3, 4, 5], "meters per kilometer", "How much higher is the end than the start? (Below zero means lower.)"],
          [(who: string) => `${who} follows a path through an electric landscape with a voltmeter.`, "V", [-20, -10, -5, 0, 5, 10, 30], [1, 2, 3, 4], "volts per meter", "How much higher is the voltage at the end than at the start? (Below zero means lower.)"],
        ] as const);
        const s: number[] = [0, 0, 0].map(() => r.pick(slopes)), l: number[] = [0, 0, 0].map(() => r.pick(lengths)), parts = s.map((n, i) => near(n * l[i])), value = near(parts.reduce((a, b) => a + b, 0)), far = unit === "m" ? "km" : "m";
        if (value === 0 || new Set(s).size < 3 || !s.some((n) => n < 0)) return null;
        const piece = (i: number) => (s[i] === 0 ? `${l[i]} ${far} on the level` : `${l[i]} ${far} with a slope of ${num(s[i])} ${Math.abs(s[i]) === 1 ? per.replace("s per", " per") : per}`), plain = parts.reduce((a, b) => a + Math.abs(b), 0);
        return {
          question: `${tell(r.pick(PEOPLE))} The way has three pieces: ${piece(0)}, ${piece(1)} and ${piece(2)}. ${last}`,
          ...asked(r, unit, "Slope along the path times length, for each piece. Then add, with the signs.", { value, why: `${s.map((n, i) => `${p(n)} × ${l[i]}`).join(" + ")} = ${chain(parts)} = ${num(value)}.` }, [
            { value: plain, why: "Where the slope is below zero it goes down, and that has to be taken away.", mistake: "lost-direction", work: [`${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(plain)}`] },
            { value: near(s.reduce((a, b) => a + b, 0)), why: "You added the slopes. A slope tells the change for each single step of the way, so it has to be multiplied by the length of its piece.", mistake: "stopped-early", work: [`${chain(s)} = ${num(near(s.reduce((a, b) => a + b, 0)))}`] },
            { value: parts[0], why: "That is only the first piece. The way goes on.", mistake: "one-side-only", work: [`${p(s[0])} × ${l[0]} = ${num(parts[0])}`] },
          ]),
          solution: [`For each piece take slope × length: ${s.map((n, i) => `${p(n)} × ${l[i]} = ${num(parts[i])}`).join(", ")}.`, `Together ${chain(parts)} = ${num(value)}${unit === "°" ? "°" : ` ${unit}`}.`],
          sense: "Any other way between the same two places would give the same result.",
          proof: () => { let at = 100; s.forEach((n, i) => { for (let q = 0; q < l[i] * 100; q++) at += n / 100; }); return at - 100; },
        };
      }
      if (level === 2) {
        const warm = r.chance(0.5), step = warm ? 0.5 : 1, most = warm ? 3 : 6, g = [r.not(-most, most, [0]) * step, r.not(-most, most, [0]) * step] as const, east = r.int(1, 6), north = r.int(1, 6), back = r.int(1, 4), one = g[0] * east, two = g[1] * north, three = -g[0] * back, value = one + two + three, go = (n: number, way: string) => `${n > 0 ? "rises" : "falls"} by ${many(Math.abs(n), way)}`;
        const [field, unit, name] = warm ? ["temperature", "°", "degree"] : ["voltage", "V", "volt"];
        if (value === 0 || back === east) return null;
        return {
          question: `Everywhere in a room the ${field} ${go(g[0], name)} for each meter east and ${go(g[1], name)} for each meter north. You walk ${east} m east, then ${north} m north, then ${back} m back west. By how much is the ${field} different where you arrive? (Below zero means lower.)`,
          ...asked(r, unit, "For each of the three pieces: slope along your step, times its length. Going west, the slope to the east counts the other way around.", { value, why: `${num(one)} ${plus(two)} ${plus(three)} = ${num(value)}. Or look at the ends: you are ${east - back === 0 ? "" : `${Math.abs(east - back)} m ${east > back ? "east" : "west"} and `}${north} m north of the start.` }, [
            { value: one + two - three, why: "Going west you walk against the direction of the first slope. So this piece counts the other way around.", mistake: "lost-direction", work: [`${num(one)} ${plus(two)} ${plus(-three)} = ${num(one + two - three)}`] },
            { value: one + two, why: `The way back west is missing. There the ${field} changes again.`, mistake: "one-side-only", work: [`${num(one)} ${plus(two)} = ${num(one + two)}`] },
            { value: g[0] + g[1], why: "Those are the slopes for a single meter each. Multiply them by the distances.", mistake: "stopped-early", work: [`${num(g[0])} ${plus(g[1])} = ${num(g[0] + g[1])}`] },
          ]),
          solution: [`East: ${p(g[0])} × ${east} = ${num(one)}. North: ${p(g[1])} × ${north} = ${num(two)}.`, `West: along this step the slope is ${num(-g[0])}, so ${p(-g[0])} × ${back} = ${num(three)}.`, `Together ${num(one)} ${plus(two)} ${plus(three)} = ${num(value)}.`],
          sense: `The short way to the same spot gives the same: ${p(g[0])} × ${p(east - back)} + ${p(g[1])} × ${north} = ${num(value)}.`,
          proof: () => { const at = (x: number, y: number) => g[0] * x + g[1] * y; return at(east - back, north) - at(0, 0); },
        };
      }
      if (r.chance(0.5)) {
        const E = r.pick([100, 200, 300, 400, 500, 800]), R = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), value = E * 2 * R;
        return {
          question: `Between two large plates the electric field is the same everywhere, ${E} volts per meter, and points to the right. A small charge is carried along half a circle of radius ${R} m, from its left end to its right end. By how many volts does the voltage drop on the way? (E = −∇φ.)`,
          right: { value, why: `Only the two ends count. They are ${num(2 * R)} m apart along the field, so ${E} × ${num(2 * R)} = ${num(value)} V.` },
          wrong: [
            { value: E * PI * R, why: "You used the length of the half circle. Much of that way leads across the field, and there the voltage does not change.", mistake: "path-matters", work: [`π × ${R} = ${num(PI * R, 4)} m`, `${E} × ${num(PI * R, 4)} = ${num(E * PI * R)} V`] },
            { value: E * R, why: `From the left end to the right end it is twice the radius.`, mistake: "one-side-only", work: [`${E} × ${R} = ${num(E * R)} V`] },
            { value: E, why: "That is the drop for a whole meter along the field.", mistake: "stopped-early" },
          ],
          typed: { unit: "V", hint: "E is made of the slopes of the voltage. So does the way matter, or only the two ends?" },
          solution: ["E is a field of slopes, so the sum along the way depends only on the two ends.", `Then take the easiest way: straight along the field from the left end to the right end. It is 2 × ${R} = ${num(2 * R)} m long.`, `The voltage drops by ${E} for each meter: ${E} × ${num(2 * R)} = ${num(value)} V.`],
          sense: "On the first half of the bend it is carried forward and sideways, on the second half forward and back sideways. Only forward counts.",
          // Along the half circle after all, in 20,000 small steps.
          proof: () => { let sum = 0; for (let i = 0; i < 20000; i++) { const t = (PI * (i + 0.5)) / 20000; sum += E * R * Math.sin(t) * (PI / 20000); } return sum; },
        };
      }
      const a = r.pick([1, 2, 3]), b = r.not(-4, 5, [0]), P = [r.int(0, 2), r.int(0, 3)], Q = [r.int(2, 4), r.int(1, 4)], f = (x: number, y: number) => a * x * x * y + b * y, value = f(Q[0], Q[1]) - f(P[0], P[1]), law = terms([a, "x² y"], [b, "y"]);
      if (value === 0 || f(P[0], P[1]) === 0 || Math.abs(value) > 150) return null;
      return {
        question: `A number field is ψ = ${law}. Somebody adds up ∇ψ · ds along a winding path from the point (${P.join(", ")}) to the point (${Q.join(", ")}). What comes out?`,
        ...asked(r, "", "You do not know the path, and you do not need it. What does the sum of all small rises give?", { value, why: `The sum is ψ(end) − ψ(start) = ${num(f(Q[0], Q[1]))} − ${p(f(P[0], P[1]))} = ${num(value)}.` }, [
          { value: f(Q[0], Q[1]), why: "That is the value at the end. The sum tells the change, so the value at the start has to be taken away.", mistake: "one-side-only", work: [`ψ(${Q.join(", ")}) = ${num(f(Q[0], Q[1]))}`] },
          { value: -value, why: "Start and end were exchanged. The sum is the end minus the start.", mistake: "lost-direction", work: [`${num(f(P[0], P[1]))} − ${p(f(Q[0], Q[1]))} = ${num(-value)}`] },
          { value: f(Q[0], Q[1]) + f(P[0], P[1]), why: "The two values were added. A climb is the difference between two heights.", mistake: "lost-direction", work: [`${num(f(Q[0], Q[1]))} + ${p(f(P[0], P[1]))} = ${num(f(Q[0], Q[1]) + f(P[0], P[1]))}`] },
        ], 0.4),
        solution: ["The path is not given, and it need not be. For a gradient the sum depends only on the two ends.", `At the end: ψ = ${terms([a, ""])} × ${Q[0]}² × ${Q[1]} ${b < 0 ? "−" : "+"} ${Math.abs(b)} × ${Q[1]} = ${num(f(Q[0], Q[1]))}.`, `At the start: ψ = ${terms([a, ""])} × ${P[0]}² × ${P[1]} ${b < 0 ? "−" : "+"} ${Math.abs(b)} × ${P[1]} = ${num(f(P[0], P[1]))}.`, `The sum is ${num(f(Q[0], Q[1]))} − ${p(f(P[0], P[1]))} = ${num(value)}.`],
        sense: "If you had been asked to do it along a certain path, you could still choose this way and save the work.",
        // Really walk, first along y and then along x, and add up the slopes.
        proof: () => { const [dx, dy] = [(Q[0] - P[0]) / 4000, (Q[1] - P[1]) / 4000]; let sum = 0; for (let i = 0; i < 4000; i++) sum += (a * P[0] ** 2 + b) * dy + 2 * a * (P[0] + (i + 0.5) * dx) * Q[1] * dx; return near(sum); },
      };
    },
  },
  {
    id: "in-and-out", name: "Out minus in",
    spot: "Something flows into a closed space and out of it, and you want to know what starts or ends inside, or how fast the stock in there changes.",
    teach: [
      "At each door of a museum stands a guard and counts. In one hour 130 people go in and 150 come out, over all doors. What does that tell you? There are two possibilities. Either the number of people inside has gone down by 20. Or it has stayed the same, and then 20 people came in some other way, through a door without a guard.",
      "That is all there is to flux. Out counts as plus, in counts as minus, and the sum over the whole skin is what comes out in all. If nothing can pile up inside, it tells how strong the tap in there is. If there is no tap, it tells how fast the stock runs down. If there are both: what comes out is what is made, plus what the stock loses.",
      "The same line serves for water, heat, charge and air. It needs only one thing: nothing may vanish without leaving. For heat it reads ∫ h · n dA = −dQ/dt, and with a heater inside, its power is added on the right.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the even stream. Water rushes through the ring all the time. What will the flux out of the ring be? Then choose the tap and put the ring beside it, and after that around it.",
      saw: "In the even stream the flux is 0: what comes in on the left leaves on the right. Beside the tap it is 0 as well, though the water streams through the ring. Around the tap it is 10, and it stays 10 when you make the ring larger. Only what starts inside shows up.",
    },
    plan: [
      "Draw the closed skin and find every place where something crosses it.",
      "Out is plus, in is minus. Add them all.",
      "Can the stock inside change? If not, the sum is the strength of the source.",
      "If it can: change of the stock = made inside − flux out.",
      "Watch the units: per second, per minute, per degree.",
    ],
    say: {
      ask: "More water leaves a lake through its outlet than all its streams bring in. What can you conclude?",
      points: ["Out minus in is above zero", "Either the lake is getting emptier", "or there is a source you cannot see, such as a spring at the bottom or rain", "If the level stays the same, it must be the source"],
      model: "Something has to make up for the difference. If the level of the lake sinks, the lake itself is giving the water, and nothing is strange. If the level stays the same, water must be coming in where I have not counted: springs at the bottom, or rain. The count at the edge tells me how much it is, without my having to dive.",
    },
    step: "Flux, written down",
    before: { lesson: "electromagnetism", what: "flux, the flow out of a closed surface" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [place, unit, flows, thing, f] = r.pick([["A lake keeps its level", "m³/s", ["a stream", "a second stream", "the outlet"], "springs at its bottom", 1], ["A tank stays exactly full", "L/min", ["a hose", "a thin pipe", "a drain"], "a hidden pipe", 1], ["The air in a hall keeps its density", "m³/s", ["the front door", "a window", "the chimney"], "a fan that blows in air from outside", 0.5], ["The number of cars in a village stays the same", "cars/min", ["the road from the west", "the road from the south", "the road to the north"], "a side road that nobody counted", 1]] as const);
        const a = r.int(2, 14) * f, b = r.int(2, 9) * f, value = r.int(1, 9) * f, out = a + b + value, second = flows[1].replace(/^a /, "the ");
        if (value === 1) return null;
        return {
          question: `${place}. Through ${flows[0]} ${num(a)} ${unit} come in, through ${flows[1]} another ${num(b)} ${unit}. Through ${flows[2]} ${num(out)} ${unit} go out. How much must come from ${thing}, in ${unit}?`,
          right: { value, why: `Out minus in: ${num(out)} − ${num(a)} − ${num(b)} = ${num(value)}. Nothing piles up, so that much has to start inside.` },
          wrong: [
            { value: out - a, why: `You left out what comes in through ${second}.`, mistake: "one-side-only", work: [`${num(out)} − ${num(a)} = ${num(out - a)}`] },
            { value: out + a + b, why: "What comes in was added to what goes out. In counts as minus.", mistake: "lost-direction", work: [`${num(out)} + ${num(a)} + ${num(b)} = ${num(out + a + b)}`] },
            { value: out, why: "That is all that leaves. Most of it only passes through.", mistake: "passing-is-starting", work: [`${num(out)} go out`] },
            { value: a + b, why: "That is what comes in at the counted places. Compare it with what goes out.", mistake: "stopped-early", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
          ],
          typed: { unit, hint: "Out is plus, in is minus. Count all the places where something crosses the edge." },
          solution: [`In come ${num(a)} + ${num(b)} = ${num(a + b)}, out go ${num(out)}.`, `The stock inside does not change. So the difference must start inside: ${num(out)} − ${num(a + b)} = ${num(value)} ${unit}.`],
          sense: "You did not have to look inside. The edge has told you.",
          proof: () => solve((s) => { let stock = 1000; for (let t = 0; t < 100; t++) stock += (a + b + s - out) / 100; return stock - 1000; }, 0, 100),
        };
      }
      if (level === 2 && r.chance(0.35)) {
        const [q1, q2] = [r.pick([20, 50, 80, 100, 200, 500]), r.pick([5, 10, 20, 40, 60, 100])], t = r.pick([2, 3, 4, 5, 8, 10]), start = r.pick([50, 100, 200, 400]), up = r.chance(0.5), into = up ? Math.max(q1, q2) : Math.min(q1, q2), out = up ? Math.min(q1, q2) : Math.max(q1, q2), value = start + (into - out) * t;
        if (into === out || value <= 0) return null;
        return {
          question: `A metal ball holds a charge of ${start} μC (millionths of a coulomb). Through one wire ${into} μC flow onto it each second, through another ${out} μC flow off. How much charge does it hold ${t} seconds later, in μC?`,
          right: { value, why: `Each second it changes by ${into} − ${out} = ${num(into - out)} μC. After ${t} s it holds ${start} ${plus((into - out) * t)} = ${num(value)} μC.` },
          wrong: [
            { value: Math.abs(into - out) * t, why: `That is only how much it changes. The ball already held ${start} μC.`, mistake: "stopped-early", work: [`${Math.abs(into - out)} × ${t} = ${num(Math.abs(into - out) * t)}`] },
            { value: start - (into - out) * t, why: "The change went in with the wrong sign. What flows on makes the charge grow.", mistake: "lost-direction", work: [`${start} ${plus(-(into - out) * t)} = ${num(start - (into - out) * t)}`] },
            { value: start + into * t, why: "You left out the wire through which charge flows off.", mistake: "one-side-only", work: [`${start} + ${into} × ${t} = ${num(start + into * t)}`] },
            { value: start, why: "Charge does flow through all the time. But as much flows on as off only when the two currents are equal.", mistake: "always-cancels" },
          ].filter((w) => w.value > 0),
          typed: { unit: "μC", hint: "Charge is neither made nor lost. What flows on, less what flows off, stays on the ball." },
          solution: ["Charge is neither made nor lost, so the ball keeps the difference between what comes and what goes.", `Each second that is ${into} − ${out} = ${num(into - out)} μC.`, `In ${t} seconds it makes ${num((into - out) * t)} μC.`, `Together with the ${start} μC from before: ${num(value)} μC.`],
          sense: "This is ∂ρ/∂t = −∇ · j, told for a whole body: the flux of the current out of it is what its charge loses.",
          proof: () => { let q = start; for (let i = 0; i < 1000; i++) { q += (into * t) / 1000; q -= (out * t) / 1000; } return q; },
        };
      }
      if (level === 2) {
        const [thing, C, made, lost, how] = r.pick([["A pot of soup", r.pick([8000, 10000, 12000, 16000]), r.pick([0, 100, 200, 300]), r.pick([400, 500, 600, 800]), "The stove"], ["A closed room with all its furniture", r.pick([200000, 300000, 400000, 500000]), r.pick([200, 500, 800, 1500]), r.pick([1000, 1200, 2000, 2400]), "A heater"], ["A water tank", r.pick([400000, 500000, 800000]), r.pick([1000, 2000, 3000]), r.pick([200, 300, 500]), "A heating coil"]] as const);
        const net = made - lost, value = (net * 60) / C;
        if (Math.abs(net) < 100) return null;
        return {
          question: `${thing} loses ${num(lost)} joules of heat a second through its surface. ${how} gives it ${made ? `${num(made)} joules a second` : "nothing, because it is off"}. Warming it by one degree takes ${num(C)} joules. By how many degrees does its temperature change in one minute? (Below zero means that it falls.)`,
          ...asked(r, "°", "What comes in each second, less what goes out. Then a whole minute. Then share it by the joules for each degree.", { value, why: `Each second ${num(made)} − ${num(lost)} = ${num(net)} J, in a minute ${num(net * 60)} J, and ${num(net * 60)} / ${num(C)} = ${num(value)}°.` }, [
            { value: -value, why: `The size is right. ${net < 0 ? "More goes out than comes in, so it must get colder." : "More comes in than goes out, so it must get warmer."}`, mistake: "lost-direction", work: [`${num(lost)} − ${num(made)} = ${num(-net)}`] },
            { value: (-lost * 60) / C, why: made ? "You counted only what is lost. Heat also comes in." : "", mistake: "one-side-only", work: [`−${num(lost)} × 60 / ${num(C)} = ${num((-lost * 60) / C)}`] },
            { value: ((made + lost) * 60) / C, why: "What goes out was added to what comes in. Out has to be taken away.", mistake: "lost-direction", work: [`${num(made)} + ${num(lost)} = ${num(made + lost)}`] },
            { value: net / C, why: "That is the change in one second. A minute has 60 of them.", mistake: "stopped-early", work: [`${num(net)} / ${num(C)} = ${num(net / C)}`] },
          ].filter((w) => w.why)),
          solution: [`Heat does not vanish. Each second ${num(made)} J come in and ${num(lost)} J go out, so the stock changes by ${num(net)} J.`, `In 60 seconds that is ${num(net * 60)} J.`, `One degree takes ${num(C)} J, so the temperature changes by ${num(net * 60)} / ${num(C)} = ${deg(value)}.`],
          sense: `${net < 0 ? "It cools" : "It warms up"}, because ${net < 0 ? "more goes out than comes in" : "more comes in than goes out"}.`,
          proof: () => { let T = 50; for (let s = 0; s < 60; s++) { T += made / C; T -= lost / C; } return T - 50; },
        };
      }
      if (r.chance(0.5)) {
        const faces = [r.int(-9, 12), r.int(-9, 12), r.int(-6, 9), r.int(-6, 9), r.int(-5, 8), r.int(-5, 8)].map((n) => n * 10), flux = faces.reduce((a, b) => a + b, 0), value = EPSILON * flux, text = (n: number) => `${num(round(n, 3))} C`, plain = faces.reduce((a, b) => a + Math.abs(b), 0), most = Math.max(...faces);
        if (Math.abs(flux) < 40 || !faces.some((n) => n < 0) || faces.includes(0)) return null;
        return {
          question: `The electric flux out of the six sides of a closed box is measured: ${faces.map((n) => num(n)).join(", ")}, in V·m. Below zero means that the field goes in. How much charge is in the box? (Flux out = charge inside / ε₀, with ε₀ = 8.85 × 10⁻¹².)`,
          right: { text: text(value), value, why: `The sum over all six sides is ${num(flux)} V·m, and ε₀ times that is ${num(round(value, 3))} C.` },
          wrong: r.some([
            { text: text(EPSILON * plain), value: EPSILON * plain, why: "Where the field goes in, the side counts as minus. You counted all sides as plus.", mistake: "lost-direction", work: [`${faces.map((n) => Math.abs(n)).join(" + ")} = ${num(plain)}`] },
            { text: text(EPSILON * most), value: EPSILON * most, why: "You used only the side with the strongest flow. The box has six.", mistake: "one-side-only", work: [`ε₀ × ${num(most)}`] },
            { text: text(flux / EPSILON), value: flux / EPSILON, why: "You divided by ε₀. From flux = q / ε₀ follows q = ε₀ × flux.", mistake: "turned-over", work: [`${num(flux)} / ε₀ = ${num(round(flux / EPSILON, 3))}`] },
            { text: text(-value), value: -value, why: `The size is right. But in all, more field goes ${flux > 0 ? "out than in, and that means plus" : "in than out, and that means minus"} charge inside.`, mistake: "lost-direction" },
          ], 3),
          solution: [`Add up all six sides with their signs: ${chain(faces)} = ${num(flux)} V·m.`, "By the first law of electricity this is the charge inside divided by ε₀.", `So q = ε₀ × ${p(flux)} = 8.85 × 10⁻¹² × ${p(flux)} = ${num(round(value, 3))} C.`],
          sense: `${flux < 0 ? "More field goes in than out, so there is minus charge inside." : "More field goes out than in, so there is plus charge inside."} It is about ${num(Math.abs(value) / 1.602e-19 / 1e9, 2)} billion elementary charges.`,
          proof: () => { let q = 0; for (const side of faces) for (let i = 0; i < 100; i++) q += (EPSILON * side) / 100; return q; },
        };
      }
      const [stuff, C] = r.pick([["steel", 3.6e6], ["aluminum", 2.4e6], ["copper", 3.4e6], ["brick", 1.6e6]] as const), edge = r.pick([0.05, 0.1, 0.2]), h = r.pick([200, 500, 800, 1000, 1500, 2000]), made = r.pick([10, 20, 50, 100, 200, 400]), minutes = r.pick([1, 5, 10]);
      const skin = 6 * edge * edge, lost = near(h * skin), net = near(made - lost), need = near(C * edge ** 3), value = (net * minutes * 60) / need, long = minutes === 1 ? "a minute" : `${minutes} minutes`;
      if (Math.abs(net) < 0.15 * lost || Math.abs(value) > 40 || Math.abs(value) < 0.2) return null;
      return {
        question: `A cube of ${stuff} with edges of ${edge} m stands in a cold draft. Through each square meter of its skin ${num(h)} joules of heat leave every second. A heating wire inside it gives ${made} joules a second. Warming one cubic meter of ${stuff} by one degree takes ${num(C)} joules. By how many degrees does the temperature of the cube change in ${long}, if this goes on? (Below zero means that it falls.)`,
        ...asked(r, "°", "First the flux out: how many square meters of skin does a cube have? Then compare it with what the wire gives. Last, how much heat does this small cube need for one degree?", { value, why: `Out go ${num(h)} × ${num(skin)} = ${num(lost)} J a second, and the wire makes ${made}. So the cube ${net > 0 ? "gains" : "loses"} ${num(Math.abs(net))} J a second. One degree takes ${num(need)} J, and in ${long} that makes ${num(value)}°.` }, [
          { value: ((made - h * edge * edge) * minutes * 60) / need, why: "That is the heat that leaves through one side. A cube has six.", mistake: "one-side-only", work: [`${num(h)} × ${num(edge * edge)} = ${num(h * edge * edge)} J/s`, `${made} − ${num(h * edge * edge)} = ${num(made - h * edge * edge)} J/s`] },
          { value: -value, why: net > 0 ? "The size is right. But more is made inside than leaves, so it must get warmer." : "The size is right. But more leaves than is made inside, so it must get colder.", mistake: "lost-direction", work: [`${num(lost)} − ${made} = ${num(-net)} J/s`] },
          { value: (-lost * minutes * 60) / need, why: "You left out the wire. The cube loses only what the wire does not make up for.", mistake: "one-side-only", work: [`−${num(lost)} × ${minutes * 60} / ${num(need)} = ${num((-lost * minutes * 60) / need)}`] },
          { value: net / need, why: `That is the change in one second. The question asks for ${long}.`, mistake: "stopped-early", work: [`${num(net)} / ${num(need)} = ${num(net / need)}`] },
        ]),
        solution: [
          `The skin of the cube is 6 × ${edge} × ${edge} = ${num(skin)} m². So the flux out is ${num(h)} × ${num(skin)} = ${num(lost)} J a second.`,
          `Heat does not vanish: the change of the stock is what is made, less what goes out. That is ${made} − ${num(lost)} = ${num(net)} J a second.`,
          `In ${long} it adds up to ${num(net)} × ${minutes * 60} = ${num(net * minutes * 60)} J.`,
          `The cube has ${edge} × ${edge} × ${edge} = ${num(edge ** 3)} m³, so one degree takes ${num(C)} × ${num(edge ** 3)} = ${num(need)} J.`,
          `${num(net * minutes * 60)} / ${num(need)} = ${deg(value)}.`,
        ],
        sense: `This is ∫ h · n dA = −dQ/dt with a heater inside. The temperature would hold still if the wire gave ${num(lost)} J a second.`,
        // Six faces, second by second.
        proof: () => { let T = 40; for (let s = 0; s < minutes * 60; s++) { for (let face = 0; face < 6; face++) T -= (h * edge * edge) / need; T += made / need; } return T - 40; },
      };
    },
  },
  {
    id: "skin-and-inside", name: "The skin tells the sum of the inside",
    spot: "The flux out of a box, a ball or an odd shape is asked, and the divergence inside is known or can be found. Or the question is why the inner walls drop out.",
    teach: [
      "A hundred people stand in a hall and pass coins to their neighbors. Afterward everybody writes down one number: how many coins I gave away, less how many I got. Now add up all hundred numbers. A coin that went from Ana to Ben stands in Ana's number as +1 and in Ben's as −1, so it drops out. What is left? Only the coins that were passed out through the doors of the hall.",
      "The people are tiny boxes, and the number of each one is its divergence times its volume. Add up all the boxes, and everything that crosses a wall between two of them drops out. Only the outer skin is left. That is Gauss's theorem, and there is nothing else in it.",
      "So a flux can be worked out in two ways. Along the skin: for each side, the part of v that points out, times the area. Or inside: the divergence times the volume, if it is the same everywhere. If it is not, add it up over the inside. Take the easier way, and use the other one as a check.",
      "If the divergence is the same everywhere, the shape does not matter at all. A potato and a cube with the same volume have the same flux.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Spreading and make the ring small. Then make it as large as you can. The ring gets 7 times as wide and so 49 times as large. What happens to the flow out divided by the area? And what must have happened to the flow out itself?",
      saw: "The number stays 2. So the flow out itself has grown 49 times, just as the area has. Every small patch inside the ring adds its own share, and the edge shows the sum of them all. Moving the ring to another place changes nothing, because here the divergence is 2 everywhere.",
    },
    plan: [
      "Find the divergence. Is it the same everywhere inside?",
      "If yes: flux out = divergence × volume. The shape does not matter.",
      "If no: go along the skin, or add up thin slices.",
      "Along the skin, only the part of v that points straight out counts. Sides along the flow give zero.",
      "Do it the other way as well, and compare.",
    ],
    say: {
      ask: "How can the skin of a body know what is going on deep inside, though nobody looks in there?",
      points: ["Cut the body into tiny boxes", "What leaves one box enters the next, so the inner walls drop out", "What is made in a box has to be passed on, from box to box", "It can end only at the skin"],
      model: "Think of tiny boxes. Water that wells up in one of them must go somewhere, so it is passed on to the next box, and from there to the next, until it gets to the skin. In the sum over all boxes every inner wall is counted twice, once as out and once as in, and drops out. So the flow through the skin is the sum of all that is made inside.",
    },
    step: "Gauss's theorem",
    before: { lesson: "fields", what: "how to work out a divergence from the slopes" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [a, b, c] = [r.int(-3, 6), r.int(-3, 6), r.int(-3, 5)], div = a + b + c, V = r.pick([0.2, 0.3, 0.5, 2, 3, 4, 5, 8]), value = near(div * V), body = r.pick(["a net in the shape of a potato", "a lumpy net bag", "a wire cage", "a round net", "a net like a fish trap"]), side = Math.cbrt(V);
        if (div === 0 || [a, b, c].includes(0)) return null;
        return {
          question: `The velocity of a flow is v = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}), in meters and seconds. Somewhere in it hangs ${body} with a volume of ${V} cubic meters. What is the flux out of it?`,
          ...asked(r, "m³/s", "Along such a skin nobody can calculate. What does Gauss's theorem offer instead?", { value, why: `The divergence is ${chain([a, b, c])} = ${num(div)} everywhere, so the flux is ${num(div)} × ${V} = ${num(value)} m³/s, whatever the shape.` }, [
            { value: div, why: "That is the divergence, the outflow for each cubic meter. Multiply it by the volume.", mistake: "stopped-early", work: [`${chain([a, b, c])} = ${num(div)}`] },
            { value: near((Math.abs(a) + Math.abs(b) + Math.abs(c)) * V), why: "A minus sign was lost. Along one direction the flow closes in.", mistake: "lost-direction", work: [`${[a, b, c].map((n) => Math.abs(n)).join(" + ")} = ${Math.abs(a) + Math.abs(b) + Math.abs(c)}`] },
            { value: near(a * V), why: "That counts only the sides that stand across x. The flow also crosses the others.", mistake: "one-side-only", work: [`${num(a)} × ${V} = ${num(near(a * V))}`] },
            { value: div / V, why: "You divided by the volume. A larger body has more sources in it, not fewer.", mistake: "turned-over", work: [`${num(div)} / ${V} = ${num(div / V)}`] },
          ]),
          solution: [`The divergence is ${chain([a, b, c])} = ${num(div)} per second, at every place.`, `Gauss: the flux out through the skin is the divergence added up over the inside, ${num(div)} × ${V} = ${num(value)} m³/s.`],
          sense: "Any other shape with the same volume, at any other place in this flow, would give the same.",
          // Take a cube with this volume at some odd place and count along its skin.
          proof: () => outOfBox((x, y, z) => [a * x, b * y, c * z], [0.7, -0.4, 1.3], [0.7 + side, -0.4 + side, 1.3 + side]),
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 6, -2, -3]), x1 = r.pick([0.5, 1, 1.5, 2, 3]), long = r.pick([0.5, 1, 2, 3]), wide = r.pick([1, 2, 3]), tall = r.pick([1, 2, 0.5]), x2 = x1 + long, A = wide * tall, value = k * long * A, shift = r.pick([0, 0, 2, 5]), v = (x: number) => k * x + shift, thing = r.pick(["Air", "Gas", "Smoke", "Steam"]);
        if (v(x1) === 0 || v(x2) === 0 || v(x1) * v(x2) < 0 || Math.abs(v(x2)) > 25) return null;
        return {
          question: `${thing} moves along x with v = (${terms([k, "x"], [shift, ""])}, 0, 0), in meters and seconds. A box reaches from x = ${num(x1)} m to x = ${num(x2)} m. It is ${wide} m wide and ${tall} m high. What is the flux out of it?`,
          ...asked(r, "m³/s", "Only the two sides that stand across x count. At the left one the flow goes in, at the right one it goes out, if v is above zero.", { value, why: `Skin: ${p(v(x2))} × ${num(A)} − ${p(v(x1))} × ${num(A)} = ${num(value)}. Inside: ${p(k)} × ${num(long * A)} = ${num(value)}.` }, [
            { value: v(x2) * A, why: `That goes through the side at x = ${num(x2)}. Through the side at x = ${num(x1)} something flows as well.`, mistake: "one-side-only", work: [`${p(v(x2))} × ${num(A)} = ${num(v(x2) * A)}`] },
            { value: (v(x2) + v(x1)) * A, why: "On one side it comes in, and that counts with the opposite sign.", mistake: "lost-direction", work: [`${num(v(x2) * A)} + ${p(v(x1) * A)} = ${num((v(x2) + v(x1)) * A)}`] },
            { value: k, why: "That is the divergence, for one cubic meter. Multiply it by the volume of the box.", mistake: "stopped-early", work: [`slope of vx along x = ${num(k)}`] },
            { value: 0, why: `As much would come in as goes out only if the speed were the same on both sides. It is ${num(v(x1))} at one and ${num(v(x2))} at the other.`, mistake: "always-cancels" },
          ]),
          solution: [`The side at x = ${num(x2)} has ${num(A)} m², and there v is ${num(v(x2))}. The outflow is ${p(v(x2))} × ${num(A)} = ${num(v(x2) * A)} m³/s.`, `At x = ${num(x1)} the outward direction is to the left, so v = ${num(v(x1))} counts the other way around: ${num(-v(x1) * A)}.`, `The other four sides lie along the flow and give nothing. Together ${num(v(x2) * A)} ${plus(-v(x1) * A)} = ${num(value)}.`, `The other way: the divergence is ${num(k)} and the volume ${num(long)} × ${num(A)} = ${num(long * A)} m³, so ${p(k)} × ${num(long * A)} = ${num(value)}.`],
          sense: value > 0 ? `There need not be a tap in there. ${thing} can stretch, so it may be getting thinner.` : `Below zero: more comes in than goes out. ${thing} can be squeezed, so it may be getting denser.`,
          proof: () => area(() => k * A, x1, x2, 100),
        };
      }
      if (r.chance(0.5)) {
        const c = r.pick([1, 2, 3, 0.5]), x1 = r.int(0, 3), x2 = x1 + r.int(1, 3), A = r.pick([0.5, 1, 2, 3, 4]), value = c * (x2 * x2 - x1 * x1) * A, long = x2 - x1;
        // Nobody stands in a wind of more than 30 m/s and reads off its speed.
        if (c * x2 * x2 > 30) return null;
        return {
          question: `Air moves along x with v = (${terms([c, "x²"])}, 0, 0), in meters and seconds. A box reaches from x = ${x1} m to x = ${x2} m, and its two ends have ${A} square ${A === 1 ? "meter" : "meters"} each. What is the flux out of it?`,
          right: { value, why: `Out at x = ${x2}: ${num(c * x2 * x2)} × ${A} = ${num(c * x2 * x2 * A)}. In at x = ${x1}: ${num(c * x1 * x1)} × ${A} = ${num(c * x1 * x1 * A)}. The difference is ${num(value)} m³/s.` },
          wrong: [
            { value: 2 * c * x2 * long * A, why: `You took the divergence at the right end for the whole box. Here it changes from place to place: it is ${terms([2 * c, "x"])}.`, mistake: "one-side-only", work: [`${num(2 * c * x2)} × ${num(long * A)} = ${num(2 * c * x2 * long * A)}`] },
            { value: 2 * c * x1 * long * A, why: `You took the divergence at the left end for the whole box. Farther along it is larger.`, mistake: "one-side-only", work: [`${num(2 * c * x1)} × ${num(long * A)} = ${num(2 * c * x1 * long * A)}`] },
            { value: c * x2 * x2 * A, why: x1 ? "You left out what comes in at the other end." : "", mistake: "one-side-only", work: [`${num(c * x2 * x2)} × ${A} = ${num(c * x2 * x2 * A)}`] },
            { value: c * long * long * A, why: "You squared the length of the box. But the speeds at the ends go with x², each with its own x.", mistake: "grows-evenly", work: [`${terms([c, ""])} × ${long}² × ${A} = ${num(c * long * long * A)}`] },
            { value: c * (x2 * x2 + x1 * x1) * A, why: "What comes in was added. It has to be taken away.", mistake: "lost-direction", work: [`${num(c * x2 * x2 * A)} + ${num(c * x1 * x1 * A)}`] },
          ].filter((w) => w.value > 0 && w.why),
          typed: { unit: "m³/s", hint: "Here the divergence is not the same everywhere, so go along the skin. Which speed is there at each of the two ends?" },
          solution: [`Go along the skin. At x = ${x2} the speed is ${terms([c, ""])} × ${x2}² = ${num(c * x2 * x2)} m/s, so ${num(c * x2 * x2 * A)} m³/s go out.`, `At x = ${x1} it is ${num(c * x1 * x1)} m/s, so ${num(c * x1 * x1 * A)} m³/s come in.`, `Out minus in: ${num(value)} m³/s.`, `Inside it is the same: the divergence ${terms([2 * c, "x"])} is on average ${num(c * (x1 + x2))}, and times the volume of ${num(long * A)} m³ that is ${num(value)}.`],
          sense: "Twice the box is not twice the flux here, because farther along the sources are stronger.",
          // Add up the divergence over the inside, slice by slice.
          proof: () => area((x) => 2 * c * x * A, x1, x2),
        };
      }
      const h = r.pick([2, 3, 4, 5, 6, 9, 12]), A = r.pick([4, 5, 6, 8, 10, 15, 20, 30]), value = (h * A) / 3, base = r.pick(["a square", "a circle", "a star", "a triangle", "an oval"]);
      return {
        question: `A cone-shaped body has its tip at the center, x = y = z = 0, and widens upward to a flat top at the height ${h} m. The top is ${base} of ${A} square meters. Take the field v = (x, y, z), whose arrows all point straight away from the center. Use Gauss's theorem to find the volume of the body.`,
        right: { value, why: `Only the top lets anything through: ${h} × ${A} = ${h * A}. The divergence is 3, so 3 × volume = ${h * A}, and the volume is ${num(value)} m³.` },
        wrong: [
          { value: h * A, why: "That is the flux through the top. It is three times the volume, because the divergence is 3.", mistake: "stopped-early", work: [`${h} × ${A} = ${h * A}`] },
          { value: 3 * h * A, why: "The 3 went to the wrong side. Flux = 3 × volume, so the flux has to be divided.", mistake: "turned-over", work: [`3 × ${h * A} = ${num(3 * h * A)}`] },
        ],
        typed: { unit: "m³", hint: "How do the arrows run along the slanted sides? And what is the upright part of v on the top, where z is the same everywhere?" },
        solution: ["The arrows start at the tip, so along the slanted sides they lie in the surface. Nothing goes through there.", `On the flat top z is ${h} everywhere, so the upright part of v is ${h}. The flux is ${h} × ${A} = ${h * A}.`, "Inside, the divergence is 1 + 1 + 1 = 3 everywhere, so the flux is 3 times the volume.", `3 × volume = ${h * A}, and the volume is ${num(value)} m³.`],
        sense: "One third of the base times the height, for every pyramid and every cone, whatever the shape of the base. This is why.",
        // Stack thin slices, each a smaller copy of the top.
        proof: () => area((z) => A * (z / h) ** 2, 0, h),
      };
    },
  },
  {
    id: "growing-balls", name: "The same flow through ever larger balls",
    spot: "Something streams evenly to all sides from a small source, such as heat, light or an electric field, and you want its strength at some distance.",
    teach: [
      "Hang a lamp inside a small paper lantern, and this one inside a much larger lantern. Each second all the light of the lamp passes through the small lantern, and a moment later the same light passes through the large one. Nothing is lost on the way. But the large lantern has more paper, so each hand's breadth of it gets less light.",
      "How much less? Make the lantern twice as wide. Its paper gets twice as long around and twice as high, so it has four times the area. Each patch gets a quarter. At three times the distance it is a ninth. The skin of a ball has 4π r², so the flow for each square meter is W / (4π r²).",
      "Nobody has put the square into the law of nature. It comes from the skin of a ball. That is why heat, light, sound, gravity and the electric field of a charge all fall off in the same way, as long as they spread to all sides and nothing is swallowed. If the source is not a point but a long pipe, the skin is a cylinder, which grows only as r, and the flow falls off as 1/r.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "Set the radius of the charged ball to 1. Outside, its field is a flux through growing balls, like the heat around a heater. It is 1 at the distance 1. What will it be at 2, and what at 4? Guess first, then read it off.",
      saw: "At 2 it is 0.25 and at 4 it is 0.06. Each time you double the distance, a quarter is left. It makes no difference whether the charge sits all through the ball or only on its surface. From outside, a ball around it catches the same flux.",
    },
    plan: [
      "Is it steady, and does it go evenly to all sides? Then the same amount passes every ball around the source.",
      "Work out the skin of the ball: 4π r². For a long pipe it is 2π r times the length.",
      "Divide the power of the source by this area.",
      "To compare two distances, take the ratio and square it.",
      "Farther out must be weaker.",
    ],
    say: {
      ask: "Why is the light of a lamp at twice the distance four times weaker, and not half as strong?",
      points: ["No light is lost on the way", "It is spread over the skin of a larger ball", "The skin grows with the square of the distance", "So each square meter gets a quarter"],
      model: "On its way out the light is not used up. It is only spread thinner. At twice the distance it has to cover the skin of a ball that is twice as wide. Such a skin is twice as large in one direction and twice as large in the other, so four times in all. The same light on four times the area makes a quarter for each square meter.",
    },
    step: "A heater in the ground",
    before: { lesson: "electromagnetism", what: "how the field of a charge follows from the skin of a ball" },
    make: (r, level): Made | null => {
      const [source, powers, dists] = r.pick([["A small heater buried deep in the ground has been on for a long time. It gives off", [10, 20, 40, 60, 100], [0.2, 0.4, 0.5, 0.8, 1, 2]], ["A bare lamp in the middle of a dark hall gives off", [5, 8, 10, 15, 20], [1, 1.5, 2, 3, 4, 5]], ["A loudspeaker high above a field sends sound evenly to all sides. It gives off", [0.5, 2, 5, 10], [2, 5, 10, 20, 50]], ["A radio beacon in space sends to all sides alike. It gives off", [50, 100, 200, 500], [10, 20, 50, 100]]] as const);
      const W: number = r.pick(powers), d: number = r.pick(dists), skin = 4 * PI * d * d, value = W / skin;
      /** Cuts the ball into rings and lets each one catch its share. */
      const spread = (power: number, radius: number) => power / area((t) => 2 * PI * radius * Math.sin(t) * radius, 0, PI, 400);
      if (level === 1) return {
        question: `${source} ${num(W)} joules a second. How many of these joules go through each square meter at a distance of ${num(d)} m, each second?`,
        right: { value, why: `The ball around it has a skin of 4π × ${num(d)}² = ${num(skin, 4)} m², and ${num(W)} / ${num(skin, 4)} = ${num(value)} W for each square meter.` },
        wrong: [
          { value: W / (PI * d * d), why: "π r² is a flat disk. The flow goes to all sides, through the whole skin of a ball, and that is 4π r².", mistake: "wrong-round-measure", work: [`${num(W)} / (π × ${num(d)}²) = ${num(W / (PI * d * d))}`] },
          { value: W / (2 * PI * d), why: "2π r is the way around a circle, in meters. You need an area.", mistake: "wrong-round-measure", work: [`${num(W)} / (2π × ${num(d)}) = ${num(W / (2 * PI * d))}`] },
          { value: W / (4 * PI * d), why: "The distance was not squared. A skin grows in both of its directions.", mistake: "grows-evenly", work: [`${num(W)} / (4π × ${num(d)}) = ${num(W / (4 * PI * d))}`] },
          { value: W * skin, why: "You multiplied by the area. The larger the ball, the less is left for each square meter.", mistake: "turned-over", work: [`${num(W)} × ${num(skin, 4)} = ${num(W * skin)}`] },
        ],
        typed: { unit: "W/m²", hint: "All of it goes through the skin of a ball with this radius. How many square meters are that?" },
        solution: [`All ${num(W)} J of each second go through the skin of a ball of radius ${num(d)} m.`, `This skin has 4π × ${num(d)}² = ${num(skin, 4)} m².`, `${num(W)} / ${num(skin, 4)} = ${num(value)} W for each square meter.`],
        sense: `Twice as far away it would be a quarter of that, ${num(value / 4)}.`,
        proof: () => spread(W, d),
      };
      if (level === 2) {
        const near1 = r.pick([1, 2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 1.5, 2.5]), far = near1 * k, h = r.pick([18, 36, 45, 72, 90, 100, 180, 200, 225]), kind = r.int(0, 1), [thing, what2] = r.pick([["A lamp", "light"], ["A campfire", "heat"], ["A siren on a roof", "sound"], ["A small hot stove", "heat"]] as const);
        const small = h / (k * k);
        if (kind === 0) return {
          question: `${thing} spreads evenly to all sides. At ${near1} m each square meter gets ${h} units of ${what2} a second. How many does it get at ${num(far)} m?`,
          right: { value: small, why: `${num(far)} m is ${num(k)} times as far, so the ball has ${num(k)}² = ${num(k * k)} times the skin: ${h} / ${num(k * k)} = ${num(small)}.` },
          wrong: [
            { value: h / k, why: `You divided by ${num(k)}. But the skin of the ball grows in both directions, so ${num(k)} counts twice.`, mistake: "grows-evenly", work: [`${h} / ${num(k)} = ${num(h / k)}`] },
            { value: h / k ** 3, why: "You let it thin out with the volume. The flow crosses the skin, and that grows with the square.", mistake: "wrong-round-measure", work: [`${h} / ${num(k)}³ = ${num(h / k ** 3)}`] },
            { value: h * k * k, why: "Farther away it must be weaker, not stronger.", mistake: "turned-over", work: [`${h} × ${num(k * k)} = ${num(h * k * k)}`] },
          ],
          typed: { unit: "units", hint: "How many times as far is it? How many times as large is the skin of the ball?" },
          solution: [`${num(far)} / ${near1} = ${num(k)} times as far.`, `The skin of a ball goes with the square of its radius, so it is ${num(k)} × ${num(k)} = ${num(k * k)} times as large.`, `The same ${what2} is spread over it: ${h} / ${num(k * k)} = ${num(small)}.`],
          sense: "Nothing was swallowed on the way. It is only spread thinner.",
          proof: () => spread(h * 4 * PI * near1 * near1, far),
        };
        const [star, dist, light] = r.pick([["The Sun", 1.5e11, 1360], ["The Sun, seen from Mars,", 2.28e11, 590], ["The Sun, seen from Venus,", 1.08e11, 2600], ["The Sun, seen from Jupiter,", 7.78e11, 50.5]] as const), all = light * 4 * PI * dist * dist;
        const text = (n: number) => `${num(round(n, 3))} W`;
        return {
          question: `${star} is ${num(dist)} m away, and each square meter held straight across its rays gets ${num(light)} joules of light a second. How much light does the Sun give off in all, each second?`,
          right: { text: text(all), value: all, why: `The ball with this radius has a skin of 4π r² = ${num(round(4 * PI * dist * dist, 3))} m², and each square meter gets ${num(light)} W.` },
          wrong: r.some([
            { text: text(light * 4 * PI * dist), value: light * 4 * PI * dist, why: "The distance has to be squared, or no area comes out.", mistake: "grows-evenly", work: [`${num(light)} × 4π r`] },
            { text: text(all * dist / 3), value: (all * dist) / 3, why: "That uses the volume of the ball. The light passes through its skin.", mistake: "wrong-round-measure", work: [`${num(light)} × (4/3) π r³`] },
            { text: text(all * 4), value: all * 4, why: "You took the whole width of the ball in place of its radius. Doubled and then squared, that makes four times too much.", mistake: "wrong-round-measure", work: [`${num(light)} × 4π (2 r)²`] },
            { text: text(all / 4), value: all / 4, why: "π r² is a flat disk. The Sun shines to all sides, onto the whole skin of the ball.", mistake: "wrong-round-measure", work: [`${num(light)} × π r²`] },
          ], 3),
          solution: ["All the light of a second passes through the skin of a ball around the Sun with this radius.", `Its skin is 4π × (${num(dist)})² = ${num(round(4 * PI * dist * dist, 3))} m².`, `Each square meter gets ${num(light)} W, so in all it is ${num(round(all, 3))} W.`],
          sense: "Every planet leads to nearly the same power of the Sun. That is a good test of the idea.",
          proof: () => { const radius = dist; return light * area((t) => 2 * PI * radius * Math.sin(t) * radius, 0, PI, 400); },
        };
      }
      if (r.chance(0.5)) {
        const k = r.pick([1, 1.5, 2, 2.5, 3]), P = r.pick([20, 50, 100, 200, 300]), R = r.pick([0.2, 0.25, 0.5, 1, 2]), T0 = r.pick([8, 10, 12]), rise = P / (4 * PI * k * R);
        if (rise > 80 || rise < 0.5) return null;
        return {
          question: `A heater deep in the ground gives off ${P} W and has been on for months. The ground conducts with κ = ${k} W per meter and degree, and far away it has ${T0} °C. How warm is it at ${R} m from the heater? (There T lies above the ground far away by W / (4π κ r).)`,
          right: { value: T0 + rise, why: `The rise is ${P} / (4π × ${k} × ${R}) = ${deg(rise)}, on top of ${T0} °C.` },
          wrong: [
            { value: T0 + rise / R, why: "You squared the distance. The flow of heat goes with 1/r², but the temperature is what has this as its slope, and it goes with 1/r.", mistake: "wrong-round-measure", work: [`${P} / (4π × ${k} × ${R}²) = ${num(rise / R)}`] },
            { value: rise, why: `That is how much warmer it is than far away. There it has ${T0} °C already.`, mistake: "stopped-early", work: [`${P} / (4π × ${k} × ${R}) = ${num(rise)}`] },
            { value: T0 + rise * k * k, why: "κ went to the wrong side. In ground that conducts well, the heat gets away easily and the ground stays cooler.", mistake: "turned-over", work: [`${P} × ${k} / (4π × ${R}) = ${num(rise * k * k)}`] },
            { value: T0 + 4 * rise, why: "The 4 is missing. The heat goes through the skin of a ball, 4π r².", mistake: "wrong-round-measure", work: [`${P} / (π × ${k} × ${R}) = ${num(4 * rise)}`] },
          ],
          typed: { unit: "°C", hint: "Work out the rise first. Then add the temperature that the ground has anyway." },
          solution: [`Through each square meter at the distance r go W / (4π r²), and this is κ times the slope of T.`, `The number field with this slope is W / (4π κ r). It tells how much warmer it is than far away.`, `Here that is ${P} / (4π × ${k} × ${R}) = ${deg(rise)}.`, `Together with the ${T0} °C of the ground: ${num(T0 + rise)} °C.`],
          sense: `Twice as far away the rise is half as large, ${deg(rise / 2)}. The voltage around a charge falls off in the same way.`,
          // Add up the slope from far outside to here, in ever smaller steps on the way in.
          proof: () => { let T: number = T0; const n = 20000; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n / R; T += (P / (4 * PI * k * (1 / u) ** 2)) * (1 / (u * u)) * (1 / R / n); } return T; },
        };
      }
      const [pipe, per, R] = r.pick([["A long hot pipe", r.pick([20, 40, 60, 80, 100]), r.pick([0.1, 0.2, 0.3, 0.5, 1])], ["A long buried power cable", r.pick([10, 20, 30, 50]), r.pick([0.1, 0.2, 0.4, 0.5])], ["A long glowing tube", r.pick([10, 15, 20, 30]), r.pick([0.5, 1, 2, 3])]] as const), value3 = per / (2 * PI * R), noun = pipe.split(" ").at(-1);
      return {
        question: `${pipe} gives off ${per} watts from each meter of its length, evenly to all sides away from it. How much goes through each square meter at a distance of ${R} m from it?`,
        right: { value: value3, why: `One meter of a cylinder around it has a skin of 2π × ${R} = ${num(2 * PI * R, 4)} m², and ${per} / ${num(2 * PI * R, 4)} = ${num(value3)} W.` },
        wrong: [
          { value: per / (4 * PI * R * R), why: "That is a ball around a small source. Around something long the flow goes through a cylinder, and its skin grows only with r.", mistake: "wrong-round-measure", work: [`${per} / (4π × ${R}²) = ${num(per / (4 * PI * R * R))}`] },
          { value: per / (PI * R * R), why: "π r² is the flat end of the cylinder. Nothing flows out there. It goes out through the curved side.", mistake: "wrong-round-measure", work: [`${per} / (π × ${R}²) = ${num(per / (PI * R * R))}`] },
          { value: per * 2 * PI * R, why: "You multiplied by the area. The larger the skin, the less goes through each square meter.", mistake: "turned-over", work: [`${per} × ${num(2 * PI * R, 4)} = ${num(per * 2 * PI * R)}`] },
        ],
        typed: { unit: "W/m²", hint: "Put a cylinder around one meter of it. How many square meters has its curved side?" },
        solution: [`Put a cylinder of radius r around one meter of the ${noun}. The flow goes straight away from the ${noun}, so all of it leaves through the curved side.`, `Rolled out flat, this side is 2π × ${R} = ${num(2 * PI * R, 4)} m by 1 m.`, `${per} / ${num(2 * PI * R, 4)} = ${num(value3)} W for each square meter.`],
        sense: `At twice the distance it is half, not a quarter: a cylinder grows only around, not in its length.`,
        // Cut the pipe into short pieces, each a small source, and add up the parts that point away from it.
        proof: () => area((s) => ((per / (4 * PI * (R * R + s * s))) * R) / Math.sqrt(R * R + s * s), -400 * R, 400 * R, 40000),
      };
    },
  },
  {
    id: "spreading-slowly", name: "How heat spreads, and how long it takes",
    spot: "Heat, ink or a smell spreads through something, and the question is how long it takes, how quickly a place warms up, or whether it changes at all.",
    teach: [
      "Why does a potato cut into halves cook so much faster? Think of the way to the middle. If it is twice as long, two things get worse. There is twice as much potato on the way that has to be warmed. And the same difference in temperature is stretched over twice the way, so the slope is half as steep and drives only half the heat each second. Twice the work at half the speed takes four times as long.",
      "So the time goes with the square of the distance: about d² / D. The D belongs to the material. It is large when heat passes easily and little of it is needed to warm the stuff up. For copper it is about 1.2 square centimeters a second, for steel 0.14, for rock 0.01.",
      "What about one small place? It only looks at its two sides. More heat comes in than goes out: it warms up. Less comes in: it cools. On a straight slope of temperature the same heat runs in and out, and nothing changes, though heat runs through it all the time. Only a bend in the curve makes a difference. That is what ∂T/∂t = D ∇²T says.",
    ],
    see: {
      demo: { plot: "heatspot" },
      guess: "With D = 1.2 the spot is 1 cm wide at the start. After 6 seconds it has a spread of 3.9 cm. How long will it take until it is about twice as wide as that, 12 seconds? Guess, then move the time.",
      saw: "At 12 seconds it has only 5.5 cm. It takes 26 seconds to get to 8 cm. Twice as wide needs about four times as long. That is why a spot vanishes quickly while it is small, and why the large ones stay and stay.",
    },
    plan: [
      "Is the question how long? Then the time goes with the distance squared, divided by D.",
      "Same material: only the ratio of the distances counts. Square it.",
      "Another material: a larger D means less time.",
      "Is the question whether a place changes? Compare what flows in with what flows out.",
      "Mind the units: D in square centimeters a second needs centimeters.",
    ],
    say: {
      ask: "Why is it cool in a deep cellar in summer and not icy in winter?",
      points: ["Heat needs time to get down, and the time goes with the square of the depth", "A few meters of ground take months to years", "Before the summer has arrived, winter has come", "So down there only the average of the year is left"],
      model: "The ground passes heat on very slowly, and a depth twice as large takes four times as long. The warmth of a summer needs many months to get through a few meters of earth. By then it is winter above, and the cold is on its way down after it. The two wash each other out, and what is left in the deep is the average of the whole year.",
    },
    step: "Why spreading is so slow",
    before: { lesson: "diffusion", what: "why a wandering molecule gets twice as far only in four times the time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [tell, unit, thing, pairs, times] = r.pick([["Heat needs about TIME to get through a stone slab ONE thick.", "min", "cm", [[1, 1], [2, 4], [2, 5], [3, 10]], [2, 3, 4, 5, 0.5]], ["In an oven, the middle of a roast ONE thick is done after TIME.", "min", "cm", [[6, 40], [6, 50], [8, 70], [8, 80]], [0.5, 1.5, 2]], ["A drop of ink needs about TIME to spread ONE through still water.", "h", "mm", [[2, 1], [2, 2], [4, 5]], [2, 3, 4, 5, 0.5]], ["The cold of the night needs about TIME to get through a clay wall ONE thick.", "h", "cm", [[5, 1], [8, 3], [10, 4], [10, 5]], [2, 3, 4, 0.5]], ["After it is poured, a candle ONE thick needs about TIME until it is hard to the middle.", "min", "cm", [[2, 15], [2, 20], [3, 40], [4, 60]], [2, 3, 4, 0.5]]] as const);
        const [one, t] = r.pick<readonly [number, number]>(pairs), k: number = r.pick(times), other = one * k, value = t * k * k, word = unit === "h" ? (t === 1 ? "hour" : "hours") : t === 1 ? "minute" : "minutes";
        return {
          question: `${tell.replace("TIME", `${t} ${word}`).replace("ONE", `${one} ${thing}`)} How long does it take for ${num(other)} ${thing}, with everything else the same?`,
          right: { value, why: `${k === 0.5 ? "Half" : `${num(k)} times`} the distance takes ${num(k)}² = ${num(k * k)} times as long: ${t} × ${num(k * k)} = ${num(value)} ${unit}.` },
          wrong: [
            { value: t * k, why: "You let the time grow evenly. But a longer way means more stuff on the way and a gentler slope as well, so the factor counts twice.", mistake: "grows-evenly", work: [`${t} × ${num(k)} = ${num(t * k)}`] },
            { value: t / (k * k), why: k > 1 ? "Farther must take longer, not shorter." : "A shorter way must take less time, not more.", mistake: "turned-over", work: [`${t} / ${num(k * k)} = ${num(t / (k * k))}`] },
          ],
          typed: { unit, hint: "How many times as far is it? The time goes with the square of that." },
          solution: [`${num(other)} ${thing} is ${k === 0.5 ? "half of" : `${num(k)} times`} ${one} ${thing}.`, `The time goes with the distance squared, so with ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${t} × ${num(k * k)} = ${many(value, unit === "h" ? "hour" : "minute")}.`],
          sense: k > 1 ? `${num(k)} times the way and ${num(k * k)} times the time: the farther heat or ink has come, the more slowly it goes on.` : "Half the way, and only a quarter of the time. That is why cooks cut things small when they are in a hurry.",
          // Let heat walk in from the surface, slab by slab, and measure how long a slab needs that is k times as thick.
          proof: () => { const wait = (cells: number) => { const T = new Array(cells + 1).fill(0); T[0] = 1; let n = 0; while (T[cells] < 0.5 && n < 1e6) { const old = [...T]; for (let i = 1; i < cells; i++) T[i] = old[i] + 0.25 * (old[i - 1] - 2 * old[i] + old[i + 1]); T[cells] = old[cells] + 0.5 * (old[cells - 1] - old[cells]); n++; } return n; }; const small = k < 1 ? 24 : 12; return (t * wait(small * k)) / wait(small); },
        };
      }
      const MATERIALS = [["copper", 1.2], ["aluminum", 0.97], ["steel", 0.14], ["granite", 0.012], ["brick", 0.005], ["potato", 0.0014], ["still water", 0.0014]] as const;
      if (level === 2) {
        const [stuff, D] = r.pick(MATERIALS), d = D > 0.1 ? r.pick([5, 8, 10, 12, 15, 20, 25, 30]) : D > 0.002 ? r.pick([5, 8, 10, 15, 20, 30, 50]) : r.pick([1, 1.5, 2, 2.5, 3, 4]), seconds = (d * d) / D, [per, unit] = seconds < 300 ? [1, "s"] as const : seconds < 20000 ? [60, "min"] as const : seconds < 400000 ? [3600, "h"] as const : [86400, "days"] as const;
        const show = (n: number) => n / per, value = show(seconds), long = { s: "seconds", min: "minutes", h: "hours", days: "days" }[unit];
        return {
          question: `In ${stuff} D is about ${D} square centimeters a second. Roughly how many ${long} does heat need to get ${num(d)} cm far? (Use time ≈ distance² / D.)`,
          right: { value, why: `${num(d)}² / ${D} = ${num(seconds)} seconds${per > 1 ? `, and that is ${num(value)} ${long}` : ""}.` },
          wrong: [
            { value: show(d / D), why: "The distance was not squared. Twice as far takes four times as long, not twice.", mistake: "grows-evenly", work: [`${num(d)} / ${D} = ${num(d / D)} s`] },
            { value: show(d * d * D), why: "You multiplied by D. But where heat spreads easily, it needs less time.", mistake: "turned-over", work: [`${num(d)}² × ${D} = ${num(d * d * D)} s`] },
            ...(per > 1 ? [{ value: seconds, why: `Those are seconds. The question asks for ${long}.`, mistake: "stopped-early", work: [`${num(d)}² / ${D} = ${num(seconds)} s`] }] : [{ value: d * d, why: "That is the square of the distance. The material has not come in yet.", mistake: "stopped-early", work: [`${num(d)}² = ${num(d * d)}`] }]),
          ],
          typed: { unit, hint: `Square the distance in centimeters, and divide by D.${per > 1 ? ` Then turn the seconds into ${long}.` : ""}` },
          solution: [`Square the distance: ${num(d)}² = ${num(d * d)} square centimeters.`, `Divide by D: ${num(d * d)} / ${D} = ${num(seconds)} seconds.`, ...(per > 1 ? [`One ${{ min: "minute", h: "hour", days: "day" }[unit as "min"]} has ${num(per)} seconds, so that is ${num(value)} ${long}.`] : [`The way counts twice: for half of it the time would be a quarter, ${num(seconds / 4)} seconds.`])],
          sense: "It is a rule for the size of the answer. The exact number depends on the shape, and on how much warming you want to wait for.",
          proof: () => solve((t) => Math.sqrt(D * t * per) - d, 1e-6, 1e8),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const thick = r.pick([1, 2, 4, 5, 10]), inn = r.pick([200, 300, 400, 500, 800]), out = r.pick([100, 150, 200, 250, 350, 600]), [stuff, C] = r.pick([["brick", 1.6e6], ["steel", 3.6e6], ["wood", 1e6], ["aluminum", 2.4e6]] as const), net = inn - out, perHour = (net * 3600) / ((C * thick) / 100);
        if (Math.abs(net) < 50 || Math.abs(perHour) > 60) return null;
        return {
          question: `Into one side of a thin layer of ${stuff}, ${thick} cm thick, ${inn} joules of heat enter each second for each square meter. Out of the other side come ${out}. Warming one cubic meter of ${stuff} by one degree takes ${num(C)} joules. By how many degrees does the layer change in an hour, if this goes on? (Below zero means that it cools.)`,
          ...asked(r, "°", "Take one square meter of the layer. How much heat stays in it each second, and how much stuff has to share it?", { value: perHour, why: `Each second ${num(Math.abs(net))} J ${net > 0 ? "stay in" : "go missing from"} ${num(thick / 100)} m³, and that needs ${num((C * thick) / 100)} J for each degree. In 3,600 s that makes ${num(perHour)}°.` }, [
            { value: (inn * 3600) / ((C * thick) / 100), why: "You counted only the heat that enters. A part of it leaves again on the other side.", mistake: "one-side-only", work: [`${inn} × 3,600 = ${num(inn * 3600)} J`] },
            { value: -perHour, why: net > 0 ? "More comes in than goes out, so it has to get warmer." : "More goes out than comes in, so it has to get colder.", mistake: "lost-direction" },
            { value: (net * 3600) / C, why: `That would be a layer 1 m thick. This one has only ${num(thick / 100)} m³ for each square meter, so the heat is shared by less stuff.`, mistake: "stopped-early", work: [`${num(net * 3600)} / (${num(C)}) = ${num((net * 3600) / C)}`] },
            { value: 0, why: "Nothing would change if as much came out as goes in. Here the two differ.", mistake: "always-cancels" },
          ]),
          solution: [`Take one square meter of the layer. Each second ${inn} J come in and ${out} J go out, so ${num(Math.abs(net))} J ${net > 0 ? "stay" : "go missing"}.`, `In an hour that is ${num(net)} × 3,600 = ${num(net * 3600)} J.`, `This piece has ${num(thick / 100)} m³, so one degree takes ${num(C)} × ${num(thick / 100)} = ${num((C * thick) / 100)} J.`, `${num(net * 3600)} / ${num((C * thick) / 100)} = ${deg(perHour)}.`],
          sense: "This is ∂q/∂t = −∇ · h at work: the difference between the two sides, divided by the thickness, is the divergence.",
          proof: () => { let T = 20; for (let s = 0; s < 3600; s++) T += (inn - out) / (C * (thick / 100)); return T - 20; },
        };
      }
      if (kind === 1) {
        const [[one, D1], [two, D2]] = r.some(MATERIALS.filter(([, D]) => D > 0.004), 2), k = r.pick([2, 3, 4]), t = r.pick([2, 5, 10, 20, 30]), value = (t * k * k * D1) / D2;
        if (value < 0.05 || value > 100000) return null;
        return {
          question: `The end of ${an(one)} rod is put into a fire. A place near the end feels it after ${t} seconds. How long does it take in a rod of ${two}, at a place ${k} times as far away? D is ${D1} cm² a second for ${one} and ${D2} for ${two}.`,
          right: { value, why: `Time goes with distance² / D: ${t} × ${k}² × ${D1} / ${D2} = ${num(value)} s.` },
          wrong: [
            { value: (t * k * D1) / D2, why: `The distance has to be squared: ${k} times as far takes ${k * k} times as long.`, mistake: "grows-evenly", work: [`${t} × ${k} × ${D1} / ${D2} = ${num((t * k * D1) / D2)} s`] },
            { value: (t * k * k * D2) / D1, why: `The two D changed places. Where D is larger, heat needs less time.`, mistake: "turned-over", work: [`${t} × ${k * k} × ${D2} / ${D1} = ${num((t * k * k * D2) / D1)} s`] },
            { value: t * k * k, why: "That would be right in the same material. Here the material changes as well.", mistake: "one-side-only", work: [`${t} × ${k * k} = ${t * k * k} s`] },
          ],
          typed: { unit: "s", hint: "Two things change, the distance and D. Take them one after the other." },
          solution: [`First the distance, in the same material: ${k}² = ${k * k} times as long, so ${t * k * k} s.`, `Then the material. The time goes with 1 / D, so multiply by ${D1} / ${D2} = ${num(D1 / D2, 4)}.`, `${t * k * k} × ${num(D1 / D2, 4)} = ${num(value)} s.`],
          sense: `${capital(two)} passes heat on more ${D2 < D1 ? "slowly, so it takes longer still" : `quickly, and that ${value < t ? "more than makes up for" : "makes up for a part of"} the longer way`}.`,
          // First find the distance from the time in one rod, then the time from the distance in the other.
          proof: () => { const far = k * solve((d) => (d * d) / D1 - t, 0, 1000); return solve((s) => Math.sqrt(D2 * s) - far, 0, 1e7); },
        };
      }
      const [stuff, D] = r.pick([["dry soil", 0.003], ["wet soil", 0.007], ["rock", 0.01], ["ice", 0.012]] as const), days = r.pick([1, 7, 30, 90, 180, 365]), value = Math.sqrt(D * days * 86400), k = r.pick([2, 3]);
      return {
        question: `In ${stuff} D is about ${D} square centimeters a second. Roughly how far down does the warmth of a surface get in ${days} ${days === 1 ? "day" : "days"}, in centimeters? (1 day has 86,400 seconds.)`,
        right: { value, why: `From time ≈ distance² / D follows distance ≈ √(D × time) = √(${D} × ${num(days * 86400)}) = ${num(value)} cm.` },
        wrong: [
          { value: value * value, why: "That is the square of the distance. The root is still missing.", mistake: "stopped-early", work: [`${D} × ${num(days * 86400)} = ${num(value * value)}`] },
          { value: Math.sqrt((days * 86400) / D), why: "D went to the wrong side. A large D must bring the heat farther, not less far.", mistake: "turned-over", work: [`√(${num(days * 86400)} / ${D}) = ${num(Math.sqrt((days * 86400) / D))}`] },
          { value: Math.sqrt(D * days), why: "D is for seconds, so the days have to be turned into seconds first.", mistake: "stopped-early", work: [`√(${D} × ${days}) = ${num(Math.sqrt(D * days))}`] },
        ],
        typed: { unit: "cm", hint: "Turn the rule around: distance² ≈ D × time. Use seconds." },
        solution: [`Solve time ≈ distance² / D for the distance: distance² ≈ D × time.`, `The time is ${days} × 86,400 = ${num(days * 86400)} seconds.`, `D × time = ${D} × ${num(days * 86400)} = ${num(value * value)} square centimeters, and the root is ${num(value)} cm.`],
        sense: `To get ${k} times as far it would take ${k * k} times as long, ${num(days * k * k)} days.`,
        proof: () => solve((d) => (d * d) / D - days * 86400, 0, 1e5),
      };
    },
  },
  {
    id: "around-a-loop", name: "Once around the loop",
    spot: "A circulation is asked: around a square, a rectangle or a circle, in a stream, in a whirl or on something that spins. Or the curl is to be found from it.",
    teach: [
      "At an airport two moving walkways lie side by side. You go in a loop: up along the first one, across the hall, back along the second one, and across again. The first one helps you with 1 m/s over 50 m, and that counts as 1 × 50. If the second one runs the same way, it works against you on the way back, and takes away 1 × 50. Nothing is left. If it runs only half as fast, half of the help is left over. That is the circulation: all the help minus all the hindrance, once around.",
      "Crossing the hall counts as zero, because there the floor does not run along your steps. Only the part of the flow along your way matters.",
      "Now fill the loop with tiny loops. Where two of them touch, you walk once up and once down, and that drops out. So the help around the large loop is the sum over all the small ones. Each small one gives its area times the curl there. That is Stokes's theorem.",
      "Something that spins as a whole at ω has the speed ω r at the distance r. Around a circle that is ω r × 2π r. Divide by the area π r², and 2 ω is left. So the curl is twice the rate of turning.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "Set the radius of the core to 4 cm. A loop of 4 cm goes just around the core, and its circulation is 1. Now take a loop of 2 cm, half as wide. The water on it is half as fast. Is the circulation half as large? And what about a loop of 8 cm?",
      saw: "At 2 cm it is only 0.25. The water is half as fast, and the way around is half as long as well. Or by Stokes: the loop holds a quarter of the area, and so a quarter of the curl. At 8 cm it is 1, as at 4 cm. The water is slower there by the same factor by which the way is longer, and no new curl has come in.",
    },
    plan: [
      "Choose which way around counts as plus, usually against the clock.",
      "For each piece of the loop: the part of the flow along your step, times the length. With you plus, against you minus, across zero.",
      "Add them up, once all the way around.",
      "Or use Stokes: curl × area, if the curl is the same everywhere inside.",
      "For something that spins at ω the curl is 2 ω.",
    ],
    say: {
      ask: "A river runs perfectly straight. How can there be a circulation around a loop in it?",
      points: ["The two long sides of the loop lie in water of different speed", "On one side the water helps, on the other it hinders", "If one is faster, something is left over", "Nothing has to go around in a circle"],
      model: "Walk along the loop and count help and hindrance. On the side near the middle of the river the water is fast, on the side near the bank it is slow. One of them carries me forward and the other works against me, and because they are not equally fast, they do not cancel. So something is left over, though every bit of water runs straight ahead.",
    },
    step: "Stokes's theorem",
    before: { lesson: "fields", what: "the curl, and how a tiny wheel is turned" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [stuff, v, R] = r.pick([["Tea in a cup goes around", r.pick([0.1, 0.15, 0.2, 0.3]), r.pick([0.02, 0.03, 0.04])], ["Water above a drain goes around", r.pick([0.1, 0.2, 0.4, 0.5]), r.pick([0.05, 0.1, 0.15])], ["The air of a dust devil goes around", r.pick([5, 8, 10, 12]), r.pick([1, 2, 3, 4])], ["The water of a round pool goes around", r.pick([0.2, 0.3, 0.5]), r.pick([1, 1.5, 2])]] as const), value = v * 2 * PI * R;
          return {
            question: `${stuff} at ${v} m/s on a circle of radius ${R} m. What is the circulation around this circle?`,
            right: { value, why: `The flow runs along the circle all the way, so speed × length: ${v} × 2π × ${R} = ${num(value)} m²/s.` },
            wrong: [
              { value: v * PI * R * R, why: "You used the area of the circle. You walk along the edge, so the length around it counts, 2π r.", mistake: "wrong-round-measure", work: [`${v} × π × ${R}² = ${num(v * PI * R * R)}`] },
              { value: v * R, why: "That is only one radius of the way. Once around is 2π times as far.", mistake: "stopped-early", work: [`${v} × ${R} = ${num(v * R)}`] },
              { value: v * PI * R, why: "That is only half of the way around.", mistake: "one-side-only", work: [`${v} × π × ${R} = ${num(v * PI * R)}`] },
            ],
            typed: { unit: "m²/s", hint: "How long is the way around? And how much of the flow runs along your steps?" },
            solution: [`The way around is 2π × ${R} = ${num(2 * PI * R, 4)} m.`, `At each step the flow goes with you, at ${v} m/s. So the circulation is ${v} × ${num(2 * PI * R, 4)} = ${num(value)} m²/s.`],
            sense: "Nothing cancels here, because on this loop there is no way back against the stream.",
            proof: () => roundTrip((x, y) => [(-v * y) / R, (v * x) / R], circle(R), 1),
          };
        }
        const south = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), north = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), L = r.pick([2, 3, 4, 5, 10, 20]), W = r.pick([1, 2, 3]), value = near((south - north) * L);
        if (value === 0 || L === W) return null;
        return {
          question: `${r.pick(["A river runs", "The wind blows", "The water of a canal runs"])} straight east. Mark a rectangle in it, ${L} m long from west to east and ${W} m wide. Along its south side the speed is ${south} m/s, along its north side ${north} m/s. Go around it against the clock, seen from above. What is the circulation?`,
          ...asked(r, "m²/s", "Against the clock you go east along the south side and west along the north side. The other two sides lie across the flow.", { value, why: `South side ${south} × ${L} = ${num(south * L)} with you, north side ${num(north * L)} against you. ${num(south * L)} − ${num(north * L)} = ${num(value)}.` }, [
            { value: near((south + north) * L), why: "On the north side you walk back west, against the flow. That has to be taken away.", mistake: "lost-direction", work: [`${num(south * L)} + ${num(north * L)} = ${num(near((south + north) * L))}`] },
            { value: 0, why: "It would be zero if both sides had the same speed. Here one of them is faster, and something is left over.", mistake: "always-cancels" },
            { value: -value, why: "That is the way around with the clock.", mistake: "lost-direction", work: [`${num(north * L)} − ${num(south * L)} = ${num(-value)}`] },
            { value: south * L, why: "That is only the south side. On the way back the flow is against you.", mistake: "one-side-only", work: [`${south} × ${L} = ${num(south * L)}`] },
          ], 0.4),
          solution: [`East along the south side the flow is with you: ${south} × ${L} = ${num(south * L)}.`, `North and south along the short sides it only crosses your way: 0.`, `West along the north side it is against you: −${north} × ${L} = ${num(-north * L)}.`, `Together ${num(south * L)} ${plus(-north * L)} = ${num(value)} m²/s.`],
          sense: `${value > 0 ? "Above zero: a tiny wheel in there would turn against the clock." : "Below zero: a tiny wheel in there would turn with the clock."} And still nothing in this stream goes around. It all runs straight.`,
          proof: () => near(roundTrip((_, y) => [south + ((north - south) * y) / W, 0], [[0, 0], [L, 0], [L, W], [0, W]])),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, w, R] = r.pick([["A record", 3.5, r.pick([0.05, 0.1, 0.15])], ["A merry-go-round", r.pick([0.5, 0.8, 1, 1.2]), r.pick([1, 2, 3, 4])], ["The floor of a turning restaurant", r.pick([0.002, 0.003]), r.pick([5, 8, 10])], ["A pottery wheel", r.pick([10, 15, 20]), r.pick([0.05, 0.1, 0.15])], ["Water in a turning bucket, after a while,", r.pick([2, 3, 5, 8]), r.pick([0.05, 0.1, 0.12])]] as const), A = PI * R * R, value = 2 * w * A;
          return {
            question: `${thing} turns at ${w} radians per second. What is the circulation of the velocity around a circle of radius ${R} m ${thing.startsWith("Water") ? "in" : "on"} it, with the axle in its middle?`,
            right: { value, why: `The speed there is ${w} × ${R} = ${num(w * R)} m/s, and the way is 2π × ${R} = ${num(2 * PI * R, 4)} m. Together ${num(value)} m²/s.` },
            wrong: [
              { value: w * A, why: "The curl of a spinning body is twice its rate of turning, not once.", mistake: "stopped-early", work: [`${w} × π × ${R}² = ${num(w * A)}`] },
              { value: w * 2 * PI * R, why: `You took ${w} as the speed. It is the rate of turning. The speed is ${w} × ${R} m/s.`, mistake: "stopped-early", work: [`${w} × 2π × ${R} = ${num(w * 2 * PI * R)}`] },
              { value: 2 * w, why: "That is the curl, for each square meter. The circle has an area.", mistake: "stopped-early", work: [`2 × ${w} = ${num(2 * w)}`] },
              { value: w * R * PI * R * R, why: "You multiplied the speed by the area. Along a loop it is the length that counts.", mistake: "wrong-round-measure", work: [`${num(w * R)} × ${num(A, 4)} = ${num(w * R * A)}`] },
            ],
            typed: { unit: "m²/s", hint: "How fast does a point at this distance move? And how long is its way around?" },
            solution: [`A point at the distance ${R} m moves with ${w} × ${R} = ${num(w * R, 4)} m/s, along the circle.`, `The way around is 2π × ${R} = ${num(2 * PI * R, 4)} m, so the circulation is ${num(w * R, 4)} × ${num(2 * PI * R, 4)} = ${num(value)} m²/s.`, `With Stokes: the curl is 2 × ${w} = ${num(2 * w)}, the area π × ${R}² = ${num(A, 4)}, and ${num(2 * w)} × ${num(A, 4)} = ${num(value)}.`],
            sense: "A circle twice as wide would have four times the circulation: twice the speed on twice the way.",
            proof: () => roundTrip((x, y) => [-w * y, w * x], circle(R), 1),
          };
        }
        const k = r.pick([2, 3, 4, 5, -2, -3, -4]), x1 = r.pick([0.5, 1, 2, 3]), wide = r.pick([0.1, 0.2, 0.5, 1, 2]), tall = r.pick([0.1, 0.2, 0.5, 1, 3]), x2 = x1 + wide, value = near(k * wide * tall);
        if (Math.abs(k * x2) > 12) return null;
        return {
          question: `Water moves with v = (0, ${terms([k, "x"])}, 0), in meters and seconds. A rectangle lies flat in it, from x = ${num(x1)} m to x = ${num(x2)} m, and it is ${num(tall)} m long in the y direction. What is the circulation around it, against the clock?`,
          ...asked(r, "m²/s", "Against the clock you go up on the right side and down on the left. Or use Stokes: curl times area.", { value, why: `Up the right side ${num(k * x2 * tall)}, down the left side ${num(-k * x1 * tall)}. Together ${num(value)}, and that is curl × area = ${p(k)} × ${num(wide * tall)}.` }, [
            { value: k * x2 * tall, why: "That is the right side only. On the left side you walk down, against the flow or with it.", mistake: "one-side-only", work: [`${num(k * x2)} × ${num(tall)} = ${num(k * x2 * tall)}`] },
            { value: near(k * (x1 + x2) * tall), why: "Going down on the left, the flow counts the other way around. The two have to be taken from each other.", mistake: "lost-direction", work: [`${num(k * x2 * tall)} + ${p(k * x1 * tall)} = ${num(near(k * (x1 + x2) * tall))}`] },
            { value: k, why: "That is the curl, for one square meter. Multiply it by the area of the rectangle.", mistake: "stopped-early", work: [`slope of vy along x = ${num(k)}`] },
            { value: 0, why: "All the water runs straight, but not equally fast. So the two long sides do not cancel.", mistake: "always-cancels" },
          ], 0.4),
          solution: [`Right side, x = ${num(x2)}: you go up, and v is ${num(k * x2)}. That gives ${p(k * x2)} × ${num(tall)} = ${num(k * x2 * tall)}.`, `Left side, x = ${num(x1)}: you go down, so ${p(k * x1)} × ${num(tall)} counts the other way: ${num(-k * x1 * tall)}.`, "The two other sides lie across the flow and give nothing.", `Together ${num(k * x2 * tall)} ${plus(-k * x1 * tall)} = ${num(value)}. With Stokes: the curl is ${num(k)}, the area is ${num(wide * tall)}, and the product is ${num(value)}.`],
          sense: `The rectangle may lie anywhere in this flow. Only its area counts, because the curl is ${num(k)} everywhere.`,
          proof: () => near(roundTrip((x) => [0, k * x], [[x1, 0], [x2, 0], [x2, tall], [x1, tall]])),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b] = [r.not(-5, 6, [0]), r.not(-5, 6, [0])], c = r.int(-3, 4), curl = b - a, [shape, S, pts] = r.pick([["a triangle with corners at (0, 0), (4, 0) and (0, 3)", 6, [[0, 0], [4, 0], [0, 3]]], ["a triangle with corners at (1, 1), (5, 1) and (3, 4)", 6, [[1, 1], [5, 1], [3, 4]]], ["a figure with corners at (0, 0), (3, 1), (4, 4) and (1, 3)", 8, [[0, 0], [3, 1], [4, 4], [1, 3]]], ["an L-shaped path through (0, 0), (3, 0), (3, 1), (1, 1), (1, 3) and (0, 3)", 5, [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]]], ["a circle of radius 2 around the point (5, 1)", 4 * PI, circle(2).map(([x, y]) => [x + 5, y + 1])]] as const), value = curl * S;
        if (curl === 0) return null;
        return {
          question: `A flow on a flat surface has v = (${terms([c, "x"], [a, "y"])}, ${terms([b, "x"])}), in meters and seconds. What is the circulation, against the clock, around ${shape}?`,
          ...asked(r, "m²/s", "To go around the edge step by step is a lot of work. What does Stokes's theorem offer?", { value, why: `The curl is ${num(b)} − ${p(a)} = ${num(curl)} everywhere, and the area inside is ${num(S, 4)} m²: ${p(curl)} × ${num(S, 4)} = ${num(value)}.` }, [
            { value: (a + b) * S, why: "In the curl the slope of vx along y is taken away, not added.", mistake: "lost-direction", work: [`${num(b)} + ${p(a)} = ${num(a + b)}`] },
            { value: curl, why: "That is the curl, for one square meter. Multiply it by the area inside the loop.", mistake: "stopped-early", work: [`${num(b)} − ${p(a)} = ${num(curl)}`] },
            { value: b * S, why: "You counted only the change of vy along x. The change of vx along y turns the water as well.", mistake: "one-side-only", work: [`${p(b)} × ${num(S, 4)} = ${num(b * S)}`] },
          ], 0.4),
          solution: ["Stokes: the circulation around the edge is the curl added up over the inside.", `The curl is ∂vy/∂x − ∂vx/∂y = ${num(b)} − ${p(a)} = ${num(curl)}, the same everywhere.${c ? ` The term ${terms([c, "x"])} does not count, since it does not change along y.` : ""}`, `The area inside is ${S === 4 * PI ? "π × 2² = 12.57" : num(S)} m².`, `${p(curl)} × ${num(S, 4)} = ${num(value)} m²/s.`],
          sense: "Another shape with the same area would give the same. The edge only sees the sum of what is inside.",
          proof: () => near(roundTrip((x, y) => [c * x + a * y, b * x], pts as readonly (readonly [number, number])[], pts.length > 100 ? 2 : 200)),
        };
      }
      if (kind === 1) {
        const c = r.pick([1, 2, 3, 0.5]), x1 = r.int(0, 3), x2 = x1 + r.int(1, 3), h = r.pick([0.5, 1, 2, 3]), value = c * (x2 * x2 - x1 * x1) * h, wide = x2 - x1;
        return {
          question: `Water moves with v = (0, ${terms([c, "x²"])}, 0), in centimeters and seconds. A rectangle lies flat in it, from x = ${x1} cm to x = ${x2} cm and ${num(h)} cm long in the y direction. What is the circulation around it, against the clock?`,
          right: { value, why: `Up the right side ${num(c * x2 * x2)} × ${num(h)} = ${num(c * x2 * x2 * h)}, down the left side ${num(c * x1 * x1 * h)} against you. The difference is ${num(value)}.` },
          wrong: [
            { value: 2 * c * x2 * wide * h, why: `You took the curl at the right side for the whole rectangle. It is ${terms([2 * c, "x"])}, so it is smaller farther left.`, mistake: "one-side-only", work: [`${num(2 * c * x2)} × ${num(wide * h)} = ${num(2 * c * x2 * wide * h)}`] },
            { value: 2 * c * x1 * wide * h, why: `You took the curl at the left side for the whole rectangle. Farther right it is larger.`, mistake: "one-side-only", work: [`${num(2 * c * x1)} × ${num(wide * h)} = ${num(2 * c * x1 * wide * h)}`] },
            { value: c * wide * wide * h, why: "You squared the width of the rectangle. The two speeds go with x², each with its own x.", mistake: "grows-evenly", work: [`${terms([c, ""])} × ${wide}² × ${num(h)} = ${num(c * wide * wide * h)}`] },
            { value: c * (x2 * x2 + x1 * x1) * h, why: "On the left side you walk down, against the flow. It has to be taken away.", mistake: "lost-direction", work: [`${num(c * x2 * x2 * h)} + ${num(c * x1 * x1 * h)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "cm²/s", hint: "The curl is not the same everywhere here. So go around the edge: up on the right, down on the left." },
          solution: [`Up the right side: v = ${terms([c, ""])} × ${x2}² = ${num(c * x2 * x2)}, times ${num(h)} cm is ${num(c * x2 * x2 * h)}.`, x1 ? `Down the left side: v = ${num(c * x1 * x1)}, against you, so −${num(c * x1 * x1 * h)}.` : "Down the left side, at x = 0, the water stands still, so nothing.", `The other two sides lie across the flow. Together ${num(c * x2 * x2 * h)} − ${num(c * x1 * x1 * h)} = ${num(value)} cm²/s.`, `Inside it is the same: the curl ${terms([2 * c, "x"])} is on average ${num(c * (x1 + x2))}, times the area ${num(wide * h)}.`],
          sense: "The farther right, the faster the speed grows, and the more the water turns.",
          proof: () => area((x) => 2 * c * x * h, x1, x2),
        };
      }
      const turns = r.pick([1, 10, 50, 100, 200]), side = r.pick([0.05, 0.1, 0.2, 0.3]), B1 = r.pick([0, 0.1, 0.2, 0.5]), B2 = r.pick([0.4, 0.6, 0.8, 1, 1.2]), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.5]), rate = (B2 - B1) / t, one = rate * side * side, value = one * turns;
      if (B2 <= B1 || value > 5000 || value < 0.01) return null;
      return {
        question: `A square coil with sides of ${side} m has ${turns} ${turns === 1 ? "turn" : "turns"} of wire. A magnetic field stands straight through it and grows evenly from ${B1} to ${B2} tesla in ${t} s. How large is the voltage, the circulation of E along the whole wire? (∇ × E = −∂B/∂t. Leave out the sign.)`,
        right: { value, why: `The curl of E has the size ${num(B2 - B1)} / ${t} = ${num(rate)}. By Stokes one turn gives ${num(rate)} × ${num(side * side)} = ${num(one)} V${turns > 1 ? `, and ${turns} turns ${num(value)} V` : ""}.` },
        wrong: [
          { value: one, why: turns > 1 ? `That is one turn. The wire goes around ${turns} times.` : "", mistake: "stopped-early", work: [`${num(rate)} × ${num(side * side)} = ${num(one)} V`] },
          { value: rate, why: "That is the curl of E, for one square meter. Multiply it by the area of the coil.", mistake: "stopped-early", work: [`${num(B2 - B1)} / ${t} = ${num(rate)}`] },
          { value: rate * 4 * side * turns, why: "You multiplied the curl by the way around. By Stokes it is the area that belongs to the curl.", mistake: "wrong-round-measure", work: [`${num(rate)} × 4 × ${side} = ${num(rate * 4 * side)}`, ...(turns > 1 ? [`${num(rate * 4 * side)} × ${turns} = ${num(rate * 4 * side * turns)}`] : [])] },
        ].filter((w) => w.why),
        typed: { unit: "V", hint: "First how fast B changes. That is the curl of E. Then Stokes: what is the circulation around one turn?" },
        solution: [`B changes by ${num(B2 - B1)} T in ${t} s, so ∂B/∂t = ${num(rate)} T/s. This is the size of the curl of E, the same all over the coil.`, `By Stokes the circulation of E around one turn is curl × area = ${num(rate)} × ${side}² = ${num(one)} V.`, turns > 1 ? `The wire goes around ${turns} times, and each turn adds as much: ${turns} × ${num(one)} = ${num(value)} V.` : "There is only one turn, so that is all."],
        sense: "Every generator and every transformer works like this. Many turns make a high voltage.",
        // Let the flux grow in small steps, turn by turn.
        proof: () => { let volts = 0; for (let n = 0; n < turns; n++) { let flux = 0; for (let i = 0; i < 100; i++) flux += ((B2 - B1) / 100) * side * side; volts += flux / t; } return volts; },
      };
    },
  },
  {
    id: "round-sums", name: "Divergence and curl in round flows",
    spot: "A flow goes straight outward from a middle, or around it, and its speed depends only on the distance r. The divergence or the curl is asked, or what the speed must be if there is none.",
    teach: [
      "People leave a stage in all directions, all at the same pace, shoulder to shoulder in one closed ring. The ring at 10 m has room for a certain number of them. At 20 m the ring is twice as long, and there are gaps. If the ring is to stay closed at the same pace, new people have to step in all the way. So a steady speed outward needs a source everywhere.",
      "How many cross a ring each second? Speed times length, v × 2π r. So do not follow v. Follow r v. If r v grows on the way out, something is added. If it stays the same, nothing is. Its slope, divided by r, is the divergence. In space the rings become balls, whose skin goes with r². There you follow r² v, and divide its slope by r².",
      "A flow around the middle works in the same way. On the ring at r it helps a walker with v over the length 2π r. If r v is larger on the outer edge of a narrow ring than on the inner edge, something is left over, and there is curl. In a whirl whose speed falls as 1/r, r v is the same everywhere, and nothing turns.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "The curve of the circulation around a loop is just r v, up to a fixed number. Set the core to 3 cm. The curl is the slope of this curve, divided by r. So where is there curl, and where is there none?",
      saw: "Inside the core the curve climbs, from 0 up to 1 at 3 cm. There the water has curl. Outside it runs flat, so there is none, though the water goes around and its speed changes all the time. The speed alone would have fooled you: it falls outside, and still r v does not change.",
    },
    plan: [
      "Is it flat or in space? Flat: follow r v. In space, straight outward: follow r² v.",
      "Write down this product with the given speed.",
      "Take its slope along r.",
      "Divide by r in the flat, by r² in space.",
      "If there is no source and no curl, the product must be the same at every r.",
    ],
    say: {
      ask: "Water runs outward over a plate, and its speed is the same everywhere. Why is the divergence not zero?",
      points: ["The speed is the same, but each circle is longer than the last one", "So more water crosses the outer circles", "This water must come from somewhere in between", "So water would have to well up everywhere"],
      model: "Take two circles, one twice as wide as the other. The outer one is twice as long, and at the same speed and depth twice as much water crosses it. So on the way from the inner to the outer circle, water must have been added. The divergence counts just that. It would be zero only if the water got slower on its way, or thinner, so that the same amount crosses every circle.",
    },
    step: "Going deeper: the sums in round coordinates",
    before: { lesson: "fields", what: "divergence and curl along straight axes, and the trap of the round picture" },
    make: (r, level): Made | null => {
      /** Counts what crosses the two edges of a thin ring or shell, for each unit of what lies in between. */
      const count = (v: (q: number) => number, at: number, space: boolean) => { const [a, b] = [at - at * 1e-4, at + at * 1e-4], e = space ? 2 : 1; return (b ** e * v(b) - a ** e * v(a)) / ((b ** (e + 1) - a ** (e + 1)) / (e + 1)); };
      if (level === 1) {
        const space = r.chance(0.5), v = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), at = r.pick([0.5, 2, 4, 5, 8, 10]), value = ((space ? 2 : 1) * v) / at, [cm, tell] = space ? ["m", "m/s"] : ["cm", "cm/s"], story = space ? r.pick(["Air streams straight out from a point in space, in all directions", "Gas from a small source spreads to all sides", "Dust flies away from a point in space to all sides"]) : r.pick(["Water spreads straight outward over a flat plate, everywhere equally deep", "Oil runs straight outward between two flat plates", "Smoke spreads straight outward under a flat ceiling, everywhere equally thick"]);
        return {
          question: `${story}, at ${v} ${tell} everywhere. What is the divergence ${num(at)} ${cm} from the middle?`,
          ...asked(r, "1/s", space ? "In space follow r² v. Take its slope along r and divide by r²." : "On a flat plate follow r v. Take its slope along r and divide by r.", { value, why: space ? `r² v = ${v === 1 ? "" : `${v} `}r² has the slope ${2 * v} r, and divided by r² that is ${2 * v}/r. At ${num(at)} m it is ${num(value)}.` : `r v = ${v === 1 ? "" : `${v} `}r has the slope ${v}, and divided by r that is ${v}/r. At ${num(at)} cm it is ${num(value)}.` }, [
            { value: 0, why: "The speed does not change, but the arrows fan out. Farther out more crosses a circle or a ball than farther in.", mistake: "fan-forgotten" },
            { value: ((space ? 1 : 2) * v) / at, why: space ? "That would be right on a flat plate. In space the skin grows in two directions, so it is twice as much." : "That would be right in space. On a flat plate the circles grow in one direction only.", mistake: "wrong-round-measure", work: [`${(space ? 1 : 2) * v} / ${num(at)} = ${num(((space ? 1 : 2) * v) / at)}`] },
            { value: v, why: "That is the speed. The divergence tells how much is added on the way, for each unit of space.", mistake: "stopped-early" },
            { value: v * at, why: "You multiplied by the distance. Farther out the arrows fan out less, so the divergence gets smaller.", mistake: "turned-over", work: [`${v} × ${num(at)} = ${num(v * at)}`] },
          ], 0.4),
          solution: space ? [`The skin of a ball goes with r², so follow r² v = ${v === 1 ? "" : `${v} `}r².`, `Its slope along r is ${2 * v} r. Divide by r²: ${2 * v} / r.`, `At r = ${num(at)} m that is ${2 * v} / ${num(at)} = ${num(value)} per second.`] : [`The length of a circle goes with r, so follow r v = ${v === 1 ? "" : `${v} `}r.`, `Its slope along r is ${v}. Divide by r: ${v} / r.`, `At r = ${num(at)} cm that is ${v} / ${num(at)} = ${num(value)} per second.`],
          sense: "Far out the arrows are nearly parallel, and the divergence gets small. That fits.",
          proof: () => count(() => v, at, space),
        };
      }
      if (level === 2) {
        const c = r.pick([1, 2, 3, 4, 5]), n = r.pick([1, 2, 3]), at = r.pick([1, 2, 3, 0.5]), kind = r.pick(["flat", "space", "around"] as const), e = kind === "space" ? 2 : 1, factor = c * (n + e), value = factor * at ** (n - 1), term = (q: number, m: number) => (m === 0 ? num(q) : `${q === 1 ? "" : num(q)}r${m === 1 ? "" : raised(m)}`), law = term(c, n), what = kind === "around" ? "curl" : "divergence";
        const [story, long, m] = { flat: r.pick([["Water runs straight outward over a flat plate, everywhere equally deep", "centimeters", "cm"], ["Oil is pressed straight outward between two plates", "centimeters", "cm"]] as const), space: r.pick([["Gas streams straight out from a point to all sides", "meters", "m"], ["In an exploding cloud everything flies straight away from the center", "meters", "m"]] as const), around: r.pick([["Water in a round tub goes around the middle", "centimeters", "cm"], ["Coffee that has been stirred goes around the middle", "centimeters", "cm"]] as const) }[kind], plain = c * n * at ** (n - 1);
        return {
          question: `${story}. At the distance r its speed is ${law}, in ${long} and seconds. What is the ${what} at r = ${num(at)} ${m}?`,
          right: { value, why: `r${e === 2 ? "²" : ""} v = ${term(c, n + e)} has the slope ${term(factor, n + e - 1)}. Divided by r${e === 2 ? "²" : ""} that is ${term(factor, n - 1)}, and at ${num(at)} ${m} it is ${num(value)}.` },
          wrong: [
            { value: plain, why: `You took the slope of the speed alone. The ${kind === "around" ? "outer way around is also longer" : "arrows also fan out"}, and that adds v/r${e === 2 ? " twice" : ""}.`, mistake: "fan-forgotten", work: [`slope of ${law} = ${term(c * n, n - 1)}`, `at ${num(at)} ${m}: ${num(plain)}`] },
            { value: c * (n + 3 - e) * at ** (n - 1), why: e === 2 ? "That is the rule for a flat plate, with r v. In space the skin grows as r²." : "That is the rule for space, with r² v. In the flat a circle grows as r.", mistake: "wrong-round-measure", work: [n === 1 ? `${term(c * (n + 3 - e), 0)}, the same at every r` : `${term(c * (n + 3 - e), n - 1)} at ${num(at)} ${m}: ${num(c * (n + 3 - e) * at ** (n - 1))}`] },
            { value: factor * at ** (n + e - 1), why: `That is the slope of r${e === 2 ? "²" : ""} v. It still has to be divided by r${e === 2 ? "²" : ""}.`, mistake: "stopped-early", work: [`${term(factor, n + e - 1)} at ${num(at)} ${m}: ${num(factor * at ** (n + e - 1))}`] },
            { value: c * at ** n, why: `That is the speed at this place, not the ${what}.`, mistake: "stopped-early", work: [`v = ${num(c * at ** n)}`] },
          ],
          typed: { unit: "1/s", hint: `${kind === "space" ? "Follow r² v" : "Follow r v"}: write it down, take its slope along r, and divide by r${e === 2 ? "²" : ""}.` },
          solution: [`${kind === "space" ? "Out through a ball goes speed times skin, so follow r² v" : kind === "flat" ? "Out through a circle goes speed times length, so follow r v" : "Around a circle the circulation is speed times length, so follow r v"} = ${term(c, n + e)}.`, `Its slope along r is ${term(factor, n + e - 1)}.`, `Divide by r${e === 2 ? "²" : ""}: the ${what} is ${term(factor, n - 1)}.`, `At r = ${num(at)} ${m} that is ${num(value)} per second.`],
          sense: kind === "around" && n === 1 ? `This is a tub that turns as a whole, at ${c} radians per second. The curl is twice that, as it should be.` : `The slope of the speed alone would be ${num(plain)}. The rest comes from the ${kind === "around" ? "longer way around" : "fanning out"}.`,
          proof: () => count((q) => c * q ** n, at, e === 2),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4, 5, 2.5]), r1 = r.pick([2, 4, 5, 6, 10, 20]), r2 = r1 * k, v1 = r.pick([6, 12, 18, 24, 30, 36, 60, 90]), space = r.chance(0.4), swirl = !space && r.chance(0.5), value = v1 / k ** (space ? 2 : 1);
        const story = space ? "Air streams straight out from a small source to all sides, and nothing is added on the way" : swirl ? "Around the core of a whirl the water goes in circles, and outside the core it has no curl" : "Water runs straight outward over a plate in a layer of even depth, and none wells up on the way";
        return {
          question: `${story}. At ${r1} cm from the middle it moves at ${v1} cm/s. How fast is it at ${num(r2)} cm?`,
          right: { value, why: `${space ? "r² v" : "r v"} must stay the same. ${num(k)} times as far out, the speed is ${num(k)}${space ? "² = " + num(k * k) : ""} times smaller: ${num(value)} cm/s.` },
          wrong: [
            { value: v1, why: `At a steady speed ${swirl ? "the longer way around would give more circulation, and so there would be curl" : "more and more would cross each larger " + (space ? "ball" : "circle") + ", and that would need a source"}.`, mistake: "fan-forgotten" },
            { value: v1 / k ** (space ? 1 : 2), why: space ? "The skin of a ball grows with the square of the distance, so the factor counts twice." : "The square belongs to balls in space. Here it is circles, and they grow evenly with r.", mistake: "wrong-round-measure", work: [`${v1} / ${num(k ** (space ? 1 : 2))} = ${num(v1 / k ** (space ? 1 : 2))}`] },
            { value: v1 * k, why: "It gets slower on the way out, not faster.", mistake: "turned-over", work: [`${v1} × ${num(k)} = ${num(v1 * k)}`] },
          ],
          typed: { unit: "cm/s", hint: `What has to be the same at every distance, if the ${swirl ? "curl" : "divergence"} is zero?` },
          solution: [`No ${swirl ? "curl" : "divergence"} means that ${space ? "r² v" : "r v"} has no slope: it is the same at every distance.`, `At ${r1} cm it is ${space ? `${r1}² × ${v1}` : `${r1} × ${v1}`} = ${num(r1 ** (space ? 2 : 1) * v1)}.`, `At ${num(r2)} cm it must be the same: v = ${num(r1 ** (space ? 2 : 1) * v1)} / ${space ? `${num(r2)}²` : num(r2)} = ${num(value)} cm/s.`],
          sense: swirl ? "The way around is longer, and the speed smaller by the same factor. So the circulation does not change." : "As much crosses the large one as the small one. It is only slower.",
          proof: () => solve((v) => (space ? r2 * r2 : r2) * v - (space ? r1 * r1 : r1) * v1, 0, 1000),
        };
      }
      if (kind === 1) {
        const [thing, s, a, round3] = r.pick([["A thick copper bar carries a strong current", r.pick([2, 4, 5, 8]) * 1e4, r.pick([0.01, 0.02, 0.05]), false], ["The wire of a toaster glows", r.pick([2, 3, 5]) * 1e8, r.pick([0.0002, 0.00025, 0.0005]), false], ["A round compost heap is warm inside", r.pick([200, 300, 400]), r.pick([0.6, 0.75, 0.9, 1.2]), true], ["A tiny ball of uranium oxide in a reactor makes heat", r.pick([1, 2, 3]) * 1e8, r.pick([0.0003, 0.0006]), true]] as const), value = (s * a) / (round3 ? 3 : 2), shape = round3 ? "ball" : "long cylinder", other = (s * a) / (round3 ? 2 : 3);
        return {
          question: `${thing}. Everywhere in it ${num(s)} joules of heat are made in each cubic meter, each second, and nothing gets warmer any more. It is a ${shape} with a radius of ${num(a)} m. How much heat leaves through each square meter of its surface, each second?`,
          right: { value, why: `What is made inside must leave through the skin. For a ${shape} the inside divided by the skin is ${round3 ? "r / 3" : "r / 2"}: ${num(s)} × ${num(a)} / ${round3 ? 3 : 2} = ${num(value)} W.` },
          wrong: [
            { value: s * a, why: `That would be a flat plate that lets its heat out on one side only. In a ${shape} the parts farther in have less volume.`, mistake: "fan-forgotten", work: [`${num(s)} × ${num(a)} = ${num(s * a)}`] },
            { value: other, why: round3 ? "That is a long cylinder. A ball has three directions in which it gets smaller toward the middle." : "That is a ball. A long cylinder has only two directions in which it gets smaller toward the middle.", mistake: "wrong-round-measure", work: [`${num(s)} × ${num(a)} / ${round3 ? 2 : 3} = ${num(other)}`] },
            { value: s, why: "That is made in each cubic meter. How much of it comes to each square meter of the skin depends on the size.", mistake: "stopped-early" },
          ],
          typed: { unit: "W/m²", hint: `∇ · h is the heat made in each cubic meter. In a ${shape} that means: the slope of ${round3 ? "r² h, divided by r²" : "r h, divided by r"}. Or compare the inside with the skin.` },
          solution: round3 ? [`All that is made in the ball leaves through its skin. The inside is (4/3) π r³, the skin 4π r².`, "Inside divided by skin is r / 3.", `So each square meter gets the heat of r / 3 cubic meters: ${num(s)} × ${num(a)} / 3 = ${num(value)} W.`, "The other way: h = s r / 3 has r² h = s r³ / 3, the slope s r², and so the divergence s. That fits."] : [`Take one meter of it. The inside is π r² × 1, the curved skin 2π r × 1.`, "Inside divided by skin is r / 2.", `So each square meter gets the heat of r / 2 cubic meters: ${num(s)} × ${num(a)} / 2 = ${num(value)} W.`, "The other way: h = s r / 2 has r h = s r² / 2, the slope s r, and so the divergence s. That fits."],
          sense: "Twice as thick, and each square meter of the surface has to let out twice as much. That is why large things that make heat get hot inside.",
          // Build it up from thin shells, each adding its own heat to what comes from farther in.
          proof: () => { const e = round3 ? 2 : 1; return area((q) => s * q ** e, 0, a) / a ** e; },
        };
      }
      const v0 = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), at = r.pick([0.5, 1, 2, 4, 5]), grow = r.pick([0.5, 1, 2, 3]), value = grow + v0 / at;
      return {
        question: `The air in a dust devil goes around the middle. At r = ${num(at)} m it moves at ${v0} m/s, and there its speed grows by ${num(grow)} m/s for each meter farther out. What is its curl there?`,
        right: { value, why: `The slope of r v is v + r × (slope of v). Divided by r that is ${num(grow)} + ${v0} / ${num(at)} = ${num(value)} per second.` },
        wrong: [
          { value: grow, why: "That is only the change of the speed. The path also bends, and that turns a tiny wheel as well, by v/r.", mistake: "fan-forgotten", work: [`slope of v = ${num(grow)}`] },
          { value: v0 / at, why: "That is only the piece from the bend. The outer side is faster besides, and that turns the wheel in the same sense.", mistake: "one-side-only", work: [`${v0} / ${num(at)} = ${num(v0 / at)}`] },
          { value: v0 / at - grow, why: "The two pieces help each other here. The outer side is faster, so both turn a wheel the same way.", mistake: "lost-direction", work: [`${num(v0 / at)} − ${num(grow)} = ${num(v0 / at - grow)}`] },
          { value: (2 * v0) / at, why: "That would be air that turns as a whole, like a disk, with a speed that goes evenly with r. Here the speed grows in another way.", mistake: "grows-evenly", work: [`2 × ${v0} / ${num(at)} = ${num((2 * v0) / at)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "1/s", hint: "curl = (1/r) × slope of (r v). By the rule for products there are two pieces in it." },
        solution: ["curl = (1/r) × ∂(r v)/∂r.", "When r grows a little, r v grows for two reasons: r is larger, and v is larger. So its slope is v + r × (slope of v).", `Divided by r that leaves v/r + (slope of v) = ${v0} / ${num(at)} + ${num(grow)}.`, `So the curl is ${num(v0 / at)} + ${num(grow)} = ${num(value)} per second.`],
        sense: `A tiny wheel would turn at half of that, ${num(value / 2)} radians per second.`,
        proof: () => count((q) => v0 + grow * (q - at), at, false),
      };
    },
  },
  {
    id: "edge-knows", name: "What the edge knows, and what it does not", concept: true,
    spot: "Two loops, two films or two surfaces are compared, a source or a core lies inside or outside, or you are asked what follows when a curl or a divergence is zero.",
    teach: [
      "Think of a fence around a field, with a guard at every gate. From the counts at the gates the guards know how many more sheep there are in the field than before. They cannot know where in the field the sheep stand, and they notice nothing of a flock outside the fence. The edge knows the sum of what is inside. Not more, and not less.",
      "So for every loop and every surface the first question is: what lies inside? A core that lies outside the loop adds nothing, even if its water streams through. A tap may be moved around inside the bag, and the flux stays the same.",
      "Two sheets with the same rim belong together. A flat film and a dome over the same ring make a closed bag between them. A curl never starts or ends in the bag, so as much goes through the one as through the other. Only the rim counts.",
      "If the curl is zero everywhere, every loop gives zero. Then two ways between two points give the same sum, and each point can get one number, a height. But beware of holes. Around a core that you may not enter, a loop can still count something, though there is no curl anywhere where you are.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the whirl and put the ring beside the shaded core. All the water in the ring moves in curves around that core. What is the circulation around the ring? Then slide the ring slowly over the core.",
      saw: "Beside the core it is 0. While the core slides in, the number climbs, and once the whole core is inside it is 10. It stays 10 when the ring grows or moves, as long as the core stays in. So a loop does not feel how wild the water is. It counts how much curl lies inside.",
    },
    plan: [
      "Is it a loop, an open sheet with a rim, or a closed surface?",
      "What lies inside: a tap, a charge, a core, or nothing?",
      "Only that counts. Shape, size and place of the edge do not.",
      "Two sheets with the same rim: the flux of a curl is the same.",
      "Zero everywhere? Look for holes before you say that it is a gradient or a curl.",
    ],
    say: {
      ask: "Water goes around outside the core of a whirl, and yet the curl there is zero. How do these two fit together?",
      points: ["Curl asks whether a tiny loop at that place has a circulation", "A small loop beside the core gets as much help as hindrance", "Only a loop around the core has a circulation", "It comes from the curl inside the core"],
      model: "They answer different questions. Curl is about one place: does a tiny wheel there turn on its own axle? Beside the core it does not, because the faster water on the near side and the bend of the path cancel. The going around belongs to large loops that have the core inside. All the curl sits in the core, and every loop around it counts that same amount.",
    },
    step: "Fields with no curl, fields with no divergence",
    before: { lesson: "fields", what: "the two zeros, the curl of a gradient and the divergence of a curl" },
    make: fromCases({
      1: [
        (r) => {
          const [bag, stream, change] = r.pick([["A closed net bag", "a steady river", "turned on its side"], ["A closed fish trap made of wire", "a steady stream", "bent into another shape"], ["A closed net balloon", "a steady wind", "pulled long and thin"], ["A closed wire cage", "an even current in the sea", "moved a meter to the left"]] as const);
          return {
            question: `${bag} hangs in ${stream}. There is no source in it, and the total flow out through its skin is zero. Then it is ${change}. What is the total flow out now?`,
            right: ["Still zero", "Everything that comes in has to leave again, wherever it crosses the skin."],
            wrong: [["It depends on how large the side is that faces the stream", "A larger front catches more, and just as much more leaves at the back.", "passing-is-starting"], ["More than zero, because now more passes through", "More may pass, but in and out grow together. The sum is out minus in.", "passing-is-starting"]],
            solution: ["Nothing starts or ends inside, and nothing can pile up.", "So as much leaves as enters, for every shape and every place.", "Out minus in is zero, before and after."],
            sense: "The skin tells only how much starts inside. There was nothing before, and there is nothing now.",
            because: "By Gauss the flux is the divergence added up over the inside, and in an even stream the divergence is zero everywhere.",
          };
        },
        (r) => {
          const what = r.pick(["water", "air", "heat", "oil"]);
          return {
            question: `To prove Gauss's theorem, a body through which ${what} flows is cut into tiny boxes in our mind. What becomes of the flows through the inner walls when all boxes are added up?`,
            right: ["Each of them is counted twice, once as out and once as in, and drops out", "What leaves one box enters its neighbor. It is one and the same flow."],
            wrong: [["They are so small that they may be left out", "Each is small, but there are very many. They drop out because they cancel, not because they are small.", "too-small-to-count"], [`They are zero, because no ${what} gets through the walls`, "The walls are only drawn in our mind. Everything passes through them freely.", "imagined-wall"]],
            solution: ["Take the wall between two boxes.", "For the left box, what goes to the right through it is outflow. For the right box, the same flow is inflow.", "Once plus and once minus: in the sum it drops out. Only the outer skin is left."],
            sense: "It would be the same with ten boxes as with a billion.",
            because: "Try it with two boxes: what crosses the wall between them does not change how much there is in both together.",
          };
        },
        (r) => {
          const [stream, form] = r.pick([["an even wind over a plain", "a triangle"], ["a wide and even ocean current", "a circle"], ["an even stream of warm air", "a crooked loop"], ["a perfectly even river", "a square"]] as const);
          return {
            question: `In ${stream} the velocity is the same everywhere. You go once around ${form} and add up the part of the velocity along your steps, times the length of each step. What comes out?`,
            right: ["Zero", "What you get with the stream you lose again against it, because you come back to your start."],
            wrong: [["The speed times the length of the loop", "That would be right if the stream went with you at every step. On a closed loop in an even stream it cannot.", "one-side-only"], ["It depends on the shape of the loop", "The shape changes where you walk with the stream and where against it, not the total.", "path-matters"]],
            solution: ["The velocity is the same at every step, so only your steps have to be added.", "On a closed loop all steps together bring you nowhere.", "So the sum is zero, for every loop."],
            sense: "Beads on a closed ring of wire would be pushed forward on one side and back on the other, equally hard.",
            because: "An even stream has no curl anywhere, and by Stokes the circulation is the curl added up inside the loop.",
          };
        },
        (r) => {
          const [q, first, second] = r.pick([["an electric charge", "a ball", "a cube of the same height"], ["a small heater in the ground", "a small ball", "a much larger ball"], ["a tiny leak in a hose under water", "a ball", "a lumpy potato"], ["a charged grain of dust", "a cube", "a long box"]] as const);
          return {
            question: `Around ${q} you imagine two closed surfaces, ${first} and ${second}. Through which one does more flow out?`,
            right: ["The same through both", "Both have the same source inside, and between them nothing starts or ends."],
            wrong: [["Through the larger one", "It has more area, but the flow is thinner there. The two make up for each other.", "larger-sheet"], ["Through the one that is closer to the source", "There the flow is stronger, but there is less area. What counts is only what lies inside.", "one-side-only"]],
            solution: ["The flux out of a closed surface counts what starts inside.", "The same source lies in both surfaces.", "What goes out through the inner one must also get through the outer one."],
            sense: "If it were not so, something would have to appear or vanish in the empty space between them.",
            because: "Look at the space between the two surfaces. It has no source, so as much enters it from inside as leaves it outward.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, core, stuff] = r.pick([["a whirl in a bath", "the core of the whirl", "water"], ["a tornado, seen from above,", "the core of the storm", "air"], ["a little whirl behind a paddle", "the core of the little whirl", "water"]] as const);
          return {
            question: `In ${place} all the curl sits in the core. Outside, the speed falls as 1/r. You draw one loop beside the core and one around it. What can you say about their circulations?`,
            right: ["Zero for the loop beside it, not zero for the loop around it", `Only the second loop has ${core} inside.`],
            wrong: [[`Neither is zero, because the ${stuff} moves in curves in both places`, "Beside the core the near side is faster and the far side is longer. The two cancel exactly.", "round-means-curl"], ["Both are zero, because there is no curl on either loop", "The curl on the loop itself does not matter. What counts is the curl inside, and the second loop has the core inside.", "always-cancels"]],
            solution: ["By Stokes the circulation is the curl added up over the inside of the loop.", "Beside the core there is none inside, so it is zero.", "Around the core the whole core is inside, so it is not zero, however large the loop."],
            sense: "A leaf beside the core is carried around without turning on its own axis.",
            because: "Outside the core r v is the same everywhere. So a loop of two arcs and two straight ends gets as much on the outer arc as it loses on the inner one.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["a flat drum skin", "the same skin, pushed in like a bowl"], ["a flat net on a hoop", "a deep bag on the same hoop"], ["a flat soap film in a ring", "a large bubble that still hangs on the ring"], ["a flat sheet over a bucket", "the inner wall and the bottom of that bucket"]] as const), field = r.pick(["the curl of the wind", "a magnetic field, which never starts or ends,", "the curl of some flow"]);
          return {
            question: `Compare two sheets with the same rim: ${a}, and ${b}. Through which does more of ${field} go?`,
            right: ["The same through both", "Nothing of it starts or ends between the two sheets, so what enters through the one leaves through the other."],
            wrong: [["More through the deeper one, because it has more area", "More area, but its sides lie more along the field, and there less goes straight through.", "larger-sheet"], ["None through the deeper one, because it is curved", "Only a closed surface, without any rim, must give zero. This one is open.", "open-or-closed"]],
            solution: ["Put the two sheets together, and they form a closed bag.", "Such a field has no divergence, so in all nothing comes out of the bag.", "So as much goes in through one sheet as out through the other."],
            sense: "For a curl this is Stokes's theorem: both have the circulation around the same rim.",
            because: "The rim has not moved, and a circulation only asks for the flow along the rim.",
          };
        },
        (r) => {
          const [field, name, who] = r.pick([["the electric field of charges at rest", "voltage", "a charge"], ["the gravity field of a planet", "potential", "a stone"], ["a steady force field without any curl", "potential energy", "a bead"]] as const);
          return {
            question: `For ${field} the circulation around every loop is zero. Why does it follow that each point can be given one ${name}?`,
            right: ["Because any two ways between two points give the same sum", "One way there and the other way back is a loop, and that gives zero. So the sum depends only on the two points."],
            wrong: [["Because the field is then zero, and so is the sum", "A circulation of zero says that help and hindrance cancel around a loop. The field may be strong.", "always-cancels"], ["Because one takes the shortest way, and there is only one", "The shortest way is a good choice, but every other way would give the same. That is the point.", "path-matters"]],
            solution: ["Choose a starting point, and go to a point P by two different ways.", "There by one way and back by the other is a closed loop, and its sum is zero.", `So both ways give the same number, and we may write it down as the ${name} of P.`],
            sense: `If it were not so, ${who} could be sent around a loop again and again, and would gain energy each time.`,
            because: "On a mountain it is the same: each point has one height, because every path from the sea climbs the same amount in all.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), k = r.pick(["a thousand", "ten thousand", "a million"]);
          return {
            question: `${who} cuts a body into ${k} tiny boxes and says: "On the round skin my boxes make a staircase. Its corners are wrong everywhere, so the theorem is only roughly true." What is the best answer?`,
            right: ["With smaller boxes the gap between the stairs and the skin holds less and less, and in the end nothing", "What crosses the stairs also crosses the skin, unless something starts in the gap. And the gap shrinks away."],
            wrong: [["The gap is small, and small things may always be left out", "There are very many stairs, so that is not enough. One has to see that all the gaps together shrink to nothing.", "too-small-to-count"], [`${who} is right, and the theorem holds only for boxes`, "Then it would fail for the ball with v = (x, y, z), and there both sides give exactly 4π R³.", "rule-without-if"]],
            solution: ["Between the staircase and the skin there is a thin gap.", "The flow through the stairs and the flow through the skin differ only by what starts in this gap.", "With finer boxes the volume of the whole gap goes to zero, and so does what starts in it."],
            sense: "So the theorem holds for balls and potatoes, and not only for things made of boxes.",
            because: "Halve the edges of the boxes: there are four times as many at the skin, but each has an eighth of the volume. All together they have half.",
          };
        },
        (r) => {
          const [body, source] = r.pick([["a bag in the sea", "a tap"], ["a closed box", "an electric charge"], ["a block of stone", "a small heater that has been on for a long time"]] as const);
          return {
            question: `In ${body} there is ${source}. You move it from the middle to a place close to one side, still inside. How does the total flux out through the skin change?`,
            right: ["Not at all", "The total counts how much starts inside, not where."],
            wrong: [["It grows, because the source is closer to the skin", "Through the near side more goes out now, and through the other sides less. The total stays.", "one-side-only"], ["It falls, because most of it goes out through one side only", "It does not matter through which side it leaves. All of it has to leave.", "one-side-only"]],
            solution: ["By Gauss the flux through the closed skin is all that starts inside.", "The source is as strong as before, and it is still inside.", "Only the share of each side changes, not the sum."],
            sense: "If you move it out through the skin, the total drops to zero at once.",
            because: "Cut the body into tiny boxes. In the sum of all the boxes it makes no difference which one of them holds the source.",
          };
        },
      ],
      3: [
        {
          question: "Outside the core of a whirl the curl is zero everywhere. Can the velocity there be the gradient of some number field, with one fixed number at each point all around the core?",
          right: ["No, because a walk once around the core does not add up to zero", "The numbers would have to grow all the way around, and be the same again at the start. The core is a hole in the region."],
          wrong: [["Yes, because no curl always means a gradient", "That holds only if every loop can be filled with a sheet without curl. A loop around the core cannot.", "rule-without-if"], ["No, because the water moves in curves, and so it has a curl", "It has none there. The trouble is not at any single place. It shows only on a loop around the core.", "round-means-curl"]],
          solution: ["A gradient gives zero around every loop.", "Around the core the circulation is not zero, although there is no curl on the way.", "So all around the core it cannot be a gradient. In a region that does not surround the core it can."],
          sense: "It is like a spiral staircase. At each place there is an ordinary slope, but once around, you stand one floor higher.",
          because: "Take the angle around the core as the number. Its slopes are right everywhere, but after a full turn it has grown by 360°, and the same point would need two numbers.",
        },
        (r) => {
          const b = r.pick([2, 4, 6, 8]), [who, other] = r.some(PEOPLE, 2);
          return {
            question: `B = (0, 0, ${b}) is the same everywhere. ${who} writes it as the curl of A = (0, ${b}x, 0), ${other} as the curl of A = (${terms([-b / 2, "y"])}, ${terms([b / 2, "x"])}, 0). Who is right?`,
            right: ["Both", `Both have the curl (0, 0, ${b}). Many fields can have the same curl.`],
            wrong: [[`Only ${who}`, `Work out the other one: ∂Ay/∂x − ∂Ax/∂y = ${b / 2} − (−${b / 2}) = ${b}. It is right as well.`, "one-side-only"], [`Only ${other}`, `Work out the first one: ∂Ay/∂x − ∂Ax/∂y = ${b} − 0 = ${b}. It need not look like a whirl.`, "round-means-curl"], ["Neither, because an even field has no curl behind it", "B itself has no curl. But it has no divergence either, and so it can be the curl of another field.", "rule-without-if"]],
            solution: [`First field: Ay = ${b}x grows by ${b} along x, and Ax is zero. So the z part of the curl is ${b}.`, `Second field: Ay grows by ${b / 2} along x, and Ax falls by ${b / 2} along y. So it is ${b / 2} + ${b / 2} = ${b}.`, "The other parts are zero both times. Both are right."],
            sense: "Such freedom is always there: you may add any gradient to A, because the curl of a gradient is zero.",
            because: `The difference of the two is (${terms([b / 2, "y"])}, ${terms([b / 2, "x"])}, 0). That is the gradient of ${terms([b / 2, "x y"])}, and a gradient has no curl.`,
          };
        },
        {
          question: "Outside a charge at rest E has no divergence. So is E, in the empty space all around the charge, the curl of another field?",
          right: ["No, because its flux out of a ball around the charge is not zero", "The flux of a curl out of every closed surface is zero. Here it is q / ε₀."],
          wrong: [["Yes, because no divergence always means a curl", "That needs every closed surface to be filled with space without divergence. The charge sits in the ball.", "rule-without-if"], ["No, because the field has a divergence there", "In the empty space it has none. E falls off as 1/r², and r² E is the same everywhere.", "fan-forgotten"]],
          solution: ["Suppose that E were a curl. Then its flux out of every closed surface would be zero.", "Take a ball around the charge. Its skin lies in empty space, but the flux is q / ε₀.", "So E is not a curl there, though its divergence is zero at every place outside the charge."],
          sense: "It is the same trap as with the whirl. There a loop goes around a hole, here a ball encloses one.",
          because: "Cut the skin of the ball into two bowls. For a curl the two would cancel, since they share one rim. But E points out through both of them.",
        },
        (r) => {
          const [law, long, short] = r.pick([["the first law of electricity", "the flux of E out of a volume is the charge in it, divided by ε₀", "∇ · E = ρ / ε₀"], ["the law of heat in a body at a steady temperature", "the flux of h out of a volume is the heat made in it", "∇ · h = the heat made in each cubic meter"]] as const);
          return {
            question: `In the long form, ${law} says: ${long}. By Gauss both sides are sums over the inside. Why may we now drop the sums and write ${short} at each point?`,
            right: ["Because the two sums agree for every volume, even the tiniest one around a point", "In a tiny volume hardly anything varies, so the two things that are added up must be equal there."],
            wrong: [["Because two sums that are equal always have equal pieces", "2 + 5 is also 3 + 4. It is the freedom to take any volume that makes it work.", "rule-without-if"], ["Because the sums are zero anyway in a tiny volume", "Both go to zero, but we compare them for each unit of volume. That does not go to zero.", "too-small-to-count"]],
            solution: ["For one single volume, equal sums would not say much about the pieces.", "But the law holds for every volume you can draw.", "So draw a tiny one around a point. There both things are as good as constant, and the volume cancels on both sides."],
            sense: "The long form is good for finding fields. The short form tells what happens at a point. It is the same law.",
            because: "If the two differed at some point, they would differ in the same sense in a small ball around it, and for that ball the long form would be wrong.",
          };
        },
        (r) => {
          const [body, why2] = r.pick([["a wall with one half of brick and one half of foam", "In the foam κ is small, in the brick it is large."], ["a log of wood that is dry on one side and wet on the other", "Wet wood conducts better than dry wood."], ["a rod that is copper at one end and gradually turns into steel", "The κ changes all along the rod."]] as const);
          return {
            question: `Somebody uses ∂T/∂t = D ∇²T, with one fixed D, for ${body}. What goes wrong?`,
            right: ["κ changes from place to place, so it may not be pulled out of ∇ · (κ ∇T)", `${why2} Then ∇ works on κ as well as on ∇T.`],
            wrong: [["Nothing, one only has to take the average of κ", "Then a straight slope of temperature would be steady. But the same heat needs a steep slope where κ is small, so the line has a bend.", "rule-without-if"], ["Heat is not kept in such a body", "Heat is kept in every material. That part of the equation, ∂q/∂t = −∇ · h, stays true.", "rule-without-if"]],
            solution: ["Two facts go into the equation: heat is kept, ∂q/∂t = −∇ · h, and it runs down the slope, h = −κ ∇T.", "Together they give C ∂T/∂t = ∇ · (κ ∇T). This is always right.", "Only if κ is the same everywhere can it be moved in front of the first ∇, and ∇ · ∇T becomes ∇²T."],
            sense: "Always ask what was assumed on the way to a formula. Here it was the same material everywhere.",
            because: "In a steady state the heat flow κ × slope is the same all along. Where κ is different, the slope has to be different too, and then ∇²T is not zero although nothing changes.",
          };
        },
        (r) => {
          const [a, b, c] = r.pick([[1, 1, -2], [2, -1, -1], [1, 2, -3], [3, -1, -2]] as const), bad = r.pick([2, 3]);
          return {
            question: `Which of these fields can be the curl of another field everywhere: P = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}) or Q = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c + bad, "z"])})?`,
            right: ["Only P", `The divergence of P is ${chain([a, b, c])} = 0. The one of Q is ${bad}.`],
            wrong: [["Only Q", "Q has a divergence, so something starts everywhere in it. A curl never starts or ends.", "passing-is-starting"], ["Neither, because both point straight outward or inward", "A curl may have any shape. The only thing it may not have is a divergence.", "round-means-curl"], ["Both, because every field is the curl of something", "Then every field would have the divergence zero.", "rule-without-if"]],
            solution: ["The divergence of a curl is zero. So first look at the divergence.", `P: ${chain([a, b, c])} = 0. Q: ${chain([a, b, c + bad].filter((n) => n !== 0))} = ${bad}.`, "Q is out. For P the recipe of the lesson builds a field with this curl, since its divergence is zero everywhere and there is no hole."],
            sense: "One slope of each part is enough to decide. You need not find the field behind it.",
            because: `Take a closed box anywhere. The flux of Q out of it is ${bad} times its volume, and for a curl it would have to be zero.`,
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
        { value: 8, why: "The last piece goes down, so it has to be taken away.", mistake: "lost-direction", work: ["6 + 0 + 2 = 8"] },
        { value: 6, why: "That is only the first piece. On the last 4 m it gets colder again.", mistake: "one-side-only", work: ["2 × 3 = 6"] },
        { value: 1.5, why: "You added the slopes. Each has to be multiplied by the length of its piece.", mistake: "stopped-early", work: ["2 + 0 − 0.5 = 1.5"] },
      ],
      solution: ["For each piece take the slope along the path times its length.", "First piece: 2 × 3 = 6. Second piece: along a line of equal temperature nothing changes, 0. Third piece: −0.5 × 4 = −2.", "Together 6 + 0 − 2 = 4 degrees warmer."],
      sense: "Whoever takes another way between the same two places finds the same 4 degrees.",
    },
    // A closed bag lies in a steady river.
    "136zzzc": {
      idea: "in-and-out", level: 1, options: [null, { mistake: "passing-is-starting" }, { mistake: "passing-is-starting" }],
      solution: ["There is no tap and no drain in the bag, and water can hardly be squeezed.", "So the bag always holds the same amount, and as much leaves it as enters.", "Out minus in is zero, for every shape of the bag and every speed of the river."],
      sense: "A fast river sends more water in, and just as much more out.",
    },
    // Into a box flows 7 liters a second, and out flow 10.
    "1h23w29": {
      idea: "in-and-out", level: 1,
      typed: [
        { value: 17, why: "You added the two. But what flows in only passes through, so it has to be taken away.", mistake: "lost-direction", work: ["10 + 7 = 17"] },
        { value: 10, why: "That is all that flows out. 7 of these 10 liters came in from outside.", mistake: "passing-is-starting", work: ["10 come out"] },
        { value: 7, why: "That is what flows in. The tap makes up the rest of the 10.", mistake: "one-side-only" },
      ],
      solution: ["Out go 10 liters each second, in come only 7.", "The box cannot make up the difference from its stock for long. So 10 − 7 = 3 liters a second must start inside."],
      sense: "Without the tap, out and in would be equal.",
    },
    // Why do the flows between neighboring boxes cancel?
    "1e979bi": {
      idea: "skin-and-inside", level: 1, options: [{ mistake: "too-small-to-count" }, { mistake: "imagined-wall" }, null],
      solution: ["Look at the wall between two boxes. Water goes through it from the left box into the right one.", "For the left box this is outflow and counts as plus. For the right box the same water is inflow and counts as minus.", "In the sum of all boxes the two drop out. Only the flow through the outer skin has no partner."],
      sense: "It is like money that two people in a family pass to each other. The family has neither more nor less.",
    },
    // Air moves along x, v = (4x, 0, 0), a cube from x = 1 m to x = 3 m.
    "1gui99": {
      idea: "skin-and-inside", level: 2,
      typed: [
        { value: 48, why: "That goes out on the right. On the left 16 cubic meters come in each second.", mistake: "one-side-only", work: ["12 × 4 = 48"] },
        { value: 64, why: "You added the two sides. On the left the air comes in, so it counts as minus.", mistake: "lost-direction", work: ["48 + 16 = 64"] },
        { value: 4, why: "That is the divergence, for one cubic meter. The cube has 8 of them.", mistake: "stopped-early", work: ["slope of 4x = 4"] },
        { value: 8, why: "You took the speeds at the two sides, but not their area of 4 square meters.", mistake: "stopped-early", work: ["12 − 4 = 8"] },
      ],
      solution: ["Only the two sides across x count. The other four lie along the flow.", "On the right, at x = 3, the speed is 12 m/s, and the side has 2 × 2 = 4 m²: 48 m³ a second go out.", "On the left, at x = 1, the speed is 4 m/s: 16 come in.", "48 − 16 = 32 m³ a second.", "The other way: the divergence is 4 everywhere, the cube has 2 × 2 × 2 = 8 m³, and 4 × 8 = 32."],
      sense: "Both ways agree, as Gauss's theorem says. The air is getting thinner in there, or something blows it in.",
    },
    // The heater gives off 10 watts. How much flows through each square meter at 0.5 m?
    fwh3bv: {
      idea: "growing-balls", level: 1,
      typed: [
        { value: 12.73, why: "You used a flat disk, π r². The heat goes to all sides, through the whole skin of a ball, and that is four times as much.", mistake: "wrong-round-measure", work: ["π × 0.25 = 0.785", "10 / 0.785 = 12.7"] },
        { value: 1.592, why: "The distance was not squared. A skin needs meters times meters.", mistake: "grows-evenly", work: ["4π × 0.5 = 6.28", "10 / 6.28 = 1.59"] },
        { value: 31.4, why: "You multiplied by the area. The heat is spread over it, so it has to divide.", mistake: "turned-over", work: ["10 × 3.14 = 31.4"] },
        { value: 19.1, why: "You divided by the inside of the ball. The heat goes through its skin.", mistake: "wrong-round-measure", work: ["(4/3) π × 0.125 = 0.524", "10 / 0.524 = 19.1"] },
      ],
      solution: ["Nothing gets warmer any more, so all 10 J of each second go out through a ball of radius 0.5 m around the heater.", "Its skin has 4π × 0.5² = 3.14 m².", "10 / 3.14 = 3.18 W for each square meter."],
      sense: "At 1 m the skin is four times as large, and only 0.8 W are left for each square meter.",
    },
    // A slab of stone 1 cm thick takes 1 minute. 3 cm?
    im7hru: {
      idea: "spreading-slowly", level: 1,
      typed: [
        { value: 3, why: "You let the time grow evenly. But there is three times as much stone to warm, and the slope that drives the heat is also three times gentler.", mistake: "grows-evenly", work: ["3 × 1 = 3 minutes"] },
        { value: 27, why: "You counted the thickness three times over, as for the space in a cube. The time goes with the square of it: more to warm, and a gentler slope. That is twice, not three times.", mistake: "wrong-round-measure", work: ["3 × 3 × 3 = 27"] },
        { value: 1 / 9, why: "Thicker must take longer, not shorter.", mistake: "turned-over", work: ["1 / 9 = 0.111"] },
      ],
      solution: ["3 cm is 3 times as thick as 1 cm.", "The time goes with the distance squared: 3 × 3 = 9 times as long.", "9 × 1 = 9 minutes."],
      sense: "Three times as much to warm, and each second only a third of the heat: that makes nine.",
    },
    // In a wall the temperature falls in a straight line from 20° to 0°.
    "4e54vl": {
      idea: "spreading-slowly", level: 2, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["Look at a thin layer in the middle. Heat comes in from the warm side and leaves on the cold side.", "The flow is κ times the slope. The line is straight, so the slope is the same on both sides of the layer.", "As much comes in as goes out, so nothing stays, and the temperature does not change."],
      sense: "In the equation: a straight line has no bend, so ∇²T is zero, and so is ∂T/∂t.",
    },
    // Water flows along y, v = (0, 3x, 0), a square from x = 1 m to x = 1.1 m.
    "106hh6y": {
      idea: "around-a-loop", level: 2,
      typed: [
        { value: 0.33, why: "That is the right side only. Down the left side you walk against the water.", mistake: "one-side-only", work: ["3.3 × 0.1 = 0.33"] },
        { value: 0.63, why: "You added the two sides. On the left you walk down, against the flow, so it counts as minus.", mistake: "lost-direction", work: ["0.33 + 0.30 = 0.63"] },
        { value: 3, why: "That is the curl, the circulation for each square meter. The square has only 0.01.", mistake: "stopped-early", work: ["slope of 3x = 3"] },
        { value: 0.3, why: "You multiplied the difference in speed by a whole meter, or the curl by one edge only. The edge is only 0.1 m long, and the area is 0.1 × 0.1.", mistake: "stopped-early", work: ["3 × 0.1 = 0.3"] },
      ],
      solution: ["Go around against the clock. Along the bottom and the top you cross the flow, and that gives nothing.", "Up the right side the water goes with you at 3 × 1.1 = 3.3 m/s: 3.3 × 0.1 = 0.33.", "Down the left side it is against you at 3 m/s: −3 × 0.1 = −0.30.", "Together 0.03. With Stokes: the curl is 3 and the area 0.1 × 0.1 = 0.01, so 3 × 0.01 = 0.03."],
      sense: "A small number for a small loop. A loop with 100 times the area would have 100 times as much.",
    },
    // A record turns at 3 radians per second. Circle of radius 0.5 m.
    iq5x98: {
      idea: "around-a-loop", level: 2,
      typed: [
        { value: 2.356, why: "You took 3 for the curl. The curl of a spinning body is twice its rate of turning.", mistake: "stopped-early", work: ["3 × 0.785 = 2.36"] },
        { value: 9.42, why: "You took 3 as the speed. It is the rate of turning. At 0.5 m the speed is 1.5 m/s.", mistake: "stopped-early", work: ["3 × 3.14 = 9.42"] },
        { value: 1.178, why: "You multiplied the speed by the area of the circle. Along a loop it is the length that counts.", mistake: "wrong-round-measure", work: ["1.5 × 0.785 = 1.18"] },
        { value: 1.5, why: "That is the speed on this circle. It still has to be multiplied by the way around.", mistake: "stopped-early", work: ["3 × 0.5 = 1.5"] },
      ],
      solution: ["At 0.5 m from the center a point moves with 3 × 0.5 = 1.5 m/s, along the circle.", "The way around is 2π × 0.5 = 3.14 m.", "The velocity goes with you all the way, so the circulation is 1.5 × 3.14 = 4.71 m²/s.", "With Stokes: the curl is 2 × 3 = 6, the area is π × 0.5² = 0.785 m², and 6 × 0.785 = 4.71."],
      sense: "Two ways and one result. That is the best check there is.",
    },
    // In that whirl you draw a small loop outside the core.
    "43u3qm": {
      idea: "edge-knows", level: 2, options: [{ mistake: "round-means-curl" }, { mistake: "round-means-curl" }, null],
      solution: ["By Stokes the circulation is the curl added up over the inside of the loop.", "All the curl of this whirl sits in the core, and the core is not inside this loop.", "So the sum is zero. On the near side the water is faster, on the far side the way is longer, and the two make up for each other exactly."],
      sense: "A tiny wheel there is carried around the whirl without turning on its own axle.",
    },
    // Air streams straight out from a point in space, 2 m/s everywhere. Divergence at 4 m.
    "179pfec": {
      idea: "round-sums", level: 2,
      typed: [
        { value: 0.5, why: "That is the rule for a flat plate, v/r. In space the skin of a ball grows in two directions, so it is 2 v/r.", mistake: "wrong-round-measure", work: ["2 / 4 = 0.5"] },
        { value: 2, why: "That is the speed. The divergence tells how much new air each cubic meter needs in a second.", mistake: "stopped-early" },
        { value: 16, why: "That is the slope of r² v. It still has to be divided by r², which is 16 here.", mistake: "stopped-early", work: ["4 r = 4 × 4 = 16"] },
        { value: 4, why: "The 4 r was divided by r once. In space it has to be divided by r².", mistake: "wrong-round-measure", work: ["4 r / r = 4"] },
      ],
      solution: ["In space the skin of a ball grows with r², so follow r² v = 2 r².", "Its slope along r is 4 r.", "Divide by r²: 4 r / r² = 4 / r. At r = 4 m that is 1 per second."],
      sense: "The speed never changes, and still new air must appear everywhere, because the arrows fan out. Farther out it is less.",
    },
    // A flat soap film in a ring bulges into a dome.
    "1uokgyq": {
      idea: "edge-knows", level: 2, options: [null, { mistake: "larger-sheet" }, { mistake: "open-or-closed" }],
      solution: ["By Stokes the flux of a curl through a sheet is the circulation around its rim.", "The rim is the wire ring, and it has not moved.", "So the flux is the same through the flat film and through the dome, and through every other film on this ring."],
      sense: "The film and the dome together make a closed bag. A curl never starts or ends in it, so what enters below leaves above.",
    },
  },
};
