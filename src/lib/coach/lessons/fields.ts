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
    thinking: "The length of an arrow tells you how strong it is, so it feels right to use all of it, and the tilt looks like a small detail. But only part of the arrow points in the direction you were asked about.",
    why: [
      "Pull a toy wagon by its string. If you hold the string low, the wagon follows you easily. If you hold it nearly straight up and pull just as hard, the front wheels lift off the floor and the wagon hardly moves. You're pulling as hard as before, but almost none of the pull points along the floor.",
      "So strength alone doesn't settle it, and flows work the same way. Rain that falls straight down soaks a flat roof, while the wall below it stays nearly dry.",
    ],
    fix: "Find the angle between the arrow and the direction you care about, and multiply the length by the cosine of that angle. That's what the dot product does.",
    always: "Ask which direction counts, and take only the part of the arrow along it.",
  },
  {
    id: "wrong-line-angle", habit: "reading", name: "Took the angle from the wrong line",
    thinking: "You knew that a tilted surface gets only a fraction of the flow, and you took a fraction. But the one you took goes with the angle to the surface itself, and the rule uses the angle to its normal, the arrow that sticks straight out.",
    why: [
      "Try an extreme case. If the flow runs along the normal, the angle is 0°, the surface faces the flow, and everything goes through. The cosine of 0° is 1, so the cosine fits. If you measure from the surface itself, 0° means edge-on and nothing goes through, so there you need the sine.",
      "You can see it with the winter Sun. When it's 10° above the horizon, level ground gets only 17% of the light, because sin 10° is 0.17. A wall that faces the Sun gets 98%.",
    ],
    fix: "Draw the normal n sticking straight out of the surface. Find the angle between n and the flow, and take its cosine.",
    always: "Check with 0°: facing the flow must give everything, and edge-on must give nothing.",
  },
  {
    id: "number-or-arrow", habit: "names", name: "Mixed up a number and an arrow",
    thinking: "All these symbols come from the same field and look alike, so it's easy to give an arrow where a number is meant, or to treat an arrow like a plain number.",
    why: [
      "Try asking \"which way?\" How warm is it here? It's 21 degrees, and \"which way?\" makes no sense. Where does it get warmer? Toward the stove. So temperature is a number, and its gradient is an arrow.",
      "It works for products too. How much do two arrows agree? That's a number, the dot product. Which direction is at right angles to both? That's an arrow, the cross product. So ∇ · v is a number and ∇ × v is an arrow.",
    ],
    fix: "Under every piece, write whether it's a number or an arrow. A dot makes a number, a cross makes an arrow, and ∇ in front of a number field makes an arrow.",
    always: "For every symbol, ask yourself: number or arrow?",
  },
  {
    id: "wrong-pairs", habit: "names", name: "Paired the wrong letters",
    thinking: "Each of these rules is made of several small products that look alike, and you used pairs that belong to a different rule. All the numbers are in the question, so nothing looks wrong.",
    why: [
      "The dot product asks how much two arrows agree, so x has to go with x and y with y. An arrow of 3 along x and one of 2 along y have nothing in common, so their dot product should be 0, and with these pairs it is.",
      "The cross product asks how much area the arrows span. Those same two arrows are the sides of a rectangle with area 6, which is the x of one times the y of the other. So in a cross product, no letter is ever paired with itself. It's the same with ∇: the divergence takes the slope of vx along x, and the curl takes the slope of vy along x.",
    ],
    fix: "For a dot, pair matching letters. For a cross, pair different ones: the z part is made only of x and y.",
    always: "Dot: x with x. Cross: never a letter with itself.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "Your sizes are right, but a sign got lost. That happens easily here, because there's one minus in the rule and another in the numbers.",
    why: [
      "The sign tells you the direction. Walk 4 m in a direction where it gets 1 degree colder with each meter, and you end up 4 degrees colder. If signs didn't matter, every walk would take you somewhere warmer, even the walk back.",
      "The minus between the two terms of a cross product or a curl matters just as much. Because of it, two arrows along the same line span no area, and a wheel that's pushed equally on both sides doesn't turn.",
    ],
    fix: "Put parentheses around every negative number, and write the sign from the rule in front of them: 3 − (−2) = 5.",
    always: "Parentheses around negative numbers first, then the sign from the rule.",
  },
  {
    id: "value-for-slope", habit: "change", name: "Mixed up a value and its slope",
    thinking: "The value and its slope come from the same field, so it's easy to use one for the other. A strong field seems like it must be changing a lot, and where nothing changes, it seems there's nothing there.",
    why: [
      "Put a marble on a flat mountaintop 1,000 m high, and it stays where it is. Put it on a tilted board down at the beach, and it rolls away. What moves it is the steepness, not the height.",
      "It works the other way around too. If a wind of 10 m/s blows evenly over the whole sea, it doesn't change from place to place. All its slopes are zero, and you still have to hold on to your hat.",
    ],
    fix: "Ask how much the value changes if you move one meter. After that, you can forget the value itself.",
    always: "How much there is doesn't tell you how fast it changes.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added parts like plain numbers",
    thinking: "There are two parts and both of them count, so you added them. If you walk first east and then north, that's even the right way to get the total change.",
    why: [
      "Say a driveway rises 5 cm for each meter east and 12 cm for each meter north. If you go one meter east and then one meter north, you climb 17 cm. But the straight line to that spot is 1.41 m long, so along it you climb only 17 / 1.41 = 12.1 cm per meter.",
      "Try any other direction, and you'll never find more than 13 cm per meter. That's √(5² + 12²), not 5 + 12.",
    ],
    fix: "The parts are at right angles, so the length of the arrow is the square root of the sum of their squares.",
    always: "Parts at right angles: square, add, take the root.",
  },
  {
    id: "heat-uphill", habit: "direction", name: "Sent the heat toward the hot side",
    thinking: "The gradient and the flow of heat belong together, so it seems natural that they'd point the same way. And the minus sign between them is easy to miss.",
    why: [
      "Put a cold spoon in hot tea, and after a while the handle is warm, so heat went from the hot end to the cold end. If it ran up the slope instead, the handle would get colder and the tea hotter, all by itself.",
      "The gradient points uphill, and for temperature uphill means warmer. Water runs down a hill, against the gradient of the height, and heat does the same with temperature.",
    ],
    fix: "Find the gradient first, which points to the hot side. Then turn it around.",
    always: "The gradient points toward hot, and heat goes the other way.",
  },
  {
    id: "left-part-out", habit: "part", name: "Left a part out",
    thinking: "One piece stood out, or it was the first one you worked out, and it already gave you a sensible number. The other pieces are easy to miss, especially when they're small.",
    why: [
      "Say a room gets warmer toward the east and colder toward the north, and you walk 4 m east and 5 m north. If you count only the first part, you get the temperature at the corner where you turned, not where you're standing now.",
      "Or suppose water spreads out along x with a slope of 2 and closes in along y with −2. Count both, and nothing has to well up anywhere. Count only one, and you'll be looking for a source that isn't there.",
    ],
    fix: "Before you calculate, write a line for each piece: each direction, each side, each layer. Then fill them all in, even if one is zero.",
    always: "Count the pieces first, then count them again in your sum.",
  },
  {
    id: "turning-needs-circles", habit: "picture", name: "Thought turning needs a circular flow",
    thinking: "The word curl makes you think of water going around, like above a drain. A straight river looks nothing like that, so it seems that nothing in it could turn.",
    why: [
      "Hold a pencil upright between your palms. Slide your right hand straight ahead and keep the left one still. The pencil spins, even though neither hand moved in a circle. Its two sides moved at different speeds, and that was enough.",
      "Or lay a stick across a river near the bank. The end in the faster water gets ahead, so the stick swings around as it drifts.",
    ],
    fix: "Imagine a tiny paddle wheel at that spot and compare the push on its two sides. The shape of the whole stream doesn't matter.",
    always: "Curl compares the two sides of a tiny wheel, nothing else.",
  },
  {
    id: "same-speed-no-source", habit: "picture", name: "Same speed, so no source",
    thinking: "The divergence is about change, and the speed is the same everywhere. So it seems that nothing about this field changes at all.",
    why: [
      "Some children stand in a circle holding hands, and they all walk backward at the same pace. Soon their arms are too short. They all have the same speed, but they still get farther apart, because each one is walking in a different direction.",
      "Water does the same. A circle that's twice as wide is twice as long, so at the same speed and depth, twice as much water crosses it. The extra water must have come from somewhere along the way.",
    ],
    fix: "An arrow can also change by turning. Compare what comes in at the inner edge of a small patch with what goes out at its outer edge.",
    always: "Don't look only at the speed. Do the arrows fan out?",
  },
  {
    id: "starting-or-turning", habit: "names", name: "Mixed up divergence and curl",
    thinking: "Divergence and curl are both made of slopes of the same arrows, and both tell you how the field changes. So it's easy to take one for the other.",
    why: [
      "Let a faucet run onto a flat plate. The water spreads out on all sides, and a tiny wheel in it wouldn't turn. Now stir a cup of tea. The tea goes around, but there isn't a drop more of it. You can have either one without the other.",
      "The formulas are different too. The divergence takes the slope of each part along its own direction, and the curl takes the slope of each part along a different one.",
    ],
    fix: "Ask which question it is. Does more leave than enters? That's the divergence, a number. Would a tiny wheel turn? That's the curl, an arrow.",
    always: "Divergence: does it start here? Curl: does it turn here?",
  },
  {
    id: "nabla-is-an-arrow", habit: "limits", name: "Forgot that ∇ is an instruction",
    thinking: "∇ behaves like an arrow, and treating it that way nearly always works. So you treated it like any other arrow, one you can move around or cancel against itself.",
    why: [
      "Compare it with a square root sign. √9 is 3, but 9√ isn't anything yet, because it's waiting for a number. In the same way, ∇T is a field of arrows, but T∇ is still waiting for something to work on.",
      "Two hills show another trap. ∇ψ points up one hill and ∇φ points up the other, and those can be any two directions, even though both begin with ∇. And if two things behind ∇ both change from place to place, both changes count, just as the area of a rectangle grows when either side grows.",
    ],
    fix: "Ask what ∇ is working on. It works on everything behind it, and on nothing in front of it.",
    always: "What is ∇ working on? Everything behind it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it, but it's a step on the way. It feels like the answer because it took some work to get there.",
    why: [
      "The units give it away. A temperature slope is in degrees per centimeter, but how fast that slope changes is in degrees per square centimeter. And the watts through one square meter aren't yet the watts through a whole wall.",
      "Say two walls both let 10 W through each square meter. If one has 2 square meters and the other has 200, their heating bills won't be the same, so 10 can't be the answer for both.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers, but one of them ended up on the wrong side of the fraction. With five letters in a rule that happens easily, especially when you solve for one of them.",
    why: [
      "Make one number huge and see what happens. A wall as thick as a house should let hardly any heat through. If your formula gives more heat for a thicker wall, then a thick coat would be worse than a shirt.",
      "It's the same with a slope. 12 degrees over 4 cm is steep, and 12 degrees over 4 m is gentle, so you have to divide by the distance.",
    ],
    fix: "Say it in words first: if there's more of this, do I get more or less of that? Then see whether your formula does the same.",
    always: "Make one number huge, and see if the answer moves the right way.",
  },
  {
    id: "centimeters-left", habit: "units", name: "Left the centimeters in",
    thinking: "Walls are usually measured in centimeters, so that's the number you had in front of you. In the formula it looks as good as any other.",
    why: [
      "The number κ is in watts per meter and degree, so it has a meter built in. A thickness in centimeters doesn't fit with it.",
      "Take 1 square meter of foam, 10 cm thick, with 25 degrees between its sides. With 0.1 m you get 0.04 × 25 / 0.1 = 10 W, like a small lamp. If you put in 10 instead of 0.1, you get 0.1 W. Then a single candle, about 40 W, could heat a house with 400 square meters of wall.",
    ],
    fix: "Change every length to meters before you put it in the formula. 5 cm is 0.05 m, and 4 mm is 0.004 m.",
    always: "Meters first, then the formula.",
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
    spot: "Something flows through a tilted surface, like heat through a cut, light onto a panel or wind through a window, and you want to know how much gets through.",
    teach: [
      "Hold a sheet of paper so it faces the Sun, with a second sheet behind it as a screen. The shadow on the screen is as large as the paper, because every ray that's missing there was caught. Now tilt the first sheet, and its shadow gets narrower. The paper hasn't shrunk and the Sun hasn't faded, but the paper catches fewer rays.",
      "How many fewer? At a tilt of 60° the shadow is exactly half as wide, and at 90°, edge-on, there's only a line left. The fraction you keep is the cosine of the tilt: 1, then 0.5, then 0. So what goes through is flow × area × cos θ. You can think of it as the whole flow through the smaller shadow, or as a smaller part of the flow through the whole sheet. Both give the same number.",
      "Why do we measure the angle from the normal n? You can draw lines in every direction on a flat sheet, so \"the direction of the sheet\" doesn't tell you much. But only one line sticks straight out of it. Give that arrow a length of 1, and the rule gets short: the flow through each square meter is h · n, the part of h along n.",
    ],
    see: {
      demo: { plot: "hoopflow" },
      guess: "Wind of 6 m/s blows through a hoop of 2 square meters. When the hoop faces the wind, at 0°, 12 cubic meters go through each second. At 60° it's two thirds of the way to edge-on. Is only a third of the air left? Guess first, then read it off. After that, try 30°.",
      saw: "At 60° half the air still gets through, 6 cubic meters. At 30° it's 10.4, almost everything. So a small tilt costs you very little, and the last few degrees before 90° cost the most, which is just how a cosine behaves. Beyond 90° the number is negative, because now the wind comes in from the other side of the hoop.",
    },
    plan: [
      "Find the normal n of the surface, the arrow that sticks straight out of it.",
      "Find the angle between n and the flow. If you're given the angle to the surface itself, subtract it from 90° first.",
      "The flow through each square meter is h cos θ, which is the dot product h · n.",
      "If the question is about the whole surface, multiply by the area.",
      "Check it: facing the flow must give everything, and edge-on must give nothing.",
    ],
    say: {
      ask: "Why is it colder in winter, even though sunlight is just as strong as in summer?",
      points: ["In winter the Sun is low in the sky", "Its rays hit the level ground at a slant", "The same light is spread over two or three times as much ground", "So each square meter gets less"],
      model: "A square meter that faces the Sun gets nearly the same light in both seasons, but the ground doesn't face the Sun. In winter the rays come in low, far from the normal of the ground, so the light of one square meter gets spread over two or three. With the Sun 20° above the horizon, each square meter of ground gets only a third. The days are shorter too, and that adds to it.",
    },
    step: "The flow of heat",
    before: { lesson: "vectors", what: "the parts of an arrow, and what the dot product means" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [story, ask, unit, flows, areas, line, thing] = r.pick([
          [(S: number, A: number) => `Heat flows through a large block at ${S} joules a second for each square meter that faces the flow. Imagine a flat cut of ${num(A)} square meters inside the block.`, "How much heat goes through the cut each second?", "J/s", [40, 80, 120, 200, 300, 500], [0.2, 0.5, 2, 3, 4, 6], "flow of heat", "cut"],
          [(S: number, A: number) => `Sunlight brings ${num(S)} joules a second to each square meter that faces it. It falls on a flat solar panel of ${num(A)} square meters.`, "How much light does the panel catch each second?", "J/s", [600, 700, 800, 900, 1000], [1.5, 2, 5, 8, 20], "rays", "panel"],
          [(S: number, A: number) => `The wind blows at ${S} m/s through an open window of ${num(A)} square meters.`, "How many cubic meters of air come in each second?", "m³/s", [2, 3, 4, 5, 6, 8], [0.5, 0.8, 1.2, 1.5, 2], "wind", "window"],
          [(S: number, A: number) => `Water flows at ${S} m/s through a flat hoop of ${num(A)} square meters.`, "How many cubic meters of water go through the hoop each second?", "m³/s", [0.4, 0.5, 0.8, 1.5, 2], [0.1, 0.2, 0.25, 0.5], "stream", "hoop"],
        ] as const);
        const S: number = r.pick(flows), A: number = r.pick(areas), panel = thing === "panel", gets = (n: string) => (panel ? `catch ${n}` : `let ${n} through`), t = r.pick([20, 30, 40, 50, 60, 70, 75]), c = cosine(t), all = S * A, value = all * c;
        return {
          question: `${story(S, A)} The normal n of the ${thing} makes an angle of ${t}° with the ${line}. ${ask}`,
          ...asked(r, unit, `If it faced the ${line}, the ${thing} would ${gets(`${num(all)} ${unit}`)}. What fraction is left at ${t}°? cos ${t}° is ${num(c, 3)}.`,
            { value, why: `Only the part along n ${panel ? "counts" : "goes through"}: ${num(S)} × cos ${t}° × ${num(A)} = ${num(value)} ${unit}.` },
            [
              { value: all, why: `That's what the ${thing} would ${panel ? "catch" : "let through"} if it faced the ${line}. It's tilted, so it gets less.`, mistake: "whole-arrow", work: [`${num(S)} × ${num(A)} = ${num(all)} ${unit}`] },
              { value: all * sine(t), why: `You took the sine. That goes with an angle measured from the ${thing} itself, but this one is measured from its normal.`, mistake: "wrong-line-angle", work: [`${num(all)} × sin ${t}° = ${num(all * sine(t))} ${unit}`] },
              { value: all / c, why: `You divided by the cosine, which gives more than the ${num(all)} it would get facing the ${line}. Tilting can't increase it.`, mistake: "turned-over", work: [`${num(all)} / ${num(c, 4)} = ${num(all / c)} ${unit}`] },
              { value: S * c, why: `That's for one square meter, and the ${thing} has ${num(A)}.`, mistake: "stopped-early", work: [`${num(S)} × ${num(c, 4)} = ${num(S * c)}`] },
            ]),
          solution: [`If it faced the ${line}, the ${thing} would ${gets(`${num(S)} × ${num(A)} = ${num(all)} ${unit}`)}.`, `Its normal is ${t}° away from that, so only the fraction cos ${t}° = ${num(c, 4)} is left.`, `${num(all)} × ${num(c, 4)} = ${num(value)} ${unit}.`],
          sense: `That's ${t} of the 90 degrees to edge-on, and ${num(100 * c, 2)}% is left. ${t < 35 ? "A small tilt costs you little." : t < 55 ? "It's about halfway to edge-on, but well over half is left." : "Close to edge-on, the cosine falls quickly."}`,
          proof: () => S * A * caught(t),
        };
      }
      if (level === 2) {
        const e = r.pick([10, 15, 20, 25, 30, 35, 50, 55, 65]), kind = r.int(0, 2);
        if (kind === 0) {
          const level0 = r.chance(0.65), S = r.pick([500, 600, 700, 800, 900]), A = r.pick([2, 4, 6, 10, 12, 20]), share = level0 ? sine(e) : cosine(e), other = level0 ? cosine(e) : sine(e), all = S * A, value = all * share;
          const what = level0 ? `a flat, level roof of ${A} square meters` : `an upright wall of ${A} square meters that faces the side the light comes from`;
          return {
            question: `The Sun is ${e}° above the horizon. A square meter that faces it gets ${S} joules of light a second. How much light falls each second on ${what}?`,
            ...asked(r, "J/s", `Sketch the ${level0 ? "roof" : "wall"} and its normal n. What's the angle between n and the rays?`,
              { value, why: `The normal of the ${level0 ? `roof points straight up, so it's 90° − ${e}° = ${90 - e}°` : `wall is level, so it's ${e}°`} from the rays. ${num(all)} × ${num(share, 4)} = ${num(value)} J/s.` },
              [
                { value: all * other, why: level0 ? `The ${e}° are between the rays and the roof itself. The cosine needs the angle to its normal.` : `The normal of the wall is level, so the ${e}° are already the angle between it and the rays. That means you need the cosine, not the sine.`, mistake: "wrong-line-angle", work: [`${num(all)} × ${level0 ? "cos" : "sin"} ${e}° = ${num(all * other)} J/s`] },
                { value: all, why: `That's right only for a surface that directly faces the Sun.`, mistake: "whole-arrow", work: [`${S} × ${A} = ${num(all)} J/s`] },
                { value: S * share, why: `That's what falls on one square meter, and there are ${A} of them.`, mistake: "stopped-early", work: [`${S} × ${num(share, 4)} = ${num(S * share)}`] },
                { value: all / share, why: "You divided, but no tilt can bring in more light than facing the Sun does.", mistake: "turned-over", work: [`${num(all)} / ${num(share, 4)} = ${num(all / share)} J/s`] },
              ]),
            solution: [
              level0 ? "The normal n of a level roof points straight up." : "The normal n of a wall is level, and here it points toward the side the light comes from.",
              level0 ? `The rays come in ${e}° above the horizon, so the angle between them and the normal is 90° − ${e}° = ${90 - e}°.` : `The rays come in ${e}° above the horizon, so that's also the angle between them and n.`,
              `The fraction is cos ${level0 ? 90 - e : e}° = ${num(share, 4)}.`,
              `${S} × ${A} × ${num(share, 4)} = ${num(value)} J/s.`,
            ],
            sense: level0 ? "It fits at sunrise too: the Sun is at 0°, and a level roof gets nothing." : "It fits with the Sun straight overhead too: at 90° the light would just slide down along the wall.",
            proof: () => all * caught(level0 ? 90 - e : e),
          };
        }
        if (kind === 1) {
          const rain = r.pick([2, 4, 5, 8, 10, 15]), A = r.pick([20, 30, 40, 60, 80]), slope = r.pick([20, 25, 30, 35, 40, 50, 55]), c = cosine(slope), value = rain * A * c;
          return {
            question: `Rain falls straight down, ${rain} liters an hour on each square meter of level ground. One side of a roof has an area of ${A} square meters and slopes at ${slope}°. How many liters does it catch in an hour?`,
            ...asked(r, "L", "Which way does the normal of the sloping roof point, and what angle does it make with the falling rain?",
              { value, why: `Tilt a roof by ${slope}°, and its normal tilts by ${slope}° too. So the fraction is cos ${slope}°: ${num(rain * A)} × ${num(c, 4)} = ${num(value)} liters.` },
              [
                { value: rain * A * sine(slope), why: `With the sine, a level roof, at 0°, would catch nothing at all. The ${slope}° are also the angle between the rain and the normal of the roof.`, mistake: "wrong-line-angle", work: [`${num(rain * A)} × sin ${slope}° = ${num(rain * A * sine(slope))} L`] },
                { value: rain * A, why: `That would be right for a level roof of ${A} square meters. A sloping one covers less ground.`, mistake: "whole-arrow", work: [`${rain} × ${A} = ${num(rain * A)} L`] },
                { value: (rain * A) / c, why: "You divided by the cosine. But a sloping roof covers less ground than its own area, so it catches less.", mistake: "turned-over", work: [`${num(rain * A)} / ${num(c, 4)} = ${num((rain * A) / c)} L`] },
              ]),
            solution: ["The rain comes straight down, along the same line as the normal of a level roof.", `This roof is tilted by ${slope}°, and so is its normal. So the angle between the rain and the normal is ${slope}°.`, `The fraction is cos ${slope}° = ${num(c, 4)}, and ${rain} × ${A} × ${num(c, 4)} = ${num(value)} liters.`],
            sense: `The roof covers ${num(A * c)} square meters of ground, and each of them would have gotten ${rain} liters.`,
            proof: () => rain * A * caught(slope),
          };
        }
        const S = r.pick([800, 900, 1000]), P = r.pick([400, 600, 1000, 1500, 2000, 3000]), t = r.pick([25, 30, 35, 40, 50, 55, 60]), c = cosine(t), A = P / (S * c);
        return {
          question: `Sunlight brings ${num(S)} joules a second to each square meter that faces it. A solar panel is fixed in place, with its normal ${t}° away from the rays. How large does it have to be to catch ${num(P)} joules of light a second?`,
          ...asked(r, "m²", "How much does one square meter of this tilted panel catch?",
            { value: A, why: `One square meter catches ${num(S)} × cos ${t}° = ${num(S * c, 4)} J/s, and ${num(P)} / ${num(S * c, 4)} = ${num(A)} m².` },
            [
              { value: P / S, why: "That's enough only if the panel faces the Sun. This one is tilted, so each square meter catches less.", mistake: "whole-arrow", work: [`${num(P)} / ${num(S)} = ${num(P / S)} m²`] },
              { value: (P * c) / S, why: "A tilted panel has to be larger, not smaller. The cosine ended up on the wrong side.", mistake: "turned-over", work: [`${num(P)} × ${num(c, 4)} / ${num(S)} = ${num((P * c) / S)} m²`] },
              { value: P / (S * sine(t)), why: `The ${t}° are measured from the normal, so the fraction is the cosine.`, mistake: "wrong-line-angle", work: [`${num(P)} / (${num(S)} × sin ${t}°) = ${num(P / (S * sine(t)))} m²`] },
            ]),
          solution: [`Each square meter of the panel catches only the part along its normal: ${num(S)} × cos ${t}° = ${num(S)} × ${num(c, 4)} = ${num(S * c, 4)} J/s.`, `We need ${num(P)} J/s in all.`, `${num(P)} / ${num(S * c, 4)} = ${num(A)} m².`],
          sense: `If it faced the Sun, it would need ${num(P / S)} m². The tilt makes that ${num(1 / c)} times as large.`,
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
          question: `${flow} with ${letter} = ${arrow(H)}, in ${factor === 10 ? "joules a second for each square meter" : "meters per second"}. The numbers are the parts along x, y and z. A ${surface} of ${num(A)} square meters is at right angles to the arrow ${arrow(N)}. ${ask}`,
          ...asked(r, unit, `The normal n must have length 1. How long is the arrow ${arrow(N)}?`,
            { value: big, why: `The normal of length 1 is ${arrow(N)} / ${long}. So ${letter} · n = ${num(through * factor)} / ${long} = ${num((through * factor) / long, 4)}, and times ${num(A)} m² that's ${num(big)} ${unit}.` },
            [
              { value: through * factor * A, why: `The arrow ${arrow(N)} has length ${long}. The normal n needs length 1, so you still have to divide by ${long}.`, mistake: "stopped-early", work: [`${H.map((n, i) => `${p(n)} × ${p(N[i])}`).join(" + ")} = ${num(through * factor)}`, `${num(through * factor)} × ${num(A)} = ${num(through * factor * A)} ${unit}`] },
              { value: size(H) * A, why: `You used the whole length of ${letter}, but only its part along the normal goes through.`, mistake: "whole-arrow", work: [`√(${H.map((n) => `${num(Math.abs(n))}²`).join(" + ")}) = ${num(size(H), 4)}`, `${num(size(H), 4)} × ${num(A)} = ${num(size(H) * A)} ${unit}`] },
              { value: (dot(straight, N.map(Math.abs) as unknown as V) * A) / long, why: "A minus sign got lost. A part that points against n takes something away.", mistake: "lost-sign", work: [`${H.map((n, i) => `${num(Math.abs(n))} × ${Math.abs(N[i])}`).join(" + ")} = ${num(dot(straight, N.map(Math.abs) as unknown as V))}`, `divided by ${long}, times ${num(A)}: ${num((dot(straight, N.map(Math.abs) as unknown as V) * A) / long)} ${unit}`] },
              { value: (through * factor) / long, why: `That goes through one square meter, and the ${surface} has ${num(A)}.`, mistake: "stopped-early", work: [`${num(through * factor)} / ${long} = ${num((through * factor) / long)}`] },
            ]),
          solution: [
            `The arrow ${arrow(N)} points along the normal, but its length is √(${N.map((n) => `${Math.abs(n)}²`).join(" + ")}) = ${long}. So n = ${arrow(N)} / ${long}.`,
            `Take the dot product with ${arrow(N)}: ${H.map((n, i) => `${p(n)} × ${p(N[i])}`).join(" + ")} = ${num(through * factor)}.`,
            `Divide by ${long}: ${letter} · n = ${num((through * factor) / long, 4)} for each square meter.`,
            `Multiply by the area: ${num((through * factor) / long, 4)} × ${num(A)} = ${num(big)} ${unit}.`,
          ],
          sense: `The whole length of ${letter} is ${num(size(H))}, so at most ${num(size(H) * A)} could go through ${num(A)} m². We got less, as we should.`,
          // Only lengths, no products of parts: the rule of cosines in the triangle of the flow and n.
          proof: () => { const n = N.map((q) => q / long); return ((size(H) ** 2 + 1 - Math.hypot(H[0] - n[0], H[1] - n[1], H[2] - n[2]) ** 2) / 2) * A; },
        };
      }
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([0.1, 0.2, 0.5]), left = r.pick([10, 20, 30, 40, 50, 60]), below = r.pick([10, 20, 30, 40, 50, 70]), L = r.pick([2, 3, 4]), value = (left * b + below * a) / c;
      const [w, tall, slant] = [a * k, b * k, c * k], total = (left * tall + below * w) * L;
      return {
        question: `A long beam has a right triangle as its cross section. The bottom is ${num(w)} m wide, the upright left side is ${num(tall)} m high, and the slanted side is ${num(slant)} m long. The beam is ${L} m long. A steady, even flow of heat passes through it, so nothing gets warmer. Each second ${left} joules enter through each square meter of the left side, and ${below} through each square meter of the bottom. How much leaves through each square meter of the slanted side each second?`,
        ...asked(r, "J/s", "Whatever goes in has to come out through the slanted side. First find all the heat that enters each second.",
          { value, why: `In all, ${num(left * tall * L)} + ${num(below * w * L)} = ${num(total)} J/s go in, and they leave through ${num(slant)} × ${L} = ${num(slant * L)} m². That's ${num(value)} J/s for each square meter.` },
          [
            { value: Math.hypot(left, below), why: "That's the length of the whole flow arrow. It would be right only if the slanted side faced the flow exactly.", mistake: "whole-arrow", work: [`√(${left}² + ${below}²) = ${num(Math.hypot(left, below))}`] },
            { value: left + below, why: "Those are amounts per square meter, for two different sides. Multiply each by the area of its own side first, then add.", mistake: "added-plainly", work: [`${left} + ${below} = ${left + below}`] },
            { value: (left * b) / c, why: "You counted only the heat from the left, but more comes in through the bottom.", mistake: "left-part-out", work: [`${left} × ${num(tall)} / ${num(slant)} = ${num((left * b) / c)}`] },
            { value: total, why: "That's all the heat that passes in a second. The question is about one square meter of the slanted side.", mistake: "stopped-early", work: [`${num(left * tall * L)} + ${num(below * w * L)} = ${num(total)}`] },
          ], 1),
        solution: [
          `The left side has an area of ${num(tall)} × ${L} = ${num(tall * L)} m², so ${left} × ${num(tall * L)} = ${num(left * tall * L)} J/s enter there.`,
          `The bottom has an area of ${num(w)} × ${L} = ${num(w * L)} m², so ${below} × ${num(w * L)} = ${num(below * w * L)} J/s enter there.`,
          `Nothing gets warmer, so all ${num(total)} J/s leave through the slanted side. The two ends lie along the flow, so nothing goes through them.`,
          `The slanted side has an area of ${num(slant)} × ${L} = ${num(slant * L)} m², and ${num(total)} / ${num(slant * L)} = ${num(value)} J/s for each square meter.`,
        ],
        sense: `This is h · n with h = (${left}, ${below}) and n = (${b}, ${a}) / ${c}. Just keeping track of the heat leads to the same rule.`,
        proof: () => Math.hypot(left, below) * Math.cos(Math.atan2(below, left) - Math.atan2(a, b)),
      };
    },
  },
  {
    id: "dot-and-cross", name: "A dot makes a number, a cross an arrow",
    spot: "You're given the parts of two or three arrows, and you need a dot product, a cross product, an area or a volume, or something about right angles.",
    teach: [
      "Lay two pencils on graph paper with their ends together. There are two things you can ask about them. How much do they point the same way? And how much area do they span? The dot product answers the first question, and the cross product answers the second.",
      "Take A = (3, 0) and B = (1, 2). A is 3 long, and B reaches 1 along A, so the dot product is 3 × 1 = 3. Now look at the parallelogram with sides A and B. Its base is 3 and its height is 2, so its area is 6. If you turn B until it lies along A, the dot product gets as large as it can and the area closes up. At a right angle, the area is largest and the dot product is zero.",
      "This tells you which letters to pair. To see how much the arrows agree, x goes with x and y with y: 3 × 1 + 0 × 2 = 3. To get an area, x has to go with y: 3 × 2 − 0 × 1 = 6. The minus sign makes the area zero when both arrows lie along the same line. For (3, 0) and (2, 0) it's 3 × 0 − 0 × 2 = 0.",
      "In space, an area also faces in some direction. That's why the cross product is an arrow: it's at right angles to the area, and its length is the size of the area.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "Torque is the size of a cross product, the arm r times the push F. The curve shows it for every angle between the two. Set 30 N and 0.8 m, and read it off at 90° and at 30°. Does a third of the angle give you a third of the torque?",
      saw: "At 90° it's 24 N·m, and at 30° it's 12, which is half and not a third. That's because the area between two arrows goes with the sine of the angle. At 0° and at 180° there's nothing left, since two arrows along the same line span no area.",
    },
    plan: [
      "Do you need a number or an arrow? The dot makes a number, and the cross makes an arrow.",
      "Dot: pair matching letters, Ax Bx + Ay By + Az Bz.",
      "Cross: for each part use the other two letters, going around x, y, z, x. The z part is Ax By − Ay Bx.",
      "Put parentheses around negative numbers.",
      "To check a cross product, take its dot product with A and with B. Both must be zero.",
    ],
    say: {
      ask: "One arrow is 3 long and another is 4 long. What can their dot product be, and how long can their cross product be?",
      points: ["Both depend on the angle between them", "The dot product is between −12 and 12", "The length of the cross product is between 0 and 12", "When one is large, the other is small"],
      model: "It depends on the angle. If they point the same way, the dot product is 12 and the cross product is zero, because there's no area between them. If they're at right angles, the dot product is 0 and the cross product is 12 long, the area of a 3 by 4 rectangle. If they point in opposite directions, you get −12, and again no area.",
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
            question: work ? `A force F = ${arrow(A)} newtons pushes a bead along a straight wire, and the bead moves by s = ${arrow(B)} meters. The work is F · s. How many joules is that?` : `Two arrows are A = ${arrow(A)} and B = ${arrow(B)}. What is A · B?`,
            right: { text: num(value), value, why: `Pair matching letters and add: ${chain(pieces)} = ${num(value)}.` },
            wrong: [
              { text: arrow(pieces), value: arrow(pieces), why: "The three products are right. But a dot product is a single number, so you still have to add them.", mistake: "number-or-arrow", work: [`(${A.map((n, i) => `${p(n)} × ${p(B[i])}`).join(", ")})`] },
              { text: num(plain), value: plain, why: "A minus sign got lost. If one part points against the other, that piece is negative.", mistake: "lost-sign", work: [`${pieces.map((n) => num(Math.abs(n))).join(" + ")} = ${num(plain)}`] },
              { text: num(A[0] * B[1] - A[1] * B[0]), value: A[0] * B[1] - A[1] * B[0], why: "You paired x with y and subtracted. That's the z part of the cross product.", mistake: "wrong-pairs", work: [`${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(A[0] * B[1] - A[1] * B[0])}`] },
              { text: num(pieces[0]), value: pieces[0], why: "That's only the x piece. The y and z pieces count too.", mistake: "left-part-out" },
            ],
            solution: [`In a dot product, matching letters go together: ${a}x with ${b}x, ${a}y with ${b}y, ${a}z with ${b}z.`, `${each(A, B)} = ${chain(pieces)} = ${num(value)}.`],
            sense: value > 0 ? "It's positive, so the two arrows point more or less the same way." : value < 0 ? "It's negative, so the two arrows point more or less in opposite directions." : "Zero means that they're at right angles.",
            // Lengths only: how much longer or shorter the third side is than at a right angle.
            proof: () => Math.round((size(A) ** 2 + size(B) ** 2 - Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) ** 2) / 2),
          };
        }
        const A: V = [r.not(-5, 6, [0]), r.int(-5, 6), 0], B: V = [r.int(-5, 6), r.not(-5, 6, [0]), 0], value = cross(A, B)[2], one = A[0] * B[1], two = A[1] * B[0];
        if (value === 0 || two === 0) return null;
        return {
          question: `Two arrows lie flat on a table, A = ${arrow(A)} and B = ${arrow(B)}. Their cross product A × B is at right angles to the table. What is its z part?`,
          ...asked(r, "", "For the z part, x goes with y: Ax By − Ay Bx.", { value, why: `Ax By − Ay Bx = ${num(one)} − ${p(two)} = ${num(value)}.` }, [
            { value: one + two, why: "There's a minus sign between the two pieces. Without it, even two arrows along the same line would span an area.", mistake: "lost-sign", work: [`${num(one)} + ${p(two)} = ${num(one + two)}`] },
            { value: dot(A, B), why: "You paired x with x and y with y. That's the dot product, which tells you how much the arrows agree.", mistake: "wrong-pairs", work: [`${p(A[0])} × ${p(B[0])} + ${p(A[1])} × ${p(B[1])} = ${num(dot(A, B))}`] },
            { value: -value, why: "You started with B. The order matters, because from B to A the fingers of your right hand curl the other way.", mistake: "lost-sign", work: [`${num(two)} − ${p(one)} = ${num(-value)}`] },
            { value: one, why: "That's only the first piece. You still have to subtract Ay Bx.", mistake: "left-part-out", work: [`${p(A[0])} × ${p(B[1])} = ${num(one)}`] },
          ], 0.35),
          solution: ["For the z part you need only x and y, paired crosswise: x of A with y of B, and y of A with x of B.", `Ax By = ${p(A[0])} × ${p(B[1])} = ${num(one)}, and Ay Bx = ${p(A[1])} × ${p(B[0])} = ${num(two)}.`, `The difference is ${num(one)} − ${p(two)} = ${num(value)}.`],
          sense: `The parallelogram with these sides has an area of ${num(Math.abs(value))}. The sign tells you that A × B points ${value > 0 ? "up" : "down"} from the table.`,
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
            right: { text, value: text, why: "Each part is made of the other two letters, and the result is at right angles to both arrows." },
            wrong: [
              { text: arrow(middle), value: arrow(middle), why: "The y part has the wrong sign. Go around x, y, z, x: after y comes z, then x. So it's Az Bx − Ax Bz.", mistake: "lost-sign", work: [`Ax Bz − Az Bx = ${num(-C[1])}`] },
              { text: arrow(pieces), value: arrow(pieces), why: "You multiplied matching letters. That's how the dot product starts, and there you'd also add them up.", mistake: "wrong-pairs", work: [`(${A.map((n, i) => `${p(n)} × ${p(B[i])}`).join(", ")})`] },
              { text: arrow(plusAll), value: arrow(plusAll), why: "In each part you have to subtract the second piece, not add it.", mistake: "lost-sign", work: [`Ay Bz + Az By = ${num(plusAll[0])}`] },
            ],
            solution: [
              `x part: Ay Bz − Az By = ${p(A[1])} × ${p(B[2])} − ${p(A[2])} × ${p(B[1])} = ${num(C[0])}.`,
              `y part: Az Bx − Ax Bz = ${p(A[2])} × ${p(B[0])} − ${p(A[0])} × ${p(B[2])} = ${num(C[1])}.`,
              `z part: Ax By − Ay Bx = ${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(C[2])}.`,
              `So A × B = ${text}.`,
            ],
            sense: `Check it with dot products. With A you get ${chain(A.map((n, i) => n * C[i]))} = 0, and with B you get ${chain(B.map((n, i) => n * C[i]))} = 0, so it's at right angles to both.`,
            // The claimed arrow is tried out: square to both, as long as the area is large, and right-handed.
            proof: () => (dot(A, C) === 0 && dot(B, C) === 0 && Math.abs(dot(C, C) - (dot(A, A) * dot(B, B) - dot(A, B) ** 2)) < 1e-6 && A[0] * (B[1] * C[2] - B[2] * C[1]) - B[0] * (A[1] * C[2] - A[2] * C[1]) + C[0] * (A[1] * B[2] - A[2] * B[1]) > 0 ? text : "it does not fit"),
          };
        }
        if (r.chance(0.6)) {
          // A forest stays below a million square meters, so that every number can be written out.
          const k = r.pick([1, 10, 10, 100]), [far, side] = k === 100 ? [8, 5] : [12, 6], A: V = [r.int(3, far) * k, r.int(-3, side) * k, 0], B: V = [r.int(-3, side) * k, r.int(3, far) * k, 0], full = cross(A, B)[2], value = full / 2, who = r.pick(PEOPLE);
          if (full <= 0 || dot(A, B) === 0) return null;
          const [a, b, c] = [size(A), size(B), Math.hypot(A[0] - B[0], A[1] - B[1])], thing = k === 1 ? r.pick(["flower bed", "lawn", "patio"]) : k === 10 ? "field" : "patch of forest";
          return {
            question: `${who} measures a ${thing} in the shape of a triangle. From one corner, one side leads to a point ${num(A[0])} m east and ${num(A[1])} m north, and another side leads to a point ${num(B[0])} m east and ${num(B[1])} m north.${A[1] < 0 || B[0] < 0 ? " (Negative means west or south.)" : ""} What is its area?`,
            ...asked(r, "m²", "The cross product of two sides is the area of a parallelogram, and the triangle is half of it.",
              { value, why: `The cross product of the sides is ${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)}. The triangle is half of that, ${num(value)} m².` },
              [
                { value: full, why: "That's the parallelogram with these two sides. The triangle is only half of it.", mistake: "stopped-early", work: [`${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)} m²`] },
                { value: (a * b) / 2, why: "You multiplied the full lengths. That works only when the two sides are at right angles.", mistake: "whole-arrow", work: [`${num(a, 4)} × ${num(b, 4)} / 2 = ${num((a * b) / 2)} m²`] },
                { value: Math.abs(dot(A, B)) / 2, why: "That comes from the dot product, which tells you how much the sides agree. For an area you need the cross product.", mistake: "wrong-pairs", work: [`${num(A[0] * B[0])} ${plus(A[1] * B[1])} = ${num(dot(A, B))}`, `half of it is ${num(Math.abs(dot(A, B)) / 2)}`] },
                { value: (A[0] * B[1] + A[1] * B[0]) / 2, why: "You have to subtract the second piece, not add it.", mistake: "lost-sign", work: [`${num(A[0] * B[1])} + ${p(A[1] * B[0])} = ${num(A[0] * B[1] + A[1] * B[0])}`] },
              ].filter((w) => w.value > 0)),
            solution: [
              `The two sides are arrows, A = (${num(A[0])}, ${num(A[1])}) and B = (${num(B[0])}, ${num(B[1])}).`,
              `Their cross product is Ax By − Ay Bx = ${num(A[0] * B[1])} − ${p(A[1] * B[0])} = ${num(full)}. That's the area of the parallelogram, in square meters.`,
              `The triangle is half of that, ${num(value)} m².`,
            ],
            sense: `The sides are ${num(a)} m and ${num(b)} m long. If they were at right angles, the area would be ${num((a * b) / 2)} m², and at any other angle it's less.`,
            proof: () => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); },
          };
        }
        const A: V = [r.not(-5, 5, [0]), r.not(-5, 5, [0]), r.pick([1, 2, 4, 5])], [d, e] = [r.not(-5, 5, [0]), r.not(-5, 5, [0])], rest = A[0] * d + A[1] * e, value = -rest / A[2];
        if (rest === 0) return null;
        const story = r.pick([["Two steel rods have to be welded together at a right angle. Their directions are", "The rods"], ["Two edges of a machine part must be at right angles. They run along", "The edges"], ["A straight tunnel has to be at right angles to another one. Their directions are", "The tunnels"]] as const);
        return {
          question: `${story[0]} A = ${arrow(A)} and B = (${num(d)}, ${num(e)}, t). What must t be?`,
          ...asked(r, "", "At a right angle the dot product is zero.", { value, why: `A · B = ${num(A[0] * d)} ${plus(A[1] * e)} + ${A[2] === 1 ? "" : A[2]}t must be zero, so t = ${num(value)}.` }, [
            { value: -value, why: "The pieces must cancel, so the last one needs the opposite sign from the first two together.", mistake: "lost-sign", work: [`${num(rest)} / ${A[2]} = ${num(-value)}`] },
            { value: -rest, why: `That's what the last piece, ${A[2]} × t, has to be. Divide it by ${A[2]}.`, mistake: "stopped-early", work: [`${A[2]} × t = ${num(-rest)}`] },
            { value: (-A[0] * d) / A[2], why: "You left out the y piece. All three together must add up to zero.", mistake: "left-part-out", work: [`${num(A[0] * d)} + ${A[2] === 1 ? "" : A[2]}t = 0`] },
            { value: (A[2] * d) / A[0], why: "That makes the x and z parts match, as if the arrows pointed the same way. We want a right angle.", mistake: "wrong-pairs", work: [`t / ${A[2]} = ${num(d)} / ${p(A[0])}`] },
          ], 0.4),
          solution: ["Two arrows are at right angles when their dot product is zero.", `${p(A[0])} × ${p(d)} + ${p(A[1])} × ${p(e)} + ${A[2]} × t = ${num(rest)} + ${A[2]} × t.`, `This must be 0, so ${A[2]} × t = ${num(-rest)} and t = ${num(value)}.`],
          sense: `${story[1]} don't have to touch. The parts alone tell you whether the directions are at right angles.`,
          // By Pythagoras: at a right angle the squares of the sides add up.
          proof: () => solve((t) => size([A[0] + d, A[1] + e, A[2] + t]) ** 2 - size(A) ** 2 - size([d, e, t]) ** 2, -60, 60),
        };
      }
      const A: V = [r.int(1, 5), r.int(-2, 2), r.int(-2, 3)], B: V = [r.int(-2, 2), r.int(1, 5), r.int(-2, 3)], C = cross(A, B);
      if (C.some((n) => n === 0) || dot(A, B) === 0) return null;
      if (r.chance(0.45)) {
        const value = size(C), [thing, tell] = r.pick([["shed roof", "x points east, y north and z up"], ["solar panel", "x points east, y north and z up"], ["ramp for skaters", "z points up"], ["glass roof over a terrace", "x points along the wall, y away from it and z up"]] as const);
        return {
          question: `A ${thing} is a flat parallelogram. From one corner its edges are A = ${arrow(A)} and B = ${arrow(B)}, in meters, where ${tell}. What is its area?`,
          ...asked(r, "m²", "The area is the length of A × B, which has three parts.",
            { value, why: `A × B = ${arrow(C)}, and its length is √${num(dot(C, C))} = ${num(value)} m².` },
            [
              { value: Math.abs(C[2]), why: "That's only the z part, which is the area of its shadow when the Sun is straight overhead. The parallelogram itself is larger.", mistake: "left-part-out", work: [`Ax By − Ay Bx = ${num(C[2])}`] },
              { value: size(A) * size(B), why: "You multiplied the lengths of the edges. That works only if they're at right angles.", mistake: "whole-arrow", work: [`${num(size(A), 4)} × ${num(size(B), 4)} = ${num(size(A) * size(B))} m²`] },
              { value: C.reduce<number>((s, n) => s + Math.abs(n), 0), why: "The three parts of A × B are at right angles, so you add their squares, not the parts themselves.", mistake: "added-plainly", work: [`${C.map((n) => Math.abs(n)).join(" + ")} = ${C.reduce<number>((s, n) => s + Math.abs(n), 0)}`] },
              { value: dot(C, C), why: "That's the square of the area. You still need to take the root.", mistake: "stopped-early", work: [`${C.map((n) => `${Math.abs(n)}²`).join(" + ")} = ${num(dot(C, C))}`] },
            ], 1),
          solution: [`The area is the length of A × B, so we first work out its three parts.`, `x part: ${p(A[1])} × ${p(B[2])} − ${p(A[2])} × ${p(B[1])} = ${num(C[0])}. y part: ${p(A[2])} × ${p(B[0])} − ${p(A[0])} × ${p(B[2])} = ${num(C[1])}. z part: ${p(A[0])} × ${p(B[1])} − ${p(A[1])} × ${p(B[0])} = ${num(C[2])}.`, `For the length of ${arrow(C)}, add the squares: ${C.map((n) => `${Math.abs(n)}²`).join(" + ")} = ${num(dot(C, C))}. The root is ${num(value)}.`, `So the area is ${num(value)} m².`],
          sense: `Its edges are ${num(size(A))} m and ${num(size(B))} m long, so the area can't be more than ${num(size(A) * size(B))} m².`,
          proof: () => Math.sqrt(dot(A, A) * dot(B, B) - dot(A, B) ** 2),
        };
      }
      const v: V = [r.int(-3, 5), r.int(-3, 5), r.int(-2, 5)], through = dot(v, C), value = Math.abs(through), speed = size(v), wide = size(C);
      if (value < 3 || v.filter((n) => n !== 0).length < 2) return null;
      const [flow, thing] = r.pick([["The wind blows", "sail"], ["The wind blows", "fishing net hung up to dry"], ["Water flows steadily", "net under water"], ["The wind blows", "insect net over a terrace"]] as const), pieces = v.map((n, i) => n * C[i]), all = pieces.reduce((s, n) => s + Math.abs(n), 0);
      return {
        question: `${thing.startsWith("i") ? "An" : "A"} ${thing} is a flat parallelogram. From one corner its edges are A = ${arrow(A)} and B = ${arrow(B)}, in meters. ${flow} with v = ${arrow(v)} m/s. How many cubic meters ${thing === "sail" ? "come against it" : "go through it"} each second?`,
        ...asked(r, "m³/s", "A × B points along the normal, and its length is the area. So it's n and the area in one.",
          { value, why: `A × B = ${arrow(C)} gives you the normal and the area at once. v · (A × B) = ${chain(pieces)} = ${num(through)}, so it's ${num(value)} m³ a second.` },
          [
            { value: speed * wide, why: "You used the whole speed. The flow doesn't come straight at the surface, so only the part along the normal counts.", mistake: "whole-arrow", work: [`${num(speed, 4)} m/s × ${num(wide, 4)} m² = ${num(speed * wide)}`] },
            { value: all, why: "A minus sign got lost. A part that runs against the normal takes something away.", mistake: "lost-sign", work: [`${pieces.map((n) => num(Math.abs(n))).join(" + ")} = ${num(all)}`] },
            { value: wide, why: `That's the area, in square meters. How much passes also depends on the speed.`, mistake: "stopped-early", work: [`√${num(dot(C, C))} = ${num(wide)} m²`] },
            { value: value / wide, why: "That's the speed straight through, or what passes each square meter. You still have to multiply by the area.", mistake: "stopped-early", work: [`${num(value)} / ${num(wide, 4)} = ${num(value / wide)} m/s`] },
          ], 1),
        solution: [
          `What passes each second is v · n times the area. The arrow A × B points along the normal and its length is the area, so it already is n times the area.`,
          `A × B = ${arrow(C)}.`,
          `v · (A × B) = ${each(v, C)} = ${num(through)}.`,
          `${through < 0 ? "The minus sign only tells you that the flow goes against the direction of A × B. " : ""}So ${num(value)} cubic meters pass each second.`,
        ],
        sense: "What passes in one second fills a slanted box with edges A, B and v, and this number is its volume.",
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
    spot: "The question is how a value changes from place to place: a slope, the rise for a step in some direction, the steepest way up, or a place that's level.",
    teach: [
      "Tilt a table so that it rises 3 cm for each meter along its long side and 4 cm for each meter across. An ant goes one meter along and then one meter across, so it climbs 3 + 4 = 7 cm. The climbs for the pieces of a walk always add up like this, each with its sign.",
      "But how steep is the table? Let the ant walk exactly one meter in any direction it likes. Along the table it climbs 3 cm, and across it climbs 4. If it goes 0.6 m along and 0.8 m across, which is one meter in a straight line, it climbs 0.6 × 3 + 0.8 × 4 = 5. Try other directions, and you'll never get more than 5.",
      "Now draw an arrow with parts 3 and 4. It's 5 long, and it points exactly along that best walk. This is the gradient. It's made of the slopes, it points in the steepest direction up, and its length tells you how steep that is. A marble would roll the opposite way. If the ant walks at right angles to the arrow, 4 along for every 3 back across, it stays level: 4 × 3 − 3 × 4 = 0.",
      "A hill isn't flat like a table, but a small enough patch of it is. At the very top that patch is level, so the arrow there has length zero, no matter how high the hill is.",
    ],
    see: {
      demo: { plot: "slopeway" },
      guess: "Set a rise of 6 m for 100 m to the east and −8 m for 100 m to the north, so the ground falls toward the north. In which direction is the climb steepest, and how much is it? And in which direction could you push a stroller without climbing at all?",
      saw: "The steepest climb is 10 m in 100 m, not 6 + 8, and it's at 307°, between east and south. It leans south because the ground falls to the north, so going the other way is a climb. The curve crosses zero at 37° and at 217°, each at a right angle to the steepest direction.",
    },
    plan: [
      "Write down the slope along each axis with its sign. A slope is the change divided by the distance.",
      "For a particular step, take slope × distance for each direction, then add.",
      "For the steepest slope, take the root of the sum of the squares. The direction is that of the arrow made of the slopes.",
      "For the slope in some other direction, take the dot product of ∇T with an arrow of length 1 in that direction.",
      "Check that going uphill comes out positive.",
    ],
    say: {
      ask: "A friend says, \"The gradient is largest at the top of the mountain, because that's the highest point.\" What do you answer?",
      points: ["The gradient tells you how the height changes, not how high you are", "At the top, no direction leads up", "So the gradient there is zero", "It's largest where the side of the mountain is steepest"],
      model: "The gradient doesn't tell you how high you are. It tells you which way is up and how steep it is. At the very top there's no way up to point to, so the arrow has shrunk to nothing. It's longest on the steepest part of the side, wherever that is. A high plain can have no gradient at all, and a low dike can have a large one.",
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
            [(c: string, d: string) => `In a lake in summer, the water gets ${c} degrees colder over a depth of ${d} m.`, [3, 5, 6, 8, 9, 10], [2, 4, 5, 6], "°/m", "m", "temperature", 0.5, 3],
            [(c: string, d: string) => `A road climbs ${c} m, and on the map it's ${d} m long.`, [12, 18, 30, 45, 60], [150, 200, 300, 400, 600], "m per m", "m", "height", 0.02, 0.2],
            [(c: string, d: string) => `In a mine, the rock is ${c} degrees warmer ${d} m farther down.`, [6, 9, 12, 15, 30], [200, 300, 400, 500, 600], "°/m", "m", "temperature", 0.01, 0.05],
          ] as const);
          const c: number = r.pick(change), d: number = r.pick(over), value = c / d;
          if (Math.abs(value - 1) < 0.1 || value < gentle || value > steep) return null;
          return {
            question: `${tell(num(c), num(d))} How large is the gradient of the ${plain} there, ignoring the sign?`,
            right: { value, why: `Divide the change by the distance: ${num(c)} / ${num(d)} = ${num(value)} ${unit}.` },
            wrong: [
              { value: d / c, why: "You divided the wrong way around. A larger change over the same distance has to be steeper.", mistake: "turned-over", work: [`${num(d)} / ${num(c)} = ${num(d / c)}`] },
              { value: c * d, why: "You multiplied. But the same change over a longer distance is gentler, not steeper.", mistake: "turned-over", work: [`${num(c)} × ${num(d)} = ${num(c * d)}`] },
              { value: c, why: `That's the change over all ${num(d)} ${wide}. The gradient is the change for each single ${wide}.`, mistake: "stopped-early", work: [`${num(c)} in all`] },
            ],
            typed: { unit, hint: "How much does it change for each unit of distance?" },
            solution: ["A gradient tells you how much the value changes for each unit of distance.", `${num(c)} spread over ${num(d)} ${wide} is ${num(c)} / ${num(d)} = ${num(value)} for each ${wide}.`],
            sense: `To check, go ${num(d)} ${wide} at ${num(value)} for each ${wide}, and you're back to the whole change of ${num(c)}.`,
            proof: () => solve((s) => { let sum = 0; for (let i = 0; i < 100; i++) sum += (s * d) / 100; return sum - c; }, 0, 1000),
          };
        }
        const [place, unit, a0, b0] = r.pick([["On the floor of a hall, the temperature changes by", "°", 0.5, 0.2], ["On a hillside, the height of the ground changes by", "m", 0.1, 0.2], ["In a warehouse with a cold corner, the temperature changes by", "°", 0.3, 0.4], ["In a wide valley, the height of the ground changes by", "m", 0.02, 0.01]] as const);
        const a = r.not(-3, 3, [0]) * a0, b = r.not(-3, 3, [0]) * b0, x = r.int(2, 12), y = r.int(2, 12), one = a * x, two = b * y, value = one + two;
        if (Math.abs(value) < 0.05 || (unit === "°" && Math.abs(one) + Math.abs(two) > 12)) return null;
        return {
          question: `${place} ${num(a)}${unit === "°" ? "°" : " m"} for each meter east and by ${num(b)}${unit === "°" ? "°" : " m"} for each meter north. You go ${x} m east and ${y} m north. ${unit === "°" ? "How much has the temperature changed" : "How much has your height changed"} by the end? (Negative means ${unit === "°" ? "colder" : "lower"}.)`,
          ...asked(r, unit, "Take slope times distance for each direction, each with its sign. Then add.", { value, why: `${p(a)} × ${x} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} × ${y} = ${num(one)} ${plus(two)} = ${num(value)}${unit === "°" ? "°" : " m"}.` }, [
            { value: Math.abs(one) + Math.abs(two), why: "A minus sign got lost. Where the slope is negative, the value goes down.", mistake: "lost-sign", work: [`${num(Math.abs(one))} + ${num(Math.abs(two))} = ${num(Math.abs(one) + Math.abs(two))}`] },
            { value: one, why: "That's only the eastward part. It keeps changing while you go north.", mistake: "left-part-out", work: [`${p(a)} × ${x} = ${num(one)}`] },
            { value: two, why: "That's only the northward part. Going east changed it too.", mistake: "left-part-out", work: [`${p(b)} × ${y} = ${num(two)}`] },
            { value: a + b, why: "Those are the slopes, for just one meter in each direction. You went farther than that.", mistake: "stopped-early", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`] },
          ]),
          solution: [`East: ${p(a)} × ${x} = ${num(one)}.`, `North: ${p(b)} × ${y} = ${num(two)}.`, `Together ${num(one)} ${plus(two)} = ${num(value)}.`],
          sense: "If you go north first and then east, you get to the same spot with the same result.",
          // Meter by meter, and north first this time.
          proof: () => { let t = 0; for (let q = 0; q < y; q++) t += b; for (let q = 0; q < x; q++) t += a; return t; },
        };
      }
      const [i, j, k] = r.pick(TRIPLES), si = r.sign(), sj = r.sign();
      if (level === 2) {
        if (r.chance(0.5)) {
          const f = r.pick([0.1, 0.2, 0.5, 1]), a = i * f * si, b = j * f * sj, value = k * f, place = r.int(0, 2);
          if (place === 0 && value < 5) return null;
          const [tell, unit] = ([[`On a hillside the ground ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))} m for each 100 m east, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))} m for each 100 m north.`, "m per 100 m"], [`In a metal plate the temperature ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))}° for each centimeter to the right, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))}° for each centimeter up the plate.`, "°/cm"], [`In the sea the amount of salt in a cubic meter ${a < 0 ? "falls" : "rises"} by ${num(Math.abs(a))} g for each kilometer east, and ${b < 0 ? "falls" : "rises"} by ${num(Math.abs(b))} g for each kilometer north.`, "g/m³ per km"]] as const)[place];
          return {
            question: `${tell} How large is the slope in the steepest direction?`,
            right: { value, why: `The two slopes are the parts of an arrow, at right angles: √(${num(Math.abs(a))}² + ${num(Math.abs(b))}²) = ${num(value)} ${unit}.` },
            wrong: [
              { value: Math.abs(a) + Math.abs(b), why: "You added the slopes. That's the change if you go one unit in each direction, but the straight line to that spot is longer than one unit.", mistake: "added-plainly", work: [`${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`] },
              { value: Math.max(Math.abs(a), Math.abs(b)), why: "That's the steeper of the two axes. There's a direction between them that's steeper still.", mistake: "left-part-out" },
              { value: Math.abs(Math.abs(a) - Math.abs(b)), why: "You subtracted one from the other. But they're at right angles, so neither can cancel the other.", mistake: "added-plainly", work: [`${num(Math.max(Math.abs(a), Math.abs(b)))} − ${num(Math.min(Math.abs(a), Math.abs(b)))} = ${num(Math.abs(Math.abs(a) - Math.abs(b)))}`] },
              { value: value * value, why: "That's the square of the slope. You still need to take the root.", mistake: "stopped-early", work: [`${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value)}`] },
            ],
            typed: { unit, hint: "The two slopes are the parts of an arrow. How long is it?" },
            solution: ["The two slopes are the parts of the gradient, and they're at right angles.", `The signs only decide which way it points. For the length, ${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value)}.`, `The root is ${num(value)}, and that's the slope in the steepest direction.`],
            sense: `It's more than either slope alone, and less than the two added together.`,
            // Try out every direction.
            proof: () => { let best = 0; for (let d = 0; d < 7200; d++) best = Math.max(best, a * cosine(d / 20) + b * sine(d / 20)); return best; },
          };
        }
        const g: V = [r.not(-6, 6, [0]) / 10, r.not(-6, 6, [0]) / 10, r.pick([-2, -1.5, -1, 1, 1.5, 2])], s: V = [r.int(2, 10), r.int(2, 10), r.pick([0.5, 1, 1.5, 2])], T = r.pick([14, 16, 18, 20, 22]), parts = g.map((n, q) => n * s[q]), rise = parts.reduce((x, y) => x + y, 0), value = T + rise;
        if (Math.abs(rise) < 1 || g.every((n) => n > 0) || value < 3) return null;
        const [who, room] = r.pick([["A fly", "greenhouse"], ["A moth", "stable"], ["A bee", "hall full of flowers"], ["A small drone", "warehouse"]] as const), go = (n: number) => `${n < 0 ? "falls" : "rises"} ${num(Math.abs(n))}°`;
        return {
          question: `In a ${room} the temperature ${go(g[0])} for each meter east, ${go(g[1])} for each meter north and ${go(g[2])} for each meter up. ${who} starts where it's ${T}° and goes ${s[0]} m east, ${s[1]} m north and ${num(s[2])} m up. How warm is it there?`,
          right: { value, why: `The changes are ${num(parts[0])}, ${num(parts[1])} and ${num(parts[2])}, or ${num(rise)} together. So it's ${T} ${plus(rise)} = ${num(value)}°.` },
          wrong: [
            { value: Math.abs(rise), why: `That's the size of the change along the way, but it was ${T}° at the start.`, mistake: "stopped-early", work: [`${chain(parts)} = ${num(rise)}`] },
            { value: T + parts.reduce((x, y) => x + Math.abs(y), 0), why: "A minus sign got lost. Where the temperature falls, you have to subtract the change.", mistake: "lost-sign", work: [`${T} + ${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(T + parts.reduce((x, y) => x + Math.abs(y), 0))}`] },
            { value: T + parts[0] + parts[1], why: `The ${num(s[2])} m up are missing. They don't look like much, but the slope is steepest in that direction.`, mistake: "left-part-out", work: [`${T} ${plus(parts[0])} ${plus(parts[1])} = ${num(T + parts[0] + parts[1])}`] },
            { value: T + g[0] + g[1] + g[2], why: "You added the slopes for one meter each. Multiply each one by the distance in that direction.", mistake: "stopped-early", work: [`${T} ${plus(g[0])} ${plus(g[1])} ${plus(g[2])}`] },
          ],
          typed: { unit: "°", hint: "Take slope times distance for each of the three directions. Then add all of that to the temperature at the start." },
          solution: [`East: ${p(g[0])} × ${s[0]} = ${num(parts[0])}. North: ${p(g[1])} × ${s[1]} = ${num(parts[1])}. Up: ${p(g[2])} × ${num(s[2])} = ${num(parts[2])}.`, `In all, the temperature changes by ${chain(parts)} = ${deg(rise)}.`, `It was ${T}° at the start, so now it's ${T} ${plus(rise)} = ${num(value)}°.`],
          sense: "The route doesn't matter. Going up first and then sideways gets you to the same temperature.",
          // Straight there in many small steps, reading the thermometer all the time.
          proof: () => { let t: number = T; for (let q = 0; q < 1000; q++) t += dot(g, s) / 1000; return t; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([1, 2, 0.5]), a = i * f * si, b = j * f * sj, [x, y, c] = r.pick(TRIPLES.filter((t) => t[2] < 14)), value = (a * x + b * y) / c;
        if (Math.abs(value) < 0.3 || Math.abs(value) > 0.97 * k * f) return null;
        return {
          question: `The ground on a hillside rises by ${num(a)} m for each 100 m east and by ${num(b)} m for each 100 m north. (Negative means it falls.) A path runs in a straight line, ${x} parts east for every ${y} parts north. How much does the path climb in 100 m?`,
          ...asked(r, "m", "Make an arrow of length 1 along the path, and take its dot product with the gradient.", { value, why: `Along the path n = (${x}, ${y}) / ${c}, so the climb is (${p(a)} × ${x} + ${p(b)} × ${y}) / ${c} = ${num(value)} m.` }, [
            { value: k * f, why: "That's the steepest climb, the whole length of the gradient. The path goes in another direction, so it gets only part of it.", mistake: "whole-arrow", work: [`√(${num(Math.abs(a))}² + ${num(Math.abs(b))}²) = ${num(k * f)}`] },
            { value: a * x + b * y, why: `The arrow (${x}, ${y}) is ${c} long. To get the climb in 100 m, you have to shorten it to length 1.`, mistake: "stopped-early", work: [`${p(a)} × ${x} + ${p(b)} × ${y} = ${num(a * x + b * y)}`] },
            { value: a + b, why: "That would be for 100 m east and then 100 m north. The path is only 100 m in all.", mistake: "added-plainly", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`] },
            { value: (Math.abs(a) * x + Math.abs(b) * y) / c, why: "A minus sign got lost. Where the ground falls, the slope is negative.", mistake: "lost-sign", work: [`(${num(Math.abs(a))} × ${x} + ${num(Math.abs(b))} × ${y}) / ${c} = ${num((Math.abs(a) * x + Math.abs(b) * y) / c)}`] },
          ]),
          solution: [`Going ${x} east and ${y} north takes you √(${x}² + ${y}²) = ${c} in all. So 100 m along the path takes you ${x}/${c} of 100 m east and ${y}/${c} of 100 m north.`, `A full 100 m east would lift you ${num(a)} m, and 100 m north ${num(b)} m. You get only a fraction of each, ${p(a)} × ${x} / ${c} and ${p(b)} × ${y} / ${c}.`, `Together (${num(a * x)} ${plus(b * y)}) / ${c} = ${num(a * x + b * y)} / ${c} = ${num(value)} m.`],
          sense: `No path here can climb more than ${num(k * f)} m in 100 m, the length of the gradient.${value < 0 ? " This one goes down." : ""}`,
          proof: () => k * f * Math.cos(Math.atan2(b, a) - Math.atan2(y, x)),
        };
      }
      if (kind === 1) {
        const q = r.pick([1, 2, 3]), m = r.not(-3, 3, [0]), n = r.pick([1, 2, 3]), x = r.int(1, 4), y = r.int(1, 4), T0 = r.pick([10, 20, 30]), T = (u: number, w: number) => T0 + q * u * u + m * u * w - n * w * w;
        const gx = 2 * q * x + m * y, gy = m * x - 2 * n * y, value = Math.hypot(gx, gy);
        if (gx === 0 || gy === 0 || T(x, y) <= 0) return null;
        return {
          question: `The temperature in a plate is T = ${T0} + ${terms([q, "x²"], [m, "x y"], [-n, "y²"])} degrees, with x and y in centimeters. How steep is it at the point x = ${x}, y = ${y}, in the steepest direction?`,
          right: { value, why: `At that point ∂T/∂x = ${num(gx)} and ∂T/∂y = ${num(gy)}. The arrow with these parts is √(${Math.abs(gx)}² + ${Math.abs(gy)}²) = ${num(value)} long.` },
          wrong: [
            { value: T(x, y), why: "You put x and y into T itself. That tells you how warm it is there, not how fast it changes.", mistake: "value-for-slope", work: [`T = ${num(T(x, y))}°`] },
            { value: Math.abs(gx) + Math.abs(gy), why: "The two slopes are at right angles, so square them, add, and take the root.", mistake: "added-plainly", work: [`${Math.abs(gx)} + ${Math.abs(gy)} = ${Math.abs(gx) + Math.abs(gy)}`] },
            { value: Math.abs(gx), why: "That's only the slope along x. The temperature changes along y as well.", mistake: "left-part-out", work: [`∂T/∂x = ${terms([2 * q, "x"], [m, "y"])} = ${num(gx)}`] },
            { value: value * value, why: "That's the square of the slope. You still need to take the root.", mistake: "stopped-early", work: [`${Math.abs(gx)}² + ${Math.abs(gy)}² = ${num(value * value)}`] },
          ],
          typed: { unit: "°/cm", hint: "Start with ∂T/∂x, holding y still like a plain number. Then find ∂T/∂y, holding x still." },
          solution: [`Hold y still. Then ∂T/∂x = ${terms([2 * q, "x"], [m, "y"])}, and at this point it's ${chain([2 * q * x, m * y])} = ${num(gx)}.`, `Hold x still. Then ∂T/∂y = ${terms([m, "x"], [-2 * n, "y"])}, and at this point it's ${chain([m * x, -2 * n * y])} = ${num(gy)}.`, `These are the two parts of the gradient. Its length is √(${Math.abs(gx)}² + ${Math.abs(gy)}²) = ${num(value)} °/cm.`],
          sense: `The ${T0} in front doesn't matter. Making the whole plate warmer by the same amount doesn't make it any steeper.`,
          proof: () => { let best = 0; for (let d = 0; d < 3600; d++) { const [c, s] = [0.001 * cosine(d / 10), 0.001 * sine(d / 10)]; best = Math.max(best, (T(x + c, y + s) - T(x - c, y - s)) / 0.002); } return best; },
        };
      }
      const top = r.pick([2, 3, 4, 5, 6, 8, 10]), q = r.pick([1, 2, 3, 4, 5]), low = r.pick([0, 10, 20, 50]), b = 2 * q * top, [what, unit, letter] = r.pick([["The height of a ridge along its length, in meters, is", "hundreds of meters", "h"], ["The temperature along a rod, in degrees, is", "centimeters", "T"], ["The electric potential along a line, in volts, is", "millimeters", "φ"]] as const), peak = low + q * top * top;
      return {
        question: `${what} ${letter} = ${low ? `${low} + ` : ""}${terms([b, "x"], [-q, "x²"])}, with x in ${unit}. At which x is the slope zero?`,
        right: { value: top, why: `The slope is ${terms([b, ""], [-2 * q, "x"])}. It's zero where ${terms([2 * q, "x"])} = ${num(b)}, so at x = ${top}.` },
        wrong: [
          { value: peak, why: `That's the value of ${letter} at the top. The question is where the top is.`, mistake: "value-for-slope", work: [`${letter} = ${num(peak)} at x = ${top}`] },
          { value: b / q, why: `That's where ${terms([b, "x"], [-q, "x²"])} itself gets back to zero${low ? "" : ", down at the foot"}. A slope of zero isn't the same as a value of zero.`, mistake: "value-for-slope", work: [`${terms([b, "x"])} = ${terms([q, "x²"])}`, `x = ${num(b / q)}`] },
          { value: b, why: `That's the slope at x = 0. Farther along, it gets smaller.`, mistake: "left-part-out", work: [`slope = ${num(b)}`] },
        ],
        typed: { unit: "", hint: `Write down the slope. The slope of x² is 2x.` },
        solution: [`The slope of ${terms([b, "x"])} is ${num(b)}, and the slope of ${terms([q, "x²"])} is ${terms([2 * q, "x"])}. A plain number in front has no slope.`, `So along x the slope is ${terms([b, ""], [-2 * q, "x"])}.`, `It's zero when ${terms([2 * q, "x"])} = ${num(b)}, at x = ${num(b)} / ${num(2 * q)} = ${top}.`],
        sense: `Before that point the slope is positive and the curve goes up, and after it the slope is negative and it goes down. So this is the top, where ${letter} is ${num(peak)}.`,
        // Walk along and remember the highest place.
        proof: () => { let [at, best] = [0, -Infinity]; for (let n = 0; n <= 4000; n++) { const x = (n * 3 * top) / 4000, h = low + b * x - q * x * x; if (h > best) [at, best] = [x, h]; } return at; },
      };
    },
  },
  {
    id: "heat-downhill", name: "Heat runs down the slope",
    spot: "Heat goes through a wall, a window or a layer, and you know κ, an area, a thickness or temperatures. Or you're asked which way the heat flows.",
    teach: [
      "In a cool room, touch a wooden table and then its metal leg. They're both at the same temperature, but the metal feels much colder. Your hand is warmer than either one, so heat leaves it, and the metal carries that heat away far more easily. That's what κ measures: how well a material conducts heat.",
      "What drives the heat isn't how hot something is, but how steeply the temperature falls. Twenty degrees over 2 cm is 10 degrees per centimeter. The same twenty degrees over 20 cm is only 1 degree per centimeter, so you get a tenth of the heat. A thick coat doesn't make any warmth. It just makes the slope gentler.",
      "Now with numbers. The slope in degrees per meter, times κ, is the heat through each square meter. With κ = 0.04 and 20 degrees over 0.1 m, the slope is 200, and 0.04 × 200 = 8 W. So a wall of 10 square meters lets 80 W through.",
      "What if there are two layers, one behind the other? The same heat has to cross both, or it would pile up between them. So κ times the slope is the same in both, and the layer with the small κ must have the steep slope. If one κ is much smaller and the layers are about equally thick, nearly all of the temperature drop is in that layer.",
    ],
    see: {
      demo: { plot: "wallheat" },
      guess: "Set the temperature outside to −10 °C and the foam to 5 cm, and read off the heat through each square meter. Now make the foam twice as thick, 10 cm. Will exactly half of the heat be left?",
      saw: "It falls from 17.0 to 9.4 W, a little more than half. The foam alone would let half as much through as before, but the bricks hold back some heat too, and they haven't gotten any thicker. Compare the two slopes: 2.69 degrees per centimeter in the foam, and only 0.16 in the brick.",
    },
    plan: [
      "Find the hot side. The heat flows away from it, against ∇T.",
      "Change the thickness to meters, because κ is per meter.",
      "The slope is the temperature difference divided by the thickness.",
      "κ × slope is the heat through one square meter. Multiply by the area to get all of it.",
      "With two layers, the same heat crosses both. Write down the drop in each one, and add the drops.",
    ],
    say: {
      ask: "Why does a wool blanket keep you warm, even though it doesn't make any heat? And would it keep ice cold too?",
      points: ["Heat goes from hot to cold, down the slope of the temperature", "The blanket makes that slope gentler, and wool has a small κ", "So less heat leaves your body each second", "Around ice, it slows down the heat coming in"],
      model: "My body makes the heat, and it flows toward the cold room. The blanket spreads the temperature drop over a thicker layer of a material that hardly conducts heat, so much less of it leaves each second. It works the same way in the other direction. Around ice, it slows down the heat coming in from the warm room, so the ice lasts longer.",
    },
    step: "How heat flows through a wall",
    make: (r, level): Made | null => {
      const WALLS = [["brick wall", 0.6, [10, 12, 15, 20], [0.1, 0.2, 0.3], [5, 8, 10, 15, 20]], ["foam wall of a cold store", 0.035, [20, 30, 40, 60], [0.08, 0.1, 0.15, 0.2], [20, 25, 30, 40]], ["wooden wall of a hut", 0.15, [10, 20, 30], [0.05, 0.08, 0.1], [10, 15, 20, 25]], ["sheet of ice on a pond", 2.2, [50, 100, 200], [0.05, 0.1, 0.2, 0.4], [2, 4, 5, 10]], ["glass wall of a fish tank", 0.8, [0.5, 1, 1.5], [0.01, 0.012, 0.015], [0.5, 1, 2]], ["steel plate of a boiler", 50, [0.4, 0.5, 1], [0.01, 0.02], [2, 3, 4, 5]], ["copper plate under a pan", 400, [0.03, 0.04, 0.05], [0.002, 0.003, 0.004], [0.2, 0.3, 0.5]]] as const;
      const [thing, k, areas, thick, drops] = r.pick(WALLS), A: number = r.pick(areas), d: number = r.pick(thick), dT: number = r.pick(drops), J = (k * A * dT) / d;
      /** Lets the heat run for a second and counts it slice by slice through the layer. */
      const through = (drop: number) => { let sum = 0; for (let q = 0; q < 200; q++) sum += (k * A * (drop / 200)) / (d / 200); return sum / 200; };
      if (level === 1) {
        if (r.chance(0.3)) {
          const [bar, K] = r.pick([["copper bar", 400], ["steel rod", 50], ["aluminum bar", 240], ["glass rod", 0.8]] as const), s = r.pick([5, 10, 20, 50, 80]) * r.sign(), value = -K * s;
          return {
            question: `In a ${bar} with κ = ${K}, the temperature ${s > 0 ? "rises" : "falls"} toward the right by ${Math.abs(s)} degrees per meter. Take the direction to the right as positive. What is the flow of heat, in watts per square meter?`,
            right: { text: num(value), value, why: `h = −κ × slope = −${K} × ${p(s)} = ${num(value)}. The heat flows to the ${s > 0 ? "left" : "right"}, where it's colder.` },
            wrong: [
              { text: num(-value), value: -value, why: `The size is right, but this heat would flow to the ${s > 0 ? "right" : "left"}, toward the hot end.`, mistake: "heat-uphill", work: [`${K} × ${p(s)} = ${num(-value)}`] },
              { text: num(-s), value: -s, why: "That's the slope, turned around. The material counts too, so multiply by κ.", mistake: "stopped-early" },
              { text: num(-s / K), value: -s / K, why: "You divided by κ. But a material that conducts heat better must have more flow, not less.", mistake: "turned-over", work: [`${num(Math.abs(s))} / ${K} = ${num(Math.abs(s) / K)}`] },
            ],
            solution: [`The slope is ${deg(s)} per meter, so the gradient points to the ${s > 0 ? "right" : "left"}, toward the hot end.`, `Heat goes the other way: h = −κ × slope = −${K} × ${p(s)} = ${num(value)} W per square meter.`],
            sense: "To check, just look at the two ends: the heat has to flow from the hot one to the cold one.",
            proof: () => { const [left, right] = [100, 100 + s * 0.5]; return ((left - right) / 0.5) * K; },
          };
        }
        return {
          question: `A ${thing} has an area of ${many(A, "square meter")} and is ${num(d)} m thick. One side is ${num(dT)} ${dT === 1 ? "degree" : "degrees"} warmer than the other. With κ = ${k} W per meter and degree, how much heat goes through each second?`,
          right: { value: J, why: `J = κ A (T₂ − T₁) / d = ${k} × ${num(A)} × ${num(dT)} / ${num(d)} = ${num(J)} W.` },
          wrong: [
            { value: k * A * dT * d, why: "You multiplied by the thickness. But a thicker layer must let less heat through.", mistake: "turned-over", work: [`${k} × ${num(A)} × ${num(dT)} × ${num(d)} = ${num(k * A * dT * d)} W`] },
            { value: J / A, why: `That's the heat through one square meter, and the area is ${num(A)}.`, mistake: "stopped-early", work: [`${k} × ${num(dT)} / ${num(d)} = ${num(J / A)} W`] },
            { value: (A * dT) / d, why: "You left out the material. Copper and wool of the same size don't let the same amount of heat through.", mistake: "left-part-out", work: [`${num(A)} × ${num(dT)} / ${num(d)} = ${num((A * dT) / d)}`] },
            { value: k * A * dT, why: "You left out the thickness. The same temperature difference over a longer distance drives less heat.", mistake: "left-part-out", work: [`${k} × ${num(A)} × ${num(dT)} = ${num(k * A * dT)}`] },
          ],
          typed: { unit: "W", hint: "Start with the slope of the temperature, in degrees per meter. Then multiply by κ, and by the area." },
          solution: [`The slope is ${num(dT)} / ${num(d)} = ${deg(dT / d)} per meter.`, `The heat through each square meter is κ × slope = ${k} × ${num(dT / d)} = ${num(J / A)} W.`, `For ${many(A, "square meter")} that makes ${num(J)} W.`],
          sense: J > 3500 ? `An electric kettle uses about 2,000 W, so that's as much as ${num(J / 2000, 2)} kettles. Metals and large thin layers let heat through very easily.` : J > 1500 ? "That's about what an electric kettle uses." : J < 105 ? "A person at rest gives off about 100 W, so it's no more than somebody sitting there." : `A person at rest gives off about 100 W, so that's like ${num(J / 100, 2)} people.`,
          proof: () => through(dT),
        };
      }
      if (level === 2) {
        if (k < 1 && r.chance(0.55)) {
          const allowed = round(J, 2), need = (k * A * dT) / allowed, cm = need * 100;
          return {
            question: `A ${thing} will have an area of ${many(A, "square meter")}, with κ = ${k} W per meter and degree. One side is ${num(dT)} ${dT === 1 ? "degree" : "degrees"} warmer than the other. At most ${num(allowed)} W may get through. How thick does it have to be, in centimeters?`,
            right: { value: cm, why: `d = κ A (T₂ − T₁) / J = ${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m, which is ${num(cm)} cm.` },
            wrong: [
              { value: need, why: "Your thickness is right, but it's in meters. The question asks for centimeters.", mistake: "stopped-early", work: [`${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m`] },
              { value: (100 * allowed) / (k * A * dT), why: "Your fraction is upside down. If less heat may get through, it has to be thicker, not thinner.", mistake: "turned-over", work: [`${num(allowed)} / (${k} × ${num(A)} × ${num(dT)}) = ${num(allowed / (k * A * dT))}`] },
              { value: cm / A, why: "You left out the area. A large wall lets more heat through, so it has to be thicker.", mistake: "left-part-out", work: [`${k} × ${num(dT)} / ${num(allowed)} = ${num(need / A)} m`] },
            ],
            typed: { unit: "cm", hint: "Start from J = κ A (T₂ − T₁) / d and solve for d. It comes out in meters." },
            solution: [`Multiply J = κ A (T₂ − T₁) / d by d and divide by J: d = κ A (T₂ − T₁) / J.`, `d = ${k} × ${num(A)} × ${num(dT)} / ${num(allowed)} = ${num(need)} m.`, `That's ${num(cm)} cm.`],
            sense: "If it were half as thick, twice the heat would get through.",
            proof: () => 100 * solve((w) => allowed - (k * A * dT) / w, 1e-4, 10),
          };
        }
        const K = r.pick([0.03, 0.04, 0.05, 0.15, 0.2, 0.3, 0.6, 0.8, 1.5, 2]), plate = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]), cm = r.pick([1, 2, 3, 4, 5]), warm = r.pick([5, 10, 15, 20, 25, 30]), heat = (K * plate * warm) / (cm / 100);
        if (heat < 2 || round(heat, 3) !== round(heat, 9)) return null;
        return {
          question: `To find out how well a new material conducts heat, somebody makes a test plate of ${plate} square meters, ${cm} cm thick. With ${warm} degrees between its two sides, ${num(heat)} joules go through each second. What is κ?`,
          right: { value: K, why: `κ = J d / (A (T₂ − T₁)) = ${num(heat)} × ${cm / 100} / (${plate} × ${warm}) = ${K} W per meter and degree.` },
          wrong: [
            { value: K * 100, why: "You left the thickness in centimeters, but κ is per meter.", mistake: "centimeters-left", work: [`${num(heat)} × ${cm} / (${plate} × ${warm}) = ${num(K * 100)}`] },
            { value: K * plate, why: "You left out the area. A large plate lets more heat through, even if the material is the same.", mistake: "left-part-out", work: [`${num(heat)} × ${cm / 100} / ${warm} = ${num(K * plate)}`] },
            { value: heat / ((plate * warm * cm) / 100), why: "The thickness belongs on top of the fraction. If this much heat gets through a thick plate, the material must be a good conductor.", mistake: "turned-over", work: [`${num(heat)} / (${plate} × ${warm} × ${cm / 100}) = ${num(heat / ((plate * warm * cm) / 100))}`] },
            { value: heat / plate, why: "That's the heat for a whole square meter. Now divide it by the slope of the temperature.", mistake: "stopped-early", work: [`${num(heat)} / ${plate} = ${num(heat / plate)}`] },
          ],
          typed: { unit: "W/(m·°C)", hint: "Take the heat for one square meter, and divide it by the slope in degrees per meter." },
          solution: [`One square meter would let ${num(heat)} / ${plate} = ${num(heat / plate)} W through.`, `${cm} cm is ${cm / 100} m, so the slope is ${warm} / ${cm / 100} = ${deg(warm / (cm / 100))} per meter.`, `κ is the first divided by the second: ${num(heat / plate)} / ${num(warm / (cm / 100))} = ${K}.`],
          sense: K <= 0.05 ? "Such a small κ belongs to something like foam or wool, full of tiny pockets of air." : "That's between foam, about 0.04, and metals, above 10.",
          proof: () => solve((q) => ((q * warm) / (cm / 100)) * plate - heat, 0, 1000),
        };
      }
      if (r.chance(0.25)) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] < 14)), [plate, K] = r.pick([["copper", 400], ["aluminum", 240], ["steel", 50]] as const), sx = r.sign(), sy = r.sign(), h = [-K * a * sx, -K * b * sy], text = arrow(h);
        const go = (n: number) => `${n > 0 ? "rises" : "falls"} by ${Math.abs(n)} degrees`;
        return {
          question: `In ${plate === "aluminum" ? "an" : "a"} ${plate} plate with κ = ${K}, the temperature ${go(a * sx)} for each meter to the right and ${go(b * sy)} for each meter up. What is the flow of heat h, in watts per square meter? Give its parts to the right and up.`,
          right: { text, value: text, why: `h = −κ ∇T, and ∇T = ${arrow([a * sx, b * sy])}. Multiply both parts by ${K} and turn them around.` },
          wrong: [
            { text: arrow([-h[0], -h[1]]), value: arrow([-h[0], -h[1]]), why: "This arrow points toward the hotter side, but heat goes the other way.", mistake: "heat-uphill", work: [`${K} × ${arrow([a * sx, b * sy])}`] },
            { text: num(K * c), value: K * c, why: "That's how strong the flow is, the length of the arrow. But the flow of heat also has a direction.", mistake: "number-or-arrow", work: [`√(${a}² + ${b}²) = ${c}`, `${K} × ${c} = ${num(K * c)}`] },
            { text: arrow([h[0], -h[1]]), value: arrow([h[0], -h[1]]), why: "You turned one part around but not the other. The minus sign applies to the whole arrow.", mistake: "lost-sign" },
          ],
          solution: [`The two slopes are the parts of the gradient: ∇T = ${arrow([a * sx, b * sy])} degrees per meter.`, `h = −κ ∇T, so each part is multiplied by −${K}.`, `h = ${text}. That's ${num(K * c)} W per square meter, straight down the slope.`],
          sense: "You can check one part at a time. If it gets warmer to the right, the heat has to go left.",
          // Let heat run between two points close together, in each of the two directions.
          proof: () => { const T = (x: number, y: number) => 50 + a * sx * x + b * sy * y; return arrow([K * (T(0, 0) - T(1, 0)), K * (T(0, 0) - T(0, 1))]); },
        };
      }
      const [first, k1, d1, second, k2, d2] = r.pick([["brick", 0.6, 24, "foam", 0.04, 8], ["brick", 0.6, 12, "wool", 0.04, 10], ["wood", 0.15, 3, "foam", 0.03, 6], ["concrete", 1.5, 15, "cork", 0.05, 5], ["stone", 2, 40, "wood", 0.16, 4], ["plaster", 0.5, 2, "wool", 0.04, 8]] as const);
      const inside = r.pick([18, 20, 21, 22, 24]), out = r.pick([-15, -10, -5, 0, 2, 5]), flip = r.chance(0.4), [m1, K1, w1, m2, K2, w2] = flip ? [second, k2, d2, first, k1, d1] : [first, k1, d1, second, k2, d2];
      const [r1, r2] = [w1 / 100 / K1, w2 / 100 / K2], all = inside - out, h = all / (r1 + r2), joint = inside - h * r1;
      const two = (x: number) => num(Math.round(x * 100) / 100), high = r1 > r2 ? m1 : m2;
      const tell = `The wall of a room has ${num(w1)} cm of ${m1} (κ = ${K1}) on the inside and ${num(w2)} cm of ${m2} (κ = ${K2}) on the outside. Its inner surface is at ${inside} °C and its outer surface at ${num(out)} °C.`;
      const proof = () => solve((T) => ((inside - T) * K1) / w1 - ((T - out) * K2) / w2, out, inside);
      if (r.chance(0.5)) return {
        question: `${tell} How warm is it where the two layers meet?`,
        right: { text: `${two(joint)} °C`, value: joint, why: `The same ${num(h)} W cross each square meter of both layers. In the ${m1}, that takes ${two(h * r1)} of the ${all} degrees.` },
        wrong: [
          { text: `${two(inside - h * r2)} °C`, value: inside - h * r2, why: `You gave the large drop to the wrong layer. The ${high} holds the heat back more, so it needs the larger drop.`, mistake: "turned-over", work: [`drop in the ${m1}: ${two(h * r2)}`] },
          { text: `${num((inside + out) / 2)} °C`, value: (inside + out) / 2, why: "Halfway would be right if both layers held the heat back equally well, but these two don't.", mistake: "left-part-out", work: [`(${inside} ${plus(out)}) / 2 = ${num((inside + out) / 2)}`] },
          { text: `${two(inside - (all * w1) / (w1 + w2))} °C`, value: inside - (all * w1) / (w1 + w2), why: "You split the drop by thickness alone, as if the slope were the same in both layers. But the slope is steeper where κ is smaller.", mistake: "left-part-out", work: [`${all} × ${num(w1)} / ${num(w1 + w2)} = ${num((all * w1) / (w1 + w2))}`] },
        ],
        solution: [
          `The same heat h crosses each square meter of both layers. The drop in a layer is h × thickness / κ.`,
          `In the ${m1}: h × ${num(w1 / 100)} / ${K1} = ${num(r1, 4)} × h. In the ${m2}: h × ${num(w2 / 100)} / ${K2} = ${num(r2, 4)} × h.`,
          `The two drops add up to ${all} degrees, so h = ${all} / ${num(r1 + r2, 4)} = ${num(h, 5)} W per square meter.`,
          `The drop in the ${m1} is ${num(r1, 4)} × ${num(h, 5)} = ${two(h * r1)} degrees, so where the layers meet it's ${inside} − ${two(h * r1)} = ${two(joint)} °C.`,
        ],
        sense: `That's between ${num(out)} and ${inside} °C, and the larger part of the drop is in the ${high}.`,
        proof,
      };
      return {
        question: `${tell} How much heat goes through each square meter each second?`,
        right: { value: h, why: `For each watt, the layers take ${num(r1, 4)} and ${deg(r2, 4)}, or ${num(r1 + r2, 4)} together. And ${all} / ${num(r1 + r2, 4)} = ${num(h)} W.` },
        wrong: [
          { value: all / r2, why: `You left out the ${m1}. It holds back some heat too, so less gets through.`, mistake: "left-part-out", work: [`${K2} × ${all} / ${num(w2 / 100)} = ${num(all / r2)} W`] },
          { value: all / r1, why: `You left out the ${m2}. It holds back some heat too, so less gets through.`, mistake: "left-part-out", work: [`${K1} × ${all} / ${num(w1 / 100)} = ${num(all / r1)} W`] },
          { value: all / r1 + all / r2, why: "You added the heat of both layers, as if they were two ways out side by side. But they're one behind the other, so the second layer must make it less.", mistake: "turned-over", work: [`${num(all / r1)} + ${num(all / r2)} = ${num(all / r1 + all / r2)} W`] },
        ],
        typed: { unit: "W", hint: "The same heat h crosses both layers. In each one the temperature drops by h × thickness / κ, and the two drops add up to the whole difference." },
        solution: [
          "The same heat h crosses each square meter of both layers, or it would pile up between them.",
          `Since h = κ × drop / thickness, the drop is h × thickness / κ. In the ${m1} that's ${num(r1, 4)} × h, and in the ${m2} it's ${num(r2, 4)} × h.`,
          `Together they make ${inside} − ${p(out)} = ${all} degrees, so h = ${all} / ${num(r1 + r2, 4)} = ${num(h)} W.`,
        ],
        sense: `The ${high} alone would let ${num(all / Math.max(r1, r2))} W through. With a second layer it's less, as it should be.`,
        proof: () => ((inside - proof()) * K1) / (w1 / 100),
      };
    },
  },
  {
    id: "what-starts-here", name: "How much starts here",
    spot: "You're asked for the divergence: whether a flow has a source at some place, how strong it is, or what must be true if nothing starts there.",
    teach: [
      "Think of a long road. At one bridge 20 cars pass each minute, and at the next bridge, farther along, 25 cars. This goes on all day. Then 5 cars a minute must be coming onto the road between the bridges, whether you can see the side street or not. That's the whole idea of the divergence: compare what goes out at the far end with what comes in at the near end.",
      "In space, a small box has three pairs of sides. For each pair, ask one question: does the part of the flow in this direction grow as I go in this direction? So we follow vx along x, vy along y and vz along z. If vx is larger higher up, that doesn't matter here. It's larger on both the left and the right side of the box, so the extra flow that comes in also goes out.",
      "Then add the three slopes, which may cancel. If you press honey between two plates, it closes in from above and below, with −2, and runs off to the sides, with 1 and 1. The sum is 0, because no honey is being made.",
      "Watch out for arrows that fan out. Even if they're all the same length, more leaves a patch through its long outer edge than enters through the short inner one.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Circling first and put the ring anywhere. Water rushes through it on all sides. How much more leaves than enters? Then choose Spreading and put the ring far out, where all the arrows seem to run straight through it.",
      saw: "For Circling, the flow out is 0. Whatever comes in on one side goes out on another, however wild it looks. For Spreading it's 2 for each unit of area, wherever you put the ring. The arrows on the far side are only a little longer and fan out only a little, but that little bit is exactly what counts.",
    },
    plan: [
      "Take the slope of vx along x. Terms with only y or z don't change along x.",
      "Do the same for vy along y and vz along z.",
      "Add the three numbers, each with its sign. The result is a number, not an arrow.",
      "If you're given a place, put it in at the end.",
      "Say what it means. If it's positive, something starts there, and if it's negative, something ends there or gets packed closer.",
    ],
    say: {
      ask: "A river runs faster where it gets narrow, so the speed changes. Does water start there?",
      points: ["Along the river the speed grows, so this slope is positive", "At the same time the water closes in from the sides, so that slope is negative", "The two cancel", "The divergence counts all the directions together"],
      model: "No. The water gets faster along the river, and by itself that would mean more leaves than enters. But the banks also get closer, so the water moves in from both sides, and that slope is negative. Water can hardly be squeezed, so the two cancel exactly. A change of speed alone doesn't tell you, because you have to count all three directions.",
    },
    step: "Three things ∇ can do",
    before: { lesson: "electromagnetism", what: "flux, the total flow out of a closed surface" },
    make: (r, level): Made | null => {
      const [mover, long] = r.pick([["Water moves", "meters"], ["Air moves", "meters"], ["Oil moves", "centimeters"], ["Honey moves", "centimeters"]] as const);
      const field = (list: string[]) => `v = (${list.join(", ")})`;
      if (level === 1) {
        const [a, b, c] = [r.int(-5, 6), r.int(-5, 6), r.int(-4, 5)], [d, e] = [r.pick([0, 1, 2, 3, -2]), r.pick([0, 0, 1, 4, -3])], value = a + b + c, shape = r.pick([[[d, "y"], [e, "z"]], [[d, "z"], [e, "x"]]] as const);
        if ([a, b, c].filter((n) => n !== 0).length < 2 || (d === 0 && e === 0)) return null;
        const flow: Flow = (x, y, z) => { const at = { x, y, z }; return [a * x + shape[0][0] * at[shape[0][1]], b * y + shape[1][0] * at[shape[1][1]], c * z]; }, plain = Math.abs(a) + Math.abs(b) + Math.abs(c);
        return {
          question: `${mover} with velocity ${field([terms([a, "x"], [...shape[0]]), terms([b, "y"], [...shape[1]]), terms([c, "z"])])}, in ${long} and seconds. What is its divergence?`,
          ...((): Pick<Made, "right" | "wrong"> => ({
            right: { text: num(value), value, why: `Take the slopes of vx along x, vy along y and vz along z: ${chain([a, b, c])} = ${num(value)}.` },
            wrong: [
              { text: num(value + d + e), value: value + d + e, why: `You added all the numbers. But ${[d && terms([d, shape[0][1]]), e && terms([e, shape[1][1]])].filter(Boolean).join(" and ")} ${d && e ? "are in parts that point in other directions, and along those they don't" : "is in a part that points in another direction, and along that one it doesn't"} change.`, mistake: "wrong-pairs", work: [`${chain([a, b, c, d, e].filter((n) => n !== 0))} = ${num(value + d + e)}`] },
              { text: num(plain), value: plain, why: "A minus sign got lost. If the flow closes in along some direction, that slope is negative.", mistake: "lost-sign", work: [`${[a, b, c].map((n) => Math.abs(n)).join(" + ")} = ${plain}`] },
              { text: arrow([a, b, c]), value: arrow([a, b, c]), why: "The three slopes are right. But a divergence is a single number, so you have to add them.", mistake: "number-or-arrow" },
              { text: num(a), value: a, why: "That's only the slope along x. The other two directions count as well.", mistake: "left-part-out" },
            ],
          }))(),
          solution: [`For each ${long.slice(0, -1)}, vx changes along x by ${num(a)}, vy along y by ${num(b)}, and vz along z by ${num(c)}. The other ${d && e ? "terms don't" : "term doesn't"} count, because nothing in ${d && e ? "them" : "it"} changes along the direction of ${d && e ? "their" : "its"} own part.`, `The divergence is the sum, ${chain([a, b, c])} = ${num(value)}, in units of 1 per second.`],
          sense: value > 0 ? `It's positive, so something must start here, or the flow gets thinner.` : value < 0 ? "It's negative, so something must end here, or the flow gets packed closer." : "It's zero, so just as much leaves each small box as enters it.",
          proof: () => Math.round(leaves(flow, [1, 2, -1]) * 1e6) / 1e6,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [a, b] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], k = -(a + b), f = r.pick([1, 2, 3, 4]);
          if (k === 0) return null;
          return {
            question: `Water can't be squeezed, and there's no source and no drain anywhere. Its velocity is v = (${terms([a, "x"], [f, "z"])}, ${terms([b, "y"])}, k z). What must k be?`,
            ...asked(r, "", "Nothing starts and nothing ends, so the divergence is zero.", { value: k, why: `The divergence ${num(a)} ${plus(b)} + k has to be zero, so k = ${num(k)}.` }, [
              { value: -k, why: "The three must cancel, so the last one needs the opposite sign from the other two together.", mistake: "lost-sign", work: [`k = ${num(a)} ${plus(b)} = ${num(-k)}`] },
              { value: -a, why: "You balanced only the x direction. Along y the flow changes as well.", mistake: "left-part-out", work: [`${num(a)} + k = 0`] },
              { value: k - f, why: `You counted ${terms([f, "z"])} as well. But that's in vx, which we follow along x, and z doesn't change along x.`, mistake: "wrong-pairs", work: [`${num(a)} ${plus(b)} + ${f} + k = 0`] },
            ], 0.4),
            solution: ["With no source, no drain and no squeezing, as much leaves every small box as enters it. So ∇ · v = 0.", `The three slopes are ${num(a)} along x, ${num(b)} along y and k along z.`, `${num(a)} ${plus(b)} + k = 0, so k = ${num(k)}.`],
            sense: a + b > 0 ? "Along x and y together it spreads out, so along z it has to close in." : "Along x and y together it closes in, so along z it has to spread out.",
            proof: () => solve((q) => leaves((x, y, z) => [a * x + f * z, b * y, q * z], [1, 1, 1]), -40, 40),
          };
        }
        if (kind === 1) {
          const [a, b] = [r.not(-3, 3, [0]), r.not(-3, 4, [0])], c = r.int(-4, 4), at: V = [r.int(1, 4), r.int(1, 4), r.int(1, 3)], [x, y, z] = at, parts = [2 * a * x, b * x, c], value = parts[0] + parts[1] + c, flow: Flow = (u, v, w) => [a * u * u, b * u * v, c * w], here = flow(x, y, z);
          return {
            question: `${mover} with velocity ${field([terms([a, "x²"]), terms([b, "x y"]), terms([c, "z"])])}, in centimeters and seconds. What is its divergence at the point (${at.join(", ")})?`,
            ...asked(r, "1/s", "Find the three slopes first. The slope of x² along x is 2x, and the slope of x y along y is x. Then put in the place.", { value, why: `The slopes are ${terms([2 * a, "x"])}, ${terms([b, "x"])} and ${num(c)}. At x = ${x} they add up to ${chain(parts)} = ${num(value)}.` }, [
              { value: here[0] + here[1] + here[2], why: "You put the place into the velocity itself and added its parts. The divergence is about how they change.", mistake: "value-for-slope", work: [`${chain(here)} = ${num(here[0] + here[1] + here[2])}`] },
              { value: parts.reduce((s, n) => s + Math.abs(n), 0), why: "A minus sign got lost along the way.", mistake: "lost-sign", work: [`${parts.map((n) => num(Math.abs(n))).join(" + ")} = ${num(parts.reduce((s, n) => s + Math.abs(n), 0))}`] },
              { value: 2 * a * x + b * y + c, why: `You took the slope of ${terms([b, "x y"])} along x. But we follow vy along y, and there its slope is ${terms([b, "x"])}.`, mistake: "wrong-pairs", work: [`${chain([2 * a * x, b * y, c])} = ${num(2 * a * x + b * y + c)}`] },
              { value: parts[0], why: "That's only the x piece.", mistake: "left-part-out", work: [`2 × ${p(a)} × ${x} = ${num(parts[0])}`] },
            ]),
            solution: [`Along x, the slope of ${terms([a, "x²"])} is ${terms([2 * a, "x"])}.`, `Along y, x is held still, so the slope of ${terms([b, "x y"])} is ${terms([b, "x"])}. Along z the slope is ${num(c)}.`, `Now put in x = ${x}: ${chain(parts)} = ${num(value)} per second.`],
            sense: `Here the divergence depends on x, so it's different at other places.`,
            proof: () => Math.round(leaves(flow, at) * 1e6) / 1e6,
          };
        }
        const [a, b, c] = [r.int(1, 6), r.int(-3, 5), r.int(-3, 4)], side = r.pick([0.1, 0.2, 0.3, 0.5]), div = a + b + c, liters = div * side ** 3 * 1000;
        if (div < 1 || b === 0 || c === 0 || liters > 250) return null;
        return {
          question: `Water in a tank moves with velocity v = (${terms([a, "x"])}, ${terms([b, "y"])}, ${terms([c, "z"])}), in meters and seconds. A wire cube with edges of ${side} m hangs in it. How many liters of water must well up inside the cube each second? (1 cubic meter is 1,000 liters.)`,
          right: { value: liters, why: `The divergence is ${chain([a, b, c])} = ${div} per second, and the volume of the cube is ${num(side ** 3 * 1000)} L. ${div} × ${num(side ** 3 * 1000)} = ${num(liters)}.` },
          wrong: [
            { value: div, why: "That's the divergence, the number of cubic meters that start each second in every cubic meter. The cube is much smaller than that.", mistake: "stopped-early", work: [`${chain([a, b, c])} = ${div}`] },
            { value: div * side * 1000, why: "You multiplied by the edge. But the divergence is per unit of volume, and the volume is edge × edge × edge.", mistake: "stopped-early", work: [`${div} × ${side} × 1,000 = ${num(div * side * 1000)}`] },
            { value: a * side ** 3 * 1000, why: "You counted only the slope along x. The other two count as well.", mistake: "left-part-out", work: [`${a} × ${num(side ** 3 * 1000)} = ${num(a * side ** 3 * 1000)}`] },
            { value: (Math.abs(a) + Math.abs(b) + Math.abs(c)) * side ** 3 * 1000, why: "A minus sign got lost. Where the water closes in, the slope is negative.", mistake: "lost-sign" },
          ],
          typed: { unit: "L", hint: "The divergence tells you how much starts in each cubic meter. What is the volume of the cube?" },
          solution: [`The divergence is ${chain([a, b, c])} = ${div} per second, the same everywhere.`, `That's how many cubic meters of water start each second in every cubic meter.`, `The volume of the cube is ${side} × ${side} × ${side} = ${num(side ** 3)} cubic meters, or ${num(side ** 3 * 1000)} L.`, `So ${div} × ${num(side ** 3 * 1000)} = ${num(liters)} L of water must well up in it each second.`],
          sense: `Water doesn't appear by itself, so there must be a ${liters > 60 ? "very thick " : ""}pipe in there, or many small jets.`,
          // Count at the six open sides instead.
          proof: () => { const s = side / 2, flow: Flow = (x, y, z) => [a * x, b * y, c * z]; return leaves(flow, [1, 1, 1], s) * 2 * s * side * side * 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const v = r.pick([0.5, 0.8, 1, 1.5, 2]), mm = r.pick([1, 2, 3, 5]), r1 = r.pick([5, 8, 10, 15]), r2 = r1 + r.pick([5, 10, 15, 20]), flow = (cm: number) => 2 * Math.PI * (cm / 100) * (mm / 1000) * v * 1000, value = flow(r2) - flow(r1);
        const text = (n: number) => `${num(n)} liters each second`, fine = (n: number) => num(Math.round(n * 1000) / 1000, 6);
        return {
          question: `Water runs straight outward over a round plate in a layer ${mm} mm deep. Suppose it kept the same speed of ${v} m/s everywhere. How much water would have to well up between the circles with radius ${r1} cm and ${r2} cm?`,
          right: { text: text(value), value, why: `The flow across the inner circle is 2π × ${num(r1 / 100)} × ${mm / 1000} × ${v} m³ a second, or ${fine(flow(r1))} liters. Across the outer one it's ${fine(flow(r2))}. The difference has to come from in between.` },
          wrong: [
            { text: "None, because the speed is the same everywhere", value: 0, why: "The speed is the same, but the outer circle is longer. So at the same speed and depth, more water crosses it.", mistake: "same-speed-no-source" },
            { text: text(flow(r2)), value: flow(r2), why: `That's everything that crosses the outer circle, but part of it already came in across the inner one.`, mistake: "left-part-out", work: [`2π × ${num(r2 / 100)} × ${mm / 1000} × ${v} = ${num(flow(r2) / 1000)} m³, or ${num(flow(r2))} L`] },
            { text: text(flow(r2) + flow(r1)), value: flow(r2) + flow(r1), why: "The water that crosses the inner circle is coming in, so you have to subtract it, not add it.", mistake: "lost-sign", work: [`${fine(flow(r2))} + ${fine(flow(r1))} = ${fine(flow(r1) + flow(r2))}`] },
          ],
          solution: [
            `The flow across a circle of radius r is its length times the depth times the speed: 2π r × ${mm / 1000} m × ${v} m/s.`,
            `Across the inner circle, r = ${num(r1 / 100)} m, ${fine(flow(r1))} liters come in. Across the outer circle, r = ${num(r2 / 100)} m, ${fine(flow(r2))} liters go out.`,
            `So ${fine(flow(r2))} − ${fine(flow(r1))} = ${fine(value)} liters each second would have to appear in between.`,
          ],
          sense: "In a real sheet of water nothing wells up, so the water has to get slower or thinner on the way out, and it does.",
          // Add up what a divergence of v / r makes in many thin rings.
          proof: () => area((q) => (v / q) * 2 * Math.PI * q * (mm / 1000), r1 / 100, r2 / 100) * 1000,
        };
      }
      if (kind === 1) {
        const low = r.pick([5, 10, 20, 30]) * 1000, grow = r.pick([20, 30, 40, 50, 60, 80, 90]) * 1000, H = r.pick([200, 250, 400, 500, 800]), slope = grow / H, value = EPSILON * slope;
        const text = (n: number) => `${num(round(n, 3))} C`;
        return {
          question: `Inside a thundercloud the electric field points straight up. At the bottom of a layer it's ${num(low)} N/C, and at the top, ${H} m higher, it's ${num(low + grow)} N/C, growing evenly in between. How much charge is there in each cubic meter of the layer? (∇ · E = ρ / ε₀, with ε₀ = 8.85 × 10⁻¹².)`,
          right: { text: text(value), value, why: `Only Ez changes, and only along z, so ∇ · E = ${num(grow)} / ${H} = ${num(slope)}. That makes ρ = ε₀ × ${num(slope)} = ${num(round(value, 3))} coulombs in each cubic meter.` },
          wrong: [
            { text: text(EPSILON * (low + grow)), value: EPSILON * (low + grow), why: "You used the field itself. But charge shows up in how the field changes from place to place, not in how strong it is.", mistake: "value-for-slope", work: [`ε₀ × ${num(low + grow)} = ${num(round(EPSILON * (low + grow), 3))}`] },
            { text: text(EPSILON * grow), value: EPSILON * grow, why: `${num(grow)} is the change over all ${H} m. The divergence is the change per meter.`, mistake: "stopped-early", work: [`ε₀ × ${num(grow)} = ${num(round(EPSILON * grow, 3))}`] },
            { text: text(slope / EPSILON), value: slope / EPSILON, why: "You divided by ε₀, so the formula is upside down. That would be an impossible amount of charge.", mistake: "turned-over", work: [`${num(slope)} / ε₀ = ${num(slope / EPSILON)}`] },
          ],
          solution: ["E has only a z part, and it changes only along z. So the divergence is just that one slope.", `∇ · E = ${num(grow)} / ${H} = ${num(slope)} N/C per meter.`, `Maxwell's first law says ∇ · E = ρ / ε₀, so ρ = ε₀ × ${num(slope)} = 8.85 × 10⁻¹² × ${num(slope)} = ${num(round(value, 3))} C in each cubic meter.`],
          sense: `That's about ${num(value / 1.602e-19 / 1e9, 2)} billion elementary charges in each cubic meter. It sounds like a lot, but it's what you really find in thunderclouds.`,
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
          { value: T * div, why: "You pulled T out in front, as if it were the same everywhere. But T changes too, and that adds the term v · ∇T.", mistake: "nabla-is-an-arrow", work: [`${T} × ${p(div)} = ${num(T * div)}`] },
          { value: carried, why: "That's only the term from the change in T. The water itself is spreading out or closing in as well.", mistake: "left-part-out", work: [`v · ∇T = ${num(carried)}`] },
          { value: T * div - carried, why: "You have to add the two terms, just as when both sides of a rectangle grow.", mistake: "lost-sign", work: [`${num(T * div)} − ${p(carried)} = ${num(T * div - carried)}`] },
        ], 0.4),
        solution: ["∇ is in front of a product, so it works on both parts: ∇ · (T v) = T ∇ · v + v · ∇T.", `The first term is ${T} × ${p(div)} = ${num(T * div)}.`, `The second term is v · ∇T = ${v.map((n, i) => `${p(n)} × ${p(g[i])}`).join(" + ")} = ${num(carried)}.`, `Together that's ${num(T * div)} ${plus(carried)} = ${num(value)}.`],
        sense: `You can picture the second term. The water flows toward places with ${carried > 0 ? "more" : "less"} ${thing}, so ${carried > 0 ? "more" : "less"} leaves on the far side than comes in on the near side.`,
        // Build such a flow and such a load, and count what leaves a small box.
        proof: () => { const load = (x: number, y: number, z: number) => T + g[0] * x + g[1] * y + g[2] * z; return Math.round(leaves((x, y, z) => { const t = load(x, y, z); return [t * (v[0] + div * x), t * v[1], t * v[2]]; }, [0, 0, 0]) * 1e6) / 1e6; },
      };
    },
  },
  {
    id: "little-wheel", name: "Would a tiny wheel turn?",
    spot: "You're asked for the curl: whether a paddle wheel, a leaf or a stick would turn at some place, how fast, and which way.",
    teach: [
      "At an airport, step onto a moving walkway with only your right foot. That foot gets carried ahead while the left one stays on the floor, so you're turned to the left, counterclockwise as seen from above. Nobody went in a circle. Your two sides just moved at different speeds, and that's all the curl asks about.",
      "Now take x to the right and y up the page. Say the water runs up the page, and it gets faster by 2 m/s for each meter you go to the right. A tiny wheel gets more of a push on its right side, so it turns counterclockwise. This is the term ∂vy/∂x, and it counts as positive.",
      "Now let the water run to the right, faster the higher up the page you go. The top of the wheel gets pushed to the right harder than the bottom, so it turns clockwise. This is ∂vx/∂y, and that's why it gets a minus sign. You can have both terms at once, and they may add up or cancel.",
      "The curl is an arrow along the axle of the wheel, by the right-hand rule, and its length is twice the rate of turning. A record on a turntable shows you why: each of the two terms alone already gives the whole rate, and there are two of them.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Choose Circling and move the ring far to the right. All the arrows inside it run nearly straight up the page there. Is there still a flow around the ring? Guess, then read off the second number.",
      saw: "It's 2 for each unit of area, the same as in the middle. The water is faster on the right side of the ring than on the left. If you walk around counterclockwise, you go with the fast water on the right and against the slower water on the left, so the fast side wins. Nobody inside this ring would see water going in a circle, but there's still curl.",
    },
    plan: [
      "Choose the axle. If it's upright, only vx and vy count.",
      "How does vy change along x? That counts as positive.",
      "How does vx change along y? Subtract that, with its own sign in parentheses.",
      "Positive means counterclockwise, as seen from the tip of the axle.",
      "If you're asked how fast the wheel itself turns, take half of the curl.",
    ],
    say: {
      ask: "How can a leaf on a perfectly straight river spin while it drifts along?",
      points: ["Near the bank the water is slower than in the middle", "One side of the leaf is carried along faster than the other", "So the leaf turns", "The curl compares the two sides, so the river doesn't have to bend"],
      model: "The water near the bank is slower than the water farther out. So the side of the leaf toward the middle of the river gets carried ahead, and the side toward the bank falls behind. That turns the leaf, even though every bit of water runs straight. The curl is about this difference between two sides, not about water going around in circles.",
    },
    step: "Three things ∇ can do",
    before: { lesson: "rotation", what: "rates of turning in radians per second" },
    make: (r, level): Made | null => {
      const way = (n: number) => (n > 0 ? "counterclockwise" : "clockwise");
      if (level === 1) {
        if (r.chance(0.65)) {
          const [a, b, c, d] = [r.int(-3, 4), r.int(-5, 6), r.int(-5, 6), r.int(-3, 4)], value = c - b;
          if (b === 0 || c === 0 || value === 0) return null;
          const stuff = r.pick(["Water on a flat table", "A thin layer of oil", "The air over a field", "Milk in a flat pan"]);
          return {
            question: `${stuff} moves with v = (${terms([a, "x"], [b, "y"])}, ${terms([c, "x"], [d, "y"])}, 0). What is the z part of its curl, ∂vy/∂x − ∂vx/∂y?`,
            right: { text: num(value), value, why: `vy changes by ${num(c)} for each step along x, and vx by ${num(b)} for each step along y, so ${num(c)} − ${p(b)} = ${num(value)}. A wheel would turn ${way(value)}.` },
            wrong: [
              { text: num(c + b), value: c + b, why: "You have to subtract the second slope, not add it. A stream that's faster at the top turns a wheel the opposite way from one that's faster on the right.", mistake: "lost-sign", work: [`${num(c)} + ${p(b)} = ${num(c + b)}`] },
              { text: num(a + d), value: a + d, why: "You followed vx along x and vy along y. That's the divergence, which asks whether water starts here.", mistake: "starting-or-turning", work: [`${num(a)} + ${p(d)} = ${num(a + d)}`] },
              { text: num(-value), value: -value, why: "You switched the two slopes. The slope of vy is the one that counts as positive.", mistake: "lost-sign", work: [`${num(b)} − ${p(c)} = ${num(-value)}`] },
              { text: num(c), value: c, why: "That's only the first term. The change of vx along y pushes the wheel too.", mistake: "left-part-out" },
            ],
            solution: [`vy = ${terms([c, "x"], [d, "y"])}, which changes by ${num(c)} for each step along x.`, `vx = ${terms([a, "x"], [b, "y"])}, which changes by ${num(b)} for each step along y.`, `The difference is ${num(c)} − ${p(b)} = ${num(value)}.`],
            sense: `It's ${value > 0 ? "positive" : "negative"}, so a tiny wheel turns ${way(value)}, and it does so at every place.`,
            proof: () => Math.round(around((x, y) => [a * x + b * y, c * x + d * y, 0], [2, 1, 0]) * 1e6) / 1e6,
          };
        }
      }
      const [place, lowSide, highSide, W, slow, gain] = r.pick([["A river flows straight east", "south bank", "middle", r.pick([5, 8, 10, 20]), r.pick([0, 0.1, 0.2]), r.pick([0.4, 0.5, 0.8, 1, 1.2])], ["Water flows straight east through a channel", "south wall", "middle", r.pick([1, 1.5, 2, 2.5]), r.pick([0, 0.1]), r.pick([0.3, 0.5, 0.6, 1])], ["Oil flows straight east through a wide gap", "south wall", "north wall, which moves along with it", r.pick([0.1, 0.2, 0.25, 0.5]), 0, r.pick([0.1, 0.2, 0.3, 0.4])]] as const);
      const fast = round(slow + gain, 4), curl = -gain / W, rate = gain / W / 2, drift = place.startsWith("Oil") ? "cork" : "leaf", river = `${place}. At the ${lowSide} it ${slow ? `moves at ${slow} m/s` : "hardly moves at all"}, and it gets evenly faster up to ${num(fast)} m/s at the ${highSide}, ${num(W)} m farther north.`;
      if (level === 1) return {
        question: `${river} What is the z part of the curl, ∂vy/∂x − ∂vx/∂y, in between? (x points east, y north.)`,
        right: { text: `${num(curl)} per second`, value: curl, why: `Nothing moves north, so vy = 0. And vx grows by ${num(gain)} / ${num(W)} = ${num(gain / W)} for each meter north, so the curl is 0 − ${num(gain / W)}.` },
        wrong: [
          { text: "0, because the stream is straight", value: 0, why: "A tiny wheel doesn't care about the shape of the stream. It gets a harder push on its north side than on its south side, so it turns.", mistake: "turning-needs-circles" },
          { text: `${num(-curl)} per second`, value: -curl, why: "The size is right, but you have to subtract the slope of vx along y. The north side gets pushed east, and that turns a wheel clockwise.", mistake: "lost-sign", work: [`${num(gain)} / ${num(W)} = ${num(-curl)}`] },
          { text: `${num(-fast / W)} per second`, value: -fast / W, why: `You used the speed itself. What counts is how much it grows from south to north, ${num(gain)} m/s.`, mistake: "value-for-slope", work: [`${num(fast)} / ${num(W)} = ${num(fast / W)}`] },
        ],
        solution: ["Everything flows east, so there's only vx, and vy is zero everywhere.", `vx grows by ${num(gain)} m/s over ${num(W)} m to the north: ∂vx/∂y = ${num(gain / W)} per second.`, `The curl is ∂vy/∂x − ∂vx/∂y = 0 − ${num(gain / W)} = ${num(curl)} per second.`],
        sense: "Negative means clockwise, as seen from above. That fits, because the north side of a wheel gets carried ahead, to the east.",
        proof: () => around((_, y) => [slow + (gain * y) / W, 0, 0], [0, W / 2, 0], W / 100),
      };
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `${river} A small ${drift} drifts in between and turns the way a tiny paddle wheel would. How many radians does it turn in a second?`,
          right: { value: rate, why: `The size of the curl is ${num(gain)} / ${num(W)} = ${num(gain / W)} per second, and a tiny wheel turns at half of that.` },
          wrong: [
            { value: gain / W, why: "That's the size of the curl. The curl is twice the rate of turning, so take half of it.", mistake: "stopped-early", work: [`${num(gain)} / ${num(W)} = ${num(gain / W)}`] },
            { value: fast / W, why: `You divided the speed itself by the width. But what turns the ${drift} is the difference between its two sides.`, mistake: "value-for-slope", work: [`${num(fast)} / ${num(W)} = ${num(fast / W)}`] },
            { value: (2 * gain) / W, why: "You doubled the curl, but it's already twice the rate of turning.", mistake: "turned-over", work: [`2 × ${num(gain / W)} = ${num((2 * gain) / W)}`] },
            { value: W / gain, why: `Your fraction is upside down. A greater difference in speed must turn the ${drift} faster.`, mistake: "turned-over", work: [`${num(W)} / ${num(gain)} = ${num(W / gain)}`] },
          ],
          typed: { unit: "rad/s", hint: "Start with the size of the curl: how much does the speed grow for each meter across? Then remember that the curl is twice the rate of turning." },
          solution: [`There's only vx, and it grows by ${num(gain)} m/s over ${num(W)} m.`, `So the size of the curl is ${num(gain)} / ${num(W)} = ${num(gain / W, 4)} per second.`, `The curl is twice the rate of turning, so the ${drift} turns at ${num(gain / W, 4)} / 2 = ${num(rate, 4)} radians per second.`],
          sense: `One full turn takes 2π / ${num(rate, 4)} = ${num((2 * Math.PI) / rate)} seconds. The north side gets carried ahead, so it turns clockwise, as seen from above.`,
          proof: () => Math.abs(wheel((_, y) => [slow + (gain * y) / W, 0, 0], [0, W / 2, 0], W / 100)),
        };
        const [a, b, c, d, e, f] = Array.from({ length: 6 }, () => r.int(-3, 4)), C: V = [f - d, b - e, c - a], text = arrow(C);
        if (C.filter((n) => n !== 0).length < 2 || [a, b, c, d, e, f].filter((n) => n === 0).length > 3) return null;
        const flow: Flow = (x, y, z) => [a * y + b * z, c * x + d * z, e * x + f * y], added: V = [f + d, b + e, c + a], turned: V = [d - f, e - b, a - c];
        return {
          question: `A flow in space has velocity v = (${terms([a, "y"], [b, "z"])}, ${terms([c, "x"], [d, "z"])}, ${terms([e, "x"], [f, "y"])}). What is its curl ∇ × v?`,
          right: { text, value: text, why: "Each part uses the other two letters, going around in the order x, y, z, x, and the second slope is subtracted." },
          wrong: [
            { text: arrow(added), value: arrow(added), why: "You added the two slopes in each part. The second one pushes a wheel the other way, so you have to subtract it.", mistake: "lost-sign", work: [`x part: ${num(f)} + ${p(d)} = ${num(f + d)}`] },
            { text: arrow(turned), value: arrow(turned), why: "You switched the slopes in every part, so this arrow points in exactly the opposite direction.", mistake: "lost-sign", work: [`x part: ${num(d)} − ${p(f)} = ${num(d - f)}`] },
            { text: "0, a single number", value: 0, why: "Zero is the divergence, because no part changes along its own direction. The curl asks about turning, and it's an arrow.", mistake: "starting-or-turning", work: ["∂vx/∂x + ∂vy/∂y + ∂vz/∂z = 0"] },
          ],
          solution: [`x part: ∂vz/∂y − ∂vy/∂z = ${num(f)} − ${p(d)} = ${num(C[0])}.`, `y part: ∂vx/∂z − ∂vz/∂x = ${num(b)} − ${p(e)} = ${num(C[1])}.`, `z part: ∂vy/∂x − ∂vx/∂y = ${num(c)} − ${p(a)} = ${num(C[2])}.`, `So the curl is ${text}.`],
          sense: `A tiny wheel would turn fastest with its axle along this arrow, at half the arrow's length, ${num(size(C) / 2)} radians per second.`,
          // Walk around three small squares, one across each axis.
          proof: () => { const s = 0.1, near = (n: number) => Math.round(n * 1e6) / 1e6; return arrow([near((flow(1, 1 + s, 1)[2] - flow(1, 1 - s, 1)[2] - flow(1, 1, 1 + s)[1] + flow(1, 1, 1 - s)[1]) / (2 * s)), near((flow(1, 1, 1 + s)[0] - flow(1, 1, 1 - s)[0] - flow(1 + s, 1, 1)[2] + flow(1 - s, 1, 1)[2]) / (2 * s)), near(around(flow, [1, 1, 1], s))]); },
        };
      }
      if (r.chance(0.5)) {
        const a = r.pick([2, 3, 4, 5, 6, 8, 10]), b = r.int(1, 5), c = r.int(0, 5), k = a / 2;
        return {
          question: `Somebody draws a map of slopes for a landscape. At each place x, y the slope is ${terms([a, "x y"], [c, ""])} to the east and k x² + ${terms([b, "y"])} to the north. For which k could there really be a landscape with these slopes?`,
          right: { value: k, why: `The slopes of a landscape have no curl. ∂/∂x of the north slope is 2k x, and ∂/∂y of the east slope is ${terms([a, "x"])}. So 2k = ${a} and k = ${num(k)}.` },
          wrong: [
            { value: a, why: `You set the two numbers equal. But the slope of k x² is 2k x, so k only has to be half as large.`, mistake: "stopped-early", work: [`k = ${a}`] },
            { value: 2 * a, why: "The 2 ended up on the wrong side.", mistake: "turned-over", work: [`k = 2 × ${a} = ${2 * a}`] },
            { value: b, why: `The term ${terms([b, "y"])} doesn't matter here. We follow it along x, and it doesn't change along x.`, mistake: "wrong-pairs", work: [`k = ${b}`] },
          ],
          typed: { unit: "", hint: "The slopes of a landscape are a gradient, and a gradient has no curl." },
          solution: ["If there is a landscape, the two slopes are the parts of its gradient, and the curl of a gradient is zero.", `So the north slope must change along x just as much as the east slope changes along y.`, `Along x, k x² + ${terms([b, "y"])} changes by 2k x. Along y, ${terms([a, "x y"], [c, ""])} changes by ${terms([a, "x"])}.`, `So 2k x = ${terms([a, "x"])} for every x, and k = ${num(k)}.`],
          sense: "With any other k, a walk around some piece of land would bring you back higher or lower than where you started, and no landscape does that.",
          // Walk around a rectangle and look for the k with which you come back to the same height.
          proof: () => solve((q) => { let up = 0; for (let n = 0; n < 200; n++) { const t = (n + 0.5) / 100; up += ((a * t * 0 + c) + (q * 4 + b * t) - (a * t * 2 + c) - b * t) / 100; } return up; }, 0, 50),
        };
      }
      const s = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 4]), t = r.pick([0.05, 0.1, 0.2, 0.25]), B0 = r.pick([0.3, 0.4, 0.5, 0.8, 1, 1.5]), up = r.sign(), now = Math.round((B0 - up * s * t) * 1e6) / 1e6, lost = Math.round((B0 + up * s * t) * 1e6) / 1e6;
      if (Math.abs(now) < 0.02) return null;
      return {
        question: `In some region the electric field points along y, E = (0, ${terms([up * s, "x"])}, 0) in volts per meter, with x in meters. The magnetic field points along z and is ${B0} tesla right now. Maxwell's second law says ∇ × E = −∂B/∂t. What is the z part of B ${t} seconds later, if E stays like this?`,
        right: { text: `${num(now)} T`, value: now, why: `The z part of the curl of E is ${num(up * s)}, so B changes by ${num(-up * s)} tesla each second. In ${t} s that's ${num(-up * s * t)}, and ${B0} ${plus(-up * s * t)} = ${num(now)}.` },
        wrong: [
          { text: `${num(lost)} T`, value: lost, why: "You lost the minus sign of the law.", mistake: "lost-sign", work: [`${B0} ${plus(up * s * t)} = ${num(lost)}`] },
          { text: `${num(-up * s * t)} T`, value: -up * s * t, why: `That's only the change. The field was ${B0} tesla before.`, mistake: "stopped-early", work: [`${num(-up * s)} × ${t} = ${num(-up * s * t)}`] },
          { text: `${B0} T`, value: B0, why: "E doesn't go around in circles, it just points along y. But it changes along x, and that's a curl, so B has to change.", mistake: "turning-needs-circles" },
        ],
        solution: [`Ey is ${terms([up * s, "x"])}, so its slope along x is ${num(up * s)}. Ex is zero, so the z part of the curl is ${num(up * s)}.`, `The law says −∂B/∂t = ${num(up * s)}, so the z part of B changes by ${num(-up * s)} tesla each second.`, `In ${t} seconds that's ${num(-up * s)} × ${t} = ${num(-up * s * t)} tesla.`, `Add the change to the old value: ${B0} ${plus(-up * s * t)} = ${num(now)} T.`],
        sense: `Straight field lines can have a curl, just like a straight river. This is how a changing magnet drives a current.`,
        proof: () => { let B: number = B0; for (let n = 0; n < 100; n++) B -= (around((x) => [0, up * s * x, 0], [1, 0, 0]) * t) / 100; return B; },
      };
    },
  },
  {
    id: "nabla-twice", name: "∇ as an instruction, and ∇ twice", concept: true,
    spot: "∇ is in front of something ∇ has already made, or you know that a curl or a divergence is zero and you're asked what follows. Or you have to say what kind of thing comes out.",
    teach: [
      "Write down the heights at the four corners of a small square on a hillside. On the south side it's 10 m and 13 m, from west to east, and on the north side 15 m and 20 m. Going east, you climb 3 m on the south side and 5 on the north side, which is 2 more. Going north, you climb 5 m on the west side and 7 on the east side, again 2 more. That's no accident, because both times you've worked out 20 − 15 − 13 + 10.",
      "So the eastward slope changes as you go north just as much as the northward slope changes as you go east. The curl is the difference between those two changes, so for the slopes of any landscape it's zero: ∇ × (∇T) = 0. For the same reason ∇ · (∇ × h) = 0. If you write it out, each slope of a slope shows up twice, once with a plus and once with a minus.",
      "These two zeros are most useful when you read them backward. If a field has no curl anywhere, it's the gradient of some number field, so you need only one number at each point instead of three. If a field has no divergence anywhere, it's the curl of another field.",
      "Before you use any of this, ask what's behind the ∇. ∇T needs a number field, while ∇ · and ∇ × need arrows. And ∇ works on everything behind it, including both parts of a product.",
    ],
    see: {
      demo: { widget: "flowmap" },
      guess: "Could one of these two flows be the slope of a landscape? On a real hill, if you walk around in a loop, you come back to the same height. So look for the flow with nothing left over around the ring.",
      saw: "Spreading has a flow around the ring of 0 everywhere. It's the gradient of a bowl, T = ½ (x² + y²). Circling has 2, so there's no hill with these slopes: you'd climb all the way around and arrive higher than you started. But Circling has no flow out, so nothing in it starts or ends, and it can be the curl of another field.",
    },
    plan: [
      "Under each piece, write what it is: a number field or an arrow field.",
      "Check that it makes sense. A gradient needs numbers, and a divergence or a curl needs arrows.",
      "Look for the two zeros, ∇ × (∇T) and ∇ · (∇ × h).",
      "Read them backward: no curl means it's a gradient, and no divergence means it's a curl.",
      "In front of a product, let ∇ work on both parts.",
    ],
    say: {
      ask: "Near charges at rest, the electric field has no curl. A friend asks, \"So what? What do I gain from that?\"",
      points: ["A field without curl is the gradient of a number field", "That number is the electric potential, with a minus sign", "One number at each point is enough, instead of three", "And numbers are easy to add up, because they have no direction"],
      model: "A field without curl is the slope of some landscape. So behind the electric field there's a number at each point, the potential, and the field is its slope, pointing downhill. Now you don't have to find three parts of an arrow at each point. You find one number and take its slopes. With many charges it helps even more, because their potentials just add up like plain numbers.",
    },
    step: "∇ twice",
    before: { lesson: "conservative-forces", what: "how one number at each point, the potential, holds the whole field" },
    make: fromCases({
      1: [
        (r) => {
          const [what, more] = r.pick([["air pressure over a country", "the pressure rises"], ["depth of a lake", "the lake gets deeper"], ["salt in the sea", "the sea gets saltier"], ["height of a landscape", "the ground rises"], ["temperature in an oven", "it gets hotter"]] as const);
          return {
            question: `T is the ${what}, a number at each place. What is ∇T?`,
            right: ["An arrow at each place", `It points the way ${more} fastest, and its length tells you how fast.`],
            wrong: [["A number at each place, saying how large T is", "That's T itself. ∇ asks how T changes as you move, and for that you need a direction.", "value-for-slope"], ["One number for the whole field", "The slope is different from place to place, and at each place it has a direction.", "number-or-arrow"]],
            solution: ["T is a number at each place.", "∇ takes its slopes along x, y and z, and these three are the parts of an arrow.", `So ∇T is a field of arrows, and each one points the way ${more} fastest.`],
            sense: "Try asking \"which way?\" For ∇T there's an answer, but for T there isn't.",
            because: "If you turn the map, the three slopes change just as the parts of a real arrow do, while T stays the same at each place.",
          };
        },
        (r) => {
          const [v, name] = r.pick([["v", "the velocity of the wind"], ["v", "the velocity of the water in a bay"], ["E", "the electric field in a room"], ["h", "the flow of heat in a block"]] as const);
          return {
            question: `${v} is ${name}, with an arrow at each place. Which of these is a plain number at each place?`,
            right: [`∇ · ${v}`, "A dot makes a number: how much starts at this place."],
            wrong: [[`∇ × ${v}`, "A cross makes an arrow, along the axle of a tiny wheel.", "number-or-arrow"], ["Neither, because ∇ always makes arrows", `∇ in front of a number field makes an arrow. But in ∇ · ${v} you pair matching letters and add, and a sum is a number.`, "nabla-is-an-arrow"]],
            solution: [`∇ · ${v} pairs x with x, y with y and z with z, and adds. The result is one number.`, `∇ × ${v} has three parts, one along each axis, so it's an arrow.`, `So the number is ∇ · ${v}.`],
            sense: "It's the same as with two ordinary arrows: A · B is a number, and A × B is an arrow.",
            because: "You can count how much starts in a small box without naming any direction, but a wheel needs an axle.",
          };
        },
        (r) => {
          const [T, word, v] = r.pick([["T", "temperature", "h"], ["p", "pressure", "v"], ["φ", "potential", "E"], ["n", "density", "v"]] as const);
          return {
            question: `${T} is a number field, the ${word}, and ${v} is a field of arrows. Which of these makes no sense?`,
            right: [`∇ × ${T}`, `A curl needs a field of arrows, and ${T} has no parts.`],
            wrong: [[`∇${T}`, `This is the gradient: the three slopes of ${T}, an arrow at each place.`, "number-or-arrow"], [`∇ · ${v}`, `This is the divergence of ${v}: it pairs matching letters and adds. That works for any field of arrows.`, "number-or-arrow"], [`∇ · (∇${T})`, `∇${T} is a field of arrows, so you can take its divergence. This is ∇²${T}.`, "nabla-is-an-arrow"]],
            solution: [`Under each piece, write what it is: ${T} is a number, ${v} is an arrow, ∇${T} is an arrow.`, "∇ · and ∇ × both need an arrow behind them.", `So ∇ × ${T} makes no sense, because there's nothing for the cross to pair.`],
            sense: `You can ask how ${v} would turn a wheel. But a ${word} has no direction, so it can't push a wheel around.`,
            because: `The x part of a curl is a slope of the z part minus a slope of the y part, and ${T} has neither a z part nor a y part.`,
          };
        },
        (r) => {
          const [T, h] = r.pick([["T", "h"], ["ρ", "v"], ["φ", "E"]] as const);
          return {
            question: `Somebody writes ${T}∇ on the board and stops there. What is it?`,
            right: ["An instruction with nothing to work on yet", `∇ takes the slopes of whatever is behind it, and there's nothing there yet.`],
            wrong: [[`The same as ∇${T}, the gradient of ${T}`, `∇ works only on what's behind it. In ${T}∇ the ${T} is in front, so ∇ doesn't touch it.`, "nabla-is-an-arrow"], ["Zero, because nothing changes", "Nothing has been worked out yet, so it isn't zero either. Put a field behind it, and you'll get a result.", "value-for-slope"]],
            solution: ["∇ is an instruction: take the slopes of whatever comes next.", `In ${T}∇ the ${T} is in front. It will multiply the result, but there's no result yet.`, `Put a field behind it, as in ${T}∇ · ${h}, and it means something: ${T} times the divergence of ${h}.`],
            sense: "Compare 5√. It isn't 5 and it isn't zero. It's waiting for a number under the root.",
            because: `In ∇${T}, ∇ works on ${T}. In ${T}∇, ${T} is only a factor waiting in front.`,
          };
        },
      ],
      2: [
        (r) => {
          const a = r.int(10, 40), e = r.int(1, 6), n = r.int(1, 6), k = r.pick([1, 2, 3]) * r.sign(), east2 = e + k, north2 = n + k;
          return {
            question: `Four thermometers are at the corners of a square. The south side shows ${a}° and ${a + e}°, from west to east. The north side shows ${a + n}° and ${a + n + east2}°, from west to east. As you go from the south side to the north side, the eastward step changes by ${num(k)}°. How does the northward step change from the west side to the east side?`,
            right: [`Also by ${num(k)}°`, `On the west side it's ${num(n)}°, and on the east side it's ${num(north2)}°. Both changes are made of the same four numbers.`],
            wrong: [[`By ${num(-k)}°, the other way around`, "Then the curl of the slopes wouldn't be zero. Work it out from the four numbers, and both changes come out the same.", "lost-sign"], ["You can't tell from these four numbers", `You can. North minus south is ${a + n} − ${a} = ${num(n)} in the west and ${a + n + east2} − ${a + e} = ${num(north2)} in the east.`, "left-part-out"]],
            solution: [`In the west, the northward step is ${a + n} − ${a} = ${num(n)}°.`, `In the east, it's ${a + n + east2} − ${a + e} = ${num(north2)}°.`, `So it changes by ${num(north2)} − ${p(n)} = ${num(k)}°, just like the eastward step.`],
            sense: "The curl of the slopes is the difference between these two changes, so it's zero.",
            because: `Both changes are the same sum of the four corners: ${a + n + east2} − ${a + n} − ${a + e} + ${a} = ${num(k)}.`,
          };
        },
        (r) => {
          const [field, number, who] = r.pick([["The gravity field g around some planets has no curl anywhere", "the potential", "a probe"], ["The electric field E near charges at rest has no curl anywhere", "the electric potential", "a charge"], ["A steady force field in a laboratory has no curl anywhere", "a potential energy", "a bead"]] as const);
          return {
            question: `${field}. What follows from this?`,
            right: ["It's made of the slopes of some number field", `This number at each place is ${number}, and the slopes get a minus sign.`],
            wrong: [["It's zero everywhere", "No curl means that it doesn't turn a tiny wheel. It can still be strong.", "value-for-slope"], ["It has no divergence either", "Those are two separate questions. There may well be charge or mass around, and then something starts or ends there.", "starting-or-turning"], ["It has the same strength everywhere", "It may change from place to place, just as the steepness of a hill does.", "value-for-slope"]],
            solution: ["The curl of a gradient is always zero.", "That also works backward: a field with no curl anywhere is a gradient.", `So there is one number at each place, here ${number}, and its slopes make the whole field.`],
            sense: "Now you need one number at each place instead of three, which saves a lot of work.",
            because: `If you carry ${who} around any closed path, the total work is zero. So you can give each place a fixed number, the work it takes to get there.`,
          };
        },
        (r) => {
          const B = r.pick(["the magnetic field B", "a flow of water with no sources or drains", "the flow j of a steady electric current"]);
          return {
            question: `The divergence of ${B} is zero everywhere. What does that tell you about this field?`,
            right: ["It's the curl of some other field", "The divergence of a curl is always zero, and you can read that backward."],
            wrong: [["It's the gradient of a number field", "That would follow from a curl of zero, but here the divergence is zero.", "starting-or-turning"], ["There is no field at all", "It only means that nothing starts or ends anywhere. The field can be as strong as you like.", "value-for-slope"], ["Its arrows all point the same way", "They can bend and circle. They just have no beginning and no end.", "same-speed-no-source"]],
            solution: ["There are two rules for ∇ twice: ∇ × (∇T) = 0 and ∇ · (∇ × h) = 0.", "Here a divergence is zero, so we need the second rule.", "Read backward, it says that a field with no divergence anywhere is the curl of another field."],
            sense: "For the magnetic field, this other field is called the vector potential, and it will be very useful later.",
            because: "Its lines never begin or end, they just keep going, like the flow around a whirlpool. You can build such a field out of many small circling flows, and that's what a curl does.",
          };
        },
        (r) => {
          const [who, other] = r.some(PEOPLE, 2), d = r.pick([5, 100, 230, 1000]);
          return {
            question: `${who} and ${other} describe the same charges. ${who}'s potential φ is ${num(d)} volts higher than ${other}'s at every point. Do they find different electric fields, E = −∇φ?`,
            right: ["No, exactly the same", "Adding the same number everywhere doesn't change any slope."],
            wrong: [[`Yes, ${who} finds a stronger field`, "The field comes from how φ changes from place to place, not from how high it is.", "value-for-slope"], ["Yes, the fields differ by the same number", "A field is an arrow, and you can't add a number of volts to it. Look at the slopes instead, which are the same.", "number-or-arrow"]],
            solution: ["E is made of the slopes of φ.", `If you lift the whole landscape by ${num(d)}, it's higher everywhere but no steeper anywhere.`, "So both of them have the same slopes and the same field."],
            sense: "That's also why birds can sit safely on a wire at 10,000 volts. There's hardly any difference between one foot and the other.",
            because: `A number that's the same everywhere has a slope of zero, so the ${num(d)} volts drop out when ∇ works on the sum.`,
          };
        },
        (r) => {
          const [what, up] = r.pick([["temperature", "gets warmer"], ["height of the ground", "climbs"], ["air pressure", "leads to higher pressure"]] as const), way = r.pick(["clockwise", "counterclockwise"]);
          return {
            question: `On a map, all the arrows run around a middle point in closed circles, always ${way}. Can they be the gradient of the ${what}?`,
            right: ["No", `If you followed them all the way around, it would be a path that always ${up} and still ends where it started.`],
            wrong: [["Yes, with the highest value in the middle", "Then the arrows would point toward the middle, not around it.", "value-for-slope"], ["Yes, any field of arrows is the gradient of something", "Only a field with no curl is one. If you choose three numbers freely at each place, they usually don't fit any landscape.", "nabla-is-an-arrow"]],
            solution: ["A gradient points in the direction in which the value grows.", `Follow the arrows once around. The value would have to grow the whole way and still be the same at the end.`, "That's impossible. A field like this has a curl, and a gradient has none."],
            sense: "There's a famous drawing of a staircase that goes around a square and climbs forever. You can draw it, but you can't build it.",
            because: "The flow along a circle around the middle doesn't cancel, so somewhere inside the curl isn't zero. For a gradient it would have to be.",
          };
        },
      ],
      3: [
        (r) => {
          const [one, two, more] = r.pick([["the density of the air ρ", "its pressure p", "On a coast in summer the two uphill arrows really do differ, and that's what gets the sea breeze going."], ["the height of a hill h", "the temperature T on it", "The way up and the way to the warm south side don't have to agree."], ["the electric potential φ in a metal plate", "the temperature T in it", "A plate can be hot at its top edge while the potential falls from left to right."]] as const);
          return {
            question: `Take ${one} and ${two}, two number fields. For arrows, A × A = 0. Is the cross product of their two gradients always zero too, since both begin with ∇?`,
            right: ["No, only where their uphill directions line up", "The two gradients belong to different landscapes, so they can point in any two directions."],
            wrong: [["Yes, because ∇ × ∇ is zero", "That's true when both work on the same field, one after the other. Here each ∇ has worked on a field of its own.", "nabla-is-an-arrow"], ["Yes, because the curl of a gradient is zero", "This isn't a curl. It's the cross product of two finished arrows.", "wrong-pairs"]],
            solution: ["Work out each gradient first. At any point, each one is an ordinary arrow.", "The cross product of two arrows is zero only if they lie along the same line.", "The steepest way up in one field doesn't have to be the steepest way up in the other. So in general it isn't zero."],
            sense: more,
            because: "Let one field grow only to the east and the other only to the north. Then the gradients are at right angles, and their cross product is as large as it can be.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["density ρ", "velocity v"], ["temperature T", "velocity v"], ["salt content n", "velocity v"]] as const), letter = a.slice(-1);
          return {
            question: `Water flows and carries something along. The ${a} is a number field and the ${b} is a field of arrows. Which of these is the same as ∇ · (${letter} v)?`,
            right: [`${letter} ∇ · v + v · ∇${letter}`, "∇ works on both parts of the product, one after the other."],
            wrong: [[`${letter} ∇ · v`, `That treats ${letter} as if it were the same everywhere. But it may change from place to place too.`, "nabla-is-an-arrow"], [`${letter} ∇ · v + ∇${letter}`, `The first term is a number and the second is an arrow, so you can't add them.`, "number-or-arrow"], [`v · ∇${letter}`, "That's only the change in what's carried. The water itself may also spread out or close in.", "left-part-out"]],
            solution: [`The x term is the slope of ${letter} vx. By the rule for products it's ${letter} × (slope of vx) + vx × (slope of ${letter}).`, "It works the same way along y and z.", `The first terms add up to ${letter} ∇ · v, and the second ones add up to v · ∇${letter}.`],
            sense: "Each term is a number, as it has to be in a divergence.",
            because: `Try a case you can check: v = (1, 0, 0) and ${letter} = x. Then ${letter} v = (x, 0, 0) has a divergence of 1, and all of it comes from v · ∇${letter}.`,
          };
        },
        {
          question: "In empty space ∇ · E = 0. To find waves of light, we work out ∇ × (∇ × E) there. What is left of it?",
          right: ["−∇²E", "The rule gives ∇(∇ · E) − ∇²E, and the first term is zero."],
          wrong: [["Zero, because ∇ × ∇ is zero", "∇ × (∇T) is zero for a number field T. Here ∇ works twice on a field of arrows, and you have to do the part in parentheses first.", "nabla-is-an-arrow"], ["∇(∇ · E)", "That's exactly the term that drops out, because ∇ · E is zero in empty space.", "wrong-pairs"], ["∇²E", "The size is right, but this term has a minus sign in the rule.", "lost-sign"]],
          solution: ["For any field of arrows ∇ × (∇ × E) = ∇(∇ · E) − ∇²E.", "In empty space there's no charge, so ∇ · E = 0 everywhere, and its gradient is zero too.", "So all that's left is −∇²E."],
          sense: "Together with the other laws, this connects how E bends in space with how it changes in time, and that gives you a wave.",
          because: "Try a wave that runs along x and shakes along y, Ey = sin x. Its curl points along z and is cos x. The curl of that is sin x, along y again. And −∂²/∂x² of sin x is also sin x.",
        },
        (r) => {
          const start = r.pick(["the fourth law, c² ∇ × B = ∂E/∂t + j / ε₀", "Maxwell's fourth law, c² ∇ × B = ∂E/∂t + j / ε₀"]), put = r.pick(["and put in ∇ · E = ρ / ε₀", "and use the first law, ∇ · E = ρ / ε₀"]);
          return {
            question: `Take the divergence of both sides of ${start}, ${put}. The left side becomes zero. What does the rest tell you?`,
            right: ["Where current flows out, the charge gets less: ∇ · j = −∂ρ/∂t", "Charge is never made or lost. That was hidden in the laws all along."],
            wrong: [["There can be no current: j = 0", "Two terms have to add up to zero. That doesn't mean each one is zero.", "value-for-slope"], ["Where current flows out, the charge grows: ∇ · j = ∂ρ/∂t", "The two add up to zero, so one of them has to be negative. Whatever flows out is missing inside.", "lost-sign"], ["B has no divergence", "That's the third law. Here the left side is zero because it's the divergence of a curl, no matter what B is like.", "starting-or-turning"]],
            solution: ["The divergence of a curl is zero, so the left side is ∇ · (∇ × B) = 0.", "On the right, ∇ · ∂E/∂t is how fast ∇ · E changes with time, which is ∂ρ/∂t divided by ε₀.", "So 0 = (∂ρ/∂t + ∇ · j) / ε₀, and ∇ · j = −∂ρ/∂t."],
            sense: "Without the term ∂E/∂t, the law would say that charge can never build up anywhere. That's why this term has to be there.",
            because: "Watch a capacitor being charged. Current runs onto a plate and doesn't leave it, and that's exactly where the charge grows.",
          };
        },
        (r) => {
          const k = r.pick([1, 2, 3, 4, 5]), [u, w, at] = r.pick([["y", "x", 0], ["z", "y", 1], ["x", "z", 2]] as const), put = (n: number) => arrow([0, 1, 2].map((q) => (q === at ? n : 0)));
          const v = `(${[0, 1, 2].map((q) => (q === at ? terms([k, `${u}²`]) : "0")).join(", ")})`, first = `(${[0, 1, 2].map((q) => (q === (at + 2) % 3 ? terms([-2 * k, u]) : "0")).join(", ")})`;
          return {
            question: `Take the flow v = ${v}. What is ∇ × (∇ × v)?`,
            right: [put(-2 * k), `The rule gives ∇(∇ · v) − ∇²v. The divergence is zero, and ∇² of ${terms([k, `${u}²`])} is ${2 * k}.`],
            wrong: [[put(2 * k), "The size is right, but the term ∇²v has a minus sign in the rule.", "lost-sign"], [first, "That's the curl of v. The question asks for the curl of this curl.", "stopped-early"], ["Zero, because it's a curl of a curl", "The divergence of a curl is always zero, but the curl of a curl isn't.", "nabla-is-an-arrow"]],
            solution: [`Use the rule ∇ × (∇ × v) = ∇(∇ · v) − ∇²v.`, `v points along ${w} and changes only along ${u}, so its divergence is zero.`, `∇²v is the slope of the slope. ${terms([k, `${u}²`])} has the slope ${terms([2 * k, u])}, and that has the slope ${2 * k}.`, `With the minus sign, that gives ${put(-2 * k)}.`],
            sense: "You can also go step by step, and a field this simple is a good test of the rule.",
            because: `Do it in two steps. The curl of v is ${first}, and the curl of that is ${put(-2 * k)}.`,
          };
        },
        (r) => {
          const place = r.pick(["in a rock from the Moon", "in a cosmic ray", "in an experiment underground"]);
          return {
            question: `Imagine that a single magnetic pole is found ${place}, a tiny thing with B running out of it on all sides. Which statement would no longer be true?`,
            right: ["B is the curl of another field everywhere", "A curl never has a divergence, but at the pole B would have one."],
            wrong: [["The divergence of a curl is zero", "That's mathematics, a rule about slopes of slopes, and no discovery can change it. B has a divergence at the pole, so B can't be a curl there.", "starting-or-turning"], ["The curl of a gradient is zero", "This rule is true for every number field, with or without magnetic poles.", "starting-or-turning"]],
            solution: ["Where field lines run out on all sides, the divergence is positive. So ∇ · B = 0 would fail at the pole.", "Only a field without divergence can be the curl of another field.", "So you could no longer write B as a curl everywhere. The two rules about ∇ itself stay true."],
            sense: "People have been looking for poles like this for a long time, and nobody has found one for certain.",
            because: "Draw a small ball around the pole. More of B leaves it than enters, but for a curl those two are always equal.",
          };
        },
      ],
    }),
  },
  {
    id: "warmer-than-me", name: "Are my neighbors warmer than I am?",
    spot: "You're given values at neighboring points and need ∇², the slope of the slope. Or you're asked whether a place warms up, cools down or stays the same.",
    teach: [
      "Think of three rooms in a row with thin walls between them. Yours is in the middle, at 18 degrees, with 20 on the left and 22 on the right. Heat comes in from the left in proportion to the difference of 2, and from the right in proportion to 4, so that's 6 together. If the left room were at 14 instead, you'd lose as much to the left as you get from the right, and nothing would change.",
      "So what counts is (left − me) + (right − me), which is left + right − 2 × me. It doesn't matter how warm I am or how warm they are, only whether they're warmer than I am on average.",
      "Now shrink the rooms to points, a distance a apart. A slope is a difference divided by a. What stays in the middle depends on how much this slope changes over the distance a, so we divide by a once more: (left + right − 2 × me) / a². In a plate the neighbors above and below count as well, and in a block so do the ones in front and behind. All of that together is ∇²T.",
      "On an even slope, like 10, 12, 14, the middle is exactly the average. Heat runs through it and none of it stays. You only get a change where there's a bend. At the top of a hump ∇²T is negative, so it sinks. In a dip it's positive, so it fills in.",
    ],
    see: {
      demo: { plot: "heatspot" },
      guess: "A copper rod, D = 1.2, has a hot spot in the middle. Look at the curve at the start. It bends down at the top, and out at 2 cm it bends up. What will happen at these two places in the first second? Guess, then set the time to 1 second.",
      saw: "The top sinks to 54% in that one second. At 2 cm the rod warms up, from 0.14 to 0.30 of the first peak. Nobody told the heat where to go. Every point only compares itself with its neighbors: the top is warmer than they are, and at 2 cm the neighbors are warmer than the point itself, on average.",
    },
    plan: [
      "Write down the value in the middle, the values of the neighbors, and the distance a between them.",
      "Add up the neighbors, and subtract the middle once for each of them.",
      "Divide by a². This is ∇²T.",
      "If it's positive, the neighbors are warmer on average and the middle warms up. If it's negative, the middle cools. If it's zero, nothing changes.",
      "To find out how fast, multiply by D.",
    ],
    say: {
      ask: "Why does a hot spot on a metal plate always fade, and never pull itself together into a sharper one?",
      points: ["Each place warms or cools depending on its neighbors' average", "The hottest place is warmer than all of its neighbors", "So it can only cool", "Farther out, where the curve bends up, the neighbors are warmer on average, so the plate warms up there"],
      model: "Every place on the plate only compares itself with its neighbors. The hottest place is warmer than all of them, so it gives away more than it gets, and it cools. Farther out, where the spot fades into the cool plate, the neighbors are warmer on average, so the plate warms up there. That makes the spot lower and wider. To get sharper, heat would have to flow from a colder place to a hotter one.",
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
            question: `Three points on a long ${metal} rod are next to each other, at equal distances. Their temperatures are ${left}, ${m} and ${right} degrees. What happens to the middle one next?`,
            right: { text: does, value: does, why: `The average of its neighbors is ${deg(average)}, and it's at ${m} itself.` },
            wrong: [
              ...(bend === 0 ? [] : [{ text: "It stays as it is", value: "It stays as it is", why: "Heat does run through it from the warmer side to the colder one. But the two differences aren't equal, so what comes in doesn't match what goes out.", mistake: "left-part-out" }]),
              ...(bend > 0 ? [] : [{ text: "It warms up", value: "It warms up", why: `Heat does come in from the side at ${Math.max(left, right)} degrees. But ${bend < 0 ? "even more" : "just as much"} goes out to the side at ${Math.min(left, right)}.`, mistake: "left-part-out" }]),
              ...(bend < 0 ? [] : [{ text: "It cools down", value: "It cools down", why: `It does lose heat to the side at ${Math.min(left, right)} degrees. But ${bend > 0 ? "even more" : "just as much"} comes in from the side at ${Math.max(left, right)}.`, mistake: "left-part-out" }]),
            ],
            solution: [`On the left the difference is ${left} − ${m} = ${num(l)}, and on the right it's ${right} − ${m} = ${num(q)}.`, `The heat that flows in is proportional to these differences, and together they make ${num(l)} ${plus(q)} = ${num(bend)}.`, bend > 0 ? "That's positive, so more comes in than goes out, and the point warms up." : bend < 0 ? "That's negative, so more goes out than comes in, and the point cools down." : "That's zero, so just as much comes in as goes out."],
            sense: "Here's a quick test: is the middle below or above the average of its two neighbors?",
            proof: () => { const next = m + 0.1 * (left - m) - 0.1 * (m - right); return next > m + 1e-9 ? "It warms up" : next < m - 1e-9 ? "It cools down" : "It stays as it is"; },
          };
        }
        const value = bend / (a * a);
        if (bend === 0) return null;
        return {
          question: `Three points on a rod are ${num(a)} cm apart, with temperatures of ${left}, ${m} and ${right} degrees. How large is ∂²T/∂x² at the middle one?`,
          ...asked(r, "°/cm²", "There's one slope on each side of the middle. How much does the slope change from one to the other, for each centimeter?", { value, why: `(${left} + ${right} − 2 × ${m}) / ${num(a)}² = ${num(bend)} / ${num(a * a)} = ${num(value)}.` }, [
            { value: (left + right - m) / (a * a), why: "The middle has two neighbors, and we compare it with each of them. So you have to subtract it twice.", mistake: "left-part-out", work: [`${left} + ${right} − ${m} = ${num(left + right - m)}`, ...(a === 1 ? [] : [`${num(left + right - m)} / ${num(a * a)} = ${num((left + right - m) / (a * a))}`])] },
            { value: bend / a, why: `You divided by the distance only once, which turns differences into slopes. To get how fast the slope changes, divide by ${num(a)} cm again.`, mistake: "stopped-early", work: [`${num(bend)} / ${num(a)} = ${num(bend / a)}`] },
            { value: bend / 2, why: "That's the average of the neighbors minus the middle. It's ½ a² times the answer.", mistake: "stopped-early", work: [`${num((left + right) / 2)} − ${m} = ${num(bend / 2)}`] },
            { value: (right - left) / (2 * a), why: "That's the slope from the first point to the last. The question is how the slope itself changes.", mistake: "value-for-slope", work: [`(${right} − ${left}) / ${num(2 * a)} = ${num((right - left) / (2 * a))}`] },
          ]),
          solution: [`The slope on the left is (${m} − ${left}) / ${num(a)} = ${deg(-l / a)} per cm, and on the right it's (${right} − ${m}) / ${num(a)} = ${num(q / a)}.`, `So the slope changes by ${num(q / a)} − ${p(-l / a)} = ${num(bend / a)} over ${num(a)} cm.`, `That makes ∂²T/∂x² = ${num(bend / a)} / ${num(a)} = ${deg(value)} per square centimeter.`],
          sense: value > 0 ? "It's positive, so the curve bends up. The neighbors are warmer on average, and the middle will warm up." : "It's negative, so the curve bends down. The neighbors are colder on average, and the middle will cool.",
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
            question: `A thin square plate is wrapped in insulation, so heat moves only along it. One point is at ${m} degrees. Three of its four nearest neighbors, all equally far away, are at ${four[0]}, ${four[1]} and ${four[2]} degrees. How warm does the fourth one have to be for the middle to keep its temperature right now?`,
            right: { value, why: `The average of the four must be ${m}, so together they make 4 × ${m} = ${4 * m}. The three make ${three}, and ${4 * m} − ${three} = ${value}.` },
            wrong: [
              { value: three / 3, why: "That's the average of the three. But it isn't the temperature of the middle, and the fourth one has to make up for that.", mistake: "left-part-out", work: [`${three} / 3 = ${num(three / 3)}`] },
              { value: m, why: `Then the fourth one would do nothing at all, and the other three would still ${three > 3 * m ? "warm" : "cool"} the middle.`, mistake: "left-part-out" },
              { value: three - 2 * m, why: "You have to subtract the middle once for each neighbor, and there are four, two in each direction.", mistake: "left-part-out", work: [`${three} − 2 × ${m} = ${num(three - 2 * m)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "°", hint: "When does a point keep its temperature? Compare it with the average of all four neighbors." },
            solution: ["A point keeps its temperature when ∇²T is zero there, which means it's exactly at the average of its neighbors.", `So the four together must make 4 × ${m} = ${4 * m}.`, `Three of them make ${four[0]} + ${four[1]} + ${four[2]} = ${three}.`, `That leaves ${4 * m} − ${three} = ${value} degrees for the fourth one.`],
            sense: `On average the other three are ${three > 3 * m ? "warmer" : three < 3 * m ? "colder" : "neither warmer nor colder"} than the middle, so the fourth one has to be ${value < m ? "colder" : value > m ? "warmer" : "just as warm"}.`,
            proof: () => solve((t) => [four[0], four[1], four[2], t].reduce((s, n) => s + (n - m), 0), -300, 600),
          };
        }
        const lap = bend / (a * a), value = D * lap;
        return {
          question: `For ${/^[ai]/.test(metal) ? "an" : "a"} ${metal} plate, D = ${D} cm² per second. One point is at ${m} degrees, and its four nearest neighbors, each ${num(a)} cm away, are at ${four.join(", ").replace(/, (\d+)$/, " and $1")}. How fast does its temperature change, in degrees per second?`,
          ...asked(r, "°/s", "Find ∇²T first: add up the four neighbors, subtract the middle four times, and divide by a². Then multiply by D.", { value, why: `∇²T = (${sum} − 4 × ${m}) / ${num(a)}² = ${num(lap)}, and ${D} × ${p(lap)} = ${deg(value)} per second.` }, [
            { value: lap, why: `That's ∇²T. How fast the temperature changes also depends on the material, so multiply by D.`, mistake: "stopped-early", work: [`${num(bend)} / ${num(a * a)} = ${num(lap)}`] },
            { value: (D * (sum - 2 * m)) / (a * a), why: "You subtracted the middle only twice. It has four neighbors, two in each direction.", mistake: "left-part-out", work: [`${sum} − 2 × ${m} = ${num(sum - 2 * m)}`, `${num(sum - 2 * m)} × ${D} / ${num(a * a)} = ${num((D * (sum - 2 * m)) / (a * a))}`] },
            { value: value / 4, why: "You used the average of the neighbors minus the middle. In ∇²T you add up all four differences.", mistake: "stopped-early", work: [`${num(sum / 4)} − ${m} = ${num(bend / 4)}`] },
            { value: (D * (off[0] + off[1])) / (a * a), why: "You counted only two of the neighbors. The other two are along the second direction, and heat flows there as well.", mistake: "left-part-out" },
          ]),
          solution: [`Together the neighbors make ${four.join(" + ")} = ${sum}. Subtract the middle once for each: ${sum} − 4 × ${m} = ${num(bend)}.`, `Divide by a²: ∇²T = ${num(bend)} / ${num(a * a)} = ${deg(lap)} per square centimeter.`, `∂T/∂t = D ∇²T = ${D} × ${p(lap)} = ${deg(value)} per second.`],
          sense: `The neighbors are at ${deg(sum / 4, 4)} on average, so the middle should ${value > 0 ? "warm up" : "cool"}, and it does. As it gets closer to them, the change slows down.`,
          // Heat crosses four little walls, one to each neighbor.
          proof: () => { let gain = 0; for (const t of four) { const slopeIn = (t - m) / a; gain += (D * slopeIn * a) / (a * a); } return gain; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [x, y] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], c = r.pick([0, 2, 3, 4]), k = -(x + y);
        if (k === 0) return null;
        return {
          question: `In a region with no charge, the electric potential is φ = ${terms([x, "x²"], [y, "y²"])} + k z²${c ? ` + ${terms([c, "x"])}` : ""}. Use Maxwell's first law, ∇ · E = ρ / ε₀, and E = −∇φ. What is k?`,
          ...asked(r, "", "There's no charge, so ∇ · E = 0. And ∇ · E is −∇ · (∇φ).", { value: k, why: `Without charge, ∇²φ = 0. The slopes of the slopes are ${num(2 * x)}, ${num(2 * y)} and 2k, so k = ${num(k)}.` }, [
            { value: -k, why: "The three must cancel, so k needs the opposite sign from the other two together.", mistake: "lost-sign", work: [`${num(x)} ${plus(y)} = ${num(-k)}`] },
            { value: -x, why: "You balanced only the x direction. The potential bends along y as well.", mistake: "left-part-out", work: [`${num(x)} + k = 0`] },
            { value: 2 * k, why: "The slope of the slope of k z² is 2k, not k.", mistake: "stopped-early", work: [`k = −(${num(2 * x)} ${plus(2 * y)}) = ${num(2 * k)}`] },
          ], 0.4),
          solution: ["With no charge, ∇ · E = 0. Put in E = −∇φ, and you get ∇ · (∇φ) = ∇²φ = 0.", `Along x, ${terms([x, "x²"])} has the slope ${terms([2 * x, "x"])}, and that has the slope ${num(2 * x)}.${c ? ` The term ${terms([c, "x"])} has the same slope everywhere, so it adds nothing.` : ""}`, `Along y it's ${num(2 * y)}, and along z it's 2k.`, `${num(2 * x)} ${plus(2 * y)} + 2k = 0, so k = ${num(k)}.`],
          sense: "In empty space, the potential at a point is the average of its neighbors. If it bends up along one direction, it has to bend down along another.",
          // The middle must have the average voltage of its six neighbors.
          proof: () => solve((q) => { const f = (u: number, v: number, w: number) => x * u * u + y * v * v + q * w * w + c * u; return f(1, 0, 0) + f(-1, 0, 0) + f(0, 1, 0) + f(0, -1, 0) + f(0, 0, 1) + f(0, 0, -1) - 6 * f(0, 0, 0); }, -40, 40),
        };
      }
      if (kind === 1) {
        const rate = r.pick([4, 6, 8, 9, 12, 18, 20]), w = r.pick([2, 3, 4, 5]), high = r.pick([1, 2, 3, 0.5]), value = (rate * high) / (w * w);
        if (Math.abs(high - w) < 0.1) return null;
        return {
          question: `The top of a narrow hot spot on a long ${metal} rod starts out cooling by ${rate} degrees per second. On another ${metal} rod there's a hot spot with the same shape, but it's ${w} times as wide${high === 1 ? " and just as high" : high < 1 ? " and only half as high" : ` and ${high} times as high`}. How fast does its top cool at first?`,
          right: { value, why: `Every slope is ${w} times gentler, so the slope of the slope is ${w * w} times smaller.${high === 1 ? "" : ` The height makes it ${high < 1 ? "half" : `${high} times`} as large.`} So we get ${rate}${high === 1 ? "" : ` × ${high}`} / ${w * w} = ${num(value)}.` },
          wrong: [
            { value: (rate * high) / w, why: `That's what happens to the slopes. But ∇²T is the slope of a slope, so the width counts twice.`, mistake: "stopped-early", work: [`${rate}${high === 1 ? "" : ` × ${high}`} / ${w} = ${num((rate * high) / w)}`] },
            { value: rate * high * w * w, why: "A wide spot bends more gently, so it changes more slowly, not faster.", mistake: "turned-over", work: [`${rate}${high === 1 ? "" : ` × ${high}`} × ${w * w} = ${num(rate * high * w * w)}`] },
            { value: rate / (w * w), why: "You left out the height. A higher hump has steeper sides, and a lower one has gentler sides.", mistake: "left-part-out", work: [`${rate} / ${w * w} = ${num(rate / (w * w))}`] },
            { value: rate * high, why: "You left out the width. If you stretch the same hump sideways, its slopes get gentler.", mistake: "left-part-out" },
          ],
          typed: { unit: "°/s", hint: "What happens to each slope if you draw the same hump wider? And what happens to the slope of the slope?" },
          solution: ["The rate is D times the slope of the slope at the top, and D is the same for both rods.", `Since it's ${w} times as wide, every slope is ${w} times gentler, and it also changes over ${w} times the distance. So the slope of the slope is ${w} × ${w} = ${w * w} times smaller.`, `${high === 1 ? "The height is the same." : `It's ${high < 1 ? "half" : `${high} times`} as high, which makes it ${high < 1 ? "half" : `${high} times`} as large.`}`, `${rate}${high === 1 ? "" : ` × ${high}`} / ${w * w} = ${deg(value)} per second.`],
          sense: "Fine details vanish first, and broad ones last a long time.",
          proof: () => { const hump = (h: number, wide: number) => (x: number) => h / (1 + (x / wide) ** 2), bend = (f: (x: number) => number) => (f(0.001) - 2 * f(0) + f(-0.001)) / 1e-6; return (rate * bend(hump(high, w))) / bend(hump(1, 1)); },
        };
      }
      const [thing, K, s, mm, T0] = r.pick([["a uranium fuel rod in a reactor", 3, r.pick([2, 3, 4]) * 1e8, 1, r.pick([500, 600, 800])], ["the pellet of plutonium that powers a space probe", 5, r.pick([4, 5, 6]) * 1e6, 5, r.pick([800, 900, 1000])], ["a thick block of fresh concrete", 1.5, r.pick([1000, 1200, 1500]), 200, r.pick([30, 40, 50])], ["a large compost heap", 0.4, r.pick([200, 250, 300]), 200, r.pick([40, 45, 50, 55])]] as const);
      const mean = T0 + r.int(0, 9) * (T0 > 100 ? 10 : 1), step = mm / 1000, extra = (s * step * step) / (6 * K), where = mm >= 100 ? `${mm / 10} cm` : `${mm} mm`;
      return {
        question: `Inside ${thing}, heat is made everywhere, ${num(s)} watts in each cubic meter, and κ = ${K}. The temperatures have settled, so all the heat that's made must flow away: ∇ · h = ${num(s)}, with h = −κ ∇T. The six nearest neighbors of a point, each ${where} away, are at ${mean} degrees on average. How warm is the point itself?`,
        right: { value: mean + extra, why: `κ ∇²T = −${num(s)}, so the point is warmer than its neighbors by ${num(s)} × ${num(step)}² / (6 × ${K}) = ${deg(extra)}. That makes ${num(mean + extra, 4)}°.` },
        wrong: [
          { value: mean, why: "It would be at the average of its neighbors if no heat were made in it. But some is, and that heat needs a slope to flow away.", mistake: "left-part-out" },
          { value: mean - extra, why: "You lost the sign. A place that makes heat has to be warmer than its neighbors, or the heat couldn't leave it.", mistake: "lost-sign", work: [`${mean} − ${num(extra)} = ${num(mean - extra, 4)}`] },
          { value: mean + 6 * extra, why: "There are six neighbors, and heat flows out toward each of them. So a sixth of this difference is enough.", mistake: "stopped-early", work: [`${num(s)} × ${num(step)}² / ${K} = ${num(6 * extra)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "°", hint: "Put the two equations together: ∇²T = −(heat made) / κ. And ∇²T is the six differences to the neighbors, added up and divided by a²." },
        solution: [
          `Put h = −κ ∇T into ∇ · h = ${num(s)}. Then κ ∇²T = −${num(s)}, and ∇²T = −${num(s)} / ${K} = ${deg(-s / K, 4)} per square meter.`,
          `With six neighbors, ∇²T = 6 × (average − T) / a², where a = ${num(step)} m.`,
          `So T − average = ${num(s / K, 4)} × ${num(step)}² / 6 = ${deg(extra)}.`,
          `T = ${mean} + ${num(extra)} = ${deg(mean + extra, 4)}.`,
        ],
        sense: "It's warmer than its surroundings, as it has to be, because the heat it makes flows down the slope to them.",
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
    "bsz5ae": {
      idea: "straight-through", level: 2,
      typed: [
        { value: 600, why: "That's what goes through if the surface faces the flow. It's tilted, so it catches less.", mistake: "whole-arrow", work: ["200 × 3 = 600 J/s"] },
        { value: 519.6, why: "You took the sine of 60°. That goes with an angle measured from the surface itself, but this one is measured from its normal.", mistake: "wrong-line-angle", work: ["200 × 3 × 0.866 = 519.6 J/s"] },
        { value: 100, why: "That goes through one square meter, and the surface has 3 of them.", mistake: "stopped-early", work: ["200 × 0.5 = 100 J/s"] },
        { value: 1200, why: "You divided by the cosine. But no tilt lets more through than facing the flow does.", mistake: "turned-over", work: ["600 / 0.5 = 1,200 J/s"] },
      ],
      solution: ["If it faced the flow, the surface would let 200 × 3 = 600 joules through each second.", "Its normal n is turned 60° away from the flow. Only the part of h along n goes through, and that's the fraction cos 60° = 0.5.", "600 × 0.5 = 300 joules each second."],
      sense: "Tilted by 60°, it catches just as much as a surface of 1.5 square meters that faces the flow. That's the size of its shadow.",
    },
    // Why is A · (A × B) always zero?
    hhsbb7: {
      idea: "dot-and-cross", level: 2, options: [{ mistake: "number-or-arrow" }, null, { mistake: "left-part-out", work: ["A × B is zero for arrows along the same line."] }],
      solution: ["A × B is an arrow at right angles to both A and B.", "The dot product with A picks out the part of this arrow along A.", "At a right angle there's no such part, so the result is zero, whatever A and B are."],
      sense: "Try it with A = (1, 0, 0) and B = (0, 1, 0). Then A × B = (0, 0, 1), and its dot product with A is 0.",
    },
    // Where on a hill is the gradient zero?
    "6qyltt": {
      idea: "uphill-arrow", level: 1, options: [null, { mistake: "value-for-slope" }, { mistake: "value-for-slope" }],
      solution: ["The gradient points uphill, and its length tells you how steep the hill is there.", "At the very top no direction leads up, and the same is true on level ground. So the arrow has length zero there.", "It's longest on the steepest part."],
      sense: "Put a ball down. If it stays where it is, the gradient there is zero.",
    },
    // The temperature rises 12 degrees over 4 cm of wall.
    kyquoy: {
      idea: "uphill-arrow", level: 1,
      typed: [
        { value: 48, why: "You multiplied. But the same rise over a longer distance is gentler, so you have to divide by the distance.", mistake: "turned-over", work: ["12 × 4 = 48"] },
        { value: 1 / 3, why: "You divided the wrong way around. That's how many centimeters it takes to rise one degree.", mistake: "turned-over", work: ["4 / 12 = 0.333"] },
        { value: 12, why: "12 degrees is the whole rise over 4 cm. The gradient is the rise for each single centimeter.", mistake: "stopped-early", work: ["12 degrees in all"] },
      ],
      solution: ["A gradient tells you how much the temperature changes for each centimeter.", "12 degrees are spread over 4 cm, so each centimeter gets 12 / 4 = 3 degrees."],
      sense: "Four centimeters at 3 degrees each make 12 degrees again.",
    },
    // A fly in a greenhouse.
    s270nw: {
      idea: "uphill-arrow", level: 2,
      typed: [
        { value: 6, why: "You lost the minus sign for the north. It gets colder in that direction, so you have to subtract that part.", mistake: "lost-sign", work: ["2 + 1 + 3 = 6"] },
        { value: 2, why: "You counted only the part to the east. The fly also went north and up.", mistake: "left-part-out", work: ["0.5 × 4 = 2"] },
        { value: 1, why: "You left out the way up. It's short, but the slope is steepest in that direction.", mistake: "left-part-out", work: ["2 − 1 = 1"] },
        { value: 2.3, why: "You added the three slopes. Each of them is for one meter, and the fly went farther than that.", mistake: "stopped-early", work: ["0.5 − 0.2 + 2 = 2.3"] },
      ],
      solution: ["For each direction, take slope times distance.", "East: 0.5 × 4 = 2. North: −0.2 × 5 = −1. Up: 2 × 1.5 = 3.", "Together 2 − 1 + 3 = 4 degrees warmer."],
      sense: "The route doesn't matter. Whether the fly goes up first or last, it ends up at the same temperature.",
    },
    // How is the flow of heat related to the gradient of temperature?
    "122vav0": {
      idea: "heat-downhill", level: 1, options: [{ mistake: "heat-uphill" }, null, { mistake: "value-for-slope" }],
      solution: ["The gradient ∇T points toward where it's warmer.", "Heat flows from hot to cold, so it goes the opposite way: h = −κ ∇T.", "Where the temperature falls more steeply, more heat flows."],
      sense: "A coat spreads the same difference over a longer distance. The slope gets gentler, so less heat leaves you.",
    },
    // A wall has 12 square meters of foam, 0.1 m thick.
    "1nk4fgt": {
      idea: "heat-downhill", level: 2,
      typed: [
        { value: 1.2, why: "You multiplied by the thickness. But thicker foam must let less heat through.", mistake: "turned-over", work: ["0.04 × 12 × 25 × 0.1 = 1.2 W"] },
        { value: 10, why: "That goes through one square meter, and the wall has 12.", mistake: "stopped-early", work: ["0.04 × 25 / 0.1 = 10 W"] },
        { value: 12, why: "You left out the thickness. The temperature falls 25 degrees over 0.1 m, so the slope is 250 degrees per meter.", mistake: "left-part-out", work: ["0.04 × 12 × 25 = 12"] },
        { value: 3000, why: "You left out the material. κ tells you how well it conducts heat.", mistake: "left-part-out", work: ["12 × 25 / 0.1 = 3,000"] },
      ],
      solution: ["The temperature falls 25 degrees over 0.1 m, which is a slope of 250 degrees per meter.", "The heat through each square meter is κ × slope = 0.04 × 250 = 10 W.", "There are 12 square meters: 12 × 10 = 120 W."],
      sense: "One person at rest gives off about that much. With brick instead of foam, it would be 15 times more.",
    },
    // Water moves with velocity (2x, 3y, −z).
    syet0g: {
      idea: "what-starts-here", level: 1,
      typed: [
        { value: 6, why: "You lost the minus sign. Along z the water closes in, so that slope is negative.", mistake: "lost-sign", work: ["2 + 3 + 1 = 6"] },
        { value: 5, why: "You left out the slope along z. −z changes by −1 for each meter.", mistake: "left-part-out", work: ["2 + 3 = 5"] },
        { value: 2, why: "That's only the slope along x. The other two directions count as well.", mistake: "left-part-out" },
        { value: Math.sqrt(14), why: "That's the length of an arrow with parts 2, 3 and −1. But a divergence is a plain sum, not the length of an arrow.", mistake: "number-or-arrow", work: ["√(2² + 3² + 1²) = 3.74"] },
      ],
      solution: ["Follow each part along its own direction.", "vx = 2x grows by 2 for each meter along x, vy = 3y grows by 3 along y, and vz = −z falls by 1 along z.", "2 + 3 − 1 = 4 per second."],
      sense: "It's positive, so more leaves each small box than enters it. New water would have to well up everywhere.",
    },
    // A river flows straight east. You drop in a tiny paddle wheel.
    "12k5os3": {
      idea: "little-wheel", level: 2, options: [{ mistake: "turning-needs-circles" }, { mistake: "starting-or-turning" }, null],
      solution: ["Look at the two sides of the wheel. The water is faster north of the axle than south of it.", "So the north side gets pushed east harder than the south side, and the wheel turns clockwise, as seen from above.", "In the curl, this is the term −∂vx/∂y. It isn't zero, even though all the water runs straight."],
      sense: "You can see it on a straight river, where leaves near the bank spin as they drift.",
    },
    // Near charges at rest, ∇ × E = 0 everywhere.
    f8o9ym: {
      idea: "nabla-twice", level: 2, options: [{ mistake: "value-for-slope" }, { mistake: "starting-or-turning" }, null],
      solution: ["The curl of a gradient is always zero, and that works backward too: a field with no curl anywhere is a gradient.", "So there's one number at each point whose slopes make up the whole field.", "For E, that number is the electric potential φ, with a minus sign: E = −∇φ."],
      sense: "If you carry a charge around any loop near charges at rest, it gains nothing. So every point can have its own fixed potential.",
    },
    // Water spreads over a plate from a jet in the middle, 1 m/s everywhere.
    "3n6e6i": {
      idea: "what-starts-here", level: 3, options: [null, { mistake: "same-speed-no-source" }, { mistake: "lost-sign" }],
      solution: ["Take a small patch between two circles, and count what comes in and what goes out.", "The water comes in through the inner edge and goes out through the outer edge, at the same speed and the same depth.", "The outer edge is longer, so more goes out than comes in. The divergence is positive.", "You can see it with straight x and y too. If you're moving out along x, the arrows fan out to the sides, so vy grows along y."],
      sense: "In a real sheet no water wells up, so it can't keep both its speed and its depth. It gets slower or thinner.",
    },
    // Three points on a rod lie 1 cm apart, 20, 23 and 30 degrees.
    p3oczv: {
      idea: "warmer-than-me", level: 2,
      typed: [
        { value: 5, why: "That's the slope from the first point to the last. The question is how fast the slope itself changes.", mistake: "value-for-slope", work: ["(30 − 20) / 2 = 5"] },
        { value: 2, why: "That's the average of the neighbors minus the middle. It's ½ a² times the answer, so with a = 1 cm it's half of it.", mistake: "stopped-early", work: ["25 − 23 = 2"] },
        { value: 27, why: "You subtracted the middle only once. We compare it with two neighbors, so it counts twice.", mistake: "left-part-out", work: ["20 + 30 − 23 = 27"] },
        { value: 10, why: "You added the two slopes. The question is how much the slope changes from one to the other.", mistake: "lost-sign", work: ["3 + 7 = 10"] },
      ],
      solution: ["From the first point to the second, the slope is 23 − 20 = 3 degrees per cm.", "From the second to the third, it's 30 − 23 = 7 degrees per cm.", "The slope has grown by 7 − 3 = 4 over one centimeter, so ∂²T/∂x² is 4 degrees per square centimeter.", "You can check it the other way: 20 + 30 − 2 × 23 = 4."],
      sense: "It's positive, so the neighbors are warmer on average, 25 compared with 23. The middle point will warm up.",
    },
  },
};
