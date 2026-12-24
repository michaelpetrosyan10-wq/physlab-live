/** Describing fields: what goes straight through, products of arrows, gradient, heat flow, divergence, curl, ∇ twice and ∇². */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { many, num as write, PEOPLE, round } from "../write";

/** Three digits that count, and four from 1,000 up, so that a sum on paper gives what is written: 1,333 and not 1,330. */
const num = (x: number, digits = Math.abs(x) >= 1000 && Math.abs(x) < 1e6 ? 4 : 3) => write(x, digits);
/** "+ 5" or "− 5", for the middle of a line. */
const plus = (n: number, digits?: number) => `${n < 0 ? "−" : "+"} ${num(Math.abs(n), digits)}`;
/** "1 degree", "2.5 degrees". */
const deg = (n: number, digits?: number) => `${num(n, digits)} ${Math.abs(n) === 1 ? "degree" : "degrees"}`;
/** ε₀ with the digits that the questions give, so that everybody gets the same result. */
const EPSILON = 8.85e-12;

const mistakes: Mistake[] = [
  {
    id: "whole-arrow", habit: "part", name: "Used the whole arrow",
    thinking: "The length of an arrow says how strong it is, so it feels right to use all of it. The slant looks like a small detail. But only a part of the arrow points the way that was asked about.",
    why: [
      "Pull a toy wagon by its string. With the string held low it follows you easily. Now hold the string nearly upright and pull just as hard. The front wheels lift off the floor, and the wagon hardly moves ahead. The pull is as strong as before, but almost none of it points along the floor.",
      "So the strength alone cannot decide it. It is the same with flows. Rain that falls straight down soaks a flat roof, while the wall below it stays nearly dry in the same rain.",
    ],
    fix: "Find the angle between the arrow and the direction that counts. Take the length times the cosine of that angle, which is what the dot product does.",
    always: "Ask which way is wanted, and take only the part along it.",
  },
  {
    id: "wrong-line-angle", habit: "reading", name: "Took the angle from the wrong line",
    thinking: "You knew that the slant lets only a share through, and you took a share. But an angle always lies between two lines, and the share you took belongs to the surface itself, not to the arrow that stands upright on it.",
    why: [
      "Test it with an extreme. If the flow runs along the upright, the angle is 0°, the surface stands square across, and everything goes through. The cosine of 0° is 1, so the cosine fits. Measured from the surface itself, 0° means edge-on, and nothing goes through. There the sine fits.",
      "The winter Sun shows it. At 10° above the ground, a level field gets only 17% of the light, since sin 10° is 0.17. A wall that faces the Sun gets 98%.",
    ],
    fix: "Draw the arrow n that stands straight out of the surface. Find the angle between n and the flow, and take its cosine.",
    always: "Check with 0°: square across must give everything, edge-on nothing.",
  },
  {
    id: "number-or-arrow", habit: "names", name: "Mixed up a number and an arrow",
    thinking: "All these signs come out of the same field and look alike, so it is easy to hand over an arrow where a number is meant, or to treat an arrow as if it were a plain number.",
    why: [
      "Ask \"which way?\" How warm is it here? 21 degrees, and \"which way?\" makes no sense. Where does it get warmer? Toward the stove. So the temperature is a number, and its gradient is an arrow.",
      "The products tell you, too. How much do two arrows agree? That is a number, the dot product. Which direction is square to both? That is an arrow, the cross product. So ∇ · v is a number and ∇ × v is an arrow.",
    ],
    fix: "Write under every piece whether it is a number or an arrow. A dot makes a number, a cross makes an arrow, and ∇ in front of a number field makes an arrow.",
    always: "Say of every sign: number or arrow?",
  },
  {
    id: "wrong-pairs", habit: "names", name: "Paired the wrong letters",
    thinking: "Each recipe has several small products that look alike, and you took partners that belong to another recipe. The numbers themselves are all in the question, so nothing seems to be wrong.",
    why: [
      "The dot product asks how much two arrows agree, so x must meet x, and y must meet y. An arrow of 3 along x and one of 2 along y have nothing in common. Their dot product must be 0, and with these pairs it is.",
      "The cross product asks how much area they open up. The same two arrows are the sides of a rectangle of 6, made of the x of one and the y of the other. So in a cross product no letter ever meets itself. With ∇ it is the same: the divergence takes the slope of vx along x, the curl takes the slope of vy along x.",
    ],
    fix: "For a dot, pair equal letters. For a cross, pair different ones: the part along z is made of x and y only.",
    always: "Dot: x with x. Cross: never a letter with itself.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "Your sizes are right, and a sign went astray. It happens easily here, because one minus stands in the rule and another one in the numbers.",
    why: [
      "The sign carries the direction. Walk 4 m to where it gets 1 degree colder with each meter, and you arrive 4 degrees colder. If signs did not matter, every walk would lead to a warmer place, even the walk back.",
      "In a cross product and in a curl, the minus between the two pieces is just as important. It makes sure that two arrows on one line open up no area, and that a wheel pushed alike on both sides does not turn.",
    ],
    fix: "Put brackets around every negative number, and write the sign of the rule in front of the bracket: 3 − (−2) = 5.",
    always: "Brackets around negative numbers first, then the sign of the rule.",
  },
  {
    id: "value-for-slope", habit: "change", name: "Took the value for its slope",
    thinking: "The value and its slope come from the same field, so the one easily stands in for the other. A strong field seems to change a lot, and where nothing changes there seems to be nothing at all.",
    why: [
      "Put a marble on a flat mountain top 1,000 m high. It stays where it is. On a tilted board down at the beach it rolls away. The height does not move it, the steepness does.",
      "It fails the other way around as well. A wind of 10 m/s that blows evenly over the whole sea does not change from place to place. All its slopes are zero, and you still have to hold on to your hat.",
    ],
    fix: "Ask how much the value differs one meter farther on. Then forget the value itself.",
    always: "How much there is says nothing about how fast it changes.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added parts like plain numbers",
    thinking: "There are two parts and both of them count, so you added them. For a walk that goes first east and then north, that is even right.",
    why: [
      "A driveway rises 5 cm for each meter to the east and 12 cm for each meter to the north. One meter east and then one meter north climbs 17 cm. But the straight way to that spot is 1.41 m long, so it climbs only 17 / 1.41 = 12.1 cm for each meter.",
      "Try any other direction, and you will never find more than 13 cm for a meter. That is √(5² + 12²), and not 5 + 12.",
    ],
    fix: "The parts stand at right angles. The length of the arrow is the root of the sum of their squares.",
    always: "Parts at a right angle: square, add, take the root.",
  },
  {
    id: "heat-uphill", habit: "direction", name: "Let heat run toward the hot side",
    thinking: "The gradient and the flow of heat belong together, so it seems natural that they point the same way. And the minus sign between them is so small that it is easily read over.",
    why: [
      "Put a cold spoon into hot tea. After a while the handle is warm. So heat went from the hot end to the cold one. If it ran up the slope, the handle would get colder and the tea hotter, all by itself.",
      "The gradient points uphill, and uphill means warmer. Water runs down a hill, against the gradient of the height. Heat does the same with temperature.",
    ],
    fix: "Find the gradient first. It points to the hot side. Then turn it around.",
    always: "The gradient points to hot. Heat goes the other way.",
  },
  {
    id: "left-part-out", habit: "part", name: "Left a part out",
    thinking: "One piece stands out, or it was the first one you worked out, and alone it already gives a sensible number. The other pieces are easy to leave out, above all when they are small.",
    why: [
      "Walk 4 m east and 5 m north through a room where it gets warmer to the east and colder to the north. If you count only the first part, you have the temperature of the corner where you turned, not of the place where you stand.",
      "Or let water spread along x with 2 and close in along y with −2. Count both, and nothing has to well up anywhere. Count only one, and you go looking for a tap that is not there.",
    ],
    fix: "Before you calculate, write one line for each piece: each direction, each side, each layer. Then fill in all of them, even a zero.",
    always: "Count the pieces first. Then count them again in your sum.",
  },
  {
    id: "turning-needs-circles", habit: "picture", name: "Turning needs a round stream",
    thinking: "The word curl makes you think of water that goes around, as above a drain. A straight river does not look like that at all, so it seems that nothing in it can turn.",
    why: [
      "Hold a pencil upright between your flat hands. Slide the right hand straight ahead and keep the left one still. The pencil spins, though nothing here goes in a circle. Its two sides were moved at different speeds, and that was enough.",
      "Lay a stick across a river near the bank. The end in the fast water hurries ahead, and the stick swings around while it drifts.",
    ],
    fix: "Put a tiny paddle wheel at the place and compare the push on its two sides. The shape of the whole stream does not matter.",
    always: "Curl compares two sides of a tiny wheel, nothing else.",
  },
  {
    id: "same-speed-no-source", habit: "picture", name: "Same speed, so nothing starts",
    thinking: "The divergence is about change, and the speed is the same everywhere. So it seems that nothing about this field changes at all.",
    why: [
      "Children stand in a circle, hold hands and all walk backward at the same pace. Soon their arms are too short. Everyone keeps the same speed, and still they get farther apart, because each one walks another way.",
      "It is the same with water. A circle twice as wide is twice as long, so at equal speed and depth twice as much water crosses it. The rest must have come from somewhere on the way.",
    ],
    fix: "An arrow can also change by turning. Compare what comes in at the inner edge of a small patch with what goes out at its outer edge.",
    always: "Do not look at the speed alone. Do the arrows fan out?",
  },
  {
    id: "starting-or-turning", habit: "names", name: "Mixed up starting and turning",
    thinking: "Divergence and curl are made of slopes of the same arrows, and both say how a field changes. So the one easily takes the place of the other.",
    why: [
      "Let a tap run onto a flat plate. The water moves off to all sides, and a tiny wheel in it is not turned. Now stir a cup of tea. The tea goes around, and there is not a drop more of it. Each of the two can be there without the other.",
      "The sums keep them apart as well. The divergence takes each part along its own direction. The curl takes each part along another direction.",
    ],
    fix: "Ask which question it is. Does more leave than enters? That is the divergence, a number. Would a tiny wheel turn? That is the curl, an arrow.",
    always: "Divergence: does it start here? Curl: does it turn here?",
  },
  {
    id: "nabla-is-an-arrow", habit: "limits", name: "Forgot that ∇ is an order",
    thinking: "∇ behaves like an arrow, and nearly always that gives the right result. So you treated it like any other arrow, one that can be moved about and that cancels against itself.",
    why: [
      "Compare it with the sign √. √9 is 3, but 9√ is nothing yet. It waits for a number. In the same way ∇T is a field of arrows, and T∇ still waits for something to work on.",
      "Two hills show another trap. ∇ψ points up the one, ∇φ points up the other. Both begin with ∇, but they may point in any two directions. And if two things behind ∇ change from place to place, both changes count, just as the area of a rectangle grows with each of its sides.",
    ],
    fix: "Ask what ∇ is working on. It works on everything behind it, and on nothing in front of it.",
    always: "What does ∇ work on? All that is behind it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way. It feels like the answer, because it took some work to get there.",
    why: [
      "The unit shows it. A slope of temperature is in degrees per centimeter. How fast that slope changes is in degrees per square centimeter. Watts for one square meter are not yet the watts of a whole wall. Each step of the way has its own unit.",
      "Two walls may let 10 W through each square meter. If one has 2 square meters and the other 200, their heating bills are not the same. So the 10 cannot be the answer for both.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers, and one of them went to the wrong side of the fraction. With five letters in a rule that happens easily, above all when you solve it for one of them.",
    why: [
      "Make one number huge and look. A wall as thick as a house must let hardly any heat through. If your way gives more heat for a thicker wall, then a thick coat would be worse than a shirt.",
      "It is the same with a slope. 12 degrees over 4 cm is steep, 12 degrees over 4 m is gentle. So the distance has to divide.",
    ],
    fix: "Say it in words first: more of this, does it make more or less of that? Then see whether your sum does the same.",
    always: "Make one number huge, and see if the answer moves the right way.",
  },
  {
    id: "centimeters-left", habit: "units", name: "Left the centimeters in",
    thinking: "Walls are measured in centimeters, so that is the number in front of you. In the rule it looks as good as any other.",
    why: [
      "The number κ counts watts for each meter and degree, so it has a meter built in. A thickness in centimeters does not fit it.",
      "Try 1 square meter of foam, 10 cm thick, with 25 degrees between its sides. With 0.1 m you get 0.04 × 25 / 0.1 = 10 W, like a small lamp. With 10 in place of 0.1 you get 0.1 W. Then one candle, about 40 W, could heat a house with 400 square meters of wall.",
    ],
    fix: "Turn every length into meters before it goes into the rule. 5 cm is 0.05 m, and 4 mm is 0.004 m.",
    always: "Meters first. Then the rule.",
  },
];

type V = readonly [number, number, number];
type Flow = (x: number, y: number, z: number) => V;
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const size = (a: readonly number[]) => Math.hypot(...a);

/** An arrow by its parts: (3, −1, 2). */
const arrow = (a: readonly number[]) => `(${a.map((n) => num(n)).join(", ")})`;
/** A number inside a product: 3, but (−3). */
const p = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
/** 3 and "x", −1 and "y" become "3x − y". What is zero is left out. */
const terms = (...list: [number, string][]) => list.filter(([n]) => n !== 0).map(([n, letter], i) => `${n < 0 ? (i ? "− " : "−") : i ? "+ " : ""}${letter && Math.abs(n) === 1 ? "" : num(Math.abs(n))}${letter}`).join(" ") || "0";
/** 6, −4, 3 become "6 − 4 + 3". */
const chain = (list: readonly number[]) => list.map((n, i) => (i ? plus(n) : num(n))).join(" ");
const cosine = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
const sine = (degrees: number) => Math.sin((degrees * Math.PI) / 180);

/** What leaves a small box through its six sides, for each unit of its volume. */
const leaves = (v: Flow, [x, y, z]: V, s = 0.01) => (v(x + s, y, z)[0] - v(x - s, y, z)[0] + v(x, y + s, z)[1] - v(x, y - s, z)[1] + v(x, y, z + s)[2] - v(x, y, z - s)[2]) / (2 * s);
/** Once around a small square that lies flat, against the clock, for each unit of its area. */
const around = (v: Flow, [x, y, z]: V, s = 0.01) => (v(x, y - s, z)[0] + v(x + s, y, z)[1] - v(x, y + s, z)[0] - v(x - s, y, z)[1]) / (2 * s);

/** How fast a tiny wheel turns that feels the water all along its rim, in radians per second. */
const wheel = (v: Flow, [x, y, z]: V, s: number) => {
  let sum = 0;
  for (let n = 0; n < 360; n++) { const [c, q] = [cosine(n + 0.5), sine(n + 0.5)], here = v(x + s * c, y + s * q, z); sum += here[1] * c - here[0] * q; }
  return sum / 360 / s;
};

type Slip = { value: number; why: string; mistake: string; work?: string[] };
/** The number pad of a phone has no minus sign. So only an answer above zero is typed, and only now and then. */
function asked(r: Random, unit: string, hint: string, right: { value: number; why: string }, wrong: Slip[], typed = 0.6): Pick<Made, "right" | "wrong" | "typed"> {
  const text = (n: number) => (unit === "1/s" ? `${num(n)} per second` : `${num(n)}${unit === "°" || !unit ? "" : " "}${unit}`);
  if (right.value > 0 && r.chance(typed)) return { right, wrong, typed: { unit, hint } };
  return { right: { ...right, text: text(right.value) }, wrong: wrong.map((w) => ({ ...w, text: text(w.value) })) };
}

/** Sends 20,000 evenly spaced rays at a tilted sheet and counts how many of them it catches. */
const caught = (tilt: number) => {
  const top = cosine(tilt);
  let hits = 0;
  for (let i = 0; i < 20000; i++) if ((i + 0.5) / 20000 < top) hits++;
  return hits / 20000;
};
/** Upright directions whose length is a whole number. */
const UPRIGHTS = [[2, 1, 2], [1, 2, 2], [2, 2, 1], [2, -1, 2], [1, -2, 2], [3, 4, 0], [4, 3, 0], [4, 0, 3], [0, 3, 4], [3, 0, 4], [2, 3, 6], [6, 2, 3], [3, 6, -2], [4, -3, 0]] as const;
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [24, 7, 25]] as const;

