import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "cover-cuts-image", habit: "picture", name: "Took the lens for a window",
    thinking: "When you pull a curtain halfway across a window, half of the view is gone. A lens is a piece of glass too, and you look through it. So half a lens should give half a picture.",
    why: [
      "Hold a magnifying glass between a bright window and a white wall, until a small picture of the window is sharp on the wall. Now cover half of the glass with your hand. The whole window stays there, only darker.",
      "Follow one point of the scene, the top of a tree. Its light spreads out and falls on every part of the lens, and every part sends it to the same point of the picture. Take half of these ways away, and the other half still leads there.",
    ],
    fix: "Ask it for one point: is there still some way open from this point through the lens to its image? If yes, the point is in the picture.",
    always: "Every part of a lens makes the whole picture.",
  },
  {
    id: "seen-means-there", habit: "viewpoint", name: "Took what you see for light that is there",
    thinking: "You see a picture at a certain place, as clearly as you see a cup on the table. So seeing and light seem to be one and the same: where you see a picture there should be light, and where no screen shows one there should be nothing.",
    why: [
      "Look at yourself in the bathroom mirror. You see your face half a meter behind the glass. Now think of the other side of that wall, perhaps a dark closet. Nobody would find your face shining in there.",
      "Your eye only tells you where the light seems to come from. If the rays really meet at a place, the image is there, with paper or without. If they only look as if they came from it, the place is empty.",
    ],
    fix: "Follow the rays after the lens or mirror. Do they come together, or do they go on spreading?",
    always: "Paper catches light only where rays really meet.",
  },
  {
    id: "glass-alone", habit: "part", name: "Looked at the glass alone",
    thinking: "The lens is the thing in your hand. Its glass and its curves do not change when you put it somewhere else. So its strength should stay the same as well.",
    why: [
      "Drop a glass marble into a glass of water and then into a glass of cooking oil. In the oil it nearly disappears, though the marble is the same. Oil slows light almost as much as glass does, so nothing bends any more.",
      "Bending happens at a surface, and a surface has two sides. What counts is how much slower light is on one side than on the other.",
    ],
    fix: "Divide the index of the lens by the index of what is around it. Only the part of that above 1 bends the light.",
    always: "Ask what is around the glass. Only the difference bends light.",
  },
  {
    id: "difference-counts", habit: "adding", name: "Counted all of n, not the difference",
    thinking: "Water bends light, glass bends light, and the index n stands for the bending. So it seems natural to put the whole n into the sum, or to let two materials help each other.",
    why: [
      "Take a material with n = 1.001, almost like air. If the whole n counted, a lens made of it would still be two thirds as strong as one of glass. But nobody could even see such a lens in the air. It does practically nothing.",
      "What makes a lens is the extra time that light needs in it, compared with the same way through what is around it. For glass in air that is n − 1, for glass in water far less.",
    ],
    fix: "Write n − 1 for air around the glass, and n₂ − n₁ in general. Test it with two equal materials: then nothing must bend.",
    always: "Two equal materials bend nothing. So the difference must count.",
  },
  {
    id: "added-wrong", habit: "adding", name: "Added what does not add",
    thinking: "Two lenses or two distances, two numbers, one result: adding them, or taking one from the other, comes first to mind. With steps along a road and with prices it works, so it seems a safe thing to do.",
    why: [
      "Put a second magnifying glass on top of the first one, and the spot of sunlight comes closer to the glass, not farther away. If focal lengths added up, two strong lenses would make one weak one.",
      "What adds up is the bending, and that is one divided by f. Enlargements do not add either. A picture that is made 3 times larger and then 4 times larger once more is 12 times larger, not 7.",
    ],
    fix: "Add strengths, 1/f, and never the focal lengths. Multiply enlargements.",
    always: "Strengths add, enlargements multiply, focal lengths do neither.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and it took some work. But it is a number from the middle of the way, such as 1/f in place of f, or the first image in place of the last.",
    why: [
      "The size shows it. An answer like 0.04 cm for a focal length would be a lens that burns a hole right at its own surface. It is 1/f, and turned over it is 25 cm.",
      "Say your number in a full sentence: \"this is one over the distance\", \"this is where the first lens would put it\". Then the missing step is plain to see.",
    ],
    fix: "Write down what each number means and in which unit. Compare the last one with the question.",
    always: "Name your number. Does it need turning over, or one more step?",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right rule and the right numbers. But in this rule a hollow face, an image on the near side, or light that is already coming together counts as negative. It is easy to write down only the size.",
    why: [
      "Take a pair of glasses for nearsighted eyes. In the middle they are thinner than at the edge. Hold them in the sun: they make no bright spot, only a pale ring around a shadow. If you count the hollow faces as plus, the rule would promise you a bright spot.",
      "The minus is not a detail. It says on which side of the lens something is, or whether the light gathers or spreads.",
    ],
    fix: "Before you put in a number, ask: does this face bulge outward or is it hollow? Do the rays come from this point, or are they on their way to it?",
    always: "Bulging and real: plus. Hollow or only seeming: minus.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One part of the problem stands out, and you worked with that. A second face, a second stretch of the way, or a second lens is easy to overlook, because the first one already gave a result.",
    why: [
      "Bend a small loop at the end of a thin wire, dip it into water and look at print through the drop that hangs in it. It bulges on both sides and enlarges the letters. A drop on a window pane has only one round side, and it is a weaker lens. Each face does its own share.",
      "It is the same with stretches. The light goes to the lens and then away from it, and on both of these ways the path over the edge is the longer one.",
    ],
    fix: "Go along the way of the light and count: every face, every stretch, every lens.",
    always: "Walk along with the light and count every face and stretch.",
  },
  {
    id: "wrong-zero", habit: "viewpoint", name: "Measured from the wrong place",
    thinking: "The number is right, but it is a distance from somewhere else: from the first lens and not the second, from the lens and not the focus, or from the front and not the back. In the text all of them are just centimeters.",
    why: [
      "\"The bakery is 200 m away\" is true at your door and wrong at the next corner. Every distance has a place where it begins, and formulas are strict about that.",
      "1/s + 1/s′ = 1/f counts both distances from the lens. In x x′ = f² they are counted from the two focal points. And for the second lens everything begins anew at the second lens.",
    ],
    fix: "Draw a line with the lens on it. Mark every point and write the distance between neighbors. Then read off the distance that the formula wants.",
    always: "Ask of every distance: measured from where?",
  },
  {
    id: "image-at-focus", habit: "names", name: "Put the image at the focal point",
    thinking: "The focal point is where a lens brings the light together. So the image should be there, one focal length behind the lens, whatever the object is.",
    why: [
      "That is true for light from very far away. Hold a magnifying glass so that a distant tree is sharp on a card. Now do the same with a lamp on the table, and you have to move the card farther back.",
      "Light from a near point spreads more strongly when it reaches the lens. The lens bends it just as much as before, so it needs a longer way to come together.",
    ],
    fix: "Use f for the image only when the object is very far away, such as the Sun. Otherwise work out s′ from 1/s + 1/s′ = 1/f.",
    always: "Only light from far away meets at the focus.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then multiplied in place of dividing, or put the fraction the other way up. In a rule full of fractions that happens fast.",
    why: [
      "Push one number to an extreme and watch. A huge index should make a pool look very shallow, so n belongs below. A very wide telescope should see very fine detail, so its width belongs below as well.",
      "Daily life helps too. Every pool looks shallower than it is, and nobody has ever stepped into one that was less deep than it seemed.",
    ],
    fix: "Before you calculate, say in words: more of this gives more or less of that. Then see whether your number agrees.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "even-growth", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as high, twice as much. Twice as far, twice as large. That is right so often that it feels like a rule for everything.",
    why: [
      "Lay a long ruler on a big ball. At 1 cm from the point where it touches, the gap under it is tiny. At 2 cm it is four times as wide, and at 10 cm a hundred times. The gap goes with the square.",
      "Distances of images do not go evenly either. Move the lamp from 20 to 40 cm in front of a lens with f = 10 cm, and the image moves only from 20 to 13 cm.",
    ],
    fix: "Look at the rule and find the power: h² or 1/s. Put in both cases and compare the results.",
    always: "Look for the square or the fraction before you double anything.",
  },
  {
    id: "units-mixed", habit: "units", name: "Mixed two units",
    thinking: "The numbers stood in the text side by side, such as 20 and 1, and you put them into the rule as they were. But one was in millimeters and the other in meters. Or the rule or the question wanted another unit than the one you had.",
    why: [
      "Test it with the result. A slanted way that is 200 mm longer on a trip of 1 m would mean a corner that you can see from across the room. For a lens it is a fraction of a millimeter.",
      "The same length can be called 1, 100 or 1,000. The rule cannot know which one you meant.",
    ],
    fix: "Before you calculate, write all the lengths in one unit. Millimeters are handy for lenses.",
    always: "One unit for all lengths, before the first calculation.",
  },
  {
    id: "larger-is-sharper", habit: "names", name: "Took larger for sharper",
    thinking: "A telescope makes things bigger and seems to bring them closer. So a larger telescope should do more of the same, and enough enlarging should show anything you like.",
    why: [
      "Take a photo with your phone and enlarge it with two fingers, again and again. At first you see more. Then the squares get larger, and nothing new comes out. The detail was never in the picture.",
      "A telescope has the same limit from the start. Each star is a small blur, and its size comes from the width of the opening. A stronger eyepiece makes the blur larger too.",
    ],
    fix: "Ask two separate questions. How large does it look? And how fine is the smallest detail that the opening lets through, about λ/D?",
    always: "Enlarging shows detail only until you see the blur.",
  },
  {
    id: "rule-out-of-place", habit: "limits", name: "Used a true rule in the wrong place",
    thinking: "The rule was right every time so far, so you used it here too. But each rule was made for a certain case: s/n for a flat surface, the short lens formula for thin glass, a small upside-down picture for things far away, and the whole picture from half a lens for a picture that is in focus.",
    why: [
      "A ball of glass shows it. The formula for thin lenses gives f = R for n = 1.5, so the light should meet right at the back of the ball. In truth it meets half a radius behind it. On its way through the thick glass the ray comes closer to the middle, and the formula knows nothing of that.",
      "A blurred lamp shows it too. In focus the light of all parts of the lens meets in one point. Out of focus it does not, and then each part of the lens does have its own place in the blur.",
    ],
    fix: "Say the condition along with the rule: \"for thin lenses\", \"for rays near the middle\", \"for a picture in focus\". Then check whether it holds here.",
    always: "Say the condition together with the rule.",
  },
];

const D = Math.PI / 180;
/** Numbers in the middle of a sum keep four digits, and the sum goes on from these, so that it comes out right as it is written. */
const fine = (x: number) => round(x, 4);
/** The very number that `num` writes. */
const shown = (x: number) => (Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? x : round(x));
/** Small numbers down to a ten-thousandth as 0.0005, the way the lesson writes a wavelength. In a division a power of ten needs brackets. */
const small = (x: number) => (x >= 1e-4 && x < 1e-3 ? String(round(x)) : num(x));
const below = (x: number) => (small(x).includes("×") ? `(${small(x)})` : small(x));
type Wrong = Made["wrong"][number];
/** The same problem with choices in place of the box. */
const withChoices = ({ typed, ...made }: Made & { typed: { unit: string } }): Made => {
  const say = (v: Wrong["value"]) => (typeof v === "string" ? v : `${num(v)}${typed.unit ? " " : ""}${typed.unit}`);
  return { ...made, right: { ...made.right, text: say(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value) })) };
};
/** A clear face at `x` along the axis. R is positive when its center lies farther along. Behind it the index is n. */
interface Face { x: number; R: number; n: number }
/**
 * Sends one real ray through the faces with Snell's rule at every one of them, and says where it crosses the axis, counted from the last face.
 * It starts at a point `s` in front of the first face, or runs parallel to the axis when s is Infinity. Nothing here knows the formulas for lenses.
 */
function crossing(faces: readonly Face[], s: number, n0 = 1): number {
  const size = Math.min(...faces.map((f) => Math.abs(f.R)), Math.abs(s)), h = 2e-4 * (Number.isFinite(size) ? size : 1), x0 = faces[0].x;
  let n = n0, x = x0 - (Number.isFinite(s) ? s : 1), y = Number.isFinite(s) ? 0 : h, slope = Number.isFinite(s) ? h / s : 0;
  for (const f of faces) {
    let at = f.x;
    // The place where the ray meets the bulging face, found by closing in on it.
    for (let i = 0; i < 6; i++) { const q = y + slope * (at - x); at = f.x + (Number.isFinite(f.R) ? f.R - Math.sign(f.R) * Math.sqrt(f.R * f.R - q * q) : 0); }
    y += slope * (at - x); x = at;
    const normal = Number.isFinite(f.R) ? -Math.asin(y / f.R) : 0, out = Math.asin((n * Math.sin(Math.atan(slope) - normal)) / f.n);
    slope = Math.tan(normal + out); n = f.n;
  }
  return x - y / slope - (faces.at(-1)?.x ?? 0);
}
/** A thin glass lens with this focal length, standing at x. */
const thin = (f: number, x = 0): Face[] => [{ x, R: f, n: 1.5 }, { x, R: -f, n: 1 }];

