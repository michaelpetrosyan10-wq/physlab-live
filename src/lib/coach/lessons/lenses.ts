import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "cover-cuts-image", habit: "picture", name: "Treated the lens like a window",
    thinking: "Pull a curtain halfway across a window and half the view is gone. A lens is a piece of glass you look through too, so it made sense that half a lens would give you half a picture.",
    why: [
      "Hold a magnifying glass between a bright window and a white wall, and move it until there's a small, sharp picture of the window on the wall. Now cover half the glass with your hand. The whole window is still there, only dimmer.",
      "Think about one point of the scene, like the top of a tree. Its light spreads out and lands on every part of the lens, and every part sends it to the same point of the picture. If you block half of those paths, the other half still gets there.",
    ],
    fix: "Pick one point and ask whether some path is still open from there, through the lens, to its image. If there is, that point is in the picture.",
    always: "Every part of a lens makes the whole picture.",
  },
  {
    id: "seen-means-there", habit: "viewpoint", name: "Thought light must be where you see it",
    thinking: "You see a picture in a certain place, as clearly as a cup on the table. So it's natural to think that wherever you see a picture there must be light, and wherever no screen shows one there's nothing.",
    why: [
      "Look at yourself in the bathroom mirror. Your face seems to be half a meter behind the glass. But if you went around to the other side of that wall, maybe into a dark closet, you wouldn't find your face shining in there.",
      "Your eye only knows which direction the light seems to come from. If the rays really do meet somewhere, the image is there, with or without paper. If they only look as if they came from there, the place is empty.",
    ],
    fix: "Follow the rays after the lens or mirror. Do they come together, or do they keep spreading?",
    always: "Paper only catches light where rays really meet.",
  },
  {
    id: "glass-alone", habit: "part", name: "Looked only at the glass",
    thinking: "The lens is the thing in your hand, and its glass and curves don't change when you put it somewhere else. So you'd expect it to be just as strong there.",
    why: [
      "Drop a glass marble into water and then into cooking oil. In the oil it almost disappears, even though it's the same marble. Oil slows light nearly as much as glass does, so there's hardly any bending left.",
      "Bending happens at a surface, and a surface has two sides. What counts is how much slower light is on one side than on the other.",
    ],
    fix: "Divide the index of the lens by the index of what's around it. Only the part above 1 bends the light.",
    always: "Ask what's around the glass, because only the difference bends light.",
  },
  {
    id: "difference-counts", habit: "adding", name: "Counted all of n, not the difference",
    thinking: "Water bends light, glass bends light, and n tells you how much. So it seems natural to put the whole n into the formula, or to expect two materials to help each other.",
    why: [
      "Imagine a material with n = 1.001, which is almost air. If the whole n counted, a lens made of it would be two thirds as strong as a glass one. But you couldn't even see it in the air, and it would do practically nothing.",
      "What makes a lens work is the extra time light needs to cross it, compared with crossing whatever is around it. For glass in air that's n − 1, and for glass in water it's much less.",
    ],
    fix: "Write n − 1 for glass in air, and n₂ − n₁ in general. To test it, make the two materials the same, and nothing should bend.",
    always: "Two equal materials bend nothing, so it's the difference that counts.",
  },
  {
    id: "added-wrong", habit: "adding", name: "Added things that don't add",
    thinking: "You had two lenses or two distances and needed one result, so adding or subtracting was the first thing that came to mind. It works for steps along a road and for prices, so it feels safe.",
    why: [
      "Put a second magnifying glass on top of the first, and the spot of sunlight moves closer to the glass, not farther away. If focal lengths added up, two strong lenses would make a weak one.",
      "What adds up is the bending, and that's one divided by f. Magnifications don't add either. If you make a picture 3 times larger and then make that 4 times larger, it ends up 12 times larger, not 7.",
    ],
    fix: "Add strengths, 1/f, never focal lengths. And multiply magnifications.",
    always: "Strengths add, magnifications multiply, and focal lengths do neither.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and it took some work. But it's a number from along the way, like 1/f instead of f, or the first image instead of the last one.",
    why: [
      "The size gives it away. A lens with a focal length of 0.04 cm would focus sunlight right at its own surface. That number is 1/f, and if you flip it over you get 25 cm.",
      "Say your number in a full sentence, like \"this is one over the distance\" or \"this is where the first lens would put it\". Then you can hear which step is missing.",
    ],
    fix: "Write down what each number means and what unit it's in. Then compare the last one with the question.",
    always: "Name your number. Does it need flipping, or one more step?",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right rule and the right numbers. But in this rule some things count as negative, like a hollow face, an image on the near side, or light that's already coming together. It's easy to write down just the size.",
    why: [
      "Take a pair of glasses for nearsighted eyes, which are thinner in the middle than at the edge, and hold them in the sun. You won't get a bright spot, only a shadow with a pale ring around it. If you count hollow faces as positive, the rule promises you a bright spot.",
      "So the minus isn't a detail. It tells you which side of the lens something is on, or whether the light gathers or spreads.",
    ],
    fix: "Before you put in a number, ask: does this face bulge outward, or is it hollow? Do the rays come from this point, or are they heading for it?",
    always: "Bulging or real is plus. Hollow or virtual is minus.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One part of the problem stands out, and that's the one you worked with. It's easy to miss a second face, a second stretch of the path or a second lens when the first one has already given you an answer.",
    why: [
      "Bend a small loop at the end of a thin wire, dip it in water, and look at some print through the drop. It bulges on both sides and magnifies the letters. A drop on a window pane has only one round side, and it's a weaker lens. Each face does its own share.",
      "The same goes for paths. Light goes to the lens and then away from it, and on both stretches the path through the edge is longer.",
    ],
    fix: "Follow the light and count every face, every stretch and every lens.",
    always: "Walk along with the light, and count every face and every stretch.",
  },
  {
    id: "wrong-zero", habit: "viewpoint", name: "Measured from the wrong place",
    thinking: "The number is right, but it's a distance from somewhere else: the first lens instead of the second, the lens instead of the focus, or the front instead of the back. In the text they're all just centimeters.",
    why: [
      "\"The bakery is 200 m away\" is true at your door and wrong at the next corner. Every distance starts somewhere, and formulas are strict about where.",
      "In 1/s + 1/s′ = 1/f both distances are measured from the lens. In x x′ = f² they're measured from the two focal points. And for a second lens, you start measuring again from the second lens.",
    ],
    fix: "Draw a line with the lens on it, mark every point, and write in the distances. Then read off the one the formula wants.",
    always: "For every distance, ask: measured from where?",
  },
  {
    id: "image-at-focus", habit: "names", name: "Put the image at the focus",
    thinking: "The focus is where a lens brings light together. So it seems that the image should be there, one focal length behind the lens, no matter what the object is.",
    why: [
      "That's true for light from very far away. Hold a magnifying glass so that a distant tree is sharp on a card. Now try it with a lamp on the table, and you'll have to move the card farther back.",
      "Light from a nearby point is spreading faster when it reaches the lens. The lens bends it just as much as before, so it takes a longer distance to come together.",
    ],
    fix: "Use f for the image only when the object is very far away, like the Sun. Otherwise get s′ from 1/s + 1/s′ = 1/f.",
    always: "Only light from far away meets at the focus.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number in the wrong place",
    thinking: "You had the right numbers and the right idea, but you multiplied instead of dividing, or turned a fraction upside down. In a rule full of fractions, that happens fast.",
    why: [
      "Make one number huge and see what should happen. With a huge index, a pool should look very shallow, so n belongs on the bottom. A very wide telescope should see very fine detail, so its width belongs on the bottom too.",
      "Everyday life helps as well. Every pool looks shallower than it is, and nobody has ever stepped into one that was less deep than it seemed.",
    ],
    fix: "Before you calculate, say it in words: more of this gives more, or less, of that. Then see if your number agrees.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "even-growth", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as high, so twice as much. Twice as far, so twice as large. That's right so often that it starts to feel like a rule for everything.",
    why: [
      "Lay a long ruler on a big ball. At 1 cm from where it touches, the gap under it is tiny. At 2 cm it's four times as wide, and at 10 cm a hundred times, because the gap goes as the square.",
      "Image distances don't change evenly either. Move the lamp from 20 to 40 cm in front of a lens with f = 10 cm, and the image only moves from 20 to 13 cm.",
    ],
    fix: "Look at the rule and see what's in it: h², or 1/s? Then work out both cases and compare the results.",
    always: "Look for a square or a fraction before you double anything.",
  },
  {
    id: "units-mixed", habit: "units", name: "Mixed two units",
    thinking: "The numbers were right there side by side, like 20 and 1, so you put them into the rule as they were. But one was in millimeters and the other in meters, or the answer was wanted in a different unit from yours.",
    why: [
      "The result can warn you. If a slanted path were 200 mm longer on a trip of 1 m, you'd see the detour from across the room. For a lens it's a fraction of a millimeter.",
      "The same length can be called 1, 100 or 1,000, and the rule has no way of knowing which one you meant.",
    ],
    fix: "Before you calculate, write all the lengths in one unit. Millimeters are handy for lenses.",
    always: "Put all the lengths in one unit before you calculate.",
  },
  {
    id: "larger-is-sharper", habit: "names", name: "Took larger for sharper",
    thinking: "A telescope makes things look bigger and closer. So it seems that a larger telescope just does more of that, and that with enough magnification you could see anything you like.",
    why: [
      "Take a photo with your phone and zoom in with two fingers, again and again. At first you see more. Then the little squares just get larger and nothing new shows up, because the detail was never in the picture.",
      "A telescope has the same kind of limit. Every star comes out as a small blur, and its size is set by the width of the opening. A stronger eyepiece makes the blur larger too.",
    ],
    fix: "Ask two separate questions. How large does it look? And how fine is the smallest detail the opening lets through, about λ/D?",
    always: "Magnifying shows you more only until you see the blur.",
  },
  {
    id: "rule-out-of-place", habit: "limits", name: "Used a true rule in the wrong place",
    thinking: "The rule has always worked, so you used it here too. But every rule was made for a certain case: s/n for a flat surface, the thin-lens formula for thin glass, a small upside-down image for things far away, and the whole picture from half a lens for a picture in focus.",
    why: [
      "Take a ball of glass. For n = 1.5 the thin-lens formula gives f = R, so the light should meet right at the back of the ball. It really meets half a radius behind it. The ray gets closer to the axis while it crosses all that glass, and the formula doesn't know about that.",
      "Or take a blurred lamp. In focus, the light from every part of the lens meets at one point. Out of focus it doesn't, and then each part of the lens does have its own place in the blur.",
    ],
    fix: "Say the condition along with the rule, like \"for thin lenses\", \"for rays near the axis\" or \"for a picture in focus\". Then check whether it holds here.",
    always: "When you use a rule, say what it's for.",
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
    id: "extra-way", name: "How much longer is the slanted path?",
    spot: "There's a long thin triangle in it: a slanted path next to a straight one, the bulge of a round surface, or the curve of the Earth.",
    teach: [
      "Tie a string tightly between two trees 20 m apart, and then pull the middle 10 cm to one side. How much longer does the string have to get? Take a guess before you read on. It's only one millimeter, for both halves together. A small step to the side costs almost nothing.",
      "That's because a slanted path and a straight one are almost the same length. If you go 10 m and end up 0.1 m to the side, you've gone √(100.01) = 10.0005 m. The extra is 0.1² / (2 × 10) = 0.0005 m, the square of the step divided by twice the distance.",
      "The square is what matters most. A step twice as far to the side costs four times as much, and three times as far costs nine times as much.",
      "A ball follows the same rule. Lay a ruler on it, and at a distance h from the point where it touches, the ball has curved away by h² / (2 R). For the Earth that's 8 cm at 1 km, and 2 m at 5 km.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "The first curve shows how late light arrives when it takes the longer path through the edge of the lens. Leave the screen at 30 cm. At 1 cm from the middle, the light is 1.1 trillionths of a second late. What will it be at 2 cm? Twice as much?",
      saw: "It's 4.4, which is four times as much, not 2.2. The extra path goes as the square of the height. The curve of the glass, which has to make up for it, goes as the square too, and that's why one lens can work for all the rays at once.",
    },
    plan: [
      "Find the long side d and the short side h of the thin triangle.",
      "Write both in the same unit.",
      "The extra length is h² / (2 d). For the bulge of a ball, use the radius R instead of d.",
      "Count how many of these triangles there are along the path, and add them up.",
      "Check: the extra has to be much smaller than h itself.",
    ],
    say: {
      ask: "A tent rope 5 m long needs to end 10 cm farther to one side. Your friend wants to buy 10 cm more rope. What do you say?",
      points: ["The rope runs at a slant, not first along and then across", "The extra length is the square of the step divided by twice the distance", "0.1² / 10 is 0.001 m, one millimeter", "The detour only matters for large steps"],
      model: "You don't need 10 cm more, only about a millimeter. The rope doesn't go 5 m along and then 10 cm across. It goes straight there, at a tiny slant. The extra length is the square of the step divided by twice the distance, so that's 0.1 times 0.1, or 0.01, divided by 10, which gives 0.001 m. A small step to the side costs next to nothing, and only a large one would matter.",
    },
    step: "One fact about thin triangles",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const ball = r.chance(0.45);
        const [what, big, h, bigName] = ball
          ? r.pick([["A glass lens has a round face", r.pick([50, 80, 100, 125, 200, 250]), r.pick([5, 6, 8, 10, 12, 15, 20]), "radius"], ["A telescope mirror is hollowed out like part of a sphere", r.pick([1000, 2000, 2500, 4000]), r.pick([50, 60, 80, 100, 150]), "radius"], ["A watch glass bulges like part of a sphere", r.pick([60, 80, 100]), r.pick([8, 10, 12, 15]), "radius"]] as const)
          : r.pick([["Light goes from a lamp to a lens", r.pick([300, 400, 500, 800, 1000, 2000]), r.pick([10, 15, 20, 25, 30, 40]), "distance"], ["Light goes from a slide to the lens of a projector", r.pick([120, 150, 200, 250]), r.pick([10, 12, 15, 20]), "distance"], ["Sound goes from a loudspeaker to a wall", r.pick([4000, 5000, 8000, 10000]), r.pick([200, 300, 400, 500]), "distance"]] as const);
        if (h > 0.17 * big) return null;
        const extra = (h * h) / (2 * big), meters = big >= 1000, told = meters ? `${num(big / 1000)} m` : r.chance(0.5) ? `${num(big / 10)} cm` : `${big} mm`, unitless = meters ? big / 1000 : told.endsWith("cm") ? big / 10 : big;
        const made = {
          question: ball
            ? `${what} with a radius of ${told}. How far has the surface curved back at ${h} mm from its middle, in mm?`
            : `${what} ${told} away. It could go straight to the middle, or slant to a point ${h} mm to the side. How many mm longer is the slanted path?`,
          right: { value: extra, why: `h² / (2 ${ball ? "R" : "d"}) = ${h}² / (2 × ${num(big)}) = ${num(h * h)} / ${num(2 * big)} = ${num(extra)} mm.` },
          wrong: [
            { value: (h * h) / big, why: `The 2 on the bottom is missing. ${ball ? "Two sides of the triangle inside the ball are about R long, and both of them count." : "s² − d² is (s − d) × (s + d), and s + d is about 2 d."}`, mistake: "one-part-only", work: [`${h}² / ${num(big)} = ${num((h * h) / big)} mm`] },
            { value: h / (2 * big), why: `You left out the square. It should be ${h} × ${h} on top.`, mistake: "even-growth", work: [`${h} / (2 × ${num(big)}) = ${num(h / (2 * big))}`] },
            ...(unitless === big ? [] : [{ value: (h * h) / (2 * unitless), why: `You used ${told} together with ${h} mm. But ${told} is ${num(big)} mm.`, mistake: "units-mixed", work: [`${h}² / (2 × ${num(unitless)}) = ${num((h * h) / (2 * unitless))}`] }]),
          ],
          typed: { unit: "mm", hint: `Square the step to the side and divide by twice the ${bigName}, all in millimeters.` },
          solution: [
            meters || unitless !== big ? `First put everything in one unit: ${told} = ${num(big)} mm.` : `Both lengths are already in millimeters.`,
            ball ? `Draw lines from the center of the sphere to the middle of the face and to this point. They make a long thin triangle with R as its long side, so the surface has curved back by h² / (2 R).` : `The two paths and the ${h} mm make a long thin triangle, and in a triangle like that the slanted side is longer by h² / (2 d).`,
            `${h}² / (2 × ${num(big)}) = ${num(h * h)} / ${num(2 * big)} = ${num(extra)} mm.`,
          ],
          sense: ball ? `That's small compared with the ${h} mm to the side. The face looks almost flat.` : `That's only ${num(extra)} mm over ${told}. ${what.startsWith("Light") ? `But for light, with waves of 0.0005 mm, it's ${num(extra / 0.0005, 2)} waves.` : "You'd never hear a delay like that."}`,
          proof: () => (ball ? big - Math.sqrt(big * big - h * h) : Math.hypot(big, h) - big),
        };
        return r.chance(0.35) ? withChoices({ ...made, wrong: made.wrong.length > 2 && r.chance(0.6) ? [made.wrong[0], made.wrong[2]] : made.wrong }) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const s = r.pick([200, 250, 300, 400, 500]), s2 = r.pick([100, 150, 200, 250, 300, 600]), h = r.pick([5, 6, 8, 10, 12, 15, 20]), e1 = fine((h * h) / (2 * s)), e2 = fine((h * h) / (2 * s2)), extra = Number((e1 + e2).toFixed(6));
          if (s === s2 || Math.max(s, s2) / Math.min(s, s2) > 3.1) return null;
          return {
            question: `A lamp stands ${s / 10} cm in front of a lens, and its light meets ${s2 / 10} cm behind it. How many mm longer is the path through a point of the lens ${h} mm above the middle, compared with the straight path? Count only the stretches in air.`,
            right: { value: extra, why: `Before the lens ${h}² / ${2 * s} = ${num(e1, 4)} mm, behind it ${h}² / ${2 * s2} = ${num(e2, 4)} mm. Together ${num(extra, 4)} mm.` },
            wrong: [
              { value: e1, why: "That's only the path to the lens. The stretch from the lens to the meeting point is slanted too.", mistake: "one-part-only", work: [`${h}² / (2 × ${s}) = ${num(e1, 4)} mm`] },
              { value: e2, why: "That's only the path behind the lens. The stretch to the lens is slanted too.", mistake: "one-part-only", work: [`${h}² / (2 × ${s2}) = ${num(e2, 4)} mm`] },
              { value: (h * h) / (2 * (s + s2)), why: "You treated the whole path as one triangle. But the light comes back to the axis, so there are two triangles, each with its own length.", mistake: "added-wrong", work: [`${s} + ${s2} = ${s + s2}`, `${h}² / (2 × ${s + s2}) = ${num((h * h) / (2 * (s + s2)))} mm`] },
              { value: (h * h) / s + (h * h) / s2, why: "The 2 on the bottom is missing in both parts.", mistake: "one-part-only", work: [`${h}² / ${s} + ${h}² / ${s2} = ${num((h * h) / s + (h * h) / s2)} mm`] },
            ],
            typed: { unit: "mm", hint: "There are two thin triangles, one on each side of the lens. Work out each one, then add." },
            solution: [
              `The path goes up to the lens and back down again. That makes two thin triangles, both ${h} mm high.`,
              `Before the lens: ${h}² / (2 × ${s}) = ${num(e1, 4)} mm longer.`,
              `Behind the lens: ${h}² / (2 × ${s2}) = ${num(e2, 4)} mm longer.`,
              `Together ${num(e1, 4)} + ${num(e2, 4)} = ${num(extra, 4)} mm.`,
            ],
            sense: `The lens has to make up for exactly this much. With n = 1.5, its middle has to be ${num(round(2 * extra))} mm thicker than the glass at this height.`,
            proof: () => Math.hypot(s, h) + Math.hypot(s2, h) - s - s2,
          };
        }
        const [thing, spans, sides] = r.pick([["A slackline between two trees", [8, 10, 12, 16, 20], [20, 30, 40]], ["A cable between two poles", [20, 30, 40, 50], [50, 60, 80, 100]], ["A clothesline between two walls", [4, 5, 6, 8], [10, 15, 20, 30]]] as const), W = r.pick(spans), q = r.pick(sides), half = W / 2, each = (q * q) / (2 * half * 100), more = 2 * each;
        return {
          question: `${thing} is ${W} m long and perfectly straight. ${who} pushes its middle ${q} cm to one side. How many cm longer does it have to get?`,
          right: { value: more, why: `Each half is ${num(half)} m = ${num(half * 100)} cm long and gets longer by ${q}² / (2 × ${num(half * 100)}) = ${num(each, 4)} cm. Together that's ${num(more)} cm.` },
          wrong: [
            { value: each, why: "That's only one half. The other half gets longer by the same amount.", mistake: "one-part-only", work: [`${q}² / (2 × ${num(half * 100)}) = ${num(each, 4)} cm`] },
            { value: (q * q) / (2 * W * 100), why: `You treated the whole ${W} m as one triangle. The corner is in the middle, so there are two triangles, each ${num(half)} m long.`, mistake: "wrong-zero", work: [`${q}² / (2 × ${num(W * 100)}) = ${num((q * q) / (2 * W * 100))} cm`] },
            { value: q, why: `${q} cm is the step to the side. The line runs at a slant, so it needs much less than that.`, mistake: "even-growth", work: [`${q} cm to the side, ${q} cm more`] },
          ],
          typed: { unit: "cm", hint: "The push makes a corner in the middle. How many thin triangles does that give you, and how long is each one?" },
          solution: [`When the middle moves aside, the line becomes two straight halves with a corner between them.`, `Each half is a thin triangle, ${num(half * 100)} cm long and ${q} cm to the side. It gets longer by ${q}² / (2 × ${num(half * 100)}) = ${num(q * q)} / ${num(200 * half)} = ${num(each, 4)} cm.`, `Two halves: 2 × ${num(each, 4)} = ${num(more)} cm.`],
          sense: `Turn it around: if a line stretches by only ${num(more)} cm, its middle can already swing out by ${q} cm. That's why even a tight line sags so easily.`,
          proof: () => 2 * (Math.hypot(half * 100, q) - half * 100),
        };
      }
      if (r.chance(0.55)) {
        const [tower, tall] = r.pick([["a lighthouse lamp", [20, 25, 30, 40, 50, 60]], ["the top of a wind turbine at sea", [120, 150, 180]], ["the deck light of a ferry", [12, 15, 20, 25]], ["the tip of a mast", [10, 15, 20]]] as const), H = r.pick(tall), eye = r.pick([2, 3, 4, 5, 6]), R = 6371, d1 = fine(Math.sqrt((2 * R * H) / 1000)), d2 = fine(Math.sqrt((2 * R * eye) / 1000)), far = d1 + d2;
        return {
          question: `The Earth is a ball with a radius of 6,371 km, so distant things disappear behind the curve of the sea. ${who}'s eyes are ${eye} m above the water. From how many km away can ${who} just see ${tower}, ${H} m above the water? Ignore the bending of light in the air.`,
          right: { value: far, why: `The line of sight touches the sea somewhere in between. From there it's √(2 × 6,371 × ${num(H / 1000)}) = ${num(d1, 4)} km to one end and √(2 × 6,371 × ${num(eye / 1000)}) = ${num(d2, 4)} km to the other. Together that's ${num(round(far))} km.` },
          wrong: [
            { value: d1, why: `That would be right for eyes at water level. From ${eye} m up, you can see ${num(d2, 4)} km farther.`, mistake: "one-part-only", work: [`√(2 × 6,371 × ${num(H / 1000)}) = ${num(d1, 4)} km`] },
            { value: fine(Math.sqrt((2 * R * (H + eye)) / 1000)), why: "You added the two heights first. But the distance goes as the square root, so each height needs its own triangle.", mistake: "added-wrong", work: [`${H} + ${eye} = ${H + eye} m`, `√(2 × 6,371 × ${num((H + eye) / 1000)}) = ${num(Math.sqrt((2 * R * (H + eye)) / 1000))} km`] },
            { value: fine(far * Math.sqrt(1000)), why: "The heights are in meters and the radius is in kilometers. They have to be in the same unit.", mistake: "units-mixed", work: [`√(2 × 6,371 × ${H}) + √(2 × 6,371 × ${eye}) = ${num(Math.sqrt(2 * R * H) + Math.sqrt(2 * R * eye))}`] },
          ],
          typed: { unit: "km", hint: "At a distance d, the sea has curved away by d² / (2 R). For what d does that equal the height? Do it for both ends." },
          solution: [
            "The line of sight just touches the sea at one point. From there the sea curves away on both sides by d² / (2 R).",
            `Something ${H} m high is just in sight where the sea has dropped by ${H} m = ${num(H / 1000)} km: d² = 2 × 6,371 × ${num(H / 1000)} = ${num((2 * R * H) / 1000, 4)}, so d = ${num(d1, 4)} km.`,
            `For the eyes at ${eye} m: d² = 2 × 6,371 × ${num(eye / 1000)} = ${num((2 * R * eye) / 1000, 4)}, so d = ${num(d2, 4)} km.`,
            `Together ${num(d1, 4)} + ${num(d2, 4)} = ${num(round(far))} km.`,
          ],
          sense: "The bulge of a lens and the bulge of the sea are the same triangle. In real air you can see a few percent farther, because light bends around the Earth a little.",
          // On the round Earth, with angles at its center.
          proof: () => R * (Math.acos(R / (R + H / 1000)) + Math.acos(R / (R + eye / 1000))),
        };
      }
      const [name, wave] = r.pick([["green light", 0.0005], ["green light", 0.0005], ["red light", 0.00064]] as const), d = r.pick([50, 100, 200, 400, 500, 800, 1000, 2000]), share = r.pick([["a quarter of a wave", 4], ["half a wave", 2]] as const), square = (2 * d * wave) / share[1], h = Math.sqrt(square);
      return {
        question: `A camera with no lens has just a tiny round hole, ${d >= 1000 ? `${d / 1000} m` : `${d / 10} cm`} in front of the film. For a sharp picture of a star, the path from the edge of the hole to the middle of the picture can be at most ${share[0]} longer than the path from the middle of the hole. How large can the radius of the hole be, in mm, for ${name} with waves of ${small(wave)} mm?`,
        right: { value: h, why: `h² / (2 × ${num(d)}) = ${small(wave / share[1])}, so h² = ${num(square)} and h = ${num(h)} mm.` },
        wrong: [
          { value: square, why: `${num(square)} is the square of the radius, so you still have to take the root.`, mistake: "stopped-early", work: [`2 × ${num(d)} × ${small(wave / share[1])} = ${num(square)}`] },
          { value: Math.sqrt(2 * d * wave), why: `You allowed a whole wave. At the edge it can only be ${share[0]}, or the light from there works against the rest.`, mistake: "one-part-only", work: [`h² = 2 × ${num(d)} × ${small(wave)} = ${num(2 * d * wave)}`, `h = ${num(Math.sqrt(2 * d * wave))} mm`] },
          { value: wave / share[1], why: "That's how much longer the path can get. The hole can be much wider than that, because a small step to the side costs almost nothing.", mistake: "even-growth", work: [`${small(wave)} / ${share[1]} = ${small(wave / share[1])} mm`] },
        ],
        typed: { unit: "mm", hint: `The extra path is h² / (2 d). Set it equal to ${share[0]} and solve for h.` },
        solution: [
          `For a point at height h, the extra path is h² / (2 d), with d = ${num(d)} mm.`,
          `At the edge it can be ${share[0]}: ${small(wave)} / ${share[1]} = ${small(wave / share[1])} mm.`,
          `So h² = 2 × ${num(d)} × ${small(wave / share[1])} = ${num(square)}.`,
          `h = √${num(square)} = ${num(h)} mm.`,
        ],
        sense: `The radius of the hole can be ${num(h / wave, 2)} waves, even though the paths differ by less than one. A step to the side only costs its square.`,
        proof: () => solve((q) => Math.hypot(d, q) - d - wave / share[1], 0.01, d / 10),
      };
    },
  },
  {
    id: "one-surface", name: "One surface at a time",
    spot: "Light crosses one face, flat or round, or two faces far apart. Think of a pool that looks shallow, something set in glass, a drop, the front of the eye, or a ball of glass.",
    teach: [
      "Put a coin in a mug, fill it with water, and look straight down. The coin seems to have come up. Hold your finger beside the mug at the height where the coin seems to be, and with 8 cm of water it's about 6 cm down. The water has divided the depth by its index, 1.33.",
      "Why? Compare a slanted ray with the ray through the middle. The slanted one has a longer path on both sides of the face, but the middle one has to cross the bulge. To arrive together they have to lose the same amount, and every stretch counts with its own index: n₁/s + n₂/s′ = (n₂ − n₁)/R. Here n₁ is the side the light comes from.",
      "Try it with a lamp 8 cm in front of glass with n = 1.5 and R = 2 cm. The right side is 0.5/2 = 0.25. The lamp takes 1/8 = 0.125 of that, so 0.125 is left for 1.5/s′, and s′ = 12 cm.",
      "A flat face has no bulge, so the right side is zero and s′ = −s n₂/n₁. The minus says that the light only seems to come from there. For light from very far away the first term is zero instead, and s′ = n₂ R/(n₂ − n₁).",
      "Two faces far apart, as in a ball of glass, need nothing new. Find where the first face would bring the light together, measure that point from the second face, and use the rule again.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 10, index1: 1.33, index2: 1 }, sliders: ["angle", "index1"] },
      guess: "Light from the bottom of a pool reaches the surface at 10° and leans over more in the air. If your eye traces it straight back, does the bottom seem deeper or shallower than it really is? Then try 40°, a look from the side.",
      saw: "At 10° it comes out at 13.4°, about 1.33 times as slanted, so the bottom seems to be at three quarters of its depth. At 40° it comes out at 58.7°, and the bottom seems only about half as deep. That's why a pool looks shallowest at the far end.",
    },
    plan: [
      "Find the index on the side the light comes from. That's n₁, and the other side is n₂.",
      "For a flat face, 1/R is zero. For a round one, R is positive if the face bulges toward the incoming light and negative if it bulges away.",
      "If the light comes from far away, the term with s is zero.",
      "Put it all in and solve for s′. A minus means the image is on the side the light came from.",
      "Is there a second face? Measure the first image from there and go again. If the light is still heading for a point behind that face, s is negative.",
    ],
    say: {
      ask: "Why is everything blurry under water, and why does a diving mask help?",
      points: ["The round front of the eye does most of the bending", "What counts there is the difference between the two sides", "The inside of the eye is almost like water, so under water there's hardly any difference", "The mask puts air back in front of the eye"],
      model: "Most of the bending happens at the round front of the eye, where light goes from air into something a lot like water. What counts is the difference between the two sides. Under water there's water outside too, so that face does almost nothing, and the light would only meet far behind the eye. The mask puts air back in front of it, and the difference is there again.",
    },
    step: "From any material into any other",
    before: { lesson: "least-time", what: "the index as how many times slower light travels, and how a beam bends at a surface" },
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
            question: `${thing}. Seen from straight above, it seems to be ${num(seen)} ${unit} below the surface of the ${stuff} (n = ${nText}). How deep is it really, in ${unit}?`,
            right: { value: deep, why: `It's really ${nText} times as deep as it looks, so the depth is ${num(seen)} × ${nText} = ${num(deep)} ${unit}.` },
            wrong: [
              { value: seen / n, why: "You divided once more. That takes you from the true depth to the one you see, and here you're going back.", mistake: "upside-down", work: [`${num(seen)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(seen / n)} ${unit}`] },
              { value: seen, why: "That's where it seems to be. Its light bends at the surface, and your eye doesn't know that.", mistake: "seen-means-there", work: [`${num(seen)} ${unit}, as it looks`] },
            ],
            typed: { unit, hint: "Under a flat surface things look shallower than they are, by a factor of n." },
            solution: ["For a flat face the rule is n/s + 1/s′ = 0, so s′ = −s/n. What you see is the true depth divided by n.", `Here you know what you see: ${num(seen)} = s / ${n === 4 / 3 ? "(4/3)" : nText}.`, `So s = ${num(seen)} × ${nText} = ${num(deep)} ${unit}.`],
            sense: stuff === "water" ? "It's deeper than it looks, as always. If you reached for it, your hand would come up short." : "It's deeper than it looks, as always under a flat surface.",
            proof: () => solve((s) => -crossing([{ x: 0, R: Infinity, n: 1 }], s, n) - seen, seen * 0.5, seen * 3),
          };
          return r.chance(0.35) ? withChoices(made) : made;
        }
        const made = {
          question: `${thing}, ${num(d)} ${unit} below the surface of the ${stuff} (n = ${nText}). How deep does it look from straight above, in ${unit}?`,
          right: { value: looks, why: `Under a flat face, the depth looks n times smaller: ${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)} ${unit}.` },
          wrong: [
            { value: d * n, why: "You multiplied. That would make it look deeper than it is, and seen from the air nothing does.", mistake: "upside-down", work: [`${num(d)} × ${nText} = ${num(d * n)} ${unit}`] },
            { value: d, why: "That's the true depth. The light bends at the surface, and your eye traces the last stretch straight back.", mistake: "one-part-only", work: [`${num(d)} ${unit}, the true depth`] },
            { value: d - looks, why: "That's how much it seems to be lifted. The question asks how deep it still looks.", mistake: "stopped-early", work: [`${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)}`, `${num(d)} − ${num(looks)} = ${num(d - looks)} ${unit}`] },
          ].slice(0, r.pick([2, 3, 3])),
          typed: { unit, hint: "For a flat face, n/s + 1/s′ = 0. What does that tell you about s′?" },
          solution: ["A flat face has an infinite R, so the right side of the rule is zero: n/s + 1/s′ = 0.", "That gives s′ = −s/n. The minus says that the light only seems to come from there.", `${num(d)} / ${n === 4 / 3 ? "(4/3)" : nText} = ${num(looks)} ${unit} below the surface.`],
          sense: "It looks shallower than it is, just like every pool and every pond.",
          proof: () => -crossing([{ x: 0, R: Infinity, n: 1 }], d, n),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, n, radii, unit] = r.pick([["The front of a fish eye model is a round face", 1.5, [4, 5, 6, 8], "mm"], ["A long glass rod has a rounded end", 1.5, [1, 2, 3, 4, 5, 6], "cm"], ["A thick block of plastic has a bulging face", 1.6, [3, 6, 9, 12, 15], "cm"], ["A long tank of water has a round bulging window of very thin glass", 1.33, [6, 10, 15, 20], "cm"], ["The clear front of an animal's eye is a round bulging face", 1.34, [3, 4, 5, 9, 12, 17], "mm"]] as const), R = r.pick(radii), s2 = (n * R) / (n - 1);
          return {
            question: `${thing} with a radius of ${R} ${unit}. Light from very far away comes in from the air and continues inside, where n = ${n}. How far behind the face does it meet, in ${unit}?`,
            right: { value: s2, why: `For light from far away the first term is zero, so n/s′ = (n − 1)/R and s′ = ${n} × ${R} / ${num(n - 1)} = ${num(s2)} ${unit}.` },
            wrong: [
              { value: R / (n - 1), why: `The ${n} on top is missing. The path inside runs through the material, so it counts n times.`, mistake: "one-part-only", work: [`${R} / ${num(n - 1)} = ${num(R / (n - 1))} ${unit}`] },
              { value: R, why: "The light doesn't meet at the center of the round face. The bending depends on n too, and with n close to 1 the light would meet very far away.", mistake: "one-part-only", work: [`One radius: ${R} ${unit}`] },
              { value: R / n, why: `What bends the light is the difference between the two sides, ${n} − 1, not all of n. More bending also means a shorter distance, so that goes on the bottom, and the n of the path inside goes on top.`, mistake: "difference-counts", work: [`${R} / ${n} = ${num(R / n)} ${unit}`] },
            ],
            typed: { unit, hint: "The light comes from far away, so 1/s is practically zero. What's left of 1/s + n/s′ = (n − 1)/R?" },
            solution: ["The rule for one face with air in front is 1/s + n/s′ = (n − 1)/R.", "The light comes from very far away, so 1/s is zero.", `${n}/s′ = ${num(n - 1)}/${R}. Flip both sides and multiply by ${n}: s′ = ${n} × ${R} / ${num(n - 1)}.`, `s′ = ${num(n * R)} / ${num(n - 1)} = ${num(s2)} ${unit}.`],
            sense: `That's ${num(n / (n - 1))} radii. A single face is a weak lens, so the light needs a long distance inside.`,
            proof: () => crossing([{ x: 0, R, n }], Infinity),
          };
        }
        const n = r.pick([1.5, 1.6]), R = r.pick(n === 1.5 ? [2, 2.5, 4, 5, 10] : [2, 3, 4, 6, 12]), s = r.pick([20, 25, 40, 50, 100, 200]), bulge = fine((n - 1) / R), rest = Number((bulge - 1 / s).toFixed(6)), s2 = n / rest;
        if (rest < 0.008 || Math.abs(bulge - (n - 1) / R) > 1e-9) return null;
        return {
          question: `The end of a long glass rod is a round bulging face with a radius of ${R} cm. A small lamp stands ${s} cm in front of it, in air, and the glass has n = ${n}. How many cm inside the glass does the lamp's light meet?`,
          right: { value: s2, why: `${n}/s′ = ${num(n - 1)}/${R} − 1/${s} = ${num(bulge)} − ${num(1 / s)} = ${num(rest)}. So s′ = ${n} / ${num(rest)} = ${num(s2)} cm.` },
          wrong: [
            { value: n / bulge, why: "That's for light from very far away. The lamp is close, so its light is still spreading when it arrives.", mistake: "image-at-focus", work: [`${n} / ${num(bulge)} = ${num(n / bulge)} cm`] },
            { value: 1 / rest, why: `The path inside runs through glass and counts ${n} times. So it's ${n}/s′ that has to be ${num(rest)}, not 1/s′.`, mistake: "one-part-only", work: [`1 / ${num(rest)} = ${num(1 / rest)} cm`] },
            { value: n / (bulge + 1 / s), why: "You added 1/s. But undoing the spreading uses up part of the bending, so you have to subtract it.", mistake: "lost-sign", work: [`${num(bulge)} + ${num(1 / s)} = ${num(bulge + 1 / s)}`, `${n} / ${num(bulge + 1 / s)} = ${num(n / (bulge + 1 / s))} cm`] },
          ],
          typed: { unit: "cm", hint: "Use 1/s + n/s′ = (n − 1)/R. Put in the numbers and solve for n/s′ first." },
          solution: ["There's one face, from air into glass: 1/s + n/s′ = (n − 1)/R.", `The right side is ${num(n - 1)} / ${R} = ${num(bulge)}.`, `The lamp takes 1/${s} = ${num(1 / s)} of that, so n/s′ = ${num(bulge)} − ${num(1 / s)} = ${num(rest)}.`, `s′ = ${n} / ${num(rest)} = ${num(s2)} cm.`],
          sense: `Light from far away would already meet at ${num(n / bulge)} cm. The closer the lamp, the farther back the light meets.`,
          proof: () => crossing([{ x: 0, R, n }], s),
        };
      }
      if (r.chance(0.55)) {
        const [thing, n, radii, unit] = r.pick([["a ball of clear plastic", 1.6, [3, 6, 9, 12, 15], "cm"], ["a ball of glass", 1.5, [2, 4, 5, 8, 10], "cm"], ["a round, thin-walled vase full of water", 4 / 3, [6, 8, 9, 12], "cm"], ["a glass bead", 1.5, [1, 2, 3, 4], "mm"], ["a ball of lightweight clear plastic", 1.4, [2, 3, 4, 6, 8], "cm"], ["a dewdrop", 4 / 3, [1, 1.5, 2], "mm"], ["a crystal ball", 1.55, [4, 5, 6, 7], "cm"]] as const), R = r.pick(radii), nText = n === 4 / 3 ? "4/3" : `${n}`, top = n === 4 / 3 ? "(4/3)" : nText, first = fine((n * R) / (n - 1)), left = fine(first - 2 * R), k = fine((n - 1) / R), plus = fine(n / left), behind = 1 / (k + plus);
        return {
          question: `Sunlight falls on ${thing}, ${2 * R} ${unit} across, with n = ${nText}. How far behind its back does the light meet, in ${unit}?`,
          right: { value: behind, why: `The front sends the light toward a point ${num(first, 4)} ${unit} behind it, which is ${num(left, 4)} ${unit} behind the back. The back bends it once more, so it already meets ${num(behind)} ${unit} behind it.` },
          wrong: [
            { value: left, why: "That's where the front face alone would bring the light together. But it leaves through the back, and the back bends it too.", mistake: "one-part-only", work: [`${num(first, 4)} − ${2 * R} = ${num(left, 4)} ${unit}`] },
            { value: behind + R, why: "That's measured from the center of the ball. The question asks how far it is behind the back.", mistake: "wrong-zero", work: [`${num(behind)} + ${R} = ${num(behind + R)} ${unit}`] },
            { value: R / (2 * (n - 1)), why: `The thin-lens formula doesn't work here. The light crosses ${2 * R} ${unit} of material between the faces, and it gets closer to the axis on the way.`, mistake: "rule-out-of-place", work: [`1/f = ${num(n - 1)} × (1/${R} + 1/${R})`, `f = ${num(R / (2 * (n - 1)))} ${unit}`] },
          ],
          typed: { unit, hint: `Start with the front: n/s′ = (n − 1)/R. Then measure that point from the back, ${2 * R} ${unit} farther on, and use the rule once more.` },
          solution: [
            `At the front face, light from far away gives s′ = n R/(n − 1) = ${num(first, 4)} ${unit} behind the front.`,
            `The back is ${2 * R} ${unit} farther on, and from there it's ${num(first, 4)} − ${2 * R} = ${num(left, 4)} ${unit}. The light is still heading for that point, so s = −${num(left, 4)}.`,
            `At the back face the light goes from inside into air. The face bulges away from the light, so R is negative: −${top}/${num(left, 4)} + 1/s′ = (1 − ${nText})/(−${R}) = ${num(k, 4)}.`,
            `${top}/${num(left, 4)} = ${num(plus, 4)}, so 1/s′ = ${num(k, 4)} + ${num(plus, 4)} = ${num(k + plus, 4)}.`,
            `s′ = 1 / ${num(k + plus, 4)} = ${num(behind)} ${unit}.`,
          ],
          sense: `Both faces help, so it's much closer than the ${num(left, 4)} ${unit} you'd get from the front alone. ${unit === "cm" ? "A ball of water or glass in the sun can burn a hole in a tablecloth." : "Tiny glass balls like this were some of the first strong microscopes."}`,
          proof: () => crossing([{ x: 0, R, n }, { x: 2 * R, R: -R, n: 1 }], Infinity),
        };
      }
      const R = r.pick([10, 12, 15, 20]), s = r.pick([0.25, 0.5, 0.75, 1.25, 1.5, 2].map((q) => q * R)), n = 4 / 3, a = fine(n / s), b = fine(1 / (3 * R)), seems = 1 / (a - b);
      const animal = r.pick(["A goldfish", "A snail", "A small water plant"]);
      return {
        question: `${animal} is in a round bowl with thin glass and a radius of ${R} cm, on the line from ${who}'s eye through the center of the bowl. It's ${num(s)} cm behind the front of the bowl. How far behind the front does it seem to be, in cm? Use n = 4/3 for water.`,
        right: { value: seems, why: `n₁/s + 1/s′ = (1 − 4/3)/(−${R}), so 1/s′ = ${num(b, 4)} − ${num(a, 4)} = −${num(a - b, 4)}. That's ${num(seems)} cm behind the front.` },
        wrong: [
          { value: s / n, why: "That's the rule for a flat face. This one is round, and that changes the bending.", mistake: "rule-out-of-place", work: [`${num(s)} / (4/3) = ${num(s / n)} cm`] },
          { value: 1 / (a + b), why: "The face bulges away from the light that comes from inside, so R is negative. You used it as positive.", mistake: "lost-sign", work: [`${num(a, 4)} + ${num(b, 4)} = ${num(a + b, 4)}`, `1 / ${num(a + b, 4)} = ${num(1 / (a + b))} cm`] },
          { value: s, why: `That's where it really is. The two only agree for something right at the center, ${R} cm behind the front.`, mistake: "one-part-only", work: [`${num(s)} cm, the true place`] },
        ],
        typed: { unit: "cm", hint: "Use n₁/s + n₂/s′ = (n₂ − n₁)/R, with n₁ = 4/3 for the water. The face bulges away from the light, so R is negative." },
        solution: [
          `The light goes from water into air, so n₁ = 4/3 and n₂ = 1. The face bulges away from it, so R = −${R} cm.`,
          `The right side is (1 − 4/3) / (−${R}) = 1/${3 * R} = ${num(b, 4)}.`,
          `The first term is (4/3) / ${num(s)} = ${num(a, 4)}.`,
          `1/s′ = ${num(b, 4)} − ${num(a, 4)} = −${num(a - b, 4)}, so s′ = −${num(seems)} cm. The minus puts it on the side the light comes from, inside the bowl.`,
        ],
        sense: s < R ? `It's in front of the center, and it looks a little closer still. Right at the center, both would be ${R} cm.` : `It's behind the center, and it looks even farther back. Right at the center, both would be ${R} cm.`,
        proof: () => -crossing([{ x: 0, R: -R, n: 1 }], s, n),
      };
    },
  },
  {
    id: "lens-strength", name: "What makes a lens strong",
    spot: "You have to get a focal length from the curves and the glass, or there are diopters, lenses that touch, a lens in a liquid, or one lens with two colors of light.",
    teach: [
      "Think of strength instead of focal length. A strong lens brings sunlight together close by, and a weak one needs a long distance. So strength is one divided by the focal length. With f in meters, that's the number on a package of reading glasses, in diopters. +2 means f is 1/2 m, or 50 cm.",
      "Strengths are easy to work with. Wear +2 and +3 reading glasses on top of each other and you have +5. Every face adds its own share too: a sharply curved one adds a lot, a flat one nothing, and a hollow one a negative amount.",
      "Each share is (n − 1)/R. A small R means a sharp curve, so R goes on the bottom. And n − 1 is how much slower light is in the glass than in the air around it. In water, the lens has to be compared with water, so you use n/n₂ − 1, with n₂ for the water. For glass that's only 1.5/1.33 − 1 = 0.13 instead of 0.5.",
      "So you always do the same thing: add up the strengths, and flip once at the end.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "The second curve shows how much time light saves in the thinner glass near the edge. With a focal length of 10 cm it goes down to −6.7 at the edge. Now set the focal length to 20 cm. Will the curve go twice as deep, or half as deep?",
      saw: "It only goes half as deep, to −3.3. A lens with twice the focal length has half the strength, so its glass differs half as much between the middle and the edge. With a lens this weak, the screen has to be at 60 cm before the sum is flat.",
    },
    plan: [
      "Work with 1/f the whole time, and only flip it at the very end.",
      "Each face adds (n − 1)/R. Hollow faces count as negative.",
      "If lenses touch, add their strengths.",
      "If there's a liquid around the lens, use n/n₂ instead of n.",
      "Check: more curve has to give a shorter focal length.",
    ],
    say: {
      ask: "Your glass lens focuses sunlight at 10 cm. Will it do the same under water?",
      points: ["Bending comes from the difference in speed at the surface", "In air, light is 1.5 times slower in the glass than around it", "In water it's only about 1.13 times slower", "So the lens is about four times weaker, and the light meets at about 40 cm"],
      model: "No, it gets much weaker. A lens bends light because light is slower inside it than around it. In air it's 1.5 times slower, so the part that counts is 0.5. In water it's only about 1.13 times slower, so the part that counts is 0.13, about a quarter as much. The glass and its curves haven't changed, but now the light only meets after about 40 cm.",
    },
    step: "Two surfaces make a lens",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.5)) {
          const n = r.pick([1.5, 1.5, 1.6, 1.7, 1.8]), R = r.pick([6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40]), sum = 2 / R, f = R / (2 * (n - 1)), what = f > 15 ? r.pick(["A lens from an old telescope", "A lens from a science kit"]) : r.pick(["A magnifying glass", "The lens of a slide viewer", "A camera lens"]);
          return {
            question: `${what} has two bulging faces, each with a radius of ${R} cm, and its glass has n = ${n}. What is its focal length, in cm?`,
            right: { value: f, why: `1/f = (n − 1)(1/R₁ + 1/R₂) = ${num(n - 1)} × 2/${R} = ${num(2 * (n - 1))}/${R}. So f = ${R} / ${num(2 * (n - 1))} = ${num(f)} cm.` },
            wrong: [
              { value: 2 * f, why: "You counted only one face. The other one bends the light just as much.", mistake: "one-part-only", work: [`${R} / ${num(n - 1)} = ${num(2 * f)} cm`] },
              { value: R / (2 * n), why: `You used the whole n. What counts is how much slower light is in the glass than in the air around it, ${n} − 1 = ${num(n - 1)}.`, mistake: "difference-counts", work: [`1/f = ${n} × 2/${R}`, `f = ${R} / ${num(2 * n)} = ${num(R / (2 * n))} cm`] },
              { value: (n - 1) * sum, why: "That's 1/f. Flip it over to get the focal length.", mistake: "stopped-early", work: [`${num(n - 1)} × 2/${R} = ${num((n - 1) * sum)}`] },
            ],
            typed: { unit: "cm", hint: "1/f = (n − 1)(1/R₁ + 1/R₂), and here both radii are the same." },
            solution: ["Each bulging face adds (n − 1)/R to the strength 1/f.", `There are two equal faces: 1/f = ${num(n - 1)} × (1/${R} + 1/${R}) = ${num(2 * (n - 1))}/${R}.`, `Flip it over: f = ${R} / ${num(2 * (n - 1))} = ${num(f)} cm.`],
            sense: n === 1.5 ? "With ordinary glass and two equal faces, the focal length is the same as the radius." : "Light is slower in this glass than in ordinary glass, so the focal length is shorter than the radius.",
            proof: () => crossing([{ x: 0, R, n }, { x: 0, R: -R, n: 1 }], Infinity),
          };
        }
        const P = r.pick([1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 8, 10, 12.5, 20, 25, 40, 50]), f = 100 / P, back = r.chance(0.4), [glass, strong] = [P < 6 ? r.pick(["Reading glasses", "Glasses from a drugstore"]) : r.pick(["A small lens", "The lens of a pocket magnifier"]), P < 6];
        if (back) return {
          question: `${glass} bring${strong ? "" : "s"} sunlight together at ${num(f)} cm. What is the strength, in diopters?`,
          right: { value: P, why: `Diopters are 1/f, with f in meters: 1 / ${num(f / 100)} = ${num(P)}.` },
          wrong: [
            { value: 1 / f, why: `You used centimeters. For diopters the focal length has to be in meters: ${num(f)} cm = ${num(f / 100)} m.`, mistake: "units-mixed", work: [`1 / ${num(f)} = ${num(1 / f)}`] },
            { value: f / 100, why: "That's the focal length in meters. Flip it over to get the strength.", mistake: "stopped-early", work: [`${num(f)} / 100 = ${num(f / 100)}`] },
          ],
          typed: { unit: "diopters", hint: "The strength is one divided by the focal length in meters." },
          solution: [`Write the focal length in meters: ${num(f)} cm = ${num(f / 100)} m.`, `The strength in diopters is one divided by that: 1 / ${num(f / 100)} = ${num(P)}.`],
          sense: "A short focal length means a lot of diopters. Reading glasses usually have about 1 to 3.",
          proof: () => 100 / crossing(thin(f), Infinity),
        };
        return {
          question: `${glass} ${strong ? "have" : "has"} a strength of +${num(P)} ${P === 1 ? "diopter" : "diopters"}. At how many cm ${strong ? "do they" : "does it"} bring sunlight together?`,
          right: { value: f, why: `f = 1 / ${num(P)} m = ${num(f / 100)} m, or ${num(f)} cm.` },
          wrong: [
            { value: 100 * P, why: "A larger strength means a shorter focal length, so you have to divide.", mistake: "upside-down", work: [`${num(P)} m = ${num(100 * P)} cm`] },
            { value: f / 100, why: "That's the focal length in meters. The question asks for centimeters.", mistake: "units-mixed", work: [`1 / ${num(P)} = ${num(f / 100)}`] },
          ],
          typed: { unit: "cm", hint: "Diopters are one divided by the focal length in meters." },
          solution: ["The strength in diopters is one divided by the focal length in meters, so f is one divided by the strength.", `f = 1 / ${num(P)} = ${num(f / 100)} m.`, `In centimeters that's ${num(f)} cm.`],
          sense: "You can test glasses like this. Hold them in the sun, move them until the spot on the ground is smallest, and measure how far away it is.",
          proof: () => solve((q) => 100 / crossing(thin(q), Infinity) - P, 1, 500),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const n = r.pick([1.5, 1.5, 1.6, 1.7]), [R1, R2] = r.some([10, 12, 15, 20, 24, 25, 30, 40, 50, 60], 2), hollow = r.chance(0.45);
          if (hollow && R2 <= R1 * 1.2) return null;
          const top = hollow ? R2 - R1 : R1 + R2, below = R1 * R2, f = below / ((n - 1) * top), sign = hollow ? "−" : "+";
          return {
            question: `A lens made of glass with n = ${n} has ${hollow ? `one bulging face with a radius of ${R1} cm and one hollow face with a radius of ${R2} cm, like the lenses in a pair of glasses` : `two bulging faces with radii of ${R1} cm and ${R2} cm`}. What is its focal length, in cm?`,
            right: { value: f, why: `1/f = ${num(n - 1)} × (1/${R1} ${sign} 1/${R2}) = ${num(n - 1)} × ${top}/${num(below)}. Flip it over, and f = ${num(f)} cm.` },
            wrong: [
              hollow
                ? { value: below / ((n - 1) * (R1 + R2)), why: "You counted the hollow face as if it bulged. It spreads the light, so it takes away from the strength.", mistake: "lost-sign", work: [`1/f = ${num(n - 1)} × (1/${R1} + 1/${R2})`, `f = ${num(below / ((n - 1) * (R1 + R2)))} cm`] }
                : { value: R1 / (n - 1), why: `That's the ${R1} cm face alone. The other one bends the light too.`, mistake: "one-part-only", work: [`${R1} / ${num(n - 1)} = ${num(R1 / (n - 1))} cm`] },
              { value: below / (n * top), why: `You used the whole n. Only the difference from the air counts, ${n} − 1 = ${num(n - 1)}.`, mistake: "difference-counts", work: [`1/f = ${n} × ${top}/${num(below)}`, `f = ${num(below / (n * top))} cm`] },
              { value: top / (n - 1), why: `You ${hollow ? "subtracted" : "added"} the radii themselves. You need one divided by each radius, because a small radius is a strong curve.`, mistake: "added-wrong", work: [`${hollow ? `${R2} − ${R1}` : `${R1} + ${R2}`} = ${top}`, `${top} / ${num(n - 1)} = ${num(top / (n - 1))} cm`] },
              { value: ((n - 1) * top) / below, why: "That's 1/f, so you still have to flip it over.", mistake: "stopped-early", work: [`${num(n - 1)} × ${top}/${num(below)} = ${num(((n - 1) * top) / below)}`] },
            ],
            typed: { unit: "cm", hint: `Use 1/f = (n − 1)(1/R₁ + 1/R₂).${hollow ? " A hollow face gets a minus." : " Find a common denominator for the two fractions."}` },
            solution: [
              `The strength is 1/f = (n − 1)(1/R₁ + 1/R₂).${hollow ? " The hollow face counts as negative." : ""}`,
              `1/${R1} ${sign} 1/${R2} = ${top}/${num(below)}.`,
              `1/f = ${num(n - 1)} × ${top}/${num(below)} = ${num((n - 1) * top)}/${num(below)}.`,
              `Flip it over: f = ${num(below)} / ${num((n - 1) * top)} = ${num(f)} cm.`,
            ],
            sense: hollow ? "The two faces work against each other, so it's a weak lens with a long focal length. That's how glasses are made." : `That's shorter than with the ${R1} cm face alone, ${num(R1 / (n - 1))} cm, because both faces help.`,
            proof: () => crossing([{ x: 0, R: R1, n }, { x: 0, R: hollow ? R2 : -R2, n: 1 }], Infinity),
          };
        }
        const [f1, f2] = r.some([10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 100], 2), spread = r.chance(0.4);
        if (spread && f2 <= f1 * 1.2) return null;
        const top = spread ? f2 - f1 : f1 + f2, below = f1 * f2, f = below / top, sign = spread ? "−" : "+";
        return {
          question: spread
            ? `${who} puts a diverging lens, f = −${f2} cm, right on top of one that gathers light, f = ${f1} cm. Both are thin. What is the focal length of the pair, in cm?`
            : `${who} puts two thin magnifying glasses right on top of each other, one with f = ${f1} cm and one with f = ${f2} cm. What is the focal length of the pair, in cm?`,
          right: { value: f, why: `Strengths add: 1/${f1} ${sign} 1/${f2} = ${top}/${num(below)}. Flip it over: ${num(below)} / ${top} = ${num(f)} cm.` },
          wrong: [
            { value: spread ? f2 - f1 : f1 + f2, why: spread ? "You subtracted the focal lengths. It's the strengths, 1/f, that add up, each with its sign." : "You added the focal lengths. That would make two lenses weaker than one. It's the strengths, 1/f, that add.", mistake: "added-wrong", work: [spread ? `${f2} − ${f1} = ${f2 - f1} cm` : `${f1} + ${f2} = ${f1 + f2} cm`] },
            spread
              ? { value: below / (f1 + f2), why: "You left out the minus of the diverging lens. It works against the other one.", mistake: "lost-sign", work: [`1/${f1} + 1/${f2} = ${f1 + f2}/${num(below)}`, `f = ${num(below / (f1 + f2))} cm`] }
              : { value: (f1 + f2) / 2, why: "You took the average. But both lenses bend the light the same way, so the pair has to be stronger than either one.", mistake: "added-wrong", work: [`(${f1} + ${f2}) / 2 = ${num((f1 + f2) / 2)} cm`] },
            { value: top / below, why: "That's 1/f, the strength for lengths in centimeters. Flip it over.", mistake: "stopped-early", work: [`1/${f1} ${sign} 1/${f2} = ${num(top / below)}`] },
          ],
          typed: { unit: "cm", hint: "Don't add the focal lengths. Add the strengths, 1/f, and flip at the end." },
          solution: [`For thin lenses that touch, the strengths add: 1/f = 1/f₁ + 1/f₂.${spread ? " A diverging lens has a negative strength." : ""}`, `1/${f1} ${sign} 1/${f2} = ${top}/${num(below)}.`, `Flip it over: f = ${num(below)} / ${top} = ${num(f)} cm.`],
          sense: spread ? `The pair is weaker than the ${f1} cm lens alone, because the second lens undoes part of its work.` : "That's shorter than either one, because together they bend the light more.",
          proof: () => crossing([...thin(f1), ...thin(spread ? -f2 : f2)], Infinity),
        };
      }
      if (r.chance(0.5)) {
        const [glass, n] = r.pick([["glass", 1.5], ["glass", 1.52], ["heavy glass", 1.7], ["plexiglass", 1.49], ["sapphire", 1.77], ["diamond", 2.42]] as const), [around, m] = r.pick([["water", 1.33], ["water", 1.33], ["alcohol", 1.36], ["glycerin", 1.47], ["cooking oil", 1.47]] as const), f = r.pick([5, 8, 10, 12, 15, 20, 25]);
        const lead = fine(n / m - 1), wet = (f * (n - 1)) / lead;
        if (lead < 0.06) return null;
        return {
          question: `A thin lens made of ${glass} (n = ${n}) has a focal length of ${f} cm in air. ${who} drops it into ${around} (n = ${m}). What is its focal length there, in cm?`,
          right: { value: wet, why: `In air the part of n that counts is ${num(n - 1)}, but in the ${around} it's only ${n} / ${m} − 1 = ${num(lead, 4)}. That makes the lens ${num((n - 1) / lead)} times weaker, so f = ${num(wet)} cm.` },
          wrong: [
            { value: f, why: `The lens is the same. But what bends the light is how much slower it is in the ${glass} than in what's around it, and that has changed.`, mistake: "glass-alone", work: [`Still ${f} cm`] },
            { value: f / m, why: `You let the ${around} help. But it's on both sides and makes the lens stand out less, so the lens gets weaker.`, mistake: "difference-counts", work: [`${f} / ${m} = ${num(f / m)} cm`] },
            { value: f * m, why: `You used only the index of the ${around}. What counts is how much slower light is in the ${glass} than around it, and that shrinks much more.`, mistake: "one-part-only", work: [`${f} × ${m} = ${num(f * m)} cm`] },
          ],
          typed: { unit: "cm", hint: `How many times slower is light in the ${glass} than in the ${around}? Only the part above 1 bends it.` },
          solution: [
            "Ask how many times slower light is in the lens than around it. The part above 1 sets the strength, and the curves stay the same.",
            `In air that part is ${n} − 1 = ${num(n - 1)}.`,
            `In the ${around}, light is ${n} / ${m} = ${num(lead + 1, 5)} times slower in the lens, so the part above 1 is ${num(lead, 4)}.`,
            `The strength drops to ${num(lead, 4)} / ${num(n - 1)} of what it was. The focal length goes the other way, by the same fraction upside down: ${f} × ${num(n - 1)} / ${num(lead, 4)} = ${num(wet)} cm.`,
          ],
          sense: `In a liquid with the same index as the lens, nothing would be left above 1. The lens would do nothing, and you couldn't even see it.`,
          // Give the lens real curves, put it into the liquid, and send a ray through.
          proof: () => { const R = 2 * (n - 1) * f; return crossing([{ x: 0, R, n }, { x: 0, R: -R, n: m }], Infinity, m); },
        };
      }
      const [glass, red, blue] = r.pick([["ordinary glass", 1.51, 1.53], ["heavy glass", 1.61, 1.65], ["heavy glass", 1.72, 1.77], ["plexiglass", 1.485, 1.505], ["diamond", 2.41, 2.45]] as const), f = r.pick([100, 150, 200, 250, 300, 400, 500, 800, 1000]), k = fine((f * (red - 1)) / (blue - 1)), shift = f - k;
      return {
        question: `A thin lens made of ${glass} brings red light together at ${num(f)} mm. Its index is ${red} for red light and ${blue} for blue. How many mm closer to the lens does it bring blue light together?`,
        right: { value: shift, why: `The strength goes as n − 1. So for blue f = ${num(f)} × ${num(red - 1)} / ${num(blue - 1)} = ${num(k, 4)} mm, which is ${num(shift)} mm closer.` },
        wrong: [
          { value: f - fine((f * red) / blue), why: "You compared the whole indexes. Only the part above 1 bends the light, and there the two colors differ much more.", mistake: "difference-counts", work: [`${num(f)} × ${red} / ${blue} = ${num((f * red) / blue, 4)}`, `${num(f)} − ${num((f * red) / blue, 4)} = ${num(f - fine((f * red) / blue))} mm`] },
          { value: k, why: "That's the focal length for blue. The question asks how much closer it is than the one for red.", mistake: "stopped-early", work: [`${num(f)} × ${num(red - 1)} / ${num(blue - 1)} = ${num(k, 4)} mm`] },
          { value: f * (blue - red), why: "You took the difference between the indexes as a fraction of the focal length. You have to compare it with n − 1, not with 1.", mistake: "one-part-only", work: [`${num(f)} × ${num(blue - red)} = ${num(f * (blue - red))} mm`] },
        ],
        typed: { unit: "mm", hint: "The curves are the same for both colors, so 1/f goes as n − 1. What is f for blue?" },
        solution: [
          "The rule is 1/f = (n − 1)(1/R₁ + 1/R₂), and the curves are the same for both colors.",
          `So f × (n − 1) is the same for both: ${num(f)} × ${num(red - 1)} = ${num(f * (red - 1), 4)}.`,
          `For blue f = ${num(f * (red - 1), 4)} / ${num(blue - 1)} = ${num(k, 4)} mm.`,
          `That's ${num(f)} − ${num(k, 4)} = ${num(shift)} mm closer.`,
        ],
        sense: `That's ${num((100 * shift) / f, 2)} percent of the focal length. When red is in focus, blue makes a small halo. Good cameras pair two kinds of glass to undo this.`,
        proof: () => { const R = 2 * (red - 1) * f, meet = (n: number) => crossing([{ x: 0, R, n }, { x: 0, R: -R, n: 1 }], Infinity); return meet(red) - meet(blue); },
      };
    },
  },
  {
    id: "where-is-the-image", name: "Where the image is and how large",
    spot: "There's one lens or one hollow mirror, an object and an image, and you're missing a distance, a focal length or a size.",
    teach: [
      "A lens has a fixed strength, a bit like a fixed paycheck. First it has to undo the spreading of the light that arrives, and whatever is left brings the light together. The spreading costs 1/s, bringing the light together costs 1/s′, and the paycheck is 1/f. So 1/f = 1/s + 1/s′.",
      "Take f = 10 cm. Sunlight arrives with no spreading, so all the strength is left and the light meets at 10 cm. For a lamp at 30 cm, the spreading costs a third of the strength. Two thirds are left, so the light meets at 15 cm. At 20 cm it costs half, and the object and the image are equally far away.",
      "Move the lamp to 10 cm and the spreading uses up everything, so the rays leave parallel. Any closer, and the lens can't pay the bill. The light keeps spreading behind it, only less. That's what a negative s′ means, and it's how you use a magnifying glass.",
      "For the size, follow the ray that goes straight through the middle of the lens. It makes the same angle on both sides, so an image twice as far away as the object is twice as large. The magnification is s′/s. A hollow mirror follows the same rules, with f = R/2.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 15, focalLength: 10 }, sliders: ["objectDistance", "focalLength"] },
      guess: "The object is 15 cm from the lens. Read off where the image is and how large it is. Then put the object at 30 cm, where the image was. Where do you think the image will go?",
      saw: "With the object at 15 cm, the image is at 30 cm and 2 times as large. With the object at 30 cm, it's at 15 cm and half as large. The two trade places, because light can always run its path backward. Now try 11 cm, and the image flies out to 110 cm, 10 times as large.",
    },
    plan: [
      "Write down s, s′ and f, with a question mark for the missing one. For a mirror, f = R/2.",
      "Put them into 1/f = 1/s + 1/s′, all in the same unit.",
      "Solve for the missing fraction, and flip it over.",
      "For the size, image divided by object is s′/s.",
      "Check: beyond f, you get a real image, upside down. Closer than f, you get an upright virtual one.",
    ],
    say: {
      ask: "Why does a camera lens have to move away from the film to take a picture of something close?",
      points: ["Light from something close is spreading faster when it reaches the lens", "The lens is only as strong as before", "More of its strength goes into undoing the spreading, so less is left to bring the light together", "So the light meets farther behind the lens"],
      model: "Light from something close is still spreading fast when it arrives, and the lens can only bend it as much as it always does. More of that bending goes into stopping the spreading, so less is left to bring the light together, and it meets farther back. To get a sharp image on the film, the lens has to move away from it.",
    },
    step: "Finding the image with a pencil",
    before: { lesson: "least-time", what: "why light comes together only where all the paths take the same time" },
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
            { value: image, why: "That would be true for something very far away. Light from close by is still spreading, so it meets beyond the focus.", mistake: "image-at-focus", work: [`f = ${image} cm`] },
            { value: s + image, why: "You added the distances. You have to add one divided by each distance, and that gives 1/f.", mistake: "added-wrong", work: [`${s} + ${image} = ${s + image} cm`] },
            { value: (s + image) / (s * image), why: "That's 1/f, so you still have to flip it over.", mistake: "stopped-early", work: [`1/${s} + 1/${image} = ${num((s + image) / (s * image))}`] },
          ],
          typed: { unit: "cm", hint: "Use 1/f = 1/s + 1/s′, and flip at the end." },
          solution: ["The strength of the lens has to cover both sides: 1/f = 1/s + 1/s′.", `1/${s} + 1/${image} = ${s + image}/${num(s * image)}.`, `Flip it over: f = ${num(s * image)} / ${s + image} = ${f} cm.`],
          sense: `It's shorter than both distances, as it has to be if you get a picture on ${where}.`,
          proof: () => solve((q) => crossing(thin(q), s) - image, f * 0.6, s * 0.98),
        };
        const made = {
          question: `${who} puts ${obj} ${s} cm in front of a lens with a focal length of ${f} cm. How many cm behind the lens does ${where} have to be for a sharp picture?`,
          right: { value: image, why: `1/s′ = 1/${f} − 1/${s} = ${k}/${num(f * s)}. So s′ = ${num(f * s)} / ${k} = ${num(image, 4)} cm.` },
          wrong: [
            { value: f, why: "Only light from very far away meets at the focus. Light from close by is still spreading, so it meets farther back.", mistake: "image-at-focus", work: [`At the focus: ${f} cm`] },
            { value: (f * s) / (s + f), why: "You added 1/s. But the lens has to undo the spreading first, so you subtract 1/s from 1/f.", mistake: "lost-sign", work: [`1/${f} + 1/${s} = ${s + f}/${num(f * s)}`, `s′ = ${num((f * s) / (s + f))} cm`] },
            { value: k, why: "You subtracted the focal length from the distance. That tells you how far the object is beyond the focus, but the rule uses one divided by each length.", mistake: "added-wrong", work: [`${s} − ${f} = ${k} cm`] },
          ],
          typed: { unit: "cm", hint: "Use 1/s′ = 1/f − 1/s, and flip at the end." },
          solution: ["1/f = 1/s + 1/s′, so what's left for the image is 1/s′ = 1/f − 1/s.", `1/${f} − 1/${s} = ${k}/${num(f * s)}.`, `Flip it over: s′ = ${num(f * s)} / ${k} = ${num(image, 4)} cm.`],
          sense: `That's farther than the ${f} cm for light from far away. ${s === 2 * f ? "At twice the focal length, the object and the image are equally far away." : s > 2 * f ? "The picture is smaller than the object." : "The picture is larger than the object."}`,
          proof: () => crossing(thin(f), s),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [f, x, tall, thing, shows, unit] = r.pick([
            [10, r.pick([0.2, 0.25, 0.4, 0.5]), r.pick([2, 2.4, 3]), "A slide", "on the wall", "cm"], [15, r.pick([0.3, 0.5, 0.6, 1]), r.pick([1.5, 2, 2.5]), "The small screen inside a projector", "on the wall", "cm"],
            [20, r.pick([40, 60, 80, 180]), r.pick([6, 9, 12, 15]), "A candle", "on a card", "cm"], [5, r.pick([10, 15, 20, 45]), r.pick([4, 6, 8]), "A small figure", "on a camera's sensor", "cm"], [12, r.pick([3, 4, 6, 8]), r.pick([1, 1.5, 2]), "A stamp", "on a sheet of paper", "cm"],
          ] as const), s = Number((f + x).toFixed(3)), m = f / x, size = m * tall;
          return {
            question: `${thing} is ${num(tall)} cm tall and stands ${num(s)} cm in front of a lens with f = ${f} cm. How tall is its sharp picture ${shows}, in ${unit}?`,
            right: { value: size, why: `It's x = ${num(s)} − ${f} = ${num(x)} cm beyond the focus, so the picture is f/x = ${f} / ${num(x)} = ${num(m)} times as large: ${num(size)} cm.` },
            wrong: [
              { value: (tall * f) / s, why: `You divided by the distance from the lens. In f/x, the x is measured from the focus, which is ${num(x)} cm away.`, mistake: "wrong-zero", work: [`${f} / ${num(s)} = ${num(f / s, 4)}`, `${num(f / s, 4)} × ${num(tall)} = ${num(fine(f / s) * tall)} cm`] },
              { value: tall / m, why: `The fraction is upside down. ${m > 1 ? "This close to the focus, the picture has to be larger than the object." : "This far from the lens, the picture has to be smaller than the object."}`, mistake: "upside-down", work: [`${num(x)} / ${f} = ${num(x / f, 4)}`, `${num(x / f, 4)} × ${num(tall)} = ${num((x / f) * tall)} cm`] },
              { value: m, why: "That's how many times as large the picture is. Now multiply the height by it.", mistake: "stopped-early", work: [`${f} / ${num(x)} = ${num(m)}`] },
            ],
            typed: { unit: "cm", hint: "How far beyond the focus is it? If you call that x, the picture is f/x times as large." },
            solution: [`Measure from the focus: x = ${num(s)} − ${f} = ${num(x)} cm.`, `The magnification is f/x = ${f} / ${num(x)} = ${num(m, 4)}.`, `The picture is ${num(m, 4)} × ${num(tall)} = ${num(size)} cm tall, and upside down.`],
            sense: `Check it the other way. The image is at s′ = f + f²/x = ${num(f + (f * f) / x)} cm, and s′/s = ${num((f + (f * f) / x) / s)}, the same magnification.`,
            proof: () => (tall * crossing(thin(f), s)) / s,
          };
        }
        const f = r.pick([5, 6, 8, 10, 12, 15, 20]), s = Math.round(f * r.pick([0.4, 0.5, 0.6, 0.75, 0.8]) * 2) / 2, gap = f - s, seems = (f * s) / gap, m = f / gap, what = r.pick(["a stamp", "an ant", "a splinter", "the fine print of a contract", "a beetle", "a banknote"]), size = r.chance(0.5);
          return {
            question: `${who} looks at ${what} through a magnifying glass with f = ${f} cm, held ${num(s)} cm above it. ${size ? "How many times as large as the object is the image?" : "How many cm behind the glass does the large image seem to be?"}`,
            right: size
              ? { value: m, why: `s′ = −${num(seems, 4)} cm, and s′/s without the sign is ${num(seems, 4)} / ${num(s)} = ${num(m)}.` }
              : { value: seems, why: `1/s′ = 1/${f} − 1/${num(s)} = −${num(gap)}/${num(f * s)}. So it seems to be ${num(f * s)} / ${num(gap)} = ${num(seems, 4)} cm away, on the same side as the object.` },
            wrong: size
              ? [
                  { value: f / s, why: `You compared ${f} with ${num(s)}. In f/x, the x is measured from the focus, which is ${num(gap)} cm away.`, mistake: "wrong-zero", work: [`${f} / ${num(s)} = ${num(f / s)}`] },
                  { value: seems, why: "That's where the image seems to be, in cm. Now compare it with the distance of the object.", mistake: "stopped-early", work: [`${num(f * s)} / ${num(gap)} = ${num(seems, 4)} cm`] },
                  { value: f / (f + s), why: "You added where you needed the difference. A magnifying glass can't give you an image smaller than the object.", mistake: "lost-sign", work: [`${f} / (${f} + ${num(s)}) = ${num(f / (f + s))}`] },
                ]
              : [
                  { value: (f * s) / (f + s), why: "You added 1/s. But the lens has to undo the spreading first, so you subtract 1/s from 1/f. Here that leaves less than nothing.", mistake: "lost-sign", work: [`1/${f} + 1/${num(s)} = ${num(f + s)}/${num(f * s)}`, `s′ = ${num((f * s) / (f + s))} cm`] },
                  { value: f, why: "The focus is where light from far away meets. Light from something this close doesn't meet behind the lens at all.", mistake: "image-at-focus", work: [`At the focus: ${f} cm`] },
                  { value: s, why: "That's where the object itself is. The image is farther away, and that's how it can be so large.", mistake: "one-part-only", work: [`${num(s)} cm, the true distance`] },
                ],
            typed: { unit: size ? "times" : "cm", hint: size ? "First get s′ from 1/s′ = 1/f − 1/s. It comes out negative. Then compare its size with s." : "Use 1/s′ = 1/f − 1/s. It comes out negative. What does that tell you?" },
            solution: [
              `1/s′ = 1/f − 1/s = 1/${f} − 1/${num(s)} = −${num(gap)}/${num(f * s)}.`,
              `So s′ = −${num(f * s)} / ${num(gap)} = −${num(seems, 4)} cm. The minus says that the light only seems to come from there, on the object's side.`,
              size ? `The magnification is ${num(seems, 4)} / ${num(s)} = ${num(m)}, and the image is upright.` : `The image seems to be ${num(seems, 4)} cm behind the glass, and it's ${num(m)} times as large as the object.`,
            ],
            sense: `If you hold the glass almost ${f} cm away, the image moves far back and gets very large. Beyond ${f} cm it blurs.`,
            proof: () => (size ? -crossing(thin(f), s) / s : -crossing(thin(f), s)),
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([35, 50, 85, 100, 200]), x = f * r.pick([5, 8, 10, 15, 20, 25, 30]), s = f + x, out = (f * f) / x, thing = r.pick(["a flower", "a cup", "a face", "a bird", "a toy car"]);
        return {
          question: `A camera lens with f = ${f} mm is set for things very far away. Now ${who} takes a picture of ${thing} ${num(s)} mm in front of the lens. How many mm does the lens have to move away from the sensor?`,
          right: { value: out, why: `x x′ = f², with x = ${num(s)} − ${f} = ${num(x)} mm. So x′ = ${num(f * f)} / ${num(x)} = ${num(out)} mm beyond the focus.` },
          wrong: [
            { value: f + out, why: `That's the whole distance from the lens to the sensor. It was already ${f} mm, so the lens only moves by the rest.`, mistake: "wrong-zero", work: [`${f} + ${num(out)} = ${num(f + out)} mm`] },
            { value: (f * f) / s, why: `In x x′ = f², the x is measured from the focus in front of the lens, not from the lens itself.`, mistake: "wrong-zero", work: [`${num(f * f)} / ${num(s)} = ${num((f * f) / s)} mm`] },
            { value: x / f, why: `That's f/x upside down, which tells you how many times smaller the picture is. It isn't a length.`, mistake: "stopped-early", work: [`${num(x)} / ${f} = ${num(x / f)}`] },
          ].filter((w) => Math.abs(w.value - out) > 0.08 * out),
          typed: { unit: "mm", hint: "For things far away, the sensor is at the focus. How far beyond it is the image now? Use x x′ = f²." },
          solution: ["When the lens is set for far away, the sensor is at the focus, a distance f behind the lens.", `The image of something close is x′ beyond that, and x x′ = f². Here x is how far the object is beyond the front focus: ${num(s)} − ${f} = ${num(x)} mm.`, `x′ = ${f}² / ${num(x)} = ${num(f * f)} / ${num(x)} = ${num(out)} mm.`],
          sense: `${out < 10 ? `It's only ${num(out)} mm, but without it the picture would be blurred.` : "That's a long way. For pictures this close, people put a ring between the camera and its lens."} The closer the object, the farther out the lens has to go.`,
          proof: () => crossing(thin(f), s) - crossing(thin(f), Infinity),
        };
      }
      if (kind === 1) {
        const R = r.pick([40, 48, 60, 80, 100, 120]), f = R / 2, close = r.chance(0.55), s = Math.round(f * (close ? r.pick([0.4, 0.5, 0.6, 0.75]) : r.pick([1.25, 1.5, 3, 4]))), gap = Math.abs(f - s), image = (f * s) / gap, m = f / gap, size = r.chance(0.5);
        // Nobody holds the face closer than about 15 cm.
        const [mirror, thing] = close && s >= 15 ? r.pick([["A shaving mirror", "the face"], ["A makeup mirror", "the face"]] as const) : close ? r.pick([["A hollow mirror", "a coin"], ["A hollow mirror", "a stamp"]] as const) : r.pick([["A hollow mirror", "a candle"], ["A hollow mirror", "a small lamp"]] as const);
        return {
          question: `${mirror} is part of a sphere with a radius of ${R} cm, seen from the hollow side. ${capital(thing)} is ${s} cm in front of it. ${size ? `How many times as large as ${thing.replace(/^a /, "the ")} is the image?` : close ? "How many cm behind the mirror does the image seem to be?" : "How many cm in front of the mirror does the image show up on a card?"}`,
          right: { value: size ? m : image, why: `f = ${R} / 2 = ${f} cm. 1/s′ = 1/${f} − 1/${s} = ${close ? "−" : ""}${gap}/${num(f * s)}, so s′ = ${close ? "−" : ""}${num(image, 4)} cm${size ? `, and the size is ${num(image, 4)} / ${s} = ${num(m)}` : ""}.` },
          wrong: [
            ...(R !== s ? [{ value: size ? R / Math.abs(R - s) : (R * s) / Math.abs(R - s), why: `You used the radius as the focal length. A hollow mirror brings sunlight together at half the radius, ${f} cm.`, mistake: "one-part-only", work: [`1/${R} − 1/${s} = ${s < R ? "−" : ""}${Math.abs(R - s)}/${num(R * s)}`, size ? `Magnification ${num(R / Math.abs(R - s))}` : `${num((R * s) / Math.abs(R - s))} cm`] }] : []),
            { value: size ? f / (f + s) : (f * s) / (f + s), why: "You added 1/s. But the mirror has to undo the spreading of the light first, so you subtract 1/s from 1/f.", mistake: "lost-sign", work: [`1/${f} + 1/${s} = ${f + s}/${num(f * s)}`, size ? `Magnification ${num(f / (f + s))}` : `${num((f * s) / (f + s))} cm`] },
            size ? { value: image, why: "That's how far away the image is, in cm. Divide it by the distance of the object.", mistake: "stopped-early", work: [`${num(f * s)} / ${gap} = ${num(image, 4)} cm`] } : { value: f, why: "That's where light from very far away meets, but this object is close.", mistake: "image-at-focus", work: [`${R} / 2 = ${f} cm`] },
          ],
          typed: { unit: size ? "times" : "cm", hint: "A hollow mirror works like a lens with f = R/2. Both distances are measured from the mirror." },
          solution: [
            `A hollow mirror has f = R/2 = ${f} cm, and from there it follows the same rule as a lens.`,
            `1/s′ = 1/${f} − 1/${s} = ${close ? "−" : ""}${gap}/${num(f * s)}, so s′ = ${close ? "−" : ""}${num(f * s)} / ${gap} = ${close ? "−" : ""}${num(image, 4)} cm.`,
            close ? "The minus says that the light only seems to come from there, behind the mirror." : "It's positive, so the light really does meet there, in front of the mirror.",
            ...(size ? [`The size is ${num(image, 4)} / ${s} = ${num(m)} times.`] : []),
          ],
          sense: close ? `Closer than ${f} cm, you see yourself upright and magnified. Farther than ${f} cm, you'd be upside down.` : "The image is upside down and in front of the mirror, so you can catch it on a card.",
          // Follow a ray: it meets the mirror at a small height, where the mirror leans by h/R, and leaves at the matching angle.
          proof: () => { const h = R * 1e-4, lean = Math.asin(h / R), back = h / Math.tan(2 * lean - Math.atan(h / (s - (h * h) / (2 * R)))); return size ? Math.abs(back) / s : Math.abs(back); },
        };
      }
      const f = r.pick([10, 12, 15, 16, 18, 20, 24]), far = r.pick([1.25, 1.5, 2, 2.5, 3, 4]), nearer = f + f / far, large = f + f * far, all = nearer + large, m = far;
      if (!Number.isInteger(nearer * 2) || !Number.isInteger(large * 2)) return null;
      return {
        question: `A candle and a wall are ${num(all)} cm apart. ${who} moves a lens with f = ${f} cm between them and finds two places where the picture on the wall is sharp. One gives a larger picture than the other. How far from the candle is that place, in cm?`,
        right: { value: nearer, why: `s + s′ = ${num(all)} and 1/s + 1/s′ = 1/${f}. Both are true for ${num(nearer)} and ${num(large)}. The picture is larger when the lens is closer to the candle, at ${num(nearer)} cm.` },
        wrong: [
          { value: large, why: "The picture is sharp there too, but smaller. The magnification is s′/s, so the lens should be closer to the candle than to the wall.", mistake: "upside-down", work: [`${num(nearer)} / ${num(large)} = ${num(nearer / large)} times as large`] },
          { value: all / 2, why: "In the middle both distances are equal, and that's only sharp when each of them is 2 f.", mistake: "rule-out-of-place", work: [`${num(all)} / 2 = ${num(all / 2)} cm`] },
          { value: f, why: "With the candle at the focus, the rays leave parallel and never meet.", mistake: "image-at-focus", work: [`One focal length: ${f} cm`] },
        ],
        typed: { unit: "cm", hint: "Call the distance s. The rest of the gap, behind the lens, is s′. Put both into the lens formula, or use x x′ = f²." },
        solution: [
          "Measure from the two focal points. The candle is x beyond one, the wall is x′ beyond the other, and x x′ = f².",
          `Together x + x′ = ${num(all)} − 2 × ${f} = ${num(all - 2 * f)} cm, and x x′ = ${f}² = ${f * f}.`,
          `We need two numbers with this sum and this product, and ${num(f / far)} and ${num(f * far)} work: ${num(f / far)} + ${num(f * far)} = ${num(f / far + f * far)}, and ${num(f / far)} × ${num(f * far)} = ${f * f}.`,
          `So the lens is ${f} + ${num(f / far)} = ${num(nearer)} cm or ${f} + ${num(f * far)} = ${num(large)} cm from the candle.`,
          `The magnification is s′/s. It's larger when the lens is ${num(nearer)} cm from the candle: ${num(large)} / ${num(nearer)} = ${num(m)} times.`,
        ],
        sense: "Both places use the same light paths, once forward and once backward. The candle and the wall trade roles.",
        proof: () => solve((q) => q + crossing(thin(f), q) - all, f * 1.02, 2 * f - 1e-6),
      };
    },
  },
  {
    id: "one-after-another", name: "The image of one is the object of the next",
    spot: "There are two lenses with a gap between them, as in a telescope, a microscope, or a camera with several lenses.",
    teach: [
      "Light has no memory. When it leaves an image and spreads out again, the next lens can't tell whether it comes from a real object or from an image. So treat the image as an object standing there, and forget the first lens.",
      "Say a lamp is 15 cm in front of a lens with f = 10 cm. The image is 30 cm behind it. A second lens stands 50 cm behind the first, so from there the image is 50 − 30 = 20 cm away. Now you have an ordinary problem with s = 20 cm.",
      "What if the second lens is only 20 cm behind the first? Then it catches the light before it has met. The point where it would have met is 10 cm behind the second lens. The light arrives already coming together instead of spreading, so the lens has less to do, not more. That's why s counts as −10 cm.",
      "Magnifications multiply. If the first lens makes it twice as large and the second three times, you get six times. And each real image flips the picture once, so two of them make it upright again.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 15, focalLength: 10 }, sliders: ["objectDistance", "focalLength"] },
      guess: "You can work out a chain with one lens on the screen. The first lens has f = 10 cm and the object is at 15 cm. Read off the image. The second lens has f = 15 cm and stands 50 cm behind the first. What object distance do you have to set for it, and where will the final image be?",
      saw: "The first image is at 30 cm. From the second lens that's 50 − 30 = 20 cm, so you set 20 cm and f = 15 cm. The final image is 60 cm behind the second lens and 3 times as large as the first image. That one was already 2 times as large as the object, so altogether it's 6 times.",
    },
    plan: [
      "Do the first lens alone, as if the second one weren't there.",
      "Mark its image on a line and measure it from the second lens: the gap minus s′.",
      "Is the image already behind the second lens? Then this distance is negative.",
      "Do the second lens alone, with its own focal length.",
      "For the size, multiply the two magnifications.",
    ],
    say: {
      ask: "How does a telescope with only two lenses make the Moon look large?",
      points: ["The first lens makes a small real image of the Moon inside the tube", "That image is tiny, but it's right in front of you", "The second lens is a magnifying glass for looking at it", "A longer first focal length and a shorter second one make it look larger"],
      model: "The first lens makes a small real image of the Moon inside the tube. It's tiny, but it's only a few centimeters from my eye instead of 400,000 km. The second lens is a magnifying glass that lets me look at that image from very close up, so the Moon fills much more of my view. A longer focal length in front makes the image larger, and a shorter one at the eye lets me get closer to it.",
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
          question: `A first lens makes a sharp image ${first} cm behind it. A second lens, with f = ${f2} cm, stands ${gap} cm behind the first. How far behind the second lens is the final image, in cm?`,
          right: { value: last, why: `From the second lens, the first image is ${gap} − ${first} = ${s2} cm away. Then 1/${f2} − 1/${s2} = 1/${last}, so the final image is at ${last} cm.` },
          wrong: [
            ...(first > f2 ? [{ value: (f2 * first) / (first - f2), why: `You used the ${first} cm, but that's measured from the first lens. From the second lens, this image is ${s2} cm away.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${first} = ${first - f2}/${f2 * first}`, `${num((f2 * first) / (first - f2))} cm`] }] : []),
            { value: (f2 * gap) / (gap - f2), why: `You used the gap between the lenses. But the object for the second lens is the first image, and that's ${first} cm closer to it.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${gap} = ${gap - f2}/${num(f2 * gap)}`, `${num((f2 * gap) / (gap - f2))} cm`] },
            { value: s2, why: "That's how far the first image is in front of the second lens. Now use this lens.", mistake: "stopped-early", work: [`${gap} − ${first} = ${s2} cm`] },
            { value: f2, why: "Only light from very far away meets at the focus, and the first image is close.", mistake: "image-at-focus", work: [`At its focus: ${f2} cm`] },
          ],
          typed: { unit: "cm", hint: "Treat the first image as an object standing there. How far is it from the second lens?" },
          solution: [`The first image is ${first} cm behind the first lens, and the second lens is ${gap} cm behind the first. So the image is ${gap} − ${first} = ${s2} cm in front of the second lens.`, `Now forget the first lens: 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}.`, `s′ = ${f2 * s2} / ${s2 - f2} = ${last} cm.`],
          sense: `If you put a real lamp where the first image is, the second lens would do exactly the same with its light.`,
          proof: () => crossing(thin(f2), s2),
        };
      }
      if (level === 2 || r.chance(0.4)) {
        const [s1, f1, i1] = r.pick(FIT.filter((q) => q[2] <= 45)), [s2, f2, last] = r.pick(FIT.filter((q) => q[0] <= 45)), gap = i1 + s2, total = (i1 / s1) * (last / s2);
        if (level === 3) {
          const a = i1 / s1, b = last / s2, tall = r.pick([0.5, 1, 1.5, 2]);
          if (a === 1 || b === 1 || total === 1) return null;
          return {
            question: `A bright arrow ${tall} cm tall stands ${s1} cm in front of a lens with f = ${f1} cm. A second lens, with f = ${f2} cm, stands ${gap} cm behind the first and makes a sharp picture on a wall. How tall is that picture, in cm?`,
            right: { value: total * tall, why: `The first image is ${i1} / ${s1} = ${num(a)} times as large, and the second lens makes that ${last} / ${s2} = ${num(b)} times as large. Together that's ${num(total)} times, or ${num(total * tall)} cm.` },
            wrong: [
              { value: a * tall, why: "That's the first image. The second lens changes the size again.", mistake: "one-part-only", work: [`${i1} / ${s1} × ${tall} = ${num(a * tall)} cm`] },
              { value: b * tall, why: "You left out what the first lens does. The second one starts with an image that already has a different size.", mistake: "one-part-only", work: [`${last} / ${s2} × ${tall} = ${num(b * tall)} cm`] },
              { value: (a + b) * tall, why: "You added the two magnifications. But the second lens magnifies what the first one made, so they multiply.", mistake: "added-wrong", work: [`${num(a, 4)} + ${num(b, 4)} = ${num(fine(a) + fine(b))}`, `${num(fine(a) + fine(b))} × ${tall} = ${num((a + b) * tall)} cm`] },
            ],
            typed: { unit: "cm", hint: "Each lens has its own magnification, s′/s. What does the second one do to a picture that the first has already changed?" },
            solution: [
              `For the first lens, 1/s′ = 1/${f1} − 1/${s1} = ${s1 - f1}/${num(f1 * s1)}, so the image is ${i1} cm behind it and ${i1} / ${s1} = ${num(a)} times as large.`,
              `That image is ${gap} − ${i1} = ${s2} cm in front of the second lens.`,
              `For the second lens, 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}, so the picture is ${last} cm behind it and ${last} / ${s2} = ${num(b)} times as large as the first image.`,
              `Altogether that's ${i1} / ${s1} × ${last} / ${s2} = ${num(total)} times, so the picture is ${num(total)} × ${tall} = ${num(shown(total) * tall)} cm tall.`,
            ],
            sense: "Each lens flips the picture once, so after two of them it's upright again.",
            proof: () => (tall * crossing(thin(f1), s1) * crossing([...thin(f1), ...thin(f2, gap)], s1)) / s1 / (gap - crossing(thin(f1), s1)),
          };
        }
        return {
          question: `A lamp stands ${s1} cm in front of a lens with f = ${f1} cm. A second lens, with f = ${f2} cm, stands ${gap} cm behind the first. How far behind the second lens is the final image, in cm?`,
          right: { value: last, why: `The first image is ${i1} cm behind the first lens, so it's ${gap} − ${i1} = ${s2} cm in front of the second. Then 1/${f2} − 1/${s2} = 1/${last}.` },
          wrong: [
            { value: i1, why: "That's the image from the first lens alone. Its light goes on through the second one.", mistake: "one-part-only", work: [`1/${f1} − 1/${s1} = 1/${i1}`] },
            { value: s2, why: "That's how far the first image is in front of the second lens. You need one more step.", mistake: "stopped-early", work: [`${gap} − ${i1} = ${s2} cm`] },
            { value: (f2 * gap) / (gap - f2), why: `You used the gap between the lenses. But the object for the second lens is the first image, and that's ${s2} cm away.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${gap} = ${gap - f2}/${num(f2 * gap)}`, `${num((f2 * gap) / (gap - f2))} cm`] },
            ...(i1 > f2 ? [{ value: (f2 * i1) / (i1 - f2), why: `You used ${i1} cm, but that's measured from the first lens, not from the second.`, mistake: "wrong-zero", work: [`1/${f2} − 1/${i1} = ${i1 - f2}/${f2 * i1}`, `${num((f2 * i1) / (i1 - f2))} cm`] }] : []),
          ],
          typed: { unit: "cm", hint: "Where does the first lens put its image? And how far is that from the second lens?" },
          solution: [`For the first lens alone, 1/s′ = 1/${f1} − 1/${s1} = ${s1 - f1}/${num(f1 * s1)}, so s′ = ${i1} cm.`, `The second lens is ${gap} cm behind the first, so this image is ${gap} − ${i1} = ${s2} cm in front of it.`, `For the second lens alone, 1/s′ = 1/${f2} − 1/${s2} = ${s2 - f2}/${f2 * s2}, so s′ = ${last} cm.`],
          sense: "The picture was flipped twice, so it's upright again.",
          proof: () => crossing([...thin(f1), ...thin(f2, gap)], s1),
        };
      }
      const f1 = r.pick([20, 25, 30, 40, 50, 60]), rest = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), f2 = r.pick([5, 8, 10, 12, 15, 20, 24, 30]), gap = f1 - rest, last = (f2 * rest) / (f2 + rest);
      if (gap < 5) return null;
      return {
        question: `Sunlight falls on a lens with f = ${f1} cm. ${who} holds a second lens, with f = ${f2} cm, ${gap} cm behind it, before the light has come together. How far behind the second lens does the light meet now, in cm?`,
        right: { value: last, why: `Without the second lens, the light would meet ${f1} − ${gap} = ${rest} cm behind it. So s = −${rest}, and 1/s′ = 1/${f2} + 1/${rest} = ${f2 + rest}/${f2 * rest}. That gives ${num(last)} cm.` },
        wrong: [
          { value: rest, why: "That's where the light would meet without the second lens, but this lens bends it again.", mistake: "one-part-only", work: [`${f1} − ${gap} = ${rest} cm`] },
          ...(rest === f2 ? [] : [{ value: (f2 * rest) / Math.abs(rest - f2), why: `The light arrives already coming together. So the ${rest} cm count as negative, and their share gets added.`, mistake: "lost-sign", work: [`1/${f2} − 1/${rest} = ${rest < f2 ? "−" : ""}${Math.abs(rest - f2)}/${f2 * rest}`, `${num((f2 * rest) / Math.abs(rest - f2))} cm`] }]),
          { value: f2, why: "That would be true for light straight from the Sun. The first lens has already bent this light.", mistake: "image-at-focus", work: [`At its focus: ${f2} cm`] },
        ],
        typed: { unit: "cm", hint: "Where would the light meet without the second lens? That point is behind the second lens, so its distance counts as negative." },
        solution: [
          `The first lens alone would bring the sunlight together ${f1} cm behind it.`,
          `That's ${f1} − ${gap} = ${rest} cm behind the second lens. The light is heading for this point, not coming from it, so s = −${rest} cm.`,
          `1/s′ = 1/${f2} − 1/(−${rest}) = 1/${f2} + 1/${rest} = ${f2 + rest}/${f2 * rest}.`,
          `s′ = ${f2 * rest} / ${f2 + rest} = ${num(last)} cm.`,
        ],
        sense: `It's closer than ${rest} cm and closer than ${f2} cm, because now both lenses pull the light together.`,
        proof: () => crossing([...thin(f1), ...thin(f2, gap)], Infinity),
      };
    },
  },
  {
    id: "what-an-image-is", name: "What an image really is", concept: true,
    spot: "A lens is covered, broken or dirty, a screen is moved or taken away, or you're asked whether there's really light where an image is.",
    teach: [
      "Imagine a village where every house has a lamp in its own color. The light of each lamp goes everywhere, and some of it lands on every spot of your lens. So every spot of the lens gets light from the whole village. What the lens adds is order: all the light from one lamp goes to one point behind it, no matter where it came through.",
      "Now cut away half the lens. Each lamp still sends light through the other half, to the same point as before. So all the points are still there, and each has lost half its light. That's why a covered lens gives you a whole picture, only dimmer.",
      "This only works at one distance, where the rays from each lamp cross. That's a real image. There's light there, and paper will show it, but the image doesn't need paper to exist. Take the paper away, and the rays go on and can enter your eye.",
      "If the rays are still spreading behind the lens, they never cross. You can only trace them back to a point they seem to come from, and that's what your eye does. This is a virtual image, and nothing is really there.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 5, focalLength: 10 }, sliders: ["objectDistance", "diverging"] },
      guess: "The object is 5 cm in front of a lens with f = 10 cm. Which side is the image on, and would a sheet of paper show it? Now move the object back until you could catch the image on paper. Where does it change?",
      saw: "With the object at 5 cm, the image is 10 cm from the lens on the object's side, upright and 2 times as large. No light meets there. At exactly 10 cm there's no image. From 10.5 cm on it's real and upside down, on the far side. The diverging lens never gives you a real one, wherever you put the object.",
    },
    plan: [
      "Pick one point of the object and follow its light through the whole lens.",
      "Do its rays cross behind the lens? Then it's a real image, and paper there will show it.",
      "Do they keep spreading? Then it's a virtual image, and only an eye or a camera can use it.",
      "With a covered or broken lens, every point loses some of its rays. So all the points stay, but they get dimmer.",
    ],
    say: {
      ask: "There's a big scratch across your camera lens. Why isn't there a scratch on your photos?",
      points: ["Every point of the scene sends light through the whole lens", "The scratch blocks a small part of that light for every point", "So each point of the picture gets a little less light", "Only things at the right distance are in focus, and the scratch is much too close"],
      model: "Every point of the scene sends light through the whole lens, and all of it goes to one point of the picture. The scratch blocks a small part of that light, but it does so for every point. So the photo only gets a tiny bit darker, or a little hazy. The scratch itself is right on the lens, far too close to be in focus.",
    },
    step: "Images that are not there",
    make: fromCases({
      1: [
        (r) => {
          const [device, cover, scene] = r.pick([["a camera", "the lower half of the lens with a finger", "a mountain"], ["a projector", "the left half of the lens with a card", "a map"], ["a telescope", "half of the front lens with a hand", "the Moon"], ["a camera", "the upper half of the lens with black tape", "a house"], ["a slide projector", "the right half of the lens with a book", "a castle"]] as const);
          return {
            question: `The lens of ${device} makes a sharp picture of ${scene}. Now you cover ${cover}. What happens to the picture?`,
            right: ["It stays whole and gets dimmer", "Light from every point goes through the whole lens. For each point, half the light still gets through, and it goes to the same place as before."],
            wrong: [["Half of it disappears, on the side that's covered", "That would happen at a window. But every part of a lens gets light from the whole scene.", "cover-cuts-image"], ["The other half disappears, because the picture is upside down", "It is upside down, but no part of the lens belongs to just one part of the picture.", "cover-cuts-image"]],
            solution: [`Follow the light from a single point of ${scene.replace(/^an? /, "the ")}. It falls on the whole lens.`, "Every part of the lens sends it to the same point of the picture.", "Half of those paths are blocked. The other half still gets there, so the point is still in the picture, only half as bright.", "That's true for every point, so the picture is whole."],
            sense: "Every camera does this on purpose. In bright light, a ring closes over the outer part of the lens, and no part of the photo goes missing.",
            because: "Cover the other half instead, and you get the same whole picture again. If each half had made its own part, the two pictures would have to be different.",
          };
        },
        (r) => {
          const [tool, thing, cm] = r.pick([["a magnifying glass", "a stamp", 25], ["a magnifying glass", "an ant", 30], ["a magnifying glass", "a splinter in a finger", 20], ["a strong pair of reading glasses", "the small print on a box", 60]] as const);
          return {
            question: `Through ${tool} you see ${thing} large and upright, and it seems to be ${cm} cm behind the glass. You put white paper exactly there. What does the paper show?`,
            right: ["Nothing at all", "The rays are still spreading when they come out of the glass, so they never cross. They only look as if they came from that place."],
            wrong: [["The same large picture you saw", "You saw it because your eye traces the rays straight back. No light was ever at that place.", "seen-means-there"], ["Half of the picture, because the paper covers the rest", "The paper isn't covering anything. None of the light for this image is there at all.", "cover-cuts-image"]],
            solution: ["Follow the rays. They go from the object up through the glass and toward your eye.", "The object is closer than the focal length, so they're still spreading when they leave the glass.", "They don't cross anywhere. Traced back, they seem to come from a point behind the glass, and that's where your eye sees the picture.", "Paper only shows light that lands on it, and here there isn't any."],
            sense: "It's like your own face behind the bathroom mirror. Nobody will ever find it in the wall.",
            because: `Look at the paper from the side, without the glass. If there were a real picture on it, everybody in the room could see it, but it's just white paper.`,
          };
        },
        (r) => {
          const [device, scene] = r.pick([["A projector", "a film"], ["A slide projector", "a holiday slide"], ["A lens on a stand", "a candle"]] as const);
          return {
            question: `${device} throws a sharp picture of ${scene} onto a white screen. Someone takes the screen away and leaves everything else alone. What happens to the image?`,
            right: ["It's still there in the air, because the rays cross at the same place", "A real image doesn't need a screen. The screen only scatters the light, so that people all around can see it."],
            wrong: [["It's gone, because the image was on the screen", "The screen didn't make it, the lens did. Hold up a sheet of paper there, and it's back right away.", "seen-means-there"], ["It moves back to the focus of the lens, where light always meets", "Its place depends on the lens and on how far away the object is, and neither has changed.", "image-at-focus"]],
            solution: ["The lens brings the light from each point together at one place. The screen has nothing to do with that.", "The screen catches this light and scatters it in all directions, so that everyone can see it.", "Without the screen, the rays cross and go on. If you stand beyond that place and look toward the lens, you see the image hanging in the air. Try it with a candle and a magnifying glass, but never with a bright projector."],
            sense: "Fog or dust in the air works like a screen too. That's how people project pictures onto mist.",
            because: "If you put a sensor or a film there, it would still get a sharp photo. The light can't know whether there was a screen there before.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), dirt = r.pick(["there's a fly on the camera lens", "there's a speck of dirt on the camera lens", "there's a small sticker on the camera lens"]);
          return {
            question: `${who} takes a photo of a street and doesn't notice that ${dirt}. What does the photo look like?`,
            right: ["The whole street is there, just a little darker or paler", "The spot takes a little light away from every point of the street. It's far too close to the lens to be in focus itself."],
            wrong: [["There's a black spot in the photo", "That would happen if each part of the lens made its own part of the photo. But every part makes the whole photo.", "cover-cuts-image"], ["The spot shows up upside down on the other side of the photo", "The things a lens shows sharply are far in front of it. Light from something on the lens itself doesn't come together at any one point of the photo.", "cover-cuts-image"]],
            solution: ["Take one window in the street. Its light falls on the whole lens.", "The spot stops a small part of it. The rest still goes to the right place on the sensor.", "The same is true for every point. So nothing is missing, and everything is just a touch darker."],
            sense: "Dirt on the sensor itself is different. There every spot does belong to one point of the photo, so you see each speck.",
            because: "Move the spot to another place on the lens, and the photo stays the same. So a place on the lens can't stand for a place in the photo.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), half = r.pick(["the outer part of the lens, half of its area", "the outer part of the lens and leaves only half its area open"]);
          return {
            question: `In bright light, a camera closes a ring over ${half}. ${who} expects the photo to show less of the landscape at its edges. What really happens?`,
            right: ["It shows just as much, with half the light, and things in front and behind get sharper", "The middle of the lens also gets light from the whole landscape. With the edge closed, the cones of light behind the lens are thinner."],
            wrong: [["The edges of the landscape are missing, because the edge of the lens no longer gets any light", "The edge of the lens doesn't make the edge of the photo. Every part of the lens makes all of it.", "cover-cuts-image"], ["The photo gets smaller but stays as bright", "The size depends on the distances and the focal length, and neither has changed. What's missing is light.", "one-part-only"]],
            solution: ["Every point of the landscape sends light to the whole lens, including the middle.", "So the middle makes the whole photo by itself, with less light.", "If something isn't at the right distance, its rays cross in front of the sensor or behind it, and it leaves a round blur.", "A thinner cone leaves a smaller blur, so more of the scene looks sharp."],
            sense: "Your own eye does the same. In bright light the pupil is small, and you see well both near and far.",
            because: "In the extreme case only a tiny hole is left. That's a pinhole camera, and it still shows the whole landscape.",
          };
        },
        (r) => {
          const [what, size] = r.pick([["a candle", "smaller"], ["a window", "smaller"], ["a lamp", "smaller"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} looks at ${what} through a nearsighted friend's glasses, held at arm's length. It looks upright and ${size}. Can ${who} catch this image on paper?`,
            right: ["No, wherever the paper is held", "A lens like this spreads the light. The rays never cross behind it, so there's no real image anywhere."],
            wrong: [["Yes, where the small image seems to be", "The rays only seem to come from there. A diverging lens sends them apart, not together.", "seen-means-there"], ["Yes, one focal length behind the glasses", "The focal length of a lens like this is negative. The rays behind it spread as if they came from a point in front of it.", "lost-sign"]],
            solution: ["The glasses are thinner in the middle than at the edge, and a lens like that has a negative focal length.", "Put that into 1/s′ = 1/f − 1/s. Both terms are negative, so s′ is negative at every distance.", "A negative s′ means that the light only seems to come from there. So the paper stays white everywhere."],
            sense: "Hold these glasses in the sun above the ground. You'll see a shadow with a bright rim, but never a bright spot.",
            because: "Light from a lamp is already spreading when it arrives, and this lens spreads it even more. If you push something apart twice, it can't come together.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [front, depth] = r.pick([["1 m", "2 m"], ["1.5 m", "3 m"], ["2 m", "4 m"]] as const);
          return {
            question: `${who} stands ${front} in front of a flat mirror and photographs the image in it. There's no light behind the mirror, where the image seems to be. Can the photo be sharp?`,
            right: [`Yes, if the camera is focused at ${depth}`, "The rays reach the camera just as if they came from a person that far away. The camera's lens brings them together on the sensor."],
            wrong: [["No, because you can't photograph a virtual image", "Paper would show nothing where the image seems to be. But a camera has its own lens, and that makes a real image out of spreading light.", "seen-means-there"], [`Yes, if the camera is focused at ${front}, the distance of the glass`, "The glass is that far away, but the image isn't on the glass. The rays spread as if they came from behind it.", "wrong-zero"]],
            solution: ["Light goes from the person to the mirror and back to the camera, and it spreads the whole time.", `How much it has spread depends on the length of that path: ${front} there and ${front} back, ${depth} altogether.`, "So for the camera it's the same as a person that far away.", "Its lens gathers this light on the sensor, and there the image is real."],
            sense: "Your eye does this every morning. Its lens turns the virtual image into a real one, right on the back of the eye.",
            because: "Focus the camera on the dust on the glass, and the person in the mirror is blurred. So the two can't be at the same distance.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), obj = r.pick(["a lamp", "a candle", "a bright window"]);
          return {
            question: `A lens makes a sharp picture of ${obj} on a card. ${who} moves the card a few centimeters farther away, and the picture blurs. Where did the sharp picture go?`,
            right: ["Nowhere. It's still in the same place, in the air in front of the card", "The rays cross where they crossed before. Now the card catches them beyond the crossing, where they're spreading again."],
            wrong: [["It moved to the focus, because the card isn't holding it anymore", "The card doesn't hold anything. Where the image is depends only on the lens and on how far away the object is.", "image-at-focus"], ["It moved back along with the card and only got weaker", "The place where the rays cross doesn't follow the card. The card now shows small round spots instead of points.", "seen-means-there"]],
            solution: ["The lens sends the light from each point to one crossing point, and the card has no part in that.", "Beyond that point the rays spread again.", "So on the card, every point of the picture is now a small round spot. The spots overlap, and that's what we call a blur.", "Put the card back, and everything is sharp again."],
            sense: "That's all a blurred photo is: the sensor wasn't at the place where the rays cross.",
            because: "Hold a second, small card at the old place. It shows the sharp picture, while the large card behind it is still blurred.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.pick([["red", "blue"], ["green", "red"], ["yellow", "blue"]] as const), scene = r.pick(["a white wall with a black clock", "a snowy field with a dark tree", "a page of print"]);
          return {
            question: `You stick ${a} foil over the upper half of a camera lens and ${b} foil over the lower half. Then you take a sharp photo of ${scene}. What colors does the photo show?`,
            right: [`The same mixture of ${a} and ${b} light everywhere`, `Every point sends light through both halves. The ${a} part and the ${b} part meet again at the same point of the photo.`],
            wrong: [[`One half ${a} and the other half ${b}`, "That would happen with a window. But neither half of the lens belongs to half of the photo.", "cover-cuts-image"], [`Only ${a}, because the upper half of the lens makes the photo`, "Both halves make it. Each one sends light to every point of the photo.", "one-part-only"]],
            solution: ["Take one white point of the scene. Its light falls on both halves of the lens.", `The light through the upper half turns ${a}, and the light through the lower half turns ${b}.`, "Both parts go to the same point of the photo, so they mix there.", "That's true for every point, so the mixture is the same all over the photo."],
            sense: "Only things that are out of focus show the two colors side by side, because there the two parts of the light don't meet at one point.",
            because: `Take off the ${b} foil and cover that half with a card. The photo is then complete and all ${a}. Do it the other way around, and it's complete and all ${b}. With both halves open, the two complete photos lie on top of each other.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), tool = r.pick(["A lens is cut in half through the middle", "A lens falls and breaks into two halves"]);
          return {
            question: `${tool}. ${who} puts the halves back in place, but leaves a gap of a few millimeters between them, and looks at the picture of a small lamp on a screen. What's on the screen?`,
            right: ["Two whole lamps side by side", "Each half still has its own axis and sends all its light to its own point, and the two axes no longer line up."],
            wrong: [["Two half lamps, one from each half", "Each half of a lens makes a whole picture. It's only half as bright.", "cover-cuts-image"], ["One lamp with a dark stripe through it, where the gap is", "The gap is in the lens, not in the picture. No part of the lens belongs to just one part of the picture.", "cover-cuts-image"]],
            solution: ["Every part of a lens sends the light from one point to the same place, on the line through the middle of the lens.", "As long as the halves are together, they share one middle, and their pictures lie on top of each other.", "When you pull them apart, each half keeps its own middle, so now there are two middles a few millimeters apart.", "That gives you two whole pictures, a little to the side of each other."],
            sense: "Astronomers used to measure small angles between stars with a lens cut in half just like this.",
            because: "Cover one half with a card, and one whole lamp disappears, while the other stays as it was.",
          };
        },
        (r) => {
          const half = r.pick(["the upper half", "the lower half", "the left half"]), who = r.pick(PEOPLE);
          return {
            question: `${who} has a small lamp in focus on a screen, then moves the screen back until the lamp is a large round blur. Now ${who} covers ${half} of the lens. What does the blur look like?`,
            right: ["Like half a disk", "Out of focus, each place in the blur gets its light through one place in the lens. So here the cover does cut something out."],
            wrong: [["Still a full disk, only dimmer, as with every covered lens", "That's right for a sharp picture, where all the paths meet again. Out of focus, they don't meet at the screen.", "rule-out-of-place"], ["Like half of the lamp, cut through the middle", "The blur isn't a picture of the lamp. It's much larger, and it has the shape of the lens opening.", "cover-cuts-image"]],
            solution: ["In focus, all the rays from one point of the lamp meet at one point, wherever they came through the lens. If you cover half the lens, only the brightness changes.", "Beyond that point the rays spread again. The ones from the top of the lens are now at the bottom, and the ones from the bottom are at the top.", "So the blur on the screen is a picture of the lens opening.", "Half an opening makes half a disk."],
            sense: "Look at photos taken at night. The lamps in the background are small disks or six-sided spots, just like the opening of the camera.",
            because: "Put a card with a star-shaped hole in front of the lens. The blurred lamps turn into stars, while the sharp ones stay points.",
          };
        },
        (r) => {
          const [lens1, thing] = r.pick([["The front lens of a telescope", "the Moon"], ["The front lens of a spyglass", "a distant ship"], ["The first lens of a microscope", "a flea"]] as const);
          return {
            question: `${lens1} makes a real image of ${thing} inside the tube. There's no screen in there, only air. Yet you can look at this image through the eyepiece as if it were a real object. How is that possible?`,
            right: ["The rays cross there and spread out again, as if from a real object", "The eyepiece can't tell whether light starts at a point or only crosses there."],
            wrong: [["It isn't. Without a screen there's nothing to look at", "A screen would only scatter the light in all directions. The light itself is there without one.", "seen-means-there"], ["The eyepiece is the screen, and the image lies right on it", "The image is in front of the eyepiece, a little closer than its focal length. On the eyepiece itself you'd only see a blur.", "wrong-zero"]],
            solution: ["At a real image, light really does come together, point for point.", "It doesn't stop there. The rays cross and go on, spreading again.", "A real object at that place would send out light in exactly this way.", "So the eyepiece works as a magnifying glass for the image, just as it would for a stamp."],
            sense: "Open the tube, hold a piece of thin paper at this place, and you'll see the image on it, upside down.",
            because: "Put a hair or a fine glass scale where the image is, and you see both sharp at once. So they're at the same distance from the eyepiece. Measuring microscopes work this way.",
          };
        },
      ],
    }),
  },
  {
    id: "limit-of-sharpness", name: "The limit set by the waves",
    spot: "You're asked how fine a detail can be seen: two lamps far away, a double star, the smallest thing under a microscope, or how wide a telescope has to be.",
    teach: [
      "If you paint with a thick brush, you can't get a fine line, no matter how patient you are. Every opening that lets in light paints with a brush like that. Each star comes out as a small blur, and two stars closer together than one blur run into each other. The brush has the angle λ/D, the wavelength divided by the width of the opening. So a wide opening has a fine brush.",
      "Why this ratio? At the middle of a star's image, all the light from the opening arrives in step. If you go a little to the side, the light from one edge falls behind the light from the other. When the two edges are a whole wave apart, everything cancels. With a wide opening, a tiny angle is enough for that.",
      "The easiest way to picture an angle this small is the width of a thing divided by its distance. λ/D = 0.0002 means 0.2 mm at 1 m, 20 cm at 1 km, and 200 m at 1,000 km. So multiply the angle by the distance, and you know the smallest detail you can see there.",
      "Magnifying doesn't help. It makes the picture larger, but the brush strokes grow with it.",
    ],
    see: {
      demo: { plot: "twostars" },
      guess: "Set the telescope to 20 cm. The two stars are 1.5 seconds of arc apart, and you can see both. Now bring them closer together. At what angle do they blur into one? Then try it again with 40 cm.",
      saw: "With 20 cm, the dip between them fades at about 0.6 seconds of arc and is gone at 0.5. With 40 cm it lasts until about 0.3. Twice the width gives half the angle. The rule λ/D says 0.57 and 0.28.",
    },
    plan: [
      "Write the wavelength and the width in the same unit, and divide. λ/D is the smallest angle, in radians.",
      "To get from an angle to a width, multiply: width = angle × distance.",
      "To get from a width to a distance, divide: distance = width / angle.",
      "Check: a wider opening gives finer detail, and longer waves give coarser detail.",
    ],
    say: {
      ask: "A store sells a small telescope that magnifies 600 times. Why won't it show you more than a good one that magnifies 100 times?",
      points: ["Magnifying makes the picture bigger, not finer", "How fine it is depends on the width of the opening, through λ/D", "Beyond a certain magnification you only see larger blurs", "A wider opening would help, and it gathers more light too"],
      model: "The amount of detail in the picture is decided at the front, by the width of the opening. Every star becomes a blur of about λ/D. The eyepiece can only magnify what's there, and it magnifies the blurs too. At 600 times I just see a large, dim, blurry picture. To see more, I need a wider telescope, not a stronger one, and it would gather more light too.",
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
          const wider = r.chance(0.6), right = wider ? `An opening ${k} times as wide` : "A filter for blue light instead of the red one", seen = wider ? [0.00055, 10 * D1 * k] : [0.00045, 10 * D1], was = wider ? 0.00055 : 0.00065;
          const stay: [string, string, string][] = [
            [`An eyepiece that magnifies ${k} times as much`, "It makes the picture larger, but the blurs grow along with it. The two still run into one.", "larger-is-sharper"],
            [`A photo that gathers light ${k} times as long`, "That makes the picture brighter, but each blur stays the same size.", "one-part-only"],
          ];
          return {
            question: `In a telescope ${D1} cm wide, ${thing} look like a single spot${wider ? "" : ". A filter in front lets only red light through"}. ${who} can change one thing, and the air is calm. What could make them show up as two?`,
            right: { text: right, value: right, why: wider ? `Each blur has the angle λ/D. With ${k} times the width, it's only ${k === 2 ? "half" : "a third"} as large.` : "Each blur has the angle λ/D. Blue light has shorter waves than red, so its blurs are smaller." },
            wrong: stay.map(([text, why, mistake]) => ({ text, value: text, why, mistake })),
            solution: ["Every point of light becomes a blur with the angle λ/D. You can only see two points as two if their blurs are smaller than the gap between them.", "So only two things help, a larger D or a smaller λ.", wider ? "The eyepiece and the longer photo don't change either of them, but a wider opening does." : "The eyepiece and the longer photo don't change either of them, but going from red to blue does."],
            sense: wider ? "Try it with your own eyes. Through a pinhole in a card, a fine pattern far away blurs into gray." : "For the same reason, blue lasers can read finer marks on a disc than red ones.",
            proof: () => [[right, cancels(seen[0], seen[1])] as const, ...stay.map(([text]) => [text, cancels(was, 10 * D1)] as const)].toSorted((a, b) => a[1] - b[1])[0][0],
          };
        }
        if (r.chance(0.5)) {
          const [what, D1] = r.pick([["A small telescope", r.pick([50, 60, 80, 100, 125])], ["A telescope in a garden", r.pick([150, 200, 250, 300])], ["The lens of a pair of binoculars", r.pick([25, 30, 40, 42, 50])], ["The lens of a phone camera", r.pick([2, 2.5, 4, 5])], ["The pupil of a cat at night", r.pick([10, 12, 12.5])], ["A large telescope", r.pick([1000, 2000, 2400, 4000, 8000])]] as const), wave = r.pick([0.0005, 0.0005, 0.0004, 0.0006]), angle = (wave / D1) * 1e6;
          return {
            question: `${what} is ${num(D1)} mm wide, and light has a wavelength of ${small(wave)} mm. By the rule λ/D, what is the smallest angle it can separate, in millionths of a radian?`,
            right: { value: angle, why: `${small(wave)} / ${num(D1)} = ${small(wave / D1)}, or ${small(angle)} millionths.` },
            wrong: [
              { value: D1 / wave, why: "The fraction is upside down. That would mean a wider opening sees less detail.", mistake: "upside-down", work: [`${num(D1)} / ${small(wave)} = ${num(D1 / wave)}`] },
              { value: angle * 1000, why: "You used meters for the width but left the wavelength in millimeters.", mistake: "units-mixed", work: [`${small(wave)} / ${num(D1 / 1000)} = ${num((1000 * wave) / D1)}`, `That's ${num(angle * 1000)} millionths.`] },
              { value: wave * D1 * 1e6, why: "You multiplied. But a wider opening has to give a smaller angle, so the width goes on the bottom.", mistake: "upside-down", work: [`${small(wave)} × ${num(D1)} = ${num(wave * D1)}`, `That's ${num(wave * D1 * 1e6)} millionths.`] },
            ],
            typed: { unit: "millionths of a radian", hint: "Divide the wavelength by the width, both in millimeters. Then move the decimal point six places to the right." },
            solution: ["The smallest angle is λ/D, in radians, with both lengths in the same unit.", `${small(wave)} / ${num(D1)} = ${small(wave / D1)}.`, `That's ${small(angle)} millionths of a radian.`],
            sense: `From 1 km away, that's ${small(angle)} mm.`,
            proof: () => cancels(wave, D1) * 1e6,
          };
        }
        const k = r.pick([2, 3, 4, 5, 8, 10, 20]), D1 = r.pick([5, 6, 10, 12, 15, 20, 25]), detail = r.pick([["craters on the Moon", "km", 19.2], ["spots on Jupiter", "km", 31500], ["letters on a poster 1 km away", "cm", 5]] as const), was = round(detail[2] / D1, 2), now = was / k, more = r.chance(0.7);
        return {
          question: `A telescope ${D1} cm wide can just separate ${detail[0]} that are ${num(was)} ${detail[1]} apart. How close together could they be for a telescope ${more ? `that is ${D1 * k} cm wide` : `${k} times as wide`}, if λ/D is the only limit? Answer in ${detail[1]}.`,
          right: { value: now, why: `The smallest angle is λ/D. With ${k} times the width it is ${k} times smaller: ${num(was)} / ${k} = ${num(now)} ${detail[1]}.` },
          wrong: [
            { value: was * k, why: "You turned it around. A wider opening makes the blur smaller, so you see finer detail.", mistake: "upside-down", work: [`${num(was)} × ${k} = ${num(was * k)} ${detail[1]}`] },
            { value: was, why: "A wider telescope doesn't only make things brighter. Its blur is smaller too.", mistake: "one-part-only", work: [`Still ${num(was)} ${detail[1]}`] },
            { value: now / k, why: `You divided by ${k} twice. The light it gathers goes as the square of the width, but the angle only goes as the width itself.`, mistake: "even-growth", work: [`${num(was)} / ${k * k} = ${num(now / k)} ${detail[1]}`] },
          ],
          typed: { unit: detail[1], hint: "The smallest angle is λ/D, and the waves are the same. What does the larger D do?" },
          solution: ["The smallest angle is λ/D, with the same waves in both cases.", `The width is ${k} times as large, so the angle is ${k} times smaller.`, `${num(was)} / ${k} = ${num(now)} ${detail[1]}.`],
          sense: "Down here, the moving air blurs stars too. That's why the widest telescopes correct for it, or are put in space.",
          proof: () => (was * cancels(0.0005, 10 * D1 * k)) / cancels(0.0005, 10 * D1),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [eye, width] = r.pick([["The pupil of an eye by day", 2.5], ["The pupil of an eye in the evening", 5], ["The lens of a small camera", 2], ["An eagle's pupil", 6], ["The lens of a pair of binoculars", 40], ["A small telescope", 100]] as const), [pair, gap] = r.pick([["the two headlights of a car", 1.5], ["the two lamps of a truck", 2], ["two candles in a window", 0.5], ["the lamps on both ends of a bridge railing", 4], ["the two eyes of a mouse in the grass", 0.01], ["two birds on a wire", 0.2], ["two buttons on a coat", 0.1]] as const), wave = 0.0005, angle = wave / width, far = gap / angle, km = far >= 1000, value = km ? far / 1000 : far;
          // Small things for the eagle and for the wide lenses, and nothing that the round Earth would hide anyway.
          if ((gap < 0.1) !== (eye === "An eagle's pupil") || (gap < 0.3 && width < 6) || far > 45_000) return null;
          return {
            question: `${eye} is ${num(width)} mm wide, and light has waves of ${small(wave)} mm. If λ/D were the only limit, from how many ${km ? "km" : "m"} away could it just separate ${pair}, ${gap < 0.1 ? "1 cm" : `${gap} m`} apart?`,
            right: { value, why: `λ/D = ${small(wave)} / ${num(width)} = ${small(angle)}. The angle is the gap divided by the distance, so the distance is ${gap} / ${below(angle)} = ${num(far)} m${km ? ` = ${num(value)} km` : ""}.` },
            wrong: [
              { value: (gap * angle) / (km ? 1000 : 1), why: "You multiplied the gap by the angle. A finer eye should see it from farther away, so the angle goes on the bottom.", mistake: "upside-down", work: [`${gap} × ${small(angle)} = ${num(gap * angle)} m${km ? ` = ${num((gap * angle) / 1000)} km` : ""}`] },
              { value: gap / (wave / (width / 1000)) / (km ? 1000 : 1), why: "You had the width in meters and the wavelength in millimeters. For λ/D they have to be in the same unit.", mistake: "units-mixed", work: [`${small(wave)} / ${num(width / 1000)} = ${num(wave / (width / 1000))}`, `${gap} / ${num(wave / (width / 1000))} = ${num(gap / (wave / (width / 1000)))} m${km ? ` = ${num(gap / (wave / (width / 1000)) / 1000)} km` : ""}`] },
              { value: angle, why: "That's the smallest angle, in radians. Now turn it into a distance.", mistake: "stopped-early", work: [`${small(wave)} / ${num(width)} = ${small(angle)}`] },
            ],
            typed: { unit: km ? "km" : "m", hint: "First find the smallest angle, λ/D. A small angle is the width of a thing divided by its distance." },
            solution: [`The smallest angle is λ/D = ${small(wave)} mm / ${num(width)} mm = ${small(angle)} radians.`, `Seen from a distance L, the two are at an angle of ${gap} m / L.`, `Set the two equal: L = ${gap} / ${below(angle)} = ${num(far)} m${km ? `, or ${num(value)} km` : ""}.`],
            sense: eye.startsWith("The pupil") ? "Real eyes don't quite reach this limit. In the evening the wider pupil lets in more light, but its edge doesn't focus well." : "On most days, the unsteady air makes it worse.",
            proof: () => gap / cancels(wave, width) / (km ? 1000 : 1),
          };
        }
        const [place, km] = r.pick([["on the ground, from 500 km up", 500], ["on the ground, from 250 km up", 250], ["on the ground, from 700 km up", 700], ["on the Moon, 384,000 km away", 384000]] as const), width = r.pick(km > 1000 ? [100, 200, 250, 500, 1000, 2400, 8000] : [200, 300, 500, 1000, 1500, 2400]), wave = r.pick([0.0005, 0.0005, 0.0006]), angle = round(wave / width), size = angle * km * 1000;
        return {
          question: `A telescope is ${num(width)} mm wide and uses light with waves of ${small(wave)} mm. If λ/D is the only limit, how large is the smallest detail it can show ${place}, in m?`,
          right: { value: size, why: `λ/D = ${small(wave)} / ${num(width)} = ${small(angle)}. Over ${num(km * 1000)} m, that's ${num(size)} m.` },
          wrong: [
            { value: angle * km, why: `You multiplied by ${num(km)}, the distance in kilometers. To get meters, you need the distance in meters.`, mistake: "units-mixed", work: [`${small(angle)} × ${num(km)} = ${num(angle * km)}`] },
            { value: width / 1000, why: "That's the width of the telescope. The smallest detail depends on the waves and the distance too.", mistake: "one-part-only", work: [`${num(width)} mm = ${num(width / 1000)} m`] },
            { value: (width / wave) * km * 1000, why: "The fraction λ/D is upside down. That would make the smallest detail larger than the whole Earth.", mistake: "upside-down", work: [`${num(width)} / ${small(wave)} = ${num(width / wave)}`, `${num(width / wave)} × ${num(km * 1000)} m = ${num((width / wave) * km * 1000)} m`] },
          ],
          typed: { unit: "m", hint: "First find the smallest angle, λ/D, with both in millimeters. Then multiply it by the distance in meters." },
          solution: [`The smallest angle is ${small(wave)} / ${num(width)} = ${small(angle)} radians.`, `A small angle is the width of a thing divided by its distance, so the width is angle × distance.`, `${small(angle)} × ${num(km * 1000)} m = ${num(size)} m.`],
          sense: km > 1000 ? "No telescope on Earth can show the flags or footprints that people left on the Moon." : size > 0.3 ? "You could tell cars apart, but hardly people. Reading a newspaper from space is out of the question." : "You could tell people from bushes. Reading a newspaper from space is out of the question.",
          proof: () => cancels(wave, width) * km * 1000,
        };
      }
      if (r.chance(0.55)) {
        const [kind, wave, waveText] = r.pick([["a radio telescope", 0.21, "21 cm"], ["a radio telescope", 0.06, "6 cm"], ["a radio telescope", 0.03, "3 cm"], ["an infrared telescope", 0.00001, "0.01 mm"], ["an infrared telescope", 0.000005, "0.005 mm"]] as const), [like, w0, d0] = r.pick([["the naked eye, with a pupil of 2.5 mm,", 0.0005, 2.5], ["a small telescope 50 mm wide", 0.0005, 50], ["a backyard telescope 200 mm wide", 0.0005, 200], ["a telescope 1,000 mm wide", 0.0005, 1000]] as const), angle = w0 / d0, need = wave / angle, sum = wave < 0.001 ? `${waveText} / ${below(angle)} = ${num(need * 1000)} mm = ${num(need)} m` : `${num(wave)} m / ${below(angle)} = ${num(need)} m`;
        if (need > 2e6 || need < 0.02) return null;
        return {
          question: `How wide does ${kind} have to be, using waves of ${waveText}, to see detail as fine as ${like} sees with light waves of 0.0005 mm? Answer in m.`,
          right: { value: need, why: `The smallest angle has to be the same: 0.0005 / ${num(d0)} = ${small(angle)}. So D = ${sum}.` },
          wrong: [
            { value: d0 / 1000, why: "The same width only gives the same angle if the waves are the same. These waves are much longer, and the blur grows with them.", mistake: "one-part-only", work: [`${num(d0)} mm = ${num(d0 / 1000)} m`] },
            { value: wave * angle, why: "You multiplied by the angle. A finer angle needs a wider opening, so the angle goes on the bottom.", mistake: "upside-down", work: [`${small(wave)} × ${small(angle)} = ${num(wave * angle)} m`] },
            { value: angle, why: "That's the smallest angle. Now find the width that gives the same angle with the longer waves.", mistake: "stopped-early", work: [`0.0005 / ${num(d0)} = ${small(angle)}`] },
          ],
          typed: { unit: "m", hint: "Both need the same λ/D. Work it out for the light first, then solve for the other D." },
          solution: [`For the light, λ/D = 0.0005 mm / ${num(d0)} mm = ${small(angle)} radians.`, "The other telescope needs the same λ/D to see the same detail.", `So D = λ divided by the angle = ${sum}.`],
          sense: need > 300 ? "No single dish that can be turned is that wide. So radio astronomers connect many dishes that stand kilometers apart, and the distance between them counts as D." : wave > 0.01 ? "The longer the waves, the larger the dish. That's why radio dishes are so much wider than the mirrors used for light." : "The width has to grow just as the waves do. That's why infrared telescopes are built as large as possible.",
          proof: () => solve((q) => cancels(wave, q) / cancels(w0, d0) - 1, need / 9, need * 9),
        };
      }
      const wave = r.pick([400, 450, 500, 550, 600, 650]), oil = r.chance(0.5), n = oil ? 1.5 : 1, a = r.pick([20, 30, 40, 45, 50, 60, 65, 70]), sin = round(Math.sin(a * D)), detail = wave / (2 * n * sin);
      return {
        question: `A microscope uses light with waves of ${wave} nm. ${oil ? "A drop of oil with n = 1.5 fills the gap" : "There's air in the gap"} between the object and the lens, and the light enters in a cone whose half angle is ${a}°. What is the smallest detail it can show, in nm? (sin ${a}° = ${sin})`,
        right: { value: detail, why: `λ/(2 n sin a) = ${wave} / (2 × ${n} × ${sin}) = ${num(detail)} nm.` },
        wrong: [
          { value: wave / (n * sin), why: "The 2 on the bottom is missing. The cone opens to both sides, so both edges count.", mistake: "one-part-only", work: [`${wave} / (${n} × ${sin}) = ${num(wave / (n * sin))} nm`] },
          oil
            ? { value: wave / (2 * sin), why: "You left out the oil. Waves are 1.5 times shorter in oil, and that's why people use it.", mistake: "one-part-only", work: [`${wave} / (2 × ${sin}) = ${num(wave / (2 * sin))} nm`] }
            : { value: (wave * sin) / 2, why: "The sine goes on the bottom, because a wider cone has to show finer detail.", mistake: "upside-down", work: [`${wave} × ${sin} / 2 = ${num((wave * sin) / 2)} nm`] },
          { value: wave, why: `One whole wavelength is a common guess, but the cone matters too. ${detail < wave ? "With a cone this wide, the limit is finer than one wave." : "With a cone this narrow, the limit is even coarser than one wave."}`, mistake: "one-part-only", work: [`One wave: ${wave} nm`] },
        ],
        typed: { unit: "nm", hint: "Use the rule from the lesson: λ/(2 n sin a)." },
        solution: ["The smallest detail is about λ/(2 n sin a), where a is half the angle of the cone and n is the index of whatever fills the gap.", `The bottom is 2 × ${n} × ${sin} = ${num(2 * n * sin, 4)}.`, `${wave} / ${num(2 * n * sin, 4)} = ${num(detail)} nm.`],
        sense: `A bacterium is about 1,000 nm long, and a virus about 100 nm. ${detail < 190 ? "This is close to the very best that visible light can do." : detail < 260 ? "Even the best light microscopes stop near 200 nm." : oil ? "A wider cone would bring it down to about 200 nm." : "A wider cone and a drop of oil would bring it down to about 200 nm."}`,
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
    "1dq5lqa": {
      idea: "extra-way", level: 1,
      typed: [
        { value: 0.4, why: "The 2 on the bottom is missing. s² − d² is (s − d) × (s + d), and s + d is about 2 d.", mistake: "one-part-only", work: ["20² / 1,000 = 0.4 mm"] },
        { value: 0.01, why: "You left out the square. It should be 20 × 20 on top.", mistake: "even-growth", work: ["20 / (2 × 1,000) = 0.01"] },
        { value: 200, why: "You used 1 m together with 20 mm. But 1 m is 1,000 mm.", mistake: "units-mixed", work: ["20² / (2 × 1) = 200"] },
        { value: 20, why: "20 mm is the step to the side. The light goes at a slant, so its path grows by much less than that.", mistake: "even-growth", work: ["20 mm to the side, 20 mm more"] },
      ],
      solution: ["The straight path, the 20 mm and the slanted path make a long thin triangle.", "In a triangle like that, the slanted side is longer by h² / (2 d). Both lengths have to be in the same unit, so h = 20 mm and d = 1,000 mm.", "20² / (2 × 1,000) = 400 / 2,000 = 0.2 mm."],
      sense: "You can check it with Pythagoras: √(1,000² + 20²) = √1,000,400 = 1,000.2.",
    },
    // A pool is 2 m deep, and n for water is 4/3.
    apqiyk: {
      idea: "one-surface", level: 1,
      typed: [
        { value: 8 / 3, why: "You multiplied. That would make the pool look deeper than it is, and no pool does.", mistake: "upside-down", work: ["2 × 4/3 = 2.67 m"] },
        { value: 2, why: "That's the true depth. The light bends at the surface, and your eye traces the last stretch straight back.", mistake: "one-part-only", work: ["2 m, the true depth"] },
        { value: 0.5, why: "That's how much the bottom seems to be lifted. The question asks how deep it still looks.", mistake: "stopped-early", work: ["2 − 1.5 = 0.5 m"] },
      ],
      solution: ["The surface is flat, so the right side of the rule is zero: n/s + 1/s′ = 0.", "That gives s′ = −s/n. The minus says that the light only seems to come from there.", "2 / (4/3) = 2 × 3/4 = 1.5 m."],
      sense: "It looks a quarter shallower than it is. When you step in, the bottom comes later than you expect.",
    },
    // A lens has n = 1.5 and two bulging faces with radii 20 cm and 30 cm.
    "180347d": {
      idea: "lens-strength", level: 2,
      typed: [
        { value: 1 / 24, why: "That's 1/f. Flip it over to get the focal length.", mistake: "stopped-early", work: ["0.5 × 5/60 = 0.0417"] },
        { value: 40, why: "That's the 20 cm face alone. The other one bends the light too.", mistake: "one-part-only", work: ["20 / 0.5 = 40 cm"] },
        { value: 8, why: "You used the whole n. What counts is how much slower light is in the glass than in the air around it, 1.5 − 1 = 0.5.", mistake: "difference-counts", work: ["1/f = 1.5 × 5/60", "f = 8 cm"] },
        { value: 100, why: "You added the radii themselves. You need one divided by each radius, because a small radius is a strong curve.", mistake: "added-wrong", work: ["20 + 30 = 50", "50 / 0.5 = 100 cm"] },
        { value: 12, why: "You added the two fractions but left out the n − 1 of the glass.", mistake: "one-part-only", work: ["1/20 + 1/30 = 1/12", "f = 12 cm"] },
      ],
      solution: ["The strength is 1/f = (n − 1)(1/R₁ + 1/R₂). Both faces bulge, so both are positive.", "1/20 + 1/30 = 3/60 + 2/60 = 5/60.", "n − 1 = 0.5, so 1/f = 0.5 × 5/60 = 2.5/60 = 1/24.", "Flip it over: f = 24 cm."],
      sense: "Two faces of 25 cm would give 25 cm, so 24 cm makes sense for one of 20 and one of 30.",
    },
    // An object is 20 cm from a lens with a 10 cm focal length.
    "1mrfy3u": {
      idea: "where-is-the-image", level: 1,
      typed: [
        { value: 10, why: "Only light from very far away meets at the focus. Light from 20 cm away is still spreading, so it meets farther back.", mistake: "image-at-focus", work: ["At the focus: 10 cm"] },
        { value: 20 / 3, why: "You added 1/20. But the lens has to undo the spreading of the light first, so you subtract 1/20 from 1/10.", mistake: "lost-sign", work: ["1/10 + 1/20 = 3/20", "s′ = 6.67 cm"] },
        { value: 0.05, why: "That's 1/s′. Flip it over to get the distance.", mistake: "stopped-early", work: ["1/10 − 1/20 = 0.05"] },
        { value: 30, why: "You added the two lengths. The rule adds one divided by each length.", mistake: "added-wrong", work: ["10 + 20 = 30 cm"] },
      ],
      solution: ["1/f = 1/s + 1/s′. The lens has a strength of 1/10, and it uses 1/20 of that to undo the spreading of the light that arrives.", "That leaves 1/s′ = 1/10 − 1/20 = 2/20 − 1/20 = 1/20.", "Flip it over: s′ = 20 cm."],
      sense: "The object and the image are equally far away, so they're also the same size. That only happens at twice the focal length.",
    },
    // You put a glass lens under water.
    "16vygnx": {
      idea: "lens-strength", level: 2, options: [null, { mistake: "glass-alone" }, { mistake: "difference-counts" }],
      solution: ["A lens bends light because light is slower inside it than around it. In air it's 1.5 times slower in the glass, and the part above 1 is what counts: 0.5.", "Under water, light is slower outside the lens too. In the glass it's only 1.5 / 1.33 = 1.13 times slower than in the water, so the part that counts is 0.13.", "The curves are the same, so the strength goes with that part. It drops to about a quarter.", "A weaker lens has a longer focal length, here about four times as long."],
      sense: "In a liquid with n = 1.5, the lens would do nothing at all, and you couldn't even see it.",
    },
    // A slide is 12 cm from a projector lens with f = 10 cm.
    "1655sxr": {
      idea: "where-is-the-image", level: 2,
      typed: [
        { value: 1.2, why: "You compared the distance with the focal length. In f/x, the x is measured from the focus, which is only 2 cm away.", mistake: "wrong-zero", work: ["12 / 10 = 1.2"] },
        { value: 10 / 12, why: "You divided by the distance from the lens. In f/x, the x is measured from the focus: 12 − 10 = 2 cm.", mistake: "wrong-zero", work: ["10 / 12 = 0.833"] },
        { value: 0.2, why: "The fraction is upside down. This close to the focus, the picture has to be larger than the slide.", mistake: "upside-down", work: ["2 / 10 = 0.2"] },
        { value: 60, why: "60 cm is where the screen has to be. Compare it with the 12 cm of the slide.", mistake: "stopped-early", work: ["1/10 − 1/12 = 1/60"] },
      ],
      solution: ["The slide is 12 − 10 = 2 cm beyond the focus. That's x.", "The picture is f/x times as large: 10 / 2 = 5 times.", "You can check it the other way: 1/s′ = 1/10 − 1/12 = 1/60, so the screen is at 60 cm, and s′/s = 60 / 12 = 5."],
      sense: "The closer the slide is to the focus, the larger the picture, and the farther away the screen has to be.",
    },
    // You look at a stamp through a magnifying glass.
    pswck3: {
      idea: "what-an-image-is", level: 1, options: [{ mistake: "seen-means-there" }, null, { mistake: "rule-out-of-place" }],
      solution: ["You hold a magnifying glass closer to the stamp than its focal length. So the light is still spreading when it leaves the glass.", "Rays that keep spreading never cross, so there's no place where they come together.", "Your eye traces them straight back and sees the stamp where they seem to come from, beyond the glass.", "Paper only shows light that really gets there, so it stays white."],
      sense: "Your eye can use this light because it has its own lens, which brings the rays together on the back of the eye.",
    },
    // You cover the top half of a camera lens with tape.
    avxcwf: {
      idea: "what-an-image-is", level: 1, options: [{ mistake: "cover-cuts-image" }, { mistake: "cover-cuts-image" }, null],
      solution: ["Follow one point of the scene, like the top of a tree. Its light spreads out and falls on the whole lens.", "Every part of the lens sends it to the same point of the picture. The tape blocks half of those paths, but the other half still gets there.", "The same is true for every point of the scene. So nothing is missing, and every point has half its light."],
      sense: "A camera does the same thing when it closes its opening in bright light, and no part of the photo goes missing.",
    },
    // An object is 30 cm in front of a lens with f = 10 cm. A second lens stands 35 cm behind the first.
    "1kusor0": {
      idea: "one-after-another", level: 2,
      typed: [
        { value: 15, why: "That's the image from the first lens alone. Its light goes on through the second one.", mistake: "one-part-only", work: ["1/10 − 1/30 = 1/15"] },
        { value: 30, why: "You used 15 cm for the second lens, but that's measured from the first lens. From the second one, the image is 20 cm away.", mistake: "wrong-zero", work: ["1/10 − 1/15 = 1/30"] },
        { value: 14, why: "You used the gap between the lenses. But the object for the second lens is the first image, and that's 20 cm away.", mistake: "wrong-zero", work: ["1/10 − 1/35 = 1/14"] },
        { value: 10, why: "Only light from very far away meets at the focus. The first image is just 20 cm from the second lens.", mistake: "image-at-focus", work: ["At its focus: 10 cm"] },
      ],
      solution: ["For the first lens alone, 1/s′ = 1/10 − 1/30 = 2/30 = 1/15. Its image is 15 cm behind it.", "The second lens is 35 cm behind the first, so this image is 35 − 15 = 20 cm in front of it.", "To the second lens, the image is just like an object standing there: 1/s′ = 1/10 − 1/20 = 1/20.", "So the final image is 20 cm behind the second lens."],
      sense: "The first image is half as large as the object, and the second lens keeps that size. After two flips, it's upright.",
    },
    // Two thin lenses with focal lengths 15 cm and 30 cm are put together, touching.
    "1vhd6ra": {
      idea: "lens-strength", level: 2,
      typed: [
        { value: 45, why: "You added the focal lengths. That would make two lenses weaker than one. It's the strengths, 1/f, that add.", mistake: "added-wrong", work: ["15 + 30 = 45 cm"] },
        { value: 22.5, why: "You took the average. But both lenses bend the light the same way, so the pair has to be stronger than either one.", mistake: "added-wrong", work: ["(15 + 30) / 2 = 22.5 cm"] },
        { value: 0.1, why: "That's 1/f, so you still have to flip it over.", mistake: "stopped-early", work: ["1/15 + 1/30 = 3/30 = 0.1"] },
      ],
      solution: ["For thin lenses that touch, the strengths add: 1/f = 1/15 + 1/30.", "1/15 is the same as 2/30, so together that's 3/30 = 1/10.", "Flip it over: f = 10 cm."],
      sense: "That's shorter than 15 cm and shorter than 30 cm, because two lenses bend the light more than one.",
    },
    // A round flask full of water stands in the sun.
    "17jvc5": {
      idea: "one-surface", level: 3,
      typed: [
        { value: 10, why: "That's where the front alone would bring the light together. The back bends it once more.", mistake: "one-part-only", work: ["4 × 5 = 20 cm behind the front", "20 − 10 = 10 cm behind the back"] },
        { value: 20, why: "That's measured from the front, and the back hasn't done its part yet.", mistake: "wrong-zero", work: ["s′ = (4/3) × 5 / (1/3) = 20 cm"] },
        { value: 7.5, why: "The thin-lens formula doesn't work here, because there are 10 cm of water between the two faces.", mistake: "rule-out-of-place", work: ["1/f = 1/3 × (1/5 + 1/5) = 2/15", "f = 7.5 cm"] },
        { value: 15, why: "You used −1/15 instead of +1/15 for the back. It bulges away from the light, so R is negative, but 1 − n is negative too, and together they make a plus.", mistake: "lost-sign", work: ["1/s′ = 2/15 − 1/15 = 1/15"] },
      ],
      solution: ["At the front, light from far away gives n/s′ = (n − 1)/R, so s′ = n R/(n − 1) = (4/3) × 5 / (1/3) = 20 cm behind the front.", "The back is 10 cm farther on. From there the point is 10 cm away, and the light is still heading for it, so s = −10.", "At the back, the light goes from water into air. The face bulges away from the light, so R = −5: −(4/3)/10 + 1/s′ = (1 − 4/3)/(−5) = 1/15.", "(4/3)/10 = 2/15, so 1/s′ = 1/15 + 2/15 = 3/15 = 1/5.", "The light meets 5 cm behind the back of the flask."],
      sense: "That's closer than the 10 cm you'd get from the front alone, because both faces pull the light together.",
    },
    // Your eye is a small telescope. A car has two lamps 1.5 m apart.
    "4a332m": {
      idea: "limit-of-sharpness", level: 2,
      typed: [
        { value: 7500, why: "That's the distance in meters. The question asks for kilometers.", mistake: "units-mixed", work: ["1.5 / 0.0002 = 7,500 m"] },
        { value: 0.0002, why: "That's the smallest angle, in radians. Now turn it into a distance.", mistake: "stopped-early", work: ["0.0005 / 2.5 = 0.0002"] },
        { value: 0.0003, why: "You multiplied the 1.5 m by the angle. A finer eye should see it from farther away, so the angle goes on the bottom.", mistake: "upside-down", work: ["1.5 × 0.0002 = 0.0003"] },
        { value: 3, why: "You left out the width of the pupil. The angle is the wavelength divided by the width, 0.0005 / 2.5.", mistake: "one-part-only", work: ["1.5 / 0.0005 = 3,000 m"] },
      ],
      solution: ["The smallest angle is λ/D, with both lengths in millimeters: 0.0005 / 2.5 = 0.0002 radians.", "A small angle is the width of a thing divided by its distance. The two lamps are 1.5 m apart, so 1.5 / L = 0.0002.", "L = 1.5 / 0.0002 = 7,500 m, or 7.5 km."],
      sense: "You can test it on a straight, dark road. Far away a car looks like one light, and at about 5 km it splits into two.",
    },
    // Why do astronomers build wider telescopes?
    "16s6jn4": {
      idea: "limit-of-sharpness", level: 1, options: [{ mistake: "larger-is-sharper" }, null, { mistake: "larger-is-sharper" }],
      solution: ["A wider opening catches more light. Twice the width catches four times as much, so you can see fainter things.", "The blur of every star has the angle λ/D. With a wider D it gets smaller, so you can see finer detail.", "Making things look larger is the eyepiece's job, and it can't add any detail."],
      sense: "Nearly every star stays a point even in the largest telescope. It's so far away that its disk is much smaller than the blur.",
    },
  },
};