const ideas: Idea[] = [
  {
    id: "straight-through", name: "The part that goes straight through",
    spot: "Something streams at a slant through a surface, such as heat through a cut, light onto a panel or wind through a window, and you want to know how much gets through.",
    teach: [
      "Hold a sheet of paper in the sunlight, square to the rays, with a second sheet behind it as a screen. The shadow on the screen is as large as the paper. All the rays that are missing there have been caught. Now tilt the first sheet. Its shadow gets narrower. The paper has not shrunk and the Sun has not faded, and still it catches fewer rays.",
      "How many fewer? At a tilt of 60° the shadow is just half as wide. At 90°, edge-on, only a line is left. The share is the cosine of the tilt: 1, then 0.5, then 0. So what goes through is flow × area × cos θ. Think of it as the whole flow through the smaller shadow, or as the smaller part of the flow through the whole sheet. Both give the same.",
      "Why measure the angle from the upright n? On a flat sheet you can draw lines in all directions, so \"the direction of the sheet\" says nothing. But only one line stands straight out of it. Give this arrow the length 1, and the rule becomes short: the flow through each square meter is h · n, the part of h along n.",
    ],
    see: {
      demo: { plot: "hoopflow" },
      guess: "Wind of 6 m/s blows through a hoop of 2 square meters. Straight across the wind, at 0°, it lets 12 cubic meters through each second. At 60° it is two thirds of the way to edge-on. Is only a third of the air left? Guess, then read it off. Then try 30°.",
      saw: "At 60° half of the air still gets through, 6 cubic meters. At 30° it is 10.4, almost everything. A small tilt costs very little, and the last few degrees before 90° cost the most. That is the shape of a cosine. Beyond 90° the number is below zero, because the wind now comes in from the other side of the hoop.",
    },
    plan: [
      "Find the upright n of the surface, the arrow that stands straight out of it.",
      "Find the angle between n and the flow. If the angle to the surface itself is given, take it away from 90° first.",
      "The flow through each square meter is h cos θ. That is the dot product h · n.",
      "Multiply by the area, if the question is about the whole surface.",
      "Test it: square across the flow must give everything, edge-on nothing.",
    ],
    say: {
      ask: "Why is winter colder, though the light of the Sun is just as strong as in summer?",
      points: ["In winter the Sun stands low", "Its rays meet the level ground at a slant", "The same light is spread over two or three times as much ground", "So each square meter gets less"],
      model: "A square meter that faces the Sun gets nearly the same light in both seasons. But the ground does not face the Sun. In winter the rays come in low, far from the upright of the ground, and the light of one square meter is spread over two or three. With the Sun 20° above the ground, each square meter gets only a third. The days are shorter as well, and that adds to it.",
    },
    step: "The flow of heat",
    before: { lesson: "vectors", what: "the parts of an arrow, and what the dot product means" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [story, ask, unit, flows, areas, line, thing] = r.pick([
          [(S: number, A: number) => `In a large block heat flows at ${S} joules a second through each square meter held straight across it. Imagine a flat cut of ${num(A)} square meters inside the block.`, "How much heat goes through the cut each second?", "J/s", [40, 80, 120, 200, 300, 500], [0.2, 0.5, 2, 3, 4, 6], "flow of heat", "cut"],
          [(S: number, A: number) => `Sunlight brings ${num(S)} joules a second to each square meter held straight across it. It falls on a flat solar panel of ${num(A)} square meters.`, "How much light does the panel catch each second?", "J/s", [600, 700, 800, 900, 1000], [1.5, 2, 5, 8, 20], "rays", "panel"],
          [(S: number, A: number) => `The wind blows at ${S} m/s through an open window of ${num(A)} square meters.`, "How many cubic meters of air come in each second?", "m³/s", [2, 3, 4, 5, 6, 8], [0.5, 0.8, 1.2, 1.5, 2], "wind", "window"],
          [(S: number, A: number) => `Water streams at ${S} m/s through a flat hoop of ${num(A)} square meters.`, "How many cubic meters of water go through the hoop each second?", "m³/s", [0.4, 0.5, 0.8, 1.5, 2], [0.1, 0.2, 0.25, 0.5], "stream", "hoop"],
        ] as const);
        const S: number = r.pick(flows), A: number = r.pick(areas), panel = thing === "panel", gets = (n: string) => (panel ? `catch ${n}` : `let ${n} through`), t = r.pick([20, 30, 40, 50, 60, 70, 75]), c = cosine(t), all = S * A, value = all * c;
        return {
          question: `${story(S, A)} The arrow n that stands upright on the ${thing} makes an angle of ${t}° with the ${line}. ${ask}`,
          ...asked(r, unit, `Straight across, the ${thing} would ${gets(`${num(all)} ${unit}`)}. What share is left at ${t}°? cos ${t}° is ${num(c, 3)}.`,
            { value, why: `Only the part along n ${panel ? "counts" : "goes through"}: ${num(S)} × cos ${t}° × ${num(A)} = ${num(value)} ${unit}.` },
            [
              { value: all, why: `That is what the ${thing} would ${panel ? "catch" : "let through"} if it stood straight across the ${line}. At a slant it is less.`, mistake: "whole-arrow", work: [`${num(S)} × ${num(A)} = ${num(all)} ${unit}`] },
              { value: all * sine(t), why: `You took the sine. That is the share for an angle measured from the ${thing} itself. This one is measured from its upright.`, mistake: "wrong-line-angle", work: [`${num(all)} × sin ${t}° = ${num(all * sine(t))} ${unit}`] },
              { value: all / c, why: `You divided by the cosine, and that makes more than the ${num(all)} it would get straight across the ${line}. No slant can bring more than that.`, mistake: "turned-over", work: [`${num(all)} / ${num(c, 4)} = ${num(all / c)} ${unit}`] },
              { value: S * c, why: `That is for one square meter. The ${thing} has ${num(A)}.`, mistake: "stopped-early", work: [`${num(S)} × ${num(c, 4)} = ${num(S * c)}`] },
            ]),
          solution: [`Straight across the ${line}, the ${thing} would ${gets(`${num(S)} × ${num(A)} = ${num(all)} ${unit}`)}.`, `Its upright is turned by ${t}°, so only the share cos ${t}° = ${num(c, 4)} is left.`, `${num(all)} × ${num(c, 4)} = ${num(value)} ${unit}.`],
          sense: `${t} of the 90 degrees to edge-on, and ${num(100 * c, 2)}% is left. ${t < 35 ? "A small tilt costs little." : t < 55 ? "About halfway to edge-on, and clearly more than half is left." : "Near the end the cosine falls quickly."}`,
          proof: () => S * A * caught(t),
        };
      }
      if (level === 2) {
        const e = r.pick([10, 15, 20, 25, 30, 35, 50, 55, 65]), kind = r.int(0, 2);
        if (kind === 0) {
          const level0 = r.chance(0.65), S = r.pick([500, 600, 700, 800, 900]), A = r.pick([2, 4, 6, 10, 12, 20]), share = level0 ? sine(e) : cosine(e), other = level0 ? cosine(e) : sine(e), all = S * A, value = all * share;
          const what = level0 ? `a level flat roof of ${A} square meters` : `an upright wall of ${A} square meters that faces exactly the way the light comes from`;
          return {
            question: `The Sun stands ${e}° above the horizon. Straight across its rays, each square meter gets ${S} joules of light a second. How much falls on ${what}, each second?`,
            ...asked(r, "J/s", `Sketch the ${level0 ? "roof" : "wall"} and its upright n. Which angle lies between n and the rays?`,
              { value, why: `The upright of the ${level0 ? `roof points straight up, and that is 90° − ${e}° = ${90 - e}°` : `wall is level, and that is ${e}°`} from the rays. ${num(all)} × ${num(share, 4)} = ${num(value)} J/s.` },
              [
                { value: all * other, why: level0 ? `The ${e}° lie between the rays and the roof itself. The cosine belongs to the angle with its upright.` : `Here the upright of the wall is level, so the ${e}° already are the angle between it and the rays. The cosine is right, not the sine.`, mistake: "wrong-line-angle", work: [`${num(all)} × ${level0 ? "cos" : "sin"} ${e}° = ${num(all * other)} J/s`] },
                { value: all, why: `That is right only for a surface that faces the Sun squarely.`, mistake: "whole-arrow", work: [`${S} × ${A} = ${num(all)} J/s`] },
                { value: S * share, why: `That falls on one square meter. There are ${A} of them.`, mistake: "stopped-early", work: [`${S} × ${num(share, 4)} = ${num(S * share)}`] },
                { value: all / share, why: "You divided. But no slant can bring more light than facing the Sun squarely.", mistake: "turned-over", work: [`${num(all)} / ${num(share, 4)} = ${num(all / share)} J/s`] },
              ]),
            solution: [
              level0 ? "The upright n of a level roof points straight up." : "The upright n of a wall lies level, and here it points to where the light comes from.",
              level0 ? `The rays come in ${e}° above the level, so between them and the upright there are 90° − ${e}° = ${90 - e}°.` : `The rays come in ${e}° above the level, so the angle between them and n is ${e}°.`,
              `The share is cos ${level0 ? 90 - e : e}° = ${num(share, 4)}.`,
              `${S} × ${A} × ${num(share, 4)} = ${num(value)} J/s.`,
            ],
            sense: level0 ? "At sunrise the angle above the horizon is 0°, and a level roof gets nothing. That fits." : "With the Sun straight overhead, at 90°, the light would only slide along the wall. That fits.",
            proof: () => all * caught(level0 ? 90 - e : e),
          };
        }
        if (kind === 1) {
          const rain = r.pick([2, 4, 5, 8, 10, 15]), A = r.pick([20, 30, 40, 60, 80]), slope = r.pick([20, 25, 30, 35, 40, 50, 55]), c = cosine(slope), value = rain * A * c;
          return {
            question: `Rain falls straight down, ${rain} liters an hour on each level square meter. One side of a roof has ${A} square meters and slopes at ${slope}° to the level. How many liters does this side catch in an hour?`,
            ...asked(r, "L", "Which way does the upright of the sloping roof point, and what is its angle with the falling rain?",
              { value, why: `Tilt the roof by ${slope}°, and its upright tilts by ${slope}° too. So the share is cos ${slope}°: ${num(rain * A)} × ${num(c, 4)} = ${num(value)} liters.` },
              [
                { value: rain * A * sine(slope), why: `The sine would make a level roof, at 0°, catch nothing at all. The ${slope}° are also the angle between the rain and the upright of the roof.`, mistake: "wrong-line-angle", work: [`${num(rain * A)} × sin ${slope}° = ${num(rain * A * sine(slope))} L`] },
                { value: rain * A, why: `That would be a level roof of ${A} square meters. The slanted one covers less ground.`, mistake: "whole-arrow", work: [`${rain} × ${A} = ${num(rain * A)} L`] },
                { value: (rain * A) / c, why: "You divided by the cosine. But a slanted roof covers less ground than its own area, so it catches less.", mistake: "turned-over", work: [`${num(rain * A)} / ${num(c, 4)} = ${num((rain * A) / c)} L`] },
              ]),
            solution: ["The rain comes straight down. The upright of a level roof points straight up, along the same line.", `The roof is tilted by ${slope}°, and so is its upright. The angle between rain and upright is ${slope}°.`, `The share is cos ${slope}° = ${num(c, 4)}, and ${rain} × ${A} × ${num(c, 4)} = ${num(value)} liters.`],
            sense: `The roof covers ${num(A * c)} square meters of ground, and each of them would have got ${rain} liters.`,
            proof: () => rain * A * caught(slope),
          };
        }
        const S = r.pick([800, 900, 1000]), P = r.pick([400, 600, 1000, 1500, 2000, 3000]), t = r.pick([25, 30, 35, 40, 50, 55, 60]), c = cosine(t), A = P / (S * c);
        return {
          question: `Sunlight brings ${num(S)} joules a second to each square meter that faces it squarely. A solar panel cannot be turned, and its upright is ${t}° away from the rays. How large must it be to catch ${num(P)} joules of light a second?`,
          ...asked(r, "m²", "How much does one square meter of this slanted panel catch?",
            { value: A, why: `One square meter catches ${num(S)} × cos ${t}° = ${num(S * c, 4)} J/s, and ${num(P)} / ${num(S * c, 4)} = ${num(A)} m².` },
            [
              { value: P / S, why: "That is enough only for a panel that faces the Sun squarely. This one catches less with each square meter.", mistake: "whole-arrow", work: [`${num(P)} / ${num(S)} = ${num(P / S)} m²`] },
              { value: (P * c) / S, why: "A slanted panel has to be larger, not smaller. The cosine went to the wrong side.", mistake: "turned-over", work: [`${num(P)} × ${num(c, 4)} / ${num(S)} = ${num((P * c) / S)} m²`] },
              { value: P / (S * sine(t)), why: `The ${t}° are measured from the upright, so the share is the cosine.`, mistake: "wrong-line-angle", work: [`${num(P)} / (${num(S)} × sin ${t}°) = ${num(P / (S * sine(t)))} m²`] },
            ]),
          solution: [`Each square meter of the panel catches only the part along its upright: ${num(S)} × cos ${t}° = ${num(S)} × ${num(c, 4)} = ${num(S * c, 4)} J/s.`, `It should catch ${num(P)} J/s in all.`, `${num(P)} / ${num(S * c, 4)} = ${num(A)} m².`],
          sense: `Facing the Sun it would need ${num(P / S)} m². The slant makes it ${num(1 / c)} times as large.`,
          proof: () => solve((a) => a * S * caught(t) - P, 0, 100),
        };
      }
      if (r.chance(0.6)) {
        const N = r.pick(UPRIGHTS), long = size(N), k = r.pick([1, 1, 2]), h: V = [k * r.not(-4, 6, [0]), k * r.int(-4, 6), k * r.int(-3, 5)], A = r.pick([0.5, 1.5, 2, 3, 4, 6]), through = dot(h, N), value = (through / long) * A;
        if (through <= 0 || size(cross(h, N)) === 0) return null;
        const [flow, letter, ask, unit, factor] = r.pick([["Heat flows through a block", "h", "How much heat goes through it each second?", "J/s", 10], ["The wind blows evenly", "v", "How many cubic meters of air go through it each second?", "m³/s", 1]] as const);
        const H: V = [h[0] * factor, h[1] * factor, h[2] * factor], big = value * factor, straight = H.map(Math.abs) as unknown as V;
        const surface = factor === 10 ? "flat surface" : "flat net";
        return {
          question: `${flow} with ${letter} = ${arrow(H)}, in ${factor === 10 ? "joules a second for each square meter" : "meters per second"}. The numbers are the parts along x, y and z. A ${surface} of ${num(A)} square meters is turned so that the arrow ${arrow(N)} stands upright on it. ${ask}`,
          ...asked(r, unit, `n must have the length 1. How long is the arrow ${arrow(N)}?`,
            { value: big, why: `The upright of length 1 is ${arrow(N)} / ${long}. So ${letter} · n = ${num(through * factor)} / ${long} = ${num((through * factor) / long, 4)}, times ${num(A)} m² is ${num(big)} ${unit}.` },
            [
              { value: through * factor * A, why: `The arrow ${arrow(N)} is ${long} long. As the n of the rule it has to be shortened to length 1, so divide by ${long}.`, mistake: "stopped-early", work: [`${H.map((n, i) => `${p(n)} × ${p(N[i])}`).join(" + ")} = ${num(through * factor)}`, `${num(through * factor)} × ${num(A)} = ${num(through * factor * A)} ${unit}`] },
              { value: size(H) * A, why: `You used the whole length of ${letter}. Only its part along the upright goes through.`, mistake: "whole-arrow", work: [`√(${H.map((n) => `${num(Math.abs(n))}²`).join(" + ")}) = ${num(size(H), 4)}`, `${num(size(H), 4)} × ${num(A)} = ${num(size(H) * A)} ${unit}`] },
              { value: (dot(straight, N.map(Math.abs) as unknown as V) * A) / long, why: "A minus sign was dropped. A part that points against n takes something away.", mistake: "lost-sign", work: [`${H.map((n, i) => `${num(Math.abs(n))} × ${Math.abs(N[i])}`).join(" + ")} = ${num(dot(straight, N.map(Math.abs) as unknown as V))}`, `that divided by ${long}, times ${num(A)} = ${num((dot(straight, N.map(Math.abs) as unknown as V) * A) / long)} ${unit}`] },
              { value: (through * factor) / long, why: `That goes through one square meter. The ${surface} has ${num(A)}.`, mistake: "stopped-early", work: [`${num(through * factor)} / ${long} = ${num((through * factor) / long)}`] },
            ]),
          solution: [
            `The arrow ${arrow(N)} stands upright on the surface, but it is √(${N.map((n) => `${Math.abs(n)}²`).join(" + ")}) = ${long} long. So n = ${arrow(N)} / ${long}.`,
            `The dot product with ${arrow(N)}: ${H.map((n, i) => `${p(n)} × ${p(N[i])}`).join(" + ")} = ${num(through * factor)}.`,
            `Divide by ${long}: ${letter} · n = ${num((through * factor) / long, 4)} for each square meter.`,
            `Times the area: ${num((through * factor) / long, 4)} × ${num(A)} = ${num(big)} ${unit}.`,
          ],
          sense: `The whole ${letter} is ${num(size(H))} long, so not more than ${num(size(H) * A)} could go through ${num(A)} m². It is less, as it should be.`,
          // Only lengths, no products of parts: the rule of cosines in the triangle of the flow and n.
          proof: () => { const n = N.map((q) => q / long); return ((size(H) ** 2 + 1 - Math.hypot(H[0] - n[0], H[1] - n[1], H[2] - n[2]) ** 2) / 2) * A; },
        };
      }
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([0.1, 0.2, 0.5]), left = r.pick([10, 20, 30, 40, 50, 60]), below = r.pick([10, 20, 30, 40, 50, 70]), L = r.pick([2, 3, 4]), value = (left * b + below * a) / c;
      const [w, tall, slant] = [a * k, b * k, c * k], total = (left * tall + below * w) * L;
      return {
        question: `A long beam has a cross section like a right triangle: the bottom is ${num(w)} m wide, the upright left side is ${num(tall)} m high, and the slanted side is ${num(slant)} m long. The beam is ${L} m long. Heat flows through it, equally strong everywhere, and nothing gets warmer. It enters through the left side, ${left} joules a second for each square meter, and through the bottom, ${below} for each square meter. How much leaves through each square meter of the slanted side, each second?`,
        ...asked(r, "J/s", "What goes in must come out through the slanted side. First find all the heat that enters each second.",
          { value, why: `In all ${num(left * tall * L)} + ${num(below * w * L)} = ${num(total)} J/s enter, and they leave through ${num(slant)} × ${L} = ${num(slant * L)} m². That makes ${num(value)} J/s for each square meter.` },
          [
            { value: Math.hypot(left, below), why: "That is the length of the whole flow arrow. It would be right only if the slanted side stood exactly square to it.", mistake: "whole-arrow", work: [`√(${left}² + ${below}²) = ${num(Math.hypot(left, below))}`] },
            { value: left + below, why: "Those are amounts for square meters of different sides. Multiply each by its own area first, then add.", mistake: "added-plainly", work: [`${left} + ${below} = ${left + below}`] },
            { value: (left * b) / c, why: "You counted only the heat from the left. Through the bottom more comes in.", mistake: "left-part-out", work: [`${left} × ${num(tall)} / ${num(slant)} = ${num((left * b) / c)}`] },
            { value: total, why: "That is all the heat that passes in a second. The question is about one square meter of the slanted side.", mistake: "stopped-early", work: [`${num(left * tall * L)} + ${num(below * w * L)} = ${num(total)}`] },
          ], 1),
        solution: [
          `The left side has ${num(tall)} × ${L} = ${num(tall * L)} m², so ${left} × ${num(tall * L)} = ${num(left * tall * L)} J/s enter there.`,
          `The bottom has ${num(w)} × ${L} = ${num(w * L)} m², so ${below} × ${num(w * L)} = ${num(below * w * L)} J/s enter there.`,
          `Nothing gets warmer, so all of it, ${num(total)} J/s, leaves through the slanted side. The two ends lie along the flow, and nothing goes through them.`,
          `The slanted side has ${num(slant)} × ${L} = ${num(slant * L)} m², and ${num(total)} / ${num(slant * L)} = ${num(value)} J/s for each of them.`,
        ],
        sense: `This is h · n with h = (${left}, ${below}) and n = (${b}, ${a}) / ${c}. Keeping the books of the heat leads to the same rule.`,
        proof: () => Math.hypot(left, below) * Math.cos(Math.atan2(below, left) - Math.atan2(a, b)),
      };
    },
  },
  {
    id: "dot-and-cross", name: "The dot makes a number, the cross an arrow",
    spot: "Two or three arrows are given by their parts, and you need a dot product, a cross product, an area or a volume, or something about right angles.",
    teach: [
      "Lay two pencils on squared paper with their ends together. You can ask two things about them. How much do they point the same way? And how much area do they open up? The first answer is the dot product, the second one the cross product.",
      "Take A = (3, 0) and B = (1, 2). Along A, B reaches 1 far, and A is 3 long. So the dot product is 3 × 1 = 3. Now look at the slanted figure with the sides A and B. Its base is 3 and its height is 2, so its area is 6, and you can count the squares. Turn B until it lies along A: the dot product gets as large as it can, and the area closes up. Turn B square to A: now the area is largest, and the dot product is zero.",
      "This tells you which letters to pair. To agree, x has to meet x and y has to meet y: 3 × 1 + 0 × 2 = 3. To open up an area, x has to meet y: 3 × 2 − 0 × 1 = 6. The minus sign makes the area zero when both lie on one line: for (3, 0) and (2, 0) it is 3 × 0 − 0 × 2 = 0.",
      "In space an area also faces some way. So the cross product is an arrow. It stands upright on the area, and it is as long as the area is large.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Torque is the size of a cross product, of the arm r and the push F. The curve shows it for every angle between the two. With 30 N and 0.8 m, read it off at 90° and at 30°. Is a third of the angle a third of the product?",
      saw: "At 90° it is 24 N·m, and at 30° it is 12, half of it and not a third. The area between two arrows goes with the sine of the angle. At 0° and at 180° there is nothing left, because two arrows on one line open up no area.",
    },
    plan: [
      "Is a number asked, or an arrow? The dot makes a number, the cross an arrow.",
      "Dot: equal letters together, Ax Bx + Ay By + Az Bz.",
      "Cross: for each part take the other two letters, going around x, y, z, x. Along z it is Ax By − Ay Bx.",
      "Put brackets around negative numbers.",
      "Check a cross product: its dot product with A and with B must be zero.",
    ],
    say: {
      ask: "One arrow is 3 long and another one 4. What can their dot product be, and how long can their cross product be?",
      points: ["Both depend on the angle between them", "The dot product lies between −12 and 12", "The length of the cross product lies between 0 and 12", "When one of them is large, the other is small"],
      model: "It depends on the angle. If they point the same way, the dot product is 12 and the cross product is zero, for there is no area between them. If they stand at a right angle, the dot product is 0 and the cross product is 12 long, the area of a 3 by 4 rectangle. Pointing against each other they give −12 and again no area.",
    },
    step: "Two ways to multiply arrows",
    before: { lesson: "vectors", what: "arrows, their parts, and the dot product" },
    make: (r, level): Made | null => {
      const some = (): V => [r.int(-4, 5), r.int(-4, 5), r.int(-3, 4)];
      const each = (a: readonly number[], b: readonly number[]) => a.map((n, i) => `${p(n)} × ${p(b[i])}`).join(" + ");
      if (level === 1) {
        if (r.chance(0.55)) {
          const A = some(), B = some(), value = dot(A, B), work = r.chance(0.4), pieces = A.map((n, i) => n * B[i]);
          if (pieces.filter((n) => n !== 0).length < 2) return null;
          const [a, b] = work ? ["F", "s"] : ["A", "B"], plain = pieces.reduce((sum, n) => sum + Math.abs(n), 0);
          return {
            question: work ? `A force F = ${arrow(A)} newtons pushes a bead along a straight wire, by the step s = ${arrow(B)} meters. The work is F · s. How many joules is it?` : `Two arrows are A = ${arrow(A)} and B = ${arrow(B)}. What is A · B?`,
            right: { text: num(value), value, why: `Equal letters together: ${chain(pieces)} = ${num(value)}.` },
            wrong: [
              { text: arrow(pieces), value: arrow(pieces), why: "The three products are right. But a dot product is a single number, so they still have to be added.", mistake: "number-or-arrow", work: [`(${A.map((n, i) => `${p(n)} × ${p(B[i])}`).join(", ")})`] },
              { text: num(plain), value: plain, why: "A minus sign was lost. A piece in which one part points against the other counts below zero.", mistake: "lost-sign", work: [`${pieces.map((n) => num(Math.abs(n))).join(" + ")} = ${num(plain)}`] },
              { text: num(A[0] * B[1] - A[1] * B[0]), value: A[0] * B[1] - A[1] * B[0], why: "You paired x with y and took a difference. That is the z part of the cross product.", mistake: "wrong-pairs", work: [`${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(A[0] * B[1] - A[1] * B[0])}`] },
              { text: num(pieces[0]), value: pieces[0], why: "That is only the piece along x. The arrows have parts along y and z, too.", mistake: "left-part-out" },
            ],
            solution: [`In a dot product equal letters meet: ${a}x with ${b}x, ${a}y with ${b}y, ${a}z with ${b}z.`, `${each(A, B)} = ${chain(pieces)} = ${num(value)}.`],
            sense: value > 0 ? "It is above zero, so the two point more or less the same way." : value < 0 ? "It is below zero, so the two point more or less against each other." : "Zero means that they stand at a right angle.",
            // Lengths only: how much longer or shorter the third side is than at a right angle.
            proof: () => Math.round((size(A) ** 2 + size(B) ** 2 - Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) ** 2) / 2),
          };
        }
        const A: V = [r.not(-5, 6, [0]), r.int(-5, 6), 0], B: V = [r.int(-5, 6), r.not(-5, 6, [0]), 0], value = cross(A, B)[2], one = A[0] * B[1], two = A[1] * B[0];
        if (value === 0 || two === 0) return null;
        return {
          question: `Two arrows lie flat on a table, A = ${arrow(A)} and B = ${arrow(B)}. Their cross product A × B stands upright. What is its part along z?`,
          ...asked(r, "", "For the part along z, x and y meet: Ax By − Ay Bx.", { value, why: `Ax By − Ay Bx = ${num(one)} − ${p(two)} = ${num(value)}.` }, [
            { value: one + two, why: "Between the two pieces stands a minus sign. Without it, even two arrows on one line would open up an area.", mistake: "lost-sign", work: [`${num(one)} + ${p(two)} = ${num(one + two)}`] },
            { value: dot(A, B), why: "Here x met x and y met y. That is the dot product, which tells how much they agree.", mistake: "wrong-pairs", work: [`${p(A[0])} × ${p(B[0])} + ${p(A[1])} × ${p(B[1])} = ${num(dot(A, B))}`] },
            { value: -value, why: "You started with B. The order matters: from B to A the fingers of your right hand curl the other way.", mistake: "lost-sign", work: [`${num(two)} − ${p(one)} = ${num(-value)}`] },
            { value: one, why: "That is the first piece only. Ay Bx still has to be taken away.", mistake: "left-part-out", work: [`${p(A[0])} × ${p(B[1])} = ${num(one)}`] },
          ], 0.35),
          solution: ["Along z only the x and y parts count, and they are paired crosswise: x of A with y of B, and y of A with x of B.", `Ax By = ${p(A[0])} × ${p(B[1])} = ${num(one)}, and Ay Bx = ${p(A[1])} × ${p(B[0])} = ${num(two)}.`, `The difference is ${num(one)} − ${p(two)} = ${num(value)}.`],
          sense: `The slanted figure with these sides has the area ${num(Math.abs(value))}. The sign says that A × B points ${value > 0 ? "up" : "down"} from the table.`,
          proof: () => size(A) * size(B) * Math.sin(Math.atan2(B[1], B[0]) - Math.atan2(A[1], A[0])),
        };
      }
      if (level === 2) {
        if (r.chance(0.45)) {
          const A = some(), B = some(), C = cross(A, B), text = arrow(C), pieces: V = [A[0] * B[0], A[1] * B[1], A[2] * B[2]];
          if (C.filter((n) => n !== 0).length < 3 || A.includes(0) || B.filter((n) => n === 0).length > 1) return null;
          const plusAll: V = [A[1] * B[2] + A[2] * B[1], A[2] * B[0] + A[0] * B[2], A[0] * B[1] + A[1] * B[0]], middle: V = [C[0], -C[1], C[2]];
          return {
            question: `Two arrows are A = ${arrow(A)} and B = ${arrow(B)}. What is A × B?`,
            right: { text, value: text, why: "Each part is made of the other two letters, and it stands at a right angle to both arrows." },
            wrong: [
              { text: arrow(middle), value: arrow(middle), why: "The y part has the wrong sign. Go around x, y, z, x: after y comes z, then x. So it is Az Bx − Ax Bz.", mistake: "lost-sign", work: [`Ax Bz − Az Bx = ${num(-C[1])}`] },
              { text: arrow(pieces), value: arrow(pieces), why: "You multiplied equal letters. That belongs to the dot product, and there you would also add them.", mistake: "wrong-pairs", work: [`(${A.map((n, i) => `${p(n)} × ${p(B[i])}`).join(", ")})`] },
              { text: arrow(plusAll), value: arrow(plusAll), why: "In each part the second piece has to be taken away, not added.", mistake: "lost-sign", work: [`Ay Bz + Az By = ${num(plusAll[0])}`] },
            ],
            solution: [
              `Along x: Ay Bz − Az By = ${p(A[1])} × ${p(B[2])} − ${p(A[2])} × ${p(B[1])} = ${num(C[0])}.`,
              `Along y: Az Bx − Ax Bz = ${p(A[2])} × ${p(B[0])} − ${p(A[0])} × ${p(B[2])} = ${num(C[1])}.`,
              `Along z: Ax By − Ay Bx = ${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(C[2])}.`,
              `So A × B = ${text}.`,
            ],
            sense: `Check with the dot products: with A it is ${chain(A.map((n, i) => n * C[i]))} = 0, and with B it is ${chain(B.map((n, i) => n * C[i]))} = 0. Both are right angles.`,
            // The claimed arrow is tried out: square to both, as long as the area is large, and right-handed.
            proof: () => (dot(A, C) === 0 && dot(B, C) === 0 && Math.abs(dot(C, C) - (dot(A, A) * dot(B, B) - dot(A, B) ** 2)) < 1e-6 && A[0] * (B[1] * C[2] - B[2] * C[1]) - B[0] * (A[1] * C[2] - A[2] * C[1]) + C[0] * (A[1] * B[2] - A[2] * B[1]) > 0 ? text : "it does not fit"),
          };
        }
        if (r.chance(0.6)) {
          // A forest stays below a million square meters, so that every number can be written out.
          const k = r.pick([1, 10, 10, 100]), [far, side] = k === 100 ? [8, 5] : [12, 6], A: V = [r.int(3, far) * k, r.int(-3, side) * k, 0], B: V = [r.int(-3, side) * k, r.int(3, far) * k, 0], full = cross(A, B)[2], value = full / 2, who = r.pick(PEOPLE);
          if (full <= 0 || dot(A, B) === 0) return null;
          const [a, b, c] = [size(A), size(B), Math.hypot(A[0] - B[0], A[1] - B[1])], thing = k === 1 ? r.pick(["flower bed", "lawn", "patio"]) : k === 10 ? "field" : "piece of forest";
          return {
            question: `${who} measures a ${thing} with three corners. From one corner, one side leads to a point ${num(A[0])} m east and ${num(A[1])} m north, and the next side to a point ${num(B[0])} m east and ${num(B[1])} m north.${A[1] < 0 || B[0] < 0 ? " (Below zero means west or south.)" : ""} How large is its area?`,
            ...asked(r, "m²", "The cross product of the two sides is the area of the slanted four-sided figure. The triangle is half of it.",
              { value, why: `The cross product of the sides is ${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)}. The triangle is half of that, ${num(value)} m².` },
              [
                { value: full, why: "That is the four-sided figure with these two sides. The triangle fills only half of it.", mistake: "stopped-early", work: [`${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)} m²`] },
                { value: (a * b) / 2, why: "You multiplied the full lengths. That is right only when the two sides stand at a right angle.", mistake: "whole-arrow", work: [`${num(a, 4)} × ${num(b, 4)} / 2 = ${num((a * b) / 2)} m²`] },
                { value: Math.abs(dot(A, B)) / 2, why: "That comes from the dot product, which tells how much the sides agree. Area comes from the cross product.", mistake: "wrong-pairs", work: [`${num(A[0] * B[0])} ${plus(A[1] * B[1])} = ${num(dot(A, B))}`, `half of it is ${num(Math.abs(dot(A, B)) / 2)}`] },
                { value: (A[0] * B[1] + A[1] * B[0]) / 2, why: "The second piece has to be taken away, not added.", mistake: "lost-sign", work: [`${num(A[0] * B[1])} + ${p(A[1] * B[0])} = ${num(A[0] * B[1] + A[1] * B[0])}`] },
              ].filter((w) => w.value > 0)),
            solution: [
              `The two sides are arrows, A = (${num(A[0])}, ${num(A[1])}) and B = (${num(B[0])}, ${num(B[1])}).`,
              `Their cross product is Ax By − Ay Bx = ${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)}. That is the area of the slanted four-sided figure, in square meters.`,
              `The triangle is half of it: ${num(value)} m².`,
            ],
            sense: `The sides are ${num(a)} m and ${num(b)} m long. At a right angle the area would be ${num((a * b) / 2)} m². At any other angle it is less.`,
            proof: () => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); },
          };
        }
        const A: V = [r.not(-5, 5, [0]), r.not(-5, 5, [0]), r.pick([1, 2, 4, 5])], [d, e] = [r.not(-5, 5, [0]), r.not(-5, 5, [0])], rest = A[0] * d + A[1] * e, value = -rest / A[2];
        if (rest === 0) return null;
        const story = r.pick([["Two steel rods are to be welded together at a right angle. Their directions are", "The rods"], ["Two edges of a machine part must stand at a right angle. They run along", "The edges"], ["A straight tunnel is to meet another one at a right angle. Their directions are", "The tunnels"]] as const);
        return {
          question: `${story[0]} A = ${arrow(A)} and B = (${num(d)}, ${num(e)}, t). Which number must t be?`,
          ...asked(r, "", "At a right angle the dot product is zero.", { value, why: `A · B = ${num(A[0] * d)} ${plus(A[1] * e)} + ${A[2] === 1 ? "" : A[2]}t must be zero, so t = ${num(value)}.` }, [
            { value: -value, why: "The pieces must cancel, so the last one needs the opposite sign of the first two together.", mistake: "lost-sign", work: [`${num(rest)} / ${A[2]} = ${num(-value)}`] },
            { value: -rest, why: `That is what the last piece ${A[2]} × t has to be. Divide it by ${A[2]}.`, mistake: "stopped-early", work: [`${A[2]} × t = ${num(-rest)}`] },
            { value: (-A[0] * d) / A[2], why: "You left out the pieces along y. All three together must be zero.", mistake: "left-part-out", work: [`${num(A[0] * d)} + ${A[2] === 1 ? "" : A[2]}t = 0`] },
            { value: (A[2] * d) / A[0], why: "That makes the parts along x and z go together, as if the two pointed the same way. A right angle is asked.", mistake: "wrong-pairs", work: [`t / ${A[2]} = ${num(d)} / ${p(A[0])}`] },
          ], 0.4),
          solution: ["Two arrows stand at a right angle when their dot product is zero.", `${p(A[0])} × ${p(d)} + ${p(A[1])} × ${p(e)} + ${A[2]} × t = ${num(rest)} + ${A[2]} × t.`, `This must be 0, so ${A[2]} × t = ${num(-rest)} and t = ${num(value)}.`],
          sense: `${story[1]} need not touch. The parts alone tell whether the directions are square to each other.`,
          // By Pythagoras: at a right angle the squares of the sides add up.
          proof: () => solve((t) => size([A[0] + d, A[1] + e, A[2] + t]) ** 2 - size(A) ** 2 - size([d, e, t]) ** 2, -60, 60),
        };
      }
      const A: V = [r.int(1, 5), r.int(-2, 2), r.int(-2, 3)], B: V = [r.int(-2, 2), r.int(1, 5), r.int(-2, 3)], C = cross(A, B);
      if (C.some((n) => n === 0) || dot(A, B) === 0) return null;
      if (r.chance(0.45)) {
        const value = size(C), [thing, tell] = r.pick([["shed roof", "x points east, y north and z up"], ["solar panel", "x points east, y north and z up"], ["ramp for skaters", "z points up"], ["glass roof over a terrace", "x points along the wall, y away from it and z up"]] as const);
        return {
          question: `A ${thing} is a flat slanted figure with four sides, opposite ones parallel. From one corner its edges are A = ${arrow(A)} and B = ${arrow(B)}, in meters, where ${tell}. How large is its area?`,
          ...asked(r, "m²", "The length of A × B is the area. It has three parts.",
            { value, why: `A × B = ${arrow(C)}, and its length is √${num(dot(C, C))} = ${num(value)} m².` },
            [
              { value: Math.abs(C[2]), why: "That is only the part along z: the area of the shadow it throws on the ground at noon, with the Sun straight above. The slanted figure itself is larger.", mistake: "left-part-out", work: [`Ax By − Ay Bx = ${num(C[2])}`] },
              { value: size(A) * size(B), why: "You multiplied the lengths of the edges. That is right only if they stand at a right angle.", mistake: "whole-arrow", work: [`${num(size(A), 4)} × ${num(size(B), 4)} = ${num(size(A) * size(B))} m²`] },
              { value: C.reduce<number>((s, n) => s + Math.abs(n), 0), why: "The three parts of A × B stand at right angles. Their squares add up, not the parts themselves.", mistake: "added-plainly", work: [`${C.map((n) => Math.abs(n)).join(" + ")} = ${C.reduce<number>((s, n) => s + Math.abs(n), 0)}`] },
              { value: dot(C, C), why: "That is the square of the area. The root is still missing.", mistake: "stopped-early", work: [`${C.map((n) => `${Math.abs(n)}²`).join(" + ")} = ${num(dot(C, C))}`] },
            ], 1),
          solution: [`The area is the length of A × B, so first work out its three parts.`, `Along x: ${p(A[1])} × ${p(B[2])} − ${p(A[2])} × ${p(B[1])} = ${num(C[0])}. Along y: ${p(A[2])} × ${p(B[0])} − ${p(A[0])} × ${p(B[2])} = ${num(C[1])}. Along z: ${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(C[2])}.`, `The length of ${arrow(C)}: ${C.map((n) => `${Math.abs(n)}²`).join(" + ")} = ${num(dot(C, C))}, and the root is ${num(value)}.`, `So it has ${num(value)} m².`],
          sense: `Its edges are ${num(size(A))} m and ${num(size(B))} m long, so it cannot have more than ${num(size(A) * size(B))} m².`,
          proof: () => Math.sqrt(dot(A, A) * dot(B, B) - dot(A, B) ** 2),
        };
      }
      const v: V = [r.int(-3, 5), r.int(-3, 5), r.int(-2, 5)], through = dot(v, C), value = Math.abs(through), speed = size(v), wide = size(C);
      if (value < 3 || v.filter((n) => n !== 0).length < 2) return null;
      const [flow, thing] = r.pick([["The wind blows", "sail"], ["The wind blows", "fishing net hung up to dry"], ["A steady stream runs", "net under water"], ["The wind blows", "insect net over a terrace"]] as const), pieces = v.map((n, i) => n * C[i]), all = pieces.reduce((s, n) => s + Math.abs(n), 0);
      return {
        question: `${thing.startsWith("i") ? "An" : "A"} ${thing} is a flat slanted figure with four sides, opposite ones parallel. From one corner its edges are A = ${arrow(A)} and B = ${arrow(B)}, in meters. ${flow} with v = ${arrow(v)} m/s. How many cubic meters ${thing === "sail" ? "come against it" : "go through it"} each second?`,
        ...asked(r, "m³/s", "A × B stands upright on the figure, and it is as long as the area is large. So it is n and the area in one.",
          { value, why: `A × B = ${arrow(C)} holds the upright and the area at once. v · (A × B) = ${chain(pieces)} = ${num(through)}, so ${num(value)} m³ a second.` },
          [
            { value: speed * wide, why: "You used the whole speed. It does not blow straight against the figure, so only the part along the upright counts.", mistake: "whole-arrow", work: [`${num(speed, 4)} m/s × ${num(wide, 4)} m² = ${num(speed * wide)}`] },
            { value: all, why: "A minus sign was dropped. A part that runs against the upright takes something away.", mistake: "lost-sign", work: [`${pieces.map((n) => num(Math.abs(n))).join(" + ")} = ${num(all)}`] },
            { value: wide, why: `That is the area, in square meters. How much passes also depends on the speed.`, mistake: "stopped-early", work: [`√${num(dot(C, C))} = ${num(wide)} m²`] },
            { value: value / wide, why: "That is the speed straight through, for each square meter. It still has to be multiplied by the area.", mistake: "stopped-early", work: [`${num(value)} / ${num(wide, 4)} = ${num(value / wide)} m/s`] },
          ], 1),
        solution: [
          `How much passes each second is v · n times the area. The arrow A × B stands upright on the figure and is as long as the area is large. So it is n times the area already.`,
          `A × B = ${arrow(C)}.`,
          `v · (A × B) = ${each(v, C)} = ${num(through)}.`,
          `${through < 0 ? "The minus sign only says that it goes through against the direction of A × B. " : ""}Each second ${num(value)} cubic meters pass.`,
        ],
        sense: "What passes in one second is a slanted box with the edges A, B and v. This number is its volume.",
        // The same volume, cut from another side: first the arrows are made square to each other, then the three lengths are multiplied.
        proof: () => {
          const less = (a: V, b: V): V => { const share = dot(a, b) / dot(b, b); return [a[0] - share * b[0], a[1] - share * b[1], a[2] - share * b[2]]; };
          const b2 = less(B, A), v2 = less(less(v, A), b2);
          return size(A) * size(b2) * size(v2);
        },
      };
    },
  },
  {
    id: "uphill-arrow", name: "The slopes make an arrow",
    spot: "How a value differs from place to place: a slope, the rise for a step in some direction, the steepest way up, or a place that is level.",
    teach: [
      "Tilt a table, so that it rises 3 cm for each meter along its long side and 4 cm for each meter across. An ant goes one meter along and then one meter across. It has climbed 3 + 4 = 7 cm. The climbs of the pieces of a walk always add up like this, each with its sign.",
      "But how steep is the table? Let the ant go exactly one meter, in any direction it likes. Along, it climbs 3 cm. Across, it climbs 4. If it goes 0.6 m along and 0.8 m across, which is one meter as the ant walks, it climbs 0.6 × 3 + 0.8 × 4 = 5. Try other directions, and you will find nothing above 5.",
      "Now draw the arrow with the parts 3 and 4. It is 5 long, and it points just the way of that best walk. That is the gradient: made of the slopes, pointing up the steepest way, as long as the way is steep. A marble rolls the opposite way. And square to the arrow, 4 along for every 3 back across, the ant stays level: 4 × 3 − 3 × 4 = 0.",
      "A hill is not flat like a table, but a small enough patch of it is. On the very top that patch is level. There the arrow has the length zero, however high the top is.",
    ],
    see: {
      demo: { plot: "slopeway" },
      guess: "Set 6 m of rise for 100 m to the east and −8 m for 100 m to the north, so the ground falls toward the north. In which direction does it climb most steeply, and by how much? And which way could you push a pram without climbing at all?",
      saw: "The steepest climb is 10 m in 100 m, not 6 + 8, and it lies at 307°, between east and south. South counts, because going against the −8 is a climb. The curve crosses zero at 37° and at 217°, each a right angle away from the steepest way.",
    },
    plan: [
      "Write down the slope along each axis with its sign. A slope is the change divided by the distance.",
      "For a certain step: slope × distance for each direction, then add.",
      "For the steepest slope: the root of the sum of the squares. It points along the arrow of the slopes.",
      "For the slope along some other way: the dot product of ∇T with an arrow of length 1 that way.",
      "Does going uphill come out as plus?",
    ],
    say: {
      ask: "A friend says: \"On top of the mountain the gradient is largest, because it is highest there.\" What do you answer?",
      points: ["The gradient is about how the height changes, not about how high it is", "On the top no direction leads up", "So the gradient there is zero", "It is largest where the side of the mountain is steepest"],
      model: "The gradient does not tell how high you are. It tells which way is up and how steep it is. On the very top every way leads down or is level, so there is no way up to point to, and the arrow has shrunk to nothing. It is longest on the steepest part of the side, wherever that is. A high plain can have no gradient at all, and a low dike a large one.",
    },
    step: "Three slopes make an arrow",
    before: { lesson: "conservative-forces", what: "force as the slope of an energy, first in one direction and then in two" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          // The last two numbers are the gentlest and the steepest slope that is found in nature or in a house.
          const [tell, change, over, unit, wide, plain, gentle, steep] = r.pick([
            [(c: string, d: string) => `Through a wall, the temperature falls by ${c} degrees over ${d} cm.`, [6, 9, 12, 15, 18, 24], [4, 5, 8, 10, 12, 20], "°/cm", "cm", "temperature", 0.3, 6],
            [(c: string, d: string) => `On a clear day the air is ${c} degrees colder ${d} km higher up.`, [6.5, 12, 13, 15, 18, 19.5, 24, 26], [1, 2, 3, 4], "°/km", "km", "temperature", 4, 10],
            [(c: string, d: string) => `In a lake in summer the water gets ${c} degrees colder over a depth of ${d} m.`, [3, 5, 6, 8, 9, 10], [2, 4, 5, 6], "°/m", "m", "temperature", 0.5, 3],
            [(c: string, d: string) => `A road climbs ${c} m, and on the map it is ${d} m long.`, [12, 18, 30, 45, 60], [150, 200, 300, 400, 600], "m per m", "m", "height", 0.02, 0.2],
            [(c: string, d: string) => `In a mine the rock is ${c} degrees warmer ${d} m farther down.`, [6, 9, 12, 15, 30], [200, 300, 400, 500, 600], "°/m", "m", "temperature", 0.01, 0.05],
          ] as const);
          const c: number = r.pick(change), d: number = r.pick(over), value = c / d;
          if (Math.abs(value - 1) < 0.1 || value < gentle || value > steep) return null;
          return {
            question: `${tell(num(c), num(d))} How large is the gradient of the ${plain} there, without its sign?`,
            right: { value, why: `The change divided by the distance: ${num(c)} / ${num(d)} = ${num(value)} ${unit}.` },
            wrong: [
              { value: d / c, why: "You divided the wrong way around. A larger change over the same distance must be steeper.", mistake: "turned-over", work: [`${num(d)} / ${num(c)} = ${num(d / c)}`] },
              { value: c * d, why: "You multiplied. But the same change over a longer way is gentler, not steeper.", mistake: "turned-over", work: [`${num(c)} × ${num(d)} = ${num(c * d)}`] },
              { value: c, why: `That is the change over all ${num(d)} ${wide}. A gradient tells the change for each single ${wide}.`, mistake: "stopped-early", work: [`${num(c)} in all`] },
            ],
            typed: { unit, hint: "How much does it change for each single unit of distance?" },
            solution: ["A gradient tells how much the value changes for each unit of distance.", `${num(c)} spread over ${num(d)} ${wide} is ${num(c)} / ${num(d)} = ${num(value)} for each ${wide}.`],
            sense: `Go ${num(d)} ${wide}, each with ${num(value)}, and you are back at the whole change of ${num(c)}.`,
            proof: () => solve((s) => { let sum = 0; for (let i = 0; i < 100; i++) sum += (s * d) / 100; return sum - c; }, 0, 1000),
          };
        }
        const [place, unit, a0, b0] = r.pick([["On the floor of a hall the temperature changes by", "°", 0.5, 0.2], ["On a hillside the height of the ground changes by", "m", 0.1, 0.2], ["In a warehouse with a cold corner the temperature changes by", "°", 0.3, 0.4], ["In a wide valley the height of the ground changes by", "m", 0.02, 0.01]] as const);
        const a = r.not(-3, 3, [0]) * a0, b = r.not(-3, 3, [0]) * b0, x = r.int(2, 12), y = r.int(2, 12), one = a * x, two = b * y, value = one + two;
        if (Math.abs(value) < 0.05 || (unit === "°" && Math.abs(one) + Math.abs(two) > 12)) return null;
        return {
          question: `${place} ${num(a)}${unit === "°" ? "°" : " m"} for each meter east and by ${num(b)}${unit === "°" ? "°" : " m"} for each meter north. You go ${x} m east and ${y} m north. By how much ${unit === "°" ? "does the temperature differ" : "does your height differ"} at the end? (Below zero means ${unit === "°" ? "colder" : "lower"}.)`,
          ...asked(r, unit, "Slope times distance for each direction, each with its sign. Then add.", { value, why: `${p(a)} × ${x} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} × ${y} = ${num(one)} ${plus(two)} = ${num(value)}${unit === "°" ? "°" : " m"}.` }, [
            { value: Math.abs(one) + Math.abs(two), why: "A minus sign was dropped. Where the slope is below zero, it goes down.", mistake: "lost-sign", work: [`${num(Math.abs(one))} + ${num(Math.abs(two))} = ${num(Math.abs(one) + Math.abs(two))}`] },
            { value: one, why: "That is the part to the east only. On the way north it goes on changing.", mistake: "left-part-out", work: [`${p(a)} × ${x} = ${num(one)}`] },
            { value: two, why: "That is the part to the north only. Going east changed it, too.", mistake: "left-part-out", work: [`${p(b)} × ${y} = ${num(two)}`] },
            { value: a + b, why: "Those are the slopes, for a single meter each way. You went farther than that.", mistake: "stopped-early", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`] },
          ]),
          solution: [`East: ${p(a)} × ${x} = ${num(one)}.`, `North: ${p(b)} × ${y} = ${num(two)}.`, `Together ${num(one)} ${plus(two)} = ${num(value)}.`],
          sense: "Go north first and then east, and you arrive at the same spot with the same result.",
          // Meter by meter, and north first this time.
          proof: () => { let t = 0; for (let q = 0; q < y; q++) t += b; for (let q = 0; q < x; q++) t += a; return t; },
        };
      }
      const [i, j, k] = r.pick(TRIPLES), si = r.sign(), sj = r.sign();
      if (level === 2) {
        if (r.chance(0.5)) {
          const f = r.pick([0.1, 0.2, 0.5, 1]), a = i * f * si, b = j * f * sj, value = k * f, place = r.int(0, 2);
          if (place === 0 && value < 5) return null;
          const [tell, unit] = ([[`On a hillside the ground ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))} m for each 100 m to the east, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))} m for each 100 m to the north.`, "m per 100 m"], [`In a metal plate the temperature ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))}° for each centimeter to the right, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))}° for each centimeter up the plate.`, "°/cm"], [`In the sea the salt ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))} grams in a cubic meter for each kilometer east, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))} for each kilometer north.`, "g/m³ per km"]] as const)[place];
          return {
            question: `${tell} How large is the slope in the steepest direction?`,
            right: { value, why: `The two slopes are the parts of an arrow at right angles: √(${num(Math.abs(a))}² + ${num(Math.abs(b))}²) = ${num(value)} ${unit}.` },
            wrong: [
              { value: Math.abs(a) + Math.abs(b), why: "You added the slopes. That is the change for one unit each way, and the straight way to the same spot is longer than one unit.", mistake: "added-plainly", work: [`${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`] },
              { value: Math.max(Math.abs(a), Math.abs(b)), why: "That is the steeper one of the two axes. Between the axes there is a direction that is steeper still.", mistake: "left-part-out" },
              { value: Math.abs(Math.abs(a) - Math.abs(b)), why: "You took one from the other. But they stand at a right angle, so neither can cancel the other.", mistake: "added-plainly", work: [`${num(Math.max(Math.abs(a), Math.abs(b)))} − ${num(Math.min(Math.abs(a), Math.abs(b)))} = ${num(Math.abs(Math.abs(a) - Math.abs(b)))}`] },
              { value: value * value, why: "That is the square of the slope. The root is still missing.", mistake: "stopped-early", work: [`${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value)}`] },
            ],
            typed: { unit, hint: "The two slopes are the parts of an arrow. How long is it?" },
            solution: ["The two slopes are the parts of the gradient, and they stand at a right angle.", `Signs only decide which way it points. For the length: ${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value)}.`, `The root is ${num(value)}. That is the slope in the steepest direction.`],
            sense: `It is more than either slope alone, and less than both together.`,
            // Try out every direction.
            proof: () => { let best = 0; for (let d = 0; d < 7200; d++) best = Math.max(best, a * cosine(d / 20) + b * sine(d / 20)); return best; },
          };
        }
        const g: V = [r.not(-6, 6, [0]) / 10, r.not(-6, 6, [0]) / 10, r.pick([-2, -1.5, -1, 1, 1.5, 2])], s: V = [r.int(2, 10), r.int(2, 10), r.pick([0.5, 1, 1.5, 2])], T = r.pick([14, 16, 18, 20, 22]), parts = g.map((n, q) => n * s[q]), rise = parts.reduce((x, y) => x + y, 0), value = T + rise;
        if (Math.abs(rise) < 1 || g.every((n) => n > 0) || value < 3) return null;
        const [who, room] = r.pick([["A fly", "greenhouse"], ["A moth", "stable"], ["A bee", "hall full of flowers"], ["A small drone", "warehouse"]] as const), go = (n: number) => `${n < 0 ? "falls" : "rises"} ${num(Math.abs(n))}°`;
        return {
          question: `In a ${room} the temperature ${go(g[0])} for each meter east, ${go(g[1])} for each meter north and ${go(g[2])} for each meter up. ${who} starts where it is ${T}° and goes ${s[0]} m east, ${s[1]} m north and ${num(s[2])} m up. How warm is it there?`,
          right: { value, why: `The changes are ${num(parts[0])}, ${num(parts[1])} and ${num(parts[2])}, together ${num(rise)}. So it is ${T} ${plus(rise)} = ${num(value)}°.` },
          wrong: [
            { value: Math.abs(rise), why: `That is the size of the change on the way. It was ${T}° at the start.`, mistake: "stopped-early", work: [`${chain(parts)} = ${num(rise)}`] },
            { value: T + parts.reduce((x, y) => x + Math.abs(y), 0), why: "A minus sign was dropped. Where it falls, the change has to be taken away.", mistake: "lost-sign", work: [`${T} + ${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(T + parts.reduce((x, y) => x + Math.abs(y), 0))}`] },
            { value: T + parts[0] + parts[1], why: `The ${num(s[2])} m up are missing. They look short, but the slope there is the steepest.`, mistake: "left-part-out", work: [`${T} ${plus(parts[0])} ${plus(parts[1])} = ${num(T + parts[0] + parts[1])}`] },
            { value: T + g[0] + g[1] + g[2], why: "You added the slopes for a single meter each. Multiply each by the meters that were gone.", mistake: "stopped-early", work: [`${T} ${plus(g[0])} ${plus(g[1])} ${plus(g[2])}`] },
          ],
          typed: { unit: "°", hint: "Slope times distance for each of the three directions. Then add all of it to the temperature at the start." },
          solution: [`East: ${p(g[0])} × ${s[0]} = ${num(parts[0])}. North: ${p(g[1])} × ${s[1]} = ${num(parts[1])}. Up: ${p(g[2])} × ${num(s[2])} = ${num(parts[2])}.`, `In all the temperature changes by ${chain(parts)} = ${deg(rise)}.`, `It was ${T}° at the start, so now it is ${T} ${plus(rise)} = ${num(value)}°.`],
          sense: "The way does not matter. Up first and then sideways leads to the same temperature.",
          // Straight there in many small steps, reading the thermometer all the time.
          proof: () => { let t: number = T; for (let q = 0; q < 1000; q++) t += dot(g, s) / 1000; return t; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([1, 2, 0.5]), a = i * f * si, b = j * f * sj, [x, y, c] = r.pick(TRIPLES.filter((t) => t[2] < 14)), value = (a * x + b * y) / c;
        if (Math.abs(value) < 0.3 || Math.abs(value) > 0.97 * k * f) return null;
        return {
          question: `The ground on a hillside rises by ${num(a)} m for each 100 m to the east and by ${num(b)} m for each 100 m to the north. (Below zero means that it falls.) A path runs in a straight line, ${x} parts east for every ${y} parts north. How much does the path climb in 100 m?`,
          ...asked(r, "m", "Make an arrow of length 1 along the path. Then take the dot product with the gradient.", { value, why: `Along the path n = (${x}, ${y}) / ${c}. So the climb is (${p(a)} × ${x} + ${p(b)} × ${y}) / ${c} = ${num(value)} m.` }, [
            { value: k * f, why: "That is the steepest climb, the whole length of the gradient. The path goes another way, so it gets only a part.", mistake: "whole-arrow", work: [`√(${num(Math.abs(a))}² + ${num(Math.abs(b))}²) = ${num(k * f)}`] },
            { value: a * x + b * y, why: `The arrow (${x}, ${y}) is ${c} long. For the climb in 100 m it has to be shortened to length 1.`, mistake: "stopped-early", work: [`${p(a)} × ${x} + ${p(b)} × ${y} = ${num(a * x + b * y)}`] },
            { value: a + b, why: "That would be 100 m east and then 100 m north. The path goes only 100 m in all.", mistake: "added-plainly", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`] },
            { value: (Math.abs(a) * x + Math.abs(b) * y) / c, why: "A minus sign was dropped. In one of the two directions the ground falls.", mistake: "lost-sign", work: [`(${num(Math.abs(a))} × ${x} + ${num(Math.abs(b))} × ${y}) / ${c} = ${num((Math.abs(a) * x + Math.abs(b) * y) / c)}`] },
          ]),
          solution: [`Going ${x} east and ${y} north is √(${x}² + ${y}²) = ${c} in all. So of 100 m along the path the share ${x}/${c} goes east and the share ${y}/${c} north.`, `A whole 100 m to the east would bring ${num(a)} m, and to the north ${num(b)} m. The shares of that are ${p(a)} × ${x} / ${c} and ${p(b)} × ${y} / ${c}.`, `Together (${num(a * x)} ${plus(b * y)}) / ${c} = ${num(a * x + b * y)} / ${c} = ${num(value)} m.`],
          sense: `No path can climb more than ${num(k * f)} m in 100 m here, the length of the gradient.${value < 0 ? " This one leads down." : ""}`,
          proof: () => k * f * Math.cos(Math.atan2(b, a) - Math.atan2(y, x)),
        };
      }
      if (kind === 1) {
        const q = r.pick([1, 2, 3]), m = r.not(-3, 3, [0]), n = r.pick([1, 2, 3]), x = r.int(1, 4), y = r.int(1, 4), T0 = r.pick([10, 20, 30]), T = (u: number, w: number) => T0 + q * u * u + m * u * w - n * w * w;
        const gx = 2 * q * x + m * y, gy = m * x - 2 * n * y, value = Math.hypot(gx, gy);
        if (gx === 0 || gy === 0 || T(x, y) <= 0) return null;
        return {
          question: `In a plate the temperature is T = ${T0} + ${terms([q, "x²"], [m, "x y"], [-n, "y²"])} degrees, with x and y in centimeters. How steep is it at the point x = ${x}, y = ${y}, in the steepest direction?`,
          right: { value, why: `There ∂T/∂x = ${num(gx)} and ∂T/∂y = ${num(gy)}. The arrow with these parts is √(${Math.abs(gx)}² + ${Math.abs(gy)}²) = ${num(value)} long.` },
          wrong: [
            { value: T(x, y), why: "You put the place into T itself. That is how warm it is there, not how fast it changes.", mistake: "value-for-slope", work: [`T = ${num(T(x, y))}°`] },
            { value: Math.abs(gx) + Math.abs(gy), why: "The two slopes stand at a right angle. Square, add, and take the root.", mistake: "added-plainly", work: [`${Math.abs(gx)} + ${Math.abs(gy)} = ${Math.abs(gx) + Math.abs(gy)}`] },
            { value: Math.abs(gx), why: "That is the slope along x only. Along y the temperature changes as well.", mistake: "left-part-out", work: [`∂T/∂x = ${terms([2 * q, "x"], [m, "y"])} = ${num(gx)}`] },
            { value: value * value, why: "That is the square of the slope. The root is still missing.", mistake: "stopped-early", work: [`${Math.abs(gx)}² + ${Math.abs(gy)}² = ${num(value * value)}`] },
          ],
          typed: { unit: "°/cm", hint: "First ∂T/∂x, with y held still like a plain number. Then ∂T/∂y, with x held still." },
          solution: [`Hold y still. Then ∂T/∂x = ${terms([2 * q, "x"], [m, "y"])}, and at this point it is ${chain([2 * q * x, m * y])} = ${num(gx)}.`, `Hold x still. Then ∂T/∂y = ${terms([m, "x"], [-2 * n, "y"])}, and at this point it is ${chain([m * x, -2 * n * y])} = ${num(gy)}.`, `These are the two parts of the gradient. Its length is √(${Math.abs(gx)}² + ${Math.abs(gy)}²) = ${num(value)} °/cm.`],
          sense: `The ${T0} in front does not matter. A plate that is warmer everywhere by the same amount is not steeper.`,
          proof: () => { let best = 0; for (let d = 0; d < 3600; d++) { const [c, s] = [0.001 * cosine(d / 10), 0.001 * sine(d / 10)]; best = Math.max(best, (T(x + c, y + s) - T(x - c, y - s)) / 0.002); } return best; },
        };
      }
      const top = r.pick([2, 3, 4, 5, 6, 8, 10]), q = r.pick([1, 2, 3, 4, 5]), low = r.pick([0, 10, 20, 50]), b = 2 * q * top, [what, unit, letter] = r.pick([["The height of a ridge along its length, in meters, is", "hundreds of meters", "h"], ["The temperature along a rod, in degrees, is", "centimeters", "T"], ["The voltage along a line, in volts, is", "millimeters", "φ"]] as const), peak = low + q * top * top;
      return {
        question: `${what} ${letter} = ${low ? `${low} + ` : ""}${terms([b, "x"], [-q, "x²"])}, with x in ${unit}. At which x is the slope zero?`,
        right: { value: top, why: `The slope is ${terms([b, ""], [-2 * q, "x"])}. It is zero where ${terms([2 * q, "x"])} = ${num(b)}, so at x = ${top}.` },
        wrong: [
          { value: peak, why: `That is the value of ${letter} at the top. The question is where the top lies.`, mistake: "value-for-slope", work: [`${letter} = ${num(peak)} at x = ${top}`] },
          { value: b / q, why: `That is where ${terms([b, "x"], [-q, "x²"])} itself is zero again${low ? "" : ", down at the foot"}. A slope of zero is something else than a value of zero.`, mistake: "value-for-slope", work: [`${terms([b, "x"])} = ${terms([q, "x²"])}`, `x = ${num(b / q)}`] },
          { value: b, why: `That is the slope at x = 0. Farther on it gets smaller.`, mistake: "left-part-out", work: [`slope = ${num(b)}`] },
        ],
        typed: { unit: "", hint: `Write down the slope. The slope of x² is 2x.` },
        solution: [`The slope of ${terms([b, "x"])} is ${num(b)}, and the slope of ${terms([q, "x²"])} is ${terms([2 * q, "x"])}. The plain number in front has none.`, `So along x the slope is ${terms([b, ""], [-2 * q, "x"])}.`, `It is zero when ${terms([2 * q, "x"])} = ${num(b)}, at x = ${num(b)} / ${num(2 * q)} = ${top}.`],
        sense: `Before that place the slope is above zero and it goes up, after it the slope is below zero and it goes down. So this is the top, where ${letter} is ${num(peak)}.`,
        // Walk along and remember the highest place.
        proof: () => { let [at, best] = [0, -Infinity]; for (let n = 0; n <= 4000; n++) { const x = (n * 3 * top) / 4000, h = low + b * x - q * x * x; if (h > best) [at, best] = [x, h]; } return at; },
      };
    },
  },
  {
    id: "heat-downhill", name: "Heat runs down the slope",
    spot: "Heat goes through a wall, a window or a layer, and you know κ, an area, a thickness or temperatures. Or the direction of the flow is asked.",
    teach: [
      "In a cool room, touch a wooden table and then its metal leg. Both have the same temperature, and yet the metal feels much colder. Your hand is warmer than both, so heat leaves it, and the metal lets it run away far more easily. That is what κ tells: how willingly a material lets heat pass.",
      "What drives the heat is not how hot something is, but how steeply the temperature falls. Twenty degrees over 2 cm is 10 degrees for each centimeter. The same twenty degrees over 20 cm is only 1 for each centimeter, and so a tenth of the heat. A thick coat makes no warmth. It makes the slope gentle.",
      "Now count. Slope in degrees per meter, times κ, is the heat through each square meter. With κ = 0.04 and 20 degrees over 0.1 m the slope is 200, and 0.04 × 200 = 8 W. A wall of 10 square meters lets 80 W through.",
      "What if two layers lie one behind the other? The same heat has to cross both, or it would pile up between them. So κ times slope is the same in both, and the layer with the small κ must have the steep slope. If the two are about equally thick, nearly the whole drop in temperature happens in the poor conductor.",
    ],
    see: {
      demo: { plot: "wallheat" },
      guess: "Set the temperature outside to −10 °C and the foam to 5 cm, and read off the heat through each square meter. Now make the foam twice as thick, 10 cm. Will exactly half of the heat be left?",
      saw: "It falls from 17.0 to 9.4 W, a little more than half. The foam lets through half as much as before, but the bricks hold back some heat as well, and they have not become thicker. Compare the two slopes: 2.69 degrees for each centimeter of foam, and only 0.16 for each centimeter of brick.",
    },
    plan: [
      "Which side is hot? The heat goes away from there, against ∇T.",
      "Turn the thickness into meters, because κ counts for each meter.",
      "Slope: the difference in temperature divided by the thickness.",
      "κ × slope is the heat through one square meter. Times the area it is all of it.",
      "Two layers: the same heat crosses both. Write down the drop in each one, and add the drops.",
    ],
    say: {
      ask: "Why does a woolen blanket keep you warm, though it makes no heat? And would it keep ice cold as well?",
      points: ["Heat goes from hot to cold, down the slope of the temperature", "The blanket makes that slope gentler, and wool has a small κ", "So less heat leaves your body each second", "Around ice it slows the heat that wants to come in"],
      model: "My body makes the heat, and the heat runs toward the cold room. The blanket spreads the drop in temperature over a thicker layer of a material that hardly lets heat pass, so much less of it leaves each second. It works the same in the other direction. Around ice it slows the heat coming in from the warm room, so the ice lasts longer.",
    },
    step: "How heat flows through a wall",
    make: (r, level): Made | null => {
      const WALLS = [["brick wall", 0.6, [10, 12, 15, 20], [0.1, 0.2, 0.3], [5, 8, 10, 15, 20]], ["foam wall of a cold store", 0.035, [20, 30, 40, 60], [0.08, 0.1, 0.15, 0.2], [20, 25, 30, 40]], ["wooden wall of a hut", 0.15, [10, 20, 30], [0.05, 0.08, 0.1], [10, 15, 20, 25]], ["sheet of ice on a pond", 2.2, [50, 100, 200], [0.05, 0.1, 0.2, 0.4], [2, 4, 5, 10]], ["glass wall of a fish tank", 0.8, [0.5, 1, 1.5], [0.01, 0.012, 0.015], [0.5, 1, 2]], ["steel plate of a boiler", 50, [0.4, 0.5, 1], [0.01, 0.02], [2, 3, 4, 5]], ["copper plate under a pan", 400, [0.03, 0.04, 0.05], [0.002, 0.003, 0.004], [0.2, 0.3, 0.5]]] as const;
      const [thing, k, areas, thick, drops] = r.pick(WALLS), A: number = r.pick(areas), d: number = r.pick(thick), dT: number = r.pick(drops), J = (k * A * dT) / d;
      /** Lets the heat run for a second and counts it slice by slice through the layer. */
      const through = (drop: number) => { let sum = 0; for (let q = 0; q < 200; q++) sum += (k * A * (drop / 200)) / (d / 200); return sum / 200; };
      if (level === 1) {
        if (r.chance(0.3)) {
          const [bar, K] = r.pick([["copper bar", 400], ["steel rod", 50], ["bar of aluminum", 240], ["glass rod", 0.8]] as const), s = r.pick([5, 10, 20, 50, 80]) * r.sign(), value = -K * s;
          return {
            question: `In a ${bar} with κ = ${K} the temperature ${s > 0 ? "rises" : "falls"} toward the right, by ${Math.abs(s)} degrees for each meter. Plus means to the right. What is the flow of heat, in watts for each square meter?`,
            right: { text: num(value), value, why: `h = −κ × slope = −${K} × ${p(s)} = ${num(value)}. The heat runs to the ${s > 0 ? "left" : "right"}, where it is colder.` },
            wrong: [
              { text: num(-value), value: -value, why: `The size is right. But this runs to the ${s > 0 ? "right" : "left"}, toward the hot end.`, mistake: "heat-uphill", work: [`${K} × ${p(s)} = ${num(-value)}`] },
              { text: num(-s), value: -s, why: "That is the slope, turned around. The material counts as well: multiply by κ.", mistake: "stopped-early" },
              { text: num(-s / K), value: -s / K, why: "You divided by κ. A material that lets heat pass more easily must have more flow, not less.", mistake: "turned-over", work: [`${num(Math.abs(s))} / ${K} = ${num(Math.abs(s) / K)}`] },
            ],
            solution: [`The slope is ${deg(s)} per meter, so the gradient points to the ${s > 0 ? "right" : "left"}, to the hot end.`, `Heat goes the other way: h = −κ × slope = −${K} × ${p(s)} = ${num(value)} W for each square meter.`],
            sense: "Look at the ends only: the flow must lead from the hot one to the cold one.",
            proof: () => { const [left, right] = [100, 100 + s * 0.5]; return ((left - right) / 0.5) * K; },
          };
        }
        return {
          question: `A ${thing} has ${many(A, "square meter")} and is ${num(d)} m thick. One side is ${num(dT)} ${dT === 1 ? "degree" : "degrees"} warmer than the other. With κ = ${k} W per meter and degree, how much heat goes through each second?`,
          right: { value: J, why: `J = κ A (T₂ − T₁) / d = ${k} × ${num(A)} × ${num(dT)} / ${num(d)} = ${num(J)} W.` },
          wrong: [
            { value: k * A * dT * d, why: "You multiplied by the thickness. But a thicker layer must let less heat through.", mistake: "turned-over", work: [`${k} × ${num(A)} × ${num(dT)} × ${num(d)} = ${num(k * A * dT * d)} W`] },
            { value: J / A, why: `That goes through one square meter. There are ${num(A)}.`, mistake: "stopped-early", work: [`${k} × ${num(dT)} / ${num(d)} = ${num(J / A)} W`] },
            { value: (A * dT) / d, why: "The material is missing. Copper and wool of the same size do not let the same heat through.", mistake: "left-part-out", work: [`${num(A)} × ${num(dT)} / ${num(d)} = ${num((A * dT) / d)}`] },
            { value: k * A * dT, why: "The thickness is missing. The same difference over a longer way drives less heat.", mistake: "left-part-out", work: [`${k} × ${num(A)} × ${num(dT)} = ${num(k * A * dT)}`] },
          ],
          typed: { unit: "W", hint: "First the slope of the temperature, in degrees per meter. Then times κ, then times the area." },
          solution: [`The slope is ${num(dT)} / ${num(d)} = ${deg(dT / d)} per meter.`, `Through each square meter go κ × slope = ${k} × ${num(dT / d)} = ${num(J / A)} W.`, `Times ${many(A, "square meter")}: ${num(J)} W.`],
          sense: J > 3500 ? `An electric kettle takes about 2,000 W, so that is as much as ${num(J / 2000, 2)} kettles. Metals and large thin layers let heat pass very easily.` : J > 1500 ? "That is about what an electric kettle takes." : J < 105 ? "A person at rest gives off about 100 W, so it is no more than somebody sitting there." : `A person at rest gives off about 100 W, so that is like ${num(J / 100, 2)} people.`,
          proof: () => through(dT),
        };
      }
      if (level === 2) {
        if (k < 1 && r.chance(0.55)) {
          const allowed = round(J, 2), need = (k * A * dT) / allowed, cm = need * 100;
          return {
            question: `A ${thing} is to have ${many(A, "square meter")}, with κ = ${k} W per meter and degree. One side is ${num(dT)} ${dT === 1 ? "degree" : "degrees"} warmer than the other. At most ${num(allowed)} W may get through. How thick must it be, in centimeters?`,
            right: { value: cm, why: `d = κ A (T₂ − T₁) / J = ${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m, which is ${num(cm)} cm.` },
            wrong: [
              { value: need, why: "Your thickness is right, in meters. The question wants centimeters.", mistake: "stopped-early", work: [`${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m`] },
              { value: (100 * allowed) / (k * A * dT), why: "The fraction is upside down. If less heat may get through, it has to be thicker, not thinner.", mistake: "turned-over", work: [`${num(allowed)} / (${k} × ${num(A)} × ${num(dT)}) = ${num(allowed / (k * A * dT))}`] },
              { value: cm / A, why: "The area was left out. A large wall lets more heat through, so it has to be thicker.", mistake: "left-part-out", work: [`${k} × ${num(dT)} / ${num(allowed)} = ${num(need / A)} m`] },
            ],
            typed: { unit: "cm", hint: "Start from J = κ A (T₂ − T₁) / d and solve it for d. It comes out in meters." },
            solution: [`J = κ A (T₂ − T₁) / d. Multiply by d and divide by J: d = κ A (T₂ − T₁) / J.`, `d = ${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m.`, `That is ${num(cm)} cm.`],
            sense: "Half as thick, and twice the heat would get through.",
            proof: () => 100 * solve((w) => allowed - (k * A * dT) / w, 1e-4, 10),
          };
        }
        const K = r.pick([0.03, 0.04, 0.05, 0.15, 0.2, 0.3, 0.6, 0.8, 1.5, 2]), plate = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]), cm = r.pick([1, 2, 3, 4, 5]), warm = r.pick([5, 10, 15, 20, 25, 30]), heat = (K * plate * warm) / (cm / 100);
        if (heat < 2 || round(heat, 3) !== round(heat, 9)) return null;
        return {
          question: `To find out how well a new material lets heat pass, somebody makes a test plate of ${plate} square meters, ${cm} cm thick. With ${warm} degrees between its two sides, ${num(heat)} joules go through each second. What is κ?`,
          right: { value: K, why: `κ = J d / (A (T₂ − T₁)) = ${num(heat)} × ${cm / 100} / (${plate} × ${warm}) = ${K} W per meter and degree.` },
          wrong: [
            { value: K * 100, why: "You left the thickness in centimeters. κ counts for each meter.", mistake: "centimeters-left", work: [`${num(heat)} × ${cm} / (${plate} × ${warm}) = ${num(K * 100)}`] },
            { value: K * plate, why: "The area is missing. A large plate lets more through, even if the material is the same.", mistake: "left-part-out", work: [`${num(heat)} × ${cm / 100} / ${warm} = ${num(K * plate)}`] },
            { value: heat / ((plate * warm * cm) / 100), why: "The thickness belongs above the line. If so much heat gets through a thick plate, the material must be a good conductor.", mistake: "turned-over", work: [`${num(heat)} / (${plate} × ${warm} × ${cm / 100}) = ${num(heat / ((plate * warm * cm) / 100))}`] },
            { value: heat / plate, why: "That is the heat for a whole square meter. Now divide it by the slope of the temperature.", mistake: "stopped-early", work: [`${num(heat)} / ${plate} = ${num(heat / plate)}`] },
          ],
          typed: { unit: "W/(m·°C)", hint: "Heat for one square meter, divided by the slope in degrees per meter." },
          solution: [`One square meter would let ${num(heat)} / ${plate} = ${num(heat / plate)} W through.`, `${cm} cm is ${cm / 100} m, so the slope is ${warm} / ${cm / 100} = ${deg(warm / (cm / 100))} per meter.`, `κ is the first divided by the second: ${num(heat / plate)} / ${num(warm / (cm / 100))} = ${K}.`],
          sense: K <= 0.05 ? "So small a number belongs to foam or wool, full of tiny pockets of air." : "That lies between foam, about 0.04, and metals, above 10.",
          proof: () => solve((q) => ((q * warm) / (cm / 100)) * plate - heat, 0, 1000),
        };
      }
      if (r.chance(0.25)) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] < 14)), [plate, K] = r.pick([["copper", 400], ["aluminum", 240], ["steel", 50]] as const), sx = r.sign(), sy = r.sign(), h = [-K * a * sx, -K * b * sy], text = arrow(h);
        const go = (n: number) => `${n > 0 ? "rises" : "falls"} by ${Math.abs(n)} degrees`;
        return {
          question: `In ${plate === "aluminum" ? "an" : "a"} ${plate} plate with κ = ${K} the temperature ${go(a * sx)} for each meter to the right and ${go(b * sy)} for each meter up. What is the flow of heat h, given by its parts to the right and up, in watts for each square meter?`,
          right: { text, value: text, why: `h = −κ ∇T, and ∇T = ${arrow([a * sx, b * sy])}. Both parts are multiplied by ${K} and turned around.` },
          wrong: [
            { text: arrow([-h[0], -h[1]]), value: arrow([-h[0], -h[1]]), why: "This arrow points toward where it is hotter. Heat goes the other way.", mistake: "heat-uphill", work: [`${K} × ${arrow([a * sx, b * sy])}`] },
            { text: num(K * c), value: K * c, why: "That is how strong the flow is, the length of the arrow. The flow of heat also has a direction.", mistake: "number-or-arrow", work: [`√(${a}² + ${b}²) = ${c}`, `${K} × ${c} = ${num(K * c)}`] },
            { text: arrow([h[0], -h[1]]), value: arrow([h[0], -h[1]]), why: "One part was turned around and the other was not. The minus sign belongs to the whole arrow.", mistake: "lost-sign" },
          ],
          solution: [`The two slopes are the parts of the gradient: ∇T = ${arrow([a * sx, b * sy])} degrees per meter.`, `h = −κ ∇T, so each part is multiplied by −${K}.`, `h = ${text}. That is ${num(K * c)} W for each square meter, straight down the slope.`],
          sense: "Check one part alone: where it gets warmer to the right, the heat must go to the left.",
          // Let heat run between two points close together, in each of the two directions.
          proof: () => { const T = (x: number, y: number) => 50 + a * sx * x + b * sy * y; return arrow([K * (T(0, 0) - T(1, 0)), K * (T(0, 0) - T(0, 1))]); },
        };
      }
      const [first, k1, d1, second, k2, d2] = r.pick([["brick", 0.6, 24, "foam", 0.04, 8], ["brick", 0.6, 12, "wool", 0.04, 10], ["wood", 0.15, 3, "foam", 0.03, 6], ["concrete", 1.5, 15, "cork", 0.05, 5], ["stone", 2, 40, "wood", 0.16, 4], ["plaster", 0.5, 2, "wool", 0.04, 8]] as const);
      const inside = r.pick([18, 20, 21, 22, 24]), out = r.pick([-15, -10, -5, 0, 2, 5]), flip = r.chance(0.4), [m1, K1, w1, m2, K2, w2] = flip ? [second, k2, d2, first, k1, d1] : [first, k1, d1, second, k2, d2];
      const [r1, r2] = [w1 / 100 / K1, w2 / 100 / K2], all = inside - out, h = all / (r1 + r2), joint = inside - h * r1;
      const two = (x: number) => num(Math.round(x * 100) / 100), high = r1 > r2 ? m1 : m2;
      const tell = `The wall of a room is made of ${num(w1)} cm of ${m1} (κ = ${K1}) and, outside of it, ${num(w2)} cm of ${m2} (κ = ${K2}). Its inner surface is at ${inside} °C and its outer surface at ${num(out)} °C.`;
      const proof = () => solve((T) => ((inside - T) * K1) / w1 - ((T - out) * K2) / w2, out, inside);
      if (r.chance(0.5)) return {
        question: `${tell} How warm is it where the two layers meet?`,
        right: { text: `${two(joint)} °C`, value: joint, why: `The same ${num(h)} W cross each square meter of both layers. In the ${m1} that takes ${two(h * r1)} of the ${all} degrees.` },
        wrong: [
          { text: `${two(inside - h * r2)} °C`, value: inside - h * r2, why: `You gave the large drop to the good conductor. But the ${high} holds the heat back more, and it needs the larger drop.`, mistake: "turned-over", work: [`drop in the ${m1}: ${two(h * r2)}`] },
          { text: `${num((inside + out) / 2)} °C`, value: (inside + out) / 2, why: "Halfway would be right for two layers that hinder the heat equally. These two do not.", mistake: "left-part-out", work: [`(${inside} ${plus(out)}) / 2 = ${num((inside + out) / 2)}`] },
          { text: `${two(inside - (all * w1) / (w1 + w2))} °C`, value: inside - (all * w1) / (w1 + w2), why: "You shared the drop by the thickness alone, as if the slope were the same in both layers. The slope is steep where κ is small.", mistake: "left-part-out", work: [`${all} × ${num(w1)} / ${num(w1 + w2)} = ${num((all * w1) / (w1 + w2))}`] },
        ],
        solution: [
          `The same heat h crosses each square meter of both layers. In a layer the drop is h × thickness / κ.`,
          `In the ${m1}: h × ${num(w1 / 100)} / ${K1} = ${num(r1, 4)} × h. In the ${m2}: h × ${num(w2 / 100)} / ${K2} = ${num(r2, 4)} × h.`,
          `Both drops together are ${all} degrees, so h = ${all} / ${num(r1 + r2, 4)} = ${num(h, 5)} W for each square meter.`,
          `The drop in the ${m1} is ${num(r1, 4)} × ${num(h, 5)} = ${two(h * r1)} degrees, so between the layers it is ${inside} − ${two(h * r1)} = ${two(joint)} °C.`,
        ],
        sense: `It lies between ${num(out)} and ${inside} °C, and the larger part of the drop is in the ${high}.`,
        proof,
      };
      return {
        question: `${tell} How much heat goes through each square meter, each second?`,
        right: { value: h, why: `The layers take ${num(r1, 4)} and ${deg(r2, 4)} for each watt, together ${num(r1 + r2, 4)}. And ${all} / ${num(r1 + r2, 4)} = ${num(h)} W.` },
        wrong: [
          { value: all / r2, why: `You left out the ${m1}. It holds back some heat as well, so less gets through.`, mistake: "left-part-out", work: [`${K2} × ${all} / ${num(w2 / 100)} = ${num(all / r2)} W`] },
          { value: all / r1, why: `You left out the ${m2}, and it is there to hold the heat back.`, mistake: "left-part-out", work: [`${K1} × ${all} / ${num(w1 / 100)} = ${num(all / r1)} W`] },
          { value: all / r1 + all / r2, why: "You added the heat of both layers, as if there were two ways out side by side. One behind the other, a second layer must make it less.", mistake: "turned-over", work: [`${num(all / r1)} + ${num(all / r2)} = ${num(all / r1 + all / r2)} W`] },
        ],
        typed: { unit: "W", hint: "The same heat h crosses both layers. In each the temperature drops by h × thickness / κ, and the two drops make up the whole difference." },
        solution: [
          "The same heat h crosses each square meter of both layers, or it would pile up between them.",
          `From h = κ × drop / thickness, the drop is h × thickness / κ. In the ${m1} that is ${num(r1, 4)} × h, in the ${m2} ${num(r2, 4)} × h.`,
          `Together they are ${inside} − ${p(out)} = ${all} degrees, so h = ${all} / ${num(r1 + r2, 4)} = ${num(h)} W.`,
        ],
        sense: `The ${high} alone would let ${num(all / Math.max(r1, r2))} W through. With a second layer it is less, as it must be.`,
        proof: () => ((inside - proof()) * K1) / (w1 / 100),
      };
    },
  },
  {
    id: "what-starts-here", name: "How much starts here",
    spot: "The divergence is asked: whether a flow has a source at some place, how strong it is, or what has to be true if nothing starts there.",
    teach: [
      "Think of a long road. Past one bridge come 20 cars a minute, and past the next bridge, farther along, come 25. This goes on all day. Then 5 cars a minute must come onto the road between the two bridges, whether you can see the side street or not. That is the whole idea of the divergence: compare what goes out at the far end with what comes in at the near end.",
      "In space a small box has three pairs of ends. For each pair ask one question: does the part of the flow along this direction grow as I go along it? So vx is followed along x, vy along y and vz along z. If vx is larger higher up, that does not matter here. It is larger at both ends of the box, so as much more comes in as goes out.",
      "Then add the three. They may cancel. Press honey between two plates: it closes in from above and below, with −2, and it runs off to the sides, with 1 and 1. The sum is 0. No honey is made.",
      "Watch arrows that fan out. Even if all are equally long, more leaves a patch at its long outer edge than enters at the short inner one.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Circling first and put the ring anywhere. Water rushes through it on all sides. How much more leaves than enters? Then choose Spreading and put the ring far out, where all the arrows seem to run straight through it.",
      saw: "For Circling the flow out is 0. All that comes in on one side goes out on another, however wild it looks. For Spreading it is 2 for each unit of area, wherever the ring is. The arrows on the far side are only a little longer and fan out only a little, and just this little is what counts.",
    },
    plan: [
      "Take the slope of vx along x. Terms with y or z alone do not change along x.",
      "Do the same with vy along y and with vz along z.",
      "Add the three numbers, each with its sign. The result is a number, not an arrow.",
      "If a place is given, put it in at the end.",
      "Say what it means: above zero something starts there, below zero something ends there or is packed closer.",
    ],
    say: {
      ask: "A river runs faster where it gets narrow. So the speed changes. Does water start there?",
      points: ["Along the river the speed grows, and this slope is plus", "At the same time the water closes in from the sides, and this slope is minus", "The two cancel", "The divergence counts all directions together"],
      model: "No. Along the river the water gets faster, and that alone would mean that more leaves than enters. But the banks come closer, so the water also moves in from both sides, and that slope counts as minus. Water can hardly be squeezed, so the two cancel exactly. A change of speed alone does not tell. You have to count all three directions.",
    },
    step: "Three things ∇ can do",
    before: { lesson: "electromagnetism", what: "flux, the flow out of a closed surface" },
    make: (r, level): Made | null => {
      const [mover, long] = r.pick([["Water moves", "meters"], ["Air moves", "meters"], ["Oil moves", "centimeters"], ["Honey moves", "centimeters"]] as const);
      const field = (list: string[]) => `v = (${list.join(", ")})`;
      if (level === 1) {
        const [a, b, c] = [r.int(-5, 6), r.int(-5, 6), r.int(-4, 5)], [d, e] = [r.pick([0, 1, 2, 3, -2]), r.pick([0, 0, 1, 4, -3])], value = a + b + c, shape = r.pick([[[d, "y"], [e, "z"]], [[d, "z"], [e, "x"]]] as const);
        if ([a, b, c].filter((n) => n !== 0).length < 2 || (d === 0 && e === 0)) return null;
        const flow: Flow = (x, y, z) => { const at = { x, y, z }; return [a * x + shape[0][0] * at[shape[0][1]], b * y + shape[1][0] * at[shape[1][1]], c * z]; }, plain = Math.abs(a) + Math.abs(b) + Math.abs(c);
        return {
          question: `${mover} with the velocity ${field([terms([a, "x"], [...shape[0]]), terms([b, "y"], [...shape[1]]), terms([c, "z"])])}, in ${long} and seconds. What is its divergence?`,
          ...((): Pick<Made, "right" | "wrong"> => ({
            right: { text: num(value), value, why: `Slope of vx along x, of vy along y, of vz along z: ${chain([a, b, c])} = ${num(value)}.` },
            wrong: [
              { text: num(value + d + e), value: value + d + e, why: `You added all the numbers. But ${[d && terms([d, shape[0][1]]), e && terms([e, shape[1][1]])].filter(Boolean).join(" and ")} ${d && e ? "stand in parts that belong to other directions, and along those they do" : "stands in a part that belongs to another direction, and along that one it does"} not change.`, mistake: "wrong-pairs", work: [`${chain([a, b, c, d, e].filter((n) => n !== 0))} = ${num(value + d + e)}`] },
              { text: num(plain), value: plain, why: "A minus sign was lost. Where the flow closes in along a direction, that counts below zero.", mistake: "lost-sign", work: [`${[a, b, c].map((n) => Math.abs(n)).join(" + ")} = ${plain}`] },
              { text: arrow([a, b, c]), value: arrow([a, b, c]), why: "The three slopes are right. But a divergence is one number, so they have to be added.", mistake: "number-or-arrow" },
              { text: num(a), value: a, why: "That is the slope along x alone. The other two directions count as well.", mistake: "left-part-out" },
            ],
          }))(),
          solution: [`vx changes along x by ${num(a)} for each ${long.slice(0, -1)}, vy along y by ${num(b)}, vz along z by ${num(c)}. The other ${d && e ? "terms do" : "term does"} not count: nothing in ${d && e ? "them" : "it"} changes along the direction of ${d && e ? "their" : "its"} own part.`, `The divergence is the sum: ${chain([a, b, c])} = ${num(value)}, in units of 1 per second.`],
          sense: value > 0 ? `Above zero: something must start here, or the stuff gets thinner.` : value < 0 ? "Below zero: something must end here, or the stuff gets packed closer." : "Zero: just as much leaves each small box as enters it.",
          proof: () => Math.round(leaves(flow, [1, 2, -1]) * 1e6) / 1e6,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [a, b] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], k = -(a + b), f = r.pick([1, 2, 3, 4]);
          if (k === 0) return null;
          return {
            question: `Water cannot be squeezed, and there is no tap and no drain anywhere. Its velocity is v = (${terms([a, "x"], [f, "z"])}, ${terms([b, "y"])}, k z). Which number must k be?`,
            ...asked(r, "", "Nothing starts and nothing ends, so the divergence is zero.", { value: k, why: `The divergence ${num(a)} ${plus(b)} + k must be zero, so k = ${num(k)}.` }, [
              { value: -k, why: "The three must cancel. So the last one needs the opposite sign of the other two together.", mistake: "lost-sign", work: [`k = ${num(a)} ${plus(b)} = ${num(-k)}`] },
              { value: -a, why: "You balanced only the x direction. Along y the water changes as well.", mistake: "left-part-out", work: [`${num(a)} + k = 0`] },
              { value: k - f, why: `You counted ${terms([f, "z"])} as well. It stands in vx, and vx is followed along x, where z does not change.`, mistake: "wrong-pairs", work: [`${num(a)} ${plus(b)} + ${f} + k = 0`] },
            ], 0.4),
            solution: ["No tap, no drain and no squeezing: as much leaves every small box as enters it. So ∇ · v = 0.", `The three slopes are ${num(a)} along x, ${num(b)} along y and k along z.`, `${num(a)} ${plus(b)} + k = 0, so k = ${num(k)}.`],
            sense: a + b > 0 ? "It spreads out more than it closes in along x and y. So along z it has to close in." : "It closes in more than it spreads out along x and y. So it has to get away along z.",
            proof: () => solve((q) => leaves((x, y, z) => [a * x + f * z, b * y, q * z], [1, 1, 1]), -40, 40),
          };
        }
        if (kind === 1) {
          const [a, b] = [r.not(-3, 3, [0]), r.not(-3, 4, [0])], c = r.int(-4, 4), at: V = [r.int(1, 4), r.int(1, 4), r.int(1, 3)], [x, y, z] = at, parts = [2 * a * x, b * x, c], value = parts[0] + parts[1] + c, flow: Flow = (u, v, w) => [a * u * u, b * u * v, c * w], here = flow(x, y, z);
          return {
            question: `${mover} with the velocity ${field([terms([a, "x²"]), terms([b, "x y"]), terms([c, "z"])])}, in centimeters and seconds. What is its divergence at the point (${at.join(", ")})?`,
            ...asked(r, "1/s", "First the three slopes: of x² along x it is 2x, and of x y along y it is x. Then put in the place.", { value, why: `The slopes are ${terms([2 * a, "x"])}, ${terms([b, "x"])} and ${num(c)}. At x = ${x} they add up to ${chain(parts)} = ${num(value)}.` }, [
              { value: here[0] + here[1] + here[2], why: "You put the place into the velocity itself and added its parts. The divergence is about how they change.", mistake: "value-for-slope", work: [`${chain(here)} = ${num(here[0] + here[1] + here[2])}`] },
              { value: parts.reduce((s, n) => s + Math.abs(n), 0), why: "A minus sign was lost on the way.", mistake: "lost-sign", work: [`${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(parts.reduce((s, n) => s + Math.abs(n), 0))}`] },
              { value: 2 * a * x + b * y + c, why: `The slope of ${terms([b, "x y"])} was taken along x. But vy has to be followed along y, and there it is ${terms([b, "x"])}.`, mistake: "wrong-pairs", work: [`${chain([2 * a * x, b * y, c])} = ${num(2 * a * x + b * y + c)}`] },
              { value: parts[0], why: "That is only the piece along x.", mistake: "left-part-out", work: [`2 × ${p(a)} × ${x} = ${num(parts[0])}`] },
            ]),
            solution: [`Along x: the slope of ${terms([a, "x²"])} is ${terms([2 * a, "x"])}.`, `Along y: x is held still, so the slope of ${terms([b, "x y"])} is ${terms([b, "x"])}. Along z the slope is ${num(c)}.`, `Now put in x = ${x}: ${chain(parts)} = ${num(value)} per second.`],
            sense: `Here the divergence depends on x. At another place there is more or less of a source.`,
            proof: () => Math.round(leaves(flow, at) * 1e6) / 1e6,
          };
        }
        const [a, b, c] = [r.int(1, 6), r.int(-3, 5), r.int(-3, 4)], side = r.pick([0.1, 0.2, 0.3, 0.5]), div = a + b + c, liters = div * side ** 3 * 1000;
        if (div < 1 || b === 0 || c === 0 || liters > 250) return null;
        return {
          question: `Water in a tank moves with the velocity v = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}), in meters and seconds. A wire cube with edges of ${side} m hangs in it. How many liters of water must well up inside the cube each second? (1 cubic meter is 1,000 liters.)`,
          right: { value: liters, why: `The divergence is ${chain([a, b, c])} = ${div} per second, and the cube holds ${num(side ** 3 * 1000)} liters. ${div} × ${num(side ** 3 * 1000)} = ${num(liters)}.` },
          wrong: [
            { value: div, why: "That is the divergence: so many cubic meters each second in every cubic meter. The cube is much smaller.", mistake: "stopped-early", work: [`${chain([a, b, c])} = ${div}`] },
            { value: div * side * 1000, why: "You multiplied by the edge. The divergence is for each unit of volume, and the volume is the edge three times over.", mistake: "stopped-early", work: [`${div} × ${side} × 1,000 = ${num(div * side * 1000)}`] },
            { value: a * side ** 3 * 1000, why: "You counted only the slope along x. The other two count as well.", mistake: "left-part-out", work: [`${a} × ${num(side ** 3 * 1000)} = ${num(a * side ** 3 * 1000)}`] },
            { value: (Math.abs(a) + Math.abs(b) + Math.abs(c)) * side ** 3 * 1000, why: "A minus sign was lost. Along one direction the water closes in.", mistake: "lost-sign" },
          ],
          typed: { unit: "L", hint: "The divergence tells how much starts in each cubic meter. How large is the cube?" },
          solution: [`The divergence is ${chain([a, b, c])} = ${div} per second, the same everywhere.`, `That means ${div} cubic meters start each second in every cubic meter.`, `The cube has ${side} × ${side} × ${side} = ${num(side ** 3)} cubic meters, which is ${num(side ** 3 * 1000)} liters.`, `So ${div} × ${num(side ** 3 * 1000)} = ${num(liters)} liters well up in it each second.`],
          sense: `Water does not appear by itself. So there must be a ${liters > 60 ? "very thick " : ""}pipe in there, or many small jets.`,
          // Count at the six open sides instead.
          proof: () => { const s = side / 2, flow: Flow = (x, y, z) => [a * x, b * y, c * z]; return leaves(flow, [1, 1, 1], s) * 2 * s * side * side * 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const v = r.pick([0.5, 0.8, 1, 1.5, 2]), mm = r.pick([1, 2, 3, 5]), r1 = r.pick([5, 8, 10, 15]), r2 = r1 + r.pick([5, 10, 15, 20]), flow = (cm: number) => 2 * Math.PI * (cm / 100) * (mm / 1000) * v * 1000, value = flow(r2) - flow(r1);
        const text = (n: number) => `${num(n)} liters each second`, fine = (n: number) => num(Math.round(n * 1000) / 1000, 6);
        return {
          question: `Water runs straight outward over a round plate in a layer ${mm} mm deep. Suppose it kept the same speed of ${v} m/s everywhere. How much water would have to well up between the circles of ${r1} cm and ${r2} cm radius?`,
          right: { text: text(value), value, why: `Across the inner circle go 2π × ${num(r1 / 100)} × ${mm / 1000} × ${v} m³ a second. That is ${fine(flow(r1))} liters. Across the outer one go ${fine(flow(r2))}. The difference has to come from in between.` },
          wrong: [
            { text: "None, because the speed is the same everywhere", value: 0, why: "The speed is the same, but the outer circle is longer. At the same speed and depth more water crosses it.", mistake: "same-speed-no-source" },
            { text: text(flow(r2)), value: flow(r2), why: `That is all that crosses the outer circle. A part of it already came in over the inner one.`, mistake: "left-part-out", work: [`2π × ${num(r2 / 100)} × ${mm / 1000} × ${v} = ${num(flow(r2) / 1000)} m³, or ${num(flow(r2))} L`] },
            { text: text(flow(r2) + flow(r1)), value: flow(r2) + flow(r1), why: "What crosses the inner circle comes in, so it has to be taken away, not added.", mistake: "lost-sign", work: [`${fine(flow(r2))} + ${fine(flow(r1))} = ${fine(flow(r1) + flow(r2))}`] },
          ],
          solution: [
            `Each second a circle of radius r lets its length, times the depth, times the speed through: 2π r × ${mm / 1000} m × ${v} m/s.`,
            `Inner circle, r = ${num(r1 / 100)} m: ${fine(flow(r1))} liters come in. Outer circle, r = ${num(r2 / 100)} m: ${fine(flow(r2))} liters go out.`,
            `So ${fine(flow(r2))} − ${fine(flow(r1))} = ${fine(value)} liters each second would have to appear in between.`,
          ],
          sense: "In a real sheet nothing wells up. So the water has to get slower or thinner on the way out, and it does.",
          // Add up what a divergence of v / r makes in many thin rings.
          proof: () => area((q) => (v / q) * 2 * Math.PI * q * (mm / 1000), r1 / 100, r2 / 100) * 1000,
        };
      }
      if (kind === 1) {
        const low = r.pick([5, 10, 20, 30]) * 1000, grow = r.pick([20, 30, 40, 50, 60, 80, 90]) * 1000, H = r.pick([200, 250, 400, 500, 800]), slope = grow / H, value = EPSILON * slope;
        const text = (n: number) => `${num(round(n, 3))} C`;
        return {
          question: `Inside a thundercloud the electric field points straight up. At the bottom of a layer it is ${num(low)} N/C, and ${H} m higher it is ${num(low + grow)} N/C, growing evenly. How much charge is there in each cubic meter of the layer? (∇ · E = ρ / ε₀, with ε₀ = 8.85 × 10⁻¹².)`,
          right: { text: text(value), value, why: `Only Ez changes, and it changes along z: ∇ · E = ${num(grow)} / ${H} = ${num(slope)}. So ρ = ε₀ × ${num(slope)} = ${num(round(value, 3))} coulombs in each cubic meter.` },
          wrong: [
            { text: text(EPSILON * (low + grow)), value: EPSILON * (low + grow), why: "You used the field itself. Charge shows itself in how the field changes from place to place, not in how strong it is.", mistake: "value-for-slope", work: [`ε₀ × ${num(low + grow)} = ${num(round(EPSILON * (low + grow), 3))}`] },
            { text: text(EPSILON * grow), value: EPSILON * grow, why: `${num(grow)} is the change over the whole ${H} m. The divergence is the change for each meter.`, mistake: "stopped-early", work: [`ε₀ × ${num(grow)} = ${num(round(EPSILON * grow, 3))}`] },
            { text: text(slope / EPSILON), value: slope / EPSILON, why: "You divided by ε₀, so the rule is upside down. This would be an impossible amount of charge.", mistake: "turned-over", work: [`${num(slope)} / ε₀ = ${num(slope / EPSILON)}`] },
          ],
          solution: ["E has only a part along z, and it changes only along z. So the divergence is just that one slope.", `∇ · E = ${num(grow)} / ${H} = ${num(slope)} (N/C) for each meter.`, `Maxwell's first law says ∇ · E = ρ / ε₀, so ρ = ε₀ × ${num(slope)} = 8.85 × 10⁻¹² × ${num(slope)} = ${num(round(value, 3))} C in each cubic meter.`],
          sense: `About ${num(value / 1.602e-19 / 1e9, 2)} billion elementary charges in each cubic meter. It sounds like a lot, and it is what one really finds in thunderclouds.`,
          // Gauss instead: the flux out of a column with 1 square meter at its ends, divided by its height.
          proof: () => (EPSILON * (low + grow - low)) / H,
        };
      }
      const T = r.pick([2, 3, 4, 5, 6]), div = r.not(-3, 4, [0]), v: V = [r.int(-3, 4), r.int(-3, 4), r.int(-2, 3)], g: V = [r.int(-3, 3), r.int(-3, 3), r.int(-2, 2)], carried = dot(v, g), value = T * div + carried;
      if (carried === 0 || value === 0) return null;
      const [thing, what] = r.pick([["warmth", "T is the warmth in each cubic meter"], ["salt", "T is the salt in each cubic meter"], ["ink", "T is the ink in each cubic meter"]] as const);
      return {
        question: `Flowing water carries ${thing} along, so the flow of ${thing} is T v, where ${what}. At one point T = ${T}, ∇ · v = ${num(div)}, v = ${arrow(v)} and ∇T = ${arrow(g)}. What is ∇ · (T v) there?`,
        ...asked(r, "", "T and v both change from place to place, so ∇ has to work on each of them.", { value, why: `∇ · (T v) = T ∇ · v + v · ∇T = ${T} × ${p(div)} + ${p(carried)} = ${num(value)}.` }, [
          { value: T * div, why: "You pulled T out in front, as if it were the same everywhere. It changes too, and that adds the piece v · ∇T.", mistake: "nabla-is-an-arrow", work: [`${T} × ${p(div)} = ${num(T * div)}`] },
          { value: carried, why: "That is only the piece from the change of T. The water itself spreads or closes in as well.", mistake: "left-part-out", work: [`v · ∇T = ${num(carried)}`] },
          { value: T * div - carried, why: "Both pieces count with a plus, as when both sides of a rectangle grow.", mistake: "lost-sign", work: [`${num(T * div)} − ${p(carried)} = ${num(T * div - carried)}`] },
        ], 0.4),
        solution: ["∇ stands in front of a product, so it works on both parts: ∇ · (T v) = T ∇ · v + v · ∇T.", `First piece: ${T} × ${p(div)} = ${num(T * div)}.`, `Second piece: v · ∇T = ${v.map((n, i) => `${p(n)} × ${p(g[i])}`).join(" + ")} = ${num(carried)}.`, `Together ${num(T * div)} ${plus(carried)} = ${num(value)}.`],
        sense: `The second piece has a simple meaning. The water runs toward where there is ${carried > 0 ? "more" : "less"} of it, so ${carried > 0 ? "more" : "less"} leaves on the far side than comes in on the near side.`,
        // Build such a flow and such a load, and count what leaves a small box.
        proof: () => { const load = (x: number, y: number, z: number) => T + g[0] * x + g[1] * y + g[2] * z; return Math.round(leaves((x, y, z) => { const t = load(x, y, z); return [t * (v[0] + div * x), t * v[1], t * v[2]]; }, [0, 0, 0]) * 1e6) / 1e6; },
      };
    },
  },
  {
    id: "little-wheel", name: "Would a tiny wheel turn?",
    spot: "The curl is asked: whether a paddle wheel, a leaf or a stick would be turned at some place, how fast and which way.",
    teach: [
      "At an airport, step onto a moving walkway with your right foot only. That foot is carried ahead, the left one stays on the floor, and you are turned to the left, against the clock seen from above. Nobody went in a circle. Your two sides were carried at different speeds, and that is all the curl asks about.",
      "Now with x to the right and y up the page. Say the water runs up the page, and it runs faster farther to the right, by 2 m/s for each meter. A tiny wheel gets more push on its right side, so it turns against the clock. This is the piece ∂vy/∂x, and it counts as plus.",
      "Then let the water run to the right, and faster farther up the page. Now the top of the wheel is pushed to the right harder than the bottom, and it turns with the clock. This is ∂vx/∂y, and so it gets a minus sign. Both pieces may be there at once. They may add up, or cancel.",
      "The curl is an arrow along the axle of the wheel, by the right-hand rule. Its length is twice the rate of turning. You can see the two on a turning record: each piece alone already gives the whole rate, and there are two of them.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Circling and push the ring far to the right. There all the arrows in it run nearly straight up the page. Is there still a flow around the ring? Guess, then read off the second number.",
      saw: "It is 2 for each unit of area, the same as in the middle. On the right side of the ring the water is faster than on the left. Walk around against the clock: on the right you go with the fast water, on the left against the slower water. The fast side wins. No one inside this ring sees water going in a circle, and still there is curl.",
    },
    plan: [
      "Choose the axle. For an upright one only vx and vy count.",
      "How does vy change along x? That counts as plus.",
      "How does vx change along y? Take that away, with its sign in brackets.",
      "Plus means against the clock, seen from the tip of the axle.",
      "If the wheel's own rate of turning is asked, take half of the curl.",
    ],
    say: {
      ask: "How can a leaf on a perfectly straight river spin while it drifts along?",
      points: ["Near the bank the water is slower than in the middle", "One side of the leaf is carried along faster than the other", "So the leaf turns", "The curl compares the two sides, and the river need not bend"],
      model: "The water near the bank is slower than farther out. So the side of the leaf toward the middle of the river is carried ahead, and the side toward the bank stays behind. That turns the leaf, though every bit of water runs straight. The curl is about this difference between two sides, not about water that goes around.",
    },
    step: "Three things ∇ can do",
    before: { lesson: "rotation", what: "rates of turning in radians per second" },
    make: (r, level): Made | null => {
      const way = (n: number) => (n > 0 ? "against the clock" : "with the clock");
      if (level === 1) {
        if (r.chance(0.65)) {
          const [a, b, c, d] = [r.int(-3, 4), r.int(-5, 6), r.int(-5, 6), r.int(-3, 4)], value = c - b;
          if (b === 0 || c === 0 || value === 0) return null;
          const stuff = r.pick(["Water on a flat table", "A thin layer of oil", "The air over a field", "Milk in a flat pan"]);
          return {
            question: `${stuff} moves with v = (${terms([a, "x"], [b, "y"])}, ${terms([c, "x"], [d, "y"])}, 0). What is the upright part of its curl, ∂vy/∂x − ∂vx/∂y?`,
            right: { text: num(value), value, why: `vy grows by ${num(c)} along x, and vx by ${num(b)} along y: ${num(c)} − ${p(b)} = ${num(value)}. So a wheel turns ${way(value)}.` },
            wrong: [
              { text: num(c + b), value: c + b, why: "The second slope has to be taken away, not added. A stream that is faster at the top turns a wheel the other way than one that is faster at the right.", mistake: "lost-sign", work: [`${num(c)} + ${p(b)} = ${num(c + b)}`] },
              { text: num(a + d), value: a + d, why: "You followed vx along x and vy along y. That is the divergence, which asks whether water starts here.", mistake: "starting-or-turning", work: [`${num(a)} + ${p(d)} = ${num(a + d)}`] },
              { text: num(-value), value: -value, why: "The two slopes changed places. It is the slope of vy that counts as plus.", mistake: "lost-sign", work: [`${num(b)} − ${p(c)} = ${num(-value)}`] },
              { text: num(c), value: c, why: "That is the first piece only. The change of vx along y pushes the wheel, too.", mistake: "left-part-out" },
            ],
            solution: [`vy = ${terms([c, "x"], [d, "y"])}. Along x it changes by ${num(c)} for each meter.`, `vx = ${terms([a, "x"], [b, "y"])}. Along y it changes by ${num(b)} for each meter.`, `The difference is ${num(c)} − ${p(b)} = ${num(value)}.`],
            sense: `It is ${value > 0 ? "above" : "below"} zero, so a tiny wheel turns ${way(value)}, at every place alike.`,
            proof: () => Math.round(around((x, y) => [a * x + b * y, c * x + d * y, 0], [2, 1, 0]) * 1e6) / 1e6,
          };
        }
      }
      const [place, lowSide, highSide, W, slow, gain] = r.pick([["A river flows straight east", "south bank", "middle", r.pick([5, 8, 10, 20]), r.pick([0, 0.1, 0.2]), r.pick([0.4, 0.5, 0.8, 1, 1.2])], ["Water flows straight east through a channel", "south wall", "middle", r.pick([1, 1.5, 2, 2.5]), r.pick([0, 0.1]), r.pick([0.3, 0.5, 0.6, 1])], ["Oil runs straight east through a wide gap", "south wall", "north wall, which moves along with it", r.pick([0.1, 0.2, 0.25, 0.5]), 0, r.pick([0.1, 0.2, 0.3, 0.4])]] as const);
      const fast = round(slow + gain, 4), curl = -gain / W, rate = gain / W / 2, drift = place.startsWith("Oil") ? "cork" : "leaf", river = `${place}. At its ${lowSide} it ${slow ? `moves at ${slow} m/s` : "hardly moves at all"}, and it gets evenly faster up to ${num(fast)} m/s at the ${highSide}, ${num(W)} m farther north.`;
      if (level === 1) return {
        question: `${river} What is the upright part of the curl, ∂vy/∂x − ∂vx/∂y, in between? (x points east, y north.)`,
        right: { text: `${num(curl)} per second`, value: curl, why: `Nothing moves north, so vy = 0. And vx grows by ${num(gain)} / ${num(W)} = ${num(gain / W)} for each meter north. So the curl is 0 − ${num(gain / W)}.` },
        wrong: [
          { text: "0, because the stream is straight", value: 0, why: "A tiny wheel does not ask about the shape of the stream. It is pushed harder on its north side than on its south side.", mistake: "turning-needs-circles" },
          { text: `${num(-curl)} per second`, value: -curl, why: "The size is right. But the slope of vx along y is the piece that is taken away. The north side is pushed east, and that turns a wheel with the clock.", mistake: "lost-sign", work: [`${num(gain)} / ${num(W)} = ${num(-curl)}`] },
          { text: `${num(-fast / W)} per second`, value: -fast / W, why: `You used the speed itself. What counts is how much it grows on the way, ${num(gain)} m/s.`, mistake: "value-for-slope", work: [`${num(fast)} / ${num(W)} = ${num(fast / W)}`] },
        ],
        solution: ["Everything runs east, so there is only vx, and vy is zero everywhere.", `vx grows by ${num(gain)} m/s over ${num(W)} m to the north: ∂vx/∂y = ${num(gain / W)} per second.`, `The curl is ∂vy/∂x − ∂vx/∂y = 0 − ${num(gain / W)} = ${num(curl)} per second.`],
        sense: "Below zero means with the clock, seen from above. The north side of a wheel is carried ahead, to the east, and that fits.",
        proof: () => around((_, y) => [slow + (gain * y) / W, 0, 0], [0, W / 2, 0], W / 100),
      };
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `${river} A small ${drift} drifts in between and turns as a tiny paddle wheel would. How many radians does it turn in a second?`,
          right: { value: rate, why: `The curl is ${num(gain)} / ${num(W)} = ${num(gain / W)} per second in size, and a tiny wheel turns at half of that.` },
          wrong: [
            { value: gain / W, why: "That is the size of the curl. The curl is twice the rate of turning, so halve it.", mistake: "stopped-early", work: [`${num(gain)} / ${num(W)} = ${num(gain / W)}`] },
            { value: fast / W, why: `You divided the speed itself by the width. A ${drift} is turned by the difference between its two sides.`, mistake: "value-for-slope", work: [`${num(fast)} / ${num(W)} = ${num(fast / W)}`] },
            { value: (2 * gain) / W, why: "You doubled the curl. It is already twice the rate of turning.", mistake: "turned-over", work: [`2 × ${num(gain / W)} = ${num((2 * gain) / W)}`] },
            { value: W / gain, why: `Turned over. A greater difference in speed must turn the ${drift} faster.`, mistake: "turned-over", work: [`${num(W)} / ${num(gain)} = ${num(W / gain)}`] },
          ],
          typed: { unit: "rad/s", hint: "First the size of the curl: how much does the speed grow for each meter across? Then remember that the curl is twice the rate of turning." },
          solution: [`Only vx is there, and it grows by ${num(gain)} m/s over ${num(W)} m.`, `So the curl has the size ${num(gain)} / ${num(W)} = ${num(gain / W, 4)} per second.`, `The curl is twice the rate of turning, so the ${drift} turns at ${num(gain / W, 4)} / 2 = ${num(rate, 4)} radians per second.`],
          sense: `Once around takes 2π / ${num(rate, 4)} = ${num((2 * Math.PI) / rate)} seconds. The north side is carried ahead, so it turns with the clock, seen from above.`,
          proof: () => Math.abs(wheel((_, y) => [slow + (gain * y) / W, 0, 0], [0, W / 2, 0], W / 100)),
        };
        const [a, b, c, d, e, f] = Array.from({ length: 6 }, () => r.int(-3, 4)), C: V = [f - d, b - e, c - a], text = arrow(C);
        if (C.filter((n) => n !== 0).length < 2 || [a, b, c, d, e, f].filter((n) => n === 0).length > 3) return null;
        const flow: Flow = (x, y, z) => [a * y + b * z, c * x + d * z, e * x + f * y], added: V = [f + d, b + e, c + a], turned: V = [d - f, e - b, a - c];
        return {
          question: `A flow in space has the velocity v = (${terms([a, "y"], [b, "z"])}, ${terms([c, "x"], [d, "z"])}, ${terms([e, "x"], [f, "y"])}). What is its curl ∇ × v?`,
          right: { text, value: text, why: "Each part is made of the other two letters, taken around in the order x, y, z, x, and the second slope is taken away." },
          wrong: [
            { text: arrow(added), value: arrow(added), why: "You added the two slopes in each part. The second one pushes a wheel the other way, so it has to be taken away.", mistake: "lost-sign", work: [`along x: ${num(f)} + ${p(d)} = ${num(f + d)}`] },
            { text: arrow(turned), value: arrow(turned), why: "The slopes changed places in every part. This arrow points exactly the wrong way.", mistake: "lost-sign", work: [`along x: ${num(d)} − ${p(f)} = ${num(d - f)}`] },
            { text: "0, a single number", value: 0, why: "Zero is the divergence: no part changes along its own direction. The curl asks about turning, and it is an arrow.", mistake: "starting-or-turning", work: ["∂vx/∂x + ∂vy/∂y + ∂vz/∂z = 0"] },
          ],
          solution: [`Along x: ∂vz/∂y − ∂vy/∂z = ${num(f)} − ${p(d)} = ${num(C[0])}.`, `Along y: ∂vx/∂z − ∂vz/∂x = ${num(b)} − ${p(e)} = ${num(C[1])}.`, `Along z: ∂vy/∂x − ∂vx/∂y = ${num(c)} − ${p(a)} = ${num(C[2])}.`, `So the curl is ${text}.`],
          sense: `A tiny wheel would turn fastest with its axle along this arrow, at half its length, ${num(size(C) / 2)} radians per second.`,
          // Walk around three small squares, one across each axis.
          proof: () => { const s = 0.1, near = (n: number) => Math.round(n * 1e6) / 1e6; return arrow([near((flow(1, 1 + s, 1)[2] - flow(1, 1 - s, 1)[2] - flow(1, 1, 1 + s)[1] + flow(1, 1, 1 - s)[1]) / (2 * s)), near((flow(1, 1, 1 + s)[0] - flow(1, 1, 1 - s)[0] - flow(1 + s, 1, 1)[2] + flow(1 - s, 1, 1)[2]) / (2 * s)), near(around(flow, [1, 1, 1], s))]); },
        };
      }
      if (r.chance(0.5)) {
        const a = r.pick([2, 3, 4, 5, 6, 8, 10]), b = r.int(1, 5), c = r.int(0, 5), k = a / 2;
        return {
          question: `Somebody draws a map of slopes for a landscape: ${terms([a, "x y"], [c, ""])} to the east and k x² + ${terms([b, "y"])} to the north, at each place x, y. For which number k can there really be a landscape with these slopes?`,
          right: { value: k, why: `A field of slopes has no curl. ∂/∂x of the north slope is 2k x, ∂/∂y of the east slope is ${terms([a, "x"])}. So 2k = ${a} and k = ${num(k)}.` },
          wrong: [
            { value: a, why: `You set the two numbers equal. But the slope of k x² is 2k x, so k needs to be only half as large.`, mistake: "stopped-early", work: [`k = ${a}`] },
            { value: 2 * a, why: "The 2 went to the wrong side.", mistake: "turned-over", work: [`k = 2 × ${a} = ${2 * a}`] },
            { value: b, why: `The term ${terms([b, "y"])} does not matter here. It is followed along x, and along x it does not change.`, mistake: "wrong-pairs", work: [`k = ${b}`] },
          ],
          typed: { unit: "", hint: "The slopes of a landscape are a gradient, and a gradient has no curl." },
          solution: ["If there is a landscape, the two slopes are the parts of its gradient. The curl of a gradient is zero.", `So the change of the north slope along x must equal the change of the east slope along y.`, `Along x, k x² + ${terms([b, "y"])} changes by 2k x. Along y, ${terms([a, "x y"], [c, ""])} changes by ${terms([a, "x"])}.`, `2k x = ${terms([a, "x"])} for every x, so k = ${num(k)}.`],
          sense: "With any other k, a walk around some piece of land would bring you back higher or lower than you started. No landscape does that.",
          // Walk around a rectangle and look for the k with which you come back to the same height.
          proof: () => solve((q) => { let up = 0; for (let n = 0; n < 200; n++) { const t = (n + 0.5) / 100; up += ((a * t * 0 + c) + (q * 4 + b * t) - (a * t * 2 + c) - b * t) / 100; } return up; }, 0, 50),
        };
      }
      const s = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 4]), t = r.pick([0.05, 0.1, 0.2, 0.25]), B0 = r.pick([0.3, 0.4, 0.5, 0.8, 1, 1.5]), up = r.sign(), now = Math.round((B0 - up * s * t) * 1e6) / 1e6, lost = Math.round((B0 + up * s * t) * 1e6) / 1e6;
      if (Math.abs(now) < 0.02) return null;
      return {
        question: `In a region the electric field runs along y, E = (0, ${terms([up * s, "x"])}, 0) in volts per meter, with x in meters. The magnetic field points along z and is ${B0} tesla at this moment. Maxwell's second law says ∇ × E = −∂B/∂t. How large is the part of B along z ${t} seconds later, if E stays like this?`,
        right: { text: `${num(now)} T`, value: now, why: `The curl of E along z is ${num(up * s)}, so B changes by ${num(-up * s)} tesla each second. In ${t} s that is ${num(-up * s * t)}, and ${B0} ${plus(-up * s * t)} = ${num(now)}.` },
        wrong: [
          { text: `${num(lost)} T`, value: lost, why: "The minus sign of the law was lost.", mistake: "lost-sign", work: [`${B0} ${plus(up * s * t)} = ${num(lost)}`] },
          { text: `${num(-up * s * t)} T`, value: -up * s * t, why: `That is only the change. The field was ${B0} tesla before.`, mistake: "stopped-early", work: [`${num(-up * s)} × ${t} = ${num(-up * s * t)}`] },
          { text: `${B0} T`, value: B0, why: "E does not go around anywhere, it runs along y. But it changes along x, and that is a curl. So B must change.", mistake: "turning-needs-circles" },
        ],
        solution: [`Ey is ${terms([up * s, "x"])}, so its slope along x is ${num(up * s)}. Ex is zero. So the curl along z is ${num(up * s)}.`, `By the law −∂B/∂t = ${num(up * s)}. So B along z changes by ${num(-up * s)} tesla each second.`, `In ${t} seconds that makes ${num(-up * s)} × ${t} = ${num(-up * s * t)} tesla.`, `New = old + change: ${B0} ${plus(-up * s * t)} = ${num(now)} T.`],
        sense: `Straight field lines can have a curl, just like a straight river. This is how a changing magnet drives a current.`,
        proof: () => { let B: number = B0; for (let n = 0; n < 100; n++) B -= (around((x) => [0, up * s * x, 0], [1, 0, 0]) * t) / 100; return B; },
      };
    },
  },
  {
    id: "nabla-twice", name: "∇ as an order, and ∇ twice", concept: true,
    spot: "∇ stands in front of something that ∇ has made, or a curl or a divergence is known to be zero and you are asked what follows. Or you have to say what kind of thing comes out.",
    teach: [
      "Write down the heights at the four corners of a small square on a hillside. On the south side 10 m and 13 m, from west to east. On the north side 15 m and 20 m. Going east climbs 3 m on the south side and 5 on the north side, which is 2 more. Going north climbs 5 m on the west side and 7 on the east side: again 2 more. That is no accident. Both times you have worked out 20 − 15 − 13 + 10.",
      "So the slope to the east changes, on the way north, just as much as the slope to the north changes on the way east. The curl is the difference of these two. For the slopes of any landscape it is zero: ∇ × (∇T) = 0. For the same reason ∇ · (∇ × h) = 0. Written out, each slope of a slope turns up twice there, once with plus and once with minus.",
      "The two zeros are worth most when you read them backward. If a field has no curl anywhere, it is the gradient of some number field. Instead of three numbers at each point you then need only one. If a field has no divergence anywhere, it is the curl of another field.",
      "Before you use any of this, ask what stands behind ∇. ∇T needs a number field. ∇ · and ∇ × need arrows. And ∇ works on everything behind it, both parts of a product included.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Could one of these two flows be the slope of a landscape? A walk once around on a real hill brings you back to the same height. So look for the flow with nothing left over around the ring.",
      saw: "Spreading has a flow around of 0 everywhere. It is the gradient of a bowl, T = ½ (x² + y²). Circling has 2, so there is no hill with these slopes: walking around, you would climb all the way and arrive higher than you started. But Circling has no flow out. That makes it a field that never starts or ends, and it can be the curl of another one.",
    },
    plan: [
      "Write under each piece what it is: a number field or an arrow field.",
      "Does it make sense? A gradient needs numbers, a divergence and a curl need arrows.",
      "Look for the two zeros, ∇ × (∇T) and ∇ · (∇ × h).",
      "Read them backward: no curl means it is a gradient, no divergence means it is a curl.",
      "In front of a product, let ∇ work on both parts.",
    ],
    say: {
      ask: "Near charges at rest, the electric field has no curl. A friend asks: \"So what? What do I gain from that?\"",
      points: ["A field without curl is the gradient of a number field", "That number is the voltage, with a minus sign", "One number at each point is enough, instead of three", "And numbers are easy to add up, without any directions"],
      model: "A field without curl is the slope of some landscape. So behind the electric field there is a number at each point, the voltage, and the field is its slope, downhill. Now you need not find three parts of an arrow at each point. You find one number and take its slopes. With many charges it helps even more, because their voltages just add up as plain numbers.",
    },
    step: "∇ twice",
    before: { lesson: "conservative-forces", what: "how one number at each point, the potential, holds the whole field" },
    make: fromCases({
      1: [
        (r) => {
          const [what, more] = r.pick([["air pressure over a country", "the pressure rises"], ["depth of a lake", "the lake gets deeper"], ["salt in the sea", "the sea gets saltier"], ["height of a landscape", "the ground rises"], ["temperature in an oven", "it gets hotter"]] as const);
          return {
            question: `T is the ${what}: a number at each place. What is ∇T?`,
            right: ["An arrow at each place", `It points the way ${more} fastest, and its length says how fast.`],
            wrong: [["A number at each place, saying how large T is", "That is T itself. ∇ asks how T changes as you move, and for that you need a direction.", "value-for-slope"], ["One number for the whole field", "The slope is different from place to place, and at each place it has a direction.", "number-or-arrow"]],
            solution: ["T is a number at each place.", "∇ takes its slopes along x, along y and along z. These three are the parts of an arrow.", `So ∇T is a field of arrows, each pointing the way ${more} fastest.`],
            sense: "Ask \"which way?\" For ∇T there is an answer, and for T there is not.",
            because: "Turn the map, and the three slopes change just as the parts of a real arrow do, while T stays the same at each place.",
          };
        },
        (r) => {
          const [v, name] = r.pick([["v", "the velocity of the wind"], ["v", "the velocity of the water in a bay"], ["E", "the electric field in a room"], ["h", "the flow of heat in a block"]] as const);
          return {
            question: `${v} is ${name}, with an arrow at each place. Which of these is a plain number at each place?`,
            right: [`∇ · ${v}`, "A dot makes a number: how much starts at this place."],
            wrong: [[`∇ × ${v}`, "A cross makes an arrow, along the axle of a tiny wheel.", "number-or-arrow"], ["Neither, because ∇ always makes arrows", `∇ in front of a number field makes an arrow. But in ∇ · ${v} equal letters are paired and added, and a sum is a number.`, "nabla-is-an-arrow"]],
            solution: [`∇ · ${v} pairs x with x, y with y, z with z, and adds. The result is one number.`, `∇ × ${v} has three parts, one along each axis. That is an arrow.`, `So the number is ∇ · ${v}.`],
            sense: "It is the same as with two ordinary arrows: A · B is a number, and A × B is an arrow.",
            because: "How much starts in a small box can be counted without naming any direction, while a wheel needs an axle.",
          };
        },
        (r) => {
          const [T, word, v] = r.pick([["T", "temperature", "h"], ["p", "pressure", "v"], ["φ", "voltage", "E"], ["n", "density", "v"]] as const);
          return {
            question: `${T} is a number field, the ${word}, and ${v} is a field of arrows. Which of these makes no sense?`,
            right: [`∇ × ${T}`, `A cross product needs arrows on both sides, and ${T} has no parts.`],
            wrong: [[`∇${T}`, `This is the gradient: the three slopes of ${T}, an arrow at each place.`, "number-or-arrow"], [`∇ · ${v}`, `This is the divergence of ${v}: it pairs equal letters and adds. That works for any field of arrows.`, "number-or-arrow"], [`∇ · (∇${T})`, `∇${T} is a field of arrows, so its divergence can be taken. This is ∇²${T}.`, "nabla-is-an-arrow"]],
            solution: [`Write under each piece what it is: ${T} is a number, ${v} is an arrow, ∇${T} is an arrow.`, "Dot and cross with ∇ need an arrow behind them.", `So ∇ × ${T} is the odd one: there is nothing for the cross to pair.`],
            sense: `You can ask how ${v} makes a wheel turn. A ${word} has no direction and cannot push a wheel around.`,
            because: `The x part of a curl is a slope of the z part less a slope of the y part, and ${T} has neither a z part nor a y part.`,
          };
        },
        (r) => {
          const [T, h] = r.pick([["T", "h"], ["ρ", "v"], ["φ", "E"]] as const);
          return {
            question: `Somebody writes ${T}∇ on the board and stops there. What is it?`,
            right: ["An order that still waits for something to work on", `∇ takes slopes of what stands behind it, and behind it there is nothing yet.`],
            wrong: [[`The same as ∇${T}, the gradient of ${T}`, `∇ works only on what is behind it. In ${T}∇ the ${T} stands in front and is not touched.`, "nabla-is-an-arrow"], ["Zero, because nothing changes", "Nothing has been worked out yet, so it is not zero either. Put a field behind it, and it gives a result.", "value-for-slope"]],
            solution: ["∇ is an order: take the slopes of what comes behind.", `In ${T}∇ the ${T} stands in front. It will multiply the result, but there is no result yet.`, `Put a field behind it, such as ${T}∇ · ${h}, and it means something: ${T} times the divergence of ${h}.`],
            sense: "Compare 5√. It is not 5 and not zero. It waits for a number under the root.",
            because: `In ∇${T} it is ${T} that is worked on. In ${T}∇ it is only a factor that waits in front.`,
          };
        },
      ],
      2: [
        (r) => {
          const a = r.int(10, 40), e = r.int(1, 6), n = r.int(1, 6), k = r.pick([1, 2, 3]) * r.sign(), east2 = e + k, north2 = n + k;
          return {
            question: `Four thermometers stand at the corners of a square. South side, from west to east: ${a}° and ${a + e}°. North side, from west to east: ${a + n}° and ${a + n + east2}°. The step to the east changes by ${num(k)}° when you go from the south to the north side. How does the step to the north change when you go from the west to the east side?`,
            right: [`Also by ${num(k)}°`, `West it is ${num(n)}°, east it is ${num(north2)}°. Both differences are made of the same four numbers.`],
            wrong: [[`By ${num(-k)}°, the other way around`, "Then the curl of the slopes would not be zero. Work it out from the four numbers, and both come out alike.", "lost-sign"], ["That cannot be known from these four numbers", `It can. North minus south is ${a + n} − ${a} = ${num(n)} in the west and ${a + n + east2} − ${a + e} = ${num(north2)} in the east.`, "left-part-out"]],
            solution: [`In the west the step to the north is ${a + n} − ${a} = ${num(n)}°.`, `In the east it is ${a + n + east2} − ${a + e} = ${num(north2)}°.`, `So it changes by ${num(north2)} − ${p(n)} = ${num(k)}°, just as the step to the east does.`],
            sense: "The curl of the slopes is the difference between these two changes, and it is zero.",
            because: `Both are the same sum of the four corners: ${a + n + east2} − ${a + n} − ${a + e} + ${a} = ${num(k)}.`,
          };
        },
        (r) => {
          const [field, number, who] = r.pick([["The gravity field g around some planets has no curl anywhere", "the potential", "a probe"], ["The electric field E near charges at rest has no curl anywhere", "the voltage", "a charge"], ["A steady force field in a laboratory has no curl anywhere", "a potential energy", "a bead"]] as const);
          return {
            question: `${field}. What follows from this?`,
            right: ["It is made of the slopes of some number field", `This number at each place is ${number}, with a minus sign in front of the slopes.`],
            wrong: [["It is zero everywhere", "No curl means that it does not turn a tiny wheel. It can still be strong.", "value-for-slope"], ["It has no divergence either", "These are two separate questions. Charge or mass may well be there, and then something starts or ends.", "starting-or-turning"], ["It has the same strength everywhere", "It may change from place to place, as the steepness of a hill does.", "value-for-slope"]],
            solution: ["The curl of a gradient is always zero.", "This also works backward: a field with no curl anywhere is a gradient.", `So there is one number at each place, here ${number}, and its slopes make the whole field.`],
            sense: "One number at each place instead of three. That is a great saving.",
            because: `If ${who} is carried around any closed path, no work is left over. So each place can be given a fixed number, the work it takes to get there.`,
          };
        },
        (r) => {
          const B = r.pick(["the magnetic field B", "a flow of water without any taps or drains", "the flow j of a steady electric current"]);
          return {
            question: `The divergence of ${B} is zero everywhere. What may you conclude about this field?`,
            right: ["It is the curl of some other field", "The divergence of a curl is always zero, and this can be read backward."],
            wrong: [["It is the gradient of a number field", "That follows from a curl of zero. Here it is the divergence that is zero.", "starting-or-turning"], ["There is no field at all", "It only means that nothing starts or ends anywhere. The field can be as strong as you like.", "value-for-slope"], ["Its arrows all point the same way", "They may bend and circle. They only have no beginning and no end.", "same-speed-no-source"]],
            solution: ["Two rules for ∇ twice: ∇ × (∇T) = 0 and ∇ · (∇ × h) = 0.", "Here a divergence is zero, so the second rule is the one that fits.", "Read backward it says: a field with no divergence anywhere is the curl of another field."],
            sense: "Behind the magnetic field this other field has a name, the vector potential. It will be of great use later.",
            because: "Its lines never begin and never end, they only run on, like the flow around a whirl. Such a field can be put together from many small circlings, and that is what a curl does.",
          };
        },
        (r) => {
          const [who, other] = r.some(PEOPLE, 2), d = r.pick([5, 100, 230, 1000]);
          return {
            question: `${who} and ${other} describe the same charges. ${who}'s voltage φ is higher than ${other}'s by ${num(d)} volts, the same at every point. Do they find different electric fields, E = −∇φ?`,
            right: ["No, exactly the same", "Adding the same number everywhere changes no slope."],
            wrong: [[`Yes, ${who} finds a stronger field`, "The field comes from how φ changes from place to place, not from how high it is.", "value-for-slope"], ["Yes, the fields differ by the same number", "A field is an arrow, and a number of volts cannot be added to it. Look at the slopes instead: they are equal.", "number-or-arrow"]],
            solution: ["E is made of the slopes of φ.", `Lift the whole landscape by ${num(d)}, and it is higher everywhere but nowhere steeper.`, "So both have the same slopes and the same field."],
            sense: "Birds sit safely on a wire at 10,000 volts for the same reason. From foot to foot there is hardly any difference.",
            because: `The slope of a number that is the same everywhere is zero, so the ${num(d)} volts drop out when ∇ works on the sum.`,
          };
        },
        (r) => {
          const [what, up] = r.pick([["temperature", "gets warmer"], ["height of the ground", "climbs"], ["air pressure", "has more and more pressure"]] as const), way = r.pick(["with the clock", "against the clock"]);
          return {
            question: `On a map all the arrows run around a middle point in closed circles, always ${way}. Can they be the gradient of the ${what}?`,
            right: ["No", `Whoever follows them all the way around ${up} at each step, and yet comes back to the starting place.`],
            wrong: [["Yes, with the highest value in the middle", "Then the arrows would point toward the middle, not around it.", "value-for-slope"], ["Yes, any field of arrows is the gradient of something", "Only a field with no curl is one. Three numbers chosen freely at each place usually do not fit to one landscape.", "nabla-is-an-arrow"]],
            solution: ["A gradient points the way the value grows.", `Follow the arrows once around. The value would have to grow all the way, and be the same again at the end.`, "That cannot be. Such a field has a curl, and a gradient has none."],
            sense: "There is a famous drawing of a staircase that goes up forever in a square. It can be drawn, and it cannot be built.",
            because: "Around the middle the flow along a circle does not cancel, so somewhere inside the curl is not zero, but for a gradient it would have to be.",
          };
        },
      ],
      3: [
        (r) => {
          const [one, two, more] = r.pick([["the density of the air ρ", "its pressure p", "On a coast in summer the two uphill arrows really do differ, and just this sets the sea breeze going."], ["the height of a hill h", "the temperature T on it", "The way up and the way to the warm south side need not agree."], ["the voltage φ in a metal plate", "the temperature T in it", "A plate can be hot at its top edge while the voltage falls from left to right."]] as const);
          return {
            question: `Take ${one} and ${two}, two number fields. For arrows, A × A = 0. Is the cross product of their two gradients always zero as well, since both begin with ∇?`,
            right: ["No, only where their uphill directions lie on one line", "The two gradients belong to different landscapes, so they may point in any two directions."],
            wrong: [["Yes, because ∇ × ∇ is zero", "That holds when both work on the same field, one after the other. Here each ∇ has worked on a field of its own.", "nabla-is-an-arrow"], ["Yes, because the curl of a gradient is zero", "This is not a curl. It is the cross product of two finished arrows.", "wrong-pairs"]],
            solution: ["Work out each gradient first. Each one is an ordinary arrow at the place.", "The cross product of two arrows is zero only if they lie on one line.", "The steepest way up in one field need not be the steepest way up in the other. So in general it is not zero."],
            sense: more,
            because: "Let one field grow only to the east and the other only to the north. Then the gradients stand at a right angle, and their cross product is as large as it can be.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["density ρ", "velocity v"], ["temperature T", "velocity v"], ["salt content n", "velocity v"]] as const), letter = a.slice(-1);
          return {
            question: `Water flows and carries something along. The ${a} is a number field and the ${b} a field of arrows. Which is the same as ∇ · (${letter} v)?`,
            right: [`${letter} ∇ · v + v · ∇${letter}`, "∇ works on both parts of the product, one after the other."],
            wrong: [[`${letter} ∇ · v`, `That treats ${letter} as if it were the same everywhere. It may change from place to place too.`, "nabla-is-an-arrow"], [`${letter} ∇ · v + ∇${letter}`, `The first piece is a number, the second an arrow. They cannot be added.`, "number-or-arrow"], [`v · ∇${letter}`, "That is only the change of the load. The water itself may spread or close in.", "left-part-out"]],
            solution: [`Along x the piece is the slope of ${letter} vx. By the rule for products it is ${letter} × (slope of vx) + vx × (slope of ${letter}).`, "The same holds along y and z.", `The first pieces add up to ${letter} ∇ · v, the second ones to v · ∇${letter}.`],
            sense: "Each piece is a number, as a divergence has to be.",
            because: `Take a case that you can check: v = (1, 0, 0) and ${letter} = x. Then ${letter} v = (x, 0, 0) has the divergence 1, and it comes from v · ∇${letter} alone.`,
          };
        },
        {
          question: "In empty space ∇ · E = 0. Somebody works out ∇ × (∇ × E) there, to find waves of light. What is left of it?",
          right: ["−∇²E", "The rule gives ∇(∇ · E) − ∇²E, and the first piece is zero."],
          wrong: [["Zero, because ∇ × ∇ is zero", "∇ × (∇T) is zero, for a number field T. Here ∇ works twice on a field of arrows, and there the bracket comes first.", "nabla-is-an-arrow"], ["∇(∇ · E)", "Just this piece drops out, because ∇ · E is zero in empty space.", "wrong-pairs"], ["∇²E", "The size is right. In the rule this piece has a minus sign.", "lost-sign"]],
          solution: ["For any field of arrows ∇ × (∇ × E) = ∇(∇ · E) − ∇²E.", "In empty space there is no charge, so ∇ · E = 0 everywhere. Its gradient is zero as well.", "What is left is −∇²E."],
          sense: "Together with the other laws this says how E bends in space and shakes in time: a wave.",
          because: "Try a wave that runs along x and shakes along y, Ey = sin x. Its curl points along z and is cos x. The curl of that is sin x along y again, and −∂²/∂x² of sin x is also sin x.",
        },
        (r) => {
          const start = r.pick(["the fourth law, c² ∇ × B = ∂E/∂t + j / ε₀", "Maxwell's fourth law, c² ∇ × B = ∂E/∂t + j / ε₀"]), put = r.pick(["and put in ∇ · E = ρ / ε₀", "and use the first law, ∇ · E = ρ / ε₀"]);
          return {
            question: `Take the divergence of both sides of ${start}, ${put}. The left side becomes zero. What does the rest say?`,
            right: ["Where current flows out, the charge gets less: ∇ · j = −∂ρ/∂t", "Charge is neither made nor lost. It was hidden in the laws all along."],
            wrong: [["There can be no current: j = 0", "Two pieces have to add up to zero. Neither of them has to be zero alone.", "value-for-slope"], ["Where current flows out, the charge grows: ∇ · j = ∂ρ/∂t", "The sum of the two is zero, so one of them has a minus sign. What flows out is missing inside.", "lost-sign"], ["B has no divergence", "That is the third law. Here the left side is zero because it is the divergence of a curl, whatever B is like.", "starting-or-turning"]],
            solution: ["The divergence of a curl is zero, so the left side is ∇ · (∇ × B) = 0.", "On the right, ∇ · ∂E/∂t is the change with time of ∇ · E, which is ∂ρ/∂t divided by ε₀.", "So 0 = (∂ρ/∂t + ∇ · j) / ε₀, and ∇ · j = −∂ρ/∂t."],
            sense: "Without the piece ∂E/∂t the law would claim that no charge could ever gather anywhere. That is why the piece has to be there.",
            because: "Watch a capacitor being charged: current runs onto a plate and does not leave it, and just there the charge grows.",
          };
        },
        (r) => {
          const k = r.pick([1, 2, 3, 4, 5]), [u, w, at] = r.pick([["y", "x", 0], ["z", "y", 1], ["x", "z", 2]] as const), put = (n: number) => arrow([0, 1, 2].map((q) => (q === at ? n : 0)));
          const v = `(${[0, 1, 2].map((q) => (q === at ? terms([k, `${u}²`]) : "0")).join(", ")})`, first = `(${[0, 1, 2].map((q) => (q === (at + 2) % 3 ? terms([-2 * k, u]) : "0")).join(", ")})`;
          return {
            question: `Take the flow v = ${v}. What is ∇ × (∇ × v)?`,
            right: [put(-2 * k), `The rule says ∇(∇ · v) − ∇²v. The divergence is zero, and ∇² of ${terms([k, `${u}²`])} is ${2 * k}.`],
            wrong: [[put(2 * k), "The size is right. But the piece ∇²v has a minus sign in the rule.", "lost-sign"], [first, "That is the curl of v. The question asks for the curl of this curl.", "stopped-early"], ["Zero, because it is a curl of a curl", "The divergence of a curl is always zero. The curl of a curl is not.", "nabla-is-an-arrow"]],
            solution: [`The rule: ∇ × (∇ × v) = ∇(∇ · v) − ∇²v.`, `v points along ${w} and changes only along ${u}, so its divergence is zero.`, `∇²v is the slope of the slope: ${terms([k, `${u}²`])} has the slope ${terms([2 * k, u])}, and that has the slope ${2 * k}.`, `With the minus sign it is ${put(-2 * k)}.`],
            sense: "Going step by step works, too, and a field as simple as this one is a good test of the rule.",
            because: `Do it in two steps. The curl of v is ${first}, and the curl of that is ${put(-2 * k)}.`,
          };
        },
        (r) => {
          const place = r.pick(["in a rock from the Moon", "in a cosmic ray", "in an experiment underground"]);
          return {
            question: `Imagine that a lone magnetic pole is found ${place}: a tiny thing from which B runs out on all sides. Which sentence would no longer be true?`,
            right: ["B is the curl of another field everywhere", "A curl never has a divergence. At the pole, B would have one."],
            wrong: [["The divergence of a curl is zero", "That is mathematics, a rule for slopes of slopes. No discovery can change it. At the pole B has a divergence, and so B is no curl there.", "starting-or-turning"], ["The curl of a gradient is zero", "This rule is true for every number field, with or without magnetic poles.", "starting-or-turning"]],
            solution: ["Where field lines run out on all sides, the divergence is above zero. So ∇ · B = 0 would fail at the pole.", "Only a field without divergence can be the curl of another field.", "So B could no longer be written as a curl everywhere. The two rules about ∇ itself stay true."],
            sense: "People have looked for such poles for a long time. Nobody has found one for certain.",
            because: "Draw a small ball around the pole. More of B leaves it than enters, and for a curl these two are always equal.",
          };
        },
      ],
    }),
  },
  {
    id: "warmer-than-me", name: "Are my neighbors warmer than I am?",
    spot: "Values at neighboring points are given, and you need ∇², the slope of the slope. Or you are asked whether a place warms up, cools down or stays.",
    teach: [
      "Think of three rooms in a row, with thin walls between them. Yours is the middle one, at 18 degrees. On the left it is 20, on the right 22. From the left heat comes in, in step with the difference 2, and from the right in step with 4. That is 6 together. If the left room had 14 instead, you would lose as much to the left as you get from the right, and nothing would change.",
      "So what counts is (left − me) + (right − me), which is left + right − 2 × me. Not how warm I am, and not how warm they are, but whether they are warmer than I am on average.",
      "Now let the rooms be points, a distance a apart. A slope is a difference divided by a. What stays in the middle is the change of this slope over the next stretch a, so divide by a once more: (left + right − 2 × me) / a². In a plate the neighbors above and below count as well, and in a block also the ones in front and behind. All of that together is ∇²T.",
      "On an even slope, 10, 12, 14, the middle is just the average. Heat runs through it and nothing stays. Only a bend makes a change. At the top of a hump ∇²T is below zero, and it sinks. In a dip it is above zero, and it fills up.",
    ],
    see: {
      demo: { plot: "heatspot" },
      guess: "A copper rod, D = 1.2, has a hot spot in the middle. Look at the curve at the start: at the top it bends down, and out at 2 cm it bends up. What will happen at these two places in the first second? Guess, then set the time to 1 second.",
      saw: "The top sinks to 54% in that one second. At 2 cm the rod warms up, from 0.14 to 0.30 of the first peak. Nobody told the heat where to go. Every point only compares itself with its neighbors: the top is warmer than they are, and at 2 cm the average of the neighbors is higher than the point itself.",
    },
    plan: [
      "Write down the value in the middle, the values of the neighbors, and their distance a.",
      "Add up the neighbors, and take away the middle once for each of them.",
      "Divide by a². This is ∇²T.",
      "Above zero: the neighbors are warmer on average, and the middle warms up. Below zero: it cools. Zero: it stays.",
      "For how fast, multiply by D.",
    ],
    say: {
      ask: "Why does a hot spot on a metal plate always fade, and never pull itself together into a sharper one?",
      points: ["Each place warms or cools depending on its neighbors' average", "The hottest place is warmer than all of its neighbors", "So it can only cool", "Farther out, where the curve bends up, the neighbors are warmer on average, so the plate warms up there"],
      model: "Every place on the plate only compares itself with its neighbors. The hottest place is warmer than all of them, so it gives away more than it gets, and it cools. Farther out, where the spot runs out into the cool plate, the neighbors are warmer on average, and there the plate warms up. So the spot gets lower and wider. For it to become sharper, heat would have to run from a colder place to a hotter one.",
    },
    step: "What does ∇² ask?",
    before: { lesson: "diffusion", what: "how a hump of molecules flattens out all by itself" },
    make: (r, level): Made | null => {
      const [metal, D] = r.pick([["copper", 1.2], ["aluminum", 0.97], ["iron", 0.23], ["steel", 0.14], ["brass", 0.34]] as const), a = r.pick([0.5, 1, 2]);
      if (level === 1) {
        const [m, l, q] = [r.int(20, 60), r.not(-12, 14, [0]), r.not(-12, 14, [0])], [left, right] = [m + l, m + q], bend = l + q;
        if (r.chance(0.35)) {
          if (bend === 0 ? r.chance(0.3) : Math.sign(l) === Math.sign(q)) return null;
          const does = bend > 0 ? "It warms up" : bend < 0 ? "It cools down" : "It stays as it is", average = (left + right) / 2;
          return {
            question: `Three points on a long ${metal} rod lie side by side, at equal distances. They have ${left}, ${m} and ${right} degrees. What happens to the middle one next?`,
            right: { text: does, value: does, why: `Its neighbors have an average of ${deg(average)}, and it has ${m} itself.` },
            wrong: [
              ...(bend === 0 ? [] : [{ text: "It stays as it is", value: "It stays as it is", why: "Heat does run through from the warmer to the colder side. But the two differences are not equal, so what comes in and what goes out do not match.", mistake: "left-part-out" }]),
              ...(bend > 0 ? [] : [{ text: "It warms up", value: "It warms up", why: `Heat comes from the side with ${Math.max(left, right)} degrees. But ${bend < 0 ? "even more" : "just as much"} goes on to the side with ${Math.min(left, right)}.`, mistake: "left-part-out" }]),
              ...(bend < 0 ? [] : [{ text: "It cools down", value: "It cools down", why: `It does lose heat to the side with ${Math.min(left, right)} degrees. But ${bend > 0 ? "even more" : "just as much"} comes from the side with ${Math.max(left, right)}.`, mistake: "left-part-out" }]),
            ],
            solution: [`From the left the difference is ${left} − ${m} = ${num(l)}, from the right it is ${right} − ${m} = ${num(q)}.`, `Heat flows in step with these differences, so together ${num(l)} ${plus(q)} = ${num(bend)}.`, bend > 0 ? "That is above zero: more comes in than goes out, and the point warms up." : bend < 0 ? "That is below zero: more goes out than comes in, and the point cools down." : "That is zero: as much comes in as goes out."],
            sense: "The quick test: is the middle below or above the average of its two neighbors?",
            proof: () => { const next = m + 0.1 * (left - m) - 0.1 * (m - right); return next > m + 1e-9 ? "It warms up" : next < m - 1e-9 ? "It cools down" : "It stays as it is"; },
          };
        }
        const value = bend / (a * a);
        if (bend === 0) return null;
        return {
          question: `Three points on a rod lie ${num(a)} cm apart. Their temperatures are ${left}, ${m} and ${right} degrees. How large is ∂²T/∂x² at the middle one?`,
          ...asked(r, "°/cm²", "Two slopes, one on each side of the middle. How much does the slope change from the one to the other, for each centimeter?", { value, why: `(${left} + ${right} − 2 × ${m}) / ${num(a)}² = ${num(bend)} / ${num(a * a)} = ${num(value)}.` }, [
            { value: (left + right - m) / (a * a), why: "The middle has two neighbors and is compared with each of them. So it has to be taken away twice.", mistake: "left-part-out", work: [`${left} + ${right} − ${m} = ${num(left + right - m)}`, ...(a === 1 ? [] : [`${num(left + right - m)} / ${num(a * a)} = ${num((left + right - m) / (a * a))}`])] },
            { value: bend / a, why: `You divided by the distance once. That turns differences into slopes. How fast the slope changes needs another division by ${num(a)} cm.`, mistake: "stopped-early", work: [`${num(bend)} / ${num(a)} = ${num(bend / a)}`] },
            { value: bend / 2, why: "That is how far the average of the neighbors lies above the middle. It is ½ a² times the answer.", mistake: "stopped-early", work: [`${num((left + right) / 2)} − ${m} = ${num(bend / 2)}`] },
            { value: (right - left) / (2 * a), why: "That is the slope from the first point to the last. The question is how the slope itself changes.", mistake: "value-for-slope", work: [`(${right} − ${left}) / ${num(2 * a)} = ${num((right - left) / (2 * a))}`] },
          ]),
          solution: [`Slope on the left: (${m} − ${left}) / ${num(a)} = ${deg(-l / a)} per cm. Slope on the right: (${right} − ${m}) / ${num(a)} = ${num(q / a)}.`, `From the one to the other the slope changes by ${num(q / a)} − ${p(-l / a)} = ${num(bend / a)}, over ${num(a)} cm.`, `So ∂²T/∂x² = ${num(bend / a)} / ${num(a)} = ${deg(value)} per square centimeter.`],
          sense: value > 0 ? "Above zero: the curve bends up, the neighbors are warmer on average, and the middle will warm up." : "Below zero: the curve bends down, the neighbors are colder on average, and the middle will cool.",
          // The bend of the curved line, a parabola, that passes through all three points.
          proof: () => { const T = (x: number) => (left * x * (x - a)) / (2 * a * a) - (m * (x + a) * (x - a)) / (a * a) + (right * x * (x + a)) / (2 * a * a); return (T(1) - 2 * T(0) + T(-1)); },
        };
      }
      if (level === 2) {
        const m = r.int(20, 60), off = [0, 0, 0, 0].map(() => r.int(-9, 10)), four = off.map((n) => m + n), sum = four.reduce((s, n) => s + n, 0), bend = sum - 4 * m;
        if (Math.abs(bend) < 2) return null;
        if (r.chance(0.35)) {
          const three = sum - four[3], value = 4 * m - three;
          if (value < 5) return null;
          return {
            question: `A thin square plate is wrapped up well, so heat moves only along it. A point in it has ${m} degrees. Three of its four nearest neighbors, all equally far away, have ${four[0]}, ${four[1]} and ${four[2]} degrees. How warm must the fourth one be, if the middle is to keep its temperature for now?`,
            right: { value, why: `The four must have the average ${m}, so together 4 × ${m} = ${4 * m}. The three make ${three}, and ${4 * m} − ${three} = ${value}.` },
            wrong: [
              { value: three / 3, why: "That is the average of the three. But they are not at the temperature of the middle, and the fourth has to make up for that.", mistake: "left-part-out", work: [`${three} / 3 = ${num(three / 3)}`] },
              { value: m, why: `Then the fourth would do nothing at all, and the other three would still ${three > 3 * m ? "warm" : "cool"} the middle.`, mistake: "left-part-out" },
              { value: three - 2 * m, why: "The middle has to be taken away once for each neighbor, and there are four, two in each direction.", mistake: "left-part-out", work: [`${three} − 2 × ${m} = ${num(three - 2 * m)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "°", hint: "When does a point keep its temperature? Compare it with the average of all four neighbors." },
            solution: ["A point keeps its temperature when ∇²T is zero there, that is when it is just the average of its neighbors.", `So the four together must have 4 × ${m} = ${4 * m}.`, `Three of them have ${four[0]} + ${four[1]} + ${four[2]} = ${three}.`, `${4 * m} − ${three} = ${value} degrees are left for the fourth.`],
            sense: `The other three are ${three > 3 * m ? "warmer" : three < 3 * m ? "colder" : "neither warmer nor colder"} than the middle on average, so the fourth has to be ${value < m ? "colder" : value > m ? "warmer" : "just as warm"}.`,
            proof: () => solve((t) => [four[0], four[1], four[2], t].reduce((s, n) => s + (n - m), 0), -300, 600),
          };
        }
        const lap = bend / (a * a), value = D * lap;
        return {
          question: `In ${/^[ai]/.test(metal) ? "an" : "a"} ${metal} plate, D = ${D} cm² per second. A point has ${m} degrees, and its four nearest neighbors, each ${num(a)} cm away, have ${four.join(", ").replace(/, (\d+)$/, " and $1")}. How fast does its temperature change, in degrees per second?`,
          ...asked(r, "°/s", "First ∇²T: add up the four neighbors, take away the middle four times, divide by a². Then multiply by D.", { value, why: `∇²T = (${sum} − 4 × ${m}) / ${num(a)}² = ${num(lap)}, and ${D} × ${p(lap)} = ${deg(value)} per second.` }, [
            { value: lap, why: `That is ∇²T. How fast the temperature follows also depends on the material: multiply by D.`, mistake: "stopped-early", work: [`${num(bend)} / ${num(a * a)} = ${num(lap)}`] },
            { value: (D * (sum - 2 * m)) / (a * a), why: "You took the middle away only twice. It has four neighbors, two in each direction.", mistake: "left-part-out", work: [`${sum} − 2 × ${m} = ${num(sum - 2 * m)}`, `${num(sum - 2 * m)} × ${D} / ${num(a * a)} = ${num((D * (sum - 2 * m)) / (a * a))}`] },
            { value: value / 4, why: "You used the average of the neighbors, less the middle. In ∇²T all four differences are added up.", mistake: "stopped-early", work: [`${num(sum / 4)} − ${m} = ${num(bend / 4)}`] },
            { value: (D * (off[0] + off[1])) / (a * a), why: "You counted only two of the neighbors. The other two belong to the second direction, and heat comes from there as well.", mistake: "left-part-out" },
          ]),
          solution: [`Together the neighbors have ${four.join(" + ")} = ${sum}. Take the middle away once for each: ${sum} − 4 × ${m} = ${num(bend)}.`, `Divide by a²: ∇²T = ${num(bend)} / ${num(a * a)} = ${deg(lap)} per square centimeter.`, `∂T/∂t = D ∇²T = ${D} × ${p(lap)} = ${deg(value)} per second.`],
          sense: `The neighbors have ${deg(sum / 4, 4)} on average, so the middle has to ${value > 0 ? "warm up" : "cool"}. It does. As it comes closer to them, the change gets slower.`,
          // Heat crosses four little walls, one to each neighbor.
          proof: () => { let gain = 0; for (const t of four) { const slopeIn = (t - m) / a; gain += (D * slopeIn * a) / (a * a); } return gain; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [x, y] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], c = r.pick([0, 2, 3, 4]), k = -(x + y);
        if (k === 0) return null;
        return {
          question: `In a space with no charge in it, the voltage is φ = ${terms([x, "x²"], [y, "y²"])} + k z²${c ? ` + ${terms([c, "x"])}` : ""}. Maxwell's first law, ∇ · E = ρ / ε₀, and E = −∇φ hold there. Which number is k?`,
          ...asked(r, "", "No charge, so ∇ · E = 0. And ∇ · E is −∇ · (∇φ).", { value: k, why: `Without charge ∇²φ = 0. The slopes of the slopes are ${num(2 * x)}, ${num(2 * y)} and 2k, so k = ${num(k)}.` }, [
            { value: -k, why: "The three must cancel, so k needs the opposite sign of the other two together.", mistake: "lost-sign", work: [`${num(x)} ${plus(y)} = ${num(-k)}`] },
            { value: -x, why: "You balanced only the x direction. The voltage bends along y as well.", mistake: "left-part-out", work: [`${num(x)} + k = 0`] },
            { value: 2 * k, why: "The slope of the slope of k z² is 2k, not k.", mistake: "stopped-early", work: [`k = −(${num(2 * x)} ${plus(2 * y)}) = ${num(2 * k)}`] },
          ], 0.4),
          solution: ["With no charge, ∇ · E = 0. Put in E = −∇φ, and it becomes ∇ · (∇φ) = ∇²φ = 0.", `Along x: ${terms([x, "x²"])} has the slope ${terms([2 * x, "x"])}, and that has the slope ${num(2 * x)}.${c ? ` The term ${terms([c, "x"])} has the same slope everywhere, so it adds nothing.` : ""}`, `Along y it is ${num(2 * y)}, and along z it is 2k.`, `${num(2 * x)} ${plus(2 * y)} + 2k = 0, so k = ${num(k)}.`],
          sense: "In empty space the voltage at a point is the average of its neighbors. If it bends up along one direction, it has to bend down along another.",
          // The middle must have the average voltage of its six neighbors.
          proof: () => solve((q) => { const f = (u: number, v: number, w: number) => x * u * u + y * v * v + q * w * w + c * u; return f(1, 0, 0) + f(-1, 0, 0) + f(0, 1, 0) + f(0, -1, 0) + f(0, 0, 1) + f(0, 0, -1) - 6 * f(0, 0, 0); }, -40, 40),
        };
      }
      if (kind === 1) {
        const rate = r.pick([4, 6, 8, 9, 12, 18, 20]), w = r.pick([2, 3, 4, 5]), high = r.pick([1, 2, 3, 0.5]), value = (rate * high) / (w * w);
        if (Math.abs(high - w) < 0.1) return null;
        return {
          question: `A narrow hot spot on a long ${metal} rod cools at its top by ${rate} degrees per second at first. On another ${metal} rod the hot spot has the same shape, but it is ${w} times as wide${high === 1 ? " and just as high" : high < 1 ? " and only half as high" : ` and ${high} times as high`}. How fast does its top cool at first?`,
          right: { value, why: `Every slope is ${w} times gentler, and the slope of the slope ${w * w} times.${high === 1 ? "" : ` The height counts ${high < 1 ? "half" : `${high} times`}.`} So ${rate}${high === 1 ? "" : ` × ${high}`} / ${w * w} = ${num(value)}.` },
          wrong: [
            { value: (rate * high) / w, why: `That is what happens to the slopes. ∇²T is the slope of a slope, so the width comes in twice.`, mistake: "stopped-early", work: [`${rate}${high === 1 ? "" : ` × ${high}`} / ${w} = ${num((rate * high) / w)}`] },
            { value: rate * high * w * w, why: "A wide spot has gentle bends, and so it changes more slowly, not faster.", mistake: "turned-over", work: [`${rate}${high === 1 ? "" : ` × ${high}`} × ${w * w} = ${num(rate * high * w * w)}`] },
            { value: rate / (w * w), why: "The height was left out. A higher hump has steeper sides.", mistake: "left-part-out", work: [`${rate} / ${w * w} = ${num(rate / (w * w))}`] },
            { value: rate * high, why: "The width was left out. Stretched sideways, the same hump has gentler slopes.", mistake: "left-part-out" },
          ],
          typed: { unit: "°/s", hint: "What happens to each slope if you draw the same hump wider? And what happens to the slope of the slope?" },
          solution: ["The rate is D times the slope of the slope at the top. D is the same.", `${w} times as wide: every slope gets ${w} times gentler, and it also changes over ${w} times the distance. So the slope of the slope is ${w} × ${w} = ${w * w} times smaller.`, `${high === 1 ? "The height is the same." : `${high < 1 ? "Half" : `${high} times`} as high makes it ${high < 1 ? "half" : `${high} times`} as large.`}`, `${rate}${high === 1 ? "" : ` × ${high}`} / ${w * w} = ${deg(value)} per second.`],
          sense: "Fine details vanish first. Broad ones stay for a long time.",
          proof: () => { const hump = (h: number, wide: number) => (x: number) => h / (1 + (x / wide) ** 2), bend = (f: (x: number) => number) => (f(0.001) - 2 * f(0) + f(-0.001)) / 1e-6; return (rate * bend(hump(high, w))) / bend(hump(1, 1)); },
        };
      }
      const [thing, K, s, mm, T0] = r.pick([["a uranium fuel rod in a reactor", 3, r.pick([2, 3, 4]) * 1e8, 1, r.pick([500, 600, 800])], ["the pellet of plutonium that powers a space probe", 5, r.pick([4, 5, 6]) * 1e6, 5, r.pick([800, 900, 1000])], ["a thick block of fresh concrete", 1.5, r.pick([1000, 1200, 1500]), 200, r.pick([30, 40, 50])], ["a large compost heap", 0.4, r.pick([200, 250, 300]), 200, r.pick([40, 45, 50, 55])]] as const);
      const mean = T0 + r.int(0, 9) * (T0 > 100 ? 10 : 1), step = mm / 1000, extra = (s * step * step) / (6 * K), where = mm >= 100 ? `${mm / 10} cm` : `${mm} mm`;
      return {
        question: `Inside ${thing} heat is made everywhere, ${num(s)} watts in each cubic meter, and κ = ${K}. The temperatures no longer change, so all heat that starts must flow away: ∇ · h = ${num(s)}, with h = −κ ∇T. The six nearest neighbors of a point, each ${where} away, have ${mean} degrees on average. How warm is the point itself?`,
        right: { value: mean + extra, why: `κ ∇²T = −${num(s)}, so the point lies above its neighbors by ${num(s)} × ${num(step)}² / (6 × ${K}) = ${deg(extra)}. That makes ${num(mean + extra, 4)}.` },
        wrong: [
          { value: mean, why: "It would have the average of its neighbors if no heat were made in it. Here some is, and it needs a slope to flow away.", mistake: "left-part-out" },
          { value: mean - extra, why: "The sign was lost. A place that makes heat has to be warmer than its neighbors, or the heat could not leave it.", mistake: "lost-sign", work: [`${mean} − ${num(extra)} = ${num(mean - extra, 4)}`] },
          { value: mean + 6 * extra, why: "You forgot that there are six neighbors. Heat leaves toward each of them, so a sixth of the difference is enough.", mistake: "stopped-early", work: [`${num(s)} × ${num(step)}² / ${K} = ${num(6 * extra)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "°", hint: "Put the two together: ∇²T = −(heat made) / κ. And ∇²T is the six differences to the neighbors, added up and divided by a²." },
        solution: [
          `Put h = −κ ∇T into ∇ · h = ${num(s)}. Then κ ∇²T = −${num(s)}, and ∇²T = −${num(s)} / ${K} = ${deg(-s / K, 4)} per square meter.`,
          `With six neighbors, ∇²T = 6 × (average − T) / a², where a = ${num(step)} m.`,
          `So T − average = ${num(s / K, 4)} × ${num(step)}² / 6 = ${deg(extra)}.`,
          `T = ${mean} + ${num(extra)} = ${deg(mean + extra, 4)}.`,
        ],
        sense: "It is warmer than its surroundings, as it has to be. The heat it makes runs down the slope to them.",
        // Heat balance of the little cube around the point: what is made in it leaves through its six faces.
        proof: () => solve((T) => 6 * ((K * (T - mean)) / step) * step * step - s * step ** 3, 0, 1e5),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "fields", mistakes, ideas,
  questions: {
    // Heat flows through a block at 200 joules a second for each square meter. A tilted surface of 3 square meters, 60°.
    "1j5t3a0": {
      idea: "straight-through", level: 2,
      typed: [
        { value: 600, why: "That goes through if the surface stands straight across the flow. At a slant it catches less.", mistake: "whole-arrow", work: ["200 × 3 = 600 J/s"] },
        { value: 519.6, why: "You took the sine of 60°. That is the share for an angle measured from the surface itself, and this one is measured from its upright.", mistake: "wrong-line-angle", work: ["200 × 3 × 0.866 = 519.6 J/s"] },
        { value: 100, why: "That goes through one square meter. The surface has 3 of them.", mistake: "stopped-early", work: ["200 × 0.5 = 100 J/s"] },
        { value: 1200, why: "You divided by the cosine. But no slant lets more through than standing straight across.", mistake: "turned-over", work: ["600 / 0.5 = 1,200 J/s"] },
      ],
      solution: ["Straight across the flow, the surface would let 200 × 3 = 600 joules through each second.", "Its upright n is turned away from the flow by 60°. Only the part of h along n goes through, and that is the share cos 60° = 0.5.", "600 × 0.5 = 300 joules each second."],
      sense: "Turned by 60° it catches just as much as a surface of 1.5 square meters that stands straight across. That is how large its shadow is.",
    },
    // Why is A · (A × B) always zero?
    hhsbb7: {
      idea: "dot-and-cross", level: 2, options: [{ mistake: "number-or-arrow" }, null, { mistake: "left-part-out", work: ["A × B is zero for arrows on one line."] }],
      solution: ["A × B is an arrow, and it stands at a right angle to both A and B.", "The dot product with A takes the part of this arrow along A.", "At a right angle there is no such part. So the result is zero, whatever A and B are."],
      sense: "Try it: A = (1, 0, 0) and B = (0, 1, 0) have A × B = (0, 0, 1), and the dot product with A is 0.",
    },
    // Where on a hill is the gradient zero?
    "6qyltt": {
      idea: "uphill-arrow", level: 1, options: [null, { mistake: "value-for-slope" }, { mistake: "value-for-slope" }],
      solution: ["The gradient points the way up, and it is as long as the hill is steep there.", "On the very top no way leads up, and on level ground neither. So there the arrow has the length zero.", "On the steepest part it is longest."],
      sense: "Put a ball down. Where it stays, the gradient is zero.",
    },
    // The temperature rises 12 degrees over 4 cm of wall.
    kyquoy: {
      idea: "uphill-arrow", level: 1,
      typed: [
        { value: 48, why: "You multiplied. But the same rise over a longer way is gentler, so the distance has to divide.", mistake: "turned-over", work: ["12 × 4 = 48"] },
        { value: 1 / 3, why: "You divided the wrong way around. That is how many centimeters it takes for one degree.", mistake: "turned-over", work: ["4 / 12 = 0.333"] },
        { value: 12, why: "12 degrees is the whole rise over 4 cm. The gradient tells the rise for each single centimeter.", mistake: "stopped-early", work: ["12 degrees in all"] },
      ],
      solution: ["A gradient tells how much the temperature changes for each centimeter.", "12 degrees are spread over 4 cm, so each centimeter gets 12 / 4 = 3 degrees."],
      sense: "Four centimeters of 3 degrees each make 12 degrees again.",
    },
    // A fly in a greenhouse.
    s270nw: {
      idea: "uphill-arrow", level: 2,
      typed: [
        { value: 6, why: "The minus sign for the north was lost. There it gets colder, so that piece has to be taken away.", mistake: "lost-sign", work: ["2 + 1 + 3 = 6"] },
        { value: 2, why: "You counted only the way to the east. The fly also went north and up.", mistake: "left-part-out", work: ["0.5 × 4 = 2"] },
        { value: 1, why: "The way up is missing. It is short, but the slope there is the steepest.", mistake: "left-part-out", work: ["2 − 1 = 1"] },
        { value: 2.3, why: "You added the three slopes. Each of them holds for one meter, and the fly went farther.", mistake: "stopped-early", work: ["0.5 − 0.2 + 2 = 2.3"] },
      ],
      solution: ["For each direction take slope times distance.", "East: 0.5 × 4 = 2. North: −0.2 × 5 = −1. Up: 2 × 1.5 = 3.", "Together 2 − 1 + 3 = 4 degrees warmer."],
      sense: "The way itself does not matter. Whether the fly goes up first or last, it arrives at the same temperature.",
    },
    // How is the flow of heat related to the gradient of temperature?
    "122vav0": {
      idea: "heat-downhill", level: 1, options: [{ mistake: "heat-uphill" }, null, { mistake: "value-for-slope" }],
      solution: ["The gradient ∇T points to where it gets warmer.", "Heat goes from hot to cold, so it runs the opposite way: h = −κ ∇T.", "Where the temperature falls more steeply, more heat flows."],
      sense: "A coat spreads the same difference over a longer way. The slope gets gentle, and little heat leaves you.",
    },
    // A wall has 12 square meters of foam, 0.1 m thick.
    "1nk4fgt": {
      idea: "heat-downhill", level: 2,
      typed: [
        { value: 1.2, why: "You multiplied by the thickness. But thicker foam must let less heat through.", mistake: "turned-over", work: ["0.04 × 12 × 25 × 0.1 = 1.2 W"] },
        { value: 10, why: "That goes through one square meter. The wall has 12.", mistake: "stopped-early", work: ["0.04 × 25 / 0.1 = 10 W"] },
        { value: 12, why: "The thickness was left out. The slope of the temperature is 25 degrees over 0.1 m, which is 250 for a meter.", mistake: "left-part-out", work: ["0.04 × 12 × 25 = 12"] },
        { value: 3000, why: "The material was left out. κ says how much heat it lets pass at all.", mistake: "left-part-out", work: ["12 × 25 / 0.1 = 3,000"] },
      ],
      solution: ["The temperature falls by 25 degrees over 0.1 m. That is a slope of 250 degrees per meter.", "Through each square meter go κ × slope = 0.04 × 250 = 10 W.", "There are 12 square meters: 12 × 10 = 120 W."],
      sense: "One person at rest gives off about as much. With bricks in place of the foam it would be 15 times more.",
    },
    // Water moves with velocity (2x, 3y, −z).
    syet0g: {
      idea: "what-starts-here", level: 1,
      typed: [
        { value: 6, why: "The minus sign was lost. Along z the water closes in, and that counts below zero.", mistake: "lost-sign", work: ["2 + 3 + 1 = 6"] },
        { value: 5, why: "The slope along z is missing. −z changes by −1 for each meter.", mistake: "left-part-out", work: ["2 + 3 = 5"] },
        { value: 2, why: "That is the slope along x alone. The other two directions count as well.", mistake: "left-part-out" },
        { value: Math.sqrt(14), why: "That is the length of an arrow with the parts 2, 3 and −1. But a divergence is a plain sum, not the length of an arrow.", mistake: "number-or-arrow", work: ["√(2² + 3² + 1²) = 3.74"] },
      ],
      solution: ["Follow each part along its own direction.", "vx = 2x grows by 2 for each meter along x. vy = 3y grows by 3 along y. vz = −z falls by 1 along z.", "2 + 3 − 1 = 4 per second."],
      sense: "It is above zero, so more leaves each small box than enters. Water would have to well up everywhere.",
    },
    // A river flows straight east. You drop in a tiny paddle wheel.
    "12k5os3": {
      idea: "little-wheel", level: 2, options: [{ mistake: "turning-needs-circles" }, { mistake: "starting-or-turning" }, null],
      solution: ["Look at the two sides of the wheel. North of its axle the water is faster than south of it.", "So the north side is pushed east harder than the south side, and the wheel turns, with the clock seen from above.", "In the curl this is the piece −∂vx/∂y. It is not zero, though all the water runs straight."],
      sense: "Leaves near the bank of a straight river spin while they drift.",
    },
    // Near charges at rest, ∇ × E = 0 everywhere.
    f8o9ym: {
      idea: "nabla-twice", level: 2, options: [{ mistake: "value-for-slope" }, { mistake: "starting-or-turning" }, null],
      solution: ["The curl of a gradient is always zero, and the rule works backward too: a field with no curl anywhere is a gradient.", "So there is one number at each point whose slopes make the whole field.", "For E this number is the voltage φ, with a minus sign: E = −∇φ."],
      sense: "A charge carried around any loop near charges at rest gains nothing. So every point can have its own fixed voltage.",
    },
    // Water spreads over a plate from a jet in the middle, 1 m/s everywhere.
    "3n6e6i": {
      idea: "what-starts-here", level: 3, options: [null, { mistake: "same-speed-no-source" }, { mistake: "lost-sign" }],
      solution: ["Take a small patch between two circles and count what comes in and what goes out.", "It comes in over the inner edge and goes out over the outer edge, at the same speed and the same depth.", "The outer edge is longer, so more goes out than comes in. The divergence is above zero.", "In straight x and y you can see it as well: the arrows fan out, so to the side of your path vy grows along y."],
      sense: "In a real sheet no water wells up, so it cannot keep its speed and its depth. It gets slower or thinner.",
    },
    // Three points on a rod lie 1 cm apart, 20, 23 and 30 degrees.
    p3oczv: {
      idea: "warmer-than-me", level: 2,
      typed: [
        { value: 5, why: "That is the slope from the first point to the last. The question is how fast the slope itself changes.", mistake: "value-for-slope", work: ["(30 − 20) / 2 = 5"] },
        { value: 2, why: "That is how far the average of the neighbors lies above the middle. It is ½ a² times the answer, so with a = 1 cm it is half of it.", mistake: "stopped-early", work: ["25 − 23 = 2"] },
        { value: 27, why: "The middle was taken away only once. It is compared with two neighbors, so it counts twice.", mistake: "left-part-out", work: ["20 + 30 − 23 = 27"] },
        { value: 10, why: "You added the two slopes. The question is how much the slope changes from the one to the other.", mistake: "lost-sign", work: ["3 + 7 = 10"] },
      ],
      solution: ["From the first to the second point the slope is 23 − 20 = 3 degrees per cm.", "From the second to the third it is 30 − 23 = 7 degrees per cm.", "The slope has grown by 7 − 3 = 4 over one centimeter. So ∂²T/∂x² is 4 degrees per square centimeter.", "The other way: 20 + 30 − 2 × 23 = 4."],
      sense: "It is above zero, so the neighbors are warmer on average, 25 against 23. The middle point will warm up.",
    },
  },
};
