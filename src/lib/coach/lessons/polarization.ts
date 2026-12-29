/** What stands behind the lesson "Polarization". See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "light-as-rope", habit: "picture", name: "Pictured light as a big, slow rope",
    thinking: "We all learn to picture light as a shaking rope, and for \"sideways\" that's a good picture. So it felt natural that light would slip through a gap that runs its way, or that a quick hand could keep up with its motion.",
    why: [
      "You can test the rope with a grid of upright wires. A rope shaking up and down would slip right through, but microwaves shaking up and down are stopped, and the level ones get through. So the gaps aren't what matters. Electrons can run along a wire, and when they do, their own waves cancel the one that came in.",
      "Light is also far quicker than anything you can do by hand. The field of green light goes back and forth about 600 million million times a second, so no spinning filter can catch it on one side.",
    ],
    fix: "Ask what the electrons in the material can do. Can they run along the line the light shakes on?",
    always: "If electrons can run along the light's shaking, the light is stopped.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Mixed up the field and the brightness",
    thinking: "You worked out what happens to the field, and gave that as the light. That's easy to do, because the field is the arrow we draw and split, so it feels like the thing we see.",
    why: [
      "Split a field at 45°, and each of the two parts is 0.71 of the whole. If brightness went with the field, the two parts together would give you 1.42 times the light that came in, which would be light from nothing. With the squares it works out, because 0.5 and 0.5 make 1.",
      "A playground swing does the same thing. Pull it back half as far, and it has only a quarter of the energy. And energy is what your eye, a camera and a solar panel all respond to.",
    ],
    fix: "Do all the splitting with the field, and square at the very end.",
    always: "Split the field first, then square for the brightness.",
  },
  {
    id: "dark-glass", habit: "names", name: "Treated a filter like dark glass",
    thinking: "Sunglasses are there to make things darker, and every filter takes some light away. So it's natural to think a filter just dims everything alike and doesn't change anything else.",
    why: [
      "Dark glass stays equally dark when you turn it. But if you turn a polarizing filter in front of a laptop screen, it goes from clear to black. So it isn't just taking light away, it's sorting the light by direction.",
      "It also changes the light it passes. Whatever the light did before, behind the filter it shakes along the filter's own line. That's why a third filter on a slant between two crossed ones makes a dark place brighter.",
    ],
    fix: "For every filter, say two things: how much gets through, and which line the light shakes along afterward.",
    always: "Behind a filter, light shakes along that filter's line.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it changes evenly",
    thinking: "Halfway there, so half the effect. When an angle runs from 0° to 90°, or a delay grows from nothing to half a wave, that's the natural first guess.",
    why: [
      "Turn a filter in front of a laptop screen. For the first 20° you hardly see a change, around 45° it gets dark quickly, and near the end it slows down again. If the light dropped evenly, it would look the same all the way.",
      "The numbers say the same. At 30°, a third of the way, three quarters of the light still gets through, not two thirds. At 60° it's one quarter, not one third.",
    ],
    fix: "Use the sine or cosine of the angle and then square it. Don't go by how far along you are.",
    always: "Angles act through sine and cosine, not evenly.",
  },
  {
    id: "other-line", habit: "viewpoint", name: "Measured the angle from the other line",
    thinking: "An angle has to be measured from some line, and here there are always two to choose from: the passing direction or the one across it, the line straight out of a surface or the surface itself. So it's easy to swap sine and cosine, or 30° and 60°.",
    why: [
      "Try the two ends. A filter that's lined up with the light has to pass all of it. Since cos 0° is 1, the cosine goes with the angle from the passing direction. With the sine, you'd get darkness exactly where it's brightest.",
      "At a surface, light coming straight down has the angle 0°. If you measure from the water instead, you'd call it 90°. Both are honest angles, but the laws of refraction and reflection are written for the first one.",
    ],
    fix: "Sketch both lines and mark the angle the question means. Then test your formula at 0° and at 90°.",
    always: "Say which line you measure from, and test it at 0°.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one part out",
    thinking: "Several things happen to the light, and you followed the one that stands out. The other one is easy to lose, because it comes earlier or later, or hides in a small factor.",
    why: [
      "Hold a candle in front of a dark window and look closely at its reflection. You'll see two flames, one just behind the other, because a window has two faces and each reflects about 4 percent. One face is only half the story.",
      "Or take a lamp and two filters that are lined up. The second one passes everything, but still only half the light comes out, because the first one already took the other half.",
    ],
    fix: "Travel along with the light and write down everything it meets, each with its own factor. Then multiply.",
    always: "Follow the light from the lamp to the eye, and don't skip a stop.",
  },
  {
    id: "near-the-sun", habit: "everyday", name: "Looked where the light comes from",
    thinking: "The light comes from the Sun, and the spot directly opposite is the other special place. So it makes sense to expect the effect at one of those two.",
    why: [
      "Look along a sunbeam, with it or against it. Around that line everything is alike, up, down, left and right, so the light that comes to you has no reason to prefer one direction of shaking.",
      "Now look at the beam from the side, and there's a difference right away. The beam runs one way and your line of sight another, so one of the two shakings points straight at your eye. That one sends you nothing, and only the other is left.",
    ],
    fix: "Find the angle between the sunbeam and your line of sight. At 90° the light is all one kind, and at 0° and 180° it's a jumble.",
    always: "Light is most polarized when you look across the sunbeam, not along it.",
  },
  {
    id: "all-light-alike", habit: "names", name: "Treated all light as the same",
    thinking: "Your eye can't tell whether light is polarized, or how. A lamp, the glare on a lake and a screen all just look like light, so it's natural to treat them the same.",
    why: [
      "Look at a lamp and then at a laptop screen through polarizing sunglasses, and tilt your head. The lamp doesn't change, but the screen goes dark. Your eye sees no difference between the two, and the filter does.",
      "And where one test finds nothing, another one might. Circular light and a jumble look the same behind any filter. But put a quarter-wave plate in front, and you can block the circular light and not the jumble.",
    ],
    fix: "For each light, ask whether it shakes along a line, goes around in a circle, or is a jumble. Then ask what your test does to it.",
    always: "Ask how the light shakes before you ask what the filter does.",
  },
  {
    id: "dye-or-prism", habit: "cause", name: "Looked for a dye or a prism",
    thinking: "When something shows colors, there's usually a dye in it, or it spreads the light like a prism or a raindrop. So you looked for one of those here too.",
    why: [
      "Take the two filters away, and the tape is as clear as water. A dye would keep its color no matter what's in front of it or behind it. And things you see through flat tape aren't shifted or spread out, as they would be with a prism.",
      "A soap film has no dye and isn't a prism, and yet it shines in all colors. There, as here, two parts of the light have come by different routes and one is a little late. The same delay is a different fraction of a wave for each color.",
    ],
    fix: "Look for two parts of the light with a delay between them. Then ask how many waves that is for blue, for green and for red.",
    always: "If there are colors without a dye, look for a delay.",
  },
  {
    id: "more-is-more", habit: "limits", name: "Thought more delay means more effect",
    thinking: "More of the cause usually gives more of the effect. So you'd expect a thicker sheet to do more, and a longer delay to turn the light farther and farther.",
    why: [
      "Think of the big hand of a clock. Move it half a turn, and it points the other way. Move it the same amount again, and it's back where it was, so a whole turn looks like no turn at all.",
      "Waves work like that. Half a wave of delay puts the light on the other slant. A whole wave brings it back, as if there were no sheet, and one and a half waves do exactly what half a wave does.",
    ],
    fix: "Count the delay in waves and throw away the whole ones. Only the leftover matters.",
    always: "Whole waves do nothing, so look at what's left over.",
  },
  {
    id: "arrow-not-screw", habit: "viewpoint", name: "Mistook a screw for an arrow",
    thinking: "Turn an arrow around, and it points the other way. So it seems that something that turns light to the right should turn it to the left from its other end, or do nothing at all when its parts point every which way.",
    why: [
      "Try it with a real screw. Look at its head and turn it clockwise, and it moves away from you. Now look at its tip and turn it clockwise as you see it from there, and again it moves away from you. A screw has the same handedness from both ends.",
      "In sugar water the molecules tumble and point in all directions, half of them this way and half the other. If flipping a molecule undid its effect, sugar water would never turn light at all, but it does.",
    ],
    fix: "Ask whether the thing is like an arrow or like a screw. For a screw, only a mirror changes the hand.",
    always: "Flipping a screw keeps its hand. Only a mirror changes it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers, but divided the wrong way around, or multiplied where you should have divided. With small numbers like 0.009 that happens easily.",
    why: [
      "Try an extreme case. If a crystal's two indexes differ more, one part falls behind sooner, so the plate can be thinner. If your formula makes it thicker, it's upside down.",
      "Reflection has a test like that too. Something with the index of air, n = 1, can't reflect anything. (1 − 1)/(1 + 1) is 0, as it should be, but upside down it would be infinite.",
    ],
    fix: "Before you trust a fraction, say it in words: if this gets bigger, does that get bigger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "next-door", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, so it feels like the answer. But it answers the question next door: a number from the middle of the calculation, or the other part of the light.",
    why: [
      "A diamond reflects 17 percent of the light and lets 83 percent in. Both numbers are right, but only one of them answers \"How much is reflected?\"",
      "It also happens one step before the end. 150 nm may be the delay you need, but it isn't the thickness of the plate yet. The plate has to be about a hundred times as thick.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then compare it with the question.",
  },
  {
    id: "wrong-rule", habit: "limits", name: "Used a true rule in the wrong place",
    thinking: "The rule you used is true, and you've met it before. But it belongs to a different case, like two waves along the same line, another delay, light trying to get out of glass, or a neighboring angle.",
    why: [
      "Two radio masts can silence each other because their fields lie along the same line. But a push to the right can never cancel a push up, so that rule can't work on two shakings at right angles.",
      "Or take the two special angles at a surface. At one of them no light gets out of the glass anymore, and its sine is 1/n. At the other, one kind of shaking isn't reflected, and its tangent is n. They're two questions, so they have two rules.",
    ],
    fix: "First say what the rule is about: which light, along which line, on which side of the surface.",
    always: "Say what a rule is for before you use it.",
  },
  {
    id: "thickness-for-delay", habit: "names", name: "Took the thickness for the delay",
    thinking: "One part has to come out half a wave late, so half a wave looked like the thickness you need. Both are lengths, and a thicker sheet does give a longer delay.",
    why: [
      "Both parts go through the whole sheet, so one doesn't fall behind by the full thickness, only by a small amount that comes from the difference between the two speeds. If the indexes differ by 0.01, that's a hundredth of the thickness.",
      "Suppose two runners go 1,000 m, and one is 1 percent slower. At the end that runner is 10 m behind, not 1,000 m. To fall 300 m behind, the race would have to be 30 km long.",
    ],
    fix: "Ask how much delay each nanometer of the sheet gives. That's the difference between the two indexes. Then work out how many nanometers you need.",
    always: "Delay = thickness × difference of the indexes.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit along the way",
    thinking: "Your method was right. But nanometers, thousandths of a millimeter and millimeters are factors of 1,000 apart, and degrees and radians a factor of 57, and one of those steps got lost.",
    why: [
      "Compare your result with something you know. A human hair is about 0.07 mm thick, which is 70,000 nm, and a plastic film is roughly that size too. If yours comes out as thick as a book, a step is missing.",
      "Calculators have a trap of their own, because they may measure angles in radians. Test yours with tan 45°. If it doesn't say 1, change the setting.",
    ],
    fix: "Write the unit after every number, and only switch to the unit you're asked for at the end.",
    always: "Carry the units along, and test your calculator with tan 45° = 1.",
  },
];

const DEG = Math.PI / 180;
const sin = (d: number) => Math.sin(d * DEG), cos = (d: number) => Math.cos(d * DEG), tan = (d: number) => Math.tan(d * DEG);

/** Angles are written with two decimals, so that a sum or a difference of two of them comes out as it stands there. */
const hundredths = (degrees: number) => Math.round(degrees * 100) / 100, inDegrees = (degrees: number) => num(hundredths(degrees), 5);
/** The squares of sin 180° and cos 90° are nothing, and not 10⁻³². */
const tidy = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x);

/** Follows the arrow of the field through filters. Each one keeps only the part along its own line. Gives the brightness that is left. */
function arrowThrough(start: number, filters: number[]): number {
  let x = cos(start), y = sin(start);
  for (const f of filters) { const along = x * cos(f) + y * sin(f); x = along * cos(f); y = along * sin(f); }
  return x * x + y * y;
}
/** A jumble: the average over arrows in all directions. */
function jumbleThrough(filters: number[]): number { let sum = 0; for (let a = 0; a < 180; a += 3) sum += arrowThrough(a + 1, filters); return sum / 60; }
/**
 * Two shakings of the sizes a and b at right angles, the second one `late` degrees behind, watched through a filter for one cycle.
 * Gives the average brightness behind it, compared with all the light.
 */
function behindFilter(late: number, filter: number, a = 1, b = 1): number {
  let sum = 0;
  for (let t = 0; t < 360; t += 2) sum += (a * cos(t) * cos(filter) + b * cos(t - late) * sin(filter)) ** 2;
  return sum / 180 / ((a * a + b * b) / 2);
}
/** What the tip of the field draws, found by following it once around. */
function tipDraws(late: number): "line" | "other line" | "circle" | "ellipse" {
  let least = 9, most = 0, up = 0;
  for (let t = 0; t < 360; t += 1) { const x = cos(t), y = cos(t - late), far = Math.hypot(x, y); least = Math.min(least, far); if (far > most) { most = far; up = x * y; } }
  return most - least < 0.01 ? "circle" : least < 0.02 ? (up > 0 ? "line" : "other line") : "ellipse";
}
/** Light scattered once, seen at the angle a from the sunbeam: the brightness across the plane and in it, from a jumble of fields that shake the electrons. */
function skyLight(a: number): [across: number, within: number] {
  // The beam runs along x, and the eye looks along n in the plane of x and y.
  const n = [cos(a), sin(a), 0];
  let across = 0, within = 0;
  for (let k = 0; k < 60; k++) {
    const shake = [0, cos(3 * k + 1), sin(3 * k + 1)], along = shake[0] * n[0] + shake[1] * n[1], seen = shake.map((s, i) => s - along * n[i]);
    across += seen[2] ** 2 / 30; within += (seen[0] ** 2 + seen[1] ** 2) / 30;
  }
  return [across, within];
}
/** The share of the energy that comes back, from the two rules at the surface alone: the fields along it match, and no energy is lost. */
function comesBack(n: number, i = 0, level = true): number {
  const inside = Math.asin(sin(i) / n) / DEG;
  const b = solve((x) => { const a = level ? 1 + x : ((1 + x) * cos(i)) / cos(inside); return (1 - x * x) * cos(i) - n * a * a * cos(inside); }, -0.99999, 0.99999);
  return b * b;
}

/** For two equal shakings with this delay: what the tip draws, and what people take it for. */
function shapeProblem(r: Random): Made {
  const late = r.pick([0, 30, 45, 60, 90, 90, 120, 135, 150, 180, 180, 270, 270, 360, 360]), kind = late % 360 === 0 ? "line" : late === 180 ? "other line" : late % 180 === 90 ? "circle" : "ellipse";
  const NAMES = { line: "A straight line, slanting up to the right", "other line": "A straight line, slanting down to the right", circle: "A circle", ellipse: "An ellipse, a flattened circle" };
  const who = r.pick([["Two radio antennas send you two equally strong fields", "of the up-and-down one"], ["A beam of light is made of two equal shakings", "of the up-and-down one"], ["A sheet has split a beam into two equal shakings", "of the up-and-down one"], ["Two equal shakings travel in one laser beam", "of the up-and-down one"]] as const);
  const cancel = { text: "Nothing, because the two cancel", value: "Nothing, because the two cancel", why: "That only happens to waves along the same line. A push to the right can never undo a push up.", mistake: "wrong-rule" };
  const pick = (k: keyof typeof NAMES, why: string, mistake: string) => ({ text: NAMES[k], value: NAMES[k], why, mistake });
  const cyc = late === 360 ? "a whole cycle" : late === 180 ? "half a cycle" : late === 90 ? "a quarter of a cycle" : late === 270 ? "three quarters of a cycle" : `${late}°`;
  return {
    question: `${who[0]}, one left and right and the other up and down. ${late === 0 ? "Both reach their peaks at the same moment." : `The peaks ${who[1]} come ${cyc} later${late === 360 || late === 180 ? "" : " than the other's"}.`} Which path does the tip of the total field draw?`,
    right: { text: NAMES[kind], value: NAMES[kind], why: { line: "Both reach their peaks together, right with up. A delay of a whole cycle looks like no delay at all.", "other line": "When one is at its peak to the right, the other is at its lowest. So the tip moves between down on the right and up on the left.", circle: "When one part is at its peak, the other is passing zero, and the tip stays at the same distance from the middle the whole time.", ellipse: "The peaks don't come together, and they aren't a quarter apart either. The path is open, but it reaches farther along one slant than along the other." }[kind] },
    wrong: {
      line: [pick("circle", late === 360 ? "A whole cycle late looks just like being on time. For a circle, the delay has to be a quarter." : "For a circle, one part has to be at its peak while the other passes zero. Here both peak together.", late === 360 ? "more-is-more" : "wrong-rule"), pick("other line", "On that slant, the up part would have to be at its lowest when the other is farthest to the right.", "wrong-rule"), cancel],
      "other line": [cancel, pick("circle", "That takes a quarter of a cycle. Half a cycle brings the two back onto one line, on the other slant.", "more-is-more"), pick("line", "On that slant both peaks come together. Here one is up when the other is to the left.", "wrong-rule")],
      circle: [pick("line", "For a line, both have to pass zero together. Here one is at its peak when the other passes zero.", "wrong-rule"), pick("ellipse", "When the two are equally strong, the distance from the middle never changes, because cos² + sin² is 1.", "grows-evenly"), cancel],
      ellipse: [pick("circle", "Only a quarter of a cycle gives a circle. With this delay, the tip swings farther out along one slant than along the other.", "grows-evenly"), pick(late > 90 ? "other line" : "line", "For a line, both have to pass zero together. With this delay, the tip never goes through the middle.", "wrong-rule"), cancel],
    }[kind],
    solution: ["Follow the tip. One part tells you how far right it is, and the other how far up.", { line: "Both parts are at 1 together, at 0 together and at −1 together.", "other line": "When one is at 1, the other is at −1, and both pass 0 together.", circle: "When one is at 1, the other is at 0. A quarter of a cycle later they've traded places.", ellipse: `When one is at 1, the other is at cos ${late}° = ${num(cos(late), 2)}. They never pass 0 together.` }[kind], { line: "So the tip runs along one line, up to the right and down to the left.", "other line": "So the tip runs along a line again, but on the other slant.", circle: "The distance from the middle is √(cos² + sin²) = 1 the whole time, so it's a circle.", ellipse: "So the tip goes around the middle, but farther out along one slant than along the other." }[kind]],
    sense: "Picture two hands on one pencil, one moving it sideways and the other up and down, each with its own timing.",
    proof: () => NAMES[tipDraws(late)],
  };
}

