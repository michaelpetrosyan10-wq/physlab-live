/** What stands behind the lesson "Polarization". See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "light-as-rope", habit: "picture", name: "Pictured a rope, large and slow",
    thinking: "A shaking rope is the usual picture of light, and it is a good one for \"sideways\". So it seemed that light, too, would slip through a gap that runs its way, or that a quick hand could follow its motion.",
    why: [
      "A grid of upright wires puts it to the test. A rope that shakes up and down would slip through it. Microwaves that shake up and down are stopped, and those that shake level go through. The gaps are not what counts. In a wire electrons can run along, and running electrons do away with the wave.",
      "And light is quicker than anything you can do by hand. The field of green light goes to and fro about 600 million million times a second. No spinning filter can catch it on one side.",
    ],
    fix: "Ask what the electrons in the material can do. Can they run along the line on which the light shakes?",
    always: "Light is stopped where electrons can run along its shaking.",
  },
  {
    id: "field-for-brightness", habit: "names", name: "Took the field for the brightness",
    thinking: "You worked out what happens to the field and gave that as the light. The field is the arrow that we draw and split, so it feels like the thing that we see.",
    why: [
      "Split a field at 45°. Each of the two parts is 0.71 of the whole. If brightness went with the field, both parts together would make 1.42 times the light that came in. That would be light from nothing. With squares it comes out right: 0.5 and 0.5 make 1.",
      "A playground swing tells the same. Pull it back half as far, and it holds a quarter of the energy. Your eye, a camera and a solar panel all go by the energy.",
    ],
    fix: "Do all the splitting with the field. At the very end, square.",
    always: "Split the field first, then square for the brightness.",
  },
  {
    id: "dark-glass", habit: "names", name: "Took a filter for dark glass",
    thinking: "Sunglasses are there to make things darker, and every filter takes light away. So it seems that a filter can only dim what is there, all of it alike, and that it changes nothing else.",
    why: [
      "Dark glass stays just as dark when you turn it. Hold a polarizing filter before a laptop screen and turn it: it goes from clear to black. So it does not only take away. It sorts the light by direction.",
      "And it changes what it passes. Behind it the light shakes along the filter's own line, whatever it did before. That is why a third filter on a slant between two crossed ones makes a dark place brighter.",
    ],
    fix: "For every filter say two things: how much gets through, and along which line the light shakes behind it.",
    always: "Behind a filter the light shakes along that filter's line.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it change evenly",
    thinking: "Half the way, half the effect. For an angle that runs from 0° to 90°, or for a delay that grows from nothing to half a wave, this is the natural first guess.",
    why: [
      "Turn a filter in front of a laptop screen. For the first 20° you hardly see a change. Around 45° it gets dark quickly, and near the end it is slow again. An even fall would look alike all the way.",
      "Check it with a number. At 30°, a third of the way, three quarters of the light still get through, and not two thirds. At 60° it is one quarter, and not one third.",
    ],
    fix: "Go by the sine or the cosine of the angle, and then the square. Never by the share of the way.",
    always: "Angles act through sine and cosine, not evenly.",
  },
  {
    id: "other-line", habit: "viewpoint", name: "Counted the angle from another line",
    thinking: "An angle needs a line from which it is counted, and here there are always two at hand: the passing direction or the one across it, the line straight out of a surface or the surface itself. So sine and cosine, or 30° and 60°, change places.",
    why: [
      "Try the two ends. A filter that is lined up with the light must pass all of it. cos 0° is 1, so the cosine is counted from the passing direction. With the sine you would get darkness just where it is brightest.",
      "At a surface, light that comes straight down has the angle 0°. Whoever counts from the water calls it 90°. Both are honest angles, but the laws of bending and reflecting are written for the first one.",
    ],
    fix: "Sketch both lines and mark the angle that is meant. Then test your formula at 0° and at 90°.",
    always: "Say from which line you count, and test it at 0°.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one part out",
    thinking: "Several things happen to the light one after the other, and you followed the one that stands out. The other is easy to lose, because it comes before or after, or hides in a small factor.",
    why: [
      "Hold a candle before a dark window and look closely at its mirror image. There are two flames, one just behind the other. A window has two faces, and each gives back about 4 percent. One face is only half the story.",
      "Or take a lamp and two filters that are lined up. The second one passes everything, and still only half of the light comes out, because the first one has taken the other half already.",
    ],
    fix: "Walk along with the light and write down everything it meets, each with its own factor. Then multiply.",
    always: "Follow the light from the lamp to the eye, and skip no station.",
  },
  {
    id: "near-the-sun", habit: "everyday", name: "Looked where the light comes from",
    thinking: "The light comes from the Sun, and the place straight opposite to it is the other special one. So the effect seems to belong to one of these two.",
    why: [
      "Look along a sunbeam, with it or against it. Around that line everything is alike: up, down, left and right. So the light that comes to you there has no reason to prefer one direction of shaking.",
      "Now look at the beam from the side. At once there is a difference. The beam runs one way, your line of sight another, and one of the two shakings points straight at your eye. That one sends you nothing, and the other is left alone.",
    ],
    fix: "Find the angle between the sunbeam and your line of sight. At 90° the light is all of one kind, at 0° and 180° it is a jumble.",
    always: "Most polarized where you look across the sunbeam, not along it.",
  },
  {
    id: "all-light-alike", habit: "names", name: "Took all light for the same",
    thinking: "To the eye it makes no difference whether light is polarized, or in which way. A lamp, the glare of a lake and a screen all look like light. So it is natural to treat them as one and the same.",
    why: [
      "Look at a lamp and at a laptop screen through polarizing sunglasses and tilt your head. The lamp stays as it is, and the screen goes dark. The eye finds no difference between the two lights. The filter does.",
      "And where one test finds nothing, another one may. Circular light and a jumble look the same behind any filter. Put a quarter-wave plate in front, and the one can be blocked while the other cannot.",
    ],
    fix: "Ask for each light: along which line does it shake, or in which rhythm, or is it a jumble? Then ask what your test does with it.",
    always: "Ask how the light shakes before you ask what the filter does.",
  },
  {
    id: "dye-or-prism", habit: "cause", name: "Looked for a dye or a prism",
    thinking: "When something shows colors, there is mostly a dye in it, or it spreads the light like a prism or a raindrop. So you looked for one of these two here as well.",
    why: [
      "Take the two filters away, and the tape is as clear as water. A dye would stay colored, whatever stands before or behind it. And what you see through flat tape is neither shifted nor spread out.",
      "A soap film has no dye and is no prism, and it shines in all colors. There, as here, two parts of the light have come by different ways. One is a little late, and the same delay is a different share of a wave for each color.",
    ],
    fix: "Look for two parts of the light with a delay between them. Then ask how many waves that is for blue, for green and for red.",
    always: "Colors without a dye: look for a delay.",
  },
  {
    id: "more-is-more", habit: "limits", name: "More delay, more effect",
    thinking: "More of the cause brings more of the effect. So a thicker sheet should do more, and a longer delay should turn the light farther and farther.",
    why: [
      "Take the big hand of a clock. Move it half a turn, and it points the other way. Move it on just as far, and it is back where it was. A whole turn looks like no turn at all.",
      "Waves are like that. Half a wave of delay brings the light to the other slant. A whole wave brings it back, as if there were no sheet. One and a half waves do just what half a wave does.",
    ],
    fix: "Count the delay in waves and throw away all the whole ones. Only what is left over counts.",
    always: "Whole waves do nothing. Look at what is left over.",
  },
  {
    id: "arrow-not-screw", habit: "viewpoint", name: "Took a screw for an arrow",
    thinking: "Turn an arrow around, and it points the other way. So something that turns light to the right should turn it to the left from its other end, or lose its effect when its parts lie every which way.",
    why: [
      "Take a real screw. Look at its head and turn it clockwise: it goes away from you. Now look at its tip and turn it clockwise, as seen from there. Again it goes away from you. The hand of a screw is the same from both ends.",
      "In sugar water the molecules tumble and point in all directions, half of them this way and half the other. If turning around undid the effect, sugar water would never turn light at all. It does.",
    ],
    fix: "Ask whether the thing is like an arrow or like a screw. For a screw only a mirror changes the hand.",
    always: "Turning a screw around keeps its hand. Only a mirror changes it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers, and then divided the wrong way around, or multiplied where you should divide. With small numbers such as 0.009 that happens easily.",
    why: [
      "Try an extreme. In a crystal whose two indexes differ more, one part falls behind sooner, so the plate can be thinner. If your way makes it thicker, it is turned over.",
      "The same with reflection. A thing with the index of air, n = 1, must reflect nothing. (1 − 1)/(1 + 1) is 0, as it should be. Turned over, it would be endless.",
    ],
    fix: "Before you trust a fraction, say in words: more of this gives more of that, or less?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "next-door", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, and so it feels like the answer. But it answers the question next door: a number from the middle of the way, or the other part of the light.",
    why: [
      "A diamond gives back 17 percent of the light and lets 83 percent in. Both numbers are right, and only one of them answers \"How much is reflected?\"",
      "Or take the step before the last. 150 nm may be the delay that you need. It is not yet the thickness of the plate, which is a hundred times as much.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then compare it with the question.",
  },
  {
    id: "wrong-rule", habit: "limits", name: "A true rule in the wrong place",
    thinking: "The rule you used is true, and you have met it before. But it belongs to another case: to two waves along the same line, to another delay, to light that wants to get out of glass, or to a neighboring angle.",
    why: [
      "Two radio masts can silence each other, because both of their fields lie along the same line. A push to the right can never cancel a push up. So for two shakings at right angles that rule has no power.",
      "Or two special angles at a surface. At the one no light gets out of the glass any more, and its sine is 1/n. At the other one kind of shaking is not reflected, and its tangent is n. Two questions, two rules.",
    ],
    fix: "Say first what the rule is about: which light, along which line, on which side of the surface.",
    always: "Say what a rule is for before you use it.",
  },
  {
    id: "thickness-for-delay", habit: "names", name: "Took the thickness for the delay",
    thinking: "One part must come out half a wave late, so half a wave looked like the thickness you need. Both are lengths, and a thicker sheet does give a longer delay.",
    why: [
      "Both parts go through the whole sheet. One does not fall behind by the thickness. It falls behind only by the small difference between the two ways of going through. If the indexes differ by 0.01, that is a hundredth of the thickness.",
      "Two runners go 1,000 m, and one is 1 percent slower. At the end that runner is 10 m behind, not 1,000 m. To fall 300 m behind, the race would have to be 30 km long.",
    ],
    fix: "Ask how much delay each nanometer of the sheet gives. That is the difference of the two indexes. Then see how many nanometers you need.",
    always: "Delay = thickness × difference of the indexes.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit on the way",
    thinking: "Your way was right. But nanometers, thousandths of a millimeter and millimeters lie factors of 1,000 apart, and degrees and radians a factor of 57. One of these steps got lost.",
    why: [
      "Hold the result against something you know. A human hair is about 0.07 mm thick, and that is 70,000 nm. A plastic film is of about this size too. If yours comes out as thick as a book, a step is missing.",
      "Calculators have a trap of their own. They may count angles in radians. Test yours with tan 45°. If it does not say 1, change the setting.",
    ],
    fix: "Write the unit behind every number, and change to the unit that is asked only at the end.",
    always: "Carry the unit along, and test your calculator with tan 45° = 1.",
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
  const who = r.pick([["Two radio aerials send you two fields of the same strength", "of the second"], ["A beam of light holds two equal shakings", "of the up and down one"], ["A sheet has split a beam into two equal shakings", "of the up and down one"], ["Two equal shakings travel in one laser beam", "of the up and down one"]] as const);
  const cancel = { text: "Nothing. The two cancel", value: "Nothing. The two cancel", why: "That happens only to waves along the same line. A push to the right can never undo a push up.", mistake: "wrong-rule" };
  const pick = (k: keyof typeof NAMES, why: string, mistake: string) => ({ text: NAMES[k], value: NAMES[k], why, mistake });
  const cyc = late === 360 ? "a whole cycle" : late === 180 ? "half a cycle" : late === 90 ? "a quarter of a cycle" : late === 270 ? "three quarters of a cycle" : `${late}° of the cycle`;
  return {
    question: `${who[0]}, one left and right and the other up and down. ${late === 0 ? "Both reach their peaks at the same moment." : `The peaks ${who[1]} come ${cyc} later${late === 360 || late === 180 ? "" : ` than those of the other`}.`} Which path does the tip of the total field draw?`,
    right: { text: NAMES[kind], value: NAMES[kind], why: { line: "Both peaks come together, right with up. A delay of a whole cycle looks like none at all.", "other line": "When one is at its peak to the right, the other is at its lowest. So the tip moves between right-down and left-up.", circle: "When one part is at its peak, the other is passing zero. The tip stays equally far from the middle all the time.", ellipse: "The peaks come neither together nor a quarter apart. The path is open, but it reaches farther along one slant than along the other." }[kind] },
    wrong: {
      line: [pick("circle", late === 360 ? "A whole cycle late is as good as on time. For a circle the delay must be a quarter." : "For a circle one part must be at its peak while the other passes zero. Here both peak together.", late === 360 ? "more-is-more" : "wrong-rule"), pick("other line", "On that slant the up part would have to be at its lowest when the other is at its greatest to the right.", "wrong-rule"), cancel],
      "other line": [cancel, pick("circle", "That takes a quarter of a cycle. Half a cycle brings the two back into one line, on the other slant.", "more-is-more"), pick("line", "On that slant both peaks come together. Here the one is up when the other is to the left.", "wrong-rule")],
      circle: [pick("line", "For a line both must pass zero together. Here one is at its peak when the other passes zero.", "wrong-rule"), pick("ellipse", "For equal sizes the distance from the middle stays the same all the time: cos² + sin² is 1.", "grows-evenly"), cancel],
      ellipse: [pick("circle", "Only a quarter of a cycle gives a circle. With this delay the tip gets farther out along one slant than along the other.", "grows-evenly"), pick(late > 90 ? "other line" : "line", "For a line both must pass zero together. With this delay the tip never comes back through the middle.", "wrong-rule"), cancel],
    }[kind],
    solution: ["Follow the tip. It is as far to the right as the one part says, and as far up as the other.", { line: "Both parts are at 1 together, at 0 together and at −1 together.", "other line": "When the one is at 1, the other is at −1. Both pass 0 together.", circle: "When the one is at 1, the other is at 0. A quarter of a cycle later it is the other way around.", ellipse: `When the one is at 1, the other is at cos ${late}° = ${num(cos(late), 2)}. They never pass 0 together.` }[kind], { line: "So the tip runs along one line, up to the right and down to the left.", "other line": "So the tip runs along one line again, on the other slant.", circle: "The distance from the middle is √(cos² + sin²) = 1 all the time, so it is a circle.", ellipse: "So the tip goes around the middle, but farther out along one slant than along the other." }[kind]],
    sense: "Try it with a pencil in your mind: one hand moves it sideways, the other up and down, each in its own time.",
    proof: () => NAMES[tipDraws(late)],
  };
}

const kindsOfShaking = fromCases({
  1: [
    (r) => {
      const lamp = r.pick(["a light bulb", "the Sun", "a candle", "a street lamp"]);
      return {
        question: `At any one moment the light of ${lamp} has a field that points somewhere. Why do we call this light unpolarized?`,
        right: ["The direction jumps by chance, far faster than anyone can follow", "On average no direction is preferred. Each atom sends a short wave train with a direction of its own, and the next one has another."],
        wrong: [["The field goes to and fro so fast that no direction can be found", "In the light of a laptop screen it goes to and fro just as fast, and a filter finds its line at once. Here it is the line itself that keeps jumping.", "all-light-alike"], ["Its field goes around in a circle, so it points everywhere", "That would be circular light, which is well ordered. Here there is no order for longer than a moment.", "all-light-alike"]],
        solution: ["Such a source has a vast number of atoms, and each one sends out short wave trains.", "Every train has its own direction and its own timing.", "So the total field changes its line by chance, many millions of times a second or even far more often. No instrument that is slower than that finds a direction."],
        sense: "If you could watch for a short enough moment, you would catch a line. A moment later there would be another one.",
        because: "Put a filter in front and turn it: the same half gets through at every angle. If one direction were preferred, it would show.",
      };
    },
    (r) => {
      const what = r.pick(["a dot of ink", "a pencil line", "a printed letter"]), who = r.pick(PEOPLE);
      return {
        question: `${who} lays a clear crystal of calcite on ${what} and sees it double. What is the difference between the light of the two images?`,
        right: ["The one shakes at right angles to the other", "The crystal has split the light into its two shakings and sent them along two ways."],
        wrong: [["One is bright and the other is only a faint mirror image of it", "A window pane does that, with its two faces. Here both are equally bright. The light has been shared out between two ways.", "wrong-rule"], ["There is none. It is the same light, twice", "It looks the same to the eye. A filter shows that each image is made of one kind of shaking only.", "all-light-alike"]],
        solution: ["Light from paper is a jumble. It holds both shakings in equal shares.", "In calcite the two have different speeds, and one of them is led off to the side.", "So they come out at two places, and each image is made of one kind of shaking."],
        sense: "This is how one of the first good polarizers was made: by getting rid of one of the two rays.",
        because: "Hold a filter over the crystal and turn it. First one image goes out, and a quarter turn later the other one.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), test = r.pick(["turns a polarizing filter in front of them, and both stay equally bright", "looks at both through polarizing sunglasses and tilts the head, and neither changes"]);
      return {
        question: `Two beams are equally bright. One is circular light, the other comes from a lamp. ${who} ${test}. How can ${who} find out which is which?`,
        right: ["Put a quarter-wave plate in front of the filter and turn the filter again", "The plate adds a quarter wave of delay or takes one away. The circle becomes a line, and a filter can block a line."],
        wrong: [["It cannot be done. What looks the same behind every filter is the same", "One test finds no difference, and another one does. In circular light the delay is fixed, in the lamp's light it jumps.", "all-light-alike"], ["Turn the filter so fast that it catches the circle on one side", "The field goes around about 600 million million times a second. No filter can be turned like that.", "light-as-rope"], ["Use two filters, one behind the other, and turn both", "Behind the first filter both beams are the same, a line along the filter. The second one cannot find out any more what they were.", "dark-glass"]],
        solution: ["A filter alone finds half of the light at every angle, for both.", "Behind a quarter-wave plate the circular light has a delay of half a wave or none, and both make a line.", "The lamp's light stays a jumble, because a fixed delay added to a chance delay is still a chance delay.", "So behind the plate one beam can be blocked by turning the filter, and the other cannot."],
        sense: "The glasses in many 3D cinemas have just this inside: a quarter-wave sheet with a filter behind it.",
        because: "The difference between the two beams lies in the delay. So only something that changes the delay can bring it to light, and a filter alone does not.",
      };
    },
    (r) => {
      const what = r.pick(["a dot of ink", "a star on a map", "a single word"]), order = r.pick(["the left one", "the upper one"]);
      return {
        question: `Under a piece of calcite you see two images of ${what}. You hold a polarizing filter over it and turn it until ${order} is gone. What do you see when you turn the filter on by 45°?`,
        right: ["Both images, equally bright", "Now the filter stands halfway between the two shakings. Of each it passes cos² 45°, a half."],
        wrong: [["Only the other image, as before", "The one that was gone comes back as soon as the filter leaves that place. Only at a right angle to its shaking is it blocked.", "dark-glass"], ["Neither of them", "No filter can block both. They shake at right angles to each other, so what blocks the one passes the other.", "all-light-alike"]],
        solution: ["The two images shake at right angles to each other.", "When the filter blocks the one, it stands along the shaking of the other.", "Turned by 45° it makes the same angle with both. Of each it passes cos² 45° = 0.5."],
        sense: "Turn it on by another 45°, and the other image is gone.",
        because: "The filter cannot know left from right. When it stands at the same angle to both shakings, it has to treat both alike.",
      };
    },
    (r) => {
      const [late, shape] = r.pick([[90, "a circle"], [45, "an ellipse"], [180, "a line on the other slant"], [120, "an ellipse"]] as const);
      return {
        question: `Two equal shakings at right angles arrive in step, and the light has a certain brightness. Now one of them is delayed by ${late}°, so that the tip draws ${shape}. What happens to the brightness?`,
        right: ["It stays the same", "At right angles the two cannot help or hinder each other. By Pythagoras the squares add, whatever the delay is."],
        wrong: [[late === 180 ? "It falls to zero, because they are half a cycle apart" : "It gets less, because they are out of step", "That is so for two waves along the same line. A push to the right cannot undo a push up.", "wrong-rule"], ["It grows, because the tip now covers more ground", "The size of the picture is not the energy. What counts is the average of the field squared, and it has not changed.", "more-is-more"]],
        solution: ["Brightness goes as the field squared, averaged over a cycle.", "The two parts are at right angles, so the square of the whole field is the sum of their squares, at every moment.", "The average of each square does not care about the timing. So the brightness stays the same."],
        sense: "On the circle the square is always 1. On the line it swings between 2 and 0, and its average is 1.",
        because: "Let each shaking warm its own thermometer behind its own filter. A delay changes neither of the two readings, and the energy is their sum.",
      };
    },
  ],
  3: [
    (r) => {
      const hand = r.pick(["clockwise", "anticlockwise"]), other = hand === "clockwise" ? "anticlockwise" : "clockwise", who = r.pick(["A laser beam", "A radio wave", "The light of one eye in a 3D cinema"]);
      return {
        question: `${who} is circular, and the tip of its field goes around ${hand}, as you see it. It passes through a half-wave plate. How does it come out?`,
        right: [`Circular, with the tip going ${other}`, "Half a cycle more makes a quarter into three quarters. The part that came late is now the one that comes early."],
        wrong: [["Linear, turned by 90°", "That is what the plate does with a line. A circle has a quarter wave of delay already, and half a wave more does not make zero or a half.", "wrong-rule"], ["Not at all, because the two parts cancel", "They lie at right angles, so they never cancel, whatever the delay.", "wrong-rule"], [`Circular, still ${hand}, because a circle looks the same from every side`, "Its shape does look the same. But the way around depends on which part runs behind, and the plate has changed that.", "all-light-alike"]],
        solution: ["Circular light is two equal shakings with a quarter of a cycle between them.", "The plate puts one part half a cycle farther behind. A quarter and a half make three quarters.", "Three quarters behind is the same as a quarter ahead. So it is a circle again, and the other part now leads.", `The tip goes ${other}.`],
        sense: "Two half-wave plates one after the other bring back the old way around.",
        because: "At one moment the tip is at the right, a quarter of a cycle later at the top. Turn only the up and down part over, as half a cycle does, and it goes to the bottom instead.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), light = r.pick(["Linear light on a slant of 45°", "Light that shakes halfway between the two directions of the plate"]);
      return {
        question: `${light} goes through one quarter-wave plate and comes out circular. ${who} puts a second one of the same kind behind it, lying the same way. How does the light come out now?`,
        right: ["Linear, on the other slant", "The two delays add up to half a wave, and that turns the slant by 90°."],
        wrong: [["Circular again, only stronger", "Two plates do not make a stronger circle. A quarter and a quarter make a half, and half a wave gives a line.", "more-is-more"], ["Linear, on the old slant, because the second plate undoes the first", "It would if it lay the other way, turned by 90°. Lying the same way, it puts the same part behind once more.", "wrong-rule"]],
        solution: ["The first plate puts one part a quarter of a wave behind.", "The second one lies the same way, so it puts the same part behind by another quarter.", "Together that is half a wave: when one part is at its peak, the other is at its lowest. The tip runs along the other slant."],
        sense: "Four such plates make a whole wave, and the light comes out as it went in.",
        because: "Think of one plate, twice as thick. It is the same thing as the two together, and twice the thickness gives twice the delay: half a wave.",
      };
    },
    (r) => {
      const thing = r.pick(["a ruler", "a needle", "a thin wire", "a line of ink"]);
      return {
        question: `Light from ${thing} falls straight onto the flat face of a calcite crystal. Half of it goes straight on, but the other half slants off inside. The law of bending says that light which comes straight in goes straight on. How can that be?`,
        right: ["For one shaking the speed depends on the direction", "So its small waves are squashed balls that lean. The front stays parallel to the face, as the law says. But it touches each ball off to one side, and the light moves there."],
        wrong: [["The crystal has layers of tiny prisms, which bend one half", "Then the colors would be spread as well, and both halves would be bent. The crystal is even all through.", "dye-or-prism"], ["One half has a larger index, so it is bent more", "Straight in, no index bends anything: sin 0° is 0, whatever n is. It takes a speed that changes with the direction.", "wrong-rule"]],
        solution: ["Each point of a wave front sends out a small new wave, and the new front is the sheet that touches all of them.", "For the ordinary shaking they are round balls, and the sheet touches each one straight ahead.", "For the other shaking they are squashed and lean, because light has different speeds in different directions.", "The sheet touches them off to one side. The front stays parallel, but the light walks sideways."],
        sense: "It is like someone who faces straight ahead and walks slantwise.",
        because: "Turn the crystal on the page, and only that one image walks around the other. So the sideways step follows the crystal, and not the angle at which the light comes in.",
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
    question: `You turn a polarizing filter in front of ${source}. At its brightest a meter behind it shows ${num(hi)}, and a quarter turn farther it shows ${num(lo)}. How strongly is this light polarized, in percent?`,
    right: { value: share, why: `One kind is ahead by ${num(hi)} − ${num(lo)} = ${num(hi - lo)} parts out of ${num(hi + lo)}. That is ${num(share)} percent.` },
    wrong: [
      { value: most, why: `That is the share of the stronger kind. In a complete jumble it would already be 50 percent. What counts is how much it is ahead.`, mistake: "next-door", work: [`${num(hi)}/(${num(hi)} + ${num(lo)}) = ${num(most / 100)}`] },
      { value: 100 * (1 - lo / hi), why: "You compared with the stronger kind alone. The comparison is with all of the light, both kinds together.", mistake: "one-part-only", work: [`(${num(hi)} − ${num(lo)})/${num(hi)} = ${num(1 - lo / hi)}`] },
      { value: (100 * lo) / hi, why: "That is how the weaker kind compares with the stronger. The more polarized the light is, the smaller this gets.", mistake: "next-door", work: [`${num(lo)}/${num(hi)} = ${num(lo / hi)}`] },
    ],
    typed: { unit: "%", hint: "How much more is there of the one kind than of the other? Compare that with all of the light." },
    solution: [`At its brightest the filter passes the stronger kind: ${num(hi)}. A quarter turn farther it passes the weaker one: ${num(lo)}.`, `All of the light together is ${num(hi)} + ${num(lo)} = ${num(hi + lo)}.`, `The stronger kind is ahead by ${num(hi - lo)}, and ${num(hi - lo)}/${num(hi + lo)} = ${num(share / 100)}, or ${num(share)} percent.`],
    sense: "A lamp would show the same number at every angle and come out as 0. A laser could come out as 100.",
    // Another way: take out equal parts of both kinds as a jumble. What is left over is all of one kind.
    proof: () => { let a = hi, b = lo, jumble = 0; while (b > 1e-9) { const bit = Math.min(b, scale / 10); a -= bit; b -= bit; jumble += 2 * bit; } return (100 * a) / (a + jumble); },
  }; }
  const p = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), dim = 100 - p, bright = 100 + p, source = sourceOf(r, p);
  return {
    question: `${capital(source)} is ${p} percent polarized. You look at it through a polarizing filter and turn it. How many times as bright is it at the best angle as at the worst?`,
    right: { value: bright / dim, why: `Of 100 parts ${num(50 + p / 2)} shake one way and ${num(50 - p / 2)} the other. The filter passes the one or the other: ${num(50 + p / 2)}/${num(50 - p / 2)} = ${num(bright / dim)}.` },
    wrong: [
      { value: 100 / dim, why: `You let the best angle pass everything. But half of the jumble is always stopped, at the best angle too.`, mistake: "one-part-only", work: [`100/${dim} = ${num(100 / dim)}`] },
      { value: p / dim, why: "You compared the polarized part with the rest. But the filter passes half of the jumble at every angle.", mistake: "one-part-only", work: [`${p}/${dim} = ${num(p / dim)}`] },
      { value: Math.sqrt(bright / dim), why: "That is the factor for the field. A meter and your eye go by its square.", mistake: "field-for-brightness", work: [`√${num(bright / dim)} = ${num(Math.sqrt(bright / dim))}`] },
      { value: dim / bright, why: "Turned over. The best angle must be the brighter one.", mistake: "upside-down", work: [`${num(50 - p / 2)}/${num(50 + p / 2)} = ${num(dim / bright)}`] },
    ],
    typed: { unit: "times", hint: `Take 100 parts of light. Which two numbers make 100, with a difference of ${p}?` },
    solution: [`${p} percent polarized means: of 100 parts, one kind is ahead by ${p}.`, `The two kinds make 100 together. So they are ${num(50 + p / 2)} and ${num(50 - p / 2)}.`, `At the best angle the filter passes the first, at the worst the second: ${num(50 + p / 2)}/${num(50 - p / 2)} = ${num(bright / dim)} times.`],
    sense: "Without any polarization it would be 1 at every angle. If it were complete, the worst angle would be quite dark.",
    // Another way: mix a pure line with a jumble and send both through a filter at two angles.
    proof: () => { const at = (f: number) => (p / 100) * arrowThrough(0, [f]) + (1 - p / 100) * jumbleThrough([f]); return at(0) / at(90); },
  };
}

const handedCases = fromCases({
  1: [
    (r) => {
      const [liquid, way] = r.pick([["sugar water", "clockwise"], ["honey thinned with water", "anticlockwise"], ["corn syrup", "clockwise"], ["a solution of an amino acid", "clockwise"]] as const);
      const what = r.pick(["You turn the tube end for end", "You shake the tube well", "You stir the liquid backward"]);
      return {
        question: `A tube of ${liquid} turns the line of polarized light ${way}, as seen by someone who looks toward the lamp. ${what} and measure again. What do you find?`,
        right: [`Still ${way}, by the same angle`, "The molecules point in all directions anyway. Each one keeps its hand, as a screw does, however it lies."],
        wrong: [[`Now it turns the light ${way === "clockwise" ? "anticlockwise" : "clockwise"}`, "That would be so if the molecules were like arrows. A right-handed screw is right-handed from both ends.", "arrow-not-screw"], ["It turns the light no more, because the molecules are out of order now", "They were never in order. In a liquid they lie every which way from the beginning.", "arrow-not-screw"]],
        solution: ["In a liquid the molecules lie in all directions, before and after.", "What they have in common is their hand, and turning or tumbling does not change it.", `So the light is turned ${way} again, by the same angle.`],
        sense: "Only the mirror-image molecules would turn the light the other way.",
        because: "If the direction of the molecules mattered, the angle would jump about while they tumble, many billion times a second. It stands perfectly still.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["sugar water", "sticky tape"], ["corn syrup", "a sheet of mica"], ["sugar water", "a stretched plastic film"]] as const);
      return {
        question: `Between two filters you put first ${b} and then a glass of ${a}. You turn each of them slowly about the beam, like a steering wheel. For which one does the light behind the second filter change while you turn it?`,
        right: [`Only for the ${b.replace(/^a /, "")}`, "It is built differently along one line than across it, and that line turns with the wheel. The liquid has no such line."],
        wrong: [[`Only for the ${a}, because it is the one that turns the light`, "It turns the light by the same angle in every position. Its molecules lie in all directions, so no position is special.", "arrow-not-screw"], ["For both alike, because both change the shaking", "Both do, but in different ways. The liquid has no direction that could be turned.", "all-light-alike"]],
        solution: [`${capital(b)} is built in order: along one line light has another speed than across it. What it does depends on the angle between that line and the light.`, `In ${a} the molecules lie every which way. It is the same along every line.`, `So turning it like a wheel changes the picture only for the ${b.replace(/^a /, "")}.`],
        sense: "This is a quick test to tell the two effects apart.",
        because: `Ask someone to turn one of them while you look away. With the liquid you could never find out by how much it was turned, for nothing in it points anywhere.`,
      };
    },
  ],
  2: [
    (r) => {
      const maker = r.pick(["A chemist makes an amino acid from simple gases", "A chemist makes a sugar from simple things, with no help from anything living,", "A factory makes a handed substance from oil, with no handed helper,"]);
      return {
        question: `${maker} and dissolves it. The same substance from a plant turns polarized light clearly. What does the artificial one do?`,
        right: ["Nothing, because it holds equally many molecules of both hands", "For every molecule that tilts the line one way there is a mirror image that tilts it back."],
        wrong: [["The same, because it is the same substance", "It has the same atoms, joined in the same order. But half of the molecules are mirror images, and they turn the light the other way.", "all-light-alike"], ["It turns the light the other way, because it is not natural", "For that all of the molecules would have to be mirror images. Chance makes both kinds, equally many.", "arrow-not-screw"]],
        solution: ["Simple starting things have no hand. Nothing in them prefers right to left.", "So the reaction makes both hands, by chance, equally often.", "Half of the molecules turn the line one way and half turn it back. Nothing is left over."],
        sense: "Living things have handed tools, and so they make almost only one kind.",
        because: "Watch the whole making in a mirror. You see the same simple things reacting in the same way, so the outcome must look the same in the mirror as well. Only an equal mixture does.",
      };
    },
    (r) => {
      const [jar, liquid] = r.pick([["a tall glass of corn syrup", "syrup"], ["a long tube of sugar water", "sugar water"], ["a jar of clear honey", "honey"]] as const);
      return {
        question: `White light goes through a filter, then through ${jar}, then through a second filter. You see a color, and it changes as you turn the second filter. Where does the color come from?`,
        right: ["Each color is turned by its own angle on the way", "So the filter treats each one differently. Blue is turned more than twice as far as red. The colors whose line stands nearly across the filter are weakened most, and what is left is colored."],
        wrong: [[`The ${liquid} has a color of its own`, "Without the filters it looks clear or just a bit yellow, and turning a filter would not change a dye.", "dye-or-prism"], [`The ${liquid} spreads the colors to different places, like a prism`, "All colors leave at the same place. They differ in the line along which they shake.", "dye-or-prism"]],
        solution: ["The first filter makes all colors shake along one line.", `In the ${liquid} blue is turned farthest and red least. So behind it each color shakes along a line of its own.`, "The second filter passes cos² of the angle to each line. Some colors come through well, others badly. The sum is colored."],
        sense: "With yellow light alone you would see no colors, only brighter and darker.",
        because: `Make the way through the ${liquid} twice as long, and the colors change, though nothing else is new. A dye would only get deeper.`,
      };
    },
    (r) => {
      const turned = r.pick([20, 25, 30, 33, 40]);
      return {
        question: `Two filters are crossed, and it is dark. A short tube of sugar water comes between them, and it gets a bit bright. You turn the second filter by ${turned}° clockwise, and it is dark again. What does that tell you?`,
        right: [`The sugar has turned the line of the light by ${turned}° clockwise`, "It is dark only when the filter stands square to the line. So the line has moved just as far as the filter."],
        wrong: [[`The sugar has turned the line of the light by ${90 - turned}° clockwise`, `${90 - turned}° is how far the filter would have to go the other way until it is lined up with the light. For the dark you followed the line itself.`, "other-line"], [`The sugar has swallowed all light that shakes at ${turned}°`, "Sugar water is clear and swallows nothing. The filter stops the light, because it stands across the line.", "dark-glass"]],
        solution: ["Without sugar it is dark when the filter stands square to the line of the light.", "With sugar the line has a new direction, and the old position is not square to it any more.", `Turned by ${turned}°, the filter is square again. So the line has turned by just ${turned}°.`],
        sense: "Looking for the darkest place is much more exact than looking for the brightest, because there a small turn makes a large difference.",
        because: `Bring the filter back to where it was and use a tube half as long. Now it gets dark after half the turn. So the turn of the filter follows what the sugar does.`,
      };
    },
  ],
  3: [
    (r) => {
      const [thing, twist] = r.pick([["A box is filled with a thousand small wire coils, all wound to the right, thrown in every which way", "to the right"], ["A foam holds a thousand small wire coils, all wound to the left, lying every which way", "to the left"]] as const), other = twist === "to the right" ? "to the left" : "to the right";
      return {
        question: `${thing}. It turns the line of microwaves that pass through. What must you do to make it turn them the other way?`,
        right: [`Take coils that are wound ${other}`, "Only the mirror image of a coil has the other hand. Then every tilt goes to the other side."],
        wrong: [["Turn the whole thing around and send the waves in from the other side", "Seen from the other end, each coil still winds the same way. Nothing changes.", "arrow-not-screw"], ["Turn every single coil around", "A coil turned around is the same coil. They lay every which way before, so half of them were turned around already.", "arrow-not-screw"], ["Take twice as many coils", "That turns the line twice as far, to the same side.", "more-is-more"]],
        solution: ["Each coil makes the electrons run around while they run along. That adds a little sideways wave to one side.", "Which side it is depends only on how the wire winds, and not on where the coil points.", "Turning the whole thing or the single coils keeps the winding. Only a coil that is wound the other way does the opposite."],
        sense: "This has really been done with microwaves, and it shows how sugar molecules do it with light.",
        because: "Look at the box in a mirror. There every coil winds the other way, and the line of the waves turns the other way. So the two belong together.",
      };
    },
    (r) => {
      const coil = r.pick(["In a small coil of a handed molecule", "In a wire coil that is much smaller than the wave"]);
      return {
        question: `${coil} the electrons run to the left on the lamp's side and to the right on your side, all at the same moment. So the two sides send you opposite sideways waves. But one of them has a little farther to go, and so a small rest is left over. When is this rest at its largest?`,
        right: ["When the two waves pass through zero", "There a wave changes fastest, so being a little late makes the most difference."],
        wrong: [["When the two waves are at their peaks", "Near its peak a wave hardly changes. A little late or not, both are nearly equal, and they cancel well.", "wrong-rule"], ["There is no rest. Two opposite waves always cancel", "Only if they arrive at the same moment. Here one is a little late, and a small rest is left.", "wrong-rule"]],
        solution: ["One of the two waves arrives a tiny bit later than the other.", "The rest is the difference between a wave and the same wave a moment later. That is how fast it changes.", "A wave changes fastest on its way through zero, and not at all at its peak. So the rest is largest there."],
        sense: "So the rest has its peak a quarter of a cycle away from the two waves. That is just what puts it in step with the beam.",
        because: "Take the two numbers from a table of the cosine. From 0° to 5° it falls from 1 to 0.996. From 85° to 90° it falls from 0.087 to 0. The second step is more than twenty times as large.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "two-shakings", name: "Every light is two shakings", concept: true,
    spot: "The question is about lines, circles, ellipses or a jumble: what kind of light it is, how two shakings at right angles work together, or how they are told apart.",
    teach: [
      "There is a drawing toy with two knobs. The left knob moves the pen sideways, the right one moves it up and down. Give one knob to each of two children, and let both turn theirs back and forth in the same rhythm. If they move together, the pen draws a slanted line. If one starts a quarter of the round later, it draws a circle. All light is made like this: one shaking left and right, one up and down, and a delay between them.",
      "Follow the numbers for the circle. The first is at 1 while the second passes 0. A quarter later the first is at 0 and the second at 1. In between both are at 0.71, and √(0.5 + 0.5) is 1 again. So the pen is always equally far from the middle.",
      "Neither child can undo what the other one does, for sideways never cancels up and down. So the brightness is the sum of the two, whatever the delay is.",
      "A lamp is like two children who change their rhythm and strength all the time, without any plan. No line and no circle lasts. And a crystal like calcite takes the two knobs apart: it sends each shaking along a way of its own.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "At a delay of 90° the path is a circle. Does the tip ever pass through the middle then? And what will you see at 180°: a larger circle, a line, or nothing? Move the slider slowly to 180°.",
      saw: "On the circle the tip never comes near the middle. At 180° the path is a line again, on the other slant. It has not vanished, for the two cannot cancel. From there on the tip goes around the other way.",
    },
    plan: [
      "Split the light into two shakings at right angles. Say how strong each one is.",
      "Ask for the delay between them: none or half a cycle makes a line, a quarter makes a circle, anything else an ellipse. If it jumps by chance, it is a jumble.",
      "For the brightness add the squares. The delay does not matter.",
      "To tell two lights apart, look for a test in which the delay matters: a sheet that adds to it, with a filter behind it.",
    ],
    say: {
      ask: "Circular light and lamp light both pass a filter equally at every angle. What is the difference, then?",
      points: ["Both hold two shakings at right angles, equally strong", "In circular light the delay between them stays a quarter of a cycle", "In lamp light the delay and the sizes jump by chance", "A quarter-wave plate turns the circle into a line, which a filter can block"],
      model: "Both are made of two equal shakings at right angles, so a filter always finds half, at whatever angle I hold it. But in circular light one of them runs exactly a quarter of a cycle behind the other, all the time. In lamp light that delay jumps about by chance. If I add another quarter with a thin plate, the circle becomes a straight line and a filter can block it. The jumble stays a jumble.",
    },
    step: "Circles and ellipses",
    before: { lesson: "interference", what: "what a delay between two waves is, and why brightness goes as the square" },
    make: (r, level) => (level === 1 ? (r.chance(0.6) ? shapeProblem(r) : kindsOfShaking(r, 1)) : r.chance(0.35) ? partlyPolarized(r, level) : kindsOfShaking(r, level)),
  },
  {
    id: "filter-share", name: "How much a filter lets through",
    spot: "Light meets one filter or several, with angles between them, and you are asked how much comes out. Or you know how much comes out and look for the angle.",
    teach: [
      "Push a drawer that is stuck. If you push straight, all of your push helps. If you push at a slant, only a part of it does, and the rest presses against the side. A filter treats the field like that. Only the part along its own line counts, and this part is E cos θ.",
      "With numbers: at 30° the field that gets through is 0.87 of the whole, at 45° it is 0.71, at 60° it is 0.5, at 90° nothing. Your eye goes by the square: 0.75, 0.5, 0.25, 0. So the share of the light is cos² θ.",
      "Behind the filter the light is new. It shakes along the filter's line, and it has forgotten where it came from. So for the next filter only the angle between these two filters counts.",
      "Lamp light has all angles in it. For each angle that passes 0.75 there is one that passes 0.25, and so on. On average it is a half. So the first filter after a lamp always takes half, and each one after that takes its own cos² θ.",
    ],
    see: {
      demo: { plot: "malus" },
      guess: "Two filters are lined up, and you turn one of them. After 30°, a third of the way to darkness, how much light gets through: two thirds, or more? And after 60°? Read it off with the slider.",
      saw: "At 30° it is 75 percent, more than two thirds. At 60° it is 25 percent, less than one third. The light falls slowly at first, fastest at 45°, and slowly again at the end.",
    },
    plan: [
      "Start at the source: polarized light, or a jumble? A jumble loses half at the first filter.",
      "Go to the next filter. Find the angle between the line of the light and the line of this filter.",
      "Multiply by cos² of that angle. From here on the light shakes along this filter.",
      "Repeat for each filter, and multiply all the shares.",
      "Backward: take the root of the share, and then the angle with that cosine.",
    ],
    say: {
      ask: "Two crossed filters are dark. How can a third filter between them let light through, when it can only take light away?",
      points: ["Behind the first filter the light shakes along one line, at 90° to the last filter", "The middle filter passes the part along its own slanted line", "Behind it the light shakes on that slant", "The last filter now meets it at less than 90°, so a part gets through"],
      model: "The dark comes from the right angle between the light and the last filter. The one in the middle does take away light, but it also changes what is left: behind it the light shakes along its own slanted line. That line is no longer at a right angle to the last filter, so a part gets through there. At 45° each of the two passes half, and a quarter comes out.",
    },
    step: "Split the field, then square",
    before: { lesson: "vectors", what: "how an arrow is split into two parts, and what the cosine has to do with it" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const angle = 5 * r.int(2, 16), share = cos(angle) ** 2, kind = r.int(0, 2), P = r.pick([2, 4, 5, 8, 10, 20, 40, 50]);
        const story = [
          `The light of a laptop screen is polarized. You hold a filter in front of it and turn it by ${angle}° from the position in which it passes everything.`,
          `A laser beam shakes straight up and down and carries ${P} milliwatts. It meets a filter whose passing direction leans ${angle}° away from upright.`,
          `Light comes out of one polarizing filter and meets a second one. The two passing directions make an angle of ${angle}°.`,
        ][kind], S = kind === 1 ? P : 100, unit = kind === 1 ? "mW" : "%";
        const out = (x: number) => (kind === 1 ? `${P} × ${num(x, 4)} = ${num(P * x)} mW` : `${num(100 * x)} percent`);
        return {
          question: `${story} ${kind === 1 ? "How many milliwatts get through?" : kind === 0 ? "What percent of the light gets through?" : "What percent of the light that meets the second one gets through?"}`,
          right: { value: S * share, why: `The part of the field along the passing direction is cos ${angle}° = ${num(cos(angle))}. The light goes as its square, ${num(share)}: ${out(share)}.` },
          wrong: [
            { value: S * cos(angle), why: "That is the share of the field. The brightness goes as its square.", mistake: "field-for-brightness", work: [`cos ${angle}° = ${num(cos(angle))}`, out(cos(angle))] },
            { value: S * sin(angle) ** 2, why: "That is the part that the filter takes away. The angle is counted from the passing direction, so the cosine belongs here.", mistake: "other-line", work: [`sin² ${angle}° = ${num(sin(angle) ** 2)}`, out(sin(angle) ** 2)] },
            { value: S * (1 - angle / 90), why: "The light does not fall evenly with the angle. It goes as the square of the cosine.", mistake: "grows-evenly", work: [`1 − ${angle}/90 = ${num(1 - angle / 90)}`, out(1 - angle / 90)] },
          ],
          typed: { unit, hint: "First the part of the field along the passing direction. Then square it." },
          solution: [`Split the field into a part along the passing direction and a part across it. The first is cos ${angle}° = ${num(cos(angle), 4)} of the whole.`, "Only this part gets through, and the brightness goes as its square.", `${num(cos(angle), 4)}² = ${num(share)}. That makes ${kind === 1 ? out(share) : `${num(100 * share)} percent`}.`],
          sense: angle < 45 ? "The filter is nearly lined up with the light, so most of it gets through." : angle === 45 ? "At 45° the two parts are equally large, so just half gets through." : "The filter stands closer to crossed, so less than half gets through.",
          proof: () => S * arrowThrough(0, [angle]),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const angle = 5 * r.int(2, 16), share = 0.5 * cos(angle) ** 2, lamp = r.pick(["A lamp", "A flashlight", "The light of a cloudy sky", "A candle"]);
          return {
            question: `${lamp} shines through two polarizing filters, one behind the other. Their passing directions make an angle of ${angle}°. What percent of the light comes out?`,
            right: { value: 100 * share, why: `The first filter passes half of the jumble. The second one passes cos² ${angle}° = ${num(cos(angle) ** 2, 4)} of that: ½ × ${num(cos(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.` },
            wrong: [
              { value: 200 * share, why: "That is the share of the second filter alone. The first one has already taken half of the light.", mistake: "one-part-only", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
              { value: 50 * cos(angle), why: "The cosine is the share of the field. Square it for the light.", mistake: "field-for-brightness", work: [`½ × ${num(cos(angle), 4)} = ${num(0.5 * cos(angle))}`] },
              { value: 50 * sin(angle) ** 2, why: "That is what the second filter takes away.", mistake: "other-line", work: [`½ × sin² ${angle}° = ${num(0.5 * sin(angle) ** 2)}`] },
              { value: 50 * (1 - angle / 90), why: "The light does not fall evenly with the angle.", mistake: "grows-evenly", work: [`½ × (1 − ${angle}/90) = ${num(0.5 * (1 - angle / 90))}`] },
            ],
            typed: { unit: "%", hint: "Two filters, two shares. What does the first one do with a jumble?" },
            solution: ["The light is a jumble of all angles. The first filter passes half of it, 50 percent.", "Now all of it shakes along the first filter.", `The second one is turned by ${angle}°, so it passes cos² ${angle}° = ${num(cos(angle), 4)}² = ${num(cos(angle) ** 2, 4)} of what reaches it.`, `0.5 × ${num(cos(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
            sense: "It can never be more than 50 percent, whatever the angle is.",
            proof: () => 100 * jumbleThrough([0, angle]),
          };
        }
        if (kind === 1) {
          const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 85, 90, 95]), angle = Math.acos(Math.sqrt(p / 100)) / DEG;
          const story = r.pick(["A filter in front of a laptop screen passes all of its light. By what angle must you turn it", "A laser beam shakes up and down, and a filter with an upright passing direction lets all of it through. By what angle must you turn the filter", "Behind one filter stands a second one, lined up with it, and passes all of its light. By what angle must you turn the second one"]);
          return {
            question: `${story} so that it passes only ${p} percent of that?`,
            right: { value: angle, why: `cos² θ = ${num(p / 100)}, so cos θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100))}, and that cosine belongs to ${num(angle)}°.` },
            wrong: [
              { value: Math.acos(p / 100) / DEG, why: `There the field has fallen to ${p} percent. The light goes as its square, so take the root first.`, mistake: "field-for-brightness", work: [`cos θ = ${num(p / 100)}`, `θ = ${num(Math.acos(p / 100) / DEG)}°`] },
              { value: 90 - angle, why: "That is the angle from the crossed position. The question starts where everything gets through.", mistake: "other-line", work: [`sin θ = ${num(Math.sqrt(p / 100))}`, `θ = ${num(90 - angle)}°`] },
              { value: 90 * (1 - p / 100), why: "The light does not fall evenly while you turn. It goes as cos² θ.", mistake: "grows-evenly", work: [`90° × ${num(1 - p / 100)} = ${num(90 * (1 - p / 100))}°`] },
            ],
            typed: { unit: "°", hint: "Which share of the field gives this share of the light? Then find the angle with that cosine." },
            solution: [`The share of the light is cos² θ, and it should be ${num(p / 100)}.`, `So the share of the field is cos θ = √${num(p / 100)} = ${num(Math.sqrt(p / 100), 4)}.`, `The key cos⁻¹ gives the angle: ${num(angle)}°.`],
            sense: p > 50 ? "More than half gets through, so it must be less than 45°." : p < 50 ? "Less than half gets through, so it must be more than 45°." : "At a half it is just 45°.",
            proof: () => { let a = 0; while (arrowThrough(0, [a]) > p / 100) a += 0.01; return a; },
          };
        }
        const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]), share = (cos(angle) * sin(angle)) ** 2;
        return {
          question: `Two filters are crossed, and it is dark behind them. You slip a third one between them, turned by ${angle}° from the first. What percent of the light that comes out of the first filter gets through both of the others?`,
          right: { value: 100 * share, why: `The middle one passes cos² ${angle}° = ${num(cos(angle) ** 2)}. From there to the last one it is ${90 - angle}°, and cos² ${90 - angle}° = ${num(sin(angle) ** 2)}. Together ${num(100 * share)} percent.` },
          wrong: [
            { value: 0, why: "It would stay dark if the middle filter only took light away. But behind it the light shakes along the middle one's own line, and that is not at a right angle to the last filter.", mistake: "dark-glass", work: ["Crossed filters stop everything."] },
            { value: 100 * cos(angle) ** 2, why: "That is what the middle filter passes. The last one takes away another part.", mistake: "one-part-only", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
            { value: 100 * cos(angle) * sin(angle), why: "Those are the shares of the field. Each has to be squared.", mistake: "field-for-brightness", work: [`${num(cos(angle), 4)} × ${num(sin(angle), 4)} = ${num(cos(angle) * sin(angle))}`] },
          ],
          typed: { unit: "%", hint: `Two steps. The first is ${angle}°. How large is the angle from the middle filter to the last one?` },
          solution: [`Behind the first filter the light shakes along it. The middle one is turned by ${angle}°, so it passes cos² ${angle}° = ${num(cos(angle) ** 2, 4)}.`, `Now the light shakes along the middle one. From there to the last filter it is 90° − ${angle}° = ${90 - angle}°.`, `The last one passes cos² ${90 - angle}° = ${num(sin(angle) ** 2, 4)} of that.`, `${num(cos(angle) ** 2, 4)} × ${num(sin(angle) ** 2, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
          sense: "The most you can get is 25 percent, with the middle filter at 45°.",
          proof: () => 100 * arrowThrough(0, [angle, 90]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [whole, n] = r.pick([[90, 3], [90, 4], [90, 5], [90, 6], [90, 9], [90, 10], [90, 15], [90, 18], [90, 30], [60, 2], [60, 3], [60, 4], [60, 5], [60, 6], [60, 10], [60, 12], [80, 2], [80, 4], [80, 5], [80, 8], [75, 3], [75, 5], [45, 3], [45, 5], [120, 4], [120, 6], [120, 8]] as const), step = whole / n, share = cos(step) ** (2 * n);
        const story = r.pick(["Polarized light meets", "The light of a laser, which is polarized, goes through", "Light has come through a polarizing filter. Then it meets"]);
        return {
          question: `${story} a row of ${n} filters. The first one is turned by ${step}° from the shaking of the light, and each one after it by another ${step}°, so that the last one stands at ${whole}°. What percent of the light comes out?`,
          right: { value: 100 * share, why: `Each filter passes cos² ${step}° = ${num(cos(step) ** 2, 4)} of what reaches it. ${n} times over that is ${num(share)}.` },
          wrong: [
            { value: 100 * tidy(cos(whole) ** 2), why: `That would be one single filter at ${whole}°. Here every filter turns the light a little, so the next one meets it at only ${step}°.`, mistake: "dark-glass", work: [`cos² ${whole}° = ${num(tidy(cos(whole) ** 2))}`] },
            { value: 100 * cos(step) ** 2, why: "That is only the first of them. Each one takes its share.", mistake: "one-part-only", work: [`cos² ${step}° = ${num(cos(step) ** 2)}`] },
            { value: 100 * cos(step) ** n, why: "You multiplied the cosines. Those are the shares of the field. The light takes their squares.", mistake: "field-for-brightness", work: [`cos ${step}° = ${num(cos(step), 4)}`, `${num(cos(step), 4)} to the power ${n} is ${num(cos(step) ** n)}`] },
          ],
          typed: { unit: "%", hint: `What does one filter do? And ${n} of them, one after the other?` },
          solution: [`The first filter meets the light at ${step}° and passes cos² ${step}° = ${num(cos(step) ** 2, 4)}.`, "Behind it the light shakes along this filter. So the next one meets it at the same small angle again.", `Every one of the ${n} filters passes the same share. Together it is ${num(cos(step) ** 2, 4)} to the power ${n}.`, `That is ${num(share)}, or ${num(100 * share)} percent.`],
          sense: whole === 90 ? "A single filter at 90° would have let nothing through. With many small steps the light is led around the corner." : "With more and smaller steps, more and more would come through.",
          proof: () => 100 * arrowThrough(0, Array.from({ length: n }, (_, k) => (k + 1) * step)),
        };
      }
      if (kind === 1) {
        const p = r.pick([20, 30, 40, 50, 60, 70, 80]), angle = 5 * r.int(3, 16), out = (100 - p) / 2 + p * cos(angle) ** 2, source = capital(sourceOf(r, p));
        return {
          question: `${source} is ${p} percent polarized. So ${p} parts out of 100 shake along one line, and the other ${100 - p} are a jumble. A filter is turned by ${angle}° from that line. What percent of all the light does it pass?`,
          right: { value: out, why: `Half of the jumble, ${num((100 - p) / 2)}, and cos² ${angle}° of the polarized part, ${num(p * cos(angle) ** 2)}. Together ${num(out)} percent.` },
          wrong: [
            { value: p * cos(angle) ** 2, why: "You left out the jumble. The filter passes half of it at every angle.", mistake: "one-part-only", work: [`${p} × ${num(cos(angle) ** 2, 4)} = ${num(p * cos(angle) ** 2)}`] },
            { value: 100 - p + p * cos(angle) ** 2, why: "You let the whole jumble through. A filter passes only half of it.", mistake: "all-light-alike", work: [`${100 - p} + ${num(p * cos(angle) ** 2, 4)} = ${num(100 - p + p * cos(angle) ** 2)}`] },
            { value: 100 * cos(angle) ** 2, why: `That would be right if all of the light were polarized. Only ${p} percent of it is.`, mistake: "all-light-alike", work: [`cos² ${angle}° = ${num(cos(angle) ** 2)}`] },
          ],
          typed: { unit: "%", hint: "Split the light into its two parts and ask for each of them what the filter does." },
          solution: [`Take 100 parts of light: ${p} polarized ones and a jumble of ${100 - p}.`, `Of the jumble half gets through at every angle: ${num((100 - p) / 2)}.`, `Of the polarized part cos² ${angle}° = ${num(cos(angle) ** 2, 4)} gets through: ${p} × ${num(cos(angle) ** 2, 4)} = ${num(p * cos(angle) ** 2, 4)}.`, `Together ${num((100 - p) / 2)} + ${num(p * cos(angle) ** 2, 4)} = ${num(out)} percent.`],
          sense: `It has to lie between ${num((100 - p) / 2)}, for the crossed filter, and ${num((100 + p) / 2)}, for the one that is lined up.`,
          proof: () => p * arrowThrough(0, [angle]) + (100 - p) * jumbleThrough([angle]),
        };
      }
      const a = 5 * r.int(2, 14), b = 5 * r.int(2, 14), W = r.pick([10, 20, 40, 50, 60, 80, 100, 200]), out = W * 0.5 * cos(a) ** 2 * cos(b) ** 2;
      if (a === b) return null;
      return {
        question: `Unpolarized light with ${W} W on each square meter goes through three filters. The second is turned by ${a}° from the first, and the third by another ${b}° from the second, the same way around. How many watts are left on each square meter?`,
        right: { value: out, why: `Half at the first filter, cos² ${a}° = ${num(cos(a) ** 2)} at the second, cos² ${b}° = ${num(cos(b) ** 2)} at the third: ${num(out)} W.` },
        wrong: [
          { value: 2 * out, why: "The first filter was left out. It takes half of a jumble.", mistake: "one-part-only", work: [`${W} × ${num(cos(a) ** 2, 4)} × ${num(cos(b) ** 2, 4)} = ${num(2 * out)} W`] },
          { value: W * 0.5 * cos(a + b) ** 2, why: `You compared the last filter with the first. But the middle one has turned the light, and it meets the last one at ${b}°.`, mistake: "dark-glass", work: [`½ × ${W} × cos² ${a + b}° = ${num(W * 0.5 * cos(a + b) ** 2)} W`] },
          { value: W * 0.5 * cos(a) * cos(b), why: "The cosines are the shares of the field. The light takes their squares.", mistake: "field-for-brightness", work: [`½ × ${W} × ${num(cos(a), 4)} × ${num(cos(b), 4)} = ${num(W * 0.5 * cos(a) * cos(b))} W`] },
        ],
        typed: { unit: "W", hint: "Three filters, three shares. For each one ask along which line the light shakes when it gets there." },
        solution: [`The first filter passes half of the jumble: ${num(W / 2)} W. Now the light shakes along the first filter.`, `The second is at ${a}° to it: ${num(W / 2)} × cos² ${a}° = ${num(W / 2)} × ${num(cos(a) ** 2, 4)} = ${num((W / 2) * cos(a) ** 2, 4)} W. Now the light shakes along the second.`, `The third is at ${b}° to the second: ${num((W / 2) * cos(a) ** 2, 4)} × ${num(cos(b) ** 2, 4)} = ${num(out)} W.`],
        sense: `It must be less than ${num(W / 2)} W, because the first filter alone takes half.`,
        proof: () => W * jumbleThrough([10, 10 + a, 10 + a + b]),
      };
    },
  },
  {
    id: "stop-or-pass", name: "Which way it passes, and where to find it", concept: true,
    spot: "Wires, long molecules, sunglasses, glare or screens: which direction of shaking is stopped, or how you can tell whether some light is polarized.",
    teach: [
      "Lay a long narrow tray with a little water in it on a table and shake it. Shake it along its length, and the water sloshes to and fro. Shake it across, and hardly anything happens, because there is no room. Electrons in a wire or in a long molecule are like this water. A field along the wire makes them run. A field across it can do nothing.",
      "Running electrons cost the light its energy, or send it back. So what shakes along the wires is stopped, and what shakes across them goes through. That is the opposite of a rope between the bars of a fence. In a polarizing filter the long molecules are the wires, and its passing direction is square to them.",
      "Now where does polarized light come from in daily life? Glare from water, a road or a window shakes mostly level with the surface. The light of the sky at a right angle to the Sun is polarized, and so is the light of most flat screens. Light from lamps, candles and the Sun itself is a jumble.",
      "So the test for a filter needs polarized light, and the test for polarized light needs a filter. Turn it, and look for a change.",
    ],
    see: {
      demo: { plot: "malus" },
      guess: "Take the first filter for a laptop screen and the second one for your sunglasses. You turn the glasses from 0° all the way to 180°. How often does the screen go dark? And how bright is it at 180°?",
      saw: "It goes dark once, at 90°. At 180° it is as bright as at the start. A filter has a line and no front end, so half a turn brings it back to where it was. With a lamp in place of the screen there would be a level line at one half.",
    },
    plan: [
      "Find the line along which the light shakes. Glare: level. A lamp: no line at all.",
      "Find the line along which the electrons can run: the wires, the molecules, the rod of an aerial.",
      "Along that line the light is stopped or picked up. Across it, it goes on.",
      "To test something, turn it by a quarter turn. Only if both are polarized, the light and the filter, does anything change.",
    ],
    say: {
      ask: "Why do the long molecules in polarizing sunglasses lie level, if the glasses are meant to stop level shaking?",
      points: ["Electrons can run along the molecules, but not across them", "Light that shakes along them drives the electrons and loses its energy", "Glare shakes level", "So level molecules stop the glare and let the upright part through"],
      model: "In the long molecules the electrons can run along the chain. When light shakes along the chain, it drives them back and forth, and they take its energy. When it shakes across, they cannot move and the light goes through. The glare of water shakes level. So the molecules have to lie level too, to swallow just that. What shakes up and down passes between them.",
    },
    step: "What a filter does",
    make: fromCases({
      1: [
        (r) => {
          const up = r.chance(0.5), [wave, grid] = r.pick([["Microwaves", "a grid of thin parallel wires"], ["Radio waves", "a fence of long parallel wires, much closer together than one wave is long"], ["Infrared waves", "a glass plate with very fine parallel metal lines on it"]] as const), dir = up ? "straight up and down" : "from left to right", bars = grid.includes("lines") ? "lines" : "wires";
          return {
            question: `${wave} that shake ${dir} meet ${grid}. The ${bars} run ${up ? "upright" : "level"}. What happens?`,
            right: ["They do not get through", "They shake along the metal. There the electrons can run, and they do away with the wave."],
            wrong: [[`They slip through the gaps between the ${bars}`, "So would a rope. A wave is not stopped by the metal in its way, but by electrons that can run along with it. Here they can.", "light-as-rope"], ["Half of them get through", "That is what happens to a jumble. These waves all shake along the metal, and nothing of them lies across.", "all-light-alike"]],
            solution: ["Electrons can run along a thin strip of metal, but hardly across it.", `These waves shake ${up ? "up and down" : "left and right"}, and the ${bars} run the same way. So the electrons run back and forth with the field.`, "They send out waves of their own, which cancel the beam ahead and throw it back. Nothing gets through."],
            sense: `Turn the grid by a quarter turn, and the waves go through as if it were not there.`,
            because: "The metal warms up a little, and the waves come back from it as from a whole sheet of metal. So their energy has not gone on.",
          };
        },
        (r) => {
          const [place, thing] = r.pick([["on a lake", "the water"], ["on a wet road", "the road"], ["on the sea", "the waves"], ["in a hall with a polished floor", "the floor"]] as const);
          return {
            question: `Light that bounces off a level surface shakes mostly level. Someone ${place} wants sunglasses that take away the glare from ${thing}. How must the passing direction of the glasses stand?`,
            right: ["Upright, across the glare", "The glare shakes level. Across the passing direction nothing gets through, so an upright one stops it."],
            wrong: [["Level, like the glare", "Then the glasses would let just the glare through and stop a part of everything else.", "other-line"], ["It does not matter, as long as the glasses are dark enough", "Dark glass takes the same share from everything. The glare would still stand out just as much.", "dark-glass"]],
            solution: ["The glare shakes level.", "A filter stops what shakes across its passing direction.", "Level is across, if the passing direction stands upright. So it must be upright."],
            sense: "Lie down on your side with such glasses on, and the glare comes back.",
            because: "The other things that you want to see send light that shakes in all ways. Half of it passes at any setting. So the best setting is the one that stops the glare, and that is the upright one.",
          };
        },
        (r) => {
          const [src, yes] = r.pick([["the screen of a laptop", true], ["the glare on a shop window, seen at a slant", true], ["the blue sky, a quarter of a circle away from the Sun", true], ["a light bulb", false], ["a candle", false], ["a street lamp at night", false], ["a campfire", false]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} holds a polarizing filter in front of one eye, looks at ${src} and turns the filter slowly. What is there to see?`,
            right: yes ? ["It gets darker and brighter as the filter turns", "This light has a line along which it mostly shakes. The filter lines up with it, and then stands across it."] : ["Nothing changes. It is only dimmer than without the filter", "This light is a jumble. At every angle the filter finds half of it."],
            wrong: yes ? [["Nothing changes. It is only dimmer than without the filter", "That is so for a lamp. This light has a line of its own, and the filter finds it.", "all-light-alike"], ["It gets darker and darker the farther the filter is turned", "After a quarter turn it is darkest. From there it gets brighter again, and after half a turn all is as before.", "more-is-more"]] : [["It gets darker and brighter as the filter turns", "That takes light with a line of its own. In a flame or a glowing wire countless atoms shine by chance, in all directions.", "all-light-alike"], ["At one angle it is quite bright, and at all others dark", "A filter cannot stop all of a jumble at any angle, nor pass all of it. It always passes half.", "dark-glass"]],
            solution: yes ? [`Ask first whether the light has a line of its own. ${src.startsWith("the screen") ? "Most flat screens have a polarizing filter on their front." : src.startsWith("the glare") ? "Glare from a smooth surface shakes mostly along the surface." : "Sky light at a right angle to the sunbeam is polarized."}`, "Lined up with it, the filter passes nearly all of it. A quarter turn farther it stops most of it.", "So it gets darker and brighter, twice in a full turn."] : ["Ask first whether the light has a line of its own.", "Here it comes from a vast number of atoms, each with its own direction and timing. No line is preferred.", "So the filter passes half at every angle, and turning it changes nothing."],
            sense: yes ? "This is the quickest way to find out whether sunglasses are polarizing." : "So a lamp cannot tell you whether your sunglasses are polarizing.",
            because: yes ? "Turn yourself in place of the filter: tilt your head with polarizing glasses on, and the same thing happens. So it depends on the angle between the two." : "Turn the lamp in place of the filter, and nothing changes either. A thing that has no direction cannot be lined up.",
          };
        },
        (r) => {
          const way = r.pick(["level", "upright"]), other = way === "level" ? "upright" : "level", who = r.pick(PEOPLE);
          return {
            question: `A plastic filter is made by stretching the plastic, so that its long molecules all lie ${way}. Which light gets through?`,
            right: [`Light that shakes ${way === "level" ? "up and down" : "left and right"}, across the molecules`, "Across the molecules the electrons cannot run, so nothing is taken from that light."],
            wrong: [[`Light that shakes ${way === "level" ? "left and right" : "up and down"}, along the molecules`, "Along them the electrons run and take the energy. The light that shakes that way is swallowed.", "light-as-rope"], ["All light, only everything a bit darker", "Tinted plastic does that. Here one direction is swallowed whole, and the other goes through.", "dark-glass"]],
            solution: [`The molecules lie ${way}, so electrons can run ${way === "level" ? "left and right" : "up and down"}.`, `Light that shakes this way drives them and loses its energy.`, `Light that shakes across, ${other === "upright" ? "up and down" : "left and right"}, cannot move them. It gets through.`],
            sense: `So the passing direction of this filter is ${other}. ${who} can check it with the glare of a table, which shakes level.`,
            because: "The filter gets slightly warm in strong light. Only work done on electrons can do that, and work needs a force along the way they can go.",
          };
        },
      ],
      2: [
        (r) => {
          const [who, what] = r.pick([["An angler", "the fish below the shining water"], ["A sailor", "the rocks below the shining water"], ["A driver", "the wet road without its shine"], ["A lifeguard", "the swimmers below the shining water"]] as const);
          return {
            question: `${who} with polarizing sunglasses sees ${what}. Then the head tilts to one side, by 90°. What changes?`,
            right: ["The glare comes back, as strong as it can be", "The glare still shakes level. But the passing direction has turned with the head and lies level now, too."],
            wrong: [["Nothing, because glasses are as dark in any position", "Dark glass is. A filter goes by the direction, and that has turned.", "dark-glass"], ["It gets even better, because the filter is turned farther", "At upright the glare was stopped completely. Every turn away from there lets some of it in.", "more-is-more"]],
            solution: ["Glare from a level surface shakes level.", "With the head upright the glasses pass only what shakes up and down, so they stop the glare.", "With the head on its side they pass what shakes level. That is the glare."],
            sense: "Halfway, at 45°, half of the glare gets through: cos² 45°.",
            because: "The lake does not know how the head is held. Only the angle between the glare and the glasses counts, and it has gone from 90° to 0°.",
          };
        },
        (r) => {
          const [gadget, where] = r.pick([["A pilot", "a display in the cockpit"], ["A driver", "the screen of the navigation system"], ["Someone at a gas station", "the display of the pump"], ["A cyclist", "the display on the handlebar"]] as const);
          return {
            question: `${gadget} puts on polarizing sunglasses, and ${where} turns black, though it is working. Without the glasses it is bright. What happens here?`,
            right: ["The light of the display is polarized, and the glasses stand across it", "Such displays have a filter on their front. Its light all shakes along one line, and here the glasses stop just that line."],
            wrong: [["The glasses are too dark for a weak display", "Then everything around it would look dark too, and tilting the head would not help. It does.", "dark-glass"], ["The glasses have a dye that swallows just the color of the display", "Then it would stay black however you hold your head. Tilt the head, and the picture comes back.", "dye-or-prism"]],
            solution: ["A display with liquid crystals has a polarizing filter on its front.", "So its light all shakes along one line.", "If the passing direction of the glasses is square to that line, cos² 90° = 0 gets through."],
            sense: "Tilting the head by some degrees brings the picture back.",
            because: "Two pairs of polarizing glasses, one turned by 90° behind the other, make the same black, without any display. So two crossed filters are enough to explain it.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), shop = r.pick(["sunglasses", "two pairs of sunglasses at a flea market", "a cheap pair of sunglasses"]);
          return {
            question: `${who} wants to know whether ${shop} ${shop === "a cheap pair of sunglasses" ? "is" : "are"} really polarizing. Which test tells it?`,
            right: ["Look through them at a laptop screen and turn them", "The light of the screen shakes along one line. A real filter makes it go dark at one angle, tinted glass does not."],
            wrong: [["Look through them at a bright lamp and turn them", "The light of a lamp is a jumble. With a real filter and with tinted glass nothing changes.", "all-light-alike"], ["See how dark they make a bright street", "Tinted glass can be as dark as you like. How dark they are says nothing about directions.", "dark-glass"], ["Turn them very fast and look for a flicker", "With a lamp there would be none at any speed. What counts is the angle, and it works best slowly.", "light-as-rope"]],
            solution: ["A polarizing filter differs from tinted glass in one thing: it goes by the direction of the shaking.", "So the test needs light that has one direction: a screen, or the glare of a table.", "Turn the glasses in front of it. If it goes dark at one angle, they are polarizing."],
            sense: "With two pairs there is an even simpler test: hold one behind the other and turn it.",
            because: "Imagine both kinds of glasses in each test. In a good test they must behave differently, and that happens only with polarized light.",
          };
        },
        (r) => {
          const what = r.pick(["a television signal", "the signal of a radio amateur", "the radio waves of a small transmitter"]);
          return {
            question: `The field of ${what} shakes level, left and right. A thin metal rod serves as the receiving aerial. How should it lie to receive as much as possible?`,
            right: ["Level, along the shaking", "Only then does the field drive the electrons along the rod, and that makes the current."],
            wrong: [["Upright, because a wave gets through where the wires are square to it", "It would get through, and that is just what a receiver must not let it do. It has to be caught.", "wrong-rule"], ["It makes no difference, as long as the rod is long enough", "Across a thin rod the electrons cannot run, however long it is.", "all-light-alike"]],
            solution: ["Receiving means that the field makes electrons run back and forth in the rod.", "They can run only along it.", "So the rod must lie along the line on which the field shakes: level."],
            sense: "Look at old roofs: the rods of television aerials there mostly lie level, all the same way.",
            because: "A grid of wires stops the waves that shake along them. What a grid takes away best is just what a rod receives best.",
          };
        },
        (r) => {
          const scene = r.pick(["a pond with goldfish", "paintings behind glass", "a shop window with toys", "leaves that shine in the sun"]);
          return {
            question: `A photographer turns a polarizing filter in front of the lens while looking at ${scene}. At one angle the shine nearly vanishes, and the rest is only a bit darker. Why does the shine go, and the rest stay?`,
            right: ["The shine all shakes along one line, the rest is a jumble", "At the right angle the filter stops the one line completely. Of the jumble it passes half, at every angle."],
            wrong: [["The shine is brighter, and the filter takes more from bright things", "A filter takes the same share from bright light and from dim light. It goes by direction, not by brightness.", "dark-glass"], ["The filter swallows the color of the shine", "The shine has all the colors of the lamp or the sky. What sets it apart is its direction.", "dye-or-prism"]],
            solution: ["Shine is light that bounces off a smooth surface, and that light shakes mostly along the surface.", "Light that comes from inside things has been turned aside many times. It is a jumble.", "Turned across the shine, the filter stops it and still passes half of the rest."],
            sense: "So colors look richer through such a filter: the white shine on top of them is gone.",
            because: "Turn it by 90° from there, and the shine is as strong as ever, while the rest looks the same. So only the shine has a direction.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, metal] = r.pick([["the chrome of an old car", "chrome"], ["an aluminum roof", "aluminum"], ["a silver tray", "silver"], ["a steel door", "steel"]] as const);
          return {
            question: `Polarizing sunglasses take away most of the glare of a lake, but hardly any of the shine of ${thing}. Why?`,
            right: ["Metal sends back the upright shaking strongly as well", `The electrons in ${metal} can run every way along the surface. No angle makes one kind vanish.`],
            wrong: [["Metal shines so brightly that the glasses are not dark enough", "A filter stops one direction, however bright it is. The point is that here the light has no single direction.", "dark-glass"], ["The shine of metal shakes upright, and the glasses let that through", "Then it would vanish when you tilt your head. It does not. Both kinds are in it.", "other-line"]],
            solution: ["Clear water sends back mostly the level shaking. At one angle the other kind vanishes, because the electrons then shake along the reflected beam.", "A metal absorbs strongly, and strong absorbers reflect strongly, both kinds of shaking.", "So its shine is only weakly polarized, and a filter cannot sort it out."],
            sense: "A photographer cannot remove the reflections of a car's chrome with a filter, but can remove those on its windows.",
            because: "Tilt your head while you look at it. For the lake the glare comes and goes, for the metal hardly anything changes.",
          };
        },
        (r) => {
          const who = r.pick(["Bees", "Some ants in the desert", "Many insects"]);
          return {
            question: `${who} can see how light is polarized and use it to find their way home. Only a small patch of blue sky is open between the clouds, and the Sun is hidden. What can the patch tell them?`,
            right: ["The Sun lies square to the line along which this light shakes", "Sky light shakes square to the sunbeam and to the line of sight. So the line of shaking points past the Sun, not at it."],
            wrong: [["Nothing. Blue sky looks alike everywhere", "To our eyes it does. Through a filter each part of the sky has its own line of shaking.", "all-light-alike"], ["The Sun lies in the direction in which this light shakes", "It is the other way. The electrons shake sideways to the sunbeam, so the line stands across the direction of the Sun.", "other-line"]],
            solution: ["The sunbeam shakes electrons only sideways to itself.", "Of that you see the part that is also sideways to your line of sight.", "So the light of the patch shakes square to the plane that holds the Sun, the patch and you.", "Go from the patch at a right angle to the shaking, and you come to the Sun."],
            sense: "One patch gives a line on which the Sun must lie. Where the line of a second patch crosses it, there is the Sun.",
            because: "Take the simplest case, the Sun at the horizon and the patch overhead. The light there shakes north and south when the Sun is in the west, so square to the way to the Sun.",
          };
        },
        (r) => {
          const gadget = r.pick(["a pocket calculator", "a digital watch", "the display of a kitchen scale"]);
          return {
            question: `In ${gadget} each dot has two crossed filters. Between them lie long molecules, wound like a spiral staircase, which lead the shaking around by 90°. A small voltage makes them all stand up along the beam, and then they do nothing to the light. When is the dot bright?`,
            right: ["Without the voltage, because the turned light passes the second filter", "The staircase turns the shaking by 90°, and that is just the passing direction of the second filter."],
            wrong: [["With the voltage, because it makes the dot glow", "The voltage makes no light. It only takes the turning away, and then the crossed filters stop everything.", "dark-glass"], ["Never, because crossed filters let nothing through", "That is so with nothing between them. Here something between them turns the light.", "one-part-only"], ["With the voltage, because molecules along the beam are out of the way", "They are, and that is why it gets dark. Without anything between them, crossed filters stop all light.", "wrong-rule"]],
            solution: ["The first filter gives light that shakes along one line.", "Without a voltage the staircase leads this line around by 90°. It arrives along the second filter and gets through: bright.", "With a voltage the molecules stand along the beam. Nothing turns the light, and the crossed filter stops it: dark."],
            sense: "Such a display needs very little power, because it does not make light. It only decides which of the light from outside may come back.",
            because: "Take out the battery, and such a display goes clear, not black. So bright is the state without a voltage.",
          };
        },
        (r) => {
          const x = r.pick(["X-rays", "gamma rays"]);
          return {
            question: `For ${x} there is no plastic filter. ${capital(x)} hit a small block, and only those that leave it at a right angle hit a second block. Around this second block, at right angles to the rays, a detector moves in a circle. It finds strong rays at the sides and hardly any above and below. What does that show?`,
            right: ["The rays that leave the first block shake up and down", "The electrons of the second block then shake up and down, and along that line they send nothing."],
            wrong: [["The rays that leave the first block shake left and right", "Then the electrons of the second block would shake left and right, and the sides would be dark.", "other-line"], ["The second block lets rays out only at its sides", "Turn the first block's place around the beam by 90°, and the dark places turn with it. So it lies in the rays.", "one-part-only"], [`${capital(x)} are no waves, for a wave would go out equally all around`, "Unpolarized waves would. Dark places at two sides are the mark of waves that shake sideways, along one line.", "all-light-alike"]],
            solution: ["Scattering at a right angle leaves only one kind of shaking, as in the sky.", "In the second block the electrons follow it and shake along one line.", "Nothing goes out along that line. Above and below it is dark, so that is the line: up and down."],
            sense: "So a block of matter can serve as a filter where there is no other.",
            because: "The dark directions and the line of shaking are the same line, because a charge sends nothing along its own motion. Read the one, and you have the other.",
          };
        },
        (r) => {
          const film = r.pick(["Two pictures, one for each eye, are thrown onto the same screen", "A cinema shows two pictures at once, one for each eye"]);
          return {
            question: `${film}. The light of the one shakes on the slant to the right, the other on the slant to the left. The glasses have one filter for each. You tilt your head by 45°. What do you see?`,
            right: ["Each eye sees both pictures, equally strong", "Now each filter stands at 45° to both slants, and passes half of each."],
            wrong: [["Both eyes go dark, because no filter fits any more", "At 45° a filter passes cos² 45°, a half. It would need 90° to go dark.", "wrong-rule"], ["Nothing changes, because the two filters are still at right angles to each other", "To each other they are. What counts is the angle between a filter and the light on the screen.", "one-part-only"]],
            solution: ["Upright, each filter is lined up with its own picture and square to the other one: cos² 0° = 1 and cos² 90° = 0.", "Tilted by 45°, each filter is at 45° to both.", "cos² 45° = 0.5 for both. So each eye gets half of each picture, and the depth is gone."],
            sense: "This is why many cinemas use circular light instead. A circle looks the same however you hold your head.",
            because: "Halfway between fitting and not fitting, a filter cannot prefer one picture. By then both eyes must see the same mixture.",
          };
        },
      ],
    }),
  },
  {
    id: "sky-polarized", name: "Light turned aside is polarized",
    spot: "Sunlight or X-rays are scattered, and you are asked where the light is polarized, how strongly, or how bright each kind of shaking is at some angle.",
    teach: [
      "Hold a pencil in front of you and point it straight at your eye. You see only a dot. Hold it across, and you see all of it. An electron that shakes toward you is like the first pencil: from your place there is nothing sideways, and so no light.",
      "In a sunbeam the electrons shake in every direction that is sideways to the beam. Make two of them out of all these: one square to the plane that holds the Sun, the air and you, and one in that plane. The first is always across your line of sight, wherever you stand. You always get all of it, 1.",
      "The second one leans toward you, the more you look at the beam from the side. If a is the angle between the Sun and the place where you look, you get the share cos a of its field, and cos² a of its light. At 0° that is 1, at 60° it is 0.25, at 90° nothing, and at 180° it is 1 again.",
      "Polarized means that one kind is ahead. So take the difference and divide by the sum: (1 − cos² a)/(1 + cos² a). At 60° that is 0.75/1.25 = 0.6.",
    ],
    see: {
      demo: { plot: "skypolar" },
      guess: "At 90° from the Sun the light is all of one kind. How strongly is it polarized halfway there, at 45°: half, more than half, or less? Move the slider and read it off.",
      saw: "At 45° it is only 33 percent. At 60° it is 60 percent, and at 90° it is 100. Beyond that it falls again in the same way, and straight opposite to the Sun it is 0.",
    },
    plan: [
      "Find the angle a between the Sun and the place where you look. It is the angle between the sunbeam and your line of sight.",
      "One kind has the brightness 1, the other cos² a.",
      "Polarized share: the difference divided by the sum.",
      "Backward: cos² a = (1 − share)/(1 + share).",
    ],
    say: {
      ask: "The Sun's light is not polarized. Why is the blue sky?",
      points: ["Sunlight shakes the electrons of the air in all directions sideways to the beam", "Some of these point toward you when you look from the side", "A charge sends no light along the line of its shaking", "So one kind of shaking is missing in the light that reaches you"],
      model: "Sunlight shakes the electrons in the air in every direction across the beam. When I look at the beam from the side, some of that shaking is across my line of sight, and I see its light. The rest is straight toward me and away from me, and a charge sends nothing along that line. So one kind of shaking is missing, and what reaches me shakes along one line only.",
    },
    step: "Half of it never reaches you",
    before: { lesson: "scattering", what: "why the sky shines at all, and why a charge sends nothing along its line of shaking" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const high = r.pick([10, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 48, 50, 52, 55, 58, 60, 65, 70]), way = r.pick(high > 50 ? [["south", "north"]] as const : [["west", "east"], ["east", "west"], ["south", "north"]] as const), time = way[0] === "west" ? "in the afternoon" : way[0] === "east" ? "in the morning" : "at noon", who = r.pick(PEOPLE);
          return {
            question: `It is a clear day. ${capital(time)} the Sun stands ${high}° above the horizon in the ${way[0]}. ${who} looks from the Sun up over the top of the sky and down toward the ${way[1]}. How high above the ${way[1]}ern horizon is the light most strongly polarized?`,
            right: { value: 90 - high, why: `It must be 90° from the Sun. From the ${way[0]}ern horizon that is ${high}° + 90° = ${high + 90}°, and so 180° − ${high + 90}° = ${90 - high}° above the ${way[1]}ern one.` },
            wrong: [
              { value: high, why: `That is as high as the Sun, on the other side. From there to the Sun it is ${180 - 2 * high}°, and not 90°.`, mistake: "near-the-sun", work: [`The Sun is ${high}° high, so the other place is ${high}° high too.`] },
              { value: 90, why: "Straight overhead is right only when the Sun is at the horizon. What counts is the angle from the Sun.", mistake: "wrong-rule", work: [`From the Sun to the top it is only 90° − ${high}° = ${90 - high}°.`] },
              { value: 90 + high, why: `That is the angle counted from the ${way[0]}ern horizon. The question counts from the ${way[1]}ern one.`, mistake: "other-line", work: [`${high}° + 90° = ${high + 90}°`] },
            ],
            typed: { unit: "°", hint: "The place must be 90° from the Sun. The whole way from one horizon to the other is 180°." },
            solution: ["Scattered light is most strongly polarized where you look at a right angle to the sunbeam, 90° from the Sun.", `Go up from the ${way[0]}ern horizon: ${high}° to the Sun and 90° more make ${high + 90}°.`, `The whole arc has 180°. So ${180 - high - 90}° are left down to the ${way[1]}ern horizon.`],
            sense: high > 45 ? "The Sun is high, so the band lies low on the other side." : "The Sun is low, so the band lies high in the sky.",
            // Another way: scan the arc and take the place where the two kinds differ most.
            proof: () => { let best = 0, where = 0; for (let h = 1; h < 180 - high; h++) { const [p, q] = skyLight(180 - high - h), share = (p - q) / (p + q); if (share > best + 1e-9) { best = share; where = h; } } return where; },
          };
        }
        const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]), share = 100 * cos(a) ** 2;
        const [beam] = r.pick([["Sunlight passes through a small cloud of very fine smoke and is"], ["A white beam passes through water with a few drops of milk and is"], ["Sunlight passes through clean air and is"], ["X-rays pass through a small block of carbon and are"]] as const);
        return {
          question: `${beam} scattered there. You look at a spot whose direction is ${a}° away from the direction of the source. The kind of shaking that goes across the plane of source, spot and you counts as 100. How bright is the kind that lies in this plane?`,
          right: { value: share, why: `Of this shaking only the share cos ${a}° = ${num(cos(a))} is sideways to your line of sight. Its light goes as the square: ${num(share)}.` },
          wrong: [
            { value: Math.abs(100 * cos(a)), why: "That is the share of the field. The light goes as the square.", mistake: "field-for-brightness", work: [`cos ${a}° = ${num(cos(a))}`] },
            { value: 100 * sin(a) ** 2, why: "That is the part of the shaking along your line of sight, and it sends you nothing.", mistake: "other-line", work: [`sin² ${a}° = ${num(sin(a) ** 2)}`] },
            { value: 100 * Math.abs(1 - a / 90), why: "It does not change evenly with the angle. It goes as the square of the cosine.", mistake: "grows-evenly", work: [a < 90 ? `1 − ${a}/90 = ${num(1 - a / 90)}` : `${a}/90 − 1 = ${num(a / 90 - 1)}`] },
          ],
          typed: { unit: "", hint: "At 0° you see all of this shaking, at 90° nothing. Which function does that? Then square." },
          solution: ["This shaking is square to the beam and lies in the plane of source, spot and you.", `Turned away by ${a}°, only the share cos ${a}° = ${num(cos(a), 4)} of it is sideways to your line of sight.${a > 90 ? " (The minus sign only says that you see it from behind.)" : ""}`, `The light goes as the square: ${num(Math.abs(cos(a)), 4)}² = ${num(share / 100)}. Compared with 100 that is ${num(share)}.`],
          sense: share < 34 ? "This is not far from a right angle to the beam, so only little of this kind is left." : share > 66 ? "This is close to the line of the beam, so most of this kind is still there." : "This is about halfway between the line of the beam and a right angle to it.",
          proof: () => { const [p, q] = skyLight(a); return (100 * q) / p; },
        };
      }
      if (level === 2) {
        const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]), c = cos(a) ** 2, share = (100 * (1 - c)) / (1 + c), near = a < 90 ? a : 180 - a;
        const story = r.pick([`On a clear day you look at a place in the sky ${a}° away from the Sun.`, `A white beam goes through water with a few drops of milk. You look at the beam at an angle of ${a}° from the direction of the lamp.`, `A pilot high above the clouds looks at a place in the sky ${a}° away from the Sun.`]);
        return {
          question: `${story} If the light is scattered only once, what percent of it is polarized?`,
          right: { value: share, why: `The two kinds have 1 and cos² ${a}° = ${num(c, 4)}. The difference divided by the sum is ${num(1 - c, 4)}/${num(1 + c, 4)} = ${num(share / 100)}.` },
          wrong: [
            { value: 100 * (1 - c), why: "You compared the difference with the stronger kind alone. It has to be compared with all of the light.", mistake: "one-part-only", work: [`1 − ${num(c, 4)} = ${num(1 - c)}`] },
            { value: (100 * (1 - cos(near))) / (1 + cos(near)), why: "The cosine is the share of the field. The light takes its square.", mistake: "field-for-brightness", work: [`(1 − ${num(cos(near), 4)})/(1 + ${num(cos(near), 4)}) = ${num((1 - cos(near)) / (1 + cos(near)))}`] },
            { value: 100 * c, why: "That is the brightness of the weaker kind. It says how much of it is still there, and not how much the other one is ahead.", mistake: "next-door", work: [`cos² ${a}° = ${num(c)}`] },
            { value: (100 * near) / 90, why: "The polarization does not grow evenly up to 90°.", mistake: "grows-evenly", work: [`${near}/90 = ${num(near / 90)}`] },
          ],
          typed: { unit: "%", hint: "How bright is each of the two kinds? How far is the one ahead, compared with both together?" },
          solution: ["The kind that shakes across the plane of the light source, the spot and you comes through whole: 1.", `The kind in the plane has the share cos ${a}° = ${num(cos(a), 4)} of its field, and ${num(c, 4)} of its light.`, `The first is ahead by 1 − ${num(c, 4)} = ${num(1 - c, 4)}. Together they have 1 + ${num(c, 4)} = ${num(1 + c, 4)}.`, `${num(1 - c, 4)}/${num(1 + c, 4)} = ${num(share / 100)}, so ${num(share)} percent.`],
          sense: near > 65 ? "Close to 90° nearly all of it is polarized." : near < 35 ? "Close to the line of the beam there is only little." : "It lies between nothing, along the beam, and everything, square to it.",
          proof: () => { const [p, q] = skyLight(a); return (100 * (p - q)) / (p + q); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = (1 - p / 100) / (1 + p / 100), a = Math.acos(Math.sqrt(c)) / DEG;
        const where = r.pick(["in a clear sky", "in the sky over a high mountain", "in the clean sky over the open sea"]);
        return {
          question: `How many degrees from the Sun do you have to look ${where}, to find light that is ${p} percent polarized? Take the place on the Sun's side of the right angle, and light that is scattered only once.`,
          right: { value: a, why: `From (1 − c)/(1 + c) = ${num(p / 100)} comes c = cos² a = ${num(c)}. So cos a = ${num(Math.sqrt(c))} and a = ${num(a)}°.` },
          wrong: [
            { value: Math.acos(c) / DEG, why: `${num(c)} is the square of the cosine. Take the root before you look for the angle.`, mistake: "field-for-brightness", work: [`cos a = ${num(c)}`, `a = ${num(Math.acos(c) / DEG)}°`] },
            { value: Math.acos(Math.sqrt(1 - p / 100)) / DEG, why: "You set 1 − cos² a equal to the share. But the difference has to be divided by all of the light, 1 + cos² a.", mistake: "one-part-only", work: [`cos² a = 1 − ${num(p / 100)} = ${num(1 - p / 100)}`, `a = ${num(Math.acos(Math.sqrt(1 - p / 100)) / DEG)}°`] },
            { value: 0.9 * p, why: "The polarization does not grow evenly from 0° to 90°.", mistake: "grows-evenly", work: [`${num(p / 100)} × 90° = ${num(0.9 * p)}°`] },
            { value: 90 - a, why: "That is the angle from the best place. The question counts from the Sun.", mistake: "other-line", work: [`90° − ${num(a)}° = ${num(90 - a)}°`] },
          ],
          typed: { unit: "°", hint: "Call cos² a by a short name, c. For which c is (1 − c)/(1 + c) the share you want?" },
          solution: [`The two kinds have 1 and c = cos² a. The polarized share is (1 − c)/(1 + c) = ${num(p / 100)}.`, `Multiply out: 1 − c = ${num(p / 100)} + ${num(p / 100)} c. So c = (1 − ${num(p / 100)})/(1 + ${num(p / 100)}) = ${num(c, 4)}.`, `cos a = √${num(c, 4)} = ${num(Math.sqrt(c), 4)}.`, `The angle with this cosine is ${num(a)}°.`],
          sense: "At 45° it is only 33 percent. Most of the polarization comes in the last stretch before the right angle.",
          proof: () => { let x = 0; for (;;) { const [u, v] = skyLight(x); if ((u - v) / (u + v) >= p / 100) return x; x += 0.02; } },
        };
      }
      if (kind === 1) {
        const a = 5 * r.pick([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18]), c = a === 90 ? 0 : cos(a) ** 2, mixed = r.pick([10, 15, 20, 25, 30, 40, 50]), pure = (1 - c) / (1 + c), share = 100 * pure * (1 - mixed / 100);
        return {
          question: `In the real sky some light is scattered more than once and arrives as a jumble. ${a}° away from the Sun ${mixed} percent of the light is such a jumble, and the rest has been scattered once. How strongly is all of it together polarized, in percent?`,
          right: { value: share, why: `Scattered once, it would be ${num(100 * pure, 4)} percent. Only ${100 - mixed} percent of the light is of that kind: ${num(100 * pure, 4)} × ${num(1 - mixed / 100)} = ${num(share)} percent.` },
          wrong: [
            { value: 100 * pure, why: "That is right for light that is scattered only once. The jumble is in the total as well, and it brings nothing.", mistake: "one-part-only", work: [a === 90 ? "(1 − 0)/(1 + 0) = 1" : `(1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num(pure)}`] },
            { value: 100 * pure - mixed, why: "You subtracted percent of one thing from percent of another. The jumble takes its share of the light, so it multiplies.", mistake: "wrong-rule", work: [`${num(100 * pure, 4)} − ${mixed} = ${num(100 * pure - mixed)}`] },
            { value: 100 * (1 - c) * (1 - mixed / 100), why: "You did not divide by 1 + cos² a. The difference has to be compared with both kinds together.", mistake: "one-part-only", work: [`${num(1 - c, 4)} × ${num(1 - mixed / 100)} = ${num((1 - c) * (1 - mixed / 100))}`] },
          ].filter((w) => w.value > 0.5),
          typed: { unit: "%", hint: "First the light that is scattered once. Then ask which part of all the light it is." },
          solution: [a === 90 ? "At 90° light that is scattered once is polarized completely: (1 − 0)/(1 + 0) = 1." : `Scattered once, the two kinds have 1 and cos² ${a}° = ${num(c, 4)}. So the share is (1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num(pure, 4)}.`, "In the jumble neither kind is ahead. It adds light, but no difference.", `So only ${100 - mixed} percent of the light brings a difference: ${num(pure, 4)} × ${num(1 - mixed / 100)} = ${num(share / 100)}, or ${num(share)} percent.`],
          sense: "This is why the real sky reaches only about 80 percent at its best place.",
          // Another way: count 1,000 parts of light, kind by kind.
          proof: () => { const [p, q] = skyLight(a), once = 1000 - 10 * mixed, one = (once * p) / (p + q) + 5 * mixed, two = (once * q) / (p + q) + 5 * mixed; return (100 * (one - two)) / (one + two); },
        };
      }
      const a = 5 * r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 22, 23, 24, 25, 26, 27, 28, 29, 30]), c = cos(a) ** 2, best = r.chance(0.5), left = (100 * (best ? 1 : c)) / (1 + c);
      return {
        question: `You look at a clear sky ${a}° away from the Sun, through a polarizing filter, and turn it until the sky is as ${best ? "bright" : "dark"} as it gets. What percent of the light comes through the filter then? Take light that is scattered only once.`,
        right: { value: left, why: `The two kinds have 1 and cos² ${a}° = ${num(c, 4)}. The filter passes only the ${best ? "first" : "second"}: ${num(best ? 1 : c, 4)}/${num(1 + c, 4)} = ${num(left / 100)}.` },
        wrong: [
          best ? { value: 100, why: "A filter passes everything only if all of the light shakes along it. Here the other kind is stopped.", mistake: "one-part-only", work: ["1/1 = 1"] } : { value: 100 * c, why: "That compares the weak kind with the strong one. The question asks for its share of all the light.", mistake: "one-part-only", work: [`cos² ${a}° = ${num(c)}`] },
          { value: 50, why: "That is so for a jumble. This light has been scattered, and the two kinds are not equally strong.", mistake: "all-light-alike", work: ["Half of everything"] },
          { value: (100 * (best ? c : 1)) / (1 + c), why: `That is the ${best ? "darkest" : "brightest"} position, a quarter turn away.`, mistake: "other-line", work: [`${num(best ? c : 1, 4)}/${num(1 + c, 4)} = ${num((best ? c : 1) / (1 + c))}`] },
          { value: (100 * (1 - c)) / (1 + c), why: "That is the polarized share, the difference of the two kinds. The filter passes one whole kind.", mistake: "next-door", work: [`(1 − ${num(c, 4)})/(1 + ${num(c, 4)}) = ${num((1 - c) / (1 + c))}`] },
        ],
        typed: { unit: "%", hint: "How bright are the two kinds? Which one does the filter pass in this position?" },
        solution: [`The light has two kinds. The one across the plane of Sun, air and you has 1, the other cos² ${a}° = ${num(c, 4)}.`, `Together that is ${num(1 + c, 4)}.`, `At its ${best ? "brightest" : "darkest"} the filter is lined up with the ${best ? "stronger" : "weaker"} kind and stops the other one.`, `${num(best ? 1 : c, 4)}/${num(1 + c, 4)} = ${num(left / 100)}, or ${num(left)} percent.`],
        sense: best ? "It has to be between 50, for a jumble, and 100, at a right angle to the Sun." : "It has to be between 0, at a right angle to the Sun, and 50, for a jumble.",
        proof: () => { const [p, q] = skyLight(a), at = (f: number) => (p * arrowThrough(90, [f]) + q * arrowThrough(0, [f])) / (p + q); let out = at(0); for (let f = 1; f < 180; f++) out = best ? Math.max(out, at(f)) : Math.min(out, at(f)); return 100 * out; },
      };
    },
  },
  {
    id: "falling-behind", name: "One part falls behind",
    spot: "A crystal, a plastic film or sticky tape has two indexes n₁ and n₂. You are asked for a delay, a thickness, a wave plate, or what comes out between two filters.",
    teach: [
      "Two friends walk side by side through a park. On the gravel path one walks 5 km/h and the other only a little less. When they come out at the far gate and walk on at the same speed, one is a few steps behind, and stays a few steps behind. How far? That depends on the length of the park and on the small difference between the two.",
      "For light the park is the sheet, and the two friends are the two shakings. With the indexes n₁ and n₂ the one falls behind by (n₁ − n₂) d. If the indexes differ by 0.01, that is one nanometer for every 100 nm of sheet.",
      "What this does depends on the wave. Compare the delay with the wavelength: a quarter of a wave makes a circle out of a slanted line, half a wave turns the line to the other slant, a whole wave does nothing you could see.",
      "Put the sheet between two crossed filters, and the delay becomes light or dark. Half a wave: all of it gets through. A whole wave: nothing. The same delay is half a wave for one color and a whole one for another, and so clear tape shines in colors.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "Think of a sheet that you make thicker and thicker, so that the delay grows from 0° to 360°. How often will the light come out as a straight line on the way? And how often as a circle?",
      saw: "It is a line at 0°, on the other slant at 180°, and at 360° the old line again. In between it is a circle twice, at 90° and at 270°. A whole wave of delay looks like none.",
    },
    plan: [
      "Delay = (n₁ − n₂) × thickness. Keep both in nanometers.",
      "Divide by the wavelength: that is the number of waves. Whole waves do nothing.",
      "What is left over? A quarter makes a circle, a half turns the slant by 90°.",
      "For a thickness, turn it around: the delay you want, divided by n₁ − n₂.",
      "Between filters: with crossed ones half a wave is bright and a whole wave dark. With lined-up ones it is the other way around.",
    ],
    say: {
      ask: "Clear sticky tape shows bright colors between two crossed filters. Where do they come from?",
      points: ["The tape has two speeds, so one part of the light comes out late", "The delay in nanometers is the same for all colors", "For one color it is half a wave, and the light is turned and gets through", "For another it is a whole wave, and the light is blocked"],
      model: "The tape has two speeds for the two shakings, so one of them comes out a bit late, by the same distance for every color. For a color whose waves are just twice as long as this delay, the shaking is turned by 90 degrees, and it gets through the second filter. For a color for which it is just a whole wave, nothing has changed, and the filter stops it. So some colors are missing, and the rest looks colored.",
    },
    step: "How far behind?",
    before: { lesson: "refractive-index", what: "why light takes longer in glass, and what the index has to do with it" },
    make: (r, level): Made | null => {
      const [stuff, dn] = r.pick([["quartz", 0.009], ["mica", 0.005], ["gypsum", 0.01], ["ice", 0.0014], ["a stretched plastic film", 0.004], ["a stretched plastic film", 0.006], ["a stretched plastic film", 0.01], ["sticky tape", 0.009], ["cellophane", 0.008]] as const), sheet = /^a |tape|cellophane/.test(stuff) ? capital(stuff) : `A plate of ${stuff}`;
      if (level === 1) {
        const mm = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 200]), d = mm * 1000, late = dn * d, kind = r.int(0, 1);
        if (late < 20 || late > 2500) return null;
        if (kind === 0) return {
          question: `${sheet} is ${mm} thousandths of a millimeter thick, and that is ${num(d)} nm. For its two directions of shaking the indexes differ by ${dn}. How many nanometers does one part of the light fall behind the other?`,
          right: { value: late, why: `Each nanometer of the sheet puts one part back by ${dn} nm: ${dn} × ${num(d)} = ${num(late)} nm.` },
          wrong: [
            { value: d / dn, why: "You divided. But a larger difference of the indexes must give a longer delay.", mistake: "upside-down", work: [`${num(d)}/${dn} = ${num(d / dn)} nm`] },
            { value: d, why: "That is the thickness. Both parts go through all of it. Only the small difference between them is the delay.", mistake: "thickness-for-delay", work: [`The sheet is ${num(d)} nm thick.`] },
            { value: dn * mm, why: `You used the ${mm}, which are thousandths of a millimeter. For nanometers it takes 1,000 times as many.`, mistake: "lost-units", work: [`${dn} × ${mm} = ${num(dn * mm)}`] },
          ],
          typed: { unit: "nm", hint: "How much delay does each nanometer of the sheet give?" },
          solution: ["With the index n light needs n times as long as through empty space. So the two parts need n₁ d/c and n₂ d/c.", "The difference in time, times c, is the distance by which one falls behind: (n₁ − n₂) d.", `${dn} × ${num(d)} nm = ${num(late)} nm.`],
          sense: `A wave of green light is about 550 nm long. So this is ${late < 400 ? "only a part of a wave" : late < 800 ? "about one wave" : late < 1200 ? "about two waves" : "a few waves"}.`,
          // Another way: send both through in thin layers and compare how many waves of 500 nm each one makes.
          proof: () => { let fast = 0, slow = 0; for (let i = 0; i < 1000; i++) { fast += (1.5 * d) / 1000 / 500; slow += ((1.5 + dn) * d) / 1000 / 500; } return (slow - fast) * 500; },
        };
        const wave = r.pick([400, 450, 500, 550, 589, 600, 650, 700]), delay = r.pick([50, 75, 100, 125, 150, 200, 225, 250, 300, 325, 350]), deg = (360 * delay) / wave;
        if (delay >= wave) return null;
        return {
          question: `Behind a clear sheet one part of the light is ${delay} nm behind the other. The light has a wavelength of ${wave} nm. How many degrees of a cycle is this delay?`,
          right: { value: deg, why: `It is ${delay}/${wave} = ${num(delay / wave, 4)} of a wave, and a whole wave is 360°.` },
          wrong: [
            { value: (180 * delay) / wave, why: "A whole wave is a whole cycle, and that is 360°, not 180°.", mistake: "one-part-only", work: [`180° × ${num(delay / wave, 4)} = ${num((180 * delay) / wave)}°`] },
            { value: (360 * wave) / delay, why: "Turned over. A small delay must be a small part of the cycle.", mistake: "upside-down", work: [`360° × ${wave}/${delay} = ${num((360 * wave) / delay)}°`] },
            { value: (2 * Math.PI * delay) / wave, why: "That is the delay in radians. The question asks for degrees.", mistake: "lost-units", work: [`2π × ${num(delay / wave, 4)} = ${num((2 * Math.PI * delay) / wave)}`] },
          ],
          typed: { unit: "°", hint: "Which share of one wave is it? One whole wave is one whole cycle, 360°." },
          solution: [`One wavelength behind is one whole cycle behind, 360°.`, `${delay} nm are ${delay}/${wave} = ${num(delay / wave, 4)} of a wave.`, `${num(delay / wave, 4)} × 360° = ${num(deg)}°.`],
          sense: Math.abs(deg - 90) < 5 || Math.abs(deg - 270) < 5 ? `That is about ${deg < 180 ? "a quarter" : "three quarters"} of a cycle. Two equal shakings come out circular.` : Math.abs(deg - 180) < 8 ? "That is about half a cycle. The light comes out as a line on the other slant." : "It is neither a quarter nor a half, so two equal shakings come out as an ellipse.",
          // Another way: walk along one wave in steps of a degree until the delay is reached.
          proof: () => { let way = 0, turned = 0; while (way < delay) { way += wave / 36000; turned += 0.01; } return turned; },
        };
      }
      if (level === 2) {
        const wave = r.pick([400, 450, 500, 532, 550, 589, 600, 633, 650, 700]), quarter = r.chance(0.5), late = wave / (quarter ? 4 : 2), d = late / dn / 1000;
        if (r.chance(0.65)) return {
          question: `You want a ${quarter ? "quarter" : "half"}-wave plate for light of ${wave} nm, made of ${stuff}. The two indexes differ by ${dn}. How thick must it be? Answer in thousandths of a millimeter (1,000 nm).`,
          right: { value: d, why: `One part has to be ${num(late)} nm behind. Each nanometer gives ${dn} nm, so it takes ${num(late)}/${dn} = ${num(d * 1000, 4)} nm.` },
          wrong: [
            { value: late / 1000, why: "That is the delay. The sheet itself must be much thicker, because the two parts differ only a little.", mistake: "thickness-for-delay", work: [`${wave}/${quarter ? 4 : 2} = ${num(late)} nm`] },
            { value: quarter ? d * 2 : d / 2, why: `That is a ${quarter ? "half" : "quarter"}-wave plate. ${quarter ? "A quarter of a wave is wanted here." : "Here it must be half a wave."}`, mistake: "next-door", work: [`${wave}/${quarter ? 2 : 4} = ${num(quarter ? late * 2 : late / 2)} nm`, `${num(quarter ? late * 2 : late / 2)}/${dn} = ${num((quarter ? d * 2 : d / 2) * 1000, 4)} nm`] },
            { value: d * 1000, why: "That is in nanometers. The question asks for thousandths of a millimeter.", mistake: "lost-units", work: [`${num(late)}/${dn} = ${num(d * 1000, 4)} nm`] },
            { value: quarter ? d * 4 : d * 2, why: "With a whole wave of delay the light comes out as it went in. The plate would do nothing.", mistake: "more-is-more", work: [`${wave}/${dn} = ${num(wave / dn, 4)} nm`] },
          ],
          typed: { unit: "thousandths of a mm", hint: `How many nanometers must one part be late? And how much delay does each nanometer of the plate give?` },
          solution: [`${quarter ? "A quarter of a wave" : "Half a wave"} is ${wave}/${quarter ? 4 : 2} = ${num(late)} nm. That is how late the one part must be.`, `The delay is (n₁ − n₂) d, so each nanometer of the plate gives ${dn} nm.`, `d = ${num(late)}/${dn} = ${num(d * 1000, 4)} nm.`, `That is ${num(d)} thousandths of a millimeter.`],
          sense: d < 100 ? "A hair is about 70 thousandths of a millimeter thick. Such plates are thin, but they can be made." : `A plate of ${num(d / 1000)} mm is easy to handle, and that is an advantage of a small difference.`,
          proof: () => { let thick = 0, behind = 0; const step = late / dn / 5000; while (behind < late) { thick += step; behind += (1.5 + dn) * step - 1.5 * step; } return thick / 1000; },
        };
        const mm = r.pick([20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), waves = (dn * mm * 1000) / wave;
        if (waves < 0.15 || waves > 4) return null;
        return {
          question: `${sheet} is ${mm} thousandths of a millimeter thick, and its two indexes differ by ${dn}. Light of ${wave} nm goes through. How many waves does one part fall behind the other?`,
          right: { value: waves, why: `The delay is ${dn} × ${num(mm * 1000)} nm = ${num(dn * mm * 1000)} nm. Divided by ${wave} nm that is ${num(waves)} waves.` },
          wrong: [
            { value: (mm * 1000) / wave, why: "You divided the thickness by the wavelength. One part does not fall behind by the whole thickness.", mistake: "thickness-for-delay", work: [`${num(mm * 1000)}/${wave} = ${num((mm * 1000) / wave)}`] },
            { value: 1 / waves, why: "Turned over. A thicker sheet must give more waves of delay.", mistake: "upside-down", work: [`${wave}/${num(dn * mm * 1000)} = ${num(1 / waves)}`] },
            { value: waves / 1000, why: `A power of ten got lost. ${mm} thousandths of a millimeter are ${num(mm * 1000)} nm.`, mistake: "lost-units", work: [`${dn} × ${mm}/${wave} = ${num(waves / 1000)}`] },
            { value: dn * mm * 1000, why: "That is the delay in nanometers. The question asks how many waves that is.", mistake: "next-door", work: [`${dn} × ${num(mm * 1000)} = ${num(dn * mm * 1000)} nm`] },
          ],
          typed: { unit: "waves", hint: "First the delay in nanometers. Then ask how many times one wavelength fits into it." },
          solution: [`${mm} thousandths of a millimeter are ${num(mm * 1000)} nm.`, `The delay is (n₁ − n₂) d = ${dn} × ${num(mm * 1000)} = ${num(dn * mm * 1000)} nm.`, `One wave is ${wave} nm long: ${num(dn * mm * 1000)}/${wave} = ${num(waves)} waves.`],
          sense: Math.abs(waves - Math.round(waves)) < 0.06 && waves > 0.5 ? "That is nearly a whole number, so for this color the sheet does almost nothing." : "Only what is left over after the whole waves changes the light.",
          proof: () => { let slow = 0, fast = 0; for (let i = 0; i < 1000; i++) { slow += ((1.5 + dn) * mm) / wave; fast += (1.5 * mm) / wave; } return slow - fast; },
        };
      }
      const crossed = r.chance(0.6);
      if (r.chance(0.5)) {
        const wave = r.pick([400, 450, 500, 550, 600, 650, 700]), late = r.pick([50, 75, 100, 125, 150, 200, 225, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900]), deg = (360 * late) / wave, turnedShare = sin(deg / 2) ** 2, share = crossed ? turnedShare : 1 - turnedShare, over = deg % 360, whole = over < deg - 0.01;
        if (share < 0.06 || share > 0.94) return null;
        return {
          question: `Two filters are ${crossed ? "crossed" : "lined up"}. Between them lies a clear sheet with its molecules at 45° to the first one. Light of ${wave} nm goes through, and the sheet puts one part of it ${late} nm behind the other. What percent of the light that comes out of the first filter gets through the second?`,
          right: { value: 100 * share, why: `The delay is ${late}/${wave} × 360° = ${inDegrees(deg)}°${whole ? `, and without the whole wave ${inDegrees(over)}°` : ""}. The shaking along the old slant then has the share cos² ${inDegrees(over / 2)}° of the light and the one along the other slant sin² ${inDegrees(over / 2)}°. The ${crossed ? "crossed" : "lined-up"} filter passes ${num(100 * share)} percent.` },
          wrong: [
            { value: 100 * (1 - share), why: `That is what a ${crossed ? "lined-up" : "crossed"} filter would pass. Test it without a delay: ${crossed ? "crossed filters are dark then" : "lined-up filters pass everything then"}.`, mistake: "other-line", work: [`${crossed ? "cos²" : "sin²"} ${inDegrees(over / 2)}° = ${num(1 - share)}`] },
            { value: crossed ? 0 : 100, why: crossed ? "Without the sheet it would be dark. But the sheet has changed the light, and a part of it now shakes along the second filter." : "Without the sheet all of it would get through. But the sheet has changed the light.", mistake: "one-part-only", work: [crossed ? "Crossed filters stop everything." : "Lined-up filters pass everything."] },
            { value: 100 * tidy(crossed ? sin(deg) ** 2 : cos(deg) ** 2), why: "The whole delay went into the square. Half of it belongs there: with 180° of delay, sin² 90° = 1, and all of the light has changed its slant.", mistake: "wrong-rule", work: [`${crossed ? "sin²" : "cos²"} ${inDegrees(over)}° = ${num(tidy(crossed ? sin(deg) ** 2 : cos(deg) ** 2))}`] },
            ...(deg < 180 ? [{ value: crossed ? (100 * deg) / 180 : 100 - (100 * deg) / 180, why: "It does not go evenly from dark to bright while the delay grows.", mistake: "grows-evenly", work: [`${num(deg, 4)}/180 = ${num(deg / 180)}`] }] : []),
          ],
          typed: { unit: "%", hint: "Turn the delay into degrees. Without a delay nothing has changed its slant, and with 180° all of it has. In between the share is sin² of half the delay." },
          solution: [`${late} nm are ${late}/${wave} = ${num(late / wave, 4)} waves, or ${inDegrees(deg)}°.${whole ? ` Without the whole wave ${inDegrees(over)}° are left over.` : ""}`, "Behind the sheet are two equal shakings with this delay. Split each of them once more, along the old slant and along the other one.", "Along the other slant each brings half of the field, one with a plus and one with a minus. Draw them as two arrows of length ½ with the angle φ between them. Their tips are sin(φ/2) apart, so sin²(φ/2) of the light is there, and the rest, cos²(φ/2), along the old slant.", `sin² ${inDegrees(over / 2)}° = ${num(turnedShare, 4)}, and that is what crossed filters pass.${crossed ? "" : ` Lined-up ones pass the rest, 1 − ${num(turnedShare, 4)} = ${num(share, 4)}.`}`, `So it is ${num(100 * share)} percent.`],
          sense: Math.abs(share - 0.5) < 0.02 ? "It is just half: the light behind the sheet is circular." : "With other wavelengths the same sheet gives other shares, and that makes the colors.",
          // The molecules lie along x and y. The first filter is at 45°, and the second one there too or at 135°.
          proof: () => 100 * behindFilter(deg, crossed ? 135 : 45),
        };
      }
      const late = crossed ? r.pick([410, 440, 460, 480, 500, 520, 560, 580, 600, 620, 640, 660, 680, 920, 960, 1000, 1040, 1080, 1100, 1120, 1160, 1180]) : r.pick([630, 660, 690, 720, 750, 780, 810, 840, 870, 900, 930, 960, 990]);
      const count = crossed ? (late < 700 ? 1 : 2) : 1.5, wave = late / count, layers = r.pick([1, 2, 3, 4]), one = late / layers;
      if (!Number.isInteger(one * 2)) return null;
      const tape = r.pick(["sticky tape", "clear film", "cellophane"]);
      return {
        question: `Between two filters that are ${crossed ? "crossed" : "lined up"} ${layers === 1 ? `lies one layer` : `lie ${layers} layers`} of ${tape} on a slant of 45°. ${layers === 1 ? "It puts" : "Each one puts"} one part of the light ${num(one)} nm behind. Which wavelength between 400 and 700 nm is completely missing in the light that comes out?`,
        right: { value: wave, why: `Together the delay is ${num(late)} nm. ${crossed ? "Crossed filters stop the light that comes out unchanged, and that takes whole waves" : "Lined-up filters stop the light that is turned by 90°, and that takes half a wave more than whole ones"}: ${num(late)}/${count} = ${num(wave)} nm.` },
        wrong: [
          { value: crossed ? late / (count === 1 ? 0.5 : 1.5) : late, why: crossed ? `For this one the delay is ${count === 1 ? "half a wave" : "one and a half waves"}. It is turned by 90° and gets through crossed filters.` : "For this one the delay is a whole wave. It comes out unchanged and gets through lined-up filters.", mistake: "other-line", work: [`${num(late)}/${crossed ? (count === 1 ? 0.5 : 1.5) : 1} = ${num(crossed ? late / (count === 1 ? 0.5 : 1.5) : late)} nm`] },
          ...(layers > 1 ? [{ value: one / count, why: `You counted only one layer. There are ${layers}, and their delays add up.`, mistake: "one-part-only", work: [`${num(one)}/${count} = ${num(one / count)} nm`] }] : []),
          crossed ? { value: late * 2, why: "For this one the delay is half a wave, so it gets through crossed filters. And it is far outside of the visible colors.", mistake: "other-line", work: [`${num(late)}/0.5 = ${num(late * 2)} nm`] }
            : { value: late / 2, why: "For this one the delay is two whole waves. It comes out unchanged and gets through lined-up filters.", mistake: "other-line", work: [`${num(late)}/2 = ${num(late / 2)} nm`] },
          ...(crossed && count === 2 ? [{ value: late, why: "For this wavelength the delay is one whole wave, and it is stopped as well. But it is infrared. Go on to two waves.", mistake: "more-is-more", work: [`${num(late)}/1 = ${num(late)} nm`] }] : []),
        ],
        typed: { unit: "nm", hint: `Which delay leaves the light in the state that the second filter stops: whole waves, or half a wave more? Then try how many of them fit.` },
        solution: [
          `The delays add up: ${layers === 1 ? `there is one layer with ${num(late)} nm` : `${layers} × ${num(one)} = ${num(late)} nm`}.`,
          crossed ? "Crossed filters stop light that comes out as it went in. That is so when the delay is a whole number of waves." : "Lined-up filters stop light that has been turned by 90°. That is so when the delay is half a wave, one and a half, two and a half, and so on.",
          crossed ? (count === 1 ? `One wave: ${num(late)} nm. Two waves would be ${num(late / 2)} nm, below 400.` : `One wave would be ${num(late)} nm, above 700. Two waves: ${num(late)}/2 = ${num(wave)} nm. Three would be ${num(late / 3)} nm, below 400.`) : `Half a wave would be ${num(late * 2)} nm, above 700. One and a half: ${num(late)}/1.5 = ${num(wave)} nm. Two and a half would be ${num(late / 2.5)} nm, below 400.`,
          `So ${num(wave)} nm is missing.`,
        ],
        sense: `Without ${wave < 490 ? "blue" : wave < 580 ? "green" : wave < 610 ? "yellow and orange" : "red"} the light is no longer white. That is how the tape gets its color.`,
        // Another way: send every color through and look for the darkest one.
        proof: () => { let least = 9, dark = 0; for (let w = 400; w <= 700; w += 0.5) { const x = behindFilter((360 * late) / w, crossed ? 135 : 45); if (x < least) { least = x; dark = w; } } return dark; },
      };
    },
  },
  {
    id: "handed-turn", name: "Handed molecules turn the light", concept: true,
    spot: "Sugar water, syrup or some other liquid turns the line of the shaking, and you are asked which way, how far, or why a liquid can do that at all.",
    teach: [
      "Throw a box of right-handed gloves on the floor. They lie every which way, and still every one of them is a right glove. No tumbling makes a left one out of it. A sugar molecule is such a thing. That is why a liquid can have a hand, though its molecules point in all directions.",
      "Each molecule the light passes tilts its line by a tiny bit, always to the same side. So the tilts add up. Twice as many molecules on the way give twice the angle, whether the tube is twice as long or the solution twice as strong.",
      "For a strong sugar solution, half a gram in each cubic centimeter, it is 3.3° for every centimeter with yellow light. Blue light is turned more than twice as far as red.",
      "You can also say it with two circles. Linear light is a right-turning and a left-turning circle together. In a handed liquid one of them is a little slower. If it comes out late by some angle, the line has turned by half of that.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "The two sides of a handed molecule send opposite waves, and one of them comes a tiny bit late. Set the shift to 180°, and the two cancel. Now set it to 190°. Is a rest left over, and where does it have its peaks: where the two waves have theirs, or where they pass zero?",
      saw: "A small wave is left, about 0.17 high. It has its peaks where the two large ones pass zero, a quarter of a cycle away from their peaks. This small rest is what tilts the line of the light.",
    },
    plan: [
      "Ask which kind of thing turns the light: a handed liquid tilts the line, a sheet with two speeds makes ellipses and can turn a line, too.",
      "The angle goes evenly with the length of the way and with how much is dissolved.",
      "Turning the tube around, shaking or stirring changes nothing. Only the mirror-image molecule turns the light the other way.",
      "For the light behind a filter, find the angle between the turned line and the filter. Then cos².",
    ],
    say: {
      ask: "The molecules in sugar water point in all directions. How can the liquid know clockwise from anticlockwise?",
      points: ["The molecules have no common direction", "Each one has a hand, like a screw", "A screw has the same hand, seen from either end", "So all of them tilt the light the same way, however they lie"],
      model: "A liquid has no direction, but it can have a hand. A sugar molecule is built like a screw that winds one way. If I turn a right-handed screw around, it is still right-handed. So it does not matter how the molecules lie. Each one that the light passes tilts its line a tiny bit to the same side, and over the whole tube that adds up to an angle I can measure.",
    },
    step: "Sugar turns the light",
    make: (r, level) => {
      const rate = 3.3, who = r.pick(PEOPLE);
      if (r.chance(0.45)) return handedCases(r, level);
      if (level === 1) {
        const cm = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 25]), backward = r.chance(0.4), turn = rate * cm;
        return backward ? {
          question: `A strong sugar solution turns yellow light by 33° in a tube 10 cm long. ${who} measures ${num(turn)}° with the same solution in another tube. How long is that tube, in centimeters?`,
          right: { value: cm, why: `Every centimeter turns the light by 3.3°, and ${num(turn)}/3.3 = ${cm}.` },
          wrong: [
            { value: 100 / cm, why: "Turned over. A larger angle needs a longer tube.", mistake: "upside-down", work: [`10 × 33/${num(turn)} = ${num(100 / cm)} cm`] },
            { value: turn / 10, why: `You divided by the 10 cm. First find the angle for each centimeter, 33°/10 = 3.3°.`, mistake: "next-door", work: [`${num(turn)}/10 = ${num(turn / 10)}`] },
          ],
          typed: { unit: "cm", hint: "How far does each centimeter of this solution turn the light?" },
          solution: ["33° in 10 cm makes 3.3° for each centimeter.", `${num(turn)}° is ${num(turn)}/3.3 = ${cm} times as much, so the tube is ${cm} cm long.`],
          sense: `${num(turn)}° is ${turn < 33 ? "less" : "more"} than 33°, so the tube must be ${turn < 33 ? "shorter" : "longer"} than 10 cm.`,
          proof: () => { let way = 0, turned = 0; while (turned < turn - 1e-6) { way += 0.01; turned += 0.033; } return way; },
        } : {
          question: `A strong sugar solution turns the line of yellow light by 33° in a tube 10 cm long. How many degrees does the same solution turn it in a tube of ${cm} cm?`,
          right: { value: turn, why: `Every centimeter turns the line by 3.3°, and ${cm} × 3.3° = ${num(turn)}°.` },
          wrong: [
            { value: 33, why: "The angle does depend on the tube. Each layer of the liquid adds its own bit.", mistake: "one-part-only", work: ["The same solution, the same angle"] },
            { value: 330 / cm, why: "Turned over. In a longer tube the light meets more molecules, and it is turned farther.", mistake: "upside-down", work: [`33° × 10/${cm} = ${num(330 / cm)}°`] },
            { value: 33 * (cm / 10) ** 2, why: "Each centimeter gives the same small turn. So the angle goes evenly with the length, not with its square.", mistake: "wrong-rule", work: [`33° × ${num(cm / 10)}² = ${num(33 * (cm / 10) ** 2)}°`] },
          ],
          typed: { unit: "°", hint: "How much does one centimeter turn it?" },
          solution: ["In 10 cm the line turns by 33°, so in each centimeter by 3.3°.", "Each layer adds the same turn, whatever line it receives.", `${cm} × 3.3° = ${num(turn)}°.`],
          sense: `The tube is ${cm < 10 ? "shorter" : "longer"} than 10 cm, so the angle must be ${cm < 10 ? "smaller" : "larger"} than 33°.`,
          proof: () => { let turned = 0; for (let i = 0; i < 100 * cm; i++) turned += 0.033; return turned; },
        };
      }
      const cm = r.pick([5, 10, 15, 20, 25, 30]), grams = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.6]), turn = (rate * cm * grams) / 0.5;
      if (level === 2) {
        const backward = r.chance(0.5), juice = r.pick(grams <= 0.2 ? ["A beet juice", "A cane juice", "A sugar solution"] : grams >= 0.4 ? ["A syrup", "A sugar solution"] : ["A sugar solution", "A thickened beet juice"]);
        return backward ? {
          question: `Half a gram of sugar in each cubic centimeter turns yellow light by 3.3° in every centimeter of tube. ${juice} in a tube of ${cm} cm turns it by ${num(turn)}°. How many grams of sugar are in each cubic centimeter?`,
          right: { value: grams, why: `With half a gram it would be ${cm} × 3.3° = ${num(rate * cm)}°. It is ${num(turn / (rate * cm))} of that, so ${num(turn / (rate * cm))} × 0.5 = ${num(grams)} g.` },
          wrong: [
            { value: turn / (rate * cm), why: "That compares it with the strong solution. The strong one has half a gram, so multiply by 0.5.", mistake: "next-door", work: [`${num(turn)}/${num(rate * cm)} = ${num(turn / (rate * cm))}`] },
            { value: 0.25 / grams, why: "Turned over. A smaller angle means less sugar.", mistake: "upside-down", work: [`0.5 × ${num(rate * cm)}/${num(turn)} = ${num(0.25 / grams)}`] },
            { value: (0.5 * turn) / 33, why: `You compared with a tube of 10 cm. This one has ${cm} cm.`, mistake: "one-part-only", work: [`0.5 × ${num(turn)}/33 = ${num((0.5 * turn) / 33)}`] },
          ],
          typed: { unit: "g", hint: "What would the strong solution do in this tube? Which share of that did you measure?" },
          solution: [`With half a gram in each cubic centimeter, ${cm} cm would turn the light by ${cm} × 3.3° = ${num(rate * cm)}°.`, `Measured are ${num(turn)}°, and that is ${num(turn)}/${num(rate * cm)} = ${num(turn / (rate * cm))} of it.`, "The angle goes evenly with the amount of sugar.", `So there are ${num(turn / (rate * cm))} × 0.5 = ${num(grams)} g in each cubic centimeter.`],
          sense: "Sugar factories and wine growers have measured sweetness with light in this way for more than a century.",
          proof: () => solve((g) => { let t = 0; for (let i = 0; i < cm * 10; i++) t += (0.33 * g) / 0.5; return t - turn; }, 0.001, 5),
        } : {
          question: `Half a gram of sugar in each cubic centimeter turns yellow light by 3.3° in every centimeter of tube. How far does a solution with ${num(grams)} g in each cubic centimeter turn it in a tube of ${cm} cm?`,
          right: { value: turn, why: `This solution has ${num(grams / 0.5)} times as much sugar, so ${num(rate * 2 * grams)}° for each centimeter, and ${cm} times that is ${num(turn)}°.` },
          wrong: [
            { value: rate * cm, why: "That is for half a gram. This solution holds another amount, and the angle goes with it.", mistake: "one-part-only", work: [`3.3° × ${cm} = ${num(rate * cm)}°`] },
            { value: rate * cm * grams, why: `You multiplied by ${num(grams)}. But the 3.3° belong to half a gram, not to one gram.`, mistake: "one-part-only", work: [`3.3° × ${cm} × ${num(grams)} = ${num(rate * cm * grams)}°`] },
            { value: (rate * cm * 0.5) / grams, why: "Turned over. More sugar must turn the light farther.", mistake: "upside-down", work: [`3.3° × ${cm} × 0.5/${num(grams)} = ${num((rate * cm * 0.5) / grams)}°`] },
          ],
          typed: { unit: "°", hint: "How many molecules does the light pass, compared with the solution you know? The angle goes evenly with that." },
          solution: [`Each centimeter of the strong solution turns the light by 3.3°. This one has ${num(grams)}/0.5 = ${num(grams / 0.5)} times as much sugar.`, `So each centimeter turns it by ${num(grams / 0.5)} × 3.3° = ${num(rate * 2 * grams)}°.`, `In ${cm} cm that is ${cm} × ${num(rate * 2 * grams)}° = ${num(turn)}°.`],
          sense: "Only the number of molecules on the way counts, not how they lie.",
          proof: () => { let t = 0; for (let i = 0; i < cm * 100; i++) t += (0.033 * grams) / 0.5; return t; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = sin(turn) ** 2, percent = 100 * share;
        if (percent < 3 || percent > 96) return null;
        return {
          question: `Two filters are crossed, and it is dark. Between them comes a tube of ${cm} cm with sugar water, ${num(grams)} g in each cubic centimeter. (Half a gram turns yellow light by 3.3° in each centimeter.) What percent of the yellow light from the first filter now gets through the second?`,
          right: { value: percent, why: `The line turns by ${num(turn)}°. To the second filter it is then 90° − ${num(turn)}°, and cos² of that is ${num(share)}.` },
          wrong: [
            { value: 100 * (1 - share), why: "That would be right for filters that are lined up. Test it without sugar: crossed filters are dark.", mistake: "other-line", work: [`cos² ${num(turn)}° = ${num(1 - share)}`] },
            { value: 100 * Math.abs(sin(turn)), why: "That is the share of the field. Square it.", mistake: "field-for-brightness", work: [`sin ${num(turn)}° = ${num(Math.abs(sin(turn)))}`] },
            { value: 0, why: "Without the tube it would be dark. But the sugar has turned the line, and it no longer stands across the second filter.", mistake: "one-part-only", work: ["Crossed filters stop everything."] },
          ],
          typed: { unit: "%", hint: "First the angle by which the sugar turns the line. Then: how far is that from the passing direction of the second filter?" },
          solution: [`Each centimeter turns the line by 3.3° × ${num(grams)}/0.5 = ${num(rate * 2 * grams)}°, and ${cm} cm by ${num(turn)}°.`, `The second filter stands at 90° to the first. So the turned line makes an angle of 90° − ${num(turn)}° = ${num(90 - turn)}° with it.`, `cos² ${turn > 90 ? `(${num(90 - turn)}°)` : `${num(90 - turn)}°`} = ${num(share)}, so ${num(percent)} percent get through.`],
          sense: "The more the line is turned, up to 90°, the brighter it gets.",
          proof: () => 100 * arrowThrough(turn, [90]),
        };
      }
      if (kind === 1) {
        const late = r.pick([10, 16, 20, 24, 30, 36, 40, 48, 50, 60, 66, 70, 80, 90, 100, 120]), way = r.pick(["a tube of syrup", "a tube of sugar water", "a slice of quartz, cut across its axis,", "a tube of turpentine"]);
        return {
          question: `Linear light goes through ${way} in which the two circular kinds have slightly different speeds. The one that turns to the right comes out ${late}° behind the other. By how many degrees has the line of the light been turned?`,
          right: { value: late / 2, why: `The line lies where the two arrows meet. With one of them ${late}° behind, they meet halfway, at ${late / 2}°.` },
          wrong: [
            { value: late, why: `You turned the line by the whole delay. But the two arrows run toward each other and share it.`, mistake: "one-part-only", work: [`${late}° behind, ${late}° turned`] },
            { value: 2 * late, why: "Doubled where it has to be halved. The arrows meet between the two places, not beyond them.", mistake: "upside-down", work: [`2 × ${late}° = ${2 * late}°`] },
          ],
          typed: { unit: "°", hint: "Draw two arrows that turn against each other. When the first stands upright, how far is the second still away? Where do they meet?" },
          solution: ["Linear light is two circles, a right-turning and a left-turning arrow of equal length. Their sum points along the line where they meet.", `At the end the first arrow is already upright when the second still has ${late}° to go.`, `They run toward each other at the same rate, so each covers half of the ${late}°. They meet ${late / 2}° to one side.`, `There lies the new line: turned by ${late / 2}°.`],
          sense: "A delay of a whole turn, 360°, would turn the line by 180°, and that is the same line again.",
          // Another way: let both arrows run in small steps until they point the same way.
          proof: () => { let one = 0, other = late; while (one < other) { one += 0.005; other -= 0.005; } return one; },
        };
      }
      const main = r.pick([60, 70, 75, 80, 90]), pure = r.pick([20, 24, 30, 36, 40, 45, 50, 60]), net = (pure * (2 * main - 100)) / 100, stuff = r.pick(["a flavoring", "a medicine", "an amino acid", "a fragrance"]);
      return {
        question: `In a pure solution of ${stuff} all molecules have the same hand, and it turns the light by ${pure}° to the right. Now ${100 - main} percent of the molecules are replaced by their mirror images. How far does the same amount turn the light now?`,
        right: { value: net, why: `${main} percent turn it to the right and ${100 - main} percent turn it back. What is left is ${main} − ${100 - main} = ${2 * main - 100} percent of ${pure}°, or ${num(net)}°.` },
        wrong: [
          { value: (pure * main) / 100, why: `You took away the replaced molecules but not what their mirror images do. They turn the light back.`, mistake: "one-part-only", work: [`${pure}° × ${num(main / 100)} = ${num((pure * main) / 100)}°`] },
          { value: pure, why: "The mirror images do not turn the light in the same way. Their hand is the other one.", mistake: "arrow-not-screw", work: ["The same amount, the same angle"] },
          { value: (pure * (100 - main)) / 100, why: "That is how much the mirror images turn it back. The others turn it forward.", mistake: "next-door", work: [`${pure}° × ${num(1 - main / 100)} = ${num((pure * (100 - main)) / 100)}°`] },
        ],
        typed: { unit: "°", hint: "Let the two kinds work one after the other. How far does the first turn the light, and how far does the second turn it back?" },
        solution: [`Think of the two kinds one after the other. The ${main} percent turn the light by ${pure}° × ${num(main / 100)} = ${num((pure * main) / 100)}° to the right.`, `The mirror images, ${100 - main} percent, turn it by ${pure}° × ${num(1 - main / 100)} = ${num((pure * (100 - main)) / 100)}° to the left.`, `Left over are ${num((pure * main) / 100)}° − ${num((pure * (100 - main)) / 100)}° = ${num(net)}° to the right.`],
        sense: "With half and half it would be nothing at all. Factories test in this way how pure a handed medicine is.",
        proof: () => { let t = 0; for (let i = 0; i < 100; i++) t += (i < main ? 1 : -1) * (pure / 100); return t; },
      };
    },
  },
  {
    id: "brewster", name: "The angle without glare",
    spot: "Light is reflected from water, glass or plastic, and you are asked for the angle at which one kind of shaking is not reflected, or for something that follows from it.",
    teach: [
      "The mirror image in a window is made by electrons in the glass. The light inside shakes them, and they send some light back. Now remember the one thing a shaking charge cannot do: it sends nothing along the line of its shaking.",
      "The electrons shake square to the beam inside. For the kind of shaking that lies in the plane of the beams, turn the glass until the reflected beam would leave square to the beam inside. Then the electrons shake exactly along the way that the reflected beam would take. So nothing goes there. Only the level kind comes back.",
      "Square to each other means i + r = 90°. For glass that is 56° in the air and 34° inside. Together with the law of bending, sin i = n sin r, it gives tan i = n.",
      "Both angles are counted from the line straight out of the surface. If you look at a lake and count from the water instead, you have to take 90° minus that angle.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "One of the two curves goes down to zero at some angle. Set the index to 1.3, about that of water, and then to 2.4, like diamond. Does the angle without glare get larger or smaller?",
      saw: "It moves from about 52° to about 67°. The larger the index, the steeper the beam inside goes down, and the more slanted the light has to come in until the two beams are square to each other.",
    },
    plan: [
      "Sketch the surface, and the line that stands straight out of it. All angles are counted from that line.",
      "The angle without glare: tan i = n. The key tan⁻¹ finds it.",
      "The angle inside is r = 90° − i.",
      "From glass or water into something else, take n as the index behind the surface divided by the one before it.",
    ],
    say: {
      ask: "Why is there an angle at which a pond reflects none of the light that shakes in the plane of the beams?",
      points: ["The reflected light comes from electrons just inside the water", "They shake square to the beam inside", "At one angle the reflected beam would go along the line of that shaking", "A charge sends no light along its own shaking"],
      model: "The reflected light is made by the electrons in the water. They shake square to the beam that runs inside. At one certain angle the reflected beam would have to leave exactly along the line of this shaking. But a charge sends nothing along the line on which it shakes. So for this kind of light there is no reflected beam there. The level kind is square to every beam, and it always comes back.",
    },
    step: "At which angle does it happen?",
    before: { lesson: "least-time", what: "the law of bending, sin i = n sin r, and how its angles are counted" },
    make: (r, level): Made | null => {
      const [name, n] = r.pick([["water", 1.33], ["glass", 1.5], ["heavy glass", 1.7], ["ice", 1.31], ["clear plastic", 1.49], ["cooking oil", 1.47], ["diamond", 2.42], ["sapphire", 1.77], ["quartz", 1.54], ["salt water", 1.34], ["polystyrene", 1.59], ["amber", 1.55]] as const), i = Math.atan(n) / DEG;
      /** Another way: turn the beam until the electrons inside shake along the reflected beam. */
      const square = (index: number) => solve((x) => x + Math.asin(sin(x) / index) / DEG - 90, 1, 89);
      const critical = Math.asin(1 / n) / DEG;
      if (level === 1) {
        const where = r.pick([`A flat piece of ${name}`, `The smooth surface of ${name}`]), ask = r.chance(0.5);
        const story = ["water", "salt water", "cooking oil"].includes(name) ? `Light falls on the smooth surface of ${name}, with n = ${n}.` : `Light falls on ${where.toLowerCase()}, with n = ${n}.`;
        return {
          question: `${story} ${ask ? "At which angle, counted from the line straight out of the surface, is the reflected light completely polarized?" : "At which angle, counted from the line straight out of the surface, does the light that shakes in the plane of the beams not come back at all?"}`,
          right: { value: i, why: `tan i = n = ${n}, and the angle with this tangent is ${num(i)}°. This is Brewster's angle.` },
          wrong: [
            { value: critical, why: "That comes from sin = 1/n. It is the angle inside at which no light gets out any more, another question.", mistake: "wrong-rule", work: [`sin⁻¹(1/${n}) = ${num(critical)}°`] },
            { value: 90 - i, why: "That is the angle of the beam inside. It is also the angle counted from the surface.", mistake: "other-line", work: [`tan⁻¹(1/${n}) = ${num(90 - i)}°`] },
            { value: i * DEG, why: "Your calculator counts in radians. Test it with tan 45°, and change the setting to degrees.", mistake: "lost-units", work: [`tan⁻¹(${n}) = ${num(i * DEG)}`] },
          ],
          typed: { unit: "°", hint: "The reflected beam and the beam inside must be square to each other. That gives tan i = n." },
          solution: ["The one kind vanishes when the reflected beam would leave square to the beam inside: i + r = 90°.", "With the law of bending, sin i = n sin r, that becomes tan i = n.", `The angle with the tangent ${n} is ${num(i)}°.`],
          sense: `Inside, the beam then goes at ${num(90 - i)}°. Together that is 90°.`,
          proof: () => square(n),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, from, to] = r.pick([["A gemstone", 57, 67], ["A piece of clear plastic", 54, 59], ["An unknown clear liquid", 53, 58], ["An old piece of glass", 56, 61], ["A clear mineral", 55, 65]] as const), deg = r.int(from, to), N = tan(deg);
          return {
            question: `${thing} reflects light. When it comes in at ${deg}° from the line straight out of the surface, a filter can make the reflection vanish completely. What is the refractive index?`,
            right: { value: N, why: `The filter can stop all of it only if all of it is polarized. That is Brewster's angle, and there n = tan i = tan ${deg}° = ${num(N)}.` },
            wrong: [
              { value: 1 / sin(deg), why: "That rule belongs to light that cannot get out of the material any more.", mistake: "wrong-rule", work: [`1/sin ${deg}° = ${num(1 / sin(deg))}`] },
              { value: 1 / N, why: "Turned over, or counted from the surface. An index below 1 would mean that light is faster in there than in air.", mistake: "other-line", work: [`tan ${90 - deg}° = ${num(1 / N)}`] },
              { value: sin(deg), why: "The sine alone does not do it. The angle inside changes along with the one outside, and together that makes the tangent.", mistake: "wrong-rule", work: [`sin ${deg}° = ${num(sin(deg))}`] },
            ],
            typed: { unit: "", hint: "When can a filter stop all of the reflected light? Which rule holds at that angle?" },
            solution: ["If a filter can stop all of the reflected light, it all shakes along one line. That happens at Brewster's angle only.", "There tan i = n.", `tan ${deg}° = ${num(N)}.`],
            sense: N < 1.36 ? "That is about the index of water." : N < 1.7 ? "That is in the range of oils, plastics and glass." : "That is more than ordinary glass has. Heavy glass and gemstones have such values.",
            proof: () => solve((x) => deg + Math.asin(sin(deg) / x) / DEG - 90, 1.0001, 5),
          };
        }
        if (kind === 1) return {
          question: `Light falls on ${name} (n = ${n}) at the angle at which the reflected light is completely polarized. What is the angle of the beam inside, counted from the line straight out of the surface?`,
          right: { value: 90 - i, why: `tan i = ${n} gives i = ${num(i)}°. The two beams are square to each other, so r = 90° − ${num(i)}° = ${num(90 - i)}°.` },
          wrong: [
            { value: i, why: "That is the angle outside. The question asks for the beam inside.", mistake: "next-door", work: [`tan⁻¹(${n}) = ${num(i)}°`] },
            { value: critical, why: "That comes from sin = 1/n and belongs to light that cannot get out any more. Here the tangent is needed.", mistake: "wrong-rule", work: [`sin⁻¹(1/${n}) = ${num(critical)}°`] },
            { value: i / n, why: "The angles themselves do not go like the index. Their sines do.", mistake: "grows-evenly", work: [`${num(i, 4)}°/${n} = ${num(i / n)}°`] },
          ],
          typed: { unit: "°", hint: "First the angle outside. And what is special about the two beams at this angle?" },
          solution: [`At Brewster's angle tan i = n = ${n}, so i = ${num(i, 4)}°.`, "There the reflected beam and the beam inside are square to each other. So i and r make 90° together.", `r = 90° − ${num(i, 4)}° = ${num(90 - i)}°.`],
          sense: `Check it with the law of bending: ${n} × sin ${num(90 - i, 4)}° = ${num(n * sin(90 - i))}, and sin ${num(i, 4)}° is the same.`,
          proof: () => Math.asin(sin(square(n)) / n) / DEG,
        };
        const lake = r.pick([["a calm lake", 1.33], ["the calm sea", 1.34], ["a frozen lake, smooth as a mirror", 1.31], ["a wet, smooth floor", 1.33]] as const), iw = Math.atan(lake[1]) / DEG, what = r.pick(["sunglasses", "a camera filter"]);
        return {
          question: `${r.pick(PEOPLE)} looks at ${lake[0]} (n = ${lake[1]}) through ${what}. How far down from the level must one look, so that the glare can vanish completely? Give the angle between the line of sight and the surface.`,
          right: { value: 90 - iw, why: `tan i = ${lake[1]} gives ${num(iw)}° from the upright line. Counted from the level surface that is 90° − ${num(iw)}° = ${num(90 - iw)}°.` },
          wrong: [
            { value: iw, why: "That is the angle from the upright line. The question counts from the surface.", mistake: "other-line", work: [`tan⁻¹(${lake[1]}) = ${num(iw)}°`] },
            { value: 90 - Math.asin(1 / lake[1]) / DEG, why: "You used the angle at which light can no longer get out of the water. For the glare it is tan i = n.", mistake: "wrong-rule", work: [`sin⁻¹(1/${lake[1]}) = ${num(Math.asin(1 / lake[1]) / DEG)}°`, `90° − ${num(Math.asin(1 / lake[1]) / DEG)}° = ${num(90 - Math.asin(1 / lake[1]) / DEG)}°`] },
            { value: 45, why: "Halfway down is a good guess, but the angle depends on the index: tan i = n.", mistake: "grows-evenly", work: ["Half of 90° = 45°"] },
          ],
          typed: { unit: "°", hint: "First the angle from the upright line, tan i = n. Then count it from the surface." },
          solution: [`At Brewster's angle tan i = ${lake[1]}, so i = ${num(iw, 4)}°, counted from the line that stands upright on the surface.`, "The light leaves the surface at the same angle at which it came in, and that is your line of sight.", `Between the line of sight and the surface there are 90° − ${num(iw, 4)}° = ${num(90 - iw)}°.`],
          sense: "It is a bit less than halfway down. Farther out and nearer to you some glare is left.",
          proof: () => 90 - square(lake[1]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const eye = r.pick([1.2, 1.5, 1.6, 1.7, 1.8, 2, 2.5, 3, 4, 5, 6, 8]), [place, m, stuff] = r.pick([["You stand on a pier. Your eyes are", 1.33, "the calm water"], ["You sit in a boat. Your eyes are", 1.33, "the calm water"], ["A camera on a post is", 1.33, "a wet road as smooth as a mirror"], ["You look down from a rock. Your eyes are", 1.34, "the calm sea"], ["A camera hangs", 1.5, "a polished glass floor"], ["You skate on a lake. Your eyes are", 1.31, "the smooth ice"]] as const), far = eye * m;
        if (/boat|skate/.test(place) ? eye > 2 || eye < (place.includes("skate") ? 1.5 : 1) : /pier|rock/.test(place) && eye < 2) return null;
        return {
          question: `${place} ${eye} m above ${stuff} (n = ${m}). At what distance, measured along the surface from the point straight below, can a polarizing filter remove the glare completely?`,
          right: { value: far, why: `The line of sight must make Brewster's angle with the upright line, and there the distance divided by the height is tan i = n. So ${eye} × ${m} = ${num(far)} m.` },
          wrong: [
            { value: eye / m, why: "Turned over: that would be right if the angle were counted from the surface.", mistake: "other-line", work: [`${eye}/${m} = ${num(eye / m)} m`] },
            { value: eye * tan(Math.asin(1 / m) / DEG), why: "You used the angle at which light can no longer get out of the material, sin = 1/n. Here tan i = n belongs.", mistake: "wrong-rule", work: [`sin⁻¹(1/${m}) = ${num(Math.asin(1 / m) / DEG, 4)}°`, `${eye} × tan ${num(Math.asin(1 / m) / DEG, 4)}° = ${num(eye * tan(Math.asin(1 / m) / DEG))} m`] },
            { value: eye, why: "That would be a line of sight at 45°. The angle has to be larger, because tan i = n is more than 1.", mistake: "grows-evenly", work: ["45°, so as far as it is high"] },
            { value: eye * Math.hypot(1, m), why: "That is the length of the slanted line of sight. The question goes along the surface.", mistake: "next-door", work: [`√(${eye}² + ${num(far)}²) = ${num(eye * Math.hypot(1, m))} m`] },
          ],
          typed: { unit: "m", hint: "Draw the triangle: the height upright, the distance level, the line of sight slanted. What is the tangent of the angle at the top?" },
          solution: ["The glare is completely polarized where the light leaves the surface at Brewster's angle, tan i = n.", "Draw the upright line from the eye down to the surface, and the line of sight. The angle between them is i as well.", "In this triangle tan i is the distance along the surface divided by the height.", `So the distance is n times the height: ${m} × ${eye} = ${num(far)} m.`],
          sense: "Nearer and farther away some glare is left, but around this place it is much weaker.",
          proof: () => { const down = square(m); let x = 0; while (Math.atan2(x, eye) / DEG < down) x += eye / 5000; return x; },
        };
      }
      if (kind === 1) {
        const [from, a, to, b] = r.pick([["water", 1.33, "glass", 1.5], ["water", 1.33, "air", 1], ["glass", 1.5, "air", 1], ["water", 1.33, "a diamond", 2.42], ["glass", 1.5, "water", 1.33], ["oil", 1.47, "heavy glass", 1.7], ["water", 1.33, "heavy glass", 1.7], ["plastic", 1.49, "air", 1], ["water", 1.33, "sapphire", 1.77], ["ice", 1.31, "air", 1], ["diamond", 2.42, "air", 1], ["heavy glass", 1.7, "water", 1.33], ["oil", 1.47, "water", 1.33]] as const), rel = b / a, x = Math.atan(rel) / DEG;
        const start = r.pick(["A beam runs inside", "A laser beam travels in", "Light travels in"]);
        return {
          question: `${start} ${from} (n = ${a}) and meets ${to}${to === "air" ? " (n = 1)" : ` (n = ${b})`}. At which angle, counted from the line straight out of the surface, does the light that shakes in the plane of the beams not come back at all?`,
          right: { value: x, why: `What counts is the index behind the surface compared with the one before it: ${b}/${a} = ${num(rel)}. So tan i = ${num(rel)} and i = ${num(x)}°.` },
          wrong: [
            { value: 90 - x, why: "The two indexes changed places. That is the angle for light that comes from the other side.", mistake: "upside-down", work: [`tan i = ${a}/${b} = ${num(1 / rel)}`, `i = ${num(90 - x)}°`] },
            { value: b === 1 ? Math.atan(a) / DEG : Math.atan(b) / DEG, why: b === 1 ? `That is the angle in air, for light that wants to get into ${from}. Here it comes from inside.` : `That would be right if the light came from air. Here it comes from ${from}, and that counts as well.`, mistake: "one-part-only", work: [`tan⁻¹(${b === 1 ? a : b}) = ${num(b === 1 ? Math.atan(a) / DEG : Math.atan(b) / DEG)}°`] },
            ...(rel < 1 ? [{ value: Math.asin(rel) / DEG, why: "From this angle on nothing gets out, and all of the light comes back. The question asks for the angle at which one kind does not come back.", mistake: "wrong-rule", work: [`sin⁻¹(${num(rel)}) = ${num(Math.asin(rel) / DEG)}°`] }] : []),
          ],
          typed: { unit: "°", hint: "The law of bending between two materials holds the ratio of their indexes. Which one stands on top?" },
          solution: [`Between two materials the law of bending is ${a} × sin i = ${b} × sin r. So it holds the ratio ${b}/${a} = ${num(rel, 4)} in the place of n.`, "The kind that shakes in the plane vanishes when the two beams are square to each other, i + r = 90°. That gives tan i = that ratio.", `tan i = ${num(rel, 4)}, so i = ${num(x)}°.`],
          sense: rel < 1 ? "It is less than 45°, because the light goes over to the smaller index." : "It is more than 45°, because the light goes over to the larger index.",
          proof: () => solve((q) => q + Math.asin(Math.min(1, sin(q) / rel)) / DEG - 90, 0.5, rel < 1 ? Math.asin(rel) / DEG - 0.001 : 89),
        };
      }
      const level4 = ((n * n - 1) / (n * n + 1)) ** 2;
      return {
        question: `Light from a lamp, a jumble, falls on ${name} (n = ${n}) at the angle at which the kind that shakes in the plane of the beams does not come back. The two angles are i = ${inDegrees(i)}° and r = ${inDegrees(90 - hundredths(i))}°, and of the level kind sin²(i − r)/sin²(i + r) comes back. What percent of all the light is reflected?`,
        right: { value: 50 * level4, why: `Of the level kind sin² ${inDegrees(2 * hundredths(i) - 90)}° = ${num(level4)} comes back, for i + r is 90° and its sine is 1. This kind is half of the jumble: ${num(50 * level4)} percent.` },
        wrong: [
          { value: 100 * level4, why: "That is the share of the level kind. It is only half of the light, and of the other half nothing comes back.", mistake: "one-part-only", work: [`sin² ${inDegrees(2 * hundredths(i) - 90)}° = ${num(level4)}`] },
          { value: 50 * Math.sqrt(level4), why: "The sines give the field. The light goes as their squares.", mistake: "field-for-brightness", work: [`½ × sin ${inDegrees(2 * hundredths(i) - 90)}° = ${num(Math.sqrt(level4) / 2)}`] },
          { value: 100 * ((n - 1) / (n + 1)) ** 2, why: "That holds for light that comes straight on. Here it comes at a slant.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(((n - 1) / (n + 1)) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "How much of the level kind comes back? And how large a part of a jumble is it?" },
        solution: [`At this angle i + r = 90°, so sin(i + r) = 1.`, `i − r = ${inDegrees(i)}° − ${inDegrees(90 - hundredths(i))}° = ${inDegrees(2 * hundredths(i) - 90)}°, and sin² of that is ${num(level4, 4)}. So much of the level kind comes back.`, "Of the other kind nothing comes back.", `A jumble holds half of each: ½ × ${num(level4, 4)} = ${num(level4 / 2)}, or ${num(50 * level4)} percent.`],
        sense: "All of this reflected light is level polarized. That is why a filter can take it away completely.",
        proof: () => 50 * (comesBack(n, i, true) + comesBack(n, i, false)),
      };
    },
  },
  {
    id: "comes-back", name: "How much is reflected",
    spot: "You are given an index, or angles, and asked for the share of the light that comes back from a surface, goes through a window, or is thrown back by something that absorbs.",
    teach: [
      "Tie a thin rope to a thick one and send a jerk along the thin one. At the knot a part of it comes back, and the rest goes on. The more the two ropes differ, the more comes back. If they are alike, nothing does. Light at a surface is the same: what counts is how different the indexes are.",
      "The field that comes back is (n − 1)/(n + 1) of the one that came. The top is the difference, the bottom the sum. For glass that is 0.5/2.5 = 0.2. The light goes as the square: 0.2 × 0.2 = 0.04, or 4 percent. For n = 1 it is nothing, for a huge n nearly all.",
      "At a slant the two kinds of shaking part ways. For the level kind it is sin²(i − r)/sin²(i + r). It grows all the way. For the other kind put tangents in the place of the sines. It first falls to zero at Brewster's angle, and then it grows as well.",
      "If the material absorbs, its index has a second part k, at a right angle to the first, like a step to the side. Then use Pythagoras: ((n − 1)² + k²)/((n + 1)² + k²). A large k makes the top nearly as large as the bottom, and nearly all of the light comes back. That is a metal.",
    ],
    see: {
      demo: { plot: "fresnel" },
      guess: "Glass gives back 4 percent straight on. Now set the index to 2, so that n − 1 is twice as large. Will 8 percent come back straight on, or more? Read it off below the graph.",
      saw: "At n = 2 it is 11.1 percent, nearly three times as much. The field goes from 0.5/2.5 = 0.2 to 1/3 = 0.33, and squaring makes the step larger. And whatever the index is, both curves climb to 1 at the far right, where the light only grazes the surface.",
    },
    plan: [
      "Straight on or at a slant? Clear or absorbing? One surface or several?",
      "Straight on: (n − 1)/(n + 1), and then square it.",
      "At a slant: first the angle inside, sin r = sin i/n. Then sines for the level kind, tangents for the other.",
      "With several surfaces, multiply what each one lets through.",
      "Check: n = 1 must give nothing, and no share can be more than 1.",
    ],
    say: {
      ask: "Why do metals make good mirrors, though they swallow light within a tiny depth?",
      points: ["A strong absorber has a large second part k in its index", "In the formula for the reflected share, k² stands above and below the line", "If it is large, top and bottom are nearly equal, so nearly everything comes back", "The light is thrown back before it gets in"],
      model: "What a metal swallows is only the little that gets in. Its index has a very large part for absorption. That makes it so different from air that nearly all of the light is thrown back at the surface. In the formula the same large number stands above and below the line, so the share is nearly one. So the best absorbers are, straight on, also the best mirrors.",
    },
    step: "Two rules, two unknowns",
    before: { lesson: "refractive-index", what: "what the index is, why it has a second part, and how electrons near the surface make the reflected wave" },
    make: (r, level): Made | null => {
      const clear = [["water", 1.33], ["window glass", 1.52], ["ice", 1.31], ["clear plastic", 1.49], ["heavy glass", 1.7], ["heavy glass", 1.8], ["sapphire", 1.77], ["diamond", 2.42], ["amber", 1.55], ["zircon", 1.95], ["olive oil", 1.47], ["cubic zirconia", 2.17], ["the glue in a lens", 1.56], ["silicon carbide", 2.65], ["ruby", 1.76], ["quartz", 1.54], ["salt", 1.54], ["glycerin", 1.47]] as const;
      const R = (n: number) => ((n - 1) / (n + 1)) ** 2;
      if (level === 1) {
        const [name, n] = r.pick(clear.filter((c) => c[0] !== "the glue in a lens")), W = r.pick([20, 50, 100, 200, 400, 500, 800]), watts = r.chance(0.4), S = watts ? W : 100, unit = watts ? "W" : "%";
        return {
          question: watts ? `Light falls straight onto the flat surface of ${name}, n = ${n}, with ${W} W on each square meter. How many watts of that are reflected by this surface?` : `Light falls straight onto the flat surface of ${name}, n = ${n}. What percent of it is reflected by this surface?`,
          right: { value: S * R(n), why: `(${n} − 1)/(${n} + 1) = ${num((n - 1) / (n + 1))}, and squared that is ${num(R(n))}. So ${num(S * R(n))} ${watts ? "W" : "percent"}.` },
          wrong: [
            { value: (S * (n - 1)) / (n + 1), why: "That is the share of the field. The light goes as its square.", mistake: "field-for-brightness", work: [`${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1))}`] },
            { value: S * (1 - R(n)), why: "That is what goes into the material. The question asks for what comes back.", mistake: "next-door", work: [`1 − ${num(R(n))} = ${num(1 - R(n))}`] },
            { value: S * (n - 1) ** 2, why: "The sum below the line was left out. Compare the difference of the indexes with their sum.", mistake: "one-part-only", work: [`(${n} − 1)² = ${num((n - 1) ** 2)}`] },
          ],
          typed: { unit, hint: "The difference n − 1, divided by the sum n + 1. That is the field. And the light?" },
          solution: [`The field that comes back is (n − 1)/(n + 1) = ${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1), 4)} of the one that came.`, `The light goes as the square: ${num((n - 1) / (n + 1), 4)}² = ${num(R(n))}.`, `That is ${num(100 * R(n))} percent${watts ? `, and of ${W} W it is ${num(W * R(n))} W` : ""}.`],
          sense: n < 1.4 ? "Water and ice give back about 2 percent. You can hardly see your face in them when you look straight down." : n < 1.75 ? "Glass and most clear things give back between 3 and 8 percent." : "That is clearly more than the 4 percent of ordinary glass. This is a part of what makes gemstones sparkle.",
          proof: () => S * comesBack(n),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, n] = r.pick(clear.filter((c) => c[1] > 1.4 && c[0] !== "olive oil" && c[0] !== "glycerin" && c[0] !== "the glue in a lens")), faces = n < 1.9 ? r.pick([2, 4, 6]) : 2, T = (1 - R(n)) ** faces;
          return {
            question: `Light falls straight on ${faces === 2 ? `a plate of ${name} with n = ${n}` : `${faces / 2} plates of ${name} with n = ${n}, one behind the other with air between them`}. What percent of it gets through, if every face sends back its share only once and nothing is swallowed?`,
            right: { value: 100 * T, why: `One face sends back ${num(R(n))} and passes ${num(1 - R(n), 4)}. There are ${faces} faces: ${num(1 - R(n), 4)} to the power ${faces} is ${num(T)}.` },
            wrong: [
              { value: 100 * (1 - R(n)), why: `That is one single face. ${faces === 2 ? "A plate has two, one where the light goes in and one where it comes out." : `Each plate has two of them, so there are ${faces}.`}`, mistake: "one-part-only", work: [`1 − ${num(R(n))} = ${num(1 - R(n))}`] },
              ...(faces > 2 ? [{ value: 100 * (1 - R(n)) ** (faces / 2), why: "You counted each plate once. Each one has two faces, and both of them send light back.", mistake: "one-part-only", work: [`${num(1 - R(n), 4)} to the power ${faces / 2} is ${num((1 - R(n)) ** (faces / 2))}`] }] : []),
              { value: 100 * (1 - T), why: "That is what is lost on the way. The question asks for what gets through.", mistake: "next-door", work: [`1 − ${num(T, 4)} = ${num(1 - T)}`] },
              { value: 100 * (1 - (n - 1) / (n + 1)) ** faces, why: "You took the share of the field for that of the light. Square it first.", mistake: "field-for-brightness", work: [`${num(n - 1)}/${num(n + 1)} = ${num((n - 1) / (n + 1), 4)}`, `(1 − ${num((n - 1) / (n + 1), 4)}) to the power ${faces} is ${num((1 - (n - 1) / (n + 1)) ** faces)}`] },
            ],
            typed: { unit: "%", hint: "What does one face pass? And how many faces does the light meet?" },
            solution: [`One face sends back ((${n} − 1)/(${n} + 1))² = ${num(R(n), 4)} and passes the rest, ${num(1 - R(n), 4)}.`, `On the way out it is the same share again, because the indexes only change places. So there are ${faces} faces.`, `Each one passes this share of what reaches it: ${num(1 - R(n), 4)} to the power ${faces} is ${num(T)}.`, `So ${num(100 * T)} percent get through.`],
            sense: "That is why good camera lenses, with many pieces of glass, have thin layers on every face that stop the reflections.",
            proof: () => { let left = 100; for (let f = 0; f < faces; f++) left -= left * comesBack(f % 2 ? 1 / n : n); return left; },
          };
        }
        if (kind === 1) {
          const p = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 17, 20, 25, 30, 36]), b = Math.sqrt(p / 100), n = (1 + b) / (1 - b);
          const thing = r.pick(p < 4 ? ["A clear crystal", "A clear drop on a slide", "A piece of clear plastic"] : p < 9 ? ["A clear crystal", "A gemstone", "A plate of glass"] : p < 21 ? ["A clear crystal", "A gemstone", "A clear layer on a chip"] : ["A plate of silicon or something like it, clear for infrared light,", "A lens for infrared light"]);
          return {
            question: `${thing} reflects ${p} percent of the ${p > 20 ? "infrared " : ""}light that falls straight on its front face. What is its index n?`,
            right: { value: n, why: `The field that comes back is √${num(p / 100)} = ${num(b, 4)}. From (n − 1)/(n + 1) = ${num(b, 4)} comes n = (1 + ${num(b, 4)})/(1 − ${num(b, 4)}) = ${num(n)}.` },
            wrong: [
              { value: (1 + p / 100) / (1 - p / 100), why: `You put in ${num(p / 100)}. That is the share of the light. The formula in the bracket is for the field, so take the root first.`, mistake: "field-for-brightness", work: [`(1 + ${num(p / 100)})/(1 − ${num(p / 100)}) = ${num((1 + p / 100) / (1 - p / 100))}`] },
              { value: 1 + b, why: "You left out the sum below the line. It grows with n as well.", mistake: "one-part-only", work: [`n − 1 = ${num(b)}`] },
              { value: 1 / n, why: "Turned over. An index below 1 would mean that light goes faster in there than in air.", mistake: "upside-down", work: [`(1 − ${num(b, 4)})/(1 + ${num(b, 4)}) = ${num(1 / n)}`] },
            ],
            typed: { unit: "", hint: "First the share of the field, the root. Then solve (n − 1)/(n + 1) for n." },
            solution: [`The light goes as the square of the field. So the field that comes back is √${num(p / 100)} = ${num(b, 4)} of the one that came.`, `(n − 1)/(n + 1) = ${num(b, 4)}. Multiply out: n − 1 = ${num(b, 4)} n + ${num(b, 4)}.`, `So n (1 − ${num(b, 4)}) = 1 + ${num(b, 4)}, and n = ${num(1 + b, 4)}/${num(1 - b, 4)} = ${num(n)}.`],
            sense: p < 7 ? "That is in the range of water, plastic and glass." : p < 20 ? "That is more than ordinary glass, in the range of gemstones." : "That is a very high index. Silicon has 3.4 and germanium 4, and both are clear for infrared light only.",
            proof: () => solve((x) => comesBack(x) - p / 100, 1.001, 12),
          };
        }
        const i = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75]), [name, n] = r.pick(clear), inside = Math.asin(sin(i) / n) / DEG, level5 = r.chance(0.6), top = level5 ? sin(i - inside) : tan(i - inside), low = level5 ? sin(i + inside) : tan(i + inside), share = (top / low) ** 2, fn = level5 ? "sin" : "tan", other = level5 ? (tan(i - inside) / tan(i + inside)) ** 2 : (sin(i - inside) / sin(i + inside)) ** 2;
        if (share < 0.004 || Math.abs(i + inside - 90) < 5) return null;
        return {
          question: `Light with ${level5 ? "level shaking" : "the shaking that lies in the plane of the beams"} meets ${name} at i = ${i}°. Inside, the beam goes at r = ${inDegrees(inside)}°. What percent is reflected?`,
          right: { value: 100 * share, why: `i − r = ${inDegrees(i - inside)}° and i + r = ${inDegrees(i + inside)}°. (${fn} ${inDegrees(i - inside)}°/${fn} ${inDegrees(i + inside)}°)² = ${num(share)}.` },
          wrong: [
            { value: 100 * Math.abs(top / low), why: "That is the share of the field. Square it for the light.", mistake: "field-for-brightness", work: [`${num(Math.abs(top), 4)}/${num(Math.abs(low), 4)} = ${num(Math.abs(top / low))}`] },
            { value: 100 * other, why: `That is the rule for the other kind of shaking. ${level5 ? "The level kind takes sines" : "This kind takes tangents"}.`, mistake: "wrong-rule", work: [`(${level5 ? "tan" : "sin"} ${inDegrees(i - inside)}°/${level5 ? "tan" : "sin"} ${inDegrees(i + inside)}°)² = ${num(other)}`] },
            { value: 100 * R(n), why: "That holds for light that comes straight on. Here it comes at a slant.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] },
            { value: 100 * (1 - share), why: "That is what goes in. The question asks for what comes back.", mistake: "next-door", work: [`1 − ${num(share, 4)} = ${num(1 - share)}`] },
          ],
          typed: { unit: "%", hint: `Which of the two rules belongs to this kind of shaking? It needs the difference and the sum of the two angles.` },
          solution: [`The difference of the angles is ${i}° − ${inDegrees(inside)}° = ${inDegrees(i - inside)}°, the sum ${inDegrees(i + inside)}°.`, level5 ? "For the level kind the share is sin²(i − r)/sin²(i + r)." : "For the kind in the plane of the beams the share is tan²(i − r)/tan²(i + r).", `${fn} ${inDegrees(i - inside)}° = ${num(top, 4)} and ${fn} ${inDegrees(i + inside)}° = ${num(low, 4)}.`, `${num(Math.abs(top), 4)}/${num(Math.abs(low), 4)} = ${num(Math.abs(top / low), 4)}, and squared that is ${num(share)}, or ${num(100 * share)} percent.`],
          sense: level5 ? `Straight on it would be ${num(100 * R(n))} percent. The level kind only grows from there.` : `Straight on it would be ${num(100 * R(n))} percent. Around ${num(Math.atan(n) / DEG, 2)}° this kind vanishes, and beyond that it grows.`,
          proof: () => 100 * comesBack(n, i, level5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // Dyes have a k of about 1 for their color, metals 2 to 6 for all of them.
        const metal = r.chance(0.55), n = r.pick(metal ? [0.2, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3] : [1, 1.2, 1.5, 1.8, 2, 2.5]), k = r.pick(metal ? [2, 2.5, 3, 4, 5, 6] : [0.5, 0.8, 1, 1.2, 1.5, 2]), up = (n - 1) ** 2 + k * k, low = (n + 1) ** 2 + k * k, share = up / low;
        const thing = r.pick(metal ? ["A metal absorbs yellow light very strongly", "A metal absorbs blue light very strongly", "A thick layer of metal on glass absorbs red light very strongly"] : ["A solid dye absorbs red light very strongly", "A dark crystal absorbs green light very strongly", "A thick patch of dried ink absorbs orange light very strongly"]);
        return {
          question: `${thing}. For this color the first part of its index is n = ${n} and the second part, the one for absorption, is k = ${k}. What percent of this light does its smooth surface reflect, straight on?`,
          right: { value: 100 * share, why: `((n − 1)² + k²)/((n + 1)² + k²) = ${num(up, 4)}/${num(low, 4)} = ${num(share)}.` },
          wrong: [
            ...(n === 1 ? [] : [{ value: 100 * R(n), why: "You left out k. That would be the same thing without any absorption.", mistake: "one-part-only", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] }]),
            { value: 100 * Math.sqrt(share), why: "That is the share of the field. The squares under the root give the share of the light.", mistake: "field-for-brightness", work: [`√(${num(up, 4)}/${num(low, 4)}) = ${num(Math.sqrt(share))}`] },
            { value: 100 * (1 - share), why: "That is what gets in and is swallowed. The question asks for what comes back.", mistake: "next-door", work: [`1 − ${num(share, 4)} = ${num(1 - share)}`] },
            { value: 100 * (((n - 1) + k) / (n + 1 + k)) ** 2, why: "You added k like a plain number. The two parts stand at a right angle, so their squares add.", mistake: "wrong-rule", work: [`((${n} − 1 + ${k})/(${n} + 1 + ${k}))² = ${num((((n - 1) + k) / (n + 1 + k)) ** 2)}`] },
          ],
          typed: { unit: "%", hint: "n − 1 across and k at a right angle: how long is this arrow, squared? The same for n + 1." },
          solution: ["The index is an arrow, n across and k at a right angle to it. Taking 1 away or adding 1 changes only the part across.", `The square of n − 1 becomes (${n} − 1)² + ${k}² = ${num((n - 1) ** 2, 4)} + ${num(k * k)} = ${num(up, 4)}.`, `The square of n + 1 becomes (${n} + 1)² + ${k}² = ${num((n + 1) ** 2, 4)} + ${num(k * k)} = ${num(low, 4)}.`, `${num(up, 4)}/${num(low, 4)} = ${num(share)}, or ${num(100 * share)} percent.`],
          sense: share > 0.7 ? "That is a good mirror for this color." : share > 0.3 ? "Much more than the 4 percent of clear glass. For this color it shines like metal." : "The absorption is not strong enough yet to make a mirror.",
          // Another way: look for the arrow b that satisfies b (1 + N) = 1 − N, with N = n + i k. Two plain equations with two unknowns.
          proof: () => { const [p, q, u, v] = [1 + n, k, 1 - n, -k], size = p * p + q * q, across = (u * p + v * q) / size, side = (v * p - u * q) / size; return 100 * (across ** 2 + side ** 2); },
        };
      }
      if (kind === 1) {
        const [a, na, b, nb] = r.pick([["water", 1.33, "glass", 1.52], ["water", 1.33, "a diamond", 2.42], ["water", 1.33, "sapphire", 1.77], ["oil", 1.47, "heavy glass", 1.8], ["water", 1.33, "heavy glass", 1.8], ["glass", 1.52, "a diamond", 2.42], ["water", 1.33, "clear plastic", 1.49], ["glue", 1.56, "a zircon", 1.95], ["oil", 1.47, "a diamond", 2.42], ["glass", 1.52, "sapphire", 1.77], ["water", 1.33, "a zircon", 1.95], ["oil", 1.47, "a zircon", 1.95], ["glass", 1.52, "silicon carbide", 2.65], ["water", 1.33, "silicon carbide", 2.65]] as const);
        const swap = r.chance(0.35), W = r.pick([10, 20, 50, 100, 200, 500, 1000]), share = ((nb - na) / (nb + na)) ** 2, from = swap ? b : a, to = swap ? a : b, nf = swap ? nb : na, nt = swap ? na : nb;
        return {
          question: `A light beam of ${num(W)} mW runs in ${from.replace(/^an? /, "")} (n = ${nf}) and meets ${to} (n = ${nt}) straight on. How many milliwatts come back?`,
          right: { value: W * share, why: `What counts is the ratio of the indexes. That makes the difference over the sum: ${num(nb - na)}/${num(nb + na)} = ${num((nb - na) / (nb + na), 4)}, squared ${num(share, 4)}. Of ${num(W)} mW that is ${num(W * share)} mW.` },
          wrong: [
            { value: W * R(nb), why: `That is what a surface between ${b.replace(/^an? /, "")} and air sends back. Here ${a.replace(/^an? /, "")} takes the place of the air, and the two are less different.`, mistake: "one-part-only", work: [`((${nb} − 1)/(${nb} + 1))² = ${num(R(nb), 4)}`, `${num(W)} × ${num(R(nb), 4)} = ${num(W * R(nb))} mW`] },
            { value: (W * (nb - na)) / (nb + na), why: "That is the share of the field. The power goes as its square.", mistake: "field-for-brightness", work: [`${num(W)} × ${num((nb - na) / (nb + na), 4)} = ${num((W * (nb - na)) / (nb + na))} mW`] },
            { value: W * Math.abs(R(nb) - R(na)), why: "You worked out both surfaces against air and took one from the other. But there is only one surface here, and no air.", mistake: "wrong-rule", work: [`${num(R(nb), 4)} − ${num(R(na), 4)} = ${num(Math.abs(R(nb) - R(na)), 4)}`, `${num(W)} × ${num(Math.abs(R(nb) - R(na)), 4)} = ${num(W * Math.abs(R(nb) - R(na)))} mW`] },
          ],
          typed: { unit: "mW", hint: "The n in the formula tells how the two sides compare. What stands in its place, when neither side is air?" },
          solution: [`Everything depends on how the two sides compare. In the place of n stands ${nt}/${nf} = ${num(nt / nf, 4)}.`, `(${num(nt / nf, 4)} − 1)/(${num(nt / nf, 4)} + 1) is the same as the difference over the sum of the two: ${num(nt - nf)}/${num(nt + nf)} = ${num((nt - nf) / (nt + nf), 4)}.`, `Squared: ${num(share, 4)}. Of ${num(W)} mW that is ${num(W * share)} mW.`],
          sense: `Against air, ${b.replace(/^an? /, "")} would give back ${num(100 * R(nb), 2)} percent. Here it is only ${num(100 * share, 2)}, because the two sides are more alike.`,
          proof: () => W * comesBack(nt / nf),
        };
      }
      const [name, n] = r.pick(clear.filter((c) => c[1] < 2)), i = r.pick([30, 35, 40, 45, 50, 60, 65, 70, 75, 80]), inside = Math.asin(sin(i) / n) / DEG, one = (sin(i - inside) / sin(i + inside)) ** 2, two = (tan(i - inside) / tan(i + inside)) ** 2, all = (one + two) / 2;
      return {
        question: `Sunlight, a jumble, falls on ${name} (n = ${n}) at ${i}° from the line straight out of the surface. What percent of it is reflected in all? Work out the two kinds of shaking by themselves.`,
        right: { value: 100 * all, why: `Inside, the beam goes at r = ${inDegrees(inside)}°. The level kind sends back ${num(one)}, the other ${num(two)}. Each is half of the light, so ${num(100 * all)} percent come back.` },
        wrong: [
          { value: 100 * (one + two), why: "You added the two shares. But each kind is only half of the light, so take the average.", mistake: "one-part-only", work: [`${num(one, 4)} + ${num(two, 4)} = ${num(one + two)}`] },
          { value: 100 * one, why: "That is the level kind alone. Half of the light is of the other kind, and less of that comes back.", mistake: "one-part-only", work: [`sin²(i − r)/sin²(i + r) = ${num(one)}`] },
          { value: 100 * R(n), why: "That holds for light that comes straight on.", mistake: "wrong-rule", work: [`((${n} − 1)/(${n} + 1))² = ${num(R(n))}`] },
          { value: 50 * (Math.sqrt(one) + Math.sqrt(two)), why: "You took the shares of the fields. Square each of them first.", mistake: "field-for-brightness", work: [`½ × (${num(Math.sqrt(one), 4)} + ${num(Math.sqrt(two), 4)}) = ${num((Math.sqrt(one) + Math.sqrt(two)) / 2)}`] },
        ],
        typed: { unit: "%", hint: "First the angle inside, from sin r = sin i/n. Then sines for the level kind and tangents for the other. And how much of each is in a jumble?" },
        solution: [`Inside: sin r = sin ${i}°/${n} = ${num(sin(i) / n, 4)}, so r = ${inDegrees(inside)}°.`, `i − r = ${inDegrees(i - inside)}° and i + r = ${inDegrees(i + inside)}°.`, `Level kind: (${num(sin(i - inside), 4)}/${num(sin(i + inside), 4)})² = ${num(one, 4)}.`, `The other kind: (${num(tan(i - inside), 4)}/${num(Math.abs(tan(i + inside)), 4)})² = ${num(two, 4)}.${i + inside > 90 ? " (The tangent of the sum is below zero here. The square does away with the sign.)" : ""}`, `A jumble holds half of each: (${num(one, 4)} + ${num(two, 4)})/2 = ${num(all)}, or ${num(100 * all)} percent.`],
        sense: i >= 65 ? "Toward grazing light a surface turns into a mirror. That is why the low Sun glitters on a lake." : i <= 45 ? `Straight on it would be ${num(100 * R(n))} percent. Up to about 45° the total hardly changes. Only the mixture of the two kinds does.` : `Straight on it would be ${num(100 * R(n))} percent. From about 50° on the total begins to climb.`,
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
      idea: "stop-or-pass", level: 1, options: [{ mistake: "light-as-rope", work: ["The wave shakes up and down, and upright gaps leave it room for that."] }, null, { mistake: "all-light-alike", work: ["A gap is a gap, whichever way it runs."] }],
      solution: ["What stops a wave is electrons that can run with its field.", "In a thin wire they can run along, but hardly across.", "These waves shake up and down. Along upright wires the electrons would run, and the waves they send would cancel the beam.", "So the wires have to lie level, across the shaking. Then the electrons cannot answer, and the wave goes on."],
      sense: "In a polarizing filter the long molecules play the part of the wires. Its passing direction is square to them.",
    },
    // Polarized light meets a filter at 60 degrees. cos 60° = 0.5.
    "17ubf84": {
      idea: "filter-share", level: 1,
      typed: [
        { value: 50, why: "Half is what is left of the field. The brightness goes as its square.", mistake: "field-for-brightness", work: ["cos 60° = 0.5"] },
        { value: 75, why: "That is the part that the filter takes away, sin² 60°. The angle is counted from the passing direction.", mistake: "other-line", work: ["sin² 60° = 0.75"] },
        { value: 33.3, why: "60° is two thirds of the way to crossed, but the light does not fall evenly.", mistake: "grows-evenly", work: ["1 − 60/90 = 0.333"] },
      ],
      solution: ["Split the field into a part along the passing direction and a part across it. The part along is cos 60° = 0.5 of the whole.", "Only this part gets through. So the field behind the filter is half as large.", "The brightness goes as the field squared: 0.5 × 0.5 = 0.25, or 25 percent."],
      sense: "The filter stands closer to crossed than to lined up, so less than half must get through.",
    },
    // Two crossed filters block all light. You slip a third between them, at 45 degrees.
    ezlx2v: {
      idea: "filter-share", level: 2, options: [{ mistake: "dark-glass", work: ["Dark, and one more filter in the way: still dark."] }, null, { mistake: "next-door", work: ["The middle filter does make this place brighter, but only compared with the dark."] }],
      solution: ["Behind the first filter the light shakes along its line.", "The middle filter is turned by 45°. It passes cos² 45° = 0.5, and behind it the light shakes along the slant.", "From the slant to the last filter it is 45° again. It passes half of what reaches it.", "0.5 × 0.5 = 0.25. A quarter of the light behind the first filter comes out."],
      sense: "Each filter takes light away, and still this place gets brighter, because the middle one turns what it passes.",
    },
    // The Sun is setting in the west. Where in the sky is the light most strongly polarized?
    d5549i: {
      idea: "sky-polarized", level: 2, options: [null, { mistake: "near-the-sun", work: ["The effect comes from the Sun, so it is strongest near it."] }, { mistake: "near-the-sun", work: ["Straight opposite must be the other special place."] }],
      solution: ["The light of the sky is polarized most where you look at the sunbeam from the side, 90° from the Sun.", "The Sun is at the western horizon. Go 90° away from there, in any direction.", "That leads straight up, and along the whole band from north through the top of the sky to south.", "Near the Sun and straight opposite to it you look along the beam. There both kinds of shaking reach you."],
      sense: "Take polarizing sunglasses at sunset, look straight up and turn around slowly: the sky gets darker and brighter.",
    },
    // A plastic film has n₁ − n₂ = 0.01. How thick must it be
    "1xdp4vd": {
      idea: "falling-behind", level: 2,
      typed: [
        { value: 0.3, why: "That is the delay you want, 300 nm. The film must be much thicker, because each nanometer of it gives only 0.01 nm of delay.", mistake: "thickness-for-delay", work: ["600/2 = 300 nm"] },
        { value: 30000, why: "That is right in nanometers. The question asks for thousandths of a millimeter.", mistake: "lost-units", work: ["300/0.01 = 30,000 nm"] },
        { value: 60, why: "That puts one part a whole wave behind, and then the light comes out as it went in.", mistake: "more-is-more", work: ["600/0.01 = 60,000 nm"] },
        { value: 15, why: "That is a quarter of a wave. Here it has to be half a wave.", mistake: "next-door", work: ["150/0.01 = 15,000 nm"] },
      ],
      solution: ["Half a wave of 600 nm is 300 nm. So late must one part be.", "The delay is (n₁ − n₂) d. Each nanometer of the film gives 0.01 nm.", "So it takes 300/0.01 = 30,000 nm.", "1,000 nm are a thousandth of a millimeter: 30 thousandths."],
      sense: "A hair is about 70 thousandths of a millimeter thick, so this is a thin film, as thick as sticky tape.",
    },
    // Two beams go through a polarizing filter. One is circular, the other unpolarized.
    anoxuy: {
      idea: "two-shakings", level: 2, options: [{ mistake: "all-light-alike", work: ["What behaves alike is alike."] }, null, { mistake: "light-as-rope", work: ["A quick turn could catch the field on one side."] }],
      solution: ["A filter alone finds half of the light at every angle, for both beams. So this test cannot help.", "The difference lies in the delay between the two shakings. In circular light it is always a quarter of a cycle. In the jumble it changes by chance.", "A quarter-wave plate adds a quarter or takes one away. The circular light then has half a cycle or none, and that is a straight line.", "A filter can block a line. The jumble stays a jumble, whatever you add to it."],
      sense: "If a test shows no difference, look for one that touches what is different.",
    },
    // You put layers of clear sticky tape on a slant between two crossed filters and see bright colors.
    "140pf4b": {
      idea: "falling-behind", level: 2, options: [{ mistake: "dye-or-prism", work: ["Where there are colors, there is a dye."] }, { mistake: "dye-or-prism", work: ["What makes colors out of white light spreads them, like a prism."] }, null],
      solution: ["The tape has two speeds, and one part of the light comes out late, by the same distance for every color.", "But the waves have different lengths. 1,000 nm are two and a half waves of 400 nm and exactly two waves of 500 nm.", "Half a wave left over turns the shaking by 90°, and it gets through the crossed filter. Whole waves change nothing, and it is stopped.", "So some colors come through and others are missing. The rest is no longer white."],
      sense: "Take one of the two filters away, and all the colors are gone, though the tape is still the same.",
    },
    // The tape looks purple between crossed filters
    "1r9eu0n": {
      idea: "falling-behind", level: 2, options: [{ mistake: "dark-glass", work: ["A filter dims all colors alike."] }, null, { mistake: "one-part-only", work: ["Lined-up filters pass everything."] }],
      solution: ["Behind the tape the colors shake along two different lines. Blue and red have been turned by 90°, green is as it was.", "The crossed filter passes what has been turned: blue and red, and together they look purple.", "Turned by a quarter turn, the filter passes the other line. Now green gets through, and blue and red are stopped."],
      sense: "Purple and green together make white again: at the two settings you see the two halves of the same light.",
    },
    // Sugar water turns the polarization clockwise, as seen by someone looking toward the lamp.
    o29u6i: {
      idea: "handed-turn", level: 2, options: [{ mistake: "arrow-not-screw", work: ["Turned around, everything goes the other way."] }, null, { mistake: "arrow-not-screw", work: ["The one way and the other way undo each other."] }],
      solution: ["The molecules in the liquid lie in all directions, before and after you turn the tube.", "Each of them is handed, like a screw. A right-handed screw is right-handed, seen from either end.", "So each one tilts the light to the same side as before, and the whole tube turns it clockwise by the same angle."],
      sense: "Only the mirror-image molecule would turn it the other way.",
    },
    // What is Brewster's angle for water, n = 1.33?
    "17m5b5k": {
      idea: "brewster", level: 1,
      typed: [
        { value: 48.8, why: "That comes from sin = 1/n. It is the angle inside the water at which no light gets out any more, another question.", mistake: "wrong-rule", work: ["sin⁻¹(1/1.33) = 48.8°"] },
        { value: 36.9, why: "That is the angle of the beam inside the water, or the angle counted from the surface.", mistake: "other-line", work: ["tan⁻¹(1/1.33) = 36.9°"] },
        { value: 0.926, why: "Your calculator counts in radians. Set it to degrees, and test it with tan 45° = 1.", mistake: "lost-units", work: ["tan⁻¹(1.33) = 0.926"] },
      ],
      solution: ["One kind of shaking vanishes from the reflection when the reflected beam would be square to the beam inside: i + r = 90°.", "With the law of bending that gives tan i = n.", "The angle whose tangent is 1.33 is 53.1°, counted from the line straight out of the water."],
      sense: "The beam in the water then goes at 36.9°, and 53.1° + 36.9° = 90°.",
    },
    // How can you tell whether your sunglasses are polarizing?
    ns47al: {
      idea: "stop-or-pass", level: 1, options: [null, { mistake: "dark-glass", work: ["They take light away, so they are polarizing."] }, { mistake: "all-light-alike", work: ["Light is light, so any lamp will do for the test."] }],
      solution: ["Polarizing glasses differ from tinted ones in one thing: they go by the direction of the shaking.", "To see that, you need light that has a direction. Glare from a smooth surface shakes mostly level.", "Look at it through the glasses and turn them. If the glare fades and comes back, they are polarizing.", "The light of a lamp is a jumble. There nothing changes, with either kind of glasses."],
      sense: "A laptop screen is the best test. At one angle it goes nearly black.",
    },
    // Light with level shaking meets clear plastic at i = 60°. Inside, the beam goes at r = 30°.
    "1f2k4wh": {
      idea: "comes-back", level: 2,
      typed: [
        { value: 50, why: "That is the share of the field. The light goes as its square.", mistake: "field-for-brightness", work: ["sin 30°/sin 90° = 0.5"] },
        { value: 7.18, why: "That is the rule for light that comes straight on. Here it comes at a slant.", mistake: "wrong-rule", work: ["n = sin 60°/sin 30° = 1.732", "((1.732 − 1)/(1.732 + 1))² = 0.0718"] },
        { value: 75, why: "That is the part that goes into the plastic. The question asks for what comes back.", mistake: "next-door", work: ["1 − 0.25 = 0.75"] },
        { value: 0.25, why: "That is the share as a plain number. In percent it is 100 times as much.", mistake: "lost-units", work: ["0.5² = 0.25"] },
      ],
      solution: ["For the level shaking the reflected share is sin²(i − r)/sin²(i + r).", "i − r = 60° − 30° = 30°, and its sine is 0.5.", "i + r = 60° + 30° = 90°, and its sine is 1.", "(0.5/1)² = 0.25, or 25 percent."],
      sense: "i + r is just 90° here. So the other kind of shaking does not come back at all, and the reflected light is all level.",
    },
    // Diamond has n = 2.42. What percent of the light falling straight on it is reflected by its surface?
    "147exh2": {
      idea: "comes-back", level: 1,
      typed: [
        { value: 41.5, why: "That is the share of the field. The light goes as its square.", mistake: "field-for-brightness", work: ["1.42/3.42 = 0.415"] },
        { value: 82.8, why: "That is what goes into the diamond. The question asks for what comes back.", mistake: "next-door", work: ["1 − 0.172 = 0.828"] },
        { value: 202, why: "More than all of the light cannot come back. The sum n + 1 below the line is missing.", mistake: "one-part-only", work: ["(2.42 − 1)² = 2.02"] },
      ],
      solution: ["The field that comes back is (n − 1)/(n + 1) = 1.42/3.42 = 0.415 of the one that came.", "The light goes as the square of the field: 0.415 × 0.415 = 0.172.", "That is about 17 percent."],
      sense: "That is more than four times as much as glass, which gives back 4 percent. It is a part of the sparkle.",
    },
    // You look at the two dots under the calcite through a polarizing filter and slowly turn the filter.
    "15dsxuf": {
      idea: "two-shakings", level: 2, options: [{ mistake: "all-light-alike", work: ["It is the same light twice, so both change alike."] }, { mistake: "all-light-alike", work: ["The light of ink is a jumble, and a jumble does not care about the filter."] }, null],
      solution: ["The light from the paper is a jumble. It holds both kinds of shaking in equal shares.", "The crystal sends the two kinds along two different ways. So each dot is made of one kind only.", "The two kinds shake at right angles to each other. When the filter stands across the one, it is lined up with the other.", "So first one dot goes out, and a quarter turn later the other."],
      sense: "Halfway between, at 45°, both dots are equally bright.",
    },
  },
};