const ideas: Idea[] = [
  {
    id: "extra-way", name: "How much longer is the slanted way?",
    spot: "A long thin triangle: a slanted way next to a straight one, the bulge of a round surface, or the curve of the Earth.",
    teach: [
      "Tie a string tightly between two trees 20 m apart. Now pull the middle to one side by 10 cm. How much longer must the string get? Guess before you read on. Half a centimeter? Only one millimeter, both halves together. A small step to the side costs almost nothing.",
      "Why so little? The slanted way and the straight one differ only by a sliver. In numbers: a way of 10 m that ends 0.1 m to the side is √(100.01) = 10.0005 m long. The extra is 0.1² / (2 × 10) = 0.0005 m. In words: the square of the step, divided by twice the distance.",
      "The square matters most. Twice the step to the side costs four times as much. Three times the step, nine times.",
      "A ball follows the same rule. Lay a ruler on it. At the distance h from the point where it touches, the ball has fallen back by h² / (2 R). For the Earth that is 8 cm at 1 km, and 2 m at 5 km.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "The first curve shows how much later the light arrives that takes the longer way over the edge of the lens. Leave the screen at 30 cm. At 1 cm from the middle it is 1.1 trillionths of a second. How much will it be at 2 cm: twice as much?",
      saw: "It is 4.4, four times as much, and not 2.2. The extra way goes with the square of the height. The curve of the glass, which has to make up for it, goes with the square as well, and that is why one lens can serve all the rays at once.",
    },
    plan: [
      "Find the long side d and the short side h of the thin triangle.",
      "Write both in one unit.",
      "Extra length = h² / (2 d). For the bulge of a ball put the radius R in place of d.",
      "Count how many such triangles there are along the way, and add them up.",
      "Check: the extra must be far smaller than h itself.",
    ],
    say: {
      ask: "A tent rope 5 m long should hang 10 cm to one side at its end. Your friend wants to buy 10 cm more rope. What do you say?",
      points: ["The rope runs at a slant, not first along and then across", "Its extra length is the square of the step divided by twice the distance", "0.1² / 10 is 0.001 m, one millimeter", "Only for large steps does the detour matter"],
      model: "It does not need 10 cm more, only about a millimeter. The rope does not go 5 m along and then 10 cm across. It goes straight, at a tiny slant. The extra length is the square of the step divided by twice the distance: 0.1 times 0.1 is 0.01, divided by 10 that is 0.001 m. A small step to the side costs next to nothing. Only a large one would matter.",
    },
    step: "One fact about thin triangles",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const ball = r.chance(0.45);
        const [what, big, h, bigName] = ball
          ? r.pick([["A glass lens has a round face", r.pick([50, 80, 100, 125, 200, 250]), r.pick([5, 6, 8, 10, 12, 15, 20]), "radius"], ["A telescope mirror is hollowed out like a piece of a ball", r.pick([1000, 2000, 2500, 4000]), r.pick([50, 60, 80, 100, 150]), "radius"], ["A watch glass bulges like a piece of a ball", r.pick([60, 80, 100]), r.pick([8, 10, 12, 15]), "radius"]] as const)
          : r.pick([["Light goes from a lamp to a lens", r.pick([300, 400, 500, 800, 1000, 2000]), r.pick([10, 15, 20, 25, 30, 40]), "distance"], ["Light goes from a slide to the lens of a projector", r.pick([120, 150, 200, 250]), r.pick([10, 12, 15, 20]), "distance"], ["Sound goes from a loudspeaker to a wall", r.pick([4000, 5000, 8000, 10000]), r.pick([200, 300, 400, 500]), "distance"]] as const);
        if (h > 0.17 * big) return null;
        const extra = (h * h) / (2 * big), meters = big >= 1000, told = meters ? `${num(big / 1000)} m` : r.chance(0.5) ? `${num(big / 10)} cm` : `${big} mm`, unitless = meters ? big / 1000 : told.endsWith("cm") ? big / 10 : big;
        const made = {
          question: ball
            ? `${what} with a radius of ${told}. How far has the surface curved back at ${h} mm from its middle, in mm?`
            : `${what} ${told} away. It could go straight to the middle, or at a slant to a point ${h} mm beside it. How many mm longer is the slanted way?`,
          right: { value: extra, why: `h² / (2 ${ball ? "R" : "d"}) = ${h}² / (2 × ${num(big)}) = ${num(h * h)} / ${num(2 * big)} = ${num(extra)} mm.` },
          wrong: [
            { value: (h * h) / big, why: `The 2 is missing below. ${ball ? "In the triangle inside the ball two sides are about R long, and both count." : "s² − d² is (s − d) × (s + d), and s + d is about 2 d."}`, mistake: "one-part-only", work: [`${h}² / ${num(big)} = ${num((h * h) / big)} mm`] },
            { value: h / (2 * big), why: `You left out the square. It is ${h} × ${h} on top.`, mistake: "even-growth", work: [`${h} / (2 × ${num(big)}) = ${num(h / (2 * big))}`] },
            ...(unitless === big ? [] : [{ value: (h * h) / (2 * unitless), why: `You put in ${told} next to ${h} mm. ${told} is ${num(big)} mm.`, mistake: "units-mixed", work: [`${h}² / (2 × ${num(unitless)}) = ${num((h * h) / (2 * unitless))}`] }]),
          ],
          typed: { unit: "mm", hint: `The square of the step to the side, divided by twice the ${bigName}, all in millimeters.` },
          solution: [
            meters || unitless !== big ? `First one unit for all: ${told} = ${num(big)} mm.` : `Both lengths are in millimeters already.`,
            ball ? `Lines from the center of the ball to the middle of the face and to this place make a long thin triangle, with the radius R as its long side. So the surface has curved back by h² / (2 R).` : `The two ways and the ${h} mm make a long thin triangle. In such a triangle the slanted side is longer by h² / (2 d).`,
            `${h}² / (2 × ${num(big)}) = ${num(h * h)} / ${num(2 * big)} = ${num(extra)} mm.`,
          ],
          sense: ball ? `Compared with ${h} mm to the side it is little. The face looks nearly flat.` : `It is only ${num(extra)} mm on ${told}. ${what.startsWith("Light") ? `But for light with waves of 0.0005 mm that is ${num(extra / 0.0005, 2)} waves.` : "You could not hear such a delay."}`,
          proof: () => (ball ? big - Math.sqrt(big * big - h * h) : Math.hypot(big, h) - big),
        };
        return r.chance(0.35) ? withChoices({ ...made, wrong: made.wrong.length > 2 && r.chance(0.6) ? [made.wrong[0], made.wrong[2]] : made.wrong }) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const s = r.pick([200, 250, 300, 400, 500]), s2 = r.pick([100, 150, 200, 250, 300, 600]), h = r.pick([5, 6, 8, 10, 12, 15, 20]), e1 = fine((h * h) / (2 * s)), e2 = fine((h * h) / (2 * s2)), extra = Number((e1 + e2).toFixed(6));
          if (s === s2 || Math.max(s, s2) / Math.min(s, s2) > 3.1) return null;
          return {
            question: `A lamp stands ${s / 10} cm in front of a lens, and its light meets ${s2 / 10} cm behind it. How many mm longer is the way over a point of the lens ${h} mm above the middle, compared with the straight way? Count only the ways through the air.`,
            right: { value: extra, why: `Before the lens ${h}² / ${2 * s} = ${num(e1, 4)} mm, behind it ${h}² / ${2 * s2} = ${num(e2, 4)} mm. Together ${num(extra, 4)} mm.` },
            wrong: [
              { value: e1, why: "That is only the way to the lens. The way from the lens to the meeting point is slanted as well.", mistake: "one-part-only", work: [`${h}² / (2 × ${s}) = ${num(e1, 4)} mm`] },
              { value: e2, why: "That is only the way behind the lens. The way to the lens is slanted as well.", mistake: "one-part-only", work: [`${h}² / (2 × ${s2}) = ${num(e2, 4)} mm`] },
              { value: (h * h) / (2 * (s + s2)), why: "You took the whole way as one triangle. But the light comes back to the axis, so there are two triangles, each with its own length.", mistake: "added-wrong", work: [`${s} + ${s2} = ${s + s2}`, `${h}² / (2 × ${s + s2}) = ${num((h * h) / (2 * (s + s2)))} mm`] },
              { value: (h * h) / s + (h * h) / s2, why: "The 2 below is missing in both parts.", mistake: "one-part-only", work: [`${h}² / ${s} + ${h}² / ${s2} = ${num((h * h) / s + (h * h) / s2)} mm`] },
            ],
            typed: { unit: "mm", hint: "Two thin triangles, one on each side of the lens. Work out each one, then add." },
            solution: [
              `The way goes up to the lens and down again. That makes two thin triangles, both ${h} mm high.`,
              `Before the lens: ${h}² / (2 × ${s}) = ${num(e1, 4)} mm longer.`,
              `Behind the lens: ${h}² / (2 × ${s2}) = ${num(e2, 4)} mm longer.`,
              `Together ${num(e1, 4)} + ${num(e2, 4)} = ${num(extra, 4)} mm.`,
            ],
            sense: `The lens has to make up for just this much. With n = 1.5 its middle must be ${num(round(2 * extra))} mm thicker than the glass at this height.`,
            proof: () => Math.hypot(s, h) + Math.hypot(s2, h) - s - s2,
          };
        }
        const [thing, spans, sides] = r.pick([["A slackline between two trees", [8, 10, 12, 16, 20], [20, 30, 40]], ["A cable between two poles", [20, 30, 40, 50], [50, 60, 80, 100]], ["A washing line between two walls", [4, 5, 6, 8], [10, 15, 20, 30]]] as const), W = r.pick(spans), q = r.pick(sides), half = W / 2, each = (q * q) / (2 * half * 100), more = 2 * each;
        return {
          question: `${thing} is ${W} m long and quite straight. ${who} pushes its middle ${q} cm to one side. How many cm longer must it get for that?`,
          right: { value: more, why: `Each half is ${num(half)} m = ${num(half * 100)} cm long and gets longer by ${q}² / (2 × ${num(half * 100)}) = ${num(each, 4)} cm. Both together ${num(more)} cm.` },
          wrong: [
            { value: each, why: "That is one half. The other half gets longer by the same amount.", mistake: "one-part-only", work: [`${q}² / (2 × ${num(half * 100)}) = ${num(each, 4)} cm`] },
            { value: (q * q) / (2 * W * 100), why: `You used the whole ${W} m as one triangle. The corner is in the middle, so there are two triangles, each ${num(half)} m long.`, mistake: "wrong-zero", work: [`${q}² / (2 × ${num(W * 100)}) = ${num((q * q) / (2 * W * 100))} cm`] },
            { value: q, why: `${q} cm is the step to the side. The line goes at a slant, so it needs far less.`, mistake: "even-growth", work: [`${q} cm to the side, ${q} cm more`] },
          ],
          typed: { unit: "cm", hint: "The push makes a corner in the middle. How many thin triangles are there, and how long is each of them?" },
          solution: [`The middle moves aside, so the line now has two straight halves with a corner between them.`, `Each half is a thin triangle: ${num(half * 100)} cm long and ${q} cm to the side. It gets longer by ${q}² / (2 × ${num(half * 100)}) = ${num(q * q)} / ${num(200 * half)} = ${num(each, 4)} cm.`, `Two halves: 2 × ${num(each, 4)} = ${num(more)} cm.`],
          sense: `Turn it around: if a line stretches by only ${num(more)} cm, its middle already swings out by ${q} cm. That is why even a tight line sags so easily.`,
          proof: () => 2 * (Math.hypot(half * 100, q) - half * 100),
        };
      }
      if (r.chance(0.55)) {
        const [tower, tall] = r.pick([["a lighthouse lamp", [20, 25, 30, 40, 50, 60]], ["the top of a wind turbine at sea", [120, 150, 180]], ["the deck light of a ferry", [12, 15, 20, 25]], ["the tip of a mast", [10, 15, 20]]] as const), H = r.pick(tall), eye = r.pick([2, 3, 4, 5, 6]), R = 6371, d1 = fine(Math.sqrt((2 * R * H) / 1000)), d2 = fine(Math.sqrt((2 * R * eye) / 1000)), far = d1 + d2;
        return {
          question: `The Earth is a ball with a radius of 6,371 km, so far-off things sink behind the sea. How many km away can ${who}, with eyes ${eye} m above the water, just see ${tower} that is ${H} m above it? Leave out the bending of light in the air.`,
          right: { value: far, why: `The line of sight touches the sea in between. From there it is √(2 × 6,371 × ${num(H / 1000)}) = ${num(d1, 4)} km to the one and √(2 × 6,371 × ${num(eye / 1000)}) = ${num(d2, 4)} km to the other. Together ${num(round(far))} km.` },
          wrong: [
            { value: d1, why: `That would be right for eyes at the level of the water. From ${eye} m up one sees ${num(d2, 4)} km farther.`, mistake: "one-part-only", work: [`√(2 × 6,371 × ${num(H / 1000)}) = ${num(d1, 4)} km`] },
            { value: fine(Math.sqrt((2 * R * (H + eye)) / 1000)), why: "You added the two heights first. The distance goes with the root, so each height needs its own triangle.", mistake: "added-wrong", work: [`${H} + ${eye} = ${H + eye} m`, `√(2 × 6,371 × ${num((H + eye) / 1000)}) = ${num(Math.sqrt((2 * R * (H + eye)) / 1000))} km`] },
            { value: fine(far * Math.sqrt(1000)), why: "The heights are in meters and the radius in kilometers. Both must be in the same unit.", mistake: "units-mixed", work: [`√(2 × 6,371 × ${H}) + √(2 × 6,371 × ${eye}) = ${num(Math.sqrt(2 * R * H) + Math.sqrt(2 * R * eye))}`] },
          ],
          typed: { unit: "km", hint: "At the distance d the sea has fallen back by d² / (2 R). For which d is that as much as the height? Do it for both ends." },
          solution: [
            "The line of sight just touches the sea at one point. From this point the sea falls back on both sides by d² / (2 R).",
            `Something ${H} m high is just in sight where the sea has fallen by ${H} m = ${num(H / 1000)} km: d² = 2 × 6,371 × ${num(H / 1000)} = ${num((2 * R * H) / 1000, 4)}, so d = ${num(d1, 4)} km.`,
            `For the eyes at ${eye} m: d² = 2 × 6,371 × ${num(eye / 1000)} = ${num((2 * R * eye) / 1000, 4)}, so d = ${num(d2, 4)} km.`,
            `Together ${num(d1, 4)} + ${num(d2, 4)} = ${num(round(far))} km.`,
          ],
          sense: "The bulge of a lens and the bulge of the sea are the same triangle. In real air one sees a few percent farther, because light bends around the Earth a little.",
          // On the round Earth, with angles at its center.
          proof: () => R * (Math.acos(R / (R + H / 1000)) + Math.acos(R / (R + eye / 1000))),
        };
      }
      const [name, wave] = r.pick([["green light", 0.0005], ["green light", 0.0005], ["red light", 0.00064]] as const), d = r.pick([50, 100, 200, 400, 500, 800, 1000, 2000]), share = r.pick([["a quarter of a wave", 4], ["half a wave", 2]] as const), square = (2 * d * wave) / share[1], h = Math.sqrt(square);
      return {
        question: `A camera without a lens has only a tiny round hole, ${d >= 1000 ? `${d / 1000} m` : `${d / 10} cm`} in front of the film. For a sharp picture of a star, the way from the edge of the hole to the middle of the picture may be at most ${share[0]} longer than the way from its middle. How many mm may the radius of the hole be at most, for ${name} with waves of ${small(wave)} mm?`,
        right: { value: h, why: `h² / (2 × ${num(d)}) = ${small(wave / share[1])}, so h² = ${num(square)} and h = ${num(h)} mm.` },
        wrong: [
          { value: square, why: `${num(square)} is the square of the radius. Take the root.`, mistake: "stopped-early", work: [`2 × ${num(d)} × ${small(wave / share[1])} = ${num(square)}`] },
          { value: Math.sqrt(2 * d * wave), why: `You allowed a whole wave. At the edge it may be only ${share[0]}, or the light from there works against the rest.`, mistake: "one-part-only", work: [`h² = 2 × ${num(d)} × ${small(wave)} = ${num(2 * d * wave)}`, `h = ${num(Math.sqrt(2 * d * wave))} mm`] },
          { value: wave / share[1], why: "That is how much longer the way may get. The hole may be far wider, because a small step to the side costs almost nothing.", mistake: "even-growth", work: [`${small(wave)} / ${share[1]} = ${small(wave / share[1])} mm`] },
        ],
        typed: { unit: "mm", hint: `The extra way is h² / (2 d). Set it equal to ${share[0]} and solve for h.` },
        solution: [
          `The extra way for a point at the height h is h² / (2 d), with d = ${num(d)} mm.`,
          `At the edge it may be ${share[0]}: ${small(wave)} / ${share[1]} = ${small(wave / share[1])} mm.`,
          `So h² = 2 × ${num(d)} × ${small(wave / share[1])} = ${num(square)}.`,
          `h = √${num(square)} = ${num(h)} mm.`,
        ],
        sense: `The hole may be ${num(h / wave, 2)} waves in radius, though the ways differ by less than one wave. A step to the side costs only with its square.`,
        proof: () => solve((q) => Math.hypot(d, q) - d - wave / share[1], 0.01, d / 10),
      };
    },
  },
  {
    id: "one-surface", name: "One surface at a time",
    spot: "A pool that looks shallow, something set in glass, a drop, the front of the eye, a ball of glass: light crosses one face, flat or round, or two faces far apart.",
    teach: [
      "Put a coin into a mug, fill it with water and look straight down. The coin seems to have come up. Hold your finger beside the mug, at the height where the coin seems to be. With 8 cm of water it is about 6 cm down. The water has divided the depth by its index, 1.33.",
      "Where does this come from? Compare a slanted ray with the ray through the middle. The slanted one has the longer way, before the face and behind it. The middle one has to cross the bulge. To arrive together, both must lose equally much, with every stretch counted by its own index: n₁/s + n₂/s′ = (n₂ − n₁)/R. Here n₁ is the side the light comes from.",
      "With numbers: a lamp 8 cm in front of glass with n = 1.5 and R = 2 cm. The right side is 0.5/2 = 0.25. The lamp takes 1/8 = 0.125 of it. So 0.125 is left for 1.5/s′, and s′ = 12 cm.",
      "A flat face has no bulge, so the right side is zero, and s′ = −s n₂/n₁. The minus says that the light only seems to come from there. For light from very far away the first term is zero, and s′ = n₂ R/(n₂ − n₁).",
      "Two faces far apart, as in a ball of glass, are no new problem. Find where the first face would bring the light together. Measure that place from the second face. Then use the rule again.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 10, index1: 1.33, index2: 1 }, sliders: ["angle", "index1"] },
      guess: "Light from the bottom of a pool comes up to the surface at 10°. In the air it leans over more. If your eye goes straight back along it, how deep does the bottom seem: more or less than in truth? Then try 40°, a look from the side.",
      saw: "At 10° it comes out at 13.4°, about 1.33 times as slanted, so the bottom seems to be at three quarters of its depth. At 40° it comes out at 58.7°, and the bottom seems only about half as deep. That is why a pool looks shallowest at its far end.",
    },
    plan: [
      "Which index is where the light comes from? That is n₁. The other side is n₂.",
      "Flat face: 1/R is zero. Round: R is plus when the face bulges toward the light that arrives, minus when it bulges away.",
      "Light from far away: the term with s is zero.",
      "Put it in and solve for s′. Minus means that it lies on the side the light came from.",
      "Second face? Measure the first image from there, and go again. Light on its way to a point behind the face counts as negative s.",
    ],
    say: {
      ask: "Why do you see everything blurred under water, and why does a diving mask help?",
      points: ["Most of the bending in the eye is done by its round front face", "What counts there is the difference between the two sides", "Inside the eye it is nearly like water, so under water there is hardly any difference", "The mask puts air in front of the eye again"],
      model: "Most of the bending is done by the round front of the eye, where light goes from air into something like water. What counts is the difference of the two sides. Under water there is water on both sides, so that face does almost nothing, and the light would meet far behind the eye. The mask puts air back in front of it, and the difference is there again.",
    },
    step: "From any material into any other",
    before: { lesson: "least-time", what: "the index as the number of times light is slower, and how a beam bends at a surface" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const [thing, stuff, n, depths, unit] = r.pick([
          ["A coin lies on the bottom of a fountain", "water", 4 / 3, [30, 45, 60, 75, 90], "cm"], ["A crab sits on the bottom of a calm bay", "water", 4 / 3, [1.2, 1.8, 2.4, 3, 3.6, 4.5], "m"], ["A key lies at the bottom of a rain barrel", "water", 4 / 3, [36, 48, 72, 84], "cm"],
          ["An insect is set in a clear block of plastic", "plastic", 1.5, [1.2, 1.8, 2.4, 3, 4.5, 6], "cm"], ["A leaf is frozen into clear ice", "ice", 1.3, [2.6, 3.9, 5.2, 6.5, 7.8, 13], "cm"], ["A scratch is on the back of a thick glass plate", "glass", 1.5, [1.5, 2.1, 3, 3.6, 7.5], "cm"], ["A red bead lies at the bottom of a jar of oil", "oil", 1.47, [6, 8, 10, 12, 15], "cm"],
        ] as const), d = r.pick(depths), nText = n === 4 / 3 ? "4/3" : `${n}`, looks = d / n, back = r.chance(0.35);
        if (back) {
          const seen = round(looks, 3), deep = seen * n;
          const made = {
            question: `${thing}. Seen from straight above it seems to be ${num(seen)} ${unit} below the surface of the ${stuff} (n = ${nText}). How deep is it in truth, in ${unit}?`,
            right: { value: deep, why: `It looks ${nText} times less deep than it is. So its depth is ${num(seen)} × ${nText} = ${num(deep)} ${unit}.` },
            wrong: [
              { value: seen / n, why: "You divided once more. That is the way from the true depth to the one you see. Here you go back.", mistake: "upside-down", work: [`${num(seen)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(seen / n)} ${unit}`] },
              { value: seen, why: "That is where it seems to be. Its light bends at the surface, and your eye does not know that.", mistake: "seen-means-there", work: [`${num(seen)} ${unit}, as it looks`] },
            ],
            typed: { unit, hint: "Things under a flat surface look less deep than they are, by the factor n." },
            solution: ["For a flat face the rule is n/s + 1/s′ = 0, so s′ = −s/n. What you see is the true depth divided by n.", `Here you know what you see: ${num(seen)} = s / ${n === 4 / 3 ? "(4/3)" : nText}.`, `So s = ${num(seen)} × ${nText} = ${num(deep)} ${unit}.`],
            sense: stuff === "water" ? "Deeper than it looks, as always. Reach for it, and your hand comes up short." : "Deeper than it looks, as always under a flat surface.",
            proof: () => solve((s) => -crossing([{ x: 0, R: Infinity, n: 1 }], s, n) - seen, seen * 0.5, seen * 3),
          };
          return r.chance(0.35) ? withChoices(made) : made;
        }
        const made = {
          question: `${thing}, ${num(d)} ${unit} below the surface of the ${stuff} (n = ${nText}). How deep does it seem to be from straight above, in ${unit}?`,
          right: { value: looks, why: `Under a flat face the depth looks n times smaller: ${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)} ${unit}.` },
          wrong: [
            { value: d * n, why: "You multiplied. Then it would look deeper than it is, and seen from the air nothing does.", mistake: "upside-down", work: [`${num(d)} × ${nText} = ${num(d * n)} ${unit}`] },
            { value: d, why: "That is the true depth. The light bends at the surface, and your eye goes straight back along the last stretch.", mistake: "one-part-only", work: [`${num(d)} ${unit}, as it is`] },
            { value: d - looks, why: "That is how much it seems lifted. The question asks how deep it still looks.", mistake: "stopped-early", work: [`${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)}`, `${num(d)} − ${num(looks)} = ${num(d - looks)} ${unit}`] },
          ].slice(0, r.pick([2, 3, 3])),
          typed: { unit, hint: "A flat face: n/s + 1/s′ = 0. What does that say about s′?" },
          solution: ["For a flat face R is infinitely large, so the right side of the rule is zero: n/s + 1/s′ = 0.", "That gives s′ = −s/n. The minus says that the light only seems to come from there.", `${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)} ${unit} below the surface.`],
          sense: "Less deep than in truth, as every pool and every pond looks.",
          proof: () => -crossing([{ x: 0, R: Infinity, n: 1 }], d, n),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, n, radii, unit] = r.pick([["The front of a fish eye model is a round face", 1.5, [4, 5, 6, 8], "mm"], ["A long glass rod has a rounded end", 1.5, [1, 2, 3, 4, 5, 6], "cm"], ["A thick block of plastic has a bulging face", 1.6, [3, 6, 9, 12, 15], "cm"], ["A long tank of water has a round bulging window of very thin glass", 1.33, [6, 10, 15, 20], "cm"], ["The clear front of an animal's eye is a round bulging face", 1.34, [3, 4, 5, 9, 12, 17], "mm"]] as const), R = r.pick(radii), s2 = (n * R) / (n - 1);
          return {
            question: `${thing} with a radius of ${R} ${unit}. Light from very far away comes from the air and goes on inside, where n = ${n}. How far behind the face does it meet, in ${unit}?`,
            right: { value: s2, why: `From far away the first term is zero: n/s′ = (n − 1)/R. So s′ = ${n} × ${R} / ${num(n - 1)} = ${num(s2)} ${unit}.` },
            wrong: [
              { value: R / (n - 1), why: `The ${n} above is missing. The way inside runs through the material, so it counts n times.`, mistake: "one-part-only", work: [`${R} / ${num(n - 1)} = ${num(R / (n - 1))} ${unit}`] },
              { value: R, why: "The middle of the round face is not where the light meets. The bending also depends on n, and with n close to 1 the light would meet very far away.", mistake: "one-part-only", work: [`One radius: ${R} ${unit}`] },
              { value: R / n, why: `What bends the light is the difference between the two sides, ${n} − 1, and not all of n. More bending also means a shorter way, so it belongs below, and the n of the way inside above.`, mistake: "difference-counts", work: [`${R} / ${n} = ${num(R / n)} ${unit}`] },
            ],
            typed: { unit, hint: "The light comes from far away, so 1/s is as good as zero. What is left of 1/s + n/s′ = (n − 1)/R?" },
            solution: ["The rule for one face with air in front: 1/s + n/s′ = (n − 1)/R.", "The light comes from very far away, so 1/s is zero.", `${n}/s′ = ${num(n - 1)}/${R}. Turn both sides over and multiply by ${n}: s′ = ${n} × ${R} / ${num(n - 1)}.`, `s′ = ${num(n * R)} / ${num(n - 1)} = ${num(s2)} ${unit}.`],
            sense: `That is ${num(n / (n - 1))} radii. One single face is a weak lens, so the light needs a long way inside.`,
            proof: () => crossing([{ x: 0, R, n }], Infinity),
          };
        }
        const n = r.pick([1.5, 1.6]), R = r.pick(n === 1.5 ? [2, 2.5, 4, 5, 10] : [2, 3, 4, 6, 12]), s = r.pick([20, 25, 40, 50, 100, 200]), bulge = fine((n - 1) / R), rest = Number((bulge - 1 / s).toFixed(6)), s2 = n / rest;
        if (rest < 0.008 || Math.abs(bulge - (n - 1) / R) > 1e-9) return null;
        return {
          question: `The end of a long glass rod is a round bulging face with a radius of ${R} cm. A small lamp stands ${s} cm in front of it, in air. The glass has n = ${n}. How many cm inside the glass does its light meet?`,
          right: { value: s2, why: `${n}/s′ = ${num(n - 1)}/${R} − 1/${s} = ${num(bulge)} − ${num(1 / s)} = ${num(rest)}. So s′ = ${n} / ${num(rest)} = ${num(s2)} cm.` },
          wrong: [
            { value: n / bulge, why: "That is for light from very far away. The lamp is near, and its light still spreads when it arrives.", mistake: "image-at-focus", work: [`${n} / ${num(bulge)} = ${num(n / bulge)} cm`] },
            { value: 1 / rest, why: `The way inside runs through glass and counts ${n} times. So it is ${n}/s′ that must be ${num(rest)}, not 1/s′.`, mistake: "one-part-only", work: [`1 / ${num(rest)} = ${num(1 / rest)} cm`] },
            { value: n / (bulge + 1 / s), why: "You added 1/s. But the spreading of the light uses up a part of the bending, so it has to be taken away.", mistake: "lost-sign", work: [`${num(bulge)} + ${num(1 / s)} = ${num(bulge + 1 / s)}`, `${n} / ${num(bulge + 1 / s)} = ${num(n / (bulge + 1 / s))} cm`] },
          ],
          typed: { unit: "cm", hint: "1/s + n/s′ = (n − 1)/R. Put in the numbers and solve for n/s′ first." },
          solution: ["One face, from air into glass: 1/s + n/s′ = (n − 1)/R.", `The right side: ${num(n - 1)} / ${R} = ${num(bulge)}.`, `The lamp takes 1/${s} = ${num(1 / s)} of it. So n/s′ = ${num(bulge)} − ${num(1 / s)} = ${num(rest)}.`, `s′ = ${n} / ${num(rest)} = ${num(s2)} cm.`],
          sense: `Light from far away would already meet at ${num(n / bulge)} cm. The nearer the lamp, the farther back.`,
          proof: () => crossing([{ x: 0, R, n }], s),
        };
      }
      if (r.chance(0.55)) {
        const [thing, n, radii, unit] = r.pick([["a ball of clear plastic", 1.6, [3, 6, 9, 12, 15], "cm"], ["a ball of glass", 1.5, [2, 4, 5, 8, 10], "cm"], ["a thin round vase full of water", 4 / 3, [6, 8, 9, 12], "cm"], ["a glass bead", 1.5, [1, 2, 3, 4], "mm"], ["a ball of a light clear plastic", 1.4, [2, 3, 4, 6, 8], "cm"], ["a dewdrop", 4 / 3, [1, 1.5, 2], "mm"], ["a crystal ball", 1.55, [4, 5, 6, 7], "cm"]] as const), R = r.pick(radii), nText = n === 4 / 3 ? "4/3" : `${n}`, top = n === 4 / 3 ? "(4/3)" : nText, first = fine((n * R) / (n - 1)), left = fine(first - 2 * R), k = fine((n - 1) / R), plus = fine(n / left), behind = 1 / (k + plus);
        return {
          question: `Sunlight falls on ${thing}, ${2 * R} ${unit} across, with n = ${nText}. How far behind the back of it does the light meet, in ${unit}?`,
          right: { value: behind, why: `The front sends the light to a point ${num(first, 4)} ${unit} behind it, which is ${num(left, 4)} ${unit} behind the back. The back bends it once more, so it meets already ${num(behind)} ${unit} behind it.` },
          wrong: [
            { value: left, why: "That is where the front face alone would bring it. The light leaves through the back, and the back bends it too.", mistake: "one-part-only", work: [`${num(first, 4)} − ${2 * R} = ${num(left, 4)} ${unit}`] },
            { value: behind + R, why: "That is counted from the middle of the ball. The question asks how far it is behind the back.", mistake: "wrong-zero", work: [`${num(behind)} + ${R} = ${num(behind + R)} ${unit}`] },
            { value: R / (2 * (n - 1)), why: `The formula for thin lenses does not hold here. The light crosses ${2 * R} ${unit} of material between the faces, and it gets closer to the middle on this way.`, mistake: "rule-out-of-place", work: [`1/f = ${num(n - 1)} × (1/${R} + 1/${R})`, `f = ${num(R / (2 * (n - 1)))} ${unit}`] },
          ],
          typed: { unit, hint: `First the front: n/s′ = (n − 1)/R. Then measure this point from the back, ${2 * R} ${unit} farther on, and use the rule once more.` },
          solution: [
            `Front face, light from far away: s′ = n R/(n − 1) = ${num(first, 4)} ${unit} behind the front.`,
            `The back is ${2 * R} ${unit} farther on. From there it is ${num(first, 4)} − ${2 * R} = ${num(left, 4)} ${unit}. The light is on its way to this point, so s = −${num(left, 4)}.`,
            `Back face, from inside into air. It bulges away from the light, so R counts as negative: −${top}/${num(left, 4)} + 1/s′ = (1 − ${nText})/(−${R}) = ${num(k, 4)}.`,
            `${top}/${num(left, 4)} = ${num(plus, 4)}, so 1/s′ = ${num(k, 4)} + ${num(plus, 4)} = ${num(k + plus, 4)}.`,
            `s′ = 1 / ${num(k + plus, 4)} = ${num(behind)} ${unit}.`,
          ],
          sense: `Both faces help, so it is much closer than the ${num(left, 4)} ${unit} that the front alone would give. ${unit === "cm" ? "A ball of water or glass in the sun can burn a hole into a tablecloth." : "Tiny balls of glass like this were among the first strong microscopes."}`,
          proof: () => crossing([{ x: 0, R, n }, { x: 2 * R, R: -R, n: 1 }], Infinity),
        };
      }
      const R = r.pick([10, 12, 15, 20]), s = r.pick([0.25, 0.5, 0.75, 1.25, 1.5, 2].map((q) => q * R)), n = 4 / 3, a = fine(n / s), b = fine(1 / (3 * R)), seems = 1 / (a - b);
      const animal = r.pick(["A goldfish", "A snail", "A small water plant"]);
      return {
        question: `${animal} is in a round bowl with thin glass and a radius of ${R} cm, on the line from ${who}'s eye through the middle of the bowl. It is ${num(s)} cm behind the front of the bowl. How far behind the front does it seem to be, in cm? Take n = 4/3 for water.`,
        right: { value: seems, why: `n₁/s + 1/s′ = (1 − 4/3)/(−${R}), so 1/s′ = ${num(b, 4)} − ${num(a, 4)} = −${num(a - b, 4)}. That is ${num(seems)} cm behind the front.` },
        wrong: [
          { value: s / n, why: "That is the rule for a flat face. This one is round and bends the light too.", mistake: "rule-out-of-place", work: [`${num(s)} / (4/3) = ${num(s / n)} cm`] },
          { value: 1 / (a + b), why: "The face bulges away from the light that comes from inside, so R counts as negative. You took it as positive.", mistake: "lost-sign", work: [`${num(a, 4)} + ${num(b, 4)} = ${num(a + b, 4)}`, `1 / ${num(a + b, 4)} = ${num(1 / (a + b))} cm`] },
          { value: s, why: `That is its true place. Only for something right in the middle, ${R} cm behind the front, do the two agree.`, mistake: "one-part-only", work: [`${num(s)} cm, as it is`] },
        ],
        typed: { unit: "cm", hint: "n₁/s + n₂/s′ = (n₂ − n₁)/R, with n₁ = 4/3 for the water. The face bulges away from the light, so R is negative." },
        solution: [
          `The light goes from water into air: n₁ = 4/3, n₂ = 1. The face bulges away from it, so R = −${R} cm.`,
          `The right side: (1 − 4/3) / (−${R}) = 1/${3 * R} = ${num(b, 4)}.`,
          `The first term: (4/3) / ${num(s)} = ${num(a, 4)}.`,
          `1/s′ = ${num(b, 4)} − ${num(a, 4)} = −${num(a - b, 4)}, so s′ = −${num(seems)} cm. The minus says: on the side where the light comes from, so inside the bowl.`,
        ],
        sense: s < R ? `It is nearer than the middle, and it looks a little nearer still. At the middle itself both would be ${R} cm.` : `It is farther back than the middle, and it looks farther back still. At the middle itself both would be ${R} cm.`,
        proof: () => -crossing([{ x: 0, R: -R, n: 1 }], s, n),
      };
    },
  },
  {
    id: "lens-strength", name: "What makes a lens strong",
    spot: "A focal length from the curves and the glass, diopters, lenses that touch, a lens in a liquid, or one glass for two colors.",
    teach: [
      "Think of strength instead of focal length. A strong lens brings sunlight together close by. A weak one needs a long way. So strength is one divided by the focal length: with f in meters it is the number on the packet of reading glasses, the diopters. +2 means 1/2 m, so 50 cm.",
      "Strengths behave nicely. Put on two pairs of reading glasses, +2 and +3, one over the other, and you have +5. Every curved face brings its own share too: a sharply curved one much, a flat one nothing, a hollow one a negative share.",
      "Each share is (n − 1)/R. The small radius R is the sharp curve, so it stands below. And n − 1 is the lead of the glass over the air around it. If the lens lies in water, water is what it must beat, and its lead is n/n₂ − 1, with n₂ for the water. For glass that is only 1.5/1.33 − 1 = 0.13 in place of 0.5.",
      "So the way is always the same: add up strengths, and turn over once at the end.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "The second curve shows how much time the thinner glass at the edge saves. At a focal length of 10 cm it goes down to −6.7 at the edge. Set the focal length to 20 cm. Does the curve get twice as deep, or half as deep?",
      saw: "Only half as deep, −3.3. A lens with twice the focal length has half the strength: its glass differs by half as much between middle and edge. For such a weak lens the screen has to stand at 60 cm before the sum lies flat.",
    },
    plan: [
      "Work with 1/f all the time. Turn it over only at the very end.",
      "One share for each face: (n − 1)/R. Hollow faces count as negative.",
      "Lenses that touch: add their strengths.",
      "Another liquid around it: put n/n₂ in place of n.",
      "Check: more curve must give a shorter focal length.",
    ],
    say: {
      ask: "Your glass lens focuses the Sun at 10 cm. Will it do the same under water?",
      points: ["Bending comes from the difference of speeds at the surface", "In air glass is 1.5 times slower than what is around it", "In water only about 1.13 times", "So the lens is about four times weaker, and the light meets at about 40 cm"],
      model: "No, it gets much weaker. A lens bends light because light is slower in it than around it. In air glass is 1.5 times slower, so its lead is 0.5. In water it is only about 1.13 times slower, so the lead is 0.13, about a quarter. The glass and its curves are the same, but the light now meets only after about 40 cm.",
    },
    step: "Two surfaces make a lens",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.5)) {
          const n = r.pick([1.5, 1.5, 1.6, 1.7, 1.8]), R = r.pick([6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40]), sum = 2 / R, f = R / (2 * (n - 1)), what = f > 15 ? r.pick(["A lens from an old telescope", "A lens from a box of experiments"]) : r.pick(["A magnifying glass", "The lens of a slide viewer", "A camera lens"]);
          return {
            question: `${what} has two bulging faces, each with a radius of ${R} cm. Its glass has n = ${n}. What is its focal length, in cm?`,
            right: { value: f, why: `1/f = (n − 1)(1/R₁ + 1/R₂) = ${num(n - 1)} × 2/${R} = ${num(2 * (n - 1))}/${R}. So f = ${R} / ${num(2 * (n - 1))} = ${num(f)} cm.` },
            wrong: [
              { value: 2 * f, why: "You counted one face only. The other one bends the light just as much.", mistake: "one-part-only", work: [`${R} / ${num(n - 1)} = ${num(2 * f)} cm`] },
              { value: R / (2 * n), why: `You put in the whole n. What counts is how much slower the glass is than the air around it, ${n} − 1 = ${num(n - 1)}.`, mistake: "difference-counts", work: [`1/f = ${n} × 2/${R}`, `f = ${R} / ${num(2 * n)} = ${num(R / (2 * n))} cm`] },
              { value: (n - 1) * sum, why: "That is 1/f. Turn it over to get the focal length.", mistake: "stopped-early", work: [`${num(n - 1)} × 2/${R} = ${num((n - 1) * sum)}`] },
            ],
            typed: { unit: "cm", hint: "1/f = (n − 1)(1/R₁ + 1/R₂). Both radii are the same here." },
            solution: ["Each bulging face adds (n − 1)/R to the strength 1/f.", `There are two equal ones: 1/f = ${num(n - 1)} × (1/${R} + 1/${R}) = ${num(2 * (n - 1))}/${R}.`, `Turn it over: f = ${R} / ${num(2 * (n - 1))} = ${num(f)} cm.`],
            sense: n === 1.5 ? "With ordinary glass and two equal faces the focal length is just the radius." : "This glass is slower than ordinary glass, so the focal length is shorter than the radius.",
            proof: () => crossing([{ x: 0, R, n }, { x: 0, R: -R, n: 1 }], Infinity),
          };
        }
        const P = r.pick([1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 8, 10, 12.5, 20, 25, 40, 50]), f = 100 / P, back = r.chance(0.4), [glass, strong] = [P < 6 ? r.pick(["Reading glasses", "Glasses from a drugstore"]) : r.pick(["A small lens", "The lens of a pocket magnifier"]), P < 6];
        if (back) return {
          question: `${glass} bring${strong ? "" : "s"} sunlight together at ${num(f)} cm. What is the strength in diopters?`,
          right: { value: P, why: `Diopters are 1/f with f in meters: 1 / ${num(f / 100)} = ${num(P)}.` },
          wrong: [
            { value: 1 / f, why: `You put in centimeters. For diopters the focal length has to be in meters: ${num(f)} cm = ${num(f / 100)} m.`, mistake: "units-mixed", work: [`1 / ${num(f)} = ${num(1 / f)}`] },
            { value: f / 100, why: "That is the focal length in meters. Turn it over to get the strength.", mistake: "stopped-early", work: [`${num(f)} / 100 = ${num(f / 100)}`] },
          ],
          typed: { unit: "diopters", hint: "The strength is one divided by the focal length in meters." },
          solution: [`Write the focal length in meters: ${num(f)} cm = ${num(f / 100)} m.`, `The strength is one divided by that: 1 / ${num(f / 100)} = ${num(P)} diopters.`],
          sense: "A short focal length means a large number of diopters. Reading glasses have about 1 to 3.",
          proof: () => 100 / crossing(thin(f), Infinity),
        };
        return {
          question: `${glass} ${strong ? "have" : "has"} a strength of +${num(P)} ${P === 1 ? "diopter" : "diopters"}. At how many cm ${strong ? "do they" : "does it"} bring sunlight together?`,
          right: { value: f, why: `f = 1 / ${num(P)} m = ${num(f / 100)} m, which is ${num(f)} cm.` },
          wrong: [
            { value: 100 * P, why: "A larger strength means a shorter focal length. So divide.", mistake: "upside-down", work: [`${num(P)} m = ${num(100 * P)} cm`] },
            { value: f / 100, why: "That is the focal length in meters. The question asks for centimeters.", mistake: "units-mixed", work: [`1 / ${num(P)} = ${num(f / 100)}`] },
          ],
          typed: { unit: "cm", hint: "Diopters are one divided by the focal length in meters." },
          solution: ["The strength in diopters is one divided by the focal length in meters.", `f = 1 / ${num(P)} = ${num(f / 100)} m.`, `In centimeters that is ${num(f)} cm.`],
          sense: "You can test glasses in this way: hold them in the sun over the ground and measure where the spot is smallest.",
          proof: () => solve((q) => 100 / crossing(thin(q), Infinity) - P, 1, 500),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const n = r.pick([1.5, 1.5, 1.6, 1.7]), [R1, R2] = r.some([10, 12, 15, 20, 24, 25, 30, 40, 50, 60], 2), hollow = r.chance(0.45);
          if (hollow && R2 <= R1 * 1.2) return null;
          const top = hollow ? R2 - R1 : R1 + R2, below = R1 * R2, f = below / ((n - 1) * top), sign = hollow ? "−" : "+";
          return {
            question: `A lens of glass with n = ${n} has ${hollow ? `one bulging face with a radius of ${R1} cm and one hollow face with a radius of ${R2} cm, like the glasses on a nose` : `two bulging faces with radii of ${R1} cm and ${R2} cm`}. What is its focal length, in cm?`,
            right: { value: f, why: `1/f = ${num(n - 1)} × (1/${R1} ${sign} 1/${R2}) = ${num(n - 1)} × ${top}/${num(below)}. Turned over: f = ${num(f)} cm.` },
            wrong: [
              hollow
                ? { value: below / ((n - 1) * (R1 + R2)), why: "You counted the hollow face as if it bulged. It spreads the light and takes away from the strength.", mistake: "lost-sign", work: [`1/f = ${num(n - 1)} × (1/${R1} + 1/${R2})`, `f = ${num(below / ((n - 1) * (R1 + R2)))} cm`] }
                : { value: R1 / (n - 1), why: `That is the ${R1} cm face alone. The other one bends the light too.`, mistake: "one-part-only", work: [`${R1} / ${num(n - 1)} = ${num(R1 / (n - 1))} cm`] },
              { value: below / (n * top), why: `You put in the whole n. Only its lead over the air counts, ${n} − 1 = ${num(n - 1)}.`, mistake: "difference-counts", work: [`1/f = ${n} × ${top}/${num(below)}`, `f = ${num(below / (n * top))} cm`] },
              { value: top / (n - 1), why: `You ${hollow ? "subtracted" : "added"} the radii themselves. It is their inverses that count: a small radius is a strong curve.`, mistake: "added-wrong", work: [`${hollow ? `${R2} − ${R1}` : `${R1} + ${R2}`} = ${top}`, `${top} / ${num(n - 1)} = ${num(top / (n - 1))} cm`] },
              { value: ((n - 1) * top) / below, why: "That is 1/f. Turn it over.", mistake: "stopped-early", work: [`${num(n - 1)} × ${top}/${num(below)} = ${num(((n - 1) * top) / below)}`] },
            ],
            typed: { unit: "cm", hint: `1/f = (n − 1)(1/R₁ + 1/R₂).${hollow ? " A hollow face counts with a minus." : " Find a common denominator for the two fractions."}` },
            solution: [
              `The strength is 1/f = (n − 1)(1/R₁ + 1/R₂).${hollow ? " The hollow face counts as negative." : ""}`,
              `1/${R1} ${sign} 1/${R2} = ${top}/${num(below)}.`,
              `1/f = ${num(n - 1)} × ${top}/${num(below)} = ${num((n - 1) * top)}/${num(below)}.`,
              `Turn it over: f = ${num(below)} / ${num((n - 1) * top)} = ${num(f)} cm.`,
            ],
            sense: hollow ? "The two faces work against each other, so it is a weak lens with a long focal length. Glasses are like that." : `Shorter than with the ${R1} cm face alone, ${num(R1 / (n - 1))} cm, because both faces help.`,
            proof: () => crossing([{ x: 0, R: R1, n }, { x: 0, R: hollow ? R2 : -R2, n: 1 }], Infinity),
          };
        }
        const [f1, f2] = r.some([10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 100], 2), spread = r.chance(0.4);
        if (spread && f2 <= f1 * 1.2) return null;
        const top = spread ? f2 - f1 : f1 + f2, below = f1 * f2, f = below / top, sign = spread ? "−" : "+";
        return {
          question: spread
            ? `${who} puts a lens that spreads light, f = −${f2} cm, right on top of one that gathers it, f = ${f1} cm. Both are thin. What is the focal length of the pair, in cm?`
            : `${who} puts two thin magnifying glasses right on top of each other, one with f = ${f1} cm and one with f = ${f2} cm. What is the focal length of the pair, in cm?`,
          right: { value: f, why: `Strengths add: 1/${f1} ${sign} 1/${f2} = ${top}/${num(below)}. Turned over: ${num(below)} / ${top} = ${num(f)} cm.` },
          wrong: [
            { value: spread ? f2 - f1 : f1 + f2, why: spread ? "You subtracted the focal lengths. It is the strengths, 1/f, that add up with their signs." : "You added the focal lengths. Then two lenses would be weaker than one. The strengths, 1/f, add.", mistake: "added-wrong", work: [spread ? `${f2} − ${f1} = ${f2 - f1} cm` : `${f1} + ${f2} = ${f1 + f2} cm`] },
            spread
              ? { value: below / (f1 + f2), why: "You left out the minus of the lens that spreads light. It works against the other one.", mistake: "lost-sign", work: [`1/${f1} + 1/${f2} = ${f1 + f2}/${num(below)}`, `f = ${num(below / (f1 + f2))} cm`] }
              : { value: (f1 + f2) / 2, why: "You took the average. But both lenses bend the light the same way, so the pair must be stronger than either one.", mistake: "added-wrong", work: [`(${f1} + ${f2}) / 2 = ${num((f1 + f2) / 2)} cm`] },
            { value: top / below, why: "That is 1/f, the strength for lengths in centimeters. Turn it over.", mistake: "stopped-early", work: [`1/${f1} ${sign} 1/${f2} = ${num(top / below)}`] },
          ],
          typed: { unit: "cm", hint: "Do not add focal lengths. Add the strengths, 1/f, and turn over at the end." },
          solution: [`For thin lenses that touch, the strengths add: 1/f = 1/f₁ + 1/f₂.${spread ? " A lens that spreads light has a negative one." : ""}`, `1/${f1} ${sign} 1/${f2} = ${top}/${num(below)}.`, `Turn it over: f = ${num(below)} / ${top} = ${num(f)} cm.`],
          sense: spread ? `Weaker than the ${f1} cm lens alone, because the second one undoes a part of its work.` : "Shorter than each of the two, since together they bend the light more.",
          proof: () => crossing([...thin(f1), ...thin(spread ? -f2 : f2)], Infinity),
        };
      }
      if (r.chance(0.5)) {
        const [glass, n] = r.pick([["glass", 1.5], ["glass", 1.52], ["heavy glass", 1.7], ["plexiglass", 1.49], ["sapphire", 1.77], ["diamond", 2.42]] as const), [around, m] = r.pick([["water", 1.33], ["water", 1.33], ["alcohol", 1.36], ["glycerin", 1.47], ["cooking oil", 1.47]] as const), f = r.pick([5, 8, 10, 12, 15, 20, 25]);
        const lead = fine(n / m - 1), wet = (f * (n - 1)) / lead;
        if (lead < 0.06) return null;
        return {
          question: `A thin lens of ${glass} (n = ${n}) has a focal length of ${f} cm in air. ${who} drops it into ${around} (n = ${m}). What is its focal length there, in cm?`,
          right: { value: wet, why: `In air its lead is ${num(n - 1)}, in the ${around} only ${n} / ${m} − 1 = ${num(lead, 4)}. So it is ${num((n - 1) / lead)} times weaker: ${num(wet)} cm.` },
          wrong: [
            { value: f, why: `The lens is the same. But it bends light by how much slower ${glass} is than what is around it, and that has changed.`, mistake: "glass-alone", work: [`Still ${f} cm`] },
            { value: f / m, why: `You let the ${around} help. But it is on both sides and makes the lens stand out less, so the lens gets weaker.`, mistake: "difference-counts", work: [`${f} / ${m} = ${num(f / m)} cm`] },
            { value: f * m, why: `You used only the index of the ${around}. What counts is the lead of the ${glass}, and that shrinks far more.`, mistake: "one-part-only", work: [`${f} × ${m} = ${num(f * m)} cm`] },
          ],
          typed: { unit: "cm", hint: `How many times slower is light in the ${glass} than in the ${around}? Only the part above 1 bends the light.` },
          solution: [
            "The strength of a lens goes with the lead of its material: the part above 1 of how many times slower light is in it than around it. The curves stay the same.",
            `In air the lead is ${n} − 1 = ${num(n - 1)}.`,
            `In the ${around} light is ${n} / ${m} = ${num(lead + 1, 5)} times slower in the lens, so the lead is ${num(lead, 4)}.`,
            `The strength falls to ${num(lead, 4)} / ${num(n - 1)} of what it was, so the focal length grows the other way: ${f} × ${num(n - 1)} / ${num(lead, 4)} = ${num(wet)} cm.`,
          ],
          sense: `In a liquid with the same index as the lens the lead would be 0. Then the lens would do nothing and could not even be seen.`,
          // Give the lens real curves, put it into the liquid, and send a ray through.
          proof: () => { const R = 2 * (n - 1) * f; return crossing([{ x: 0, R, n }, { x: 0, R: -R, n: m }], Infinity, m); },
        };
      }
      const [glass, red, blue] = r.pick([["ordinary glass", 1.51, 1.53], ["heavy glass", 1.61, 1.65], ["heavy glass", 1.72, 1.77], ["plexiglass", 1.485, 1.505], ["diamond", 2.41, 2.45]] as const), f = r.pick([100, 150, 200, 250, 300, 400, 500, 800, 1000]), k = fine((f * (red - 1)) / (blue - 1)), shift = f - k;
      return {
        question: `A thin lens of ${glass} brings red light together at ${num(f)} mm. For red light its index is ${red}, for blue light ${blue}. How many mm closer to the lens does it bring blue light together?`,
        right: { value: shift, why: `The strength goes with n − 1. So for blue f = ${num(f)} × ${num(red - 1)} / ${num(blue - 1)} = ${num(k, 4)} mm, which is ${num(shift)} mm closer.` },
        wrong: [
          { value: f - fine((f * red) / blue), why: "You compared the whole indices. What bends the light is only the part above 1, and there the two colors differ much more.", mistake: "difference-counts", work: [`${num(f)} × ${red} / ${blue} = ${num((f * red) / blue, 4)}`, `${num(f)} − ${num((f * red) / blue, 4)} = ${num(f - fine((f * red) / blue))} mm`] },
          { value: k, why: "That is the focal length for blue. The question asks how much closer it is than the one for red.", mistake: "stopped-early", work: [`${num(f)} × ${num(red - 1)} / ${num(blue - 1)} = ${num(k, 4)} mm`] },
          { value: f * (blue - red), why: "You took the difference of the indices as a share of the focal length. It has to be compared with n − 1, not with 1.", mistake: "one-part-only", work: [`${num(f)} × ${num(blue - red)} = ${num(f * (blue - red))} mm`] },
        ],
        typed: { unit: "mm", hint: "The curves are the same for both colors. So 1/f goes with n − 1. What is f for blue?" },
        solution: [
          "The rule is 1/f = (n − 1)(1/R₁ + 1/R₂), and the curves are the same for both colors.",
          `So f × (n − 1) is the same number for both: ${num(f)} × ${num(red - 1)} = ${num(f * (red - 1), 4)}.`,
          `For blue f = ${num(f * (red - 1), 4)} / ${num(blue - 1)} = ${num(k, 4)} mm.`,
          `That is ${num(f)} − ${num(k, 4)} = ${num(shift)} mm closer.`,
        ],
        sense: `It is ${num((100 * shift) / f, 2)} percent of the focal length. When red is sharp, blue makes a small halo. Good cameras pair two kinds of glass to undo this.`,
        proof: () => { const R = 2 * (red - 1) * f, meet = (n: number) => crossing([{ x: 0, R, n }, { x: 0, R: -R, n: 1 }], Infinity); return meet(red) - meet(blue); },
      };
    },
  },
  {
    id: "where-is-the-image", name: "Where the image is and how large",
    spot: "One lens or one hollow mirror, an object and an image. A distance, a focal length or a size is missing.",
    teach: [
      "A lens has a fixed strength, like a person with a fixed wage. It can spend that strength on two things: first it must undo the spreading of the light that arrives, and with the rest it brings the light together. The spreading is 1/s, the bringing together 1/s′, and the wage is 1/f. So 1/f = 1/s + 1/s′.",
      "Take f = 10 cm. From the Sun the light comes without any spreading, so all the strength is left, and it meets at 10 cm. From a lamp at 30 cm the spreading costs a third of the strength. Two thirds are left, so the light meets at 15 cm. At 20 cm the cost is half, and object and image are equally far away.",
      "Move the lamp to 10 cm, and the spreading eats up everything. The rays leave side by side. Closer still, and the lens cannot pay the bill. The light goes on spreading behind it, only less. That is what the minus sign of s′ says, and it is how a magnifying glass is used.",
      "For the size, look at the straight ray through the middle of the lens. Object and image sit under the same angle. So an image twice as far away is twice as large: s′/s. A hollow mirror follows the same rules, with f = R/2.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 15, focalLength: 10 }, sliders: ["objectDistance", "focalLength"] },
      guess: "The object is 15 cm from the lens. Read off where the image is and how large it is. Then put the object where the image was, at 30 cm. Where will the image go now?",
      saw: "At 15 cm the image is at 30 cm and 2 times as large. At 30 cm it is at 15 cm and half as large. The two places change roles, because light can run every way backward. Now try 11 cm: the image flies out to 110 cm, 10 times as large.",
    },
    plan: [
      "Write down s, s′ and f, with a question mark for the one that is missing. For a mirror f = R/2.",
      "Put them into 1/f = 1/s + 1/s′, all in one unit.",
      "Solve for the missing fraction, and turn it over.",
      "The size: image divided by object is s′/s.",
      "Check: farther than f, a real image upside down. Closer than f, an upright one that only seems to be there.",
    ],
    say: {
      ask: "Why do you have to move the lens of a camera away from the film to take a picture of something close?",
      points: ["Light from something close spreads more strongly when it reaches the lens", "The lens has the same strength as before", "More of it goes into undoing the spreading, and less is left to bring the light together", "So the light meets farther behind the lens"],
      model: "Light from something close arrives while it is still spreading strongly. The lens can only bend it as much as always. A larger part of that goes into stopping the spreading, so less is left to bring the light together, and it meets farther back. To get the sharp image onto the film, the lens has to move away from it.",
    },
    step: "Finding the image with a pencil",
    before: { lesson: "least-time", what: "why light comes together only where all the ways take the same time" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const f = r.pick([5, 6, 8, 10, 12, 15, 20, 25]), s = Math.round(f * r.pick([1.2, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6])), k = s - f, image = (f * s) / k, [obj, where] = r.pick([["a candle", "a sheet of paper"], ["a small lamp", "the wall"], ["a flower", "a card"], ["a tiny bright screen", "the wall"]] as const);
        if (k < 1) return null;
        const back = r.chance(0.3) && Number.isInteger(image);
        if (back) return {
          question: `${who} puts ${obj} ${s} cm in front of a lens and gets a sharp picture of it on ${where}, ${image} cm behind the lens. What is the focal length of the lens, in cm?`,
          right: { value: f, why: `1/f = 1/${s} + 1/${image} = ${s + image}/${num(s * image)}. So f = ${num(s * image)} / ${s + image} = ${f} cm.` },
          wrong: [
            { value: image, why: "That would be so for something very far away. Light from close by is still spreading, so it meets behind the focal point.", mistake: "image-at-focus", work: [`f = ${image} cm`] },
            { value: s + image, why: "You added the distances. It is their inverses that add up to 1/f.", mistake: "added-wrong", work: [`${s} + ${image} = ${s + image} cm`] },
            { value: (s + image) / (s * image), why: "That is 1/f. Turn it over.", mistake: "stopped-early", work: [`1/${s} + 1/${image} = ${num((s + image) / (s * image))}`] },
          ],
          typed: { unit: "cm", hint: "1/f = 1/s + 1/s′, and turn over at the end." },
          solution: ["The strength of the lens is what it spends on both sides: 1/f = 1/s + 1/s′.", `1/${s} + 1/${image} = ${s + image}/${num(s * image)}.`, `Turn it over: f = ${num(s * image)} / ${s + image} = ${f} cm.`],
          sense: `Shorter than both distances, as it always must be for a picture on ${where}.`,
          proof: () => solve((q) => crossing(thin(q), s) - image, f * 0.6, s * 0.98),
        };
        const made = {
          question: `${who} puts ${obj} ${s} cm in front of a lens with a focal length of ${f} cm. How many cm behind the lens must ${where} be for a sharp picture?`,
          right: { value: image, why: `1/s′ = 1/${f} − 1/${s} = ${k}/${num(f * s)}. So s′ = ${num(f * s)} / ${k} = ${num(image, 4)} cm.` },
          wrong: [
            { value: f, why: "Only light from very far away meets at the focal point. Light from close by is still spreading and meets farther back.", mistake: "image-at-focus", work: [`At the focal point: ${f} cm`] },
            { value: (f * s) / (s + f), why: "You added 1/s. But the lens has to undo the spreading first, so 1/s is taken away from 1/f.", mistake: "lost-sign", work: [`1/${f} + 1/${s} = ${s + f}/${num(f * s)}`, `s′ = ${num((f * s) / (s + f))} cm`] },
            { value: k, why: "You took the focal length away from the distance. That is how far the object is beyond the focal point. The rule works with one divided by each length.", mistake: "added-wrong", work: [`${s} − ${f} = ${k} cm`] },
          ],
          typed: { unit: "cm", hint: "1/s′ = 1/f − 1/s. Turn over at the end." },
          solution: ["1/f = 1/s + 1/s′, so what is left for the image is 1/s′ = 1/f − 1/s.", `1/${f} − 1/${s} = ${k}/${num(f * s)}.`, `Turn it over: s′ = ${num(f * s)} / ${k} = ${num(image, 4)} cm.`],
          sense: `Farther than the ${f} cm for light from far away. ${s === 2 * f ? "At twice the focal length, object and image are equally far away." : s > 2 * f ? "The picture is smaller than the object." : "The picture is larger than the object."}`,
          proof: () => crossing(thin(f), s),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [f, x, tall, thing, shows, unit] = r.pick([
            [10, r.pick([0.2, 0.25, 0.4, 0.5]), r.pick([2, 2.4, 3]), "A slide", "on the wall", "cm"], [15, r.pick([0.3, 0.5, 0.6, 1]), r.pick([1.5, 2, 2.5]), "The small screen inside a projector", "on the wall", "cm"],
            [20, r.pick([40, 60, 80, 180]), r.pick([6, 9, 12, 15]), "A candle", "on a card", "cm"], [5, r.pick([10, 15, 20, 45]), r.pick([4, 6, 8]), "A small figure", "on the chip of a camera", "cm"], [12, r.pick([3, 4, 6, 8]), r.pick([1, 1.5, 2]), "A stamp", "on a sheet of paper", "cm"],
          ] as const), s = Number((f + x).toFixed(3)), m = f / x, size = m * tall;
          return {
            question: `${thing} is ${num(tall)} cm tall and stands ${num(s)} cm in front of a lens with f = ${f} cm. How tall is its sharp picture ${shows}, in ${unit}?`,
            right: { value: size, why: `It is x = ${num(s)} − ${f} = ${num(x)} cm beyond the focal point, so the picture is f/x = ${f} / ${num(x)} = ${num(m)} times as large: ${num(size)} cm.` },
            wrong: [
              { value: (tall * f) / s, why: `You divided by the distance from the lens. In f/x the x is counted from the focal point, and that is ${num(x)} cm away.`, mistake: "wrong-zero", work: [`${f} / ${num(s)} = ${num(f / s, 4)}`, `${num(f / s, 4)} × ${num(tall)} = ${num(fine(f / s) * tall)} cm`] },
              { value: tall / m, why: `The fraction is upside down. ${m > 1 ? "So close to the focal point the picture has to be larger than the thing." : "So far from the lens the picture has to be smaller than the thing."}`, mistake: "upside-down", work: [`${num(x)} / ${f} = ${num(x / f, 4)}`, `${num(x / f, 4)} × ${num(tall)} = ${num((x / f) * tall)} cm`] },
              { value: m, why: "That is how many times as large the picture is. Multiply the height by it.", mistake: "stopped-early", work: [`${f} / ${num(x)} = ${num(m)}`] },
            ],
            typed: { unit: "cm", hint: "How far beyond the focal point is it? With this distance x, the picture is f/x times as large." },
            solution: [`Count from the focal point: x = ${num(s)} − ${f} = ${num(x)} cm.`, `The enlargement is f/x = ${f} / ${num(x)} = ${num(m, 4)}.`, `The picture is ${num(m, 4)} × ${num(tall)} = ${num(size)} cm tall, and upside down.`],
            sense: `The other way: the image is at s′ = f + f²/x = ${num(f + (f * f) / x)} cm, and s′/s = ${num((f + (f * f) / x) / s)}, the same enlargement.`,
            proof: () => (tall * crossing(thin(f), s)) / s,
          };
        }
        const f = r.pick([5, 6, 8, 10, 12, 15, 20]), s = Math.round(f * r.pick([0.4, 0.5, 0.6, 0.75, 0.8]) * 2) / 2, gap = f - s, seems = (f * s) / gap, m = f / gap, what = r.pick(["a stamp", "an ant", "a splinter", "the fine print of a contract", "a beetle", "a banknote"]), size = r.chance(0.5);
          return {
            question: `${who} holds a magnifying glass with f = ${f} cm at a height of ${num(s)} cm above ${what}, and looks through it. ${size ? "How many times as large as the thing itself is the picture that shows?" : "How many cm behind the glass does the large picture seem to be?"}`,
            right: size
              ? { value: m, why: `s′ = −${num(seems, 4)} cm, and s′/s is ${num(seems, 4)} / ${num(s)} = ${num(m)}.` }
              : { value: seems, why: `1/s′ = 1/${f} − 1/${num(s)} = −${num(gap)}/${num(f * s)}. So it seems to be ${num(f * s)} / ${num(gap)} = ${num(seems, 4)} cm away, on the same side as the thing.` },
            wrong: size
              ? [
                  { value: f / s, why: `You compared ${f} with ${num(s)}. In f/x the x is counted from the focal point, and that is ${num(gap)} cm away.`, mistake: "wrong-zero", work: [`${f} / ${num(s)} = ${num(f / s)}`] },
                  { value: seems, why: "That is where the picture seems to be, in cm. Compare it with the distance of the thing itself.", mistake: "stopped-early", work: [`${num(f * s)} / ${num(gap)} = ${num(seems, 4)} cm`] },
                  { value: f / (f + s), why: "You added where the difference counts. A picture smaller than the thing cannot come from a magnifying glass.", mistake: "lost-sign", work: [`${f} / (${f} + ${num(s)}) = ${num(f / (f + s))}`] },
                ]
              : [
                  { value: (f * s) / (f + s), why: "You added 1/s. The lens has to undo the spreading first, so 1/s is taken away from 1/f. Here that leaves less than nothing.", mistake: "lost-sign", work: [`1/${f} + 1/${num(s)} = ${num(f + s)}/${num(f * s)}`, `s′ = ${num((f * s) / (f + s))} cm`] },
                  { value: f, why: "The focal point is where light from far away meets. The light of something this close does not meet at all behind the lens.", mistake: "image-at-focus", work: [`At the focal point: ${f} cm`] },
                  { value: s, why: "That is where the thing itself is. Through the glass it seems to be farther away, and that is why it can be so large.", mistake: "one-part-only", work: [`${num(s)} cm, as it is`] },
                ],
            typed: { unit: size ? "times" : "cm", hint: size ? "First find s′ from 1/s′ = 1/f − 1/s. It comes out negative. Then compare it with s." : "1/s′ = 1/f − 1/s. It comes out negative. What does that say?" },
            solution: [
              `1/s′ = 1/f − 1/s = 1/${f} − 1/${num(s)} = −${num(gap)}/${num(f * s)}.`,
              `So s′ = −${num(f * s)} / ${num(gap)} = −${num(seems, 4)} cm. The minus says: the light only seems to come from there, on the side of the thing.`,
              size ? `The enlargement is ${num(seems, 4)} / ${num(s)} = ${num(m)}, and the picture is upright.` : `The picture seems to be ${num(seems, 4)} cm behind the glass, ${num(m)} times as large as the thing.`,
            ],
            sense: `Hold the glass almost ${f} cm away, and the picture goes far back and gets very large. Beyond ${f} cm it blurs.`,
            proof: () => (size ? -crossing(thin(f), s) / s : -crossing(thin(f), s)),
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([35, 50, 85, 100, 200]), x = f * r.pick([5, 8, 10, 15, 20, 25, 30]), s = f + x, out = (f * f) / x, thing = r.pick(["a flower", "a cup", "a face", "a bird", "a toy car"]);
        return {
          question: `A camera lens with f = ${f} mm is set for things very far away. Now ${who} takes a picture of ${thing} ${num(s)} mm in front of the lens. How many mm must the lens move away from the chip?`,
          right: { value: out, why: `x x′ = f², with x = ${num(s)} − ${f} = ${num(x)} mm. So x′ = ${num(f * f)} / ${num(x)} = ${num(out)} mm beyond the focal point.` },
          wrong: [
            { value: f + out, why: `That is the whole distance from the lens to the chip. It was ${f} mm before, so the lens moves only by the rest.`, mistake: "wrong-zero", work: [`${f} + ${num(out)} = ${num(f + out)} mm`] },
            { value: (f * f) / s, why: `In x x′ = f² the x is counted from the focal point in front of the lens, not from the lens itself.`, mistake: "wrong-zero", work: [`${num(f * f)} / ${num(s)} = ${num((f * f) / s)} mm`] },
            { value: x / f, why: `That is f/x upside down, how many times smaller the picture is. It is not a length.`, mistake: "stopped-early", work: [`${num(x)} / ${f} = ${num(x / f)}`] },
          ].filter((w) => Math.abs(w.value - out) > 0.08 * out),
          typed: { unit: "mm", hint: "For things far away the chip is at the focal point. How far beyond it is the image now? Use x x′ = f²." },
          solution: ["Set for far away, the chip is at the focal point, f behind the lens.", `The image of the near thing is x′ beyond that, and x x′ = f². Here x is how far the thing is beyond the front focal point: ${num(s)} − ${f} = ${num(x)} mm.`, `x′ = ${f}² / ${num(x)} = ${num(f * f)} / ${num(x)} = ${num(out)} mm.`],
          sense: `${out < 10 ? `Only ${num(out)} mm, but without this step the picture would be blurred.` : "That is a long way. For such close pictures people put a ring between the camera and its lens."} The closer the thing, the farther the lens has to come out.`,
          proof: () => crossing(thin(f), s) - crossing(thin(f), Infinity),
        };
      }
      if (kind === 1) {
        const R = r.pick([40, 48, 60, 80, 100, 120]), f = R / 2, close = r.chance(0.55), s = Math.round(f * (close ? r.pick([0.4, 0.5, 0.6, 0.75]) : r.pick([1.25, 1.5, 3, 4]))), gap = Math.abs(f - s), image = (f * s) / gap, m = f / gap, size = r.chance(0.5);
        // Nobody holds the face closer than about 15 cm.
        const [mirror, thing] = close && s >= 15 ? r.pick([["A shaving mirror", "the face"], ["A makeup mirror", "the face"]] as const) : close ? r.pick([["A hollow mirror", "a coin"], ["A hollow mirror", "a stamp"]] as const) : r.pick([["A hollow mirror", "a candle"], ["A hollow mirror", "a small lamp"]] as const);
        return {
          question: `${mirror} is a piece of a ball with a radius of ${R} cm, seen from the hollow side. ${capital(thing)} is ${s} cm in front of it. ${size ? `How many times as large as ${thing.replace(/^a /, "the ")} is the image?` : close ? "How many cm behind the mirror does the image seem to be?" : "How many cm in front of the mirror does the image appear on a card?"}`,
          right: { value: size ? m : image, why: `f = ${R} / 2 = ${f} cm. 1/s′ = 1/${f} − 1/${s} = ${close ? "−" : ""}${gap}/${num(f * s)}, so s′ = ${close ? "−" : ""}${num(image, 4)} cm${size ? `, and ${num(image, 4)} / ${s} = ${num(m)}` : ""}.` },
          wrong: [
            ...(R !== s ? [{ value: size ? R / Math.abs(R - s) : (R * s) / Math.abs(R - s), why: `You took the radius for the focal length. A hollow mirror brings sunlight together at half the radius, ${f} cm.`, mistake: "one-part-only", work: [`1/${R} − 1/${s} = ${s < R ? "−" : ""}${Math.abs(R - s)}/${num(R * s)}`, size ? `Enlargement ${num(R / Math.abs(R - s))}` : `${num((R * s) / Math.abs(R - s))} cm`] }] : []),
            { value: size ? f / (f + s) : (f * s) / (f + s), why: "You added 1/s. The mirror has to undo the spreading of the light first, so 1/s is taken away from 1/f.", mistake: "lost-sign", work: [`1/${f} + 1/${s} = ${f + s}/${num(f * s)}`, size ? `Enlargement ${num(f / (f + s))}` : `${num((f * s) / (f + s))} cm`] },
            size ? { value: image, why: "That is the distance of the image in cm. Divide it by the distance of the thing.", mistake: "stopped-early", work: [`${num(f * s)} / ${gap} = ${num(image, 4)} cm`] } : { value: f, why: "That is where light from very far away meets. This thing is near.", mistake: "image-at-focus", work: [`${R} / 2 = ${f} cm`] },
          ],
          typed: { unit: size ? "times" : "cm", hint: "A hollow mirror works like a lens with f = R/2. Both distances are counted from the mirror." },
          solution: [
            `A hollow mirror has f = R/2 = ${f} cm, and then the same rule as a lens.`,
            `1/s′ = 1/${f} − 1/${s} = ${close ? "−" : ""}${gap}/${num(f * s)}, so s′ = ${close ? "−" : ""}${num(f * s)} / ${gap} = ${close ? "−" : ""}${num(image, 4)} cm.`,
            close ? "The minus says that the light only seems to come from there, from behind the mirror." : "It is positive, so the light really meets there, in front of the mirror.",
            ...(size ? [`The size: ${num(image, 4)} / ${s} = ${num(m)} times.`] : []),
          ],
          sense: close ? `Closer than ${f} cm you see yourself upright and enlarged. Farther away than ${f} cm you would stand on your head.` : "The image is upside down and in front of the mirror. Hold a card there, and you catch it.",
          // Follow a ray: it meets the mirror at a small height, where the mirror leans by h/R, and leaves at the matching angle.
          proof: () => { const h = R * 1e-4, lean = Math.asin(h / R), back = h / Math.tan(2 * lean - Math.atan(h / (s - (h * h) / (2 * R)))); return size ? Math.abs(back) / s : Math.abs(back); },
        };
      }
      const f = r.pick([10, 12, 15, 16, 18, 20, 24]), far = r.pick([1.25, 1.5, 2, 2.5, 3, 4]), nearer = f + f / far, large = f + f * far, all = nearer + large, m = far;
      if (!Number.isInteger(nearer * 2) || !Number.isInteger(large * 2)) return null;
      return {
        question: `A candle and a wall are ${num(all)} cm apart. ${who} moves a lens with f = ${f} cm between them and finds two places where the picture on the wall is sharp. How far from the candle is the place that gives the larger picture, in cm?`,
        right: { value: nearer, why: `s + s′ = ${num(all)} and 1/s + 1/s′ = 1/${f}. That is true for ${num(nearer)} and ${num(large)}. The picture is larger when the lens is closer to the candle, at ${num(nearer)} cm.` },
        wrong: [
          { value: large, why: "The picture is sharp there as well, but smaller. The enlargement is s′/s, so the candle should be the nearer one.", mistake: "upside-down", work: [`${num(nearer)} / ${num(large)} = ${num(nearer / large)} times as large`] },
          { value: all / 2, why: "In the middle both distances are equal, and that is sharp only when each of them is 2 f.", mistake: "rule-out-of-place", work: [`${num(all)} / 2 = ${num(all / 2)} cm`] },
          { value: f, why: "With the candle at the focal point the light leaves side by side and never meets.", mistake: "image-at-focus", work: [`One focal length: ${f} cm`] },
        ],
        typed: { unit: "cm", hint: "Call the distance s. Then the image is all the rest behind the lens. Put both into the lens formula, or use x x′ = f²." },
        solution: [
          "Count from the two focal points. The candle is x beyond the one, the wall x′ beyond the other, and x x′ = f².",
          `Together x + x′ = ${num(all)} − 2 × ${f} = ${num(all - 2 * f)} cm, and x x′ = ${f}² = ${f * f}.`,
          `Two numbers with this sum and this product: ${num(f / far)} and ${num(f * far)}. Test: ${num(f / far)} + ${num(f * far)} = ${num(f / far + f * far)}, and ${num(f / far)} × ${num(f * far)} = ${f * f}.`,
          `So the candle is at ${f} + ${num(f / far)} = ${num(nearer)} cm or at ${f} + ${num(f * far)} = ${num(large)} cm.`,
          `The enlargement is s′/s. It is larger with the candle at ${num(nearer)} cm: ${num(large)} / ${num(nearer)} = ${num(m)} times.`,
        ],
        sense: "The two places are the same picture run forward and backward: candle and wall change roles.",
        proof: () => solve((q) => q + crossing(thin(f), q) - all, f * 1.02, 2 * f - 1e-6),
      };
    },
  },
  {
    id: "one-after-another", name: "The image of one is the object of the next",
    spot: "Two lenses with a gap between them: a telescope, a microscope, a camera with several lenses.",
    teach: [
      "Light has no memory. When it leaves an image and spreads out again, the next lens cannot tell whether it comes from a real thing or from an image. So treat the image as a thing that stands there, and forget the first lens.",
      "A little chain: a lamp 15 cm in front of a lens with f = 10 cm. The image is 30 cm behind it. A second lens stands 50 cm behind the first. From there the image is 50 − 30 = 20 cm away. So now you have an ordinary problem with s = 20 cm.",
      "What if the second lens stands only 20 cm behind the first? Then it catches the light before it has met. The point where it would have met lies 10 cm behind the second lens. The light arrives already coming together, not spreading, so it needs less strength from the lens, not more. That is why s counts as −10 cm.",
      "Enlargements multiply. Twice as large by the first and three times by the second makes six times. And each real image turns the picture upside down once, so two of them put it upright again.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 15, focalLength: 10 }, sliders: ["objectDistance", "focalLength"] },
      guess: "Work out a chain with one lens on the screen. First lens: f = 10 cm, object at 15 cm. Read off the image. The second lens has f = 15 cm and stands 50 cm behind the first. Which object distance do you have to set for it, and where will the last image be?",
      saw: "The first image is at 30 cm. From the second lens that is 50 − 30 = 20 cm, so set 20 cm and f = 15 cm. The last image is 60 cm behind the second lens, 3 times as large as the first image. That one was 2 times as large as the object, so in all it is 6 times.",
    },
    plan: [
      "Do the first lens alone, as if the second one were not there.",
      "Mark its image on a line, and measure from the second lens: gap minus s′.",
      "Behind the second lens already? Then this distance is negative.",
      "Do the second lens alone, with its own focal length.",
      "For the size multiply the two enlargements.",
    ],
    say: {
      ask: "How does a telescope with only two lenses make the Moon look large?",
      points: ["The first lens makes a small real image of the Moon inside the tube", "This image is tiny, but it is right in front of you", "The second lens is a magnifying glass for looking at it", "The longer the first focal length and the shorter the second, the larger it looks"],
      model: "The first lens makes a small real image of the Moon inside the tube. It is tiny, but it is only a few centimeters from my eye, and not 400,000 km. The second lens is a magnifying glass, and through it I look at this small image from very close by. So the Moon fills much more of my view. A longer focal length in front makes the image larger, and a shorter one at the eye lets me go closer to it.",
    },
    step: "Several lenses",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      /** Pairs of distances that fit a lens: s, f and where the image is. */
      const FIT = [[15, 10, 30], [30, 10, 15], [20, 10, 20], [12, 10, 60], [60, 10, 12], [35, 10, 14], [14, 10, 35], [20, 15, 60], [60, 15, 20], [24, 15, 40], [40, 15, 24], [30, 15, 30], [30, 20, 60], [60, 20, 30], [36, 20, 45], [45, 20, 36], [40, 20, 40], [25, 20, 100], [15, 12, 60], [20, 12, 30], [30, 12, 20], [36, 12, 18], [18, 12, 36], [12, 8, 24], [24, 8, 12], [40, 8, 10], [10, 5, 10], [30, 5, 6], [6, 5, 30]] as const;
      if (level === 1) {
        const [s2, f2, last] = r.pick(FIT.filter((q) => q[0] <= 45)), first = r.pick([10, 12, 15, 18, 20, 24, 30, 40]), gap = first + s2;
        if (first === s2) return null;
        return {
          question: `A first lens makes a sharp image ${first} cm behind itself. A second lens, with f = ${f2} cm, stands ${gap} cm behind the first. How far behind the second lens is the last image, in cm?`,
          right: { value: last, why: `From the second lens the first image is ${gap} − ${first} = ${s2} cm away. Then 1/${f2} − 1/${s2} = 1/${last}, so ${last} cm.` },
          wrong: [
            ...(first > f2 ? [{ value: (f2 * first) / (first - f2), why: `You put in the ${first} cm. That is counted from the first lens. The second one is ${s2} cm away from this image.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${first} = ${first - f2}/${f2 * first}`, `${num((f2 * first) / (first - f2))} cm`] }] : []),
            { value: (f2 * gap) / (gap - f2), why: `You put in the gap between the lenses. But the object for the second lens is the image, and that stands ${first} cm closer to it.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${gap} = ${gap - f2}/${num(f2 * gap)}`, `${num((f2 * gap) / (gap - f2))} cm`] },
            { value: s2, why: "That is how far the first image is in front of the second lens. Now use this lens.", mistake: "stopped-early", work: [`${gap} − ${first} = ${s2} cm`] },
            { value: f2, why: "Only light from very far away meets at the focal point. The first image is near.", mistake: "image-at-focus", work: [`At its focal point: ${f2} cm`] },
          ],
          typed: { unit: "cm", hint: "Treat the first image as a thing that stands there. How far is it from the second lens?" },
          solution: [`The first image is ${first} cm behind the first lens. The second lens is ${gap} cm behind the first. So the image is ${gap} − ${first} = ${s2} cm in front of the second lens.`, `Now forget the first lens: 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}.`, `s′ = ${f2 * s2} / ${s2 - f2} = ${last} cm.`],
          sense: `Put a real lamp at the place of the first image, and the second lens would do just the same with its light.`,
          proof: () => crossing(thin(f2), s2),
        };
      }
      if (level === 2 || r.chance(0.4)) {
        const [s1, f1, i1] = r.pick(FIT.filter((q) => q[2] <= 45)), [s2, f2, last] = r.pick(FIT.filter((q) => q[0] <= 45)), gap = i1 + s2, total = (i1 / s1) * (last / s2);
        if (level === 3) {
          const a = i1 / s1, b = last / s2, tall = r.pick([0.5, 1, 1.5, 2]);
          if (a === 1 || b === 1 || total === 1) return null;
          return {
            question: `A bright arrow ${tall} cm tall stands ${s1} cm in front of a lens with f = ${f1} cm. A second lens with f = ${f2} cm stands ${gap} cm behind the first and throws a sharp picture on a wall. How tall is this picture, in cm?`,
            right: { value: total * tall, why: `The first image is ${i1} / ${s1} = ${num(a)} times as large, and the second lens makes it ${last} / ${s2} = ${num(b)} times as large again. Together ${num(total)} times: ${num(total * tall)} cm.` },
            wrong: [
              { value: a * tall, why: "That is the first image. The second lens changes the size once more.", mistake: "one-part-only", work: [`${i1} / ${s1} × ${tall} = ${num(a * tall)} cm`] },
              { value: b * tall, why: "You left out what the first lens does. The second one starts from an image that already has another size.", mistake: "one-part-only", work: [`${last} / ${s2} × ${tall} = ${num(b * tall)} cm`] },
              { value: (a + b) * tall, why: "You added the two enlargements. The second lens enlarges what the first has made, so they multiply.", mistake: "added-wrong", work: [`${num(a, 4)} + ${num(b, 4)} = ${num(fine(a) + fine(b))}`, `${num(fine(a) + fine(b))} × ${tall} = ${num((a + b) * tall)} cm`] },
            ],
            typed: { unit: "cm", hint: "Each lens has its own enlargement, s′/s. What does the second one do with a picture that the first has already changed?" },
            solution: [
              `First lens: 1/s′ = 1/${f1} − 1/${s1} = ${s1 - f1}/${num(f1 * s1)}, so the image is ${i1} cm behind it and ${i1} / ${s1} = ${num(a)} times as large.`,
              `It is ${gap} − ${i1} = ${s2} cm in front of the second lens.`,
              `Second lens: 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}, so the picture is ${last} cm behind it and ${last} / ${s2} = ${num(b)} times as large as the first image.`,
              `In all ${i1} / ${s1} × ${last} / ${s2} = ${num(total)} times, so ${num(total)} × ${tall} = ${num(shown(total) * tall)} cm.`,
            ],
            sense: "Each lens turns the picture over once. After two of them it stands upright again.",
            proof: () => (tall * crossing(thin(f1), s1) * crossing([...thin(f1), ...thin(f2, gap)], s1)) / s1 / (gap - crossing(thin(f1), s1)),
          };
        }
        return {
          question: `A lamp stands ${s1} cm in front of a lens with f = ${f1} cm. A second lens, with f = ${f2} cm, stands ${gap} cm behind the first. How far behind the second lens is the last image, in cm?`,
          right: { value: last, why: `The first image is ${i1} cm behind the first lens, so ${gap} − ${i1} = ${s2} cm in front of the second. Then 1/${f2} − 1/${s2} = 1/${last}.` },
          wrong: [
            { value: i1, why: "That is the image of the first lens alone. Its light goes on through the second one.", mistake: "one-part-only", work: [`1/${f1} − 1/${s1} = 1/${i1}`] },
            { value: s2, why: "That is how far the first image is in front of the second lens. One more step.", mistake: "stopped-early", work: [`${gap} − ${i1} = ${s2} cm`] },
            { value: (f2 * gap) / (gap - f2), why: `You put in the gap between the lenses. The object for the second lens is the first image, and that is ${s2} cm away.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${gap} = ${gap - f2}/${num(f2 * gap)}`, `${num((f2 * gap) / (gap - f2))} cm`] },
            ...(i1 > f2 ? [{ value: (f2 * i1) / (i1 - f2), why: `You put in ${i1} cm. That is counted from the first lens, not from the second.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${i1} = ${i1 - f2}/${f2 * i1}`, `${num((f2 * i1) / (i1 - f2))} cm`] }] : []),
          ],
          typed: { unit: "cm", hint: "Where does the first lens put its image? And how far is that from the second lens?" },
          solution: [`First lens alone: 1/s′ = 1/${f1} − 1/${s1} = ${s1 - f1}/${num(f1 * s1)}, so s′ = ${i1} cm.`, `The second lens stands ${gap} cm behind the first, so this image is ${gap} − ${i1} = ${s2} cm in front of it.`, `Second lens alone: 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}, so s′ = ${last} cm.`],
          sense: "The picture was turned over twice, so it is upright again.",
          proof: () => crossing([...thin(f1), ...thin(f2, gap)], s1),
        };
      }
      const f1 = r.pick([20, 25, 30, 40, 50, 60]), rest = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), f2 = r.pick([5, 8, 10, 12, 15, 20, 24, 30]), gap = f1 - rest, last = (f2 * rest) / (f2 + rest);
      if (gap < 5) return null;
      return {
        question: `Sunlight falls on a lens with f = ${f1} cm. ${who} holds a second lens, with f = ${f2} cm, ${gap} cm behind it, so before the light has come together. How far behind the second lens does it meet now, in cm?`,
        right: { value: last, why: `Without the second lens the light would meet ${f1} − ${gap} = ${rest} cm behind it. So s = −${rest}, and 1/s′ = 1/${f2} + 1/${rest} = ${f2 + rest}/${f2 * rest}. That gives ${num(last)} cm.` },
        wrong: [
          { value: rest, why: "That is where the light would meet without the second lens. This one bends it a second time.", mistake: "one-part-only", work: [`${f1} − ${gap} = ${rest} cm`] },
          ...(rest === f2 ? [] : [{ value: (f2 * rest) / Math.abs(rest - f2), why: `The light arrives already coming together. So the ${rest} cm count as negative, and their share is added.`, mistake: "lost-sign", work: [`1/${f2} − 1/${rest} = ${rest < f2 ? "−" : ""}${Math.abs(rest - f2)}/${f2 * rest}`, `${num((f2 * rest) / Math.abs(rest - f2))} cm`] }]),
          { value: f2, why: "That would be so for sunlight straight from the Sun. The first lens has already bent this light.", mistake: "image-at-focus", work: [`At its focal point: ${f2} cm`] },
        ],
        typed: { unit: "cm", hint: "Where would the light meet without the second lens? That point lies behind the second lens, so its distance counts as negative." },
        solution: [
          `The first lens alone would bring the sunlight together ${f1} cm behind itself.`,
          `That is ${f1} − ${gap} = ${rest} cm behind the second lens. The light is on its way to this point and not coming from it, so s = −${rest} cm.`,
          `1/s′ = 1/${f2} − 1/(−${rest}) = 1/${f2} + 1/${rest} = ${f2 + rest}/${f2 * rest}.`,
          `s′ = ${f2 * rest} / ${f2 + rest} = ${num(last)} cm.`,
        ],
        sense: `Closer than ${rest} cm and closer than ${f2} cm, for now both lenses pull the light together.`,
        proof: () => crossing([...thin(f1), ...thin(f2, gap)], Infinity),
      };
    },
  },
  {
    id: "what-an-image-is", name: "What an image really is", concept: true,
    spot: "A lens is covered, broken or dirty, a screen is moved or taken away, or you are asked whether light is really at the place of an image.",
    teach: [
      "Think of a village where every house has a lamp in its own color. The light of each lamp goes everywhere, and a part of it falls on every spot of your lens. So every spot of the lens gets light from the whole village. What the lens adds is order: all the light from one lamp, wherever it came through, goes to one point behind it.",
      "Now cut away half of the lens. Each lamp still sends light through the other half, and still to the same point. So all the points are there, and each has lost half of its light. That is why a covered lens gives a whole picture, only darker.",
      "The order holds at one distance only, where the rays of each lamp cross. That is a real image. Light is there, and paper shows it. It needs no paper to exist. Take the paper away, and the rays go on and can enter your eye.",
      "If the rays spread behind the lens, they never cross. You can only draw them backward to a point from which they seem to come. Your eye does just that. This is a virtual image, and there is nothing at its place.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 5, focalLength: 10 }, sliders: ["objectDistance", "diverging"] },
      guess: "The object is 5 cm in front of a lens with f = 10 cm. On which side is the image, and would a sheet of paper show it? Now move the object back until the image could be caught on paper. Where does it change?",
      saw: "At 5 cm the image is 10 cm from the lens, on the side of the object, upright and 2 times as large. No light meets there. At exactly 10 cm there is no image. From 10.5 cm on it is real and upside down on the far side. With the diverging lens no place gives a real one.",
    },
    plan: [
      "Pick one point of the object and follow its light through the whole lens.",
      "Do its rays cross behind the lens? A real image. Paper there shows it.",
      "Do they go on spreading? A virtual image. Only an eye or a camera can use it.",
      "Covered or broken lens: some rays are missing for every point, so all the points stay and get darker.",
    ],
    say: {
      ask: "There is a big scratch across your camera lens. Why is there no scratch on your photos?",
      points: ["Every point of the scene sends light through the whole lens", "The scratch blocks a small part of it for every point", "So each point of the picture gets a little less light", "Only what lies at the distance of sharp focus makes an image, and the scratch does not"],
      model: "Every point of the scene sends its light through the whole lens, and all of it goes to one point of the picture. The scratch blocks a small part of that light, but a part for every point. So the photo only gets a tiny bit darker or a little hazy. The scratch itself is right at the lens, far too close to be in focus.",
    },
    step: "Images that are not there",
    make: fromCases({
      1: [
        (r) => {
          const [device, cover, scene] = r.pick([["a camera", "the lower half of the lens with a finger", "a mountain"], ["a projector", "the left half of the lens with a card", "a map"], ["a telescope", "half of the front lens with a hand", "the Moon"], ["a camera", "the upper half of the lens with black tape", "a house"], ["a slide projector", "the right half of the lens with a book", "a castle"]] as const);
          return {
            question: `The lens of ${device} makes a sharp picture of ${scene}. Now you cover ${cover}. What happens to the picture?`,
            right: ["It stays whole and gets darker", "Light from every point goes through the whole lens. For each of them half of the light still gets through, and to the same place as before."],
            wrong: [["One half of it is gone, on the side that is covered", "That would be so at a window. But every part of a lens gets light from the whole scene.", "cover-cuts-image"], ["The other half is gone, because the picture is upside down", "It is upside down, but no part of the lens belongs to one part of the picture.", "cover-cuts-image"]],
            solution: [`Follow the light of one single point of ${scene.replace(/^an? /, "the ")}. It falls on the whole lens.`, "All parts of the lens send it to the same point of the picture.", "Half of these ways are blocked. The other half still leads there, so the point is still there, only half as bright.", "This is true for every point, so the picture is whole."],
            sense: "Every camera does this on purpose. When it is very bright, a ring closes over the outer part of the lens, and nobody misses a part of the photo.",
            because: "Cover the other half in its place, and you get the same whole picture again. If each half had made its own part, the two pictures would have to differ.",
          };
        },
        (r) => {
          const [tool, thing, cm] = r.pick([["a magnifying glass", "a stamp", 25], ["a magnifying glass", "an ant", 30], ["a magnifying glass", "a splinter in a finger", 20], ["a strong pair of reading glasses", "the small print on a box", 60]] as const);
          return {
            question: `Through ${tool} you see ${thing} large and upright, and it seems to be ${cm} cm behind the glass. You put white paper exactly there. What does the paper show?`,
            right: ["Nothing of it", "The rays come out of the glass still spreading. They never cross. They only look as if they came from that place."],
            wrong: [["The same large picture that you saw", "You saw it because your eye traces the rays back in a straight line. No light has ever been at that place.", "seen-means-there"], ["Half of the picture, since the paper covers the rest", "It is not a matter of covering. There is no light of this image there at all.", "cover-cuts-image"]],
            solution: ["Follow the rays. They go from the thing up through the glass and toward your eye.", "The thing is closer than the focal length, so they are still spreading when they leave the glass.", "They cross nowhere. Drawn backward, they seem to come from a point behind the glass, and your eye sees the picture there.", "Paper shows only light that arrives at the paper. There is none."],
            sense: "It is like your own face behind the bathroom mirror. Nobody will find it in the wall.",
            because: `Look at the paper from the side, without the glass. A real picture would be there for everybody in the room to see, and there is just white paper.`,
          };
        },
        (r) => {
          const [device, scene] = r.pick([["A projector", "a film"], ["A slide projector", "a holiday slide"], ["A lens on a stand", "a candle"]] as const);
          return {
            question: `${device} throws a sharp picture of ${scene} on a white screen. Someone takes the screen away and leaves everything else as it is. What about the image?`,
            right: ["The rays still cross at the same place, only nothing sends them to the sides any more", "A real image does not need a screen. The screen only scatters the light, so that people all around can see it."],
            wrong: [["The image is gone, because it was on the screen", "The screen did not make it. The lens did. Hold up a sheet of paper there, and it is back at once.", "seen-means-there"], ["The image moves back to the focal point of the lens", "Its place depends on the lens and on the distance of the object. Neither has changed.", "image-at-focus"]],
            solution: ["The lens brings the light of each point together at one place. That has nothing to do with the screen.", "The screen catches this light and scatters it in all directions, so that everyone sees it.", "Without it the rays cross and go on. If you stand behind that place and look toward the lens, you see the image hanging in the air. Try it with a candle and a magnifying glass, never with a glaring projector."],
            sense: "Fog or dust in the air does the same as a screen. That is how pictures can be thrown onto mist.",
            because: "A chip or a film at that place would still get a sharp photo, and it cannot matter to the light whether paper had been there before.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), dirt = r.pick(["a fly sits on the camera lens", "a drop of dirt is on the camera lens", "a small sticker is on the camera lens"]);
          return {
            question: `${who} takes a photo of a street and does not notice that ${dirt}. What does the photo look like?`,
            right: ["The street is complete, only a little darker or paler", "The spot takes a little light away from every point of the street. It is far too close to the lens to be in focus itself."],
            wrong: [["There is a black spot in the photo", "That would be so if each part of the lens made its own part of the photo. But all the parts make the whole.", "cover-cuts-image"], ["The spot shows upside down on the other side of the photo", "What the lens shows sharply lies far in front of it. The light around something on the lens itself is not brought to any one point of the photo.", "cover-cuts-image"]],
            solution: ["Take one window of the street. Its light falls on the whole lens.", "The spot stops a small part of it. All the rest still goes to the right place on the chip.", "The same is true for every point. So nothing is missing, and all is a trace darker."],
            sense: "Dirt on the chip itself is another matter. There every place does belong to one point of the photo, and you see each grain.",
            because: "Move the fly to another place on the lens. The photo stays the same, so no place on the lens can stand for a place in the photo.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), half = r.pick(["the outer part of the lens, half of its area", "the outer part of the lens and leaves only half of its area open"]);
          return {
            question: `When it is bright, a camera closes a ring over ${half}. ${who} expects that the photo will show less of the landscape at its edges. What really happens?`,
            right: ["The photo shows just as much, with half of the light. Things in front and behind even get a little sharper", "The middle of the lens also gets light from the whole landscape. With the edge closed, the cones of light behind the lens are thinner."],
            wrong: [["The edges of the landscape are missing", "The edge of the lens does not make the edge of the photo. Every part of the lens makes all of it.", "cover-cuts-image"], ["The photo gets smaller but stays as bright", "The size follows from the distances and the focal length. Neither has changed. What is missing is light.", "one-part-only"]],
            solution: ["Every point of the landscape sends light to the whole lens, also to its middle.", "So the middle alone makes the whole photo, with less light.", "For a thing that is not at the right distance, the rays cross in front of the chip or behind it, and leave a round blur.", "A thinner cone leaves a smaller blur. So more of the scene looks sharp."],
            sense: "Your own eye does the same. In bright light the pupil is small, and you see well near and far.",
            because: "In the extreme case only a tiny hole is left. That is a pinhole camera, and it still shows the whole landscape.",
          };
        },
        (r) => {
          const [what, size] = r.pick([["a candle", "smaller"], ["a window", "smaller"], ["a lamp", "smaller"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} looks at ${what} through the glasses of a nearsighted friend, held at arm's length. It looks upright and ${size}. Can ${who} catch this picture on paper?`,
            right: ["No, wherever the paper is held", "Such a lens spreads the light. The rays never cross behind it, so there is no real image anywhere."],
            wrong: [["Yes, at the place where the small picture seems to stand", "The rays only seem to come from there. A lens that spreads light sends them apart, not together.", "seen-means-there"], ["Yes, one focal length behind the glasses", "The focal length of such a lens is negative. The rays behind it spread as if they came from a point in front of it.", "lost-sign"]],
            solution: ["The glasses are thinner in the middle than at the edge. Such a lens has a negative focal length.", "Put that into 1/s′ = 1/f − 1/s: both terms are negative, so s′ is negative for every distance.", "Negative means that the light only seems to come from there. So paper stays white everywhere."],
            sense: "Hold these glasses in the sun over the ground. You see a shadow with a bright rim, and never a bright spot.",
            because: "The light of a lamp spreads already when it arrives, and this lens spreads it even more. Something that is pushed apart twice cannot come together.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [front, depth] = r.pick([["1 m", "2 m"], ["1.5 m", "3 m"], ["2 m", "4 m"]] as const);
          return {
            question: `${who} stands ${front} in front of a flat mirror and takes a photo of the image in it. There is no light behind the mirror where the image seems to be. Will the photo be sharp?`,
            right: [`Yes, if the camera is set for ${depth}`, "The rays reach the camera just as if they came from a person that far away. The lens of the camera brings them together on the chip."],
            wrong: [["No, for a virtual image cannot be photographed", "Paper at the place of the image shows nothing. But a camera has a lens of its own, and that makes a real image out of spreading light.", "seen-means-there"], [`Yes, if the camera is set for ${front}, the distance of the glass`, "The glass is that far away, but the picture is not on the glass. The rays spread as if they came from behind it.", "wrong-zero"]],
            solution: ["Light from a face goes to the mirror and back to the camera. It spreads all the way.", `How strongly it spreads depends on the length of this way: ${front} there and ${front} back, ${depth} in all.`, "So for the camera it is the same as a person that far away.", "Its lens gathers this light on the chip. There the image is real."],
            sense: "Your eye does it every morning. Its lens makes a real image of the virtual one, right on the back of the eye.",
            because: "Set the camera sharp on the dust on the glass, and the face in the mirror is blurred. So the two are not at the same distance.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), obj = r.pick(["a lamp", "a candle", "a bright window"]);
          return {
            question: `A lens makes a sharp picture of ${obj} on a card. ${who} moves the card a few centimeters farther away, and the picture blurs. Where has the sharp picture gone?`,
            right: ["Nowhere, it is still in the same place, in the air in front of the card", "The rays cross where they crossed before. The card now cuts them behind the crossing, where they spread again."],
            wrong: [["It has moved to the focal point, because the card no longer holds it", "The card holds nothing. The place of the image depends only on the lens and on the distance of the object.", "image-at-focus"], ["It has moved back along with the card and only got weaker", "The place where the rays cross does not follow the card. The card now shows small round spots in place of points.", "seen-means-there"]],
            solution: ["The lens sends the light of each point to one crossing point. The card did not take part in that.", "Behind this point the rays spread again.", "So on the card every point of the picture is now a small round spot. The spots overlap, and that is what we call a blur.", "Put the card back, and all is sharp again."],
            sense: "A blurred photo is just that: the chip was not at the place where the rays cross.",
            because: "Hold a second, small card at the old place. The sharp picture shows on it, while the large card behind it is still blurred.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.pick([["red", "blue"], ["green", "red"], ["yellow", "blue"]] as const), scene = r.pick(["a white wall with a black clock", "a snowy field with a dark tree", "a page of print"]);
          return {
            question: `Over the upper half of a camera lens you stick ${a} foil, over the lower half ${b} foil. Then you take a sharp photo of ${scene}. Which colors does the photo show?`,
            right: [`Everywhere the same mixture of ${a} and ${b} light`, `Every point sends light through both halves. The ${a} part and the ${b} part meet again at the same point of the photo.`],
            wrong: [[`One half ${a}, the other half ${b}`, "That would be so with a window. But no half of the lens belongs to a half of the photo.", "cover-cuts-image"], [`Only ${a}, because the upper half of the lens makes the photo`, "Both halves make it. Each of them sends light to every point of the photo.", "one-part-only"]],
            solution: ["Take one white point of the scene. Its light falls on both halves of the lens.", `What goes through the upper half turns ${a}, and what goes through the lower half turns ${b}.`, "Both parts are sent to the same point of the photo, so there they mix.", "This is true for every point. So the mixture is the same all over the photo."],
            sense: "Only things that are out of focus show the two colors side by side. There the two parts of the light do not meet in one point.",
            because: `Take off the ${b} foil and cover that half with a card. The photo is then complete and all ${a}. The other way around it is complete and all ${b}. With both open, the two complete photos lie on top of each other.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), tool = r.pick(["A lens is cut in two halves through the middle", "A lens falls and breaks into two halves"]);
          return {
            question: `${tool}. ${who} puts the halves back in place, but with a gap of a few millimeters between them, and looks at the picture of a small lamp on a screen. What is on the screen?`,
            right: ["Two whole lamps side by side", "Each half still has its own axis and sends all its light to its own point. The two axes no longer agree."],
            wrong: [["Two half lamps, one from each half", "Each half of a lens makes a whole picture. It is only half as bright.", "cover-cuts-image"], ["One lamp with a dark stripe through it, where the gap is", "The gap is at the lens, not in the picture. No part of the lens belongs to one part of the picture.", "cover-cuts-image"]],
            solution: ["Every part of a lens sends the light of one point to the same place, on the line through the middle of the lens.", "While the halves are together they share one middle, and their pictures lie on top of each other.", "Pulled apart, each half has kept its own middle, and the two middles are now a few millimeters apart.", "So there are two whole pictures, a little beside each other."],
            sense: "Old instruments for measuring small angles between stars really used a lens that was cut in half like this.",
            because: "Cover one half with a card. One whole lamp disappears, and the other one stays as it was.",
          };
        },
        (r) => {
          const half = r.pick(["the upper half", "the lower half", "the left half"]), who = r.pick(PEOPLE);
          return {
            question: `${who} has a small lamp in focus on a screen, then moves the screen back until the lamp is a large round blur. Now ${who} covers ${half} of the lens. What does the blur look like?`,
            right: ["Like half a disk", "Out of focus each place of the blur gets its light through one place of the lens. So here the cover does cut something out."],
            wrong: [["Still a full disk, only darker, as with every covered lens", "That is right for a sharp picture, where all the ways meet again. Out of focus they do not meet at the screen.", "rule-out-of-place"], ["Like half of the lamp, cut through the middle", "The blur is no picture of the lamp. It is much larger, and it has the shape of the opening of the lens.", "cover-cuts-image"]],
            solution: ["In focus all the rays of the lamp meet in one point, wherever they came through the lens. Covering half of them changes only the brightness.", "Behind the focus the rays spread again. The ones from the upper part of the lens are now below, the ones from the lower part above.", "So on the screen the blur is a picture of the opening of the lens.", "Half an opening makes half a disk."],
            sense: "Look at photos taken at night. The lamps in the background are small disks or six-sided spots, just like the opening of the camera.",
            because: "Put a card with a star-shaped hole in front of the lens. The blurred lamps turn into stars, while the sharp ones stay points.",
          };
        },
        (r) => {
          const [lens1, thing] = r.pick([["The front lens of a telescope", "the Moon"], ["The front lens of a spyglass", "a distant ship"], ["The first lens of a microscope", "a flea"]] as const);
          return {
            question: `${lens1} makes a real image of ${thing} inside the tube. There is no screen in there, only air. Yet you look at this image through the eyepiece as at a real thing. How can that be?`,
            right: ["The rays cross at the place of the image and spread out again behind it, just as from a real thing", "For the eyepiece it makes no difference whether light starts at a point or only crosses there."],
            wrong: [["It cannot be. Without a screen there is nothing to look at", "A screen would only scatter the light to all sides. The light itself is there without it.", "seen-means-there"], ["The eyepiece is the screen, and the image lies on it", "The image lies in front of the eyepiece, a little closer than its focal length. On the eyepiece you would see only a blur.", "wrong-zero"]],
            solution: ["At a real image light truly comes together, point for point.", "It does not stop there. The rays cross and go on, spreading again.", "A real thing at that place would send out light in just this way.", "So the eyepiece works as a magnifying glass for the image, as it would for a stamp."],
            sense: "Open the tube and hold a piece of thin paper at this place, and you see the image on it, upside down.",
            because: "Put a hair or a fine glass scale at the place of the image. You see both sharp at once, so they are at the same distance from the eyepiece. Measuring microscopes work this way.",
          };
        },
      ],
    }),
  },
  {
    id: "limit-of-sharpness", name: "The limit set by the waves",
    spot: "How fine a detail can be seen: two lamps far away, a double star, the smallest thing under a microscope, or how wide a telescope must be.",
    teach: [
      "Paint with a thick brush, and no patience will give you a fine line. Every opening that lets light in paints with such a brush. Each star comes out as a small blur, and two stars that are closer than one blur flow together. The brush has the angle λ/D: the wavelength divided by the width of the opening. So a wide opening has a fine brush.",
      "Why this ratio? At the middle of a star's image all the light of the opening arrives in step. Go a little to the side, and the light from one edge gets later than that from the other. When the edges are a whole wave apart, everything cancels. For a wide opening a tiny angle is enough for that.",
      "An angle this small is best told as a triangle: the width of a thing divided by its distance. λ/D = 0.0002 means 0.2 mm at 1 m, 20 cm at 1 km, 200 m at 1,000 km. So multiply the angle by the distance, and you know the smallest thing that can be told apart there.",
      "Enlarging does not help. It makes the picture larger, and the brush strokes along with it.",
    ],
    see: {
      demo: { plot: "twostars" },
      guess: "Set the telescope to 20 cm. The two stars are 1.5 seconds of arc apart, and you see both. Bring them closer together. At which angle do they flow into one? Then take 40 cm and find it again.",
      saw: "With 20 cm the dip between them fades at about 0.6 seconds of arc, and at 0.5 it is gone. With 40 cm it lasts until about 0.3. Twice as wide, half the angle. The rule λ/D says 0.57 and 0.28.",
    },
    plan: [
      "Write the wavelength and the width in the same unit, and divide: λ/D. That is the smallest angle, in radians.",
      "From an angle to a thing: width of the thing = angle × distance.",
      "From a thing to a distance: distance = width of the thing divided by the angle.",
      "Check: wider opening, finer detail. Longer waves, coarser detail.",
    ],
    say: {
      ask: "A shop sells a small telescope that enlarges 600 times. Why will you not see more with it than with a good one that enlarges 100 times?",
      points: ["Enlarging makes the picture bigger, not finer", "How fine it is depends on the width of the opening, by λ/D", "Beyond a certain enlargement you only see larger blurs", "A wider opening would help, and it also gathers more light"],
      model: "How much detail there is in the picture is decided at the front, by the width of the opening. Every star becomes a blur of about λ/D. The eyepiece can only enlarge what is there, and it enlarges the blurs just as well. At 600 times I see a large, dim and blurred picture. To see more, the telescope has to be wider, not stronger. Then it also gathers more light.",
    },
    step: "Two stars through one opening",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      /** Adds up the waves from all over an opening, and finds the angle to the side at which they cancel for the first time. */
      const cancels = (wave: number, width: number) => solve((q) => { let sum = 0; for (let i = 0; i < 200; i++) sum += Math.cos((2 * Math.PI * ((i + 0.5) / 200 - 0.5) * width * (q * wave) / width) / wave); return -sum; }, 0.4, 1.6) * (wave / width);
      if (level === 1) {
        if (r.chance(0.3)) {
          const [thing, D1] = r.pick([["two stars", r.pick([5, 6, 8, 10, 15, 20])], ["two craters on the Moon", r.pick([5, 6, 8, 10])], ["the two headlights of a distant car", r.pick([2, 3, 4])], ["two moons of Saturn", r.pick([10, 15, 20, 25])]] as const), k = r.pick([2, 3]);
          // Each choice with its wavelength in mm and the width of its opening in mm. Only these two decide the blur.
          const wider = r.chance(0.6), right = wider ? `An opening ${k} times as wide` : "A filter for blue light in place of the red one", seen = wider ? [0.00055, 10 * D1 * k] : [0.00045, 10 * D1], was = wider ? 0.00055 : 0.00065;
          const stay: [string, string, string][] = [
            [`An eyepiece that enlarges ${k} times as much`, "It makes the picture larger, and the blurs along with it. The two still flow into one.", "larger-is-sharper"],
            [`A photo that gathers light ${k} times as long`, "That makes the picture brighter. The size of each blur stays the same.", "one-part-only"],
          ];
          return {
            question: `In a telescope ${D1} cm wide, ${thing} look like one single spot${wider ? "" : ". A filter in front lets only red light through"}. ${who} may change one thing. The air is calm. What can make them show as two?`,
            right: { text: right, value: right, why: wider ? `Each blur has the angle λ/D. With ${k} times the width it is only one ${k === 2 ? "half" : "third"} as large.` : "Each blur has the angle λ/D. Blue light has shorter waves than red, so its blurs are smaller." },
            wrong: stay.map(([text, why, mistake]) => ({ text, value: text, why, mistake })),
            solution: ["Every point of light becomes a blur with the angle λ/D. Two points show as two only when their blurs are smaller than the gap between them.", "So only two things help: a larger D or a smaller λ.", wider ? "The eyepiece and a longer photo change neither of them. A wider opening does." : "The eyepiece and a longer photo change neither of them. Going from red to blue does."],
            sense: wider ? "Try it with your own eyes: through a pinhole in a card, a fine pattern far away melts into gray." : "For the same reason blue lasers can read finer marks on a disc than red ones.",
            proof: () => [[right, cancels(seen[0], seen[1])] as const, ...stay.map(([text]) => [text, cancels(was, 10 * D1)] as const)].toSorted((a, b) => a[1] - b[1])[0][0],
          };
        }
        if (r.chance(0.5)) {
          const [what, D1] = r.pick([["A small telescope", r.pick([50, 60, 80, 100, 125])], ["A telescope in a garden", r.pick([150, 200, 250, 300])], ["The lens of a pair of binoculars", r.pick([25, 30, 40, 42, 50])], ["The lens of a phone camera", r.pick([2, 2.5, 4, 5])], ["The pupil of a cat at night", r.pick([10, 12, 12.5])], ["A large telescope", r.pick([1000, 2000, 2400, 4000, 8000])]] as const), wave = r.pick([0.0005, 0.0005, 0.0004, 0.0006]), angle = (wave / D1) * 1e6;
          return {
            question: `${what} is ${num(D1)} mm wide. Light has a wavelength of ${small(wave)} mm. What is the smallest angle it can tell apart, by the rule λ/D, in millionths of a radian?`,
            right: { value: angle, why: `${small(wave)} / ${num(D1)} = ${small(wave / D1)}, which is ${small(angle)} millionths.` },
            wrong: [
              { value: D1 / wave, why: "The fraction is upside down. Then a wider opening would see less.", mistake: "upside-down", work: [`${num(D1)} / ${small(wave)} = ${num(D1 / wave)}`] },
              { value: angle * 1000, why: "You put the width in meters and left the wavelength in millimeters.", mistake: "units-mixed", work: [`${small(wave)} / ${num(D1 / 1000)} = ${num((1000 * wave) / D1)}`, `That is ${num(angle * 1000)} millionths.`] },
              { value: wave * D1 * 1e6, why: "You multiplied. A wider opening must give a smaller angle, so the width belongs below.", mistake: "upside-down", work: [`${small(wave)} × ${num(D1)} = ${num(wave * D1)}`, `That is ${num(wave * D1 * 1e6)} millionths.`] },
            ],
            typed: { unit: "millionths of a radian", hint: "Divide the wavelength by the width, both in millimeters. Then move the point by six places." },
            solution: ["The smallest angle is λ/D, in radians, with both lengths in the same unit.", `${small(wave)} / ${num(D1)} = ${small(wave / D1)}.`, `That is ${small(angle)} millionths of a radian.`],
            sense: `At a distance of 1 km that is ${small(angle)} mm.`,
            proof: () => cancels(wave, D1) * 1e6,
          };
        }
        const k = r.pick([2, 3, 4, 5, 8, 10, 20]), D1 = r.pick([5, 6, 10, 12, 15, 20, 25]), detail = r.pick([["craters on the Moon", "km", 19.2], ["spots on Jupiter", "km", 31500], ["letters on a poster 1 km away", "cm", 5]] as const), was = round(detail[2] / D1, 2), now = was / k, more = r.chance(0.7);
        return {
          question: `A telescope ${D1} cm wide can just tell apart ${detail[0]} that are ${num(was)} ${detail[1]} from each other. How close may they be for a telescope ${more ? `that is ${D1 * k} cm wide` : `${k} times as wide`}, if only the waves of light set the limit? Give it in ${detail[1]}.`,
          right: { value: now, why: `The smallest angle is λ/D. With ${k} times the width it is ${k} times smaller: ${num(was)} / ${k} = ${num(now)} ${detail[1]}.` },
          wrong: [
            { value: was * k, why: "You turned it around. A wider opening makes the blur smaller, so it sees finer detail.", mistake: "upside-down", work: [`${num(was)} × ${k} = ${num(was * k)} ${detail[1]}`] },
            { value: was, why: "A wider telescope is not only brighter. Its blur is smaller as well.", mistake: "one-part-only", work: [`Still ${num(was)} ${detail[1]}`] },
            { value: now / k, why: `You divided by ${k} twice. The light it gathers grows with the square of the width, but the angle goes only with the width itself.`, mistake: "even-growth", work: [`${num(was)} / ${k * k} = ${num(now / k)} ${detail[1]}`] },
          ],
          typed: { unit: detail[1], hint: "The smallest angle is λ/D. The waves are the same. What does the larger D do?" },
          solution: ["The smallest angle is λ/D, with the same waves in both cases.", `The width is ${k} times as large, so the angle is ${k} times smaller.`, `${num(was)} / ${k} = ${num(now)} ${detail[1]}.`],
          sense: "Down here the moving air blurs stars too. That is why the widest telescopes correct for it, or stand in space.",
          proof: () => (was * cancels(0.0005, 10 * D1 * k)) / cancels(0.0005, 10 * D1),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [eye, width] = r.pick([["The pupil of an eye by day", 2.5], ["The pupil of an eye in the evening", 5], ["The lens of a small camera", 2], ["An eagle's pupil", 6], ["The lens of a pair of binoculars", 40], ["A small telescope", 100]] as const), [pair, gap] = r.pick([["the two headlights of a car", 1.5], ["the two lamps of a truck", 2], ["two candles in a window", 0.5], ["the lamps on both ends of a bridge railing", 4], ["the two eyes of a mouse in the grass", 0.01], ["two birds on a wire", 0.2], ["two buttons on a coat", 0.1]] as const), wave = 0.0005, angle = wave / width, far = gap / angle, km = far >= 1000, value = km ? far / 1000 : far;
          // Small things for the eagle and for the wide lenses, and nothing that the round Earth would hide anyway.
          if ((gap < 0.1) !== (eye === "An eagle's pupil") || (gap < 0.3 && width < 6) || far > 45_000) return null;
          return {
            question: `${eye} is ${num(width)} mm wide, and light has waves of ${small(wave)} mm. From how many ${km ? "km" : "m"} away could one just tell ${pair} apart, ${gap < 0.1 ? "1 cm" : `${gap} m`} from each other, if only λ/D set the limit?`,
            right: { value, why: `λ/D = ${small(wave)} / ${num(width)} = ${small(angle)}. The angle is the gap divided by the distance, so the distance is ${gap} / ${below(angle)} = ${num(far)} m${km ? ` = ${num(value)} km` : ""}.` },
            wrong: [
              { value: (gap * angle) / (km ? 1000 : 1), why: "You multiplied the gap by the angle. A finer eye must see it from farther away, so the angle belongs below.", mistake: "upside-down", work: [`${gap} × ${small(angle)} = ${num(gap * angle)} m${km ? ` = ${num((gap * angle) / 1000)} km` : ""}`] },
              { value: gap / (wave / (width / 1000)) / (km ? 1000 : 1), why: "The width was put in meters and the wavelength in millimeters. For λ/D both must be in the same unit.", mistake: "units-mixed", work: [`${small(wave)} / ${num(width / 1000)} = ${num(wave / (width / 1000))}`, `${gap} / ${num(wave / (width / 1000))} = ${num(gap / (wave / (width / 1000)))} m${km ? ` = ${num(gap / (wave / (width / 1000)) / 1000)} km` : ""}`] },
              { value: angle, why: "That is the smallest angle, in radians. Now turn it into a distance.", mistake: "stopped-early", work: [`${small(wave)} / ${num(width)} = ${small(angle)}`] },
            ],
            typed: { unit: km ? "km" : "m", hint: "First the smallest angle, λ/D. A small angle is the width of a thing divided by its distance." },
            solution: [`The smallest angle is λ/D = ${small(wave)} mm / ${num(width)} mm = ${small(angle)} radians.`, `Seen from the distance L, the two are at an angle of ${gap} m / L.`, `Set the two equal: L = ${gap} / ${below(angle)} = ${num(far)} m${km ? `, which is ${num(value)} km` : ""}.`],
            sense: eye.startsWith("The pupil") ? "Real eyes stay a little below this limit. In the evening the wider pupil lets in more light, but its edge does not focus well." : "Trembling air makes it worse on most days.",
            proof: () => gap / cancels(wave, width) / (km ? 1000 : 1),
          };
        }
        const [place, km] = r.pick([["on the ground, from 500 km up", 500], ["on the ground, from 250 km up", 250], ["on the ground, from 700 km up", 700], ["on the Moon, 384,000 km away", 384000]] as const), width = r.pick(km > 1000 ? [100, 200, 250, 500, 1000, 2400, 8000] : [200, 300, 500, 1000, 1500, 2400]), wave = r.pick([0.0005, 0.0005, 0.0006]), angle = round(wave / width), size = angle * km * 1000;
        return {
          question: `A telescope is ${num(width)} mm wide and uses light with waves of ${small(wave)} mm. How large is the smallest detail it can show ${place}, in m, if only λ/D sets the limit?`,
          right: { value: size, why: `λ/D = ${small(wave)} / ${num(width)} = ${small(angle)}. Over ${num(km * 1000)} m that is ${num(size)} m.` },
          wrong: [
            { value: angle * km, why: `You multiplied by ${num(km)}, the distance in kilometers. For an answer in meters the distance has to be in meters.`, mistake: "units-mixed", work: [`${small(angle)} × ${num(km)} = ${num(angle * km)}`] },
            { value: width / 1000, why: "That is the width of the telescope. The smallest detail depends on the waves and the distance as well.", mistake: "one-part-only", work: [`${num(width)} mm = ${num(width / 1000)} m`] },
            { value: (width / wave) * km * 1000, why: "The fraction λ/D is upside down. By that the smallest detail would be larger than the whole Earth.", mistake: "upside-down", work: [`${num(width)} / ${small(wave)} = ${num(width / wave)}`, `${num(width / wave)} × ${num(km * 1000)} m = ${num((width / wave) * km * 1000)} m`] },
          ],
          typed: { unit: "m", hint: "First the smallest angle, λ/D, with both in millimeters. Then angle times distance, in meters." },
          solution: [`The smallest angle: ${small(wave)} / ${num(width)} = ${small(angle)} radians.`, `A small angle is the width of a thing divided by its distance. So the width is angle × distance.`, `${small(angle)} × ${num(km * 1000)} m = ${num(size)} m.`],
          sense: km > 1000 ? "No telescope on the Earth can show the flags or the footprints that people have left on the Moon." : size > 0.3 ? "Cars can be told apart, and people hardly. Reading a newspaper from space is out of the question." : "People can be told apart from bushes. Reading a newspaper from space is out of the question.",
          proof: () => cancels(wave, width) * km * 1000,
        };
      }
      if (r.chance(0.55)) {
        const [kind, wave, waveText] = r.pick([["a radio telescope", 0.21, "21 cm"], ["a radio telescope", 0.06, "6 cm"], ["a radio telescope", 0.03, "3 cm"], ["a telescope for heat rays", 0.00001, "0.01 mm"], ["a telescope for heat rays", 0.000005, "0.005 mm"]] as const), [like, w0, d0] = r.pick([["the naked eye, with a pupil of 2.5 mm,", 0.0005, 2.5], ["a small telescope 50 mm wide", 0.0005, 50], ["a garden telescope 200 mm wide", 0.0005, 200], ["a telescope 1,000 mm wide", 0.0005, 1000]] as const), angle = w0 / d0, need = wave / angle, sum = wave < 0.001 ? `${waveText} / ${below(angle)} = ${num(need * 1000)} mm = ${num(need)} m` : `${num(wave)} m / ${below(angle)} = ${num(need)} m`;
        if (need > 2e6 || need < 0.02) return null;
        return {
          question: `How wide must ${kind} be, using waves of ${waveText}, to see detail as fine as ${like} sees with light waves of 0.0005 mm? Give it in m.`,
          right: { value: need, why: `The smallest angle must be the same: 0.0005 / ${num(d0)} = ${small(angle)}. So D = ${sum}.` },
          wrong: [
            { value: d0 / 1000, why: "The same width gives the same angle only with the same waves. These waves are far longer, and their blur grows with them.", mistake: "one-part-only", work: [`${num(d0)} mm = ${num(d0 / 1000)} m`] },
            { value: wave * angle, why: "You multiplied by the angle. A finer angle needs a wider opening, so the angle belongs below.", mistake: "upside-down", work: [`${small(wave)} × ${small(angle)} = ${num(wave * angle)} m`] },
            { value: angle, why: "That is the smallest angle. Now find the width that gives the same one with the longer waves.", mistake: "stopped-early", work: [`0.0005 / ${num(d0)} = ${small(angle)}`] },
          ],
          typed: { unit: "m", hint: "Both must have the same λ/D. First work it out for the light, then solve for the other D." },
          solution: [`For the light: λ/D = 0.0005 mm / ${num(d0)} mm = ${small(angle)} radians.`, "The other telescope needs the same λ/D to see the same detail.", `So D = λ divided by the angle = ${sum}.`],
          sense: need > 300 ? "No single dish that can be turned is that wide. So radio astronomers join many dishes that stand kilometers apart. The distance between them counts as D." : wave > 0.01 ? "The longer the waves, the larger the dish. That is why radio dishes are so much wider than the mirrors for light." : "The width must grow just as the waves do. This is why telescopes for heat rays are built as large as possible.",
          proof: () => solve((q) => cancels(wave, q) / cancels(w0, d0) - 1, need / 9, need * 9),
        };
      }
      const wave = r.pick([400, 450, 500, 550, 600, 650]), oil = r.chance(0.5), n = oil ? 1.5 : 1, a = r.pick([20, 30, 40, 45, 50, 60, 65, 70]), sin = round(Math.sin(a * D)), detail = wave / (2 * n * sin);
      return {
        question: `A microscope uses light with waves of ${wave} nm. ${oil ? "A drop of oil with n = 1.5 fills the gap" : "There is air in the gap"} between the thing and the lens, and the light enters in a cone whose half angle is ${a}°. What is the smallest detail it can show, in nm? (sin ${a}° = ${sin})`,
        right: { value: detail, why: `λ/(2 n sin a) = ${wave} / (2 × ${n} × ${sin}) = ${num(detail)} nm.` },
        wrong: [
          { value: wave / (n * sin), why: "The 2 below is missing. The cone opens to both sides, so both edges count.", mistake: "one-part-only", work: [`${wave} / (${n} × ${sin}) = ${num(wave / (n * sin))} nm`] },
          oil
            ? { value: wave / (2 * sin), why: "You left out the oil. In oil the waves are 1.5 times shorter, and that is why it is used.", mistake: "one-part-only", work: [`${wave} / (2 × ${sin}) = ${num(wave / (2 * sin))} nm`] }
            : { value: (wave * sin) / 2, why: "The sine belongs below. A wider cone must show finer detail.", mistake: "upside-down", work: [`${wave} × ${sin} / 2 = ${num((wave * sin) / 2)} nm`] },
          { value: wave, why: `One whole wavelength is a common guess. The cone decides too. ${detail < wave ? "With this wide cone the limit is finer than one wave." : "With this narrow cone the limit is even coarser than one wave."}`, mistake: "one-part-only", work: [`One wave: ${wave} nm`] },
        ],
        typed: { unit: "nm", hint: "The rule from the lesson: λ/(2 n sin a)." },
        solution: ["The smallest detail is about λ/(2 n sin a). Here a is half the angle of the cone, and n is the index of what fills the gap.", `Below: 2 × ${n} × ${sin} = ${num(2 * n * sin, 4)}.`, `${wave} / ${num(2 * n * sin, 4)} = ${num(detail)} nm.`],
        sense: `A bacterium is about 1,000 nm long, a virus about 100 nm. ${detail < 190 ? "This is close to the very best that visible light can do." : detail < 260 ? "Even the best microscopes for light end near 200 nm." : oil ? "A wider cone would bring it down to about 200 nm." : "A wider cone and a drop of oil would bring it down to about 200 nm."}`,
        // Two points this far apart: the light from the second one reaches the two edges of the cone one whole wave apart.
        proof: () => { const L = 1e7, edge = (side: number, at: number) => Math.hypot(L * Math.sin(a * D) * side - at, L * Math.cos(a * D)); return solve((q) => n * (edge(-1, q) - edge(1, q)) - wave, 1, 5000); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "lenses", mistakes, ideas,
  questions: {
    // Light goes 1 m to a lens. It could go straight to the middle, or slant to a point 20 mm above the middle.
    "1ejj2r": {
      idea: "extra-way", level: 1,
      typed: [
        { value: 0.4, why: "The 2 is missing below. s² − d² is (s − d) × (s + d), and s + d is about 2 d.", mistake: "one-part-only", work: ["20² / 1,000 = 0.4 mm"] },
        { value: 0.01, why: "You left out the square. It is 20 × 20 on top.", mistake: "even-growth", work: ["20 / (2 × 1,000) = 0.01"] },
        { value: 200, why: "You put in 1 m next to 20 mm. 1 m is 1,000 mm.", mistake: "units-mixed", work: ["20² / (2 × 1) = 200"] },
        { value: 20, why: "20 mm is the step to the side. The light goes at a slant, so its way grows by far less than that.", mistake: "even-growth", work: ["20 mm to the side, 20 mm more"] },
      ],
      solution: ["The straight way, the 20 mm and the slanted way make a long thin triangle.", "In such a triangle the slanted side is longer by h² / (2 d). Both lengths must be in one unit: h = 20 mm, d = 1,000 mm.", "20² / (2 × 1,000) = 400 / 2,000 = 0.2 mm."],
      sense: "Test it with Pythagoras: √(1,000² + 20²) = √1,000,400 = 1,000.2.",
    },
    // A pool is 2 m deep, and n for water is 4/3.
    apqiyk: {
      idea: "one-surface", level: 1,
      typed: [
        { value: 8 / 3, why: "You multiplied. Then the pool would look deeper than it is, and no pool does.", mistake: "upside-down", work: ["2 × 4/3 = 2.67 m"] },
        { value: 2, why: "That is the true depth. The light bends at the surface, and your eye goes straight back along the last stretch.", mistake: "one-part-only", work: ["2 m, as it is"] },
        { value: 0.5, why: "That is how much the bottom seems lifted. The question asks how deep it still looks.", mistake: "stopped-early", work: ["2 − 1.5 = 0.5 m"] },
      ],
      solution: ["The surface is flat, so the right side of the rule is zero: n/s + 1/s′ = 0.", "That gives s′ = −s/n. The minus says that the light only seems to come from there.", "2 / (4/3) = 2 × 3/4 = 1.5 m."],
      sense: "A quarter less than in truth. When you step in, the bottom comes later than you expect.",
    },
    // A lens has n = 1.5 and two bulging faces with radii 20 cm and 30 cm.
    "180347d": {
      idea: "lens-strength", level: 2,
      typed: [
        { value: 1 / 24, why: "That is 1/f. Turn it over to get the focal length.", mistake: "stopped-early", work: ["0.5 × 5/60 = 0.0417"] },
        { value: 40, why: "That is the 20 cm face alone. The other one bends the light too.", mistake: "one-part-only", work: ["20 / 0.5 = 40 cm"] },
        { value: 8, why: "You put in the whole n. What counts is how much slower the glass is than the air around it, 1.5 − 1 = 0.5.", mistake: "difference-counts", work: ["1/f = 1.5 × 5/60", "f = 8 cm"] },
        { value: 100, why: "You added the radii themselves. It is their inverses that count: a small radius is a strong curve.", mistake: "added-wrong", work: ["20 + 30 = 50", "50 / 0.5 = 100 cm"] },
        { value: 12, why: "You added the two fractions and left out the n − 1 of the glass.", mistake: "one-part-only", work: ["1/20 + 1/30 = 1/12", "f = 12 cm"] },
      ],
      solution: ["The strength is 1/f = (n − 1)(1/R₁ + 1/R₂). Both faces bulge, so both count as positive.", "1/20 + 1/30 = 3/60 + 2/60 = 5/60.", "n − 1 = 0.5, so 1/f = 0.5 × 5/60 = 2.5/60 = 1/24.", "Turn it over: f = 24 cm."],
      sense: "With two faces of 25 cm it would be 25 cm, so 24 cm fits in well between the two.",
    },
    // An object is 20 cm from a lens with a 10 cm focal length.
    "1mrfy3u": {
      idea: "where-is-the-image", level: 1,
      typed: [
        { value: 10, why: "Only light from very far away meets at the focal point. Light from 20 cm is still spreading and meets farther back.", mistake: "image-at-focus", work: ["At the focal point: 10 cm"] },
        { value: 20 / 3, why: "You added 1/20. The lens has to undo the spreading of the light first, so 1/20 is taken away from 1/10.", mistake: "lost-sign", work: ["1/10 + 1/20 = 3/20", "s′ = 6.67 cm"] },
        { value: 0.05, why: "That is 1/s′. Turn it over to get the distance.", mistake: "stopped-early", work: ["1/10 − 1/20 = 0.05"] },
        { value: 30, why: "You added the two lengths. The rule adds one divided by each length.", mistake: "added-wrong", work: ["10 + 20 = 30 cm"] },
      ],
      solution: ["1/f = 1/s + 1/s′. The lens has the strength 1/10. It spends 1/20 of it on the light that arrives.", "What is left: 1/s′ = 1/10 − 1/20 = 2/20 − 1/20 = 1/20.", "Turn it over: s′ = 20 cm."],
      sense: "Object and image are equally far away, so by symmetry they are equally large. That happens just at twice the focal length.",
    },
    // You put a glass lens under water.
    "16vygnx": {
      idea: "lens-strength", level: 2, options: [null, { mistake: "glass-alone" }, { mistake: "difference-counts" }],
      solution: ["A lens bends light because light is slower in it than around it. In air glass is 1.5 times slower, so its lead is 0.5.", "Under water the light is slower outside as well. Glass is only 1.5 / 1.33 = 1.13 times slower than water, so the lead is 0.13.", "The curves are the same, so the strength goes with the lead. It falls to about a quarter.", "A weaker lens has a longer focal length: about four times as long."],
      sense: "In the extreme case of a liquid with n = 1.5 the lens would do nothing at all, and you could not even see it.",
    },
    // A slide is 12 cm from a projector lens with f = 10 cm.
    "1655sxr": {
      idea: "where-is-the-image", level: 2,
      typed: [
        { value: 1.2, why: "You compared the distance with the focal length. In f/x the x is counted from the focal point, and that is only 2 cm away.", mistake: "wrong-zero", work: ["12 / 10 = 1.2"] },
        { value: 10 / 12, why: "You divided by the distance from the lens. In f/x the x is counted from the focal point: 12 − 10 = 2 cm.", mistake: "wrong-zero", work: ["10 / 12 = 0.833"] },
        { value: 0.2, why: "The fraction is upside down. So close to the focal point the picture must be larger than the slide.", mistake: "upside-down", work: ["2 / 10 = 0.2"] },
        { value: 60, why: "60 cm is where the screen has to stand. Compare it with the 12 cm of the slide.", mistake: "stopped-early", work: ["1/10 − 1/12 = 1/60"] },
      ],
      solution: ["The slide is 12 − 10 = 2 cm beyond the focal point. That is x.", "The picture is f/x times as large: 10 / 2 = 5 times.", "Check it the other way: 1/s′ = 1/10 − 1/12 = 1/60, so the screen is at 60 cm, and s′/s = 60 / 12 = 5."],
      sense: "The closer the slide is to the focal point, the larger the picture, and the farther away the screen has to be.",
    },
    // You look at a stamp through a magnifying glass.
    pswck3: {
      idea: "what-an-image-is", level: 1, options: [{ mistake: "seen-means-there" }, null, { mistake: "rule-out-of-place" }],
      solution: ["A magnifying glass is held closer to the stamp than its focal length. So the light is still spreading when it leaves the glass.", "Rays that spread never cross. There is no place where they come together.", "Your eye traces them straight back and sees the stamp where they seem to come from, beyond the glass.", "Paper shows only light that really arrives there. It stays white."],
      sense: "Your eye can use this light, because it has a lens of its own that brings the rays together on the back of the eye.",
    },
    // You cover the top half of a camera lens with tape.
    avxcwf: {
      idea: "what-an-image-is", level: 1, options: [{ mistake: "cover-cuts-image" }, { mistake: "cover-cuts-image" }, null],
      solution: ["Follow one point of the scene, such as the top of a tree. Its light spreads and falls on the whole lens.", "All parts of the lens send it to the same point of the picture. The tape blocks half of these ways. The other half still leads there.", "The same holds for every point of the scene. So nothing is missing, and every point has half of its light."],
      sense: "When a camera closes its opening in bright light, it does the same, and nobody misses a part of the photo.",
    },
    // An object is 30 cm in front of a lens with f = 10 cm. A second lens stands 35 cm behind the first.
    "1kusor0": {
      idea: "one-after-another", level: 2,
      typed: [
        { value: 15, why: "That is the image of the first lens alone. Its light goes on through the second one.", mistake: "one-part-only", work: ["1/10 − 1/30 = 1/15"] },
        { value: 30, why: "You put 15 cm into the second lens. That is counted from the first lens. From the second one the image is 20 cm away.", mistake: "wrong-zero", work: ["1/10 − 1/15 = 1/30"] },
        { value: 14, why: "You put in the gap between the lenses. The object for the second lens is the first image, and that is 20 cm away.", mistake: "wrong-zero", work: ["1/10 − 1/35 = 1/14"] },
        { value: 10, why: "Only light from very far away meets at the focal point. The first image is just 20 cm from the second lens.", mistake: "image-at-focus", work: ["At its focal point: 10 cm"] },
      ],
      solution: ["First lens alone: 1/s′ = 1/10 − 1/30 = 2/30 = 1/15. Its image is 15 cm behind it.", "The second lens stands 35 cm behind the first. So this image is 35 − 15 = 20 cm in front of it.", "For the second lens the image is just like a thing that stands there: 1/s′ = 1/10 − 1/20 = 1/20.", "The last image is 20 cm behind the second lens."],
      sense: "The first image is half as large as the object, and the second lens keeps that size. Turned over twice, it is upright.",
    },
    // Two thin lenses with focal lengths 15 cm and 30 cm are put together, touching.
    "1vhd6ra": {
      idea: "lens-strength", level: 2,
      typed: [
        { value: 45, why: "You added the focal lengths. Then two lenses would be weaker than one. The strengths, 1/f, add.", mistake: "added-wrong", work: ["15 + 30 = 45 cm"] },
        { value: 22.5, why: "You took the average. But both bend the light the same way, so the pair must be stronger than either one.", mistake: "added-wrong", work: ["(15 + 30) / 2 = 22.5 cm"] },
        { value: 0.1, why: "That is 1/f. Turn it over.", mistake: "stopped-early", work: ["1/15 + 1/30 = 3/30 = 0.1"] },
      ],
      solution: ["For thin lenses that touch, the strengths add: 1/f = 1/15 + 1/30.", "1/15 is 2/30, so together 3/30 = 1/10.", "Turn it over: f = 10 cm."],
      sense: "Shorter than 15 cm and shorter than 30 cm, for two lenses bend the light more than one.",
    },
    // A round flask full of water stands in the sun.
    "17jvc5": {
      idea: "one-surface", level: 3,
      typed: [
        { value: 10, why: "That is where the front alone would bring the light. The back bends it once more.", mistake: "one-part-only", work: ["4 × 5 = 20 cm behind the front", "20 − 10 = 10 cm behind the back"] },
        { value: 20, why: "That is counted from the front, and the back has not yet done its part.", mistake: "wrong-zero", work: ["s′ = (4/3) × 5 / (1/3) = 20 cm"] },
        { value: 7.5, why: "The formula for thin lenses does not hold here. There are 10 cm of water between the two faces.", mistake: "rule-out-of-place", work: ["1/f = 1/3 × (1/5 + 1/5) = 2/15", "f = 7.5 cm"] },
        { value: 15, why: "You used −1/15 in place of +1/15 for the back. It bulges away from the light, so R is negative, and 1 − n is negative too. Together that is plus.", mistake: "lost-sign", work: ["1/s′ = 2/15 − 1/15 = 1/15"] },
      ],
      solution: ["Front, light from far away: n/s′ = (n − 1)/R, so s′ = n R/(n − 1) = (4/3) × 5 / (1/3) = 20 cm behind the front.", "The back is 10 cm farther on. From there the point is 10 cm away, and the light is still on its way to it. So s = −10.", "Back, from water into air. It bulges away from the light, so R = −5: −(4/3)/10 + 1/s′ = (1 − 4/3)/(−5) = 1/15.", "(4/3)/10 = 2/15, so 1/s′ = 1/15 + 2/15 = 3/15 = 1/5.", "The light meets 5 cm behind the back of the flask."],
      sense: "Closer than the 10 cm that the front alone would give, because both faces pull the light together.",
    },
    // Your eye is a small telescope. A car has two lamps 1.5 m apart.
    "13m8l9h": {
      idea: "limit-of-sharpness", level: 2,
      typed: [
        { value: 7500, why: "That is the distance in meters. The question asks for kilometers.", mistake: "units-mixed", work: ["1.5 / 0.0002 = 7,500 m"] },
        { value: 0.0002, why: "That is the smallest angle, in radians. Now turn it into a distance.", mistake: "stopped-early", work: ["0.0005 / 2.5 = 0.0002"] },
        { value: 0.0003, why: "You multiplied the 1.5 m by the angle. A finer eye must see it from farther away, so the angle belongs below.", mistake: "upside-down", work: ["1.5 × 0.0002 = 0.0003"] },
        { value: 3, why: "You left out the width of the pupil. The angle is the wavelength divided by the width, 0.0005 / 2.5.", mistake: "one-part-only", work: ["1.5 / 0.0005 = 3,000 m"] },
      ],
      solution: ["The smallest angle is λ/D, with both lengths in millimeters: 0.0005 / 2.5 = 0.0002 radians.", "A small angle is the width of a thing divided by its distance. The two lamps are 1.5 m apart, so 1.5 / L = 0.0002.", "L = 1.5 / 0.0002 = 7,500 m, which is 7.5 km."],
      sense: "On a straight dark road you can test it. Far away a car looks like one light, and at about 5 km it splits into two.",
    },
    // Why do astronomers build wider telescopes?
    "16s6jn4": {
      idea: "limit-of-sharpness", level: 1, options: [{ mistake: "larger-is-sharper" }, null, { mistake: "larger-is-sharper" }],
      solution: ["A wider opening catches more light. Twice the width catches four times as much, so fainter things show.", "And the blur of every star has the angle λ/D. With a wider D it gets smaller, so finer detail can be told apart.", "Making things look larger is the work of the eyepiece. It cannot add any detail."],
      sense: "Nearly every star stays a point even in the largest telescope. It is so far away that its disk is much smaller than the blur.",
    },
  },
};