const kindsOfShaking = fromCases({
  1: [
    (r) => {
      const lamp = r.pick(["a light bulb", "the Sun", "a candle", "a street lamp"]);
      return {
        question: `At any instant, the field in the light of ${lamp} points in some direction. So why do we call this light unpolarized?`,
        right: ["The direction keeps jumping at random, far too fast to follow", "On average, no direction is preferred. Each atom sends a short wave train with its own direction, and the next one has another."],
        wrong: [["The field goes back and forth so fast that it has no direction", "In the light of a laptop screen it goes back and forth just as fast, and a filter finds its line right away. Here it's the line itself that keeps jumping.", "all-light-alike"], ["The field goes around in a circle, so it points everywhere", "That would be circular light, which is well ordered. Here there's no order that lasts longer than a moment.", "all-light-alike"]],
        solution: ["A source like this has a vast number of atoms, and each one sends out short wave trains.", "Every train has its own direction and its own timing.", "So the total field changes its line at random, at least a hundred million times a second. An instrument that's slower than that can't find a direction."],
        sense: "If you could look for a short enough moment, you'd catch a line. A moment later there would be a different one.",
        because: "Turn a filter in front of it, and half of the light gets through at every angle. If one direction were preferred, you'd see it.",
      };
    },
    (r) => {
      const what = r.pick(["a dot of ink", "a pencil line", "a printed letter"]), who = r.pick(PEOPLE);
      return {
        question: `${who} puts a clear crystal of calcite on ${what} and sees it double. What's the difference between the light of the two images?`,
        right: ["One shakes at right angles to the other", "The crystal has split the light into its two shakings and sent them along two different paths."],
        wrong: [["One is bright, and the other is just a faint reflection of it", "A window pane can do that, with its two faces. Here both images are equally bright, because the light was shared between two paths.", "wrong-rule"], ["There is none, because it's the same light twice", "It looks the same to your eye, but a filter shows that each image has only one kind of shaking.", "all-light-alike"]],
        solution: ["The light from paper is a jumble, with equal amounts of both shakings.", "In calcite the two have different speeds, and one of them drifts off to the side.", "So they come out in two places, and each image has only one kind of shaking."],
        sense: "One of the first good polarizers was made this way, by getting rid of one of the two rays.",
        because: "Turn a filter over the crystal. First one image goes out, and a quarter turn later the other one does.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), test = r.pick(["turns a polarizing filter in front of them, and both stay equally bright", "looks at both through polarizing sunglasses and tilts them, and neither beam changes"]);
      return {
        question: `Two beams are equally bright. One is circular light, and the other comes from a lamp. ${who} ${test}. How can ${who} find out which is which?`,
        right: ["Put a quarter-wave plate in front of the filter and turn the filter again", "The plate adds a quarter wave of delay or takes one away. That turns the circle into a line, and a filter can block a line."],
        wrong: [["It can't be done, because beams that look alike behind every filter are the same", "One test finds no difference, but another one does. In circular light the delay is fixed, and in the lamp's light it keeps jumping.", "all-light-alike"], ["Turn the filter so fast that it catches the circle on one side", "The field goes around about 600 million million times a second. Nobody can turn a filter like that.", "light-as-rope"], ["Use two filters, one behind the other, and turn them both", "Behind the first filter both beams are the same, a line along the filter. The second one can't tell what they used to be.", "dark-glass"]],
        solution: ["A filter alone passes half of the light at every angle, for both beams.", "Behind a quarter-wave plate, the circular light has a delay of half a wave or none, and either way that's a line.", "The lamp's light stays a jumble, because a random delay plus a fixed one is still random.", "So behind the plate, you can block one beam by turning the filter, but not the other."],
        sense: "The glasses in many 3D movie theaters work this way, with a quarter-wave sheet and a filter behind it.",
        because: "The two beams differ in their delay. So only something that changes the delay can bring that out, and a filter alone doesn't.",
      };
    },
    (r) => {
      const what = r.pick(["a dot of ink", "a star on a map", "a single word"]), order = r.pick(["the left one", "the upper one"]);
      return {
        question: `Under a piece of calcite you see two images of ${what}. You hold a polarizing filter over it and turn it until ${order} is gone. What do you see if you turn the filter another 45°?`,
        right: ["Both images, equally bright", "Now the filter is halfway between the two shakings, so it passes cos² 45°, or half, of each."],
        wrong: [["Only the other image, as before", "The missing one comes back as soon as you turn the filter away from that position. It's only blocked at exactly a right angle to its shaking.", "dark-glass"], ["Neither of them", "No filter can block both. They shake at right angles to each other, so whatever blocks one passes the other.", "all-light-alike"]],
        solution: ["The two images shake at right angles to each other.", "When the filter blocks one, it's lined up with the other.", "Turned by 45°, it makes the same angle with both, so it passes cos² 45° = 0.5 of each."],
        sense: "Turn it another 45°, and the other image is gone.",
        because: "When the filter is at the same angle to both shakings, it has no way to favor one, so it has to treat them alike.",
      };
    },
    (r) => {
      const [late, shape] = r.pick([[90, "a circle"], [45, "an ellipse"], [180, "a line on the other slant"], [120, "an ellipse"]] as const);
      return {
        question: `Two equal shakings at right angles arrive in step, and the light has a certain brightness. Now one of them is delayed by ${late}°, so the tip draws ${shape}. What happens to the brightness?`,
        right: ["It stays exactly the same as it was", "At right angles, the two can't help or hinder each other. By Pythagoras their squares add, no matter what the delay is."],
        wrong: [[late === 180 ? "It falls to zero, because they're half a cycle apart" : "It drops, because they're out of step", "That's true for two waves along the same line, but a push to the right can't undo a push up.", "wrong-rule"], ["It grows, because the tip now covers more ground", "The size of the path isn't the energy. What counts is the average of the field squared, and that hasn't changed.", "more-is-more"]],
        solution: ["Brightness goes as the field squared, averaged over a cycle.", "The two parts are at right angles, so at every moment the square of the whole field is the sum of their squares.", "The average of each square doesn't depend on the timing, so the brightness stays the same."],
        sense: "On a circle the square is always 1. On a line it swings between 2 and 0, with an average of 1.",
        because: "Let each shaking warm its own thermometer behind its own filter. A delay changes neither reading, and the total energy is their sum.",
      };
    },
  ],
  3: [
    (r) => {
      const hand = r.pick(["clockwise", "counterclockwise"]), other = hand === "clockwise" ? "counterclockwise" : "clockwise", who = r.pick(["A laser beam", "A radio wave", "The light for one eye in a 3D movie"]);
      return {
        question: `${who} is circular, and as you see it, the tip of its field goes around ${hand}. It passes through a half-wave plate. How does it come out?`,
        right: [`Circular, with the tip going ${other}`, "Adding half a cycle turns a quarter into three quarters, so the part that used to come late now comes early."],
        wrong: [["Linear, on a line turned by 90°", "That's what the plate does to a line. A circle already has a quarter wave of delay, and adding half a wave doesn't make that zero or a half.", "wrong-rule"], ["Not at all, because the two parts cancel", "They're at right angles, so they never cancel, whatever the delay is.", "wrong-rule"], [`Circular, still ${hand}, because a circle looks the same from every side`, "Its shape does look the same. But which way it goes depends on which part is late, and the plate has changed that.", "all-light-alike"]],
        solution: ["Circular light is two equal shakings with a quarter of a cycle between them.", "The plate puts one part another half cycle behind, and a quarter plus a half makes three quarters.", "Three quarters behind is the same as a quarter ahead. So it's a circle again, but now the other part leads.", `The tip goes ${other}.`],
        sense: "Put a second half-wave plate behind the first, and the tip goes the original way again.",
        because: "Say the tip is at the right now and at the top a quarter of a cycle later. Half a cycle of delay flips only the up-and-down part, so the tip goes to the bottom instead.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), light = r.pick(["Linear light on a slant of 45° to the molecules", "Light that shakes halfway between the two directions of the plate"]);
      return {
        question: `${light} goes through a quarter-wave plate and comes out circular. ${who} puts a second one of the same kind behind it, lined up the same way. How does the light come out now?`,
        right: ["Linear, but now on the other slant", "The two delays add up to half a wave, and that turns the line by 90°."],
        wrong: [["Circular again, only stronger", "Two plates don't make a stronger circle. A quarter and a quarter make a half, and half a wave gives a line.", "more-is-more"], ["Linear, on the old slant, because the second plate undoes the first", "It would if you turned it by 90°. Lined up the same way, it delays the same part once more.", "wrong-rule"]],
        solution: ["The first plate puts one part a quarter of a wave behind.", "The second one is lined up the same way, so it puts the same part another quarter behind.", "Together that's half a wave, so when one part is at its peak, the other is at its lowest. The tip runs along the other slant."],
        sense: "Four of these plates make a whole wave, and the light comes out just as it went in.",
        because: "Think of the two plates as one that's twice as thick. Twice the thickness gives twice the delay, and that's half a wave.",
      };
    },
    (r) => {
      const thing = r.pick(["a ruler", "a needle", "a thin wire", "a line of ink"]);
      return {
        question: `Light from ${thing} hits the flat face of a calcite crystal at a right angle. Half of it goes straight through, but the other half slants off inside. According to the law of refraction, all of it should go straight through. How can this be?`,
        right: ["For one shaking, the speed depends on the direction", "Its small waves are squashed balls that lean. The front stays parallel to the face, as the law says, but it touches each ball off to one side, and that's where the light goes."],
        wrong: [["The crystal has layers of tiny prisms, and they bend one half", "Then the colors would spread too, and both halves would bend. The crystal is the same all the way through.", "dye-or-prism"], ["One half has a larger index, so it bends more", "Straight on, no index bends anything, because sin 0° is 0 whatever n is. It takes a speed that changes with direction.", "wrong-rule"]],
        solution: ["Each point of a wave front sends out a small new wave, and the new front is the sheet that touches all of them.", "For the ordinary ray these are round balls, and the sheet touches each one straight ahead.", "For the other ray they're squashed and tilted, because the light goes at different speeds in different directions.", "So the sheet touches them off to one side. The front stays parallel, but the light drifts sideways."],
        sense: "It's like someone who faces straight ahead but walks at a slant.",
        because: "Turn the crystal on the page, and only that one image walks around the other. So the sideways step depends on the crystal, not on the angle the light comes in at.",
      };
    },
  ],
});

/** Light that can really be polarized by so many percent. The sky reaches about 80, glare and a rainbow more. */
const sourceOf = (r: Random, percent: number): string => r.pick(["the glare from a wet road", "the shine on a shop window", ...(percent <= 40 ? ["the light of a hazy sky"] : percent <= 80 ? ["the light of a clear sky", "the glare from a lake"] : ["the glare from a calm lake", "the light of a bright rainbow"])]);
/** Partly polarized light, measured with a filter that is turned. */
function partlyPolarized(r: Random, level: Level): Made | null {
  const most = r.pick([50, 55, 60, 65, 70, 75, 80, 85, 90, 95]), scale = r.pick([1, 2, 4, 5, 10]), hi = most * scale, lo = (100 - most) * scale, share = 100 * ((hi - lo) / (hi + lo));
  if (most === 50) return null;
  if (level === 2) { const source = sourceOf(r, 2 * most - 100); return {
    question: `You turn a polarizing filter in front of ${source}. At its brightest, a meter behind the filter reads ${num(hi)}, and a quarter turn later it reads ${num(lo)}. How strongly is this light polarized, in percent?`,
    right: { value: share, why: `One kind is ahead by ${num(hi)} − ${num(lo)} = ${num(hi - lo)} parts out of ${num(hi + lo)}, and that's ${num(share)} percent.` },
    wrong: [
      { value: most, why: "That's the fraction of the stronger kind, which would be 50 percent even in a complete jumble. What counts is how far it's ahead.", mistake: "next-door", work: [`${num(hi)}/(${num(hi)} + ${num(lo)}) = ${num(most / 100)}`] },
      { value: 100 * (1 - lo / hi), why: "You compared the difference with the stronger kind alone. It has to be compared with all the light, both kinds together.", mistake: "one-part-only", work: [`(${num(hi)} − ${num(lo)})/${num(hi)} = ${num(1 - lo / hi)}`] },
      { value: (100 * lo) / hi, why: "That compares the weaker kind with the stronger one, and it gets smaller as the light gets more polarized.", mistake: "next-door", work: [`${num(lo)}/${num(hi)} = ${num(lo / hi)}`] },
    ],
    typed: { unit: "%", hint: "How much more is there of one kind than of the other? Compare that with all the light." },
    solution: [`At its brightest the filter passes the stronger kind, ${num(hi)}. A quarter turn later it passes the weaker one, ${num(lo)}.`, `All the light together is ${num(hi)} + ${num(lo)} = ${num(hi + lo)}.`, `The stronger kind is ahead by ${num(hi - lo)}, and ${num(hi - lo)}/${num(hi + lo)} = ${num(share / 100)}, or ${num(share)} percent.`],
    sense: "A lamp would read the same at every angle and come out as 0, while a laser could come out as 100.",
    // Another way: take out equal parts of both kinds as a jumble. What is left over is all of one kind.
    proof: () => { let a = hi, b = lo, jumble = 0; while (b > 1e-9) { const bit = Math.min(b, scale / 10); a -= bit; b -= bit; jumble += 2 * bit; } return (100 * a) / (a + jumble); },
  }; }
  const p = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), dim = 100 - p, bright = 100 + p, source = sourceOf(r, p);
  return {
    question: `${capital(source)} is ${p} percent polarized. You look at it through a polarizing filter and turn the filter. How many times brighter is it at the best angle than at the worst?`,
    right: { value: bright / dim, why: `Out of 100 parts, ${num(50 + p / 2)} shake one way and ${num(50 - p / 2)} the other, and the filter passes one or the other: ${num(50 + p / 2)}/${num(50 - p / 2)} = ${num(bright / dim)}.` },
    wrong: [
      { value: 100 / dim, why: "You let everything through at the best angle. But half of the jumble is always stopped, even there.", mistake: "one-part-only", work: [`100/${dim} = ${num(100 / dim)}`] },
      { value: p / dim, why: "You compared the polarized part with the rest. But the filter also passes half of the jumble at every angle.", mistake: "one-part-only", work: [`${p}/${dim} = ${num(p / dim)}`] },
      { value: Math.sqrt(bright / dim), why: "That's the factor for the field. A meter and your eye go by its square.", mistake: "field-for-brightness", work: [`√${num(bright / dim)} = ${num(Math.sqrt(bright / dim))}`] },
      { value: dim / bright, why: "This is upside down, because the best angle has to be the brighter one.", mistake: "upside-down", work: [`${num(50 - p / 2)}/${num(50 + p / 2)} = ${num(dim / bright)}`] },
    ],
    typed: { unit: "times", hint: `Take 100 parts of light. Which two numbers add up to 100 and differ by ${p}?` },
    solution: [`${p} percent polarized means that out of 100 parts, one kind is ahead by ${p}.`, `The two kinds add up to 100, so they are ${num(50 + p / 2)} and ${num(50 - p / 2)}.`, `The filter passes the first at the best angle and the second at the worst: ${num(50 + p / 2)}/${num(50 - p / 2)} = ${num(bright / dim)} times.`],
    sense: "For a complete jumble the answer would be 1. If the light were completely polarized, the worst angle would be dark.",
    // Another way: mix a pure line with a jumble and send both through a filter at two angles.
    proof: () => { const at = (f: number) => (p / 100) * arrowThrough(0, [f]) + (1 - p / 100) * jumbleThrough([f]); return at(0) / at(90); },
  };
}

const handedCases = fromCases({
  1: [
    (r) => {
      const [liquid, way] = r.pick([["sugar water", "clockwise"], ["honey thinned with water", "counterclockwise"], ["corn syrup", "clockwise"], ["dissolved amino acid", "clockwise"]] as const);
      const what = r.pick(["You flip the tube end for end", "You shake the tube well", "You stir the liquid backward"]);
      return {
        question: `A tube of ${liquid} turns the line of polarized light ${way}, as seen by someone looking toward the lamp. ${what} and measure again. What do you find?`,
        right: [`It still turns ${way}, by the same angle`, "The molecules point in all directions anyway. Each one keeps its handedness however it lies, the way a screw does."],
        wrong: [[`It now turns the light ${way === "clockwise" ? "counterclockwise" : "clockwise"}`, "That would be true if the molecules were like arrows. But a right-handed screw is right-handed from both ends.", "arrow-not-screw"], ["It doesn't turn the light anymore, because the molecules are out of order", "They were never in order. In a liquid, molecules point every which way from the start.", "arrow-not-screw"]],
        solution: ["In a liquid the molecules point in all directions, before and after.", "What they have in common is their handedness, and flipping or tumbling doesn't change that.", `So the light turns ${way} again, by the same angle.`],
        sense: "Only the mirror-image molecules would turn the light the other way.",
        because: "If it mattered which way the molecules point, the angle would jump around while they tumble, many billions of times a second. But it stays perfectly steady.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["sugar water", "sticky tape"], ["corn syrup", "a sheet of mica"], ["sugar water", "a stretched plastic film"]] as const);
      return {
        question: `Between two filters you put first ${b} and then a glass of ${a}. You turn each of them slowly around the beam, like a steering wheel. For which one does the light behind the second filter change as you turn it?`,
        right: [`Only for the ${b.replace(/^a /, "")}`, "It's built differently along one line than across it, and that line turns with the wheel. The liquid has no line like that."],
        wrong: [[`Only for the ${a}, because it's the one that turns the light`, "It turns the light by the same angle in every position. Its molecules point in all directions, so no position is special.", "arrow-not-screw"], ["For both of them, because both change the shaking", "Both do, but in different ways. The liquid has no direction in it that you could turn.", "all-light-alike"]],
        solution: [`${capital(b)} has an orderly structure, so light goes at one speed along a certain line and at another speed across it. What it does depends on the angle between that line and the light.`, `In ${a} the molecules point every which way, so it's the same along every line.`, `So turning it like a wheel only changes what you see for the ${b.replace(/^a /, "")}.`],
        sense: "This is a quick way to tell the two effects apart.",
        because: "Suppose a friend turns one of them while you look away. With the liquid you could never tell how far it was turned, because nothing in it points anywhere.",
      };
    },
  ],
  2: [
    (r) => {
      const maker = r.pick(["A chemist makes an amino acid from simple gases", "A chemist makes a sugar from simple ingredients, with no help from anything living,", "A factory makes a handed substance from oil, with no handed helper,"]);
      return {
        question: `${maker} and dissolves it. The same substance from a plant clearly turns polarized light. What does the artificial one do?`,
        right: ["Nothing, because it has equal numbers of both hands", "For every molecule that tilts the line one way, there's a mirror image that tilts it back."],
        wrong: [["The same, because it's the same substance", "It has the same atoms, joined in the same order. But half of the molecules are mirror images, and they turn the light the other way.", "all-light-alike"], ["It turns the light the other way, because it isn't natural", "For that, all of the molecules would have to be mirror images. Chance makes both kinds in equal numbers.", "arrow-not-screw"]],
        solution: ["Simple ingredients have no handedness, so nothing in them prefers right over left.", "So by pure chance, the reaction makes both hands equally often.", "Half of the molecules turn the line one way and half turn it back, so nothing is left over."],
        sense: "Living things build their molecules with handed tools, so they make almost only one kind.",
        because: "Watch the whole process in a mirror. You'd see the same simple ingredients reacting in the same way, so the result has to look the same in the mirror too, and only an equal mixture does.",
      };
    },
    (r) => {
      const [jar, liquid] = r.pick([["a tall glass of corn syrup", "syrup"], ["a long tube of sugar water", "sugar water"], ["a jar of clear honey", "honey"]] as const);
      return {
        question: `White light goes through a filter, then through ${jar}, then through a second filter. You see a color, and it changes as you turn the second filter. Where does the color come from?`,
        right: ["Each color gets turned by its own angle along the way", "That means the filter treats each color differently. Blue is turned more than twice as far as red. The colors whose line is nearly across the filter lose the most, and what's left is colored."],
        wrong: [[`The ${liquid} has a color of its own`, "Without the filters it looks clear, or just a little yellow, and turning a filter wouldn't change the color of a dye.", "dye-or-prism"], [`The ${liquid} spreads the colors to different places, like a prism`, "All the colors leave from the same place. They differ in the line they shake along.", "dye-or-prism"]],
        solution: ["The first filter makes all colors shake along one line.", `In the ${liquid} blue is turned farthest and red least, so behind it each color shakes along its own line.`, "The second filter passes cos² of the angle to each line. Some colors get through well and others badly, so the sum is colored."],
        sense: "With yellow light alone you'd see no colors, only brighter and darker.",
        because: `Make the path through the ${liquid} twice as long, and the colors change, though nothing else is new. A dye would only get deeper.`,
      };
    },
    (r) => {
      const turned = r.pick([20, 25, 30, 33, 40]);
      return {
        question: `Two filters are crossed, and it's dark. When you put a short tube of sugar water between them, some light gets through. You turn the second filter ${turned}° clockwise, and it's dark again. What does that tell you?`,
        right: [`The sugar turned the line of the light by ${turned}° clockwise`, "It's only dark when the filter is at right angles to the line. So the line has turned just as far as the filter."],
        wrong: [[`The sugar turned the line of the light by ${90 - turned}° clockwise`, `${90 - turned}° is how far you'd have to turn the filter the other way to line it up with the light. When you look for the dark, you're following the line itself.`, "other-line"], [`The sugar has absorbed all the light that shakes at ${turned}°`, "Sugar water is clear and doesn't absorb any of it. The filter stops the light, because it's across the line.", "dark-glass"]],
        solution: ["Without sugar, it's dark when the filter is at right angles to the line of the light.", "With sugar, the line has a new direction, so the old position isn't at right angles to it anymore.", `After turning by ${turned}°, the filter is at right angles again. So the line has turned by exactly ${turned}°.`],
        sense: "Looking for the darkest spot is much more exact than looking for the brightest, because a small turn makes a big difference there.",
        because: "Turn the filter back to where it was and use a tube half as long. Now it gets dark after half the turn, so the filter really is following what the sugar does.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, twist] = r.pick([["A box is filled with a thousand small wire coils, all wound to the right, tossed in every which way", "to the right"], ["A foam holds a thousand small wire coils, all wound to the left, pointing every which way", "to the left"]] as const), other = twist === "to the right" ? "to the left" : "to the right";
      return {
        question: `${thing}. It turns the line of microwaves that pass through. What would make it turn them the other way?`,
        right: [`Using coils that are all wound ${other} instead`, "Only the mirror image of a coil has the other handedness, and then every tilt goes to the other side."],
        wrong: [["Turning the whole thing around, so the waves enter from the other side", "Seen from the other end, each coil still winds the same way, so nothing changes.", "arrow-not-screw"], ["Turning every single coil around", "A coil turned around is the same coil. They pointed every which way before, so half of them were turned around already.", "arrow-not-screw"], ["Using twice as many coils", "That turns the line twice as far, but to the same side.", "more-is-more"]],
        solution: ["Each coil makes the electrons go around while they go along, and that adds a small sideways wave to one side.", "Which side it is depends only on how the wire winds, not on where the coil points.", "Turning the whole thing or the single coils keeps the winding. Only a coil wound the other way does the opposite."],
        sense: "People have really done this with microwaves, and it shows how sugar molecules do it with light.",
        because: "Look at the box in a mirror. There every coil winds the other way, and the line of the waves turns the other way too. So the two belong together.",
      };
    },
    (r) => {
      const coil = r.pick(["In a small coil of a handed molecule", "In a wire coil that is much smaller than the wave"]);
      return {
        question: `${coil}, the electrons run to the left on the lamp's side and to the right on your side, all at the same moment. So the two sides send you opposite sideways waves. But one wave has a little farther to go, so a small leftover remains. When is it largest?`,
        right: ["When the two waves pass through zero", "That's where a wave changes fastest, so being a little late makes the biggest difference."],
        wrong: [["When the two waves are at their peaks", "Near its peak a wave hardly changes. Even if one is a little late, the two are nearly equal and cancel well.", "wrong-rule"], ["Never, because two opposite waves always cancel", "Only if they arrive at the same moment. Here one is a little late, so something is left over.", "wrong-rule"]],
        solution: ["One of the two waves arrives a tiny bit later than the other.", "The leftover is the difference between a wave and the same wave a moment later, so it depends on how fast the wave changes.", "A wave changes fastest on its way through zero, and not at all at its peak. So that's where the leftover is largest."],
        sense: "So the leftover has its peak a quarter of a cycle away from the peaks of the two waves, and that's exactly what puts it in step with the beam.",
        because: "Check it with cosines. From 0° to 5° the cosine falls from 1 to 0.996, but from 85° to 90° it falls from 0.087 to 0. The second step is more than twenty times as large.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "two-shakings", name: "Any light is two shakings", concept: true,
    spot: "The question is about lines, circles, ellipses or a jumble: what kind of light it is, how two shakings at right angles combine, or how to tell them apart.",
    teach: [
      "There's a drawing toy with two knobs. The left knob moves the pen sideways, and the right one moves it up and down. Give one knob to each of two children, and let them turn back and forth in the same rhythm. If they move together, the pen draws a slanted line. If one starts a quarter of a cycle later, it draws a circle. All light is made like this, from one shaking left and right, one up and down, and a delay between them.",
      "Let's follow the numbers for the circle. When the first is at 1, the second is passing 0. A quarter of a cycle later the first is at 0 and the second at 1. Halfway between, both are at 0.71, and √(0.5 + 0.5) is 1 again. So the pen is always the same distance from the middle.",
      "Neither child can undo what the other one does, because sideways never cancels up and down. So the total brightness is the sum of the two, whatever the delay is.",
      "A lamp is like two children who keep changing their rhythm and strength without any plan, so no line or circle ever lasts. And a crystal like calcite separates the two shakings and sends each one along its own path.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "At a delay of 90° the path is a circle. Does the tip ever pass through the middle then? And what will you see at 180°: a larger circle, a line, or nothing? Move the slider slowly to 180°.",
      saw: "On the circle, the tip never comes near the middle. At 180° the path is a line again, on the other slant. It hasn't vanished, because the two can't cancel. Beyond that, the tip goes around the other way.",
    },
    plan: [
      "Split the light into two shakings at right angles, and say how strong each one is.",
      "Find the delay between them. None or half a cycle makes a line, and for equal shakings a quarter makes a circle. Anything else gives an ellipse, and if the delay jumps at random, it's a jumble.",
      "For the brightness, add the squares. The delay doesn't matter.",
      "To tell two kinds of light apart, look for a test where the delay matters, like a sheet that adds to it with a filter behind.",
    ],
    say: {
      ask: "Circular light and lamp light both get through a filter equally well at every angle. So what's the difference?",
      points: ["Both have two shakings at right angles, equally strong", "In circular light, the delay between them stays a quarter of a cycle", "In lamp light, the delay and the sizes jump at random", "A quarter-wave plate turns the circle into a line, which a filter can block"],
      model: "Both are made of two equal shakings at right angles, so a filter always passes half, whatever angle I hold it at. But in circular light one of them is always exactly a quarter of a cycle behind the other, and in lamp light that delay jumps around at random. If I add another quarter with a thin plate, the circle becomes a straight line, and a filter can block that. The jumble stays a jumble.",
    },
    step: "Circles and ellipses",
    before: { lesson: "interference", what: "what a delay between two waves is, and why brightness goes as the square" },
    make: (r, level) => (level === 1 ? (r.chance(0.6) ? shapeProblem(r) : kindsOfShaking(r, 1)) : r.chance(0.35) ? partlyPolarized(r, level) : kindsOfShaking(r, level)),
  },
  {
    id: "filter-share", name: "How much a filter lets through",
    spot: "Light meets one or more filters, with angles between them, and you're asked how much comes out. Or you know how much comes out and have to find the angle.",
    teach: [
      "Imagine pushing a drawer that's stuck. If you push straight, your whole push helps. If you push at a slant, only part of it does, and the rest just presses against the side. A filter treats the field that way. Only the part along its own line counts, and that part is E cos θ.",
      "In numbers, the field that gets through is 0.87 of the whole at 30°, 0.71 at 45°, 0.5 at 60° and nothing at 90°. But your eye goes by the square, which gives 0.75, 0.5, 0.25 and 0. So the fraction of the light is cos² θ.",
      "Behind the filter, the light starts fresh. It shakes along the filter's line, and nothing about it remembers how it shook before. So for the next filter, only the angle between those two filters matters.",
      "Lamp light has all angles in it. For every angle that passes 0.75 there's another that passes 0.25, and so on, so on average it's a half. That's why the first filter after a lamp always takes half, and each one after that passes its own cos² θ.",
    ],
    see: {
      demo: { plot: "malus" },
      guess: "Two filters are lined up, and you turn one of them. At 30°, a third of the way to darkness, how much light gets through: two thirds, or more? And at 60°? Read it off with the slider.",
      saw: "At 30° it's 75 percent, more than two thirds. At 60° it's 25 percent, less than one third. The light drops slowly at first, fastest at 45°, and slowly again at the end.",
    },
    plan: [
      "Start at the source. Is the light polarized, or a jumble? A jumble loses half at the first filter.",
      "Go to the next filter, and find the angle between the line of the light and the line of this filter.",
      "Multiply by cos² of that angle. From here on, the light shakes along this filter.",
      "Do the same for each filter, and multiply all the fractions.",
      "To go backward, take the square root of the fraction and then find the angle with that cosine.",
    ],
    say: {
      ask: "Two crossed filters are dark. How can a third filter between them let light through, when all it can do is take light away?",
      points: ["Behind the first filter, the light shakes along one line, at 90° to the last filter", "The middle filter passes the part along its own slanted line", "Behind it, the light shakes on that slant", "Now the last filter meets it at less than 90°, so some gets through"],
      model: "It's dark because the light is at right angles to the last filter. The one in the middle does take some light away, but it also changes what's left, because behind it the light shakes along its own slanted line. That line isn't at right angles to the last filter anymore, so some of it gets through. At 45°, each of the two passes half, and a quarter comes out.",
    },
    step: "Split the field, then square",
    before: { lesson: "vectors", what: "how to split an arrow into two parts, and what the cosine has to do with it" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const angle = 5 * r.int(2, 16), share = cos(angle) ** 2, kind = r.int(0, 2), P = r.pick([2, 4, 5, 8, 10, 20, 40, 50]);
        const story = [
          `The light of a laptop screen is polarized. You hold a filter in front of it and turn it ${angle}° from the position where it passes everything.`,
          `A laser beam shakes straight up and down and carries ${P} milliwatts. It meets a filter whose passing direction leans ${angle}° away from upright.`,
          `Light comes out of one polarizing filter and meets a second one. Their passing directions are ${angle}° apart.`,
        ][kind], S = kind === 1 ? P : 100, unit = kind === 1 ? "mW" : "%";
        const out = (x: number) => (kind === 1 ? `${P} × ${num(x, 4)} = ${num(P * x)} mW` : `${num(100 * x)} percent`);
        return {
          question: `${story} ${kind === 1 ? "How many milliwatts get through?" : kind === 0 ? "What percent of the light gets through?" : "What percent of the light that reaches the second one gets through?"}`,
          right: { value: S * share, why: `The part of the field along the passing direction is cos ${angle}° = ${num(cos(angle))}. The light goes as its square, ${num(share)}: ${out(share)}.` },
          wrong: [
            { value: S * cos(angle), why: "That's the fraction of the field. The brightness goes as its square.", mistake: "field-for-brightness", work: [`cos ${angle}° = ${num(cos(angle))}`, out(cos(angle))] },
            { value: S * sin(angle) ** 2, why: "That's the part the filter takes away. The angle is measured from the passing direction, so you need the cosine here.", mistake: "other-line", work: [`sin² ${angle}° = ${num(sin(angle) ** 2)}`, out(sin(angle) ** 2)] },
            { value: S * (1 - angle / 90), why: "The light doesn't drop evenly with the angle. It goes as the square of the cosine.", mistake: "grows-evenly", work: [`1 − ${angle}/90 = ${num(1 - angle / 90)}`, out(1 - angle / 90)] },
          ],
          typed: { unit, hint: "First find the part of the field along the passing direction. Then square it." },
          solution: [`Split the field into a part along the passing direction and a part across it. The first is cos ${angle}° = ${num(cos(angle), 4)} of the whole.`, "Only this part gets through, and the brightness goes as its square.", `${num(cos(angle), 4)}² = ${num(share)}. That makes ${kind === 1 ? out(share) : `${num(100 * share)} percent`}.`],
          sense: angle < 45 ? "The filter is closer to lined up than to crossed, so more than half gets through." : angle === 45 ? "At 45° the two parts are equally large, so exactly half gets through." : "The filter is closer to crossed than to lined up, so less than half gets through.",
          proof: () => S * arrowThrough(0, [angle]),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const angle = 5 * r.int(2, 16), share = 0.5 * cos(angle) ** 2, lamp = r.pick(["A lamp", "A flashlight", "The light of a cloudy sky", "A candle"]);
          return {
            question: `${lamp} shines through two polarizing filters, one behind the other. Their passing directions are ${angle}° apart. What percent of the light comes out?`,
            right: { value: 100 * share, why: `The first filter passes half of the jumble. The second one passes cos² ${angle}° = ${num(cos(angle) ** 2, 4)} of that: ½ × ${num(cos(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.` },
            wrong: [
              { value: 200 * share, why: "That's what the second filter does by itself. The first one has already taken half of the light.", mistake: "one-part-only", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
              { value: 50 * cos(angle), why: "The cosine is the fraction of the field. Square it to get the light.", mistake: "field-for-brightness", work: [`½ × ${num(cos(angle), 4)} = ${num(0.5 * cos(angle))}`] },
              { value: 50 * sin(angle) ** 2, why: "That's what the second filter takes away.", mistake: "other-line", work: [`½ × sin² ${angle}° = ${num(0.5 * sin(angle) ** 2)}`] },
              { value: 50 * (1 - angle / 90), why: "The light doesn't drop evenly with the angle.", mistake: "grows-evenly", work: [`½ × (1 − ${angle}/90) = ${num(0.5 * (1 - angle / 90))}`] },
            ],
            typed: { unit: "%", hint: "There are two filters, so two fractions. What does the first one do to a jumble?" },
            solution: ["The light is a jumble of all angles, so the first filter passes half of it, 50 percent.", "Now all of it shakes along the first filter.", `The second one is turned by ${angle}°, so it passes cos² ${angle}° = ${num(cos(angle), 4)}² = ${num(cos(angle) ** 2, 4)} of what reaches it.`, `0.5 × ${num(cos(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
            sense: "It can never be more than 50 percent, whatever the angle is.",
            proof: () => 100 * jumbleThrough([0, angle]),
          };
        }
        if (kind === 1) {
          const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 85, 90, 95]), angle = Math.acos(Math.sqrt(p / 100)) / DEG;
          const story = r.pick(["A filter in front of a laptop screen passes all of its light. By what angle do you have to turn it", "A laser beam shakes up and down, and a filter with an upright passing direction lets all of it through. By what angle do you have to turn the filter", "A second filter stands behind the first, lined up with it, and passes all of its light. By what angle do you have to turn the second one"]);
          return {
            question: `${story} so that it passes only ${p} percent of that?`,
            right: { value: angle, why: `cos² θ = ${num(p / 100)}, so cos θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100))}, and the angle with that cosine is ${num(angle)}°.` },
            wrong: [
              { value: Math.acos(p / 100) / DEG, why: `At that angle the field has dropped to ${p} percent. The light goes as its square, so take the root first.`, mistake: "field-for-brightness", work: [`cos θ = ${num(p / 100)}`, `θ = ${num(Math.acos(p / 100) / DEG)}°`] },
              { value: 90 - angle, why: "That's the angle from the crossed position. The question starts where everything gets through.", mistake: "other-line", work: [`sin θ = ${num(Math.sqrt(p / 100))}`, `θ = ${num(90 - angle)}°`] },
              { value: 90 * (1 - p / 100), why: "The light doesn't drop evenly as you turn. It goes as cos² θ.", mistake: "grows-evenly", work: [`90° × ${num(1 - p / 100)} = ${num(90 * (1 - p / 100))}°`] },
            ],
            typed: { unit: "°", hint: "What fraction of the field gives this fraction of the light? Then find the angle with that cosine." },
            solution: [`The fraction of the light is cos² θ, and it should be ${num(p / 100)}.`, `So the fraction of the field is cos θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100), 4)}.`, `The cos⁻¹ key gives the angle, ${num(angle)}°.`],
            sense: p > 50 ? "More than half gets through, so it has to be less than 45°." : p < 50 ? "Less than half gets through, so it has to be more than 45°." : "For exactly half, it's 45°.",
            proof: () => { let a = 0; while (arrowThrough(0, [a]) > p / 100) a += 0.01; return a; },
          };
        }
        const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]), share = (cos(angle) * sin(angle)) ** 2;
        return {
          question: `Two filters are crossed, and it's dark behind them. You slip a third one between them, turned by ${angle}° from the first. What percent of the light that comes out of the first filter gets through the other two?`,
          right: { value: 100 * share, why: `The middle one passes cos² ${angle}° = ${num(cos(angle) ** 2)}. From there to the last one it's ${90 - angle}°, and cos² ${90 - angle}° = ${num(sin(angle) ** 2)}. Together that's ${num(100 * share)} percent.` },
          wrong: [
            { value: 0, why: "It would stay dark if the middle filter only took light away. But behind it the light shakes along the middle filter's own line, and that isn't at right angles to the last one.", mistake: "dark-glass", work: ["Crossed filters stop everything."] },
            { value: 100 * cos(angle) ** 2, why: "That's what the middle filter passes. The last one takes away some more.", mistake: "one-part-only", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
            { value: 100 * cos(angle) * sin(angle), why: "Those are the fractions of the field. You still have to square them.", mistake: "field-for-brightness", work: [`${num(cos(angle), 4)} × ${num(sin(angle), 4)} = ${num(cos(angle) * sin(angle))}`] },
          ],
          typed: { unit: "%", hint: `There are two steps. The first is ${angle}°. What's the angle from the middle filter to the last one?` },
          solution: [`Behind the first filter the light shakes along it. The middle one is turned by ${angle}°, so it passes cos² ${angle}° = ${num(cos(angle) ** 2, 4)}.`, `Now the light shakes along the middle one. From there to the last filter it's 90° − ${angle}° = ${90 - angle}°.`, `The last one passes cos² ${90 - angle}° = ${num(sin(angle) ** 2, 4)} of that.`, `${num(cos(angle) ** 2, 4)} × ${num(sin(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
          sense: "The most you can get is 25 percent, with the middle filter at 45°.",
          proof: () => 100 * arrowThrough(0, [angle, 90]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [whole, n] = r.pick([[90, 3], [90, 4], [90, 5], [90, 6], [90, 9], [90, 10], [90, 15], [90, 18], [90, 30], [60, 2], [60, 3], [60, 4], [60, 5], [60, 6], [60, 10], [60, 12], [80, 2], [80, 4], [80, 5], [80, 8], [75, 3], [75, 5], [45, 3], [45, 5], [120, 4], [120, 6], [120, 8]] as const), step = whole / n, share = cos(step) ** (2 * n);
        const story = r.pick(["Polarized light meets", "Polarized light from a laser goes through", "Light has come through a polarizing filter, and then it meets"]);
        return {
          question: `${story} a row of ${n} filters. The first is turned by ${step}° from the line the light shakes on, and each one after that by another ${step}°, so the last one is at ${whole}°. What percent of the light comes out?`,
          right: { value: 100 * share, why: `Each filter passes cos² ${step}° = ${num(cos(step) ** 2, 4)} of what reaches it. With ${n} of them, that's ${num(share)}.` },
          wrong: [
            { value: 100 * tidy(cos(whole) ** 2), why: `That would be a single filter at ${whole}°. Here every filter turns the light a little, so the next one meets it at only ${step}°.`, mistake: "dark-glass", work: [`cos² ${whole}° = ${num(tidy(cos(whole) ** 2))}`] },
            { value: 100 * cos(step) ** 2, why: "That's only the first filter. Every one of them takes something away.", mistake: "one-part-only", work: [`cos² ${step}° = ${num(cos(step) ** 2)}`] },
            { value: 100 * cos(step) ** n, why: "You multiplied the cosines, but those are the fractions of the field. The light goes as their squares.", mistake: "field-for-brightness", work: [`cos ${step}° = ${num(cos(step), 4)}`, `${num(cos(step), 4)} to the power ${n} is ${num(cos(step) ** n)}`] },
          ],
          typed: { unit: "%", hint: `What does one filter do? And what about ${n} of them, one after another?` },
          solution: [`The first filter meets the light at ${step}° and passes cos² ${step}° = ${num(cos(step) ** 2, 4)}.`, "Behind it the light shakes along this filter, so the next one meets it at the same small angle again.", `Each of the ${n} filters passes the same fraction, so together it's ${num(cos(step) ** 2, 4)} to the power ${n}.`, `That's ${num(share)}, or ${num(100 * share)} percent.`],
          sense: whole === 90 ? "A single filter at 90° would let nothing through. In many small steps, the light gets led around the corner." : "With more and smaller steps, even more would get through.",
          proof: () => 100 * arrowThrough(0, Array.from({ length: n }, (_, k) => (k + 1) * step)),
        };
      }
      if (kind === 1) {
        const p = r.pick([20, 30, 40, 50, 60, 70, 80]), angle = 5 * r.int(3, 16), out = (100 - p) / 2 + p * cos(angle) ** 2, source = capital(sourceOf(r, p));
        return {
          question: `${source} is ${p} percent polarized. So ${p} parts out of 100 shake along one line, and the other ${100 - p} are a jumble. You turn a filter ${angle}° from that line. What percent of all the light does it pass?`,
          right: { value: out, why: `It passes half of the jumble, ${num((100 - p) / 2)}, and cos² ${angle}° of the polarized part, ${num(p * cos(angle) ** 2)}. Together that's ${num(out)} percent.` },
          wrong: [
            { value: p * cos(angle) ** 2, why: "You left out the jumble. The filter passes half of it at every angle.", mistake: "one-part-only", work: [`${p} × ${num(cos(angle) ** 2, 4)} = ${num(p * cos(angle) ** 2)}`] },
            { value: 100 - p + p * cos(angle) ** 2, why: "You let the whole jumble through, but a filter passes only half of it.", mistake: "all-light-alike", work: [`${100 - p} + ${num(p * cos(angle) ** 2, 4)} = ${num(100 - p + p * cos(angle) ** 2)}`] },
            { value: 100 * cos(angle) ** 2, why: `That would be right if all of the light were polarized, but only ${p} percent of it is.`, mistake: "all-light-alike", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
          ],
          typed: { unit: "%", hint: "Split the light into its two parts, and ask what the filter does to each." },
          solution: [`Take 100 parts of light: ${p} polarized, and a jumble of ${100 - p}.`, `Half of the jumble gets through at every angle, and that's ${num((100 - p) / 2)}.`, `Of the polarized part, cos² ${angle}° = ${num(cos(angle) ** 2, 4)} gets through: ${p} × ${num(cos(angle) ** 2, 4)} = ${num(p * cos(angle) ** 2, 4)}.`, `Together that's ${num((100 - p) / 2)} + ${num(p * cos(angle) ** 2, 4)} = ${num(out)} percent.`],
          sense: `It has to be between ${num((100 - p) / 2)}, for a crossed filter, and ${num((100 + p) / 2)}, for one that's lined up.`,
          proof: () => p * arrowThrough(0, [angle]) + (100 - p) * jumbleThrough([angle]),
        };
      }
      const a = 5 * r.int(2, 14), b = 5 * r.int(2, 14), W = r.pick([10, 20, 40, 50, 60, 80, 100, 200]), out = W * 0.5 * cos(a) ** 2 * cos(b) ** 2;
      if (a === b) return null;
      return {
        question: `Unpolarized light with ${W} W on each square meter goes through three filters. The second is turned by ${a}° from the first, and the third by another ${b}° from the second, in the same direction. How many watts are left on each square meter?`,
        right: { value: out, why: `You get half at the first filter, cos² ${a}° = ${num(cos(a) ** 2)} at the second and cos² ${b}° = ${num(cos(b) ** 2)} at the third, which makes ${num(out)} W.` },
        wrong: [
          { value: 2 * out, why: "You left out the first filter, which takes half of a jumble.", mistake: "one-part-only", work: [`${W} × ${num(cos(a) ** 2, 4)} × ${num(cos(b) ** 2, 4)} = ${num(2 * out)} W`] },
          { value: W * 0.5 * cos(a + b) ** 2, why: `You compared the last filter with the first. But the middle one has turned the light, so the last one meets it at ${b}°.`, mistake: "dark-glass", work: [`½ × ${W} × cos² ${a + b}° = ${num(W * 0.5 * cos(a + b) ** 2)} W`] },
          { value: W * 0.5 * cos(a) * cos(b), why: "The cosines are the fractions of the field. The light goes as their squares.", mistake: "field-for-brightness", work: [`½ × ${W} × ${num(cos(a), 4)} × ${num(cos(b), 4)} = ${num(W * 0.5 * cos(a) * cos(b))} W`] },
        ],
        typed: { unit: "W", hint: "Three filters give three fractions. For each one, ask which line the light shakes along when it gets there." },
        solution: [`The first filter passes half of the jumble, ${num(W / 2)} W. Now the light shakes along the first filter.`, `The second is ${a}° from it: ${num(W / 2)} × cos² ${a}° = ${num(W / 2)} × ${num(cos(a) ** 2, 4)} = ${num((W / 2) * cos(a) ** 2, 4)} W. Now the light shakes along the second.`, `The third is ${b}° from the second: ${num((W / 2) * cos(a) ** 2, 4)} × ${num(cos(b) ** 2, 4)} = ${num(out)} W.`],
        sense: `It has to be less than ${num(W / 2)} W, because the first filter alone takes half.`,
        proof: () => W * jumbleThrough([10, 10 + a, 10 + a + b]),
      };
    },
  },
  {
    id: "stop-or-pass", name: "Which way it passes, and where to find it", concept: true,
    spot: "The question is about wires, long molecules, sunglasses, glare or screens: which direction of shaking gets stopped, or how you can tell if light is polarized.",
    teach: [
      "Put a little water in a long, narrow tray. Shake the tray along its length, and the water sloshes back and forth. Shake it across, and hardly anything happens, because there's no room. Electrons in a wire or a long molecule are like that water. A field along the wire makes them run, and a field across it can't do anything.",
      "Running electrons use up the light's energy or send it back. So light that shakes along the wires is stopped, and light that shakes across them gets through, which is the opposite of a rope between the bars of a fence. In a polarizing filter the long molecules act as the wires, so its passing direction is at right angles to them.",
      "Where does polarized light come from in daily life? Glare from water, a road or a floor shakes mostly level with the surface. The light of the sky at a right angle to the Sun is polarized, and so is the light of most flat screens. Light from lamps, candles and the Sun itself is a jumble.",
      "So to test a filter you need polarized light, and to test for polarized light you need a filter. Turn it and look for a change.",
    ],
    see: {
      demo: { plot: "malus" },
      guess: "Think of the first filter as a laptop screen and the second as your sunglasses. You turn the glasses from 0° all the way to 180°. How many times does the screen go dark? And how bright is it at 180°?",
      saw: "It goes dark once, at 90°, and at 180° it's as bright as at the start. A filter has a line but no front end, so half a turn brings it back to where it was. With a lamp in place of the screen, the curve would be a flat line at one half.",
    },
    plan: [
      "Find the line the light shakes along. For glare it's level, and for a lamp there isn't one.",
      "Find the line the electrons can run along: the wires, the molecules, the rod of an antenna.",
      "Light that shakes along that line gets stopped or picked up. Light that shakes across it goes on.",
      "To test something, turn it by a quarter turn. You'll only see a change if the light and the filter are both polarized.",
    ],
    say: {
      ask: "If polarizing sunglasses are meant to stop level shaking, why are their long molecules level too?",
      points: ["Electrons can run along the molecules, but not across them", "Light that shakes along them drives the electrons and loses its energy", "Glare shakes level", "So level molecules stop the glare and let the upright part through"],
      model: "In the long molecules, electrons can run along the chain. When light shakes along the chain, it drives them back and forth, and they absorb its energy. When it shakes across, they have no room to move, and the light goes through. Glare from water shakes level, so the molecules have to be level too, to absorb exactly that. Light that shakes up and down gets through.",
    },
    step: "What a filter does",
    make: fromCases({
      1: [
        (r) => {
          const up = r.chance(0.5), [wave, grid] = r.pick([["Microwaves", "a grid of thin parallel wires"], ["Radio waves", "a fence of long parallel wires, much closer together than one wave is long"], ["Infrared waves", "a glass plate with very fine parallel metal lines on it"]] as const), dir = up ? "straight up and down" : "left and right", bars = grid.includes("lines") ? "lines" : "wires";
          return {
            question: `${wave} that shake ${dir} meet ${grid}. The ${bars} are ${up ? "upright" : "level"}. What happens?`,
            right: ["They don't get through", "They shake along the metal, where electrons can run, and the waves those electrons send out cancel the beam."],
            wrong: [[`They slip through the gaps between the ${bars}`, "A rope would. But what stops a wave isn't metal in its way, it's electrons that can run along with it, and here they can.", "light-as-rope"], ["About half of them get through", "That's what happens to a jumble. These waves all shake along the metal, so there's no part across it that could get through.", "all-light-alike"]],
            solution: ["Electrons can run along a thin strip of metal, but hardly across it.", `These waves shake ${up ? "up and down" : "left and right"}, and the ${bars} run the same way, so the field drives the electrons back and forth.`, "The electrons send out waves of their own. Ahead, those cancel the beam, and backward they make a reflected one, so nothing gets through."],
            sense: "Give the grid a quarter turn, and the waves go through as if it weren't there.",
            because: "The metal warms up a little, and the waves bounce back from it as they would from a solid sheet of metal. So their energy hasn't gone on.",
          };
        },
        (r) => {
          const [place, thing] = r.pick([["on a lake", "the water"], ["on a wet road", "the road"], ["on the sea", "the waves"], ["in a hall with a polished floor", "the floor"]] as const);
          return {
            question: `Light that bounces off a level surface shakes mostly level. Someone ${place} wants sunglasses that take away the glare from ${thing}. Which way should the passing direction of the glasses point?`,
            right: ["Upright, across the glare", "The glare shakes level. Light that shakes across the passing direction can't get through, so an upright one stops it."],
            wrong: [["Level, like the glare", "Then the glasses would let exactly the glare through and stop part of everything else.", "other-line"], ["It doesn't matter, as long as the glasses are dark enough", "Dark glass takes the same fraction from everything, so the glare would stand out just as much as before.", "dark-glass"]],
            solution: ["The glare shakes level.", "A filter stops light that shakes across its passing direction.", "Level is across if the passing direction is upright, so it has to be upright."],
            sense: "Lie on your side with these glasses on, and the glare comes back.",
            because: "The other things you want to see send out light that shakes in all directions, and half of that gets through at any setting. So the best setting is the one that stops the glare, and that's the upright one.",
          };
        },
        (r) => {
          const [src, yes] = r.pick([["the screen of a laptop", true], ["the glare on a shop window off to the side", true], ["the blue sky at right angles to the Sun", true], ["a light bulb", false], ["a candle", false], ["a street lamp at night", false], ["a campfire", false]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} holds a polarizing filter in front of one eye, looks at ${src} and slowly turns the filter. What is there to see?`,
            right: yes ? ["It gets darker and brighter as the filter turns", "This light has a line it mostly shakes along. First the filter is lined up with it, and then it's across it."] : ["Nothing changes, though it's dimmer than without the filter", "This light is a jumble, and the filter passes half of it at every angle."],
            wrong: yes ? [["Nothing changes, though it's dimmer than without the filter", "That's true for a lamp. But this light has a line of its own, and the filter finds it.", "all-light-alike"], ["It gets darker and darker the farther you turn the filter", "It's darkest after a quarter turn. From there it gets brighter again, and after half a turn it's back to where it started.", "more-is-more"]] : [["It gets darker and brighter as the filter turns", "That takes light with a line of its own. In a flame or a glowing wire, countless atoms give off light at random, in all directions.", "all-light-alike"], ["It's very bright at one angle, and dark at all the others", "No angle lets a filter stop a whole jumble or pass all of it. It always passes half.", "dark-glass"]],
            solution: yes ? [`First ask whether the light has a line of its own. ${src.startsWith("the screen") ? "Most flat screens have a polarizing filter on the front." : src.startsWith("the glare") ? "Glare from a smooth surface shakes mostly along the surface." : "Light from the sky at a right angle to the sunbeam is polarized."}`, "Lined up with it, the filter passes nearly all of it. A quarter turn later it stops most of it.", "So it gets darker and brighter, twice in a full turn."] : ["First ask whether the light has a line of its own.", "This light comes from a vast number of atoms, each with its own direction and timing, so no line is preferred.", "So the filter passes half at every angle, and turning it changes nothing."],
            sense: yes ? "This is the quickest way to find out whether sunglasses are polarizing." : "So a lamp can't tell you whether your sunglasses are polarizing.",
            because: yes ? "Tilt your head with polarizing glasses on, and the same thing happens. So what matters is the angle between the filter and the light." : "Turn the lamp instead of the filter, and nothing changes either. You can't line up with something that has no direction.",
          };
        },
        (r) => {
          const way = r.pick(["level", "upright"]), other = way === "level" ? "upright" : "level", who = r.pick(PEOPLE);
          return {
            question: `A plastic filter is made by stretching the plastic, so its long molecules are all ${way}. Which light gets through?`,
            right: [`Light that shakes ${way === "level" ? "up and down" : "left and right"}, across the molecules`, "Electrons can't run across the molecules, so they take nothing from this light."],
            wrong: [[`Light that shakes ${way === "level" ? "left and right" : "up and down"}, along the molecules`, "Along the molecules the electrons can run and take the energy, so light that shakes that way is absorbed.", "light-as-rope"], ["All of the light, but everything a bit darker", "Tinted plastic does that. Here one direction is absorbed completely, and the other goes through.", "dark-glass"]],
            solution: [`The molecules are ${way}, so electrons can run ${way === "level" ? "left and right" : "up and down"}.`, "Light that shakes this way drives them and loses its energy.", `Light that shakes across, ${other === "upright" ? "up and down" : "left and right"}, can't move them, so it gets through.`],
            sense: `So the passing direction of this filter is ${other}. ${who} can check that with the glare from a table, which shakes level.`,
            because: "The filter warms up slightly in strong light. That takes work done on electrons, and work needs a force along a direction they can move in.",
          };
        },
      ],
      2: [
        (r) => {
          const [who, what] = r.pick([["An angler", "the fish under the shiny water"], ["A sailor", "the rocks under the shiny water"], ["A driver", "the wet road without its shine"], ["A lifeguard", "the swimmers under the shiny water"]] as const);
          return {
            question: `${who} with polarizing sunglasses sees ${what}. Then the head tilts 90° to one side, glasses and all. What changes?`,
            right: ["The glare comes back, as strong as it can get", "The glare still shakes level. But the passing direction turned with the glasses, so now it's level too."],
            wrong: [["Nothing, because glasses are equally dark in any position", "Dark glass is. But a filter goes by direction, and that has turned.", "dark-glass"], ["It gets even better, because the filter is turned farther", "With the head upright, the glasses already stopped as much of the glare as they can. Any turn away from there lets some of it in.", "more-is-more"]],
            solution: ["Glare from a level surface shakes level.", "With the head upright, the glasses only pass light that shakes up and down, so they stop the glare.", "With the head on its side, they pass light that shakes level, and that's the glare."],
            sense: "Halfway, at 45°, half of the glare gets through, because cos² 45° is a half.",
            because: "The surface doesn't care how you hold your head. Only the angle between the glare and the passing direction matters, and it went from 90° to 0°.",
          };
        },
        (r) => {
          const [gadget, where] = r.pick([["A pilot", "a display in the cockpit"], ["A driver", "the screen of the navigation system"], ["Someone at a gas station", "the display of the pump"], ["A cyclist", "the display on the handlebar"]] as const);
          return {
            question: `${gadget} puts on polarizing sunglasses, and ${where} turns black, even though it's working. Without the glasses it's bright. What's going on?`,
            right: ["The display's light is polarized, and the glasses are turned across it", "Displays like this have a filter on the front, so all their light shakes along one line. The way they're turned now, the glasses stop exactly that line."],
            wrong: [["The glasses are too dark for such a weak display to shine through", "Then everything around it would look dark too, and tilting your head wouldn't help. But it does.", "dark-glass"], ["The glasses have a dye that absorbs exactly the color of the display", "Then it would stay black however you hold your head. But tilt your head, and the picture comes back.", "dye-or-prism"]],
            solution: ["A liquid crystal display has a polarizing filter on the front.", "So all of its light shakes along one line.", "If the passing direction of the glasses is at right angles to that line, cos² 90° = 0 gets through."],
            sense: "Tilting your head a bit brings the picture back.",
            because: "Hold two pairs of polarizing glasses behind each other, one turned by 90°, and you get the same black without any display. So two crossed filters are enough to explain it.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), shop = r.pick(["sunglasses", "two pairs of sunglasses from a flea market", "a cheap pair of sunglasses"]);
          return {
            question: `${who} wants to know whether ${shop} ${shop === "a cheap pair of sunglasses" ? "is" : "are"} really polarizing. Which test will tell?`,
            right: ["Look at a laptop screen through them and turn them", "The screen's light shakes along one line. A real filter makes it go dark at one angle, and tinted glass doesn't."],
            wrong: [["Look at a bright lamp through them and turn them", "The light of a lamp is a jumble, so nothing changes, with a real filter or with tinted glass.", "all-light-alike"], ["Check how dark they make a bright street look", "Tinted glass can be as dark as you like. How dark the glasses are says nothing about directions.", "dark-glass"], ["Spin them very fast and look for a flicker", "With a lamp there wouldn't be one at any speed. What matters is the angle, and that's easiest to see when you turn them slowly.", "light-as-rope"]],
            solution: ["A polarizing filter differs from tinted glass in one way: it goes by the direction of the shaking.", "So the test needs light with one direction, like a screen or the glare from a table.", "Turn the glasses in front of it. If it goes dark at one angle, they're polarizing."],
            sense: "If you have two pairs, there's an even easier test: hold one behind the other and turn it.",
            because: "Imagine both kinds of glasses in each test. A good test has to tell them apart, and that only happens with polarized light.",
          };
        },
        (r) => {
          const what = r.pick(["a television signal", "a ham radio signal", "the radio wave from a small transmitter"]);
          return {
            question: `The field of ${what} shakes level, left and right. A thin metal rod serves as the receiving antenna. Which way should it point to pick up as much as possible?`,
            right: ["Level, along the shaking", "Only then does the field drive the electrons along the rod, and that's what makes the current."],
            wrong: [["Upright, because a wave gets through where the wires are at right angles to it", "It would get through, but a receiver has to catch the wave, not let it pass.", "wrong-rule"], ["It makes no difference, as long as the rod is long enough", "Electrons can't run across a thin rod, however long it is.", "all-light-alike"]],
            solution: ["Receiving means that the field makes electrons run back and forth in the rod.", "They can only run along it.", "So the rod has to lie along the line the field shakes on, and that's level."],
            sense: "Look at old rooftops. The rods of the TV antennas are mostly level, and they all point the same way.",
            because: "A grid of wires stops waves that shake along the wires. What a grid stops best is exactly what a rod picks up best.",
          };
        },
        (r) => {
          const scene = r.pick(["a pond with goldfish", "paintings behind glass", "a shop window with toys", "leaves that shine in the sun"]);
          return {
            question: `A photographer looks at ${scene} and turns a polarizing filter in front of the lens. At one angle the shine nearly vanishes, but everything else only gets a bit darker. Why does the shine go while the rest stays?`,
            right: ["The shine all shakes along one line, and the rest is a jumble", "When the filter is turned across that line, it stops the shine. But it passes half of the jumble in any position."],
            wrong: [["The shine is brighter, and the filter takes more from bright things", "A filter takes the same fraction from bright light and dim light. It goes by direction, not by brightness.", "dark-glass"], ["The filter absorbs the color of the shine, but not the other colors", "The shine has all the colors of the lamp or the sky. What makes it different is its direction.", "dye-or-prism"]],
            solution: ["Shine is light that bounces off a smooth surface, and that light shakes mostly along the surface.", "Light from inside things has been scattered many times, so it's a jumble.", "Turned across the shine, the filter stops it and still passes half of the rest."],
            sense: "That's why colors look richer through a filter like this. The white shine on top of them is gone.",
            because: "Turn it by 90° from there, and the shine is as strong as ever, while the rest looks the same. So only the shine has a direction.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, metal] = r.pick([["the chrome on an old car", "chrome"], ["an aluminum roof", "aluminum"], ["a silver tray", "silver"], ["a steel door", "steel"]] as const);
          return {
            question: `Polarizing sunglasses take away most of the glare from a lake, but hardly any of the shine of ${thing}. Why?`,
            right: ["Metal reflects the upright shaking strongly as well", `The electrons in ${metal} can run any way they like along the surface, so there's no angle where one kind vanishes.`],
            wrong: [["Metal shines so brightly that the glasses aren't dark enough", "A filter stops one direction, however bright it is. The point is that this light has no single direction.", "dark-glass"], ["The shine of metal is upright, and the glasses let that through", "Then it would vanish when you tilt your head, but it doesn't. It contains both kinds.", "other-line"]],
            solution: ["Clear water reflects mostly the level shaking. At one angle the other kind vanishes, because there the electrons shake along the reflected beam.", "A metal absorbs strongly, and strong absorbers reflect strongly, with both kinds of shaking.", "So its shine is only weakly polarized, and a filter can't remove it."],
            sense: "With a filter, a photographer can remove the reflections on a car's windows, but not the ones on its chrome.",
            because: "Tilt your head while you look. The glare on the lake comes and goes, but on the metal hardly anything changes.",
          };
        },
        (r) => {
          const who = r.pick(["Bees", "Some ants in the desert", "Many insects"]);
          return {
            question: `${who} can see how light is polarized and use it to find their way home. Suppose clouds hide the Sun and leave only a small patch of blue sky. What can that patch tell them?`,
            right: ["The Sun is at right angles to the line this light shakes along", "Sky light shakes at right angles to the sunbeam and to the line of sight. So the line of shaking points past the Sun, not at it."],
            wrong: [["Nothing, because blue sky looks the same everywhere", "It does to our eyes. But through a filter, each part of the sky has its own line of shaking.", "all-light-alike"], ["The Sun is in the direction that this light shakes along", "It's the other way around. The electrons shake sideways to the sunbeam, so the line lies across the direction to the Sun.", "other-line"]],
            solution: ["The sunbeam only shakes electrons sideways to itself.", "Of that shaking, you see the part that's also sideways to your line of sight.", "So the patch's light shakes at right angles to the plane that holds the Sun, the patch and you.", "Go from the patch at right angles to the shaking, and you get to the Sun."],
            sense: "One patch gives you a line that the Sun has to be on. Add the line from a second patch, and the Sun is where they cross.",
            because: "Take the simplest case, with the Sun on the western horizon and the patch straight overhead. The light there shakes north and south, at right angles to the direction of the Sun.",
          };
        },
        (r) => {
          const gadget = r.pick(["a pocket calculator", "a digital watch", "the display of a kitchen scale"]);
          return {
            question: `In ${gadget}, each dot has two crossed filters. Between them are long molecules, arranged like a spiral staircase, that lead the shaking around by 90°. A small voltage makes them all stand up along the beam, and then they do nothing to the light. When is the dot bright?`,
            right: ["Without the voltage, because the turned light passes the second filter", "The staircase turns the shaking by 90°, and that's exactly the passing direction of the second filter."],
            wrong: [["With the voltage, because it makes the dot glow", "The voltage makes no light. It only stops the turning, and then the crossed filters block everything.", "dark-glass"], ["Never, because crossed filters don't let anything through", "That's true when there's nothing between them. Here something between them turns the light.", "one-part-only"], ["With the voltage, because the molecules along the beam are out of the way", "They are, and that's exactly why it gets dark. With nothing between them, crossed filters stop all the light.", "wrong-rule"]],
            solution: ["The light behind the first filter shakes along one line.", "Without a voltage, the staircase leads this line around by 90°. It arrives lined up with the second filter and gets through, so the dot is bright.", "With a voltage, the molecules stand along the beam. Nothing turns the light, so the crossed filter stops it, and the dot is dark."],
            sense: "A display like this needs very little power, because it doesn't make light. It only decides which of the light from outside may come back.",
            because: "Take out the battery, and the display goes clear, not black. So it's bright without a voltage.",
          };
        },
        (r) => {
          const x = r.pick(["X-rays", "gamma rays"]);
          return {
            question: `There's no plastic filter for ${x}. ${capital(x)} hit a small block, and only those that leave it at a right angle hit a second block. A detector moves in a circle around the second block, at right angles to the rays. It finds strong rays at the sides and hardly any above and below. What does that show?`,
            right: ["The rays leaving the first block shake up and down", "Rays like that shake the electrons of the second block up and down, and those send nothing along that line."],
            wrong: [["The rays leaving the first block shake left and right", "Then the electrons of the second block would shake left and right, and there'd be hardly any rays at the sides.", "other-line"], ["The second block only lets rays out at its sides", "Send the rays into the first block from above instead of from the side, and the dark spots move to the sides. So the cause is in the rays, not in the second block.", "one-part-only"], [`${capital(x)} aren't waves, because a wave would go out equally all around`, "Unpolarized waves would. Dark spots on two sides are the sign of waves that shake sideways, along one line.", "all-light-alike"]],
            solution: ["Scattering at a right angle leaves only one kind of shaking, just as in the sky.", "The electrons of the second block follow it and shake along one line.", "Nothing goes out along that line. It's dark above and below, so the line is up and down."],
            sense: "So a block of matter can serve as a filter where there's no other.",
            because: "A charge sends nothing along its own motion, so the dark directions and the line of shaking are the same line. If you know one, you know the other.",
          };
        },
        (r) => {
          const film = r.pick(["Two pictures, one for each eye, are projected onto the same screen", "A movie theater shows two pictures at once, one for each eye"]);
          return {
            question: `${film}. The light of one shakes on a slant to the right, and the light of the other on a slant to the left. The glasses have a matching filter for each eye. You tilt your head by 45°. What do you see?`,
            right: ["Each eye sees both pictures, equally strong", "Now each filter is at 45° to both slants, so it passes half of each."],
            wrong: [["Both eyes go dark, because neither filter fits anymore", "At 45° a filter passes cos² 45°, or a half. It would take 90° to go dark.", "wrong-rule"], ["Nothing changes, because the two filters are still at right angles to each other", "They are at right angles to each other. But what counts is the angle between a filter and the light from the screen.", "one-part-only"]],
            solution: ["With your head upright, each filter is lined up with its own picture and crossed with the other: cos² 0° = 1 and cos² 90° = 0.", "Tilted by 45°, each filter is at 45° to both.", "cos² 45° = 0.5 for both. So each eye gets half of each picture, and the depth is gone."],
            sense: "That's why many theaters use circular light instead. A circle looks the same however you hold your head.",
            because: "At this tilt a filter is halfway between its own picture and the other one, so it can't prefer either. Both eyes have to see the same mixture.",
          };
        },
      ],
    }),
  },
  {
    id: "sky-polarized", name: "Scattered light is polarized",
    spot: "Sunlight or X-rays are scattered, and you're asked where the light is polarized, how strongly, or how bright each kind of shaking is at some angle.",
    teach: [
      "Hold a pencil in front of you and point it straight at your eye, and you see only a dot. Hold it across, and you see its whole length. An electron that shakes toward you and away is like the first pencil. From where you are, nothing moves sideways, so you get no light.",
      "In a sunbeam, the electrons shake in every direction that's sideways to the beam. We can treat that as two shakings, one straight across the plane that holds the Sun, the air and you, and one in that plane. The first is always across your line of sight, wherever you stand, so you always get all of it. Call that 1.",
      "The second one points more and more toward you as you look at the beam from the side. If a is the angle between the Sun and the spot you're looking at, you get the fraction cos a of its field, and cos² a of its light. That's 1 at 0°, 0.25 at 60°, nothing at 90°, and 1 again at 180°.",
      "Polarized means that one kind is ahead. So take the difference and divide it by the sum: (1 − cos² a)/(1 + cos² a). At 60° that's 0.75/1.25 = 0.6.",
    ],
    see: {
      demo: { plot: "skypolar" },
      guess: "At 90° from the Sun the light is all one kind. How strongly is it polarized halfway there, at 45°: half, more than half, or less? Move the slider and read it off.",
      saw: "At 45° it's only 33 percent. At 60° it's 60 percent, and at 90° it's 100. Beyond that it falls again in the same way, down to 0 directly opposite the Sun.",
    },
    plan: [
      "Find the angle a between the Sun and the spot you're looking at. That's the angle between the sunbeam and your line of sight.",
      "One kind has the brightness 1, and the other cos² a.",
      "The polarized fraction is the difference divided by the sum.",
      "To go backward, use cos² a = (1 − fraction)/(1 + fraction).",
    ],
    say: {
      ask: "Sunlight isn't polarized. So why is the blue sky?",
      points: ["Sunlight shakes the electrons of the air in every direction sideways to the beam", "When you look from the side, some of that shaking points toward you", "A charge sends no light along the line it shakes on", "So one kind of shaking is missing in the light that reaches you"],
      model: "Sunlight shakes the electrons in the air in every direction across the beam. When I look at the beam from the side, some of that shaking is across my line of sight, and I see its light. The rest is straight toward me and away from me, and a charge sends nothing along the line it shakes on. So one kind of shaking is missing, and what reaches me shakes along one line only.",
    },
    step: "Half of it never reaches you",
    before: { lesson: "scattering", what: "why the sky glows at all, and why a charge sends nothing along the line it shakes on" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const high = r.pick([10, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 48, 50, 52, 55, 58, 60, 65, 70]), way = r.pick(high > 50 ? [["south", "north"]] as const : [["west", "east"], ["east", "west"], ["south", "north"]] as const), time = way[0] === "west" ? "in the afternoon" : way[0] === "east" ? "in the morning" : "at noon", who = r.pick(PEOPLE);
          return {
            question: `It's a clear day. ${capital(time)} the Sun is ${high}° above the horizon in the ${way[0]}. ${who} looks from the Sun up over the top of the sky and down toward the ${way[1]}. How high above the ${way[1]}ern horizon is the light most strongly polarized?`,
            right: { value: 90 - high, why: `It has to be 90° from the Sun. Measured from the ${way[0]}ern horizon, that's ${high}° + 90° = ${high + 90}°, which is 180° − ${high + 90}° = ${90 - high}° above the ${way[1]}ern one.` },
            wrong: [
              { value: high, why: `That's as high as the Sun, on the other side. But from there to the Sun it's ${180 - 2 * high}°, not 90°.`, mistake: "near-the-sun", work: [`The Sun is ${high}° high, so the other place is ${high}° high too.`] },
              { value: 90, why: "Straight overhead is only right when the Sun is at the horizon. What counts is the angle from the Sun.", mistake: "wrong-rule", work: [`From the Sun to the top it's only 90° − ${high}° = ${90 - high}°.`] },
              { value: 90 + high, why: `That's the angle measured from the ${way[0]}ern horizon. The question measures from the ${way[1]}ern one.`, mistake: "other-line", work: [`${high}° + 90° = ${high + 90}°`] },
            ],
            typed: { unit: "°", hint: "The spot has to be 90° from the Sun, and all the way from one horizon to the other is 180°." },
            solution: ["Scattered light is most strongly polarized where you look at right angles to the sunbeam, 90° from the Sun.", `Go up from the ${way[0]}ern horizon. It's ${high}° to the Sun, and 90° more makes ${high + 90}°.`, `The whole arc is 180°, so that leaves ${180 - high - 90}° down to the ${way[1]}ern horizon.`],
            sense: high > 45 ? "The Sun is high, so the band is low on the other side." : "The Sun is low, so the band is high in the sky.",
            // Another way: scan the arc and take the place where the two kinds differ most.
            proof: () => { let best = 0, where = 0; for (let h = 1; h < 180 - high; h++) { const [p, q] = skyLight(180 - high - h), share = (p - q) / (p + q); if (share > best + 1e-9) { best = share; where = h; } } return where; },
          };
        }
        const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]), share = 100 * cos(a) ** 2;
        const [beam] = r.pick([["Sunlight passes through a small cloud of very fine smoke and is"], ["A white beam passes through water with a few drops of milk and is"], ["Sunlight passes through clean air and is"], ["X-rays pass through a small block of carbon and are"]] as const);
        return {
          question: `${beam} scattered there. You look at a spot whose direction is ${a}° away from the direction of the source. Say the kind of shaking straight across the plane of source, spot and you has a brightness of 100. How bright is the kind that lies in this plane?`,
          right: { value: share, why: `Only the fraction cos ${a}° = ${num(cos(a))} of this shaking is sideways to your line of sight. Its light goes as the square, and that makes ${num(share)} out of 100.` },
          wrong: [
            { value: Math.abs(100 * cos(a)), why: "That's the fraction of the field. The light goes as the square.", mistake: "field-for-brightness", work: [`cos ${a}° = ${num(cos(a))}`] },
            { value: 100 * sin(a) ** 2, why: "That's the part of the shaking along your line of sight, and it sends you nothing.", mistake: "other-line", work: [`sin² ${a}° = ${num(sin(a) ** 2)}`] },
            { value: 100 * Math.abs(1 - a / 90), why: "It doesn't change evenly with the angle. It goes as the square of the cosine.", mistake: "grows-evenly", work: [a < 90 ? `1 − ${a}/90 = ${num(1 - a / 90)}` : `${a}/90 − 1 = ${num(a / 90 - 1)}`] },
          ],
          typed: { unit: "", hint: "At 0° you see all of this shaking, and at 90° nothing. Which function does that? Then square it." },
          solution: ["This shaking is at right angles to the beam and lies in the plane of source, spot and you.", `When you look ${a}° away from the source, only the fraction cos ${a}° = ${num(cos(a), 4)} of it is sideways to your line of sight.${a > 90 ? " (The minus sign only means that you see it from behind.)" : ""}`, `The light goes as the square: ${num(Math.abs(cos(a)), 4)}² = ${num(share / 100)}. Compared with 100, that's ${num(share)}.`],
          sense: share < 34 ? "You're looking more across the beam than along it, so most of this kind is missing." : share > 66 ? "You're looking more along the beam than across it, so most of this kind is still there." : "This is about halfway between looking along the beam and looking at right angles to it.",
          proof: () => { const [p, q] = skyLight(a); return (100 * q) / p; },
        };
      }
      if (level === 2) {
        const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]), c = cos(a) ** 2, share = (100 * (1 - c)) / (1 + c), near = a < 90 ? a : 180 - a;
        const story = r.pick([`On a clear day you look at a spot in the sky ${a}° away from the Sun.`, `A white beam goes through water with a few drops of milk in it. You look at the beam at an angle of ${a}° from the direction of the lamp.`, `A pilot high above the clouds looks at a spot in the sky ${a}° away from the Sun.`]);
        return {
          question: `${story} If the light is scattered only once, how strongly is it polarized, in percent?`,
          right: { value: share, why: `The two kinds have 1 and cos² ${a}° = ${num(c, 4)}. The difference divided by the sum is ${num(1 - c, 4)}/${num(1 + c, 4)} = ${num(share / 100)}.` },
          wrong: [
            { value: 100 * (1 - c), why: "You compared the difference with the stronger kind alone. It has to be compared with all the light.", mistake: "one-part-only", work: [`1 − ${num(c, 4)} = ${num(1 - c)}`] },
            { value: (100 * (1 - cos(near))) / (1 + cos(near)), why: "The cosine is the fraction of the field. The light goes as its square.", mistake: "field-for-brightness", work: [`(1 − ${num(cos(near), 4)})/(1 + ${num(cos(near), 4)}) = ${num((1 - cos(near)) / (1 + cos(near)))}`] },
            { value: 100 * c, why: "That's the brightness of the weaker kind. It tells you how much of it is left, not how far the other one is ahead.", mistake: "next-door", work: [`cos² ${a}° = ${num(c)}`] },
            { value: (100 * near) / 90, why: "The polarization doesn't grow evenly up to 90°.", mistake: "grows-evenly", work: [`${near}/90 = ${num(near / 90)}`] },
          ],
          typed: { unit: "%", hint: "How bright is each of the two kinds? How far ahead is one, compared with both together?" },
          solution: ["The kind that shakes straight across the plane of the light source, the spot and you reaches you in full, 1.", `For the kind in the plane, you get the fraction cos ${a}° = ${num(cos(a), 4)} of its field, and ${num(c, 4)} of its light.`, `The first is ahead by 1 − ${num(c, 4)} = ${num(1 - c, 4)}. Together they have 1 + ${num(c, 4)} = ${num(1 + c, 4)}.`, `${num(1 - c, 4)}/${num(1 + c, 4)} = ${num(share / 100)}, so it's ${num(share)} percent.`],
          sense: near > 65 ? "Close to 90°, nearly all of it is polarized." : near < 35 ? "When you look almost along the beam, only a little is polarized." : "It's between none, along the beam, and all of it, at right angles to the beam.",
          proof: () => { const [p, q] = skyLight(a); return (100 * (p - q)) / (p + q); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = (1 - p / 100) / (1 + p / 100), a = Math.acos(Math.sqrt(c)) / DEG;
        const where = r.pick(["in a clear sky", "in the sky over a high mountain", "in the clean sky over the open sea"]);
        return {
          question: `How many degrees from the Sun do you have to look ${where} to find light that is ${p} percent polarized? Assume that the light is scattered only once, and take the angle that's less than 90°.`,
          right: { value: a, why: `(1 − c)/(1 + c) = ${num(p / 100)} gives c = cos² a = ${num(c)}. So cos a = ${num(Math.sqrt(c))} and a = ${num(a)}°.` },
          wrong: [
            { value: Math.acos(c) / DEG, why: `${num(c)} is the square of the cosine. Take the root before you look for the angle.`, mistake: "field-for-brightness", work: [`cos a = ${num(c)}`, `a = ${num(Math.acos(c) / DEG)}°`] },
            { value: Math.acos(Math.sqrt(1 - p / 100)) / DEG, why: "You set 1 − cos² a equal to the polarized fraction. But the difference has to be divided by all the light, 1 + cos² a.", mistake: "one-part-only", work: [`cos² a = 1 − ${num(p / 100)} = ${num(1 - p / 100)}`, `a = ${num(Math.acos(Math.sqrt(1 - p / 100)) / DEG)}°`] },
            { value: 0.9 * p, why: "The polarization doesn't grow evenly from 0° to 90°.", mistake: "grows-evenly", work: [`${num(p / 100)} × 90° = ${num(0.9 * p)}°`] },
            { value: 90 - a, why: "That's the angle from the best spot. The question measures from the Sun.", mistake: "other-line", work: [`90° − ${num(a)}° = ${num(90 - a)}°`] },
          ],
          typed: { unit: "°", hint: "Write c for cos² a. For which c does (1 − c)/(1 + c) give the fraction you want?" },
          solution: [`The two kinds have 1 and c = cos² a. The polarized fraction is (1 − c)/(1 + c) = ${num(p / 100)}.`, `Multiply out: 1 − c = ${num(p / 100)} + ${num(p / 100)} c. So c = (1 − ${num(p / 100)})/(1 + ${num(p / 100)}) = ${num(c, 4)}.`, `cos a = √${num(c, 4)} = ${num(Math.sqrt(c), 4)}.`, `The angle with this cosine is ${num(a)}°.`],
          sense: "At 45° it's only 33 percent. Two thirds of the polarization comes in the second half of the way to 90°.",
          proof: () => { let x = 0; for (;;) { const [u, v] = skyLight(x); if ((u - v) / (u + v) >= p / 100) return x; x += 0.02; } },
        };
      }
      if (kind === 1) {
        const a = 5 * r.pick([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18]), c = a === 90 ? 0 : cos(a) ** 2, mixed = r.pick([10, 15, 20, 25, 30, 40, 50]), pure = (1 - c) / (1 + c), share = 100 * pure * (1 - mixed / 100);
        return {
          question: `In the real sky, some light is scattered more than once and arrives as a jumble. ${a}° away from the Sun, ${mixed} percent of the light is a jumble like that, and the rest was scattered once. How strongly is all of it together polarized, in percent?`,
          right: { value: share, why: `Scattered once, it would be ${num(100 * pure, 4)} percent. Only ${100 - mixed} percent of the light is of that kind: ${num(100 * pure, 4)} × ${num(1 - mixed / 100)} = ${num(share)} percent.` },
          wrong: [
            { value: 100 * pure, why: "That's right for light that was scattered only once. But the jumble is part of the total too, and it isn't polarized at all.", mistake: "one-part-only", work: [a === 90 ? "(1 − 0)/(1 + 0) = 1" : `(1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num(pure)}`] },
            { value: 100 * pure - mixed, why: "You subtracted percentages of two different things. The jumble takes up part of the light, so you have to multiply.", mistake: "wrong-rule", work: [`${num(100 * pure, 4)} − ${mixed} = ${num(100 * pure - mixed)}`] },
            { value: 100 * (1 - c) * (1 - mixed / 100), why: "You didn't divide by 1 + cos² a. The difference has to be compared with both kinds together.", mistake: "one-part-only", work: [`${num(1 - c, 4)} × ${num(1 - mixed / 100)} = ${num((1 - c) * (1 - mixed / 100))}`] },
          ].filter((w) => w.value > 0.5),
          typed: { unit: "%", hint: "Start with the light that was scattered once. Then ask what fraction of all the light it is." },
          solution: [a === 90 ? "At 90°, light that's scattered once is completely polarized: (1 − 0)/(1 + 0) = 1." : `For light scattered once, the two kinds have 1 and cos² ${a}° = ${num(c, 4)}. So the polarized fraction is (1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num(pure, 4)}.`, "In the jumble neither kind is ahead. It adds light, but no difference.", `So only ${100 - mixed} percent of the light adds to the difference: ${num(pure, 4)} × ${num(1 - mixed / 100)} = ${num(share / 100)}, or ${num(share)} percent.`],
          sense: "That's why the real sky only gets to about 80 percent, even at its best spot.",
          // Another way: count 1,000 parts of light, kind by kind.
          proof: () => { const [p, q] = skyLight(a), once = 1000 - 10 * mixed, one = (once * p) / (p + q) + 5 * mixed, two = (once * q) / (p + q) + 5 * mixed; return (100 * (one - two)) / (one + two); },
        };
      }
      const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 22, 23, 24, 25, 26, 27, 28, 29, 30]), c = cos(a) ** 2, best = r.chance(0.5), left = (100 * (best ? 1 : c)) / (1 + c);
      return {
        question: `Through a polarizing filter, you look at a clear sky ${a}° away from the Sun, and you turn the filter until the sky is as ${best ? "bright" : "dark"} as it gets. What percent of the light comes through the filter then? Assume the light was scattered only once.`,
        right: { value: left, why: `The two kinds have 1 and cos² ${a}° = ${num(c, 4)}. The filter passes only the ${best ? "first" : "second"}: ${num(best ? 1 : c, 4)}/${num(1 + c, 4)} = ${num(left / 100)}.` },
        wrong: [
          best ? { value: 100, why: "A filter only passes everything if all the light shakes along it. Here it stops the other kind.", mistake: "one-part-only", work: ["1/1 = 1"] } : { value: 100 * c, why: "That compares the weaker kind with the stronger one. The question asks for its fraction of all the light.", mistake: "one-part-only", work: [`cos² ${a}° = ${num(c)}`] },
          { value: 50, why: "That's true for a jumble. This light has been scattered, so the two kinds aren't equally strong.", mistake: "all-light-alike", work: ["Half of everything"] },
          { value: (100 * (best ? c : 1)) / (1 + c), why: `That's the ${best ? "darkest" : "brightest"} position, a quarter turn away.`, mistake: "other-line", work: [`${num(best ? c : 1, 4)}/${num(1 + c, 4)} = ${num((best ? c : 1) / (1 + c))}`] },
          { value: (100 * (1 - c)) / (1 + c), why: "That's how strongly the light is polarized, the difference between the two kinds. The filter passes one whole kind.", mistake: "next-door", work: [`(1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num((1 - c) / (1 + c))}`] },
        ],
        typed: { unit: "%", hint: "How bright are the two kinds, and which one does the filter pass in this position?" },
        solution: [`The light has two kinds. The one straight across the plane of Sun, air and you has 1, and the other cos² ${a}° = ${num(c, 4)}.`, `Together that's ${num(1 + c, 4)}.`, `At its ${best ? "brightest" : "darkest"}, the filter is lined up with the ${best ? "stronger" : "weaker"} kind and stops the other one.`, `${num(best ? 1 : c, 4)}/${num(1 + c, 4)} = ${num(left / 100)}, or ${num(left)} percent.`],
        sense: best ? "It has to be between 50, for a jumble, and 100, at right angles to the Sun." : "It has to be between 0, at right angles to the Sun, and 50, for a jumble.",
        proof: () => { const [p, q] = skyLight(a), at = (f: number) => (p * arrowThrough(90, [f]) + q * arrowThrough(0, [f])) / (p + q); let out = at(0); for (let f = 1; f < 180; f++) out = best ? Math.max(out, at(f)) : Math.min(out, at(f)); return 100 * out; },
      };
    },
  },
  {
    id: "falling-behind", name: "One part falls behind",
    spot: "A crystal, a plastic film or sticky tape has two indexes, n₁ and n₂. You're asked for a delay, a thickness, a wave plate, or what comes out between two filters.",
    teach: [
      "Two friends walk side by side through a park. On the gravel path one walks 5 km/h, and the other just a little slower. When they come out at the far gate and walk on at the same speed, one is a few steps behind, and stays a few steps behind. How far depends on the length of the park and on the small difference between their speeds.",
      "For light the park is the sheet, and the two friends are the two shakings. With the indexes n₁ and n₂, one falls behind by (n₁ − n₂) d. If the indexes differ by 0.01, that's one nanometer for every 100 nm of sheet.",
      "What that does depends on the wave, so compare the delay with the wavelength. A quarter of a wave turns a slanted line into a circle, half a wave turns the line to the other slant, and a whole wave does nothing you could see.",
      "Put the sheet at 45° between two crossed filters, and the delay decides between light and dark. With half a wave all of it gets through, and with a whole wave none does. The same delay is half a wave for one color and a whole one for another, and that's why clear tape shows colors.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "Imagine making a sheet thicker and thicker, so the delay grows from 0° to 360°. How many times will the light come out as a straight line along the way? And how many times as a circle?",
      saw: "It's a line at 0°, a line on the other slant at 180°, and the old line again at 360°. In between it's a circle twice, at 90° and at 270°. A whole wave of delay looks like none.",
    },
    plan: [
      "Delay = (n₁ − n₂) × thickness. Keep both in nanometers.",
      "Divide by the wavelength to get the number of waves. Whole waves do nothing.",
      "What's left over? A quarter makes a circle, and a half turns the slant by 90°.",
      "To find a thickness, go backward: divide the delay you want by n₁ − n₂.",
      "Between crossed filters, half a wave is bright and a whole wave is dark. If the filters are lined up, it's the other way around.",
    ],
    say: {
      ask: "Clear sticky tape shows bright colors between two crossed filters. Where do they come from?",
      points: ["The tape has two speeds, so one part of the light comes out late", "The delay in nanometers is the same for all colors", "For one color it's half a wave, so its light is turned and gets through", "For another it's a whole wave, so its light is blocked"],
      model: "The tape has two speeds for the two shakings, so one of them comes out a bit late, by the same distance for every color. If that distance is half a wave for some color, its shaking gets turned by 90 degrees, and it goes through the second filter. If it's a whole wave for another color, nothing changes, and the filter stops it. So some colors are missing, and the rest looks colored.",
    },
    step: "How far behind?",
    before: { lesson: "refractive-index", what: "why light is slower in glass, and what the index has to do with it" },
    make: (r, level): Made | null => {
      const [stuff, dn] = r.pick([["quartz", 0.009], ["mica", 0.005], ["gypsum", 0.01], ["ice", 0.0014], ["a stretched plastic film", 0.004], ["a stretched plastic film", 0.006], ["a stretched plastic film", 0.01], ["sticky tape", 0.009], ["cellophane", 0.008]] as const), sheet = /^a |tape|cellophane/.test(stuff) ? capital(stuff) : `A plate of ${stuff}`;
      if (level === 1) {
        const mm = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 200]), d = mm * 1000, late = dn * d, kind = r.int(0, 1);
        if (late < 20 || late > 2500) return null;
        if (kind === 0) return {
          question: `${sheet} is ${mm} thousandths of a millimeter thick, which is ${num(d)} nm. For its two directions of shaking, the indexes differ by ${dn}. How many nanometers does one part of the light fall behind the other?`,
          right: { value: late, why: `Each nanometer of the sheet puts one part ${dn} nm behind, so it's ${dn} × ${num(d)} = ${num(late)} nm.` },
          wrong: [
            { value: d / dn, why: "You divided. But a bigger difference between the indexes has to give a longer delay.", mistake: "upside-down", work: [`${num(d)}/${dn} = ${num(d / dn)} nm`] },
            { value: d, why: "That's the thickness. Both parts go through all of it, and the delay is only the small difference between them.", mistake: "thickness-for-delay", work: [`The sheet is ${num(d)} nm thick.`] },
            { value: dn * mm, why: `You used the ${mm}, but those are thousandths of a millimeter. In nanometers it's 1,000 times as many.`, mistake: "lost-units", work: [`${dn} × ${mm} = ${num(dn * mm)}`] },
          ],
          typed: { unit: "nm", hint: "How much delay does each nanometer of the sheet give?" },
          solution: ["With the index n, light takes n times as long as it would through empty space. So the two parts take n₁ d/c and n₂ d/c.", "Multiply the difference in time by c, and you get how far one falls behind: (n₁ − n₂) d.", `${dn} × ${num(d)} nm = ${num(late)} nm.`],
          sense: `A wave of green light is about 550 nm long, so this is ${late < 400 ? "only part of a wave" : late < 800 ? "about one wave" : late < 1200 ? "about two waves" : "a few waves"}.`,
          // Another way: send both through in thin layers and compare how many waves of 500 nm each one makes.
          proof: () => { let fast = 0, slow = 0; for (let i = 0; i < 1000; i++) { fast += (1.5 * d) / 1000 / 500; slow += ((1.5 + dn) * d) / 1000 / 500; } return (slow - fast) * 500; },
        };
        const wave = r.pick([400, 450, 500, 550, 589, 600, 650, 700]), delay = r.pick([50, 75, 100, 125, 150, 200, 225, 250, 300, 325, 350]), deg = (360 * delay) / wave;
        if (delay >= wave) return null;
        return {
          question: `Behind a clear sheet, one part of the light is ${delay} nm behind the other. The light has a wavelength of ${wave} nm. How many degrees of a cycle is this delay?`,
          right: { value: deg, why: `It's ${delay}/${wave} = ${num(delay / wave, 4)} of a wave, and a whole wave is 360°.` },
          wrong: [
            { value: (180 * delay) / wave, why: "A whole wave is a whole cycle, and that's 360°, not 180°.", mistake: "one-part-only", work: [`180° × ${num(delay / wave, 4)} = ${num((180 * delay) / wave)}°`] },
            { value: (360 * wave) / delay, why: "This is upside down. A small delay has to be a small part of the cycle.", mistake: "upside-down", work: [`360° × ${wave}/${delay} = ${num((360 * wave) / delay)}°`] },
            { value: (2 * Math.PI * delay) / wave, why: "That's the delay in radians. The question asks for degrees.", mistake: "lost-units", work: [`2π × ${num(delay / wave, 4)} = ${num((2 * Math.PI * delay) / wave)}`] },
          ],
          typed: { unit: "°", hint: "What fraction of a wave is it? One whole wave is one whole cycle, 360°." },
          solution: ["Being one wavelength behind means being one whole cycle behind, 360°.", `${delay} nm is ${delay}/${wave} = ${num(delay / wave, 4)} of a wave.`, `${num(delay / wave, 4)} × 360° = ${num(deg)}°.`],
          sense: Math.abs(deg - 90) < 5 || Math.abs(deg - 270) < 5 ? `That's about ${deg < 180 ? "a quarter" : "three quarters"} of a cycle, so two equal shakings come out circular.` : Math.abs(deg - 180) < 8 ? "That's about half a cycle, so the light comes out as a line on the other slant." : "It isn't a quarter or a half, so two equal shakings come out as an ellipse.",
          // Another way: walk along one wave in steps of a degree until the delay is reached.
          proof: () => { let way = 0, turned = 0; while (way < delay) { way += wave / 36000; turned += 0.01; } return turned; },
        };
      }
      if (level === 2) {
        const wave = r.pick([400, 450, 500, 532, 550, 589, 600, 633, 650, 700]), quarter = r.chance(0.5), late = wave / (quarter ? 4 : 2), d = late / dn / 1000;
        if (r.chance(0.65)) return {
          question: `You want to make a ${quarter ? "quarter" : "half"}-wave plate for light of ${wave} nm out of ${stuff}. The two indexes differ by ${dn}. How thick does it have to be? Answer in thousandths of a millimeter (1,000 nm).`,
          right: { value: d, why: `One part has to be ${num(late)} nm behind. Each nanometer gives ${dn} nm, so it takes ${num(late)}/${dn} = ${num(d * 1000, 4)} nm.` },
          wrong: [
            { value: late / 1000, why: "That's the delay. The plate itself has to be much thicker, because the two indexes differ only a little.", mistake: "thickness-for-delay", work: [`${wave}/${quarter ? 4 : 2} = ${num(late)} nm`] },
            { value: quarter ? d * 2 : d / 2, why: `That's a ${quarter ? "half" : "quarter"}-wave plate. ${quarter ? "Here you want a quarter of a wave." : "Here you want half a wave."}`, mistake: "next-door", work: [`${wave}/${quarter ? 2 : 4} = ${num(quarter ? late * 2 : late / 2)} nm`, `${num(quarter ? late * 2 : late / 2)}/${dn} = ${num((quarter ? d * 2 : d / 2) * 1000, 4)} nm`] },
            { value: d * 1000, why: "That's in nanometers. The question asks for thousandths of a millimeter.", mistake: "lost-units", work: [`${num(late)}/${dn} = ${num(d * 1000, 4)} nm`] },
            { value: quarter ? d * 4 : d * 2, why: "With a whole wave of delay, the light comes out as it went in, and the plate would do nothing.", mistake: "more-is-more", work: [`${wave}/${dn} = ${num(wave / dn, 4)} nm`] },
          ],
          typed: { unit: "thousandths of a mm", hint: "How many nanometers late does one part have to be? And how much delay does each nanometer of the plate give?" },
          solution: [`${quarter ? "A quarter of a wave" : "Half a wave"} is ${wave}/${quarter ? 4 : 2} = ${num(late)} nm, and that's how late one part has to be.`, `The delay is (n₁ − n₂) d, so each nanometer of the plate gives ${dn} nm.`, `d = ${num(late)}/${dn} = ${num(d * 1000, 4)} nm.`, `That's ${num(d)} thousandths of a millimeter.`],
          sense: d < 100 ? "A hair is about 70 thousandths of a millimeter thick. Plates like this are thin, but people can make them." : `A plate of ${num(d / 1000)} mm is easy to handle, and that's an advantage of a small difference.`,
          proof: () => { let thick = 0, behind = 0; const step = late / dn / 5000; while (behind < late) { thick += step; behind += (1.5 + dn) * step - 1.5 * step; } return thick / 1000; },
        };
        const mm = r.pick([20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), waves = (dn * mm * 1000) / wave;
        if (waves < 0.15 || waves > 4) return null;
        return {
          question: `${sheet} is ${mm} thousandths of a millimeter thick, and its two indexes differ by ${dn}. Light of ${wave} nm goes through. How many waves does one part fall behind the other?`,
          right: { value: waves, why: `The delay is ${dn} × ${num(mm * 1000)} nm = ${num(dn * mm * 1000)} nm. Divide that by ${wave} nm, and you get ${num(waves)} waves.` },
          wrong: [
            { value: (mm * 1000) / wave, why: "You divided the thickness by the wavelength. But one part doesn't fall behind by the whole thickness.", mistake: "thickness-for-delay", work: [`${num(mm * 1000)}/${wave} = ${num((mm * 1000) / wave)}`] },
            { value: 1 / waves, why: "This is upside down. A thicker sheet has to give more waves of delay.", mistake: "upside-down", work: [`${wave}/${num(dn * mm * 1000)} = ${num(1 / waves)}`] },
            { value: waves / 1000, why: `A power of ten got lost. ${mm} thousandths of a millimeter is ${num(mm * 1000)} nm.`, mistake: "lost-units", work: [`${dn} × ${mm}/${wave} = ${num(waves / 1000)}`] },
            { value: dn * mm * 1000, why: "That's the delay in nanometers. The question asks how many waves that is.", mistake: "next-door", work: [`${dn} × ${num(mm * 1000)} = ${num(dn * mm * 1000)} nm`] },
          ],
          typed: { unit: "waves", hint: "First find the delay in nanometers. Then ask how many wavelengths fit into it." },
          solution: [`${mm} thousandths of a millimeter is ${num(mm * 1000)} nm.`, `The delay is (n₁ − n₂) d = ${dn} × ${num(mm * 1000)} = ${num(dn * mm * 1000)} nm.`, `One wave is ${wave} nm long, so it's ${num(dn * mm * 1000)}/${wave} = ${num(waves)} waves.`],
          sense: Math.abs(waves - Math.round(waves)) < 0.06 && waves > 0.5 ? "That's nearly a whole number, so for this color the sheet does almost nothing." : "Only what's left over after the whole waves changes the light.",
          proof: () => { let slow = 0, fast = 0; for (let i = 0; i < 1000; i++) { slow += ((1.5 + dn) * mm) / wave; fast += (1.5 * mm) / wave; } return slow - fast; },
        };
      }
      const crossed = r.chance(0.6);
      if (r.chance(0.5)) {
        const wave = r.pick([400, 450, 500, 550, 600, 650, 700]), late = r.pick([50, 75, 100, 125, 150, 200, 225, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900]), deg = (360 * late) / wave, turnedShare = sin(deg / 2) ** 2, share = crossed ? turnedShare : 1 - turnedShare, over = deg % 360, whole = over < deg - 0.01;
        if (share < 0.06 || share > 0.94) return null;
        return {
          question: `Two filters are ${crossed ? "crossed" : "lined up"}. Between them is a clear sheet with its molecules at 45° to the first one. Light of ${wave} nm goes through, and the sheet puts one part of it ${late} nm behind the other. What percent of the light that comes out of the first filter gets through the second?`,
          right: { value: 100 * share, why: `The delay is ${late}/${wave} × 360° = ${inDegrees(deg)}°${whole ? `, or ${inDegrees(over)}° without the whole wave` : ""}. So the fraction cos² ${inDegrees(over / 2)}° of the light shakes along the old slant, and sin² ${inDegrees(over / 2)}° along the other one. The ${crossed ? "crossed" : "lined-up"} filter passes ${num(100 * share)} percent.` },
          wrong: [
            { value: 100 * (1 - share), why: `That's what a ${crossed ? "lined-up" : "crossed"} filter would pass. Test it with no delay: ${crossed ? "crossed filters are dark then" : "lined-up filters pass everything then"}.`, mistake: "other-line", work: [`${crossed ? "cos²" : "sin²"} ${inDegrees(over / 2)}° = ${num(1 - share)}`] },
            { value: crossed ? 0 : 100, why: crossed ? "Without the sheet it would be dark. But the sheet has changed the light, and now part of it shakes along the second filter." : "Without the sheet, all of it would get through. But the sheet has changed the light.", mistake: "one-part-only", work: [crossed ? "Crossed filters stop everything." : "Lined-up filters pass everything."] },
            { value: 100 * tidy(crossed ? sin(deg) ** 2 : cos(deg) ** 2), why: "You put the whole delay into the square, but only half of it belongs there. With 180° of delay, sin² 90° = 1, and all of the light has switched to the other slant.", mistake: "wrong-rule", work: [`${crossed ? "sin²" : "cos²"} ${inDegrees(over)}° = ${num(tidy(crossed ? sin(deg) ** 2 : cos(deg) ** 2))}`] },
            ...(deg < 180 ? [{ value: crossed ? (100 * deg) / 180 : 100 - (100 * deg) / 180, why: "It doesn't change evenly from dark to bright as the delay grows.", mistake: "grows-evenly", work: [`${num(deg, 4)}/180 = ${num(deg / 180)}`] }] : []),
          ],
          typed: { unit: "%", hint: "Turn the delay into degrees. With no delay, all the light is still on the old slant, and with 180° all of it is on the other one. In between, the fraction on the other slant is sin² of half the delay." },
          solution: [`${late} nm is ${late}/${wave} = ${num(late / wave, 4)} waves, or ${inDegrees(deg)}°.${whole ? ` Without the whole wave, that leaves ${inDegrees(over)}°.` : ""}`, "Behind the sheet there are two equal shakings with this delay. Split each of them once more, along the old slant and along the other one.", "Along the other slant, each one brings half of the field, one with a plus and one with a minus. Draw them as two arrows of length ½ with the angle φ between them. Their tips are sin(φ/2) apart, so sin²(φ/2) of the light is on that slant, and the rest, cos²(φ/2), is on the old one.", `sin² ${inDegrees(over / 2)}° = ${num(turnedShare, 4)}, and that's what crossed filters pass.${crossed ? "" : ` Lined-up ones pass the rest, 1 − ${num(turnedShare, 4)} = ${num(share, 4)}.`}`, `So ${num(100 * share)} percent gets through.`],
          sense: Math.abs(share - 0.5) < 0.02 ? "It's exactly half, because the light behind the sheet is circular." : "For other wavelengths the same sheet gives other fractions, and that's what makes the colors.",
          // The molecules lie along x and y. The first filter is at 45°, and the second one there too or at 135°.
          proof: () => 100 * behindFilter(deg, crossed ? 135 : 45),
        };
      }
      const late = crossed ? r.pick([410, 440, 460, 480, 500, 520, 560, 580, 600, 620, 640, 660, 680, 920, 960, 1000, 1040, 1080, 1100, 1120, 1160, 1180]) : r.pick([630, 660, 690, 720, 750, 780, 810, 840, 870, 900, 930, 960, 990]);
      const count = crossed ? (late < 700 ? 1 : 2) : 1.5, wave = late / count, layers = r.pick([1, 2, 3, 4]), one = late / layers;
      if (!Number.isInteger(one * 2)) return null;
      const tape = r.pick(["sticky tape", "clear film", "cellophane"]);
      return {
        question: `Between two filters that are ${crossed ? "crossed" : "lined up"} ${layers === 1 ? "is one layer" : `are ${layers} layers`} of ${tape} on a slant of 45°. ${layers === 1 ? "It puts" : "Each one puts"} one part of the light ${num(one)} nm behind. Which wavelength between 400 and 700 nm is completely missing from the light that comes out?`,
        right: { value: wave, why: `The total delay is ${num(late)} nm. ${crossed ? "Crossed filters stop light that comes out unchanged, and that takes whole waves" : "Lined-up filters stop light that's turned by 90°, and that takes half a wave more than a whole number"}: ${num(late)}/${count} = ${num(wave)} nm.` },
        wrong: [
          { value: crossed ? late / (count === 1 ? 0.5 : 1.5) : late, why: crossed ? `For this one the delay is ${count === 1 ? "half a wave" : "one and a half waves"}, so it's turned by 90° and gets through crossed filters.` : "For this one the delay is a whole wave, so it comes out unchanged and gets through lined-up filters.", mistake: "other-line", work: [`${num(late)}/${crossed ? (count === 1 ? 0.5 : 1.5) : 1} = ${num(crossed ? late / (count === 1 ? 0.5 : 1.5) : late)} nm`] },
          ...(layers > 1 ? [{ value: one / count, why: `You only counted one layer. There are ${layers}, and their delays add up.`, mistake: "one-part-only", work: [`${num(one)}/${count} = ${num(one / count)} nm`] }] : []),
          crossed ? { value: late * 2, why: "For this one the delay is half a wave, so it gets through crossed filters. It's also far outside the visible colors.", mistake: "other-line", work: [`${num(late)}/0.5 = ${num(late * 2)} nm`] }
            : { value: late / 2, why: "For this one the delay is two whole waves, so it comes out unchanged and gets through lined-up filters.", mistake: "other-line", work: [`${num(late)}/2 = ${num(late / 2)} nm`] },
          ...(crossed && count === 2 ? [{ value: late, why: "For this wavelength the delay is one whole wave, so it's stopped too. But it's infrared, so go on to two waves.", mistake: "more-is-more", work: [`${num(late)}/1 = ${num(late)} nm`] }] : []),
        ],
        typed: { unit: "nm", hint: "Which delay leaves the light in the state that the second filter stops: whole waves, or half a wave more? Then try out how many of them fit." },
        solution: [
          `Find the total delay: ${layers === 1 ? `there's only one layer, so it's ${num(late)} nm` : `${layers} × ${num(one)} = ${num(late)} nm`}.`,
          crossed ? "Crossed filters stop light that comes out as it went in, and that happens when the delay is a whole number of waves." : "Lined-up filters stop light that has been turned by 90°, and that happens when the delay is half a wave, one and a half, two and a half, and so on.",
          crossed ? (count === 1 ? `One wave: ${num(late)} nm. Two waves would be ${num(late / 2)} nm, below 400.` : `One wave would be ${num(late)} nm, above 700. Two waves: ${num(late)}/2 = ${num(wave)} nm. Three would be ${num(late / 3)} nm, below 400.`) : `Half a wave would be ${num(late * 2)} nm, above 700. One and a half: ${num(late)}/1.5 = ${num(wave)} nm. Two and a half would be ${num(late / 2.5)} nm, below 400.`,
          `So ${num(wave)} nm is missing.`,
        ],
        sense: `Without ${wave < 490 ? "blue" : wave < 580 ? "green" : wave < 610 ? "yellow and orange" : "red"}, the light isn't white anymore, and that's how the tape gets its color.`,
        // Another way: send every color through and look for the darkest one.
        proof: () => { let least = 9, dark = 0; for (let w = 400; w <= 700; w += 0.5) { const x = behindFilter((360 * late) / w, crossed ? 135 : 45); if (x < least) { least = x; dark = w; } } return dark; },
      };
    },
  },
  {
    id: "handed-turn", name: "Handed molecules turn the light", concept: true,
    spot: "Sugar water, syrup or some other liquid turns the line of the shaking, and you're asked which way, how far, or why a liquid can do that at all.",
    teach: [
      "Dump a box of right-handed gloves on the floor. They land every which way, and still every one of them is a right glove. However much you tumble them, you'll never get a left one. A sugar molecule is like that, which is why a liquid can have a handedness even though its molecules point in all directions.",
      "Each molecule the light passes tilts its line a tiny bit, and on average always to the same side, so the tilts add up. Twice as many molecules along the way give twice the angle, whether the tube is twice as long or the solution twice as strong.",
      "For a strong sugar solution, half a gram in each cubic centimeter, it's 3.3° per centimeter with yellow light. Blue light is turned more than twice as far as red.",
      "You can also describe it with two circles. Linear light is a right-turning and a left-turning circle together, and in a handed liquid one of them is a little slower. If it comes out late by some angle, the line has turned by half of that.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "The two sides of a handed molecule send opposite waves, and one of them arrives a tiny bit late. Set the shift to 180°, and the two cancel. Now set it to 190°. Is anything left over, and where does it have its peaks: where the two waves have theirs, or where they pass zero?",
      saw: "A small wave is left, about 0.17 high. It has its peaks where the two large ones pass zero, a quarter of a cycle away from their peaks. This small leftover is what tilts the line of the light.",
    },
    plan: [
      "Ask what kind of thing turns the light. A handed liquid tilts the line, while a sheet with two speeds makes ellipses and can turn a line too.",
      "The angle grows evenly with the length of the path and with how much is dissolved.",
      "Flipping, shaking or stirring the liquid changes nothing. Only the mirror-image molecule turns the light the other way.",
      "For the light behind a filter, find the angle between the turned line and the filter, and then use cos².",
    ],
    say: {
      ask: "The molecules in sugar water point in all directions. How can the liquid tell clockwise from counterclockwise?",
      points: ["The molecules don't share a direction", "Each one has a handedness, like a screw", "A screw has the same handedness from either end", "So flipping a molecule doesn't change which way it tilts the light"],
      model: "A liquid has no direction, but it can have a handedness. A sugar molecule is built like a screw that winds one way, and if I flip a right-handed screw, it's still right-handed. So the tilts don't cancel, no matter how the molecules are tumbling. On average each one tilts the light's line a tiny bit to the same side, and over the whole tube that adds up to an angle I can measure.",
    },
    step: "Sugar turns the light",
    make: (r, level) => {
      const rate = 3.3, who = r.pick(PEOPLE);
      if (r.chance(0.45)) return handedCases(r, level);
      if (level === 1) {
        const cm = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 25]), backward = r.chance(0.4), turn = rate * cm;
        return backward ? {
          question: `A strong sugar solution turns yellow light by 33° in a tube 10 cm long. ${who} measures ${num(turn)}° with the same solution in a different tube. How long is that tube, in centimeters?`,
          right: { value: cm, why: `Every centimeter turns the light by 3.3°, and ${num(turn)}/3.3 = ${cm}.` },
          wrong: [
            { value: 100 / cm, why: "This is upside down. A larger angle needs a longer tube.", mistake: "upside-down", work: [`10 × 33/${num(turn)} = ${num(100 / cm)} cm`] },
            { value: turn / 10, why: "You divided by the 10 cm. First find the angle for each centimeter, which is 33°/10 = 3.3°.", mistake: "next-door", work: [`${num(turn)}/10 = ${num(turn / 10)}`] },
          ],
          typed: { unit: "cm", hint: "How far does each centimeter of this solution turn the light?" },
          solution: ["33° in 10 cm makes 3.3° for each centimeter.", `${num(turn)}° is ${num(turn)}/3.3 = ${cm} times as much, so the tube is ${cm} cm long.`],
          sense: `${num(turn)}° is ${turn < 33 ? "less" : "more"} than 33°, so the tube has to be ${turn < 33 ? "shorter" : "longer"} than 10 cm.`,
          proof: () => { let way = 0, turned = 0; while (turned < turn - 1e-6) { way += 0.01; turned += 0.033; } return way; },
        } : {
          question: `A strong sugar solution turns the line of yellow light by 33° in a tube 10 cm long. How many degrees does the same solution turn it in a tube of ${cm} cm?`,
          right: { value: turn, why: `Every centimeter turns the line by 3.3°, and ${cm} × 3.3° = ${num(turn)}°.` },
          wrong: [
            { value: 33, why: "The angle does depend on the tube, because each layer of the liquid adds its own bit.", mistake: "one-part-only", work: ["The same solution, the same angle"] },
            { value: 330 / cm, why: "This is upside down. In a longer tube the light meets more molecules, so it's turned farther.", mistake: "upside-down", work: [`33° × 10/${cm} = ${num(330 / cm)}°`] },
            { value: 33 * (cm / 10) ** 2, why: "Each centimeter gives the same small turn, so the angle grows evenly with the length, not with its square.", mistake: "wrong-rule", work: [`33° × ${num(cm / 10)}² = ${num(33 * (cm / 10) ** 2)}°`] },
          ],
          typed: { unit: "°", hint: "How far does one centimeter turn it?" },
          solution: ["In 10 cm the line turns by 33°, so in each centimeter it turns by 3.3°.", "Each layer adds the same turn, whatever line it receives.", `${cm} × 3.3° = ${num(turn)}°.`],
          sense: `The tube is ${cm < 10 ? "shorter" : "longer"} than 10 cm, so the angle has to be ${cm < 10 ? "smaller" : "larger"} than 33°.`,
          proof: () => { let turned = 0; for (let i = 0; i < 100 * cm; i++) turned += 0.033; return turned; },
        };
      }
      const cm = r.pick([5, 10, 15, 20, 25, 30]), grams = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.6]), turn = (rate * cm * grams) / 0.5;
      if (level === 2) {
        const backward = r.chance(0.5), juice = r.pick(grams <= 0.2 ? ["Some beet juice", "Some cane juice", "A sugar solution"] : grams >= 0.4 ? ["A syrup", "A sugar solution"] : ["A sugar solution", "Some thickened beet juice"]);
        return backward ? {
          question: `Half a gram of sugar in each cubic centimeter turns yellow light by 3.3° in every centimeter of tube. ${juice} in a tube of ${cm} cm turns it by ${num(turn)}°. How many grams of sugar are in each cubic centimeter?`,
          right: { value: grams, why: `With half a gram it would be ${cm} × 3.3° = ${num(rate * cm)}°. The measured angle is ${num(turn / (rate * cm))} of that, so it's ${num(turn / (rate * cm))} × 0.5 = ${num(grams)} g.` },
          wrong: [
            { value: turn / (rate * cm), why: "That compares it with the strong solution. The strong one has half a gram, so multiply by 0.5.", mistake: "next-door", work: [`${num(turn)}/${num(rate * cm)} = ${num(turn / (rate * cm))}`] },
            { value: 0.25 / grams, why: "This is upside down. A smaller angle means less sugar.", mistake: "upside-down", work: [`0.5 × ${num(rate * cm)}/${num(turn)} = ${num(0.25 / grams)}`] },
            { value: (0.5 * turn) / 33, why: `You compared it with a tube of 10 cm, but this one is ${cm} cm long.`, mistake: "one-part-only", work: [`0.5 × ${num(turn)}/33 = ${num((0.5 * turn) / 33)}`] },
          ],
          typed: { unit: "g", hint: "What would the strong solution do in this tube? What fraction of that did you measure?" },
          solution: [`With half a gram in each cubic centimeter, ${cm} cm would turn the light by ${cm} × 3.3° = ${num(rate * cm)}°.`, `The measured angle is ${num(turn)}°, and that's ${num(turn)}/${num(rate * cm)} = ${num(turn / (rate * cm))} of it.`, "The angle grows evenly with the amount of sugar.", `So there's ${num(turn / (rate * cm))} × 0.5 = ${num(grams)} g in each cubic centimeter.`],
          sense: "Sugar factories and wine growers have measured sweetness with light this way for more than a century.",
          proof: () => solve((g) => { let t = 0; for (let i = 0; i < cm * 10; i++) t += (0.33 * g) / 0.5; return t - turn; }, 0.001, 5),
        } : {
          question: `Half a gram of sugar in each cubic centimeter turns yellow light by 3.3° in every centimeter of tube. How far does a solution with ${num(grams)} g in each cubic centimeter turn it in a tube of ${cm} cm?`,
          right: { value: turn, why: `This solution has ${num(grams / 0.5)} times as much sugar, so it gives ${num(rate * 2 * grams)}° for each centimeter, and ${cm} times that is ${num(turn)}°.` },
          wrong: [
            { value: rate * cm, why: "That's for half a gram. This solution has a different amount, and the angle depends on it.", mistake: "one-part-only", work: [`3.3° × ${cm} = ${num(rate * cm)}°`] },
            { value: rate * cm * grams, why: `You multiplied by ${num(grams)}. But the 3.3° goes with half a gram, not one gram.`, mistake: "one-part-only", work: [`3.3° × ${cm} × ${num(grams)} = ${num(rate * cm * grams)}°`] },
            { value: (rate * cm * 0.5) / grams, why: "This is upside down. More sugar has to turn the light farther.", mistake: "upside-down", work: [`3.3° × ${cm} × 0.5/${num(grams)} = ${num((rate * cm * 0.5) / grams)}°`] },
          ],
          typed: { unit: "°", hint: "How many molecules does the light pass, compared with the solution you know? The angle grows evenly with that." },
          solution: [`Each centimeter of the strong solution turns the light by 3.3°. This one has ${num(grams)}/0.5 = ${num(grams / 0.5)} times as much sugar.`, `So each centimeter turns it by ${num(grams / 0.5)} × 3.3° = ${num(rate * 2 * grams)}°.`, `In ${cm} cm that's ${cm} × ${num(rate * 2 * grams)}° = ${num(turn)}°.`],
          sense: "What counts is how many molecules are along the way, not how they're lying.",
          proof: () => { let t = 0; for (let i = 0; i < cm * 100; i++) t += (0.033 * grams) / 0.5; return t; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = sin(turn) ** 2, percent = 100 * share;
        if (percent < 3 || percent > 96) return null;
        return {
          question: `Two filters are crossed, and it's dark. You put a ${cm} cm tube of sugar water between them, with ${num(grams)} g of sugar in each cubic centimeter. (Half a gram turns yellow light by 3.3° in each centimeter.) What percent of the yellow light from the first filter now gets through the second?`,
          right: { value: percent, why: `The line turns by ${num(turn)}°, so its angle to the second filter is 90° − ${num(turn)}°, and cos² of that is ${num(share)}.` },
          wrong: [
            { value: 100 * (1 - share), why: "That would be right for filters that are lined up. Test it without sugar: crossed filters are dark.", mistake: "other-line", work: [`cos² ${num(turn)}° = ${num(1 - share)}`] },
            { value: 100 * Math.abs(sin(turn)), why: "That's the fraction of the field. Square it.", mistake: "field-for-brightness", work: [`sin ${num(turn)}° = ${num(Math.abs(sin(turn)))}`] },
            { value: 0, why: "Without the tube it would be dark. But the sugar has turned the line, so it isn't across the second filter anymore.", mistake: "one-part-only", work: ["Crossed filters stop everything."] },
          ],
          typed: { unit: "%", hint: "First find how far the sugar turns the line. How far is that from the passing direction of the second filter?" },
          solution: [`Each centimeter turns the line by 3.3° × ${num(grams)}/0.5 = ${num(rate * 2 * grams)}°, and ${cm} cm by ${num(turn)}°.`, `The second filter is at 90° to the first. So the turned line makes an angle of 90° − ${num(turn)}° = ${num(90 - turn)}° with it.`, `cos² ${turn > 90 ? `(${num(90 - turn)}°)` : `${num(90 - turn)}°`} = ${num(share)}, so ${num(percent)} percent gets through.`],
          sense: "The more the line is turned, up to 90°, the brighter it gets.",
          proof: () => 100 * arrowThrough(turn, [90]),
        };
      }
      if (kind === 1) {
        const late = r.pick([10, 16, 20, 24, 30, 36, 40, 48, 50, 60, 66, 70, 80, 90, 100, 120]), way = r.pick(["a tube of syrup", "a tube of sugar water", "a slice of quartz, cut across its axis,", "a tube of turpentine"]);
        return {
          question: `Linear light goes through ${way} in which the two kinds of circular light have slightly different speeds. The one that turns to the right comes out ${late}° behind the other. By how many degrees has the line of the light turned?`,
          right: { value: late / 2, why: `The line is where the two arrows meet. With one of them ${late}° behind, they meet halfway, at ${late / 2}°.` },
          wrong: [
            { value: late, why: "You turned the line by the whole delay. But the two arrows turn toward each other, so they split it.", mistake: "one-part-only", work: [`${late}° behind, ${late}° turned`] },
            { value: 2 * late, why: "You doubled where you had to halve. The arrows meet between the two places, not beyond them.", mistake: "upside-down", work: [`2 × ${late}° = ${2 * late}°`] },
          ],
          typed: { unit: "°", hint: "Draw two arrows that turn in opposite directions. When the first is upright, how far does the second still have to go? Where do they meet?" },
          solution: ["Linear light is two circles, a right-turning and a left-turning arrow of equal length. Their sum points along the line where they meet.", `At the end, the first arrow is already upright when the second still has ${late}° to go.`, `They turn toward each other at the same rate, so each covers half of the ${late}°. They meet ${late / 2}° to one side.`, `That's where the new line is, turned by ${late / 2}°.`],
          sense: "A delay of a whole turn, 360°, would turn the line by 180°, and that's the same line again.",
          // Another way: let both arrows run in small steps until they point the same way.
          proof: () => { let one = 0, other = late; while (one < other) { one += 0.005; other -= 0.005; } return one; },
        };
      }
      const main = r.pick([60, 70, 75, 80, 90]), pure = r.pick([20, 24, 30, 36, 40, 45, 50, 60]), net = (pure * (2 * main - 100)) / 100, stuff = r.pick(["a flavoring", "a medicine", "an amino acid", "a fragrance"]);
      return {
        question: `In a pure solution of ${stuff}, all the molecules have the same hand, and it turns the light by ${pure}° to the right. Now ${100 - main} percent of the molecules are replaced by their mirror images. How far does the same amount turn the light now?`,
        right: { value: net, why: `${main} percent turn it to the right and ${100 - main} percent turn it back. That leaves ${main} − ${100 - main} = ${2 * main - 100} percent of ${pure}°, or ${num(net)}°.` },
        wrong: [
          { value: (pure * main) / 100, why: "You took away the replaced molecules, but you left out what their mirror images do. They turn the light back.", mistake: "one-part-only", work: [`${pure}° × ${num(main / 100)} = ${num((pure * main) / 100)}°`] },
          { value: pure, why: "The mirror images don't turn the light the same way, because they have the opposite hand.", mistake: "arrow-not-screw", work: ["The same amount, the same angle"] },
          { value: (pure * (100 - main)) / 100, why: "That's how far the mirror images turn it back. The others turn it forward.", mistake: "next-door", work: [`${pure}° × ${num(1 - main / 100)} = ${num((pure * (100 - main)) / 100)}°`] },
        ],
        typed: { unit: "°", hint: "Let the two kinds work one after the other. How far does the first turn the light, and how far does the second turn it back?" },
        solution: [`Let the two kinds work one after the other. The ${main} percent turn the light by ${pure}° × ${num(main / 100)} = ${num((pure * main) / 100)}° to the right.`, `The mirror images, ${100 - main} percent, turn it by ${pure}° × ${num(1 - main / 100)} = ${num((pure * (100 - main)) / 100)}° to the left.`, `That leaves ${num((pure * main) / 100)}° − ${num((pure * (100 - main)) / 100)}° = ${num(net)}° to the right.`],
        sense: "With half and half it would be nothing at all. Factories use this to test how pure a handed medicine is.",
        proof: () => { let t = 0; for (let i = 0; i < 100; i++) t += (i < main ? 1 : -1) * (pure / 100); return t; },
      };
    },
  },
  {
    id: "brewster", name: "The angle without glare",
    spot: "Light is reflected from water, glass or plastic, and you're asked for the angle where one kind of shaking isn't reflected, or for something that follows from it.",
    teach: [
      "Your reflection in a window is made by electrons in the glass. The light inside shakes them, and they send some light back. Now remember the one thing a shaking charge can't do: it sends nothing along the line it shakes on.",
      "The electrons shake at right angles to the beam inside. Take the kind of shaking that lies in the plane of the beams, and turn the glass until the reflected beam would leave at right angles to the beam inside. Now the electrons are shaking exactly along the direction the reflected beam would take, so nothing goes there. Only the level kind comes back.",
      "A right angle between those two beams means i + r = 90°. For glass that's 56° in the air and 34° inside. Combine it with the law of refraction, sin i = n sin r, and you get tan i = n.",
      "Both angles are measured from the line straight out of the surface. If you're looking at a lake and measure from the water instead, you have to take 90° minus that angle.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "One of the two curves drops to zero at some angle. Set the index to 1.3, about that of water, and then to 2.4, like diamond. Does the angle without glare get larger or smaller?",
      saw: "It moves from about 52° to about 67°. The larger the index, the more steeply the beam inside goes down, so the light has to come in at more of a slant before the two beams are at right angles.",
    },
    plan: [
      "Sketch the surface and the line straight out of it. All angles are measured from that line.",
      "The angle without glare has tan i = n, and the tan⁻¹ key finds it.",
      "The angle inside is r = 90° − i.",
      "If the light starts in glass or water, use the index behind the surface divided by the one in front of it as n.",
    ],
    say: {
      ask: "Why is there an angle where a pond reflects none of the light that shakes in the plane of the beams?",
      points: ["The reflected light comes from electrons just inside the water", "They shake at right angles to the beam inside", "At one angle, the reflected beam would go along the line of that shaking", "A charge sends no light along the line it shakes on"],
      model: "The reflected light is made by electrons in the water. They shake at right angles to the beam that runs inside. At one particular angle, the reflected beam would have to leave exactly along the line of that shaking. But a charge sends nothing along the line it shakes on, so for this kind of light there's no reflected beam there. The level kind is at right angles to every beam, so it always comes back.",
    },
    step: "At which angle does it happen?",
    before: { lesson: "least-time", what: "the law of refraction, sin i = n sin r, and how its angles are measured" },
    make: (r, level): Made | null => {
      const [name, n] = r.pick([["water", 1.33], ["glass", 1.5], ["heavy glass", 1.7], ["ice", 1.31], ["clear plastic", 1.49], ["cooking oil", 1.47], ["diamond", 2.42], ["sapphire", 1.77], ["quartz", 1.54], ["salt water", 1.34], ["polystyrene", 1.59], ["amber", 1.55]] as const), i = Math.atan(n) / DEG;
      /** Another way: turn the beam until the electrons inside shake along the reflected beam. */
      const square = (index: number) => solve((x) => x + Math.asin(sin(x) / index) / DEG - 90, 1, 89);
      const critical = Math.asin(1 / n) / DEG;
      if (level === 1) {
        const where = r.pick([`A flat piece of ${name}`, `The smooth surface of ${name}`]), ask = r.chance(0.5);
        const story = ["water", "salt water", "cooking oil"].includes(name) ? `Light falls on the smooth surface of ${name}, with n = ${n}.` : `Light falls on ${where.toLowerCase()}, with n = ${n}.`;
        return {
          question: `${story} ${ask ? "At which angle, measured from the line straight out of the surface, is the reflected light completely polarized?" : "At which angle, measured from the line straight out of the surface, is none of the light that shakes in the plane of the beams reflected?"}`,
          right: { value: i, why: `tan i = n = ${n}, and the angle with this tangent is ${num(i)}°. That's Brewster's angle.` },
          wrong: [
            { value: critical, why: "That comes from sin = 1/n, which gives the angle inside where light can't get out anymore. That's a different question.", mistake: "wrong-rule", work: [`sin⁻¹(1/${n}) = ${num(critical)}°`] },
            { value: 90 - i, why: "That's the angle of the beam inside. It's also the angle measured from the surface.", mistake: "other-line", work: [`tan⁻¹(1/${n}) = ${num(90 - i)}°`] },
            { value: i * DEG, why: "Your calculator is working in radians. Test it with tan 45°, and change the setting to degrees.", mistake: "lost-units", work: [`tan⁻¹(${n}) = ${num(i * DEG)}`] },
          ],
          typed: { unit: "°", hint: "The reflected beam and the beam inside have to be at right angles. That gives tan i = n." },
          solution: ["The in-plane kind vanishes when the reflected beam would leave at right angles to the beam inside, so i + r = 90°.", "With the law of refraction, sin i = n sin r, that becomes tan i = n.", `The angle with the tangent ${n} is ${num(i)}°.`],
          sense: `Inside, the beam then goes at ${num(90 - i)}°. Together that's 90°.`,
          proof: () => square(n),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, from, to] = r.pick([["A gemstone", 57, 67], ["A piece of clear plastic", 54, 59], ["An unknown clear liquid", 53, 58], ["An old piece of glass", 56, 61], ["A clear mineral", 55, 65]] as const), deg = r.int(from, to), N = tan(deg);
          return {
            question: `${thing} reflects light. When the light comes in at ${deg}° from the line straight out of the surface, a filter can make the reflection vanish completely. What is the refractive index?`,
            right: { value: N, why: `The filter can only stop all of it if all of it is polarized. That happens at Brewster's angle, where n = tan i = tan ${deg}° = ${num(N)}.` },
            wrong: [
              { value: 1 / sin(deg), why: "That rule is for light that can't get out of the material anymore.", mistake: "wrong-rule", work: [`1/sin ${deg}° = ${num(1 / sin(deg))}`] },
              { value: 1 / N, why: "This is upside down, or measured from the surface. An index below 1 would mean that light is faster in there than in air.", mistake: "other-line", work: [`tan ${90 - deg}° = ${num(1 / N)}`] },
              { value: sin(deg), why: "The sine alone isn't enough. The angle inside changes along with the one outside, and together that makes the tangent.", mistake: "wrong-rule", work: [`sin ${deg}° = ${num(sin(deg))}`] },
            ],
            typed: { unit: "", hint: "When can a filter stop all of the reflected light? Which rule holds at that angle?" },
            solution: ["If a filter can stop all of the reflected light, that light all shakes along one line. That only happens at Brewster's angle.", "There tan i = n.", `tan ${deg}° = ${num(N)}.`],
            sense: N < 1.36 ? "That's about the index of water." : N < 1.7 ? "That's in the range of oils, plastics and glass." : "That's more than ordinary glass has. Heavy glass and gemstones have values like this.",
            proof: () => solve((x) => deg + Math.asin(sin(deg) / x) / DEG - 90, 1.0001, 5),
          };
        }
        if (kind === 1) return {
          question: `Light falls on ${name} (n = ${n}) at the angle where the reflected light is completely polarized. What is the angle of the beam inside, measured from the line straight out of the surface?`,
          right: { value: 90 - i, why: `tan i = ${n} gives i = ${num(i)}°. The two beams are at right angles, so r = 90° − ${num(i)}° = ${num(90 - i)}°.` },
          wrong: [
            { value: i, why: "That's the angle outside. The question asks for the beam inside.", mistake: "next-door", work: [`tan⁻¹(${n}) = ${num(i)}°`] },
            { value: critical, why: "That comes from sin = 1/n and is for light that can't get out anymore. Here you need the tangent.", mistake: "wrong-rule", work: [`sin⁻¹(1/${n}) = ${num(critical)}°`] },
            { value: i / n, why: "The angles themselves don't scale with the index. Their sines do.", mistake: "grows-evenly", work: [`${num(i, 4)}°/${n} = ${num(i / n)}°`] },
          ],
          typed: { unit: "°", hint: "First find the angle outside. And what's special about the two beams at this angle?" },
          solution: [`At Brewster's angle tan i = n = ${n}, so i = ${num(i, 4)}°.`, "There the reflected beam and the beam inside are at right angles, so i and r add up to 90°.", `r = 90° − ${num(i, 4)}° = ${num(90 - i)}°.`],
          sense: `Check it with the law of refraction: ${n} × sin ${num(90 - i, 4)}° = ${num(n * sin(90 - i))}, and sin ${num(i, 4)}° is the same.`,
          proof: () => Math.asin(sin(square(n)) / n) / DEG,
        };
        const lake = r.pick([["a calm lake", 1.33], ["the calm sea", 1.34], ["a frozen lake as smooth as a mirror", 1.31], ["a wet, smooth floor", 1.33]] as const), iw = Math.atan(lake[1]) / DEG, what = r.pick(["polarizing sunglasses", "a polarizing camera filter"]);
        return {
          question: `${r.pick(PEOPLE)} looks at ${lake[0]} (n = ${lake[1]}) through ${what}. How far below the horizontal does the line of sight have to point for the glare to vanish completely? Give its angle with the surface.`,
          right: { value: 90 - iw, why: `tan i = ${lake[1]} gives ${num(iw)}° from the vertical line. Measured from the level surface, that's 90° − ${num(iw)}° = ${num(90 - iw)}°.` },
          wrong: [
            { value: iw, why: "That's the angle from the vertical line. The question measures from the surface.", mistake: "other-line", work: [`tan⁻¹(${lake[1]}) = ${num(iw)}°`] },
            { value: 90 - Math.asin(1 / lake[1]) / DEG, why: "You used the angle where light can't get out into the air anymore. For the glare it's tan i = n.", mistake: "wrong-rule", work: [`sin⁻¹(1/${lake[1]}) = ${num(Math.asin(1 / lake[1]) / DEG)}°`, `90° − ${num(Math.asin(1 / lake[1]) / DEG)}° = ${num(90 - Math.asin(1 / lake[1]) / DEG)}°`] },
            { value: 45, why: "Halfway down is a good guess, but the angle depends on the index: tan i = n.", mistake: "grows-evenly", work: ["Half of 90° = 45°"] },
          ],
          typed: { unit: "°", hint: "First find the angle from the vertical line, with tan i = n. Then measure it from the surface instead." },
          solution: [`At Brewster's angle tan i = ${lake[1]}, so i = ${num(iw, 4)}°, measured from the line that stands upright on the surface.`, "The light leaves the surface at the same angle it came in at, and that's your line of sight.", `Between the line of sight and the surface, that leaves 90° − ${num(iw, 4)}° = ${num(90 - iw)}°.`],
          sense: "It's a bit less than halfway down. Farther out and closer to you, some glare is left.",
          proof: () => 90 - square(lake[1]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const eye = r.pick([1.2, 1.5, 1.6, 1.7, 1.8, 2, 2.5, 3, 4, 5, 6, 8]), [place, m, stuff] = r.pick([["You stand on a pier. Your eyes are", 1.33, "the calm water"], ["You sit in a boat. Your eyes are", 1.33, "the calm water"], ["A camera on a post is", 1.33, "a wet road as smooth as a mirror"], ["You look down from a rock. Your eyes are", 1.34, "the calm sea"], ["A camera hangs", 1.5, "a polished glass floor"], ["You skate on a lake. Your eyes are", 1.31, "the smooth ice"]] as const), far = eye * m;
        if (/boat|skate/.test(place) ? eye > 2 || eye < (place.includes("skate") ? 1.5 : 1) : /pier|rock/.test(place) && eye < 2) return null;
        return {
          question: `${place} ${eye} m above ${stuff} (n = ${m}). At what distance, measured along the surface from the point straight below, can a polarizing filter remove the glare completely?`,
          right: { value: far, why: `The line of sight has to make Brewster's angle with the vertical line, and there the distance divided by the height is tan i = n. So it's ${eye} × ${m} = ${num(far)} m.` },
          wrong: [
            { value: eye / m, why: "This is upside down. It would be right if the angle were measured from the surface.", mistake: "other-line", work: [`${eye}/${m} = ${num(eye / m)} m`] },
            { value: eye * tan(Math.asin(1 / m) / DEG), why: "You used the angle where light can't get out of the material anymore, sin = 1/n. Here you need tan i = n.", mistake: "wrong-rule", work: [`sin⁻¹(1/${m}) = ${num(Math.asin(1 / m) / DEG, 4)}°`, `${eye} × tan ${num(Math.asin(1 / m) / DEG, 4)}° = ${num(eye * tan(Math.asin(1 / m) / DEG))} m`] },
            { value: eye, why: "That would be a line of sight at 45°. The angle has to be larger, because tan i = n is more than 1.", mistake: "grows-evenly", work: ["45°, so it's as far away as it is high"] },
            { value: eye * Math.hypot(1, m), why: "That's the length of the slanted line of sight. The question goes along the surface.", mistake: "next-door", work: [`√(${eye}² + ${num(far)}²) = ${num(eye * Math.hypot(1, m))} m`] },
          ],
          typed: { unit: "m", hint: "Draw the triangle, with the height upright, the distance level and the line of sight slanted. What is the tangent of the angle at the top?" },
          solution: ["The glare is completely polarized where the light leaves the surface at Brewster's angle, tan i = n.", "Draw the line straight down to the surface, and the line of sight. The angle between them is i as well.", "In this triangle, tan i is the distance along the surface divided by the height.", `So the distance is n times the height: ${m} × ${eye} = ${num(far)} m.`],
          sense: "Closer and farther away some glare is left, but around this spot it's much weaker.",
          proof: () => { const down = square(m); let x = 0; while (Math.atan2(x, eye) / DEG < down) x += eye / 5000; return x; },
        };
      }
      if (kind === 1) {
        const [from, a, to, b] = r.pick([["water", 1.33, "glass", 1.5], ["water", 1.33, "air", 1], ["glass", 1.5, "air", 1], ["water", 1.33, "a diamond", 2.42], ["glass", 1.5, "water", 1.33], ["oil", 1.47, "heavy glass", 1.7], ["water", 1.33, "heavy glass", 1.7], ["plastic", 1.49, "air", 1], ["water", 1.33, "sapphire", 1.77], ["ice", 1.31, "air", 1], ["diamond", 2.42, "air", 1], ["heavy glass", 1.7, "water", 1.33], ["oil", 1.47, "water", 1.33]] as const), rel = b / a, x = Math.atan(rel) / DEG;
        const start = r.pick(["A beam runs inside", "A laser beam travels in", "Light travels in"]);
        return {
          question: `${start} ${from} (n = ${a}) and meets ${to}${to === "air" ? " (n = 1)" : ` (n = ${b})`}. At which angle, measured from the line straight out of the surface, is none of the light that shakes in the plane of the beams reflected?`,
          right: { value: x, why: `What counts is the index behind the surface compared with the one in front of it, ${b}/${a} = ${num(rel)}. So tan i = ${num(rel)} and i = ${num(x)}°.` },
          wrong: [
            { value: 90 - x, why: "The two indexes traded places. That's the angle for light coming from the other side.", mistake: "upside-down", work: [`tan i = ${a}/${b} = ${num(1 / rel)}`, `i = ${num(90 - x)}°`] },
            { value: b === 1 ? Math.atan(a) / DEG : Math.atan(b) / DEG, why: b === 1 ? `That's the angle in air, for light going into ${from}. Here it comes from inside.` : `That would be right if the light came from air. Here it comes from ${from}, and that counts too.`, mistake: "one-part-only", work: [`tan⁻¹(${b === 1 ? a : b}) = ${num(b === 1 ? Math.atan(a) / DEG : Math.atan(b) / DEG)}°`] },
            ...(rel < 1 ? [{ value: Math.asin(rel) / DEG, why: "From this angle on, nothing gets out and all of the light comes back. The question asks for the angle where one kind doesn't come back.", mistake: "wrong-rule", work: [`sin⁻¹(${num(rel)}) = ${num(Math.asin(rel) / DEG)}°`] }] : []),
          ],
          typed: { unit: "°", hint: "Between two materials, the law of refraction has the ratio of their indexes in it. Which one goes on top?" },
          solution: [`Between two materials, the law of refraction is ${a} × sin i = ${b} × sin r. So the ratio ${b}/${a} = ${num(rel, 4)} takes the place of n.`, "The in-plane kind vanishes when the two beams are at right angles, i + r = 90°. That makes tan i equal to this ratio.", `tan i = ${num(rel, 4)}, so i = ${num(x)}°.`],
          sense: rel < 1 ? "It's less than 45°, because the light goes into the material with the smaller index." : "It's more than 45°, because the light goes into the material with the larger index.",
          proof: () => solve((q) => q + Math.asin(Math.min(1, sin(q) / rel)) / DEG - 90, 0.5, rel < 1 ? Math.asin(rel) / DEG - 0.001 : 89),
        };
      }
      const level4 = ((n * n - 1) / (n * n + 1)) ** 2;
      return {
        question: `Unpolarized light from a lamp falls on ${name} (n = ${n}) at the angle where none of the in-plane kind is reflected. The two angles are i = ${inDegrees(i)}° and r = ${inDegrees(90 - hundredths(i))}°, and the fraction sin²(i − r)/sin²(i + r) of the level kind comes back. What percent of all the light is reflected?`,
        right: { value: 50 * level4, why: `sin² ${inDegrees(2 * hundredths(i) - 90)}° = ${num(level4)} of the level kind comes back, because i + r is 90° and its sine is 1. This kind is half of the light, so it's ${num(50 * level4)} percent.` },
        wrong: [
          { value: 100 * level4, why: "That's the fraction of the level kind. But that kind is only half of the light, and none of the other half comes back.", mistake: "one-part-only", work: [`sin² ${inDegrees(2 * hundredths(i) - 90)}° = ${num(level4)}`] },
          { value: 50 * Math.sqrt(level4), why: "The sines give you the field. The light goes as their squares.", mistake: "field-for-brightness", work: [`½ × sin ${inDegrees(2 * hundredths(i) - 90)}° = ${num(Math.sqrt(level4) / 2)}`] },
          { value: 100 * ((n - 1) / (n + 1)) ** 2, why: "That's for light coming straight on. Here it comes in at a slant.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(((n - 1) / (n + 1)) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "How much of the level kind comes back? And what fraction of the light is that kind?" },
        solution: [`At this angle i + r = 90°, so sin(i + r) = 1.`, `i − r = ${inDegrees(i)}° − ${inDegrees(90 - hundredths(i))}° = ${inDegrees(2 * hundredths(i) - 90)}°, and sin² of that is ${num(level4, 4)}. That's the fraction of the level kind that comes back.`, "None of the in-plane kind comes back.", `Unpolarized light is half of each kind: ½ × ${num(level4, 4)} = ${num(level4 / 2)}, or ${num(50 * level4)} percent.`],
        sense: "All of this reflected light has the level polarization, so a filter can take it away completely.",
        proof: () => 50 * (comesBack(n, i, true) + comesBack(n, i, false)),
      };
    },
  },
  {
    id: "comes-back", name: "How much is reflected",
    spot: "You're given an index, or angles, and asked what fraction of the light is reflected by a surface, gets through a window, or bounces off something that absorbs.",
    teach: [
      "Tie a thin rope to a thick one and flick the thin one, so a bump runs along it. At the knot, part of the bump comes back and the rest goes on. The more the two ropes differ, the more comes back, and if they're the same, nothing does. Light at a surface works like that too. What counts is how different the indexes are.",
      "The reflected field is (n − 1)/(n + 1) of the incoming one, with the difference on top and the sum on the bottom. For glass that's 0.5/2.5 = 0.2. The light goes as the square, so it's 0.2 × 0.2 = 0.04, or 4 percent. For n = 1 nothing comes back, and for a huge n nearly everything does.",
      "At a slant, the two kinds of shaking behave differently. For the level kind the fraction is sin²(i − r)/sin²(i + r), and it keeps growing as the slant increases. For the in-plane kind, use tangents instead of sines. That one first falls to zero at Brewster's angle, and then it grows too.",
      "If the material absorbs, its index has a second part k, at a right angle to the first, like a step to the side. Then you use Pythagoras: ((n − 1)² + k²)/((n + 1)² + k²). A large k makes the top nearly as large as the bottom, so nearly all of the light comes back. That's what a metal does.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Straight on, glass reflects 4 percent. Now set the index to 2, so n − 1 is twice as large. Will 8 percent come back straight on, or more? Read it off below the graph.",
      saw: "At n = 2 it's 11.1 percent, nearly three times as much. The field goes from 0.5/2.5 = 0.2 to 1/3 = 0.33, and squaring makes the step bigger. And whatever the index is, both curves climb to 1 at the far right, where the light just grazes the surface.",
    },
    plan: [
      "Is it straight on or at a slant? Clear or absorbing? One surface or several?",
      "Straight on, work out (n − 1)/(n + 1) and then square it.",
      "At a slant, first find the angle inside from sin r = sin i/n. Then use sines for the level kind and tangents for the in-plane kind.",
      "If there are several surfaces, multiply what each one lets through.",
      "Check that n = 1 gives nothing, and that no fraction is more than 1.",
    ],
    say: {
      ask: "Why do metals make good mirrors, even though they absorb light within a tiny depth?",
      points: ["A strong absorber has a large second part k in its index", "In the formula for the reflected fraction, k² is on the top and on the bottom", "If it's large, top and bottom are nearly equal, so nearly everything comes back", "The light bounces off before it gets in"],
      model: "A metal can only absorb the little light that gets in. Its index has a very large part for absorption, and that makes it so different from air that nearly all of the light is reflected at the surface. In the formula, the same large number is on the top and on the bottom, so the fraction is nearly one. That's why the strongest absorbers are also the best mirrors, for light coming straight on.",
    },
    step: "Two rules, two unknowns",
    before: { lesson: "refractive-index", what: "what the index is, why it has a second part, and how electrons near the surface make the reflected wave" },
    make: (r, level): Made | null => {
      const clear = [["water", 1.33], ["window glass", 1.52], ["ice", 1.31], ["clear plastic", 1.49], ["heavy glass", 1.7], ["heavy glass", 1.8], ["sapphire", 1.77], ["diamond", 2.42], ["amber", 1.55], ["zircon", 1.95], ["olive oil", 1.47], ["cubic zirconia", 2.17], ["the glue in a lens", 1.56], ["silicon carbide", 2.65], ["ruby", 1.76], ["quartz", 1.54], ["salt", 1.54], ["glycerin", 1.47]] as const;
      const R = (n: number) => ((n - 1) / (n + 1)) ** 2;
      if (level === 1) {
        const [name, n] = r.pick(clear.filter((c) => c[0] !== "the glue in a lens")), W = r.pick([20, 50, 100, 200, 400, 500, 800]), watts = r.chance(0.4), S = watts ? W : 100, unit = watts ? "W" : "%";
        return {
          question: watts ? `Light falls straight on the flat surface of ${name}, n = ${n}, with ${W} W on each square meter. How many watts of that does this surface reflect?` : `Light falls straight on the flat surface of ${name}, n = ${n}. What percent of it does this surface reflect?`,
          right: { value: S * R(n), why: `(${n} − 1)/(${n} + 1) = ${num((n - 1) / (n + 1))}, and squared that's ${num(R(n))}. So it's ${num(S * R(n))} ${watts ? "W" : "percent"}.` },
          wrong: [
            { value: (S * (n - 1)) / (n + 1), why: "That's the fraction of the field. The light goes as its square.", mistake: "field-for-brightness", work: [`${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1))}`] },
            { value: S * (1 - R(n)), why: "That's what goes into the material. The question asks what comes back.", mistake: "next-door", work: [`1 − ${num(R(n))} = ${num(1 - R(n))}`] },
            { value: S * (n - 1) ** 2, why: "You left out the sum on the bottom. The difference of the indexes has to be compared with their sum.", mistake: "one-part-only", work: [`(${n} − 1)² = ${num((n - 1) ** 2)}`] },
          ],
          typed: { unit, hint: "Divide the difference n − 1 by the sum n + 1. That's the field. What about the light?" },
          solution: [`The reflected field is (n − 1)/(n + 1) = ${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1), 4)} of the incoming one.`, `The light goes as the square: ${num((n - 1) / (n + 1), 4)}² = ${num(R(n))}.`, `That's ${num(100 * R(n))} percent${watts ? `, and of ${W} W that's ${num(W * R(n))} W` : ""}.`],
          sense: n < 1.4 ? "Water and ice reflect about 2 percent, so you can hardly see your face in them when you look straight down." : n < 1.75 ? "Glass and most clear things reflect between 3 and 8 percent." : "That's clearly more than the 4 percent of ordinary glass, and it's part of what makes gemstones sparkle.",
          proof: () => S * comesBack(n),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, n] = r.pick(clear.filter((c) => c[1] > 1.4 && c[0] !== "olive oil" && c[0] !== "glycerin" && c[0] !== "the glue in a lens")), faces = n < 1.9 ? r.pick([2, 4, 6]) : 2, T = (1 - R(n)) ** faces;
          return {
            question: `Light falls straight on ${faces === 2 ? `a plate of ${name} with n = ${n}` : `${faces / 2} plates of ${name} with n = ${n}, one behind the other with air between them`}. What percent of it gets through, if every face reflects its part only once and nothing is absorbed?`,
            right: { value: 100 * T, why: `One face reflects ${num(R(n))} and passes ${num(1 - R(n), 4)}. There are ${faces} faces, and ${num(1 - R(n), 4)} to the power ${faces} is ${num(T)}.` },
            wrong: [
              { value: 100 * (1 - R(n)), why: `That's only one face. ${faces === 2 ? "A plate has two, one where the light goes in and one where it comes out." : `Each plate has two, so there are ${faces}.`}`, mistake: "one-part-only", work: [`1 − ${num(R(n))} = ${num(1 - R(n))}`] },
              ...(faces > 2 ? [{ value: 100 * (1 - R(n)) ** (faces / 2), why: "You counted each plate once. But each one has two faces, and both of them reflect light.", mistake: "one-part-only", work: [`${num(1 - R(n), 4)} to the power ${faces / 2} is ${num((1 - R(n)) ** (faces / 2))}`] }] : []),
              { value: 100 * (1 - T), why: "That's what gets lost along the way. The question asks what gets through.", mistake: "next-door", work: [`1 − ${num(T, 4)} = ${num(1 - T)}`] },
              { value: 100 * (1 - (n - 1) / (n + 1)) ** faces, why: "You used the fraction of the field as if it were the light. Square it first.", mistake: "field-for-brightness", work: [`${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1), 4)}`, `(1 − ${num((n - 1) / (n + 1), 4)}) to the power ${faces} is ${num((1 - (n - 1) / (n + 1)) ** faces)}`] },
            ],
            typed: { unit: "%", hint: "What does one face pass? And how many faces does the light meet?" },
            solution: [`One face reflects ((${n} − 1)/(${n} + 1))² = ${num(R(n), 4)} and passes the rest, ${num(1 - R(n), 4)}.`, `On the way out it's the same fraction again, because the indexes only trade places. So there are ${faces} faces.`, `Each one passes the same fraction of what reaches it, and ${num(1 - R(n), 4)} to the power ${faces} is ${num(T)}.`, `So ${num(100 * T)} percent gets through.`],
            sense: "That's why good camera lenses, with their many pieces of glass, have thin coatings on every face that stop the reflections.",
            proof: () => { let left = 100; for (let f = 0; f < faces; f++) left -= left * comesBack(f % 2 ? 1 / n : n); return left; },
          };
        }
        if (kind === 1) {
          const p = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 17, 20, 25, 30, 36]), b = Math.sqrt(p / 100), n = (1 + b) / (1 - b);
          const thing = r.pick(p < 4 ? ["A clear crystal", "A clear drop on a slide", "A piece of clear plastic"] : p < 9 ? ["A clear crystal", "A gemstone", "A plate of glass"] : p < 21 ? ["A clear crystal", "A gemstone", "A clear layer on a chip"] : ["A plate of silicon or a similar material, clear for infrared light,", "A lens for infrared light"]);
          return {
            question: `${thing} reflects ${p} percent of the ${p > 20 ? "infrared " : ""}light that falls straight on its front face. What is its index n?`,
            right: { value: n, why: `The reflected field is √${num(p / 100)} = ${num(b, 4)}. If (n − 1)/(n + 1) = ${num(b, 4)}, then n = (1 + ${num(b, 4)})/(1 − ${num(b, 4)}) = ${num(n)}.` },
            wrong: [
              { value: (1 + p / 100) / (1 - p / 100), why: `You put in ${num(p / 100)}, which is the fraction of the light. But (n − 1)/(n + 1) is for the field, so take the root first.`, mistake: "field-for-brightness", work: [`(1 + ${num(p / 100)})/(1 − ${num(p / 100)}) = ${num((1 + p / 100) / (1 - p / 100))}`] },
              { value: 1 + b, why: "You left out the sum on the bottom, which grows with n too.", mistake: "one-part-only", work: [`n − 1 = ${num(b)}`] },
              { value: 1 / n, why: "This is upside down. An index below 1 would mean that light goes faster in there than in air.", mistake: "upside-down", work: [`(1 − ${num(b, 4)})/(1 + ${num(b, 4)}) = ${num(1 / n)}`] },
            ],
            typed: { unit: "", hint: "First take the root to get the fraction of the field. Then solve (n − 1)/(n + 1) for n." },
            solution: [`The light goes as the square of the field, so the reflected field is √${num(p / 100)} = ${num(b, 4)} of the incoming one.`, `(n − 1)/(n + 1) = ${num(b, 4)}. Multiply out: n − 1 = ${num(b, 4)} n + ${num(b, 4)}.`, `So n (1 − ${num(b, 4)}) = 1 + ${num(b, 4)}, and n = ${num(1 + b, 4)}/${num(1 - b, 4)} = ${num(n)}.`],
            sense: p < 7 ? "That's in the range of water, plastic and glass." : p < 20 ? "That's more than ordinary glass, in the range of gemstones." : "That's a very high index. Silicon has 3.4 and germanium 4, and both are only clear for infrared light.",
            proof: () => solve((x) => comesBack(x) - p / 100, 1.001, 12),
          };
        }
        const i = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75]), [name, n] = r.pick(clear), inside = Math.asin(sin(i) / n) / DEG, level5 = r.chance(0.6), top = level5 ? sin(i - inside) : tan(i - inside), low = level5 ? sin(i + inside) : tan(i + inside), share = (top / low) ** 2, fn = level5 ? "sin" : "tan", other = level5 ? (tan(i - inside) / tan(i + inside)) ** 2 : (sin(i - inside) / sin(i + inside)) ** 2;
        if (share < 0.004 || Math.abs(i + inside - 90) < 5) return null;
        return {
          question: `Light with ${level5 ? "level shaking" : "in-plane shaking (in the plane of the beams)"} meets ${name} at i = ${i}°. Inside, the beam goes at r = ${inDegrees(inside)}°. What percent is reflected?`,
          right: { value: 100 * share, why: `i − r = ${inDegrees(i - inside)}° and i + r = ${inDegrees(i + inside)}°. (${fn} ${inDegrees(i - inside)}°/${fn} ${inDegrees(i + inside)}°)² = ${num(share)}.` },
          wrong: [
            { value: 100 * Math.abs(top / low), why: "That's the fraction of the field. Square it for the light.", mistake: "field-for-brightness", work: [`${num(Math.abs(top), 4)}/${num(Math.abs(low), 4)} = ${num(Math.abs(top / low))}`] },
            { value: 100 * other, why: `That's the rule for the other kind of shaking. ${level5 ? "The level kind takes sines" : "The in-plane kind takes tangents"}.`, mistake: "wrong-rule", work: [`(${level5 ? "tan" : "sin"} ${inDegrees(i - inside)}°/${level5 ? "tan" : "sin"} ${inDegrees(i + inside)}°)² = ${num(other)}`] },
            { value: 100 * R(n), why: "That's for light coming straight on. Here it comes in at a slant.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] },
            { value: 100 * (1 - share), why: "That's what goes in. The question asks what comes back.", mistake: "next-door", work: [`1 − ${num(share, 4)} = ${num(1 - share)}`] },
          ],
          typed: { unit: "%", hint: "Which of the two rules is for this kind of shaking? You'll need the difference and the sum of the two angles." },
          solution: [`The difference of the angles is ${i}° − ${inDegrees(inside)}° = ${inDegrees(i - inside)}°, and the sum is ${inDegrees(i + inside)}°.`, level5 ? "For the level kind, the fraction is sin²(i − r)/sin²(i + r)." : "For the in-plane kind, the fraction is tan²(i − r)/tan²(i + r).", `${fn} ${inDegrees(i - inside)}° = ${num(top, 4)} and ${fn} ${inDegrees(i + inside)}° = ${num(low, 4)}.`, `${num(Math.abs(top), 4)}/${num(Math.abs(low), 4)} = ${num(Math.abs(top / low), 4)}, and squared that's ${num(share)}, or ${num(100 * share)} percent.`],
          sense: level5 ? `Straight on it would be ${num(100 * R(n))} percent, and the level kind only grows from there.` : `Straight on it would be ${num(100 * R(n))} percent. Around ${num(Math.atan(n) / DEG, 2)}° this kind vanishes, and beyond that it grows.`,
          proof: () => 100 * comesBack(n, i, level5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // Dyes have a k of about 1 for their color, metals 2 to 6 for all of them.
        const metal = r.chance(0.55), n = r.pick(metal ? [0.2, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3] : [1, 1.2, 1.5, 1.8, 2, 2.5]), k = r.pick(metal ? [2, 2.5, 3, 4, 5, 6] : [0.5, 0.8, 1, 1.2, 1.5, 2]), up = (n - 1) ** 2 + k * k, low = (n + 1) ** 2 + k * k, share = up / low;
        const thing = r.pick(metal ? ["A metal absorbs yellow light very strongly", "A metal absorbs blue light very strongly", "A thick layer of metal on glass absorbs red light very strongly"] : ["A solid dye absorbs red light very strongly", "A dark crystal absorbs green light very strongly", "A thick patch of dried ink absorbs orange light very strongly"]);
        return {
          question: `${thing}. For this color the first part of its index is n = ${n}, and the second part, the one for absorption, is k = ${k}. What percent of this light does its smooth surface reflect, straight on?`,
          right: { value: 100 * share, why: `((n − 1)² + k²)/((n + 1)² + k²) = ${num(up, 4)}/${num(low, 4)} = ${num(share)}.` },
          wrong: [
            ...(n === 1 ? [] : [{ value: 100 * R(n), why: "You left out k. That's what you'd get without any absorption.", mistake: "one-part-only", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] }]),
            { value: 100 * Math.sqrt(share), why: "That's the fraction of the field. The number under the root was already the fraction of the light.", mistake: "field-for-brightness", work: [`√(${num(up, 4)}/${num(low, 4)}) = ${num(Math.sqrt(share))}`] },
            { value: 100 * (1 - share), why: "That's what gets in and is absorbed. The question asks what comes back.", mistake: "next-door", work: [`1 − ${num(share, 4)} = ${num(1 - share)}`] },
            { value: 100 * (((n - 1) + k) / (n + 1 + k)) ** 2, why: "You added k like an ordinary number. The two parts are at a right angle, so their squares add.", mistake: "wrong-rule", work: [`((${n} − 1 + ${k})/(${n} + 1 + ${k}))² = ${num((((n - 1) + k) / (n + 1 + k)) ** 2)}`] },
          ],
          typed: { unit: "%", hint: "Go n − 1 across, and k at a right angle to that. How long is this arrow, squared? Do the same for n + 1." },
          solution: ["The index is an arrow, n across and k at a right angle to that. Subtracting 1 or adding 1 only changes the part across.", `The square of n − 1 becomes (${n} − 1)² + ${k}² = ${num((n - 1) ** 2, 4)} + ${num(k * k)} = ${num(up, 4)}.`, `The square of n + 1 becomes (${n} + 1)² + ${k}² = ${num((n + 1) ** 2, 4)} + ${num(k * k)} = ${num(low, 4)}.`, `${num(up, 4)}/${num(low, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
          sense: share > 0.7 ? "That's a good mirror for this color." : share > 0.3 ? "That's much more than the 4 percent of clear glass. In this color it shines like metal." : "The absorption isn't strong enough yet to make a mirror.",
          // Another way: look for the arrow b that satisfies b (1 + N) = 1 − N, with N = n + i k. Two plain equations with two unknowns.
          proof: () => { const [p, q, u, v] = [1 + n, k, 1 - n, -k], size = p * p + q * q, across = (u * p + v * q) / size, side = (v * p - u * q) / size; return 100 * (across ** 2 + side ** 2); },
        };
      }
      if (kind === 1) {
        const [a, na, b, nb] = r.pick([["water", 1.33, "glass", 1.52], ["water", 1.33, "a diamond", 2.42], ["water", 1.33, "sapphire", 1.77], ["oil", 1.47, "heavy glass", 1.8], ["water", 1.33, "heavy glass", 1.8], ["glass", 1.52, "a diamond", 2.42], ["water", 1.33, "clear plastic", 1.49], ["glue", 1.56, "a zircon", 1.95], ["oil", 1.47, "a diamond", 2.42], ["glass", 1.52, "sapphire", 1.77], ["water", 1.33, "a zircon", 1.95], ["oil", 1.47, "a zircon", 1.95], ["glass", 1.52, "silicon carbide", 2.65], ["water", 1.33, "silicon carbide", 2.65]] as const);
        const swap = r.chance(0.35), W = r.pick([10, 20, 50, 100, 200, 500, 1000]), share = ((nb - na) / (nb + na)) ** 2, from = swap ? b : a, to = swap ? a : b, nf = swap ? nb : na, nt = swap ? na : nb;
        return {
          question: `A light beam of ${num(W)} mW travels in ${from.replace(/^an? /, "")} (n = ${nf}) and meets ${to} (n = ${nt}) straight on. How many milliwatts come back?`,
          right: { value: W * share, why: `What counts is the ratio of the indexes, and that gives the difference over the sum: ${num(nb - na)}/${num(nb + na)} = ${num((nb - na) / (nb + na), 4)}, squared ${num(share, 4)}. Of ${num(W)} mW that's ${num(W * share)} mW.` },
          wrong: [
            { value: W * R(nb), why: `That's what a surface between ${b.replace(/^an? /, "")} and air reflects. Here ${a.replace(/^an? /, "")} takes the place of the air, and the two are less different.`, mistake: "one-part-only", work: [`((${nb} − 1)/(${nb} + 1))² = ${num(R(nb), 4)}`, `${num(W)} × ${num(R(nb), 4)} = ${num(W * R(nb))} mW`] },
            { value: (W * (nb - na)) / (nb + na), why: "That's the fraction of the field. The power goes as its square.", mistake: "field-for-brightness", work: [`${num(W)} × ${num((nb - na) / (nb + na), 4)} = ${num((W * (nb - na)) / (nb + na))} mW`] },
            { value: W * Math.abs(R(nb) - R(na)), why: "You worked out both surfaces against air and subtracted one from the other. But there's only one surface here, and no air.", mistake: "wrong-rule", work: [`${num(R(nb), 4)} − ${num(R(na), 4)} = ${num(Math.abs(R(nb) - R(na)), 4)}`, `${num(W)} × ${num(Math.abs(R(nb) - R(na)), 4)} = ${num(W * Math.abs(R(nb) - R(na)))} mW`] },
          ],
          typed: { unit: "mW", hint: "The n in the formula tells you how the two sides compare. What takes its place when neither side is air?" },
          solution: [`Everything depends on how the two sides compare. So the ratio ${nt}/${nf} = ${num(nt / nf, 4)} takes the place of n.`, `(${num(nt / nf, 4)} − 1)/(${num(nt / nf, 4)} + 1) is the same as the difference over the sum of the two: ${num(nt - nf)}/${num(nt + nf)} = ${num((nt - nf) / (nt + nf), 4)}.`, `Squared, that's ${num(share, 4)}. Of ${num(W)} mW it's ${num(W * share)} mW.`],
          sense: `Against air, ${b.replace(/^an? /, "")} would reflect ${num(100 * R(nb), 2)} percent. Here it's only ${num(100 * share, 2)}, because the two sides are more alike.`,
          proof: () => W * comesBack(nt / nf),
        };
      }
      const [name, n] = r.pick(clear.filter((c) => c[1] < 2)), i = r.pick([30, 35, 40, 45, 50, 60, 65, 70, 75, 80]), inside = Math.asin(sin(i) / n) / DEG, one = (sin(i - inside) / sin(i + inside)) ** 2, two = (tan(i - inside) / tan(i + inside)) ** 2, all = (one + two) / 2;
      return {
        question: `Unpolarized sunlight falls on ${name} (n = ${n}) at ${i}° from the line straight out of the surface. What percent of it is reflected in all? Work out the two kinds of shaking separately.`,
        right: { value: 100 * all, why: `Inside, the beam goes at r = ${inDegrees(inside)}°. For the level kind ${num(one)} comes back, and for the in-plane kind ${num(two)}. Each is half of the light, so ${num(100 * all)} percent comes back.` },
        wrong: [
          { value: 100 * (one + two), why: "You added the two fractions. But each kind is only half of the light, so take the average.", mistake: "one-part-only", work: [`${num(one, 4)} + ${num(two, 4)} = ${num(one + two)}`] },
          { value: 100 * one, why: "That's the level kind alone. Half of the light is the in-plane kind, and less of that comes back.", mistake: "one-part-only", work: [`sin²(i − r)/sin²(i + r) = ${num(one)}`] },
          { value: 100 * R(n), why: "That's for light coming straight on.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] },
          { value: 50 * (Math.sqrt(one) + Math.sqrt(two)), why: "You used the fractions of the fields. Square each of them first.", mistake: "field-for-brightness", work: [`½ × (${num(Math.sqrt(one), 4)} + ${num(Math.sqrt(two), 4)}) = ${num((Math.sqrt(one) + Math.sqrt(two)) / 2)}`] },
        ],
        typed: { unit: "%", hint: "First find the angle inside, from sin r = sin i/n. Then use sines for the level kind and tangents for the in-plane kind. And how much of each kind is in unpolarized light?" },
        solution: [`Inside, sin r = sin ${i}°/${n} = ${num(sin(i) / n, 4)}, so r = ${inDegrees(inside)}°.`, `i − r = ${inDegrees(i - inside)}° and i + r = ${inDegrees(i + inside)}°.`, `Level kind: (${num(sin(i - inside), 4)}/${num(sin(i + inside), 4)})² = ${num(one, 4)}.`, `In-plane kind: (${num(tan(i - inside), 4)}/${num(Math.abs(tan(i + inside)), 4)})² = ${num(two, 4)}.${i + inside > 90 ? " (The tangent of the sum is negative here, but squaring gets rid of the sign.)" : ""}`, `Unpolarized light is half of each kind: (${num(one, 4)} + ${num(two, 4)})/2 = ${num(all)}, or ${num(100 * all)} percent.`],
        sense: i >= 65 ? "When light just grazes a surface, the surface acts like a mirror. That's why the low Sun glitters on a lake." : i <= 45 ? `Straight on it would be ${num(100 * R(n))} percent. Up to about 45° the total hardly changes, and only the mix of the two kinds does.` : `Straight on it would be ${num(100 * R(n))} percent. From about 50° on, the total starts to climb.`,
        proof: () => 50 * (comesBack(n, i, true) + comesBack(n, i, false)),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "polarization", mistakes, ideas,
  questions: {
    // Microwaves that shake straight up and down meet a grid of thin parallel metal wires
    "1gh2ed4": {
      idea: "stop-or-pass", level: 1, options: [{ mistake: "light-as-rope", work: ["The wave shakes up and down, and upright gaps leave room for that."] }, null, { mistake: "all-light-alike", work: ["A gap is a gap, whichever way it runs."] }],
      solution: ["What stops a wave is electrons that can run with its field.", "In a thin wire they can run along it, but hardly across it.", "These waves shake up and down. In upright wires the electrons would run, and the waves they send out would cancel the beam.", "So the wires have to be level, across the shaking. Then the electrons can't respond, and the wave goes on."],
      sense: "In a polarizing filter, the long molecules do the job of the wires, so the passing direction is at right angles to them.",
    },
    // Polarized light meets a filter at 60 degrees. cos 60° = 0.5.
    "17ubf84": {
      idea: "filter-share", level: 1,
      typed: [
        { value: 50, why: "Half is what's left of the field. The brightness goes as its square.", mistake: "field-for-brightness", work: ["cos 60° = 0.5"] },
        { value: 75, why: "That's the part the filter takes away, sin² 60°. The angle is measured from the passing direction.", mistake: "other-line", work: ["sin² 60° = 0.75"] },
        { value: 33.3, why: "60° is two thirds of the way to crossed, but the light doesn't drop evenly.", mistake: "grows-evenly", work: ["1 − 60/90 = 0.333"] },
      ],
      solution: ["Split the field into a part along the passing direction and a part across it. The part along it is cos 60° = 0.5 of the whole.", "Only this part gets through, so the field behind the filter is half as large.", "The brightness goes as the field squared: 0.5 × 0.5 = 0.25, or 25 percent."],
      sense: "The filter is closer to crossed than to lined up, so less than half has to get through.",
    },
    // Two crossed filters block all light. You slip a third between them, at 45 degrees.
    ezlx2v: {
      idea: "filter-share", level: 2, options: [{ mistake: "dark-glass", work: ["It's dark, and one more filter in the way keeps it dark."] }, null, { mistake: "next-door", work: ["The middle filter does make it brighter here, but only compared with the dark."] }],
      solution: ["Behind the first filter, the light shakes along that filter's line.", "The middle filter is turned by 45°, so it passes cos² 45° = 0.5, and behind it the light shakes along the slant.", "From the slant to the last filter it's 45° again, so that one passes half of what reaches it.", "0.5 × 0.5 = 0.25, so a quarter of the light behind the first filter comes out."],
      sense: "Each filter takes light away, and still it gets brighter here, because the middle one turns the light it passes.",
    },
    // The Sun is setting in the west. Where in the sky is the light most strongly polarized?
    d5549i: {
      idea: "sky-polarized", level: 2, options: [null, { mistake: "near-the-sun", work: ["The effect comes from the Sun, so it's strongest close to it."] }, { mistake: "near-the-sun", work: ["Directly opposite must be the other special place."] }],
      solution: ["The light of the sky is most polarized where you look at the sunbeam from the side, 90° from the Sun.", "The Sun is on the western horizon, so go 90° away from there, in any direction.", "That takes you straight up, and to the whole band from north through the top of the sky to south.", "Near the Sun and directly opposite it, you're looking along the beam, and both kinds of shaking reach you."],
      sense: "Try it at sunset. Look straight up through polarizing sunglasses and slowly turn around, and the sky gets darker and brighter.",
    },
    // A plastic film has n₁ − n₂ = 0.01. How thick must it be
    "1xdp4vd": {
      idea: "falling-behind", level: 2,
      typed: [
        { value: 0.3, why: "That's the delay you want, 300 nm. The film has to be much thicker, because each nanometer of it gives only 0.01 nm of delay.", mistake: "thickness-for-delay", work: ["600/2 = 300 nm"] },
        { value: 30000, why: "That's right in nanometers. The question asks for thousandths of a millimeter.", mistake: "lost-units", work: ["300/0.01 = 30,000 nm"] },
        { value: 60, why: "That puts one part a whole wave behind, and then the light comes out just as it went in.", mistake: "more-is-more", work: ["600/0.01 = 60,000 nm"] },
        { value: 15, why: "That's for a quarter of a wave. Here it has to be half a wave.", mistake: "next-door", work: ["150/0.01 = 15,000 nm"] },
      ],
      solution: ["Half a wave of 600 nm is 300 nm, so that's how late one part has to be.", "The delay is (n₁ − n₂) d, so each nanometer of the film gives 0.01 nm.", "So it takes 300/0.01 = 30,000 nm.", "1,000 nm is a thousandth of a millimeter, so that's 30 thousandths."],
      sense: "A hair is about 70 thousandths of a millimeter thick, so this is a thin film, about as thick as sticky tape.",
    },
    // Two beams go through a polarizing filter. One is circular, the other unpolarized.
    anoxuy: {
      idea: "two-shakings", level: 2, options: [{ mistake: "all-light-alike", work: ["If they behave alike, they're the same."] }, null, { mistake: "light-as-rope", work: ["A quick turn could catch the field on one side."] }],
      solution: ["A filter alone passes half of the light at every angle, for both beams, so this test can't help.", "The difference is the delay between the two shakings. In circular light it's always a quarter of a cycle, and in the jumble it changes at random.", "A quarter-wave plate adds a quarter or takes one away. Then the circular light has a delay of half a cycle or none, and that's a straight line.", "A filter can block a line. But the jumble stays a jumble, whatever you add to it."],
      sense: "If one test shows no difference, look for a test that changes the thing that's different.",
    },
    // You put layers of clear sticky tape on a slant between two crossed filters and see bright colors.
    "140pf4b": {
      idea: "falling-behind", level: 2, options: [{ mistake: "dye-or-prism", work: ["Where there are colors, there's a dye."] }, { mistake: "dye-or-prism", work: ["Whatever makes colors out of white light spreads them, like a prism."] }, null],
      solution: ["The tape has two speeds, so one part of the light comes out late, by the same distance for every color.", "But the waves have different lengths. 1,000 nm is two and a half waves of 400 nm, and exactly two waves of 500 nm.", "Half a wave left over turns the shaking by 90°, so it gets through the crossed filter. Whole waves change nothing, so that light is stopped.", "So some colors come through and others are missing, and what's left isn't white anymore."],
      sense: "Take one of the two filters away, and all the colors are gone, though the tape hasn't changed.",
    },
    // The tape looks purple between crossed filters
    "1r9eu0n": {
      idea: "falling-behind", level: 2, options: [{ mistake: "dark-glass", work: ["A filter dims all colors alike."] }, null, { mistake: "one-part-only", work: ["Lined-up filters pass everything."] }],
      solution: ["Behind the tape, the colors shake along two different lines. Blue and red have been turned by 90°, and green is as it was.", "The crossed filter passes what has been turned. That's blue and red, and together they look purple.", "After a quarter turn, the filter passes the other line. Now green gets through, and blue and red are stopped."],
      sense: "Purple and green together make white again, because the two settings show you the two halves of the same light.",
    },
    // Sugar water turns the polarization clockwise, as seen by someone looking toward the lamp.
    o29u6i: {
      idea: "handed-turn", level: 2, options: [{ mistake: "arrow-not-screw", work: ["If you turn it around, everything goes the other way."] }, null, { mistake: "arrow-not-screw", work: ["One way and the other way cancel each other."] }],
      solution: ["The molecules in the liquid point in all directions, before and after you flip the tube.", "Each of them is handed, like a screw, and a right-handed screw is right-handed from either end.", "So on average they still tilt the light to the same side, and the whole tube turns it clockwise by the same angle."],
      sense: "Only the mirror-image molecule would turn it the other way.",
    },
    // What is Brewster's angle for water, n = 1.33?
    "17m5b5k": {
      idea: "brewster", level: 1,
      typed: [
        { value: 48.8, why: "That comes from sin = 1/n, which gives the angle inside the water where light can't get out anymore. That's a different question.", mistake: "wrong-rule", work: ["sin⁻¹(1/1.33) = 48.8°"] },
        { value: 36.9, why: "That's the angle of the beam inside the water, or the angle measured from the surface.", mistake: "other-line", work: ["tan⁻¹(1/1.33) = 36.9°"] },
        { value: 0.926, why: "Your calculator is working in radians. Set it to degrees, and test it with tan 45° = 1.", mistake: "lost-units", work: ["tan⁻¹(1.33) = 0.926"] },
      ],
      solution: ["The in-plane shaking vanishes from the reflection when the reflected beam would be at right angles to the beam inside, so i + r = 90°.", "With the law of refraction, that gives tan i = n.", "The angle whose tangent is 1.33 is 53.1°, measured from the line straight out of the water."],
      sense: "The beam in the water then goes at 36.9°, and 53.1° + 36.9° = 90°.",
    },
    // How can you tell whether your sunglasses are polarizing?
    ns47al: {
      idea: "stop-or-pass", level: 1, options: [null, { mistake: "dark-glass", work: ["They take light away, so they must be polarizing."] }, { mistake: "all-light-alike", work: ["Light is light, so any lamp will do for the test."] }],
      solution: ["Polarizing glasses differ from tinted ones in one way: they go by the direction of the shaking.", "To see that, you need light that has a direction, and glare from a smooth surface shakes mostly level.", "Look at the glare through the glasses and turn them. If it fades and comes back, they're polarizing.", "The light of a lamp is a jumble, so nothing changes there with either kind of glasses."],
      sense: "A laptop screen makes an even better test, because at one angle it goes nearly black.",
    },
    // Light with level shaking meets clear plastic at i = 60°. Inside, the beam goes at r = 30°.
    "1f2k4wh": {
      idea: "comes-back", level: 2,
      typed: [
        { value: 50, why: "That's the fraction of the field. The light goes as its square.", mistake: "field-for-brightness", work: ["sin 30°/sin 90° = 0.5"] },
        { value: 7.18, why: "That's the rule for light coming straight on. Here it comes in at a slant.", mistake: "wrong-rule", work: ["n = sin 60°/sin 30° = 1.732", "((1.732 − 1)/(1.732 + 1))² = 0.0718"] },
        { value: 75, why: "That's the part that goes into the plastic. The question asks what comes back.", mistake: "next-door", work: ["1 − 0.25 = 0.75"] },
        { value: 0.25, why: "That's the fraction as a plain number. In percent it's 100 times as much.", mistake: "lost-units", work: ["0.5² = 0.25"] },
      ],
      solution: ["For the level shaking, the reflected fraction is sin²(i − r)/sin²(i + r).", "i − r = 60° − 30° = 30°, and its sine is 0.5.", "i + r = 60° + 30° = 90°, and its sine is 1.", "(0.5/1)² = 0.25, or 25 percent."],
      sense: "i + r is exactly 90° here. So none of the in-plane kind comes back, and the reflected light is all level.",
    },
    // Diamond has n = 2.42. What percent of the light falling straight on it is reflected by its surface?
    "147exh2": {
      idea: "comes-back", level: 1,
      typed: [
        { value: 41.5, why: "That's the fraction of the field. The light goes as its square.", mistake: "field-for-brightness", work: ["1.42/3.42 = 0.415"] },
        { value: 82.8, why: "That's what goes into the diamond. The question asks what comes back.", mistake: "next-door", work: ["1 − 0.172 = 0.828"] },
        { value: 202, why: "More light can't come back than went in. You left out the sum n + 1 on the bottom.", mistake: "one-part-only", work: ["(2.42 − 1)² = 2.02"] },
      ],
      solution: ["The reflected field is (n − 1)/(n + 1) = 1.42/3.42 = 0.415 of the incoming one.", "The light goes as the square of the field: 0.415 × 0.415 = 0.172.", "That's about 17 percent."],
      sense: "That's more than four times as much as glass, which reflects 4 percent, and it's part of the sparkle.",
    },
    // You look at the two dots under the calcite through a polarizing filter and slowly turn the filter.
    "15dsxuf": {
      idea: "two-shakings", level: 2, options: [{ mistake: "all-light-alike", work: ["It's the same light twice, so both change alike."] }, { mistake: "all-light-alike", work: ["The light from ink is a jumble, and a jumble doesn't care about the filter."] }, null],
      solution: ["The light from the paper is a jumble, with equal amounts of both kinds of shaking.", "The crystal sends the two kinds along two different paths, so each dot has only one kind.", "The two kinds shake at right angles to each other. When the filter is across one, it's lined up with the other.", "So first one dot goes out, and a quarter turn later the other one does."],
      sense: "Halfway between, at 45°, both dots are equally bright.",
    },
  },
};
