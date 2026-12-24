import { moving, solve } from "../tools";
import type { About, Idea, LessonCoach, Made, Miss, Mistake, Value } from "../types";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "arrow-in-the-rim", habit: "picture", name: "Looked for the arrow in the rim",
    thinking: "Arrows usually show where something goes. A spinning wheel goes nowhere, and what you see moving is its rim. So the arrow seems to belong to the rim, or to the way the wheel rolls.",
    why: [
      "Look at the second hand of a clock. Its tip moves right at twelve, down at three, left at six and up at nine. An arrow in the rim would have to point in every direction at once, so it could tell nobody anything.",
      "One line stays put through all of this: the one through the middle, square to the face of the clock. Every wheel has such a line, its axle. That is why the arrow is laid there.",
    ],
    fix: "First find the line that stays still. The arrow lies on it. Then ask which of its two ends is meant.",
    always: "First the axle, then the right hand to choose the end.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Picked the opposite direction",
    thinking: "You had the right pieces and turned one direction around: the other end of a line, or a plus for a minus. Clockwise from one side is counterclockwise from the other, and a left hand gives the mirror image, so this happens easily.",
    why: [
      "Hold a pencil upright and turn it counterclockwise as you look down on it. Keep turning, lift it above your head and look from below. Now the same turning runs clockwise. Nothing has changed but the place you look from.",
      "An ordinary screw is a good check. Turn it clockwise, and it moves away from you. Turn it back, and it comes toward you. The arrow does the same.",
    ],
    fix: "Say from which side you look. Then curl the fingers of your right hand the way it turns, and the thumb is the arrow.",
    always: "Use the right hand, and say from which side you are looking.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "There were two arrows, and you treated them like two plain numbers: added them, took one from the other, or kept them side by side. For arrows that point the same way, adding the sizes even works.",
    why: [
      "Walk along two sides of a soccer field, 100 m and then 70 m. You have walked 170 m, but you are only 122 m from where you began. Two arrows at a right angle never give their full sum.",
      "Spins do the same. Turn a ball at 3 radians a second about a level line and at 4 about an upright one. It turns at 5, about a slanted line. And two twists that work against each other must even be subtracted.",
    ],
    fix: "Draw the arrows tip to tail and look at the sum before you calculate. At a right angle use Pythagoras. Along one line, give each its sign.",
    always: "Draw them tip to tail first. Then do the sum.",
  },
  {
    id: "wrong-part", habit: "part", name: "Took the wrong part of an arrow",
    thinking: "Next to a line, an arrow has a part that runs along it and a part that stands square to it. Only one of the two counts here. But the whole lengths stand in the question in plain sight. So it is easy to use a whole arrow, to take the other part, or to lose the lever arm or the angle on the way.",
    why: [
      "Push a door close to its hinges, then with the same force at the handle. It moves far more easily at the handle. Now pull the handle straight away from the hinges. Nothing turns, however hard you pull. So neither the force alone nor force times distance decides.",
      "What counts is the part of one arrow that stands square to the other. If both lie along one line, the product is zero. At a right angle it is full. In between it is the share given by the sine of the angle.",
      "Power is the other way around. Push a child on a swing along the path, and it gets faster. Press square to the path, and it gets no faster at all. There only the part along the motion counts.",
    ],
    fix: "Draw both arrows from one point. For a twist, for L or for a speed, keep the part that stands square to the other arrow. For power, for energy or for a share of a spin, keep the part that lies along it.",
    always: "Cross product: the part square to the other arrow. Dot product: the part along it.",
  },
  {
    id: "goes-where-pushed", habit: "everyday", name: "It goes where it is pushed",
    thinking: "Push a door, a chair or a cart, and it moves the way you push. So you asked only what the push does. That the thing already spins, and has a long spin arrow, was left out.",
    why: [
      "Roll a coin across a table and let it lean a little to one side. A coin at rest would topple. The rolling coin does not. It curves around toward that side, because the twist that wants to tip it turns its spin arrow instead.",
      "The law is the same in both cases: a twist adds a small piece to the arrow that is there. If there is none, the small piece is everything, and the thing tips over. If there is a long one, the piece only turns it to the side.",
    ],
    fix: "Draw the spin arrow that is already there. Add the small piece along the twist. Then look where the new arrow points.",
    always: "Old arrow plus small piece. Never the piece alone.",
  },
  {
    id: "spin-cancels-twist", habit: "cause", name: "The spin cancels the twist",
    thinking: "A top that leans does not fall, a wheel hung by one end stays up, and a fast wheel feels stiff in your hands. It looks as if gravity had no hold on it, or as if the spin switched a twist off and held straight against it.",
    why: [
      "Put a toy gyroscope on a kitchen scale and let it spin. The scale shows just what it showed before. Gravity pulls as hard as ever.",
      "And its twist is not idle. It is the very reason for the slow circling. Hold the same wheel exactly at its center, where gravity has no lever arm, and the circling stops. No twist, no circling. So the twist is there all the time, and it is busy.",
    ],
    fix: "Do not ask why the twist is missing. Ask what it is doing: it turns the spin arrow.",
    always: "Gravity never lets go. Look for what its twist does.",
  },
  {
    id: "more-spin-more-circling", habit: "everyday", name: "More spin, more circling",
    thinking: "The faster a motor runs, the faster the fan goes, and pedals and wheels go together too. So a fast top should circle fast, and a slow one slowly. If you turned the fraction over instead, it comes to the same thing.",
    why: [
      "Watch a toy top from beginning to end. Spun hard, it hardly circles at all. As it runs down it circles faster and faster, and just before it falls it staggers around wildly.",
      "A fast spin is a long arrow. Every second the twist adds a piece of the same length. On a long arrow that piece makes a small angle, on a short one a large angle. And with no arrow at all there is nothing to turn, so the thing just tips.",
    ],
    fix: "The twist stands on top and the spin arrow below: rate of circling = τ/L.",
    always: "Long arrow, slow circling. The twist goes on top.",
  },
  {
    id: "same-rule-for-all", habit: "scaling", name: "Gave everything the same rule",
    thinking: "Twice the spin, half the circling. That is right, and so it seems that everything else about a spinning wheel must change in the same way. But the circling, the dip and the nods each have a rule of their own.",
    why: [
      "Take the dip. A longer arrow helps twice. It needs less circling to use up gravity's twist, and it needs less dip to bring that circling about. When the spin doubles, each of the two halves the dip. Together that makes a quarter.",
      "The nods go the other way. A longer arrow pulls the axle back more firmly, like a stiffer spring, so they get quicker: twice the spin, twice as many nods in a second.",
    ],
    fix: "Write down the rule for the one thing that is asked, and look how L stands in it: τ/L, τ J/L² or L/J.",
    always: "Before you double anything, ask: L below, L squared below, or L on top?",
  },
  {
    id: "other-question", habit: "reading", name: "Answered another question",
    thinking: "What you worked out belongs to this problem, and you may well need it. But it is another quantity than the one asked for: the step before it, or its partner.",
    why: [
      "A wheel has a twist of 4 N·m on it, it circles at 0.5 radians a second, and once around takes it 12.6 seconds. These are three true numbers about one motion. Only one of them can answer a given question.",
      "The units tell them apart. Newton meters cannot be a speed of circling, and radians in a second are not the seconds for a circle. Say the unit out loud, and you notice it.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up turns, degrees and radians",
    thinking: "Turns, degrees and radians all say how far something has turned, and a question uses whichever is handy. So a number slips into a formula, or out of it, in the wrong one of the three.",
    why: [
      "Take a wheel with a radius of 1 m that turns once a second. Its rim runs once around in that second, and that is 6.28 m. With v = ω r this comes out only if ω is 6.28. If you put in 1, the rim would crawl along at 1 m/s.",
      "The formulas with ω are made for radians. One radian is the angle at which the way along the rim is as long as the radius. A full turn is 2π = 6.28 radians, and that is the same as 360 degrees.",
    ],
    fix: "Turn everything into radians before it goes into a formula: turns times 6.28, degrees divided by 57.3.",
    always: "One turn is 6.28 radians. Change it first, then use the formula.",
  },
  {
    id: "who-twists-whom", habit: "viewpoint", name: "Forgot the twist back",
    thinking: "You followed what is done to the wheel. That is one half of the story. Whoever twists a wheel is twisted back by it, just as hard and the other way around.",
    why: [
      "Sit on an office chair with your feet off the floor, hold a heavy bag out in front of you and swing it to the left. You and the chair turn to the right. You pushed only on the bag, and yet you moved.",
      "Twists come in pairs, like pushes. When a plane twists its propeller nose down, the propeller twists the plane nose up. Mix up the two, and you get exactly the opposite answer.",
    ],
    fix: "Say who twists whom. For the other one, turn the arrow of the twist around.",
    always: "Every twist has a partner. Ask which of the two you want.",
  },
  {
    id: "arrow-not-change", habit: "change", name: "Looked at the arrow, not at its change",
    thinking: "How the wheel spins is easy to see, so you went by that. What decides here is something else: how its arrow changes, the new one minus the old one.",
    why: [
      "Think of money. You had 5 dollars, and now you owe 5. The amount is 5 both times, but 10 have gone out of your pocket.",
      "Or take a propeller that always turns clockwise, as the pilot sees it. In a left turn it pushes the nose up, and in a right turn it pushes the nose down. The arrow is the same in both. The change is opposite, and the twist follows the change.",
    ],
    fix: "Draw the old arrow and the new one from the same point. The little arrow from the old tip to the new tip is what the twist has to supply.",
    always: "New arrow minus old arrow. That is what a twist makes.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two parts",
    thinking: "You found one part, and it is right. A second one stands behind it, often just as large. Because the first already explains something, nothing seems to be missing.",
    why: [
      "Turn a wheel over on a swivel chair. From up to level, it hands you its whole L. From level to down, it hands you the same again. If you stop counting after the first half, the wheel points sideways and not down.",
      "Or walk outward on a carousel. You come to floor that runs faster, and your own direction is swung around as well. Those are two reasons of the same size, so there is a 2 in the rule.",
    ],
    fix: "Before you stop, look for a partner of what you found. When a rule has a 2 in it, name both of the things it counts.",
    always: "Ask what else adds to it, and whether it happens twice.",
  },
  {
    id: "extra-forces-mixed", habit: "names", name: "Mixed up the rider's two forces",
    thinking: "On something that turns, a rider needs two extra forces. One you know from cars, the throw outward, which is there even when you sit still. The other comes only with motion and is far less known. So it gets left out, or it is given the rule of the first.",
    why: [
      "Sit still on a carousel and you are thrown outward, harder the farther out you sit. Now get up and walk. A second push joins in, to the side of your path, and it turns around when you walk back. The first one does not care which way you walk.",
      "They ask different things. m ω² r asks where you are. 2 m v ω asks how you move, and not where. At the North Pole you stand on the axis, so the first is zero, but for a plane flying there the second is as large as it gets.",
    ],
    fix: "Make two lines. For the place: m ω² r, outward. For the motion: 2 m v ω, square to the path and to the axis.",
    always: "Where am I, and how do I move? One force for each.",
  },
  {
    id: "l-follows-spin", habit: "limits", name: "L must lie along the spin",
    thinking: "For a wheel on its own axle, the spin and L lie on one line. That is the case everybody learns first. There a steady spin needs no twist, and a body balanced at its center runs quietly. So it looks like a law.",
    why: [
      "Hold a stick by its middle so that it slants, and twirl it about an upright line. Its center stays where it is, and still it tugs at your hand. The upper end pulls out to one side and the lower end to the other.",
      "These two pulls are equally large, so they do not move the center. But they act at different heights, so they twist. A twist means that L is changing. The spin is steady, so what changes must be the direction of L, and then L cannot lie along the shaft.",
    ],
    fix: "Split the spin into its parts along the three special axes. Multiply each part by its own moment of inertia. Only then put them together again.",
    always: "L lies along the spin only for a special axis. Check that first.",
  },
  {
    id: "extreme-tumbles", habit: "everyday", name: "The extreme one must be the shaky one",
    thinking: "Along its long edge a book spins like a thin pencil. Along its short edge it swings wide like a plate. One of these two extremes looks shaky, and the one in between looks harmless.",
    why: [
      "Try it above a bed, with a book held shut by a rubber band. Spin it like a plate, or like a rolling pin, and it turns cleanly. Toss it end over end, so that it goes around twice or so, and it comes down twisted, often with the spine on the other side.",
      "What matters is what becomes of a small slip. About the largest or the smallest moment of inertia, the slips chase each other around in a small loop. About the middle one they drive each other on.",
    ],
    fix: "Put the three edges in order of length. The line along the middle one is where it tumbles.",
    always: "Largest and smallest are safe. The middle axis tumbles.",
  },
];

const PI = Math.PI, RAD = PI / 180, EARTH_SPIN = 7.3e-5, EARTH_RADIUS = 6.37e6;

/** Arrows in space: east, north, up. On a vehicle: forward, left, up. */
type V = readonly [number, number, number];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V, b: V): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const times = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k];
const sum = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const len = (a: V): number => Math.hypot(...a);
const WAYS = { east: [1, 0, 0], west: [-1, 0, 0], north: [0, 1, 0], south: [0, -1, 0], up: [0, 0, 1], down: [0, 0, -1] } as const satisfies Record<string, V>;
type Way = keyof typeof WAYS;
const LEVEL = ["east", "north", "west", "south"] as const, ALL = [...LEVEL, "up", "down"] as const;
const BACK: Record<Way, Way> = { east: "west", west: "east", north: "south", south: "north", up: "down", down: "up" };
/** The direction an arrow points most. */
const wayOf = (v: V): Way => [...ALL].sort((a, b) => dot(WAYS[b], v) - dot(WAYS[a], v))[0];
const toward = (w: Way) => (w === "up" || w === "down" ? w : `toward the ${w}`);
/** Turns an arrow about the upright line. */
const swing = ([x, y, z]: V, by: number): V => [x * Math.cos(by) - y * Math.sin(by), x * Math.sin(by) + y * Math.cos(by), z];

/**
 * The twist that a spinning wheel gives back while its axle is being turned, without any rule for arrows L:
 * every piece of the rim moves inside something that turns, so it feels 2 m v × ω, and these pushes are added up.
 */
function rimTwist(L: V, turning: V, pieces = 24): V {
  const axis = times(L, 1 / len(L)), side = cross(axis, Math.abs(axis[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]), p = times(side, 1 / len(side)), q = cross(axis, p);
  let all: V = [0, 0, 0];
  for (let i = 0; i < pieces; i++) {
    const a = (2 * PI * i) / pieces, r = sum(times(p, Math.cos(a)), q, Math.sin(a)), mv = times(sum(times(q, Math.cos(a)), p, -Math.sin(a)), len(L) / pieces);
    all = sum(all, cross(r, times(cross(mv, turning), 2)));
  }
  return all;
}
/** What a wheel hands over about the upright line while its arrow is tilted from up by this angle: its twist back, in small steps. */
function handedOver(L: number, angle: number, steps = 60): number {
  let got = 0;
  for (let i = 0; i < steps; i++) { const a = ((i + 0.5) / steps) * angle; got += (rimTwist([L * Math.sin(a), 0, L * Math.cos(a)], [0, 1, 0])[2] * angle) / steps; }
  return got;
}
/** How long an arrow L, leaning by `lean` from the upright, takes to go once around when gravity twists it. Followed in small steps. */
function onceAround(L: number, weight: number, d: number, lean = PI / 2): number {
  let arrow: V = [L * Math.sin(lean), 0, L * Math.cos(lean)], angle = 0, t = 0;
  const dt = (2 * PI * L) / (weight * d) / 2000, twist = (a: V) => cross(times(a, d / L), [0, 0, -weight]);
  while (angle < 2 * PI) {
    const half = sum(arrow, twist(arrow), dt / 2), next = sum(arrow, twist(half), dt);
    angle += Math.abs(Math.atan2(arrow[0] * next[1] - arrow[1] * next[0], arrow[0] * next[0] + arrow[1] * next[1]));
    arrow = next; t += dt;
  }
  return t;
}
/** Lets go of an axle with one end held, and follows "twist = rate of L" in small steps. Gives the way in which the axle has moved. */
function letGo(out: V, spin: number, seconds: number): V {
  let n = out, L = times(out, spin);
  const dt = 0.0005, J = 0.17;
  for (let t = 0; t < seconds; t += dt) {
    const mid = sum(n, cross(L, n), dt / 2 / J), Lmid = sum(L, cross(n, [0, 0, -3.92]), dt / 2);
    L = sum(L, cross(mid, [0, 0, -3.92]), dt);
    n = sum(n, cross(Lmid, mid), dt / J);
    n = times(n, 1 / len(n));
  }
  return sum(n, out, -1);
}
/** The first nod after letting go, in small steps: how deep it goes, and how long until the axle is up again. */
function nod(L: number, J: number, twist: number): { deep: number; time: number } {
  const n = L / J, end = moving({}, (b) => [twist / J - n * n * b.x, 0], (b) => b.t > 1 / n && b.vx <= 0, 1 / n / 600);
  return { deep: end.x, time: 2 * end.t };
}
/** L of a body made of single weights that turns with the spin w: r × p for each of them, added up. */
const bits = (body: readonly { m: number; r: V }[], w: V): V => body.reduce<V>((L, { m, r }) => sum(L, cross(r, times(cross(w, r), m))), [0, 0, 0]);
/** Six weights on three axes that have the moments of inertia a, b and c. */
const sixWeights = (a: number, b: number, c: number) => ([[b + c - a, 0], [a + c - b, 1], [a + b - c, 2]] as const).flatMap(([s, k]) => [1, -1].map((side) => ({ m: s / 4, r: [0, 1, 2].map((i) => (i === k ? side : 0)) as unknown as V })));

/** For the middle of a calculation: one digit more than in an answer, so that the next line comes out as it is written. */
const n4 = (x: number) => num(x, 4);
const sin = (degrees: number) => Math.sin(degrees * RAD), cos = (degrees: number) => Math.cos(degrees * RAD);
/** A wrong number, and the lines that lead to it. */
const miss = (value: Value, why: string, mistake: string, ...work: string[]) => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** A wrong choice. Its own text is its value. */
const pick = (text: string, why: string, mistake: string, ...work: string[]) => ({ text, value: text, why, mistake, ...(work.length > 0 && { work }) });
const CLOCKS = ["counterclockwise", "clockwise"] as const, other = (clock: string) => (clock === "clockwise" ? "counterclockwise" : "clockwise");
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [20, 21, 29]] as const;
/** Below zero in brackets, for the middle of a product. */
const br = (n: number) => (n < 0 ? `(${num(n, 4)})` : num(n, 4));
/** Things to toss, with their edges in centimeters, the longest first. */
const BOXES: [thing: string, edges: [number, number, number][]][] = [["A book", [[24, 17, 3], [20, 14, 2], [30, 21, 4], [18, 11, 2]]], ["A box of cereal", [[30, 20, 6], [28, 19, 7]]], ["A brick", [[24, 12, 7], [22, 11, 6]]], ["An old phone", [[15, 7, 1], [16, 8, 1]]], ["A wooden block", [[12, 8, 4], [20, 12, 5], [15, 10, 6], [9, 6, 2]]], ["A tablet", [[25, 18, 1], [28, 21, 1]]], ["A remote control", [[18, 5, 2], [21, 6, 3]]], ["A lunch box", [[22, 15, 8], [20, 13, 7]]]];

/** What someone sees who looks at a wheel from one side: which way is to the right, and which way is up in the picture. */
const PICTURE: Record<Way, [right: Way, top: Way]> = { up: ["east", "north"], down: ["west", "north"], south: ["east", "up"], north: ["west", "up"], east: ["north", "up"], west: ["south", "up"] };
const FROM: Record<Way, string> = { up: "above", down: "below", east: "the east", west: "the west", north: "the north", south: "the south" };

const ideas: Idea[] = [
  {
    id: "spin-arrow", name: "A spin is an arrow",
    spot: "The question gives a turning and asks for a direction, puts two spins together, or asks how fast a point of a turning body moves or accelerates.",
    teach: [
      "Close a jar with a screw lid. Seen from above your hand turns clockwise, and the lid moves down, away from you. Turn it the other way, and the lid comes up toward you. A spin arrow points the way an ordinary screw would move. So every turning has one line that belongs to it, and one end of that line.",
      "The arrow packs three facts into one picture: about which line, which way around, and how fast. Its length is the angle turned in each second, in radians. One turn a second makes an arrow of 6.28.",
      "The arrows tell the truth when two spins meet. Turn a ball at 3 radians a second about a level line and at the same time at 4 about an upright one. Look for the points that stay at rest, where one spin carries them forward just as fast as the other carries them back. They lie on a line that climbs 4 for every 3 across. That is the sum of the two arrows, and its length, 5, is how fast the ball really turns.",
      "Once you have the line, the speed of any point is easy. All that counts is how far it is from the line. If r starts on the line and leans away from it by θ, that distance is r sin θ, and the speed is ω r sin θ. The speed arrow is itself swung around, so the acceleration has one more ω: ω² r sin θ, straight in toward the line.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Let arrow A, with length 3 and direction 0°, be a spin about a level line. Let B, with length 4 and direction 90°, be a spin about an upright line. How long will the sum be: 7, 5 or 4? And will it lean nearer to the level or to the upright line?",
      saw: "The sum is 5 long and leans nearer to the upright line, 53 degrees above the level, because the upright spin is the stronger one. Now give B the direction 0° as well. Only then do you get 7.",
    },
    plan: [
      "Find the line that stays still. The arrow lies on it.",
      "Curl the fingers of the right hand along the turning, as seen from the side that is given. The thumb is the arrow.",
      "Turn the speed into radians a second: turns times 6.28.",
      "Two spins: lay the arrows tip to tail and take the sum.",
      "The speed of a point: its distance from the line, times ω. Its acceleration: the same distance times ω², toward the line.",
    ],
    say: {
      ask: "Why do we draw the spin of a wheel along the axle, where nothing moves, and not along the rim?",
      points: ["The rim moves in every direction at once", "The axle is the one line that stays the same", "The right hand says which end is meant", "The length says how fast"],
      model: "On the rim every bit moves another way, and a moment later yet another. No single arrow could show that. The axle is the only line that stays put, so the arrow goes there. The right hand says which end it points to, and that tells you which way around. Its length tells how fast.",
    },
    step: "Adding two spins",
    before: { lesson: "vectors", what: "how arrows are added, and how one arrow is split into two parts" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.6)) {
          const flat = r.chance(0.4), clock = r.pick(CLOCKS), from: Way = flat ? r.pick(["up", "down"] as const) : r.pick(LEVEL), ccw = clock === "counterclockwise", way = ccw ? from : BACK[from], you = ccw ? "toward you" : "away from you";
          const thing = r.pick(!flat ? ["a Ferris wheel", "a wind turbine", "a water wheel", "a bicycle wheel in a repair stand", "a prize wheel at a fair"] : from === "up" ? ["a merry-go-round", "a potter's wheel", "a record on its player", "an office chair", "a revolving door"] : ["a ceiling fan", "the rotor of a hovering helicopter", "a plate that a juggler spins on a stick"]);
          const [right, top] = PICTURE[from], edge = ccw ? BACK[right] : right;
          return {
            question: `Seen from ${FROM[from]}, ${thing} turns ${clock}. Which way does its spin arrow point?`,
            right: { text: capital(toward(way)), value: way, why: `Curl your right hand the way it turns, as seen from ${FROM[from]}. The thumb points ${you}, and that is ${toward(way)}.` },
            wrong: [
              { ...pick(capital(toward(BACK[way])), `That is the arrow of a ${other(clock)} turning, seen from ${FROM[from]}.`, "wrong-side", "Fingers curled the other way around, or the left hand"), value: BACK[way] },
              pick("Around, along with the rim", "Each bit of the rim moves another way. The one line that stays the same is the axis.", "arrow-in-the-rim"),
              pick(`${capital(toward(edge))}, the way one edge moves`, "The opposite edge moves the other way at the same moment. The arrow belongs to the axis.", "arrow-in-the-rim"),
            ],
            solution: [`The line that stays still is the axis. Seen from ${FROM[from]}, it runs straight away from you. So the arrow points either toward you or away from you.`, `Curl the fingers of your right hand ${clock}, as you see it from there. The thumb points ${you}.`, `You are looking from ${FROM[from]}, so that is ${toward(way)}.`],
            sense: `A screw does the same: turned ${clock} as you see it, it moves ${you}.`,
            // L = r × v for the point on the right of the picture. Counterclockwise means that it moves toward the top.
            proof: () => wayOf(cross(WAYS[right], times(WAYS[top], ccw ? 1 : -1))),
          };
        }
        const way = r.pick(LEVEL), thing = r.pick(["car", "train", "bicycle", "skateboard", "baby carriage", "truck", "scooter", "shopping cart"]), arrow = wayOf(cross(WAYS.up, WAYS[way]));
        return {
          question: `A ${thing} rolls ${toward(way)}. Which way do the spin arrows of its wheels point?`,
          right: { text: capital(toward(arrow)), value: arrow, why: `The top of each wheel moves forward. Curl your right hand forward over the top, and the thumb points to the left of the ride, ${toward(arrow)}.` },
          wrong: [
            { ...pick(capital(toward(way)), "That is where it is going. The spin arrow lies along the axle, and the axle lies across the ride.", "arrow-in-the-rim", "The wheel rolls that way, so the arrow points that way."), value: way },
            { ...pick(capital(toward(BACK[arrow])), "The line is right. But with the thumb on that side the fingers would run backward over the top.", "wrong-side"), value: BACK[arrow] },
            pick(`${capital(toward(arrow))} on one side, ${toward(BACK[arrow])} on the other`, "All the wheels turn the same way. If you look at them from outside, one side goes clockwise and the other counterclockwise, but only because you walked around to see it.", "wrong-side"),
          ],
          solution: ["The axles lie across the ride, so the arrows point either to its left or to its right.", `When a wheel rolls ${toward(way)}, its top moves that way too. Curl the fingers of your right hand forward over the top.`, `The thumb then points to the left of someone who rides along. Facing ${way}, the left is ${arrow}.`],
          sense: "Turn around and roll back, and the arrows must turn around as well. They do.",
          proof: () => wayOf(sum(cross(WAYS.up, WAYS[way]), cross(WAYS.down, WAYS[BACK[way]]))),
        };
      }
      if (level === 2 && r.chance(0.6)) {
        const [a0, b0, c0] = r.pick(TRIPLES), big = c0 > 20 ? 0.5 : 1, [thing, k, flat, tall] = r.pick([["A tennis ball flies off", 20, "topspin", "sidespin"], ["A table tennis ball flies off", 40, "backspin", "sidespin"], ["A soccer ball curves through the air", 4, "backspin", "sidespin"], ["A baseball leaves the hand", 14, "backspin", "sidespin"], ["A satellite tumbles", 0.02, "one spin", "a second spin"], ["An astronaut trains in a set of rings", 0.2, "one spin", "a second spin"]] as const);
        const [a, b, c] = [a0 * k * big, b0 * k * big, c0 * k * big], slant = Math.atan2(b, a) / RAD, [A, B] = [num(a), num(b)];
        const tell = `${thing} with two spins at once: ${flat} of ${A} rad/s, with a level arrow, and ${tall} of ${B} rad/s, with its arrow pointing up.`;
        /** Where one spin undoes the other: the line at rest, as an angle above the level. */
        const still = () => solve((q) => a * Math.sin(q) - b * Math.cos(q), 0, PI / 2);
        const steep = r.chance(0.5);
        return {
          question: `${tell} ${steep ? "It turns about one slanted line. How steep is that line, in degrees above the level?" : "How large is the whole spin?"}`,
          right: steep ? { value: slant, why: `The sum arrow goes ${A} across and ${B} up. The angle with the tangent ${B} / ${A} is ${num(slant)} degrees.` } : { value: c, why: `The two arrows stand at a right angle: √(${A}² + ${B}²) = ${num(c)} rad/s, about a slanted line.` },
          wrong: steep ? [
            miss(90 - slant, "That is how far it leans away from the upright line. The question asks from the level.", "other-question", `The tangent ${A} / ${B} belongs to ${num(90 - slant)}°`),
            miss(slant * RAD, "Your calculator gave radians. The question asks for degrees.", "turns-not-radians", `The tangent ${B} / ${A} belongs to ${num(slant * RAD)} radians`),
          ] : [
            miss(a + b, "You added the two as if they turned about the same line. One arrow is level and the other is upright.", "arrows-as-numbers", `${A} + ${B} = ${num(a + b)}`),
            miss(Math.max(a, b), "That is the stronger spin alone. The other one is there at the same time and tilts the axis.", "one-of-two", `The stronger spin wins: ${num(Math.max(a, b))}`),
            miss(Math.abs(a - b), "One spin takes nothing away from the other. That happens only when they turn opposite ways about one line.", "arrows-as-numbers", `The difference is ${num(Math.abs(a - b))}`),
          ],
          typed: { unit: steep ? "degrees" : "rad/s", hint: "Draw the two spin arrows tip to tail: one level, one upright. The arrow from beginning to end is the whole spin." },
          solution: ["A body can turn about only one line at a time. That line is the sum of the two spin arrows.", `Tip to tail, the sum goes ${A} across and ${B} up. It is the long side of a right triangle.`, steep ? `The tangent of its angle above the level is ${B} / ${A} = ${num(b / a)}, and that belongs to ${num(slant)} degrees.` : `${A}² + ${B}² = ${num(a * a, 5)} + ${num(b * b, 5)} = ${num(c * c, 5)}, and the root is ${num(c)} rad/s.`],
          sense: steep ? `The ${b > a ? "upright" : "level"} spin is the stronger one, so the line has to lie nearer to the ${b > a ? "upright" : "level"} direction. It does.` : `It is more than the stronger spin, ${num(Math.max(a, b))}, and less than the plain sum, ${num(a + b)}.`,
          // The line at rest. Or the speed that the two spins give to a point 1 m straight across from that line.
          proof: () => { const q = still(); return steep ? q / RAD : a * Math.cos(q) + b * Math.sin(q); },
        };
      }
      if (level === 3 && r.chance(0.3)) {
        const [x, y, off] = r.pick(TRIPLES.filter((t) => t[2] <= 17)), z = r.pick([5, 6, 8, 10, 12, 15, 20]), w = r.int(2, 6), a = w * w * off, far = Math.hypot(off, z);
        return {
          question: `A body turns at ${w} rad/s about an upright axis. Start from a point on this axis: one bit of the body lies ${x} cm east, ${y} cm north and ${z} cm up from there. How large is the acceleration of this bit?`,
          right: { value: a, why: `The acceleration is ω × (ω × r) = ω (ω · r) − ω² r. The upright pieces cancel, and ω² times the ${off} cm from the axis is left: ${w}² × ${off} = ${num(a)} cm/s².` },
          wrong: [
            miss(w * w * far, "That is ω² r with the whole arrow r. The rule has a second piece, ω (ω · r), and it takes away all that runs along the axis.", "one-of-two", `r = √(${x}² + ${y}² + ${z}²) = ${n4(far)} cm`, `${w}² × ${n4(far)} = ${num(w * w * far)}`),
            miss(w * w * z, "You used the part of r that runs along the axis. That part goes around nothing.", "wrong-part", `${w}² × ${z} = ${num(w * w * z)}`),
            miss(w * off, "That is the speed, the size of ω × r. The speed arrow is swung around too, and for that ω comes in once more.", "other-question", `${w} × ${off} = ${num(w * off)}`),
          ],
          typed: { unit: "cm/s²", hint: "a = ω × (ω × r) = ω (ω · r) − ω² r. Take each piece in parts: east, north and up." },
          solution: [
            "The velocity is ω × r, and this arrow is carried around with the body. So the acceleration is ω × (ω × r). The rule for cross upon cross turns that into ω (ω · r) − ω² r.",
            `First piece: ω points up, so ω · r = ${w} × ${z} = ${w * z}. Times ω that is ${w * z} × ${w} = ${num(w * w * z)}, straight up.`,
            `Second piece: −ω² r = −${w * w} × (${x}, ${y}, ${z}) = (−${num(w * w * x)}, −${num(w * w * y)}, −${num(w * w * z)}).`,
            `Together: (−${num(w * w * x)}, −${num(w * w * y)}, 0). The upright parts cancel, and the arrow points straight in to the axis.`,
            `Its length is √(${num(w * w * x)}² + ${num(w * w * y)}²) = ${num(a)} cm/s².`,
          ],
          sense: `The bit runs around a circle with a radius of √(${x}² + ${y}²) = ${off} cm. For a circle the acceleration is ω² times the radius, so it has to come out like this.`,
          // Three places a moment apart give the acceleration.
          proof: () => { const p: V = [x, y, z], q = 1e-3; return (len(sum(sum(swing(p, q), swing(p, -q)), p, -2)) / (q * q)) * w * w; },
        };
      }
      const [place, lat] = r.pick([["Mexico City", 19], ["Miami", 26], ["Delhi", 29], ["Cairo", 30], ["Los Angeles", 34], ["Tokyo", 36], ["Madrid", 40], ["Rome", 42], ["Quebec", 47], ["Paris", 49], ["Warsaw", 52], ["Oslo", 60], ["Reykjavik", 64], ["Tromsø", 70]] as const);
      if (level === 2) {
        const earth = r.chance(0.4), slant = earth ? 90 - lat : r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), R = earth ? EARTH_RADIUS : r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), w = earth ? EARTH_SPIN : r.pick([2, 3, 4, 5, 6, 8, 10]);
        const off = R * sin(slant), v = w * off, [Rt, wt] = [num(R), num(w)];
        return {
          question: earth
            ? `The Earth turns at ${wt} rad/s. The line from its center to ${place} is ${Rt} m long and makes an angle of ${slant} degrees with the axis. How fast does the turning Earth carry ${place} along?`
            : `A straight stick is fixed with one end to an upright shaft and slants ${slant} degrees away from it. The stick is ${Rt} m long, and the shaft turns at ${wt} rad/s. How fast does the free end move?`,
          right: { value: v, why: `The point is ${Rt} × sin ${slant}° = ${num(off)} m away from the axis, and ω times that is ${num(v)} m/s.` },
          wrong: [
            miss(w * R, `You used the whole ${Rt} m. What counts is how far the point is from the axis, and that is less.`, "wrong-part", `${wt} × ${Rt} = ${num(round(w * R))} m/s`),
            miss(w * R * cos(slant), "You took the part along the axis. That part goes around nothing. The part square to the axis makes the circle.", "wrong-part", `${wt} × ${Rt} × cos ${slant}° = ${num(w * R * cos(slant))} m/s`),
            miss(off, "That is the distance from the axis in meters. Multiply it by ω to get the speed.", "other-question", `${Rt} × sin ${slant}° = ${num(off)}`),
          ],
          typed: { unit: "m/s", hint: "v = ω × r has the size ω r sin θ. The r sin θ is the distance from the axis." },
          solution: ["The point goes around in a circle about the axis. The radius of that circle is its distance from the axis.", `That distance is ${Rt} × sin ${slant}° = ${num(off, 4)} m.`, `v = ω times this distance: ${wt} × ${num(off, 4)} = ${num(v)} m/s.`],
          sense: earth ? `On the equator it would be ${num(round(w * R))} m/s, and at the pole zero. Everywhere else it lies between.` : `Fixed square to the shaft it would be ${num(w * R)} m/s, and laid along the shaft it would be zero.`,
          proof: () => { const p: V = [off, 0, R * cos(slant)], q = 1e-4; return (len(sum(swing(p, q), p, -1)) / q) * w; },
        };
      }
      if (r.chance(0.5)) {
        const T = 24 / sin(lat), share = num(sin(lat), 4), where = r.pick(["the hall of a museum", "the dome of an old church", "a tall stairwell", "the tower of a university"]);
        return {
          question: `In ${where} in ${place}, at latitude ${lat} degrees, a heavy pendulum swings on a very long wire. The floor turns beneath it with the part of the Earth's spin that points straight up there. The Earth turns once in 24 hours. How many hours does the floor take for one full turn?`,
          right: { value: T, why: `The part of the spin arrow along the upright line is sin ${lat}° = ${share} of the whole. So a full turn takes 24 / ${share} = ${num(T)} hours.` },
          wrong: [
            miss(24, "That would be right at the North Pole, where the Earth's axis points straight up. Here only a part of the spin arrow does.", "wrong-part", "The Earth turns once in 24 hours, and so does the floor."),
            miss(24 / cos(lat), "You took the part that lies along the ground, toward the north. That part tips the floor over. It does not turn it around under the pendulum.", "wrong-part", `24 / cos ${lat}° = ${num(24 / cos(lat))} hours`),
            miss(24 * sin(lat), "The floor turns with only a part of the spin, so more slowly. Then a turn must take longer than 24 hours, not less.", "wrong-part", `24 × sin ${lat}° = ${num(24 * sin(lat))} hours`),
          ],
          typed: { unit: "hours", hint: "Split the Earth's spin arrow at this place into a part straight up and a part along the ground. Which share is the upright one?" },
          solution: ["The spin of the Earth is an arrow along its axis, and arrows can be split into parts.", `At latitude ${lat} degrees the axis rises ${lat} degrees above the northern horizon. So the part of the arrow that points straight up is sin ${lat}° = ${share} of the whole.`, "Only this part turns the floor about the upright line.", `The floor makes ${share} of a turn in 24 hours, so a full turn takes 24 / ${share} = ${num(T)} hours.`],
          sense: "At the pole it is 24 hours, and at the equator the floor never turns under the pendulum at all. In between it takes longer than a day.",
          // The line of the swing is carried around with the place and never turned about the upright line. Compare it with the floor.
          proof: () => {
            const steps = 3000;
            let d: V = [0, 1, 0], turned = 0, before = 0;
            for (let i = 1; i <= steps; i++) {
              const q = (2 * PI * i) / steps, up = swing([cos(lat), 0, sin(lat)], q), flat = sum(d, up, -dot(d, up)), east = swing([0, 1, 0], q);
              d = times(flat, 1 / len(flat));
              const now = Math.atan2(dot(d, cross(up, east)), dot(d, east)), by = now - before;
              turned += Math.atan2(Math.sin(by), Math.cos(by)); before = now;
            }
            return (24 * 2 * PI) / Math.abs(turned);
          },
        };
      }
      const R = r.pick([0.5, 0.6, 0.7, 0.8, 0.9]), D = r.pick([0.8, 1, 1.2, 1.5, 1.8, 2]), around = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), own = (around * D) / R, all = Math.hypot(own, around), S = num(around);
      const story = r.pick(["In an old oil mill a stone wheel rolls in a circle around a post", "In a mill for cocoa beans a stone wheel rolls in a circle around a post", "A donkey walks in a circle and rolls a stone wheel around a post to crush olives", "In a playground a wheel on a level arm rolls in a circle around a post"]);
      return {
        question: `${story}. The wheel has a radius of ${num(R)} m, and its level axle holds its center ${num(D)} m from the post. The axle goes around at ${S} rad/s, and the wheel does not slip. How large is the whole spin of the wheel?`,
        right: { value: all, why: `It turns about its axle at ${S} × ${num(D)} / ${num(R)} = ${num(own)} rad/s and is carried around at ${S}. The arrows are at a right angle, so together they make ${num(all)}.` },
        wrong: [
          miss(own + around, "The two spins have arrows at a right angle, one along the level axle and one upright. They do not add like plain numbers.", "arrows-as-numbers", `${num(own)} + ${S} = ${num(own + around)}`),
          miss(own, "That is only the spin about its own axle. The wheel is also swung around the post, and that is a spin too.", "one-of-two", `${S} × ${num(D)} / ${num(R)} = ${num(own)}`),
          miss(around, "That is only how fast it is carried around the post. It also turns about its own axle.", "one-of-two"),
        ],
        typed: { unit: "rad/s", hint: "How fast does the center of the wheel move? From that you get the spin about its own axle. Then add the slow spin about the post, as an arrow." },
        solution: [`The center of the wheel moves in a circle with a radius of ${num(D)} m, at ${S} × ${num(D)} = ${num(around * D)} m/s.`, `A wheel that rolls without slipping turns at its speed divided by its radius: ${num(around * D)} / ${num(R)} = ${num(own, 4)} rad/s. This arrow lies along the level axle.`, `The wheel is also swung around the post at ${S} rad/s. This arrow is upright.`, `At a right angle: √(${num(own, 4)}² + ${S}²) = ${num(all)} rad/s.`],
        sense: "The spot where it touches the ground is at rest for a moment, so the line it really turns about goes through that spot. The sum arrow has to slant, and it does.",
        // The post at the height of the axle and the spot on the ground are both at rest. How far is the center from the line through them?
        proof: () => (around * D) / (D * Math.sin(Math.atan2(R, D))),
      };
    },
  },
  {
    id: "twist-arrow", name: "The twist as an arrow",
    spot: "A force acts at some place on a thing that can turn, or something with a momentum passes a point. You are asked for the twist, for L, or for the power.",
    teach: [
      "Put a wrench on a tight bolt. Pull it straight away from the bolt, as hard as you like: nothing turns. Push square to the wrench: everything you give helps. At a slant only a part helps, the part that stands square to the wrench. That part is F sin θ, and with the length r it makes the twist r F sin θ.",
      "Now say it with places. The end of the wrench is 3 east and 2 north of the bolt. The northward part of a push has the arm 3 and turns the bolt counterclockwise. The eastward part has the arm 2 and turns it clockwise. With a push of 4 north and 1 east that is 3 × 4 − 2 × 1 = 10. That is all x Q − y P says: each part of the push takes the arm that is square to it, and the two work against each other.",
      "In space there are three flat sheets to turn in, the floor and two walls. Each gives one such number, which belongs to the line square to its sheet. The three together are the torque arrow. It stands square to the lever and to the push.",
      "An axle hears only the part of this arrow that lies along itself. Lift a door by its handle: you strain the hinges, but the door does not swing. So the power is τ · ω, only the part of the twist along the spin. It is the same as F · v.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "A door is pushed with 30 N at 0.8 m from the hinge. Straight across that gives 24 N·m. If you push at only 30 degrees to the door, a third of a right angle, will a third of the twist be left?",
      saw: "Half of it is left, 12 N·m, because the sine of 30 degrees is a half. The curve is flat near 90 degrees, so a small slant costs little, and it falls to zero when you push along the door. At 150 degrees you get the same 12 N·m as at 30.",
    },
    plan: [
      "Draw the arrow r from the pivot to the place, and the force F at its tip.",
      "Pair what is square: x with the northward part, y with the eastward part, with a minus between them. Or take r F sin θ.",
      "Curl your right hand from r toward F. The thumb is the arrow of the twist.",
      "For the power, keep only the part of the twist along the axle and multiply by ω.",
    ],
    say: {
      ask: "You press down on the handle of a door with your whole weight. The twist is huge. Why does the door not swing?",
      points: ["The arrow of the twist is square to the lever and to the push", "Here it lies level, across the hinges", "The door can turn only about the upright line", "No part of the twist lies along that line, so no power goes into it"],
      model: "My push does twist the door, but the arrow of a twist stands square to the lever and to the push. The lever is level and I push straight down, so this arrow is level too. The push tries to tear the hinges out, the upper one away from the frame. The door can turn only about the upright line of its hinges, and my twist has no part along that. You see it from the motion too: the handle can move only sideways, and I push down, so I do no work.",
    },
    step: "Multiplying two arrows",
    before: { lesson: "rotation", what: "what a torque is, and why only the part of a push square to the lever counts" },
    make: (r, level): Made | null => {
      const unit = "N·m", clockSign = (clock: string) => (clock === "clockwise" ? -1 : 1);
      if (level === 1) {
        const [tool, pivot, arms, pushes] = r.pick([["a wrench", "the bolt", [0.2, 0.25, 0.3, 0.4], [40, 50, 60, 80, 100, 120]], ["a gate", "its hinge", [1.5, 2, 2.5, 3], [10, 20, 30, 40]], ["the oar of a boat", "the oarlock", [0.7, 0.8, 0.9, 1], [50, 80, 100, 150]], ["a crank", "its axle", [0.25, 0.3, 0.35], [20, 30, 50, 60]], ["a wooden lever", "its pivot", [1.2, 1.5, 2], [60, 80, 100, 150]]] as const);
        const x = r.pick(arms), push = r.pick(pushes), slanted = r.chance(0.5), way = r.pick(LEVEL), side = r.pick(way === "east" || way === "west" ? ["north", "south"] as const : ["east", "west"] as const), out = r.pick([way, BACK[way]]);
        const slant = r.pick([20, 30, 40, 50, 60, 70, 120, 150]), F = slanted ? push * sin(slant) : push, P = slanted ? push * Math.abs(cos(slant)) : push * r.pick([0.4, 0.5, 0.75, 1.5, 2]), whole = slanted ? push : Math.hypot(P, F), X = num(x), t = x * F;
        return {
          question: slanted
            ? `You push on the end of ${tool}, ${X} m from ${pivot}, with ${num(push)} N. The push makes an angle of ${slant} degrees with the line that runs from ${pivot} out to your hand. How large is the twist?`
            : `The end of ${tool} is ${X} m ${way} of ${pivot}. You push there with a force that has a part of ${num(P)} N toward the ${out} and a part of ${num(F)} N toward the ${side}. How large is the twist?`,
          right: { value: t, why: slanted ? `The size of r × F is r F sin θ: ${X} × ${num(push)} × ${n4(sin(slant))} = ${num(t)} N·m.` : `Only the part square to the lever twists, the ${num(F)} N toward the ${side}: ${X} × ${num(F)} = ${num(t)} N·m.` },
          wrong: [
            miss(x * P, "You took the part along the lever. It only pushes or pulls on the pivot. For work the part along the path counts. For a twist it is the part square to the lever.", "wrong-part", `${X} × ${n4(P)} = ${num(x * P)} N·m`),
            miss(x * whole, "That is the lever times the whole push. It would be right for a push straight across. At a slant a part of it is lost.", "wrong-part", `${X} × ${n4(whole)} = ${num(x * whole)} N·m`),
            miss(F, "That is the part of the push that counts, in newtons. It still has to be multiplied by the length of the lever.", "wrong-part"),
            miss(x * (P + F), "You added both parts. They stand at a right angle, and only one of them can turn anything.", "arrows-as-numbers", `${X} × (${n4(P)} + ${n4(F)}) = ${num(x * (P + F))} N·m`),
          ],
          typed: { unit, hint: "Draw the lever and the push. Which part of the push stands square to the lever?" },
          solution: [slanted ? `Split the push into a part along the lever and a part square to it. The part square to it is ${num(push)} × sin ${slant}° = ${num(F, 4)} N.` : `The lever runs ${way}. The part of ${num(P)} N lies along that line, so it turns nothing. The ${num(F)} N toward the ${side} stand square to the lever.`, `Only the square part twists, with the whole arm of ${X} m: ${X} × ${num(F, 4)} = ${num(t)} N·m.`],
          sense: `A push of ${num(whole)} N straight across would give ${num(x * whole)} N·m. With a part of it lost, it has to be less.`,
          // The work done while the lever turns by a tiny angle, divided by that angle.
          proof: () => { const p: V = [x, 0, 0], q = 1e-5; return dot([P, F, 0], sum(swing(p, q), swing(p, -q), -1)) / (2 * q); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const x = r.int(1, 6), y = r.int(1, 6), P = r.not(-9, 9, [0]), Q = r.not(-9, 9, [0]), t = x * Q - y * P;
          if (t === 0) return null;
          const parts = `${Math.abs(P)} N toward the ${P > 0 ? "east" : "west"} and ${Math.abs(Q)} N toward the ${Q > 0 ? "north" : "south"}`, say = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: `${num(n)} N·m` });
          return {
            question: `${r.pick(["The end of a long pole", "The tip of a light lever", "A hook on a turntable", "The free end of a swinging gate", "A corner of a floating raft"])} is ${x} m east and ${y} m north of the point about which it can turn. A force acts there, with parts of ${parts}. What is the twist about the upright line through that point? Counterclockwise, seen from above, counts as plus.`,
            right: { text: `${num(t)} N·m`, value: t, why: `x Q − y P = ${x} × ${br(Q)} − ${y} × ${br(P)} = ${num(t)}. The arrow of the twist points ${t > 0 ? "up" : "down"}.` },
            wrong: [
              say(x * Q + y * P, "You added the two pieces. A push to the north and a push to the east turn it opposite ways around, so there is a minus between them.", "arrows-as-numbers", `${x} × ${br(Q)} + ${y} × ${br(P)} = ${num(x * Q + y * P)}`),
              say(-t, "The size is right and the sign is turned over. Try it with a push to the north alone, east of the pivot: that turns it counterclockwise.", "wrong-side", `${y} × ${br(P)} − ${x} × ${br(Q)} = ${num(-t)}`),
              say(x * P + y * Q, "You paired what points the same way, x with the eastward part. That is the rule for work. For a twist each part takes the arm that is square to it.", "wrong-part", `${x} × ${br(P)} + ${y} × ${br(Q)} = ${num(x * P + y * Q)}`),
            ],
            solution: [`The part toward north or south has the arm x = ${x} m. It gives ${x} × ${br(Q)} = ${num(x * Q)} N·m.`, `The part toward east or west has the arm y = ${y} m. A push to the east, north of the pivot, turns clockwise, so it counts with a minus: −${y} × ${br(P)} = ${num(-y * P)} N·m.`, `Together: ${num(x * Q)} ${-y * P < 0 ? "−" : "+"} ${Math.abs(y * P)} = ${num(t)} N·m.`],
            sense: `It is ${t > 0 ? "above" : "below"} zero, so seen from above it turns ${t > 0 ? "counterclockwise" : "clockwise"}, and the arrow points ${t > 0 ? "up" : "down"}.`,
            proof: () => { const p: V = [x, y, 0], q = 1e-5; return dot([P, Q, 0], sum(swing(p, q), swing(p, -q), -1)) / (2 * q); },
          };
        }
        if (kind === 1) {
          const at = r.pick(LEVEL), way = r.pick(ALL), clock = r.pick(CLOCKS), F = 10 * r.int(1, 6), thing = r.pick(["A heavy grindstone", "A potter's wheel", "A merry-go-round", "A large turntable"]);
          const twist = cross(WAYS[at], WAYS[way]), rim = wayOf(times(cross(WAYS.up, WAYS[at]), clockSign(clock))), radial = way === at || way === BACK[at], key = radial ? 3 : way === rim ? 0 : way === BACK[rim] ? 1 : 2;
          const texts = ["It speeds the wheel up", "It slows the wheel down", "It tries to tilt the wheel, and changes nothing about its speed", "It does not twist the wheel at all"];
          const why = [`That would need a push along with the rim, and there the rim is moving toward the ${rim}.`, `That would need a push against the rim, and there the rim is moving toward the ${rim}.`, radial ? "Your push runs straight through the axle, so it has no lever arm, not even for tilting." : "For that the arrow of the twist would have to lie level. Here it is upright, along the axle.", "The push does not run through the axle, so it has a lever arm, and there is a twist."];
          return {
            question: `${thing} lies flat and turns ${clock} as seen from above. You push on the rim at its ${at}ernmost point with ${F} N, ${way === "up" || way === "down" ? `straight ${way}` : `toward the ${way}`}. What does your push do?`,
            right: { text: texts[key], value: texts[key], why: ["The rim there moves the same way as your push, so F · v is above zero.", "The rim there moves against your push, so F · v is below zero.", "The rim there moves level and you push up or down, so F · v is zero. The arrow of the twist has no part along the axle.", "The push points along the line to the axle. The lever arm is zero, and so is r × F."][key] },
            wrong: [0, 1, 2, 3].filter((i) => i !== key).map((i) => pick(texts[i], why[i], i < 2 && key < 2 ? "wrong-side" : "wrong-part")),
            solution: [`The place is ${at} of the axle, and the push points ${toward(way)}. Take r × F: curl the right hand from ${at} toward ${way}.`, radial ? "Both lie along one line, so the cross product is zero." : `The thumb points ${toward(wayOf(twist))}. So the arrow of the twist is ${key < 2 ? "upright, along the axle" : "level, square to the axle"}.`, radial ? "No twist at all. You only press on the bearing." : key === 2 ? "Only a part along the axle can change the speed, and there is none. The bearings have to hold against the tilt." : `The spin arrow points ${clock === "clockwise" ? "down" : "up"}. The two point ${key === 0 ? "the same way, so it speeds up" : "opposite ways, so it slows down"}.`],
            sense: "Check it with F · v: does the rim move with your push, against it, or square to it?",
            // How that piece of rim moves along the push. And does the line of the push miss the axle?
            proof: () => { const p = WAYS[at], q = clockSign(clock) * 1e-4, power = dot(sum(swing(p, q), p, -1), WAYS[way]); return texts[Math.abs(power) > 5e-5 ? (power > 0 ? 0 : 1) : len(sum(p, WAYS[way], -dot(p, WAYS[way]))) > 0.5 ? 2 : 3]; },
          };
        }
        const [near, along, away] = r.pick(TRIPLES), [thing, m, speeds, ks] = r.pick([["A swallow", 0.02, [10, 12, 15], [1, 2, 5]], ["A soccer ball", 0.45, [15, 20, 25], [1]], ["An ice hockey puck", 0.16, [20, 30, 40], [1]], ["A falcon", 0.8, [20, 30, 40], [2, 5, 10]], ["An arrow", 0.03, [50, 60, 70], [1, 2]]] as const), k = r.pick(ks), [d, far] = [near * k, away * k], v = r.pick(speeds), L = m * v * d;
        return {
          question: `${thing} of ${num(m)} kg flies along a straight level line at ${v} m/s. The line passes ${num(d)} m from you at its nearest point. Right now the ${thing.split(" ").slice(1).join(" ")} is still ${num(far)} m away from you. How large is its angular momentum L about you?`,
          right: { value: L, why: `L = r × p, and only the ${num(d)} m square to the path count: ${num(m)} × ${v} × ${num(d)} = ${num(L)} kg·m²/s.` },
          wrong: [
            miss(m * v * far, `You used the whole ${num(far)} m. A large part of that lies along the path and gives nothing.`, "wrong-part", `${num(m)} × ${v} × ${num(far)} = ${num(m * v * far)}`),
            miss(m * v * along * k, `You took the part of the distance along the path, ${num(along * k)} m. The part square to the path is the one that counts.`, "wrong-part", `√(${num(far)}² − ${num(d)}²) = ${num(along * k)} m`, `${num(m)} × ${v} × ${num(along * k)} = ${num(m * v * along * k)}`),
            miss(m * v, "That is the momentum p itself. For L it still has to be crossed with the distance.", "other-question", `${num(m)} × ${v} = ${num(m * v)}`),
          ],
          typed: { unit: "kg·m²/s", hint: "L = r × p. Which part of the arrow from you to it stands square to its path?" },
          solution: [`Its momentum is p = ${num(m)} × ${v} = ${num(m * v)} kg·m/s, along the path.`, `L = r × p. Of the arrow r, only the part square to the path counts. That is the nearest distance, ${num(d)} m, wherever on the line it is just now.`, `L = ${num(m * v)} × ${num(d)} = ${num(L)} kg·m²/s.`],
          sense: "Nothing twists it about you, so L has to stay the same during the whole flight. With the nearest distance it does. With the present distance it would not.",
          // The area that the line from you to it sweeps over in a moment. L is 2 m times that area in each second.
          proof: () => { const dt = 0.01, a = along * k, b = a - v * dt; return (2 * m * Math.abs(a * d - b * d)) / 2 / dt; },
        };
      }
      const x = r.int(1, 4) / 2, y = r.not(-3, 3, [0]) / 2, P = r.not(-9, 9, [0]) * 10, Q = r.int(2, 9) * 10, R = r.pick([20, 30, 40, 60]) * r.sign(), w = r.pick([0.5, 0.8, 1, 1.5, 2]), z = x * Q - y * P, whole = Math.hypot(y * R, x * R, z), rF = Math.hypot(x, y) * Math.hypot(P, Q, R);
      if (z <= 5) return null;
      return {
        question: `${r.pick(["A merry-go-round", "The wheel of an old ship's capstan", "A large turntable", "A horse mill"])} turns counterclockwise, seen from above, at ${num(w)} rad/s. You push on it at a place ${num(x)} m east and ${num(Math.abs(y))} m ${y < 0 ? "south" : "north"} of the axle. Your force has the parts ${num(P)} N east, ${num(Q)} N north and ${num(R)} N up${P < 0 || R < 0 ? " (minus means the opposite way)" : ""}. How much power do you give to the turning?`,
        right: { value: z * w, why: `Only the part of the twist along the upright axle counts: x Q − y P = ${num(z)} N·m. Times ${num(w)} rad/s that is ${num(z * w)} W.` },
        wrong: [
          miss(whole * w, "You used the whole length of the torque arrow. Its level parts only try to tilt the thing. The power is τ · ω, and that keeps only the part along the spin.", "wrong-part", `The torque arrow is ${n4(whole)} N·m long`, `${n4(whole)} × ${num(w)} = ${num(whole * w)} W`),
          miss(rF * w, "You multiplied the whole distance by the whole force. That forgets the angle between them, and the direction of the axle.", "wrong-part", `${n4(Math.hypot(x, y))} × ${n4(Math.hypot(P, Q, R))} × ${num(w)} = ${num(rF * w)} W`),
          miss(z, "That is the twist about the axle, in newton meters. The power is this times ω.", "other-question", `${num(x)} × ${num(Q)} − ${br(y)} × ${br(P)} = ${num(z)}`),
          ...(x * Q + y * P > 0 ? [miss((x * Q + y * P) * w, "There is a minus between the two pieces, because pushes to the north and to the east turn it opposite ways.", "arrows-as-numbers", `${num(x)} × ${num(Q)} + ${br(y)} × ${br(P)} = ${num(x * Q + y * P)}`, `${num(x * Q + y * P)} × ${num(w)} = ${num((x * Q + y * P) * w)} W`)] : []),
        ],
        typed: { unit: "W", hint: "Which way does ω point? Then you need only one of the three parts of r × F." },
        solution: ["The power of a twist is τ · ω. The spin arrow points straight up, so only the upward part of the torque counts.", `That part is the twist in the floor, x Q − y P = ${num(x)} × ${num(Q)} − ${br(y)} × ${br(P)} = ${num(z)} N·m.`, `The part of ${num(Math.abs(R))} N ${R > 0 ? "up" : "down"} gives only level parts. They strain the bearing and do no work.`, `Power: ${num(z)} × ${num(w)} = ${num(z * w)} W.`],
        sense: `By the box rule this must be the same as F · v, the force times the velocity of the place where you push. There the part straight ${R > 0 ? "up" : "down"} drops out at once, because the place moves level.`,
        proof: () => { const p: V = [x, y, 0], q = 1e-5; return (dot([P, Q, R], sum(swing(p, q), swing(p, -q), -1)) / (2 * q)) * w; },
      };
    },
  },
  {
    id: "rider-forces", name: "The forces a rider needs",
    spot: "Something moves over a thing that turns, a carousel or the Earth, and you are asked how the rider sees it, or which way and how hard it seems to be pushed.",
    teach: [
      "Put a sheet of paper on a turntable, or have a friend turn it slowly on the table. Hold a ruler still above it and draw a pen along the ruler. The pen moves dead straight. The line on the paper is a curve. Nobody pushed the pen sideways. It is the paper that turned.",
      "Whoever lives on the paper needs a push to explain that curve. Two are enough. One is there for everything, even at rest: m ω² r, outward. The other comes only with motion over the floor: 2 m v × ω, square to the path and square to the axis. On a floor that turns counterclockwise it points to the right of the path, and on a clockwise one to the left.",
      "The 2 counts two things. Walk straight out at 1 m/s on a floor that turns at 1 rad/s. After one second you stand where the floor is 1 m/s faster, so you had to gain 1 m/s sideways. And your walking arrow is swung around all the time, which takes another 1 m/s sideways in each second. That makes two.",
      "The cross product also says where the push vanishes: when the motion runs along the axis. Then the floor gets no faster, and your arrow is not swung. The Earth's axis points north at the equator, so a plane flying north there gets no such push. At the pole the push is full. In between, at the latitude λ, a plane that flies north gets the share sin λ.",
    ],
    plan: [
      "Find the arrow ω with the right hand: up for counterclockwise, seen from above.",
      "For the motion: 2 m v ω times the sine of the angle between the path and the axis. It is square to both.",
      "For the place: m ω² r, outward, at rest or not.",
      "Add them with their directions. If you doubt it, look from the ground, where nothing extra is needed.",
    ],
    say: {
      ask: "If the Coriolis force is not a real push, why do winds in the north turn to the right?",
      points: ["Seen from space the air tends to go straight on", "The ground turns under it", "We draw the wind on a map that turns", "On that map the path curves, and the extra force accounts for it"],
      model: "Seen from space, the air would go straight on where nothing else pushes it. But the ground turns under it, and our maps turn along with the ground. On such a map a straight path looks bent, in the north to the right. If I want to use Newton's law on the turning map, I must put in an extra force that does this. It has no source. It is the price for measuring from something that turns.",
    },
    step: "Going deeper: where 2 m v × ω comes from",
    before: { lesson: "center-of-mass", what: "the carousel: why a rider is thrown outward and, when walking, to the side" },
    make: (r, level): Made | null => {
      const m = r.pick([45, 50, 55, 60, 65, 70, 75, 80]), who = r.pick(PEOPLE), W = r.pick([0.4, 0.5, 0.6, 0.8, 1]), clock = r.pick(CLOCKS);
      if (level === 1) {
        if (r.chance(0.5)) {
          const onEarth = r.chance(0.5), north = r.chance(0.5), left = onEarth ? !north : clock === "clockwise", side = left ? "left" : "right";
          const thing = r.pick(["An airplane flies", "Air streams", "A long-range shell flies", "A flock of birds flies"]), place = r.pick(north ? ["Norway", "Canada", "Japan", "the North Atlantic"] : ["New Zealand", "Argentina", "South Africa", "the sea around Antarctica"]);
          const walk = r.pick(["straight out from the middle", "straight in toward the middle", "around the middle, along with the turning", "around the middle, against the turning"]);
          const right = `To the ${side} of ${onEarth ? "its" : "the"} path`, wrong = `To the ${left ? "right" : "left"} of ${onEarth ? "its" : "the"} path`;
          return {
            question: onEarth ? `${thing} ${toward(r.pick(LEVEL))} over ${place}. Which way does the Coriolis force push it, for someone on the ground?` : `A ${r.pick(["carousel", "turning stage", "revolving restaurant floor", "large turntable"])} turns ${clock} as seen from above. ${who} walks ${walk}. Which way does the Coriolis force push ${who}?`,
            right: { text: right, value: side, why: onEarth ? `In the ${north ? "north" : "south"} the ground turns ${north ? "counterclockwise" : "clockwise"} under it, seen from above. So a straight path seems to bend to the ${side}.` : `The floor turns ${clock} under ${who}. So a straight path would bend to the ${side} on the floor.` },
            wrong: [
              { ...pick(wrong, `That is how it is on a floor that turns ${left ? "counterclockwise" : "clockwise"}${onEarth ? `, as it does on the other half of the Earth` : ""}. Curl your right hand from v toward ω and look at the thumb.`, "wrong-side"), value: left ? "right" : "left" },
              pick("Nowhere, there is only the outward force", "The outward force is there for everybody, even at rest. For something that moves over the floor a second one joins in.", "extra-forces-mixed"),
              pick("Along the path, forward or backward", "A cross product is square to both of its arrows. So this push is always square to the path and changes only its direction.", "wrong-part"),
            ],
            solution: [onEarth ? `Seen from above, the ground in the ${north ? "northern half of the Earth turns counterclockwise. There ω points out of the ground" : "southern half of the Earth turns clockwise. There ω points into the ground"}, at least partly.` : `The floor turns ${clock}, so ω points ${left ? "down" : "up"}.`, "The push is 2 m v × ω, square to the path. Point the fingers of your right hand along the path and curl them toward ω.", `The thumb points to the ${side} of the path. Which way the path itself runs makes no difference.`],
            sense: "Think of the pen above the turning paper. The paper turns one way, and the line on it bends the other way.",
            // Something slides straight across the middle without any push. On the floor, after a moment, it lies off the line on which it began.
            proof: () => { const spin = onEarth ? (north ? 1 : -1) : (clock === "clockwise" ? -1 : 1), seen = swing([1, 0, 0], -spin * 0.01); return seen[1] > 0 ? "left" : "right"; },
          };
        }
        const v = r.pick([0.8, 1, 1.2, 1.5, 2]), R = r.pick([2, 3, 4]), F = 2 * m * v * W;
        if (W * W * R > 2.6) return null;
        return {
          question: `${who} has a mass of ${m} kg and walks at ${num(v)} m/s straight ${r.pick(["outward", "inward"])} on a carousel that turns at ${num(W)} rad/s. How large is the Coriolis force on ${who} at the moment when the middle is ${R} m away?`,
          right: { value: F, why: `Its size is 2 m v ω = 2 × ${m} × ${num(v)} × ${num(W)} = ${num(F)} N. The path is square to the axis, and the distance does not come in.` },
          wrong: [
            miss(F / 2, "The 2 is missing. The floor gets faster under the walker, and the walking arrow is swung around as well. Each of the two takes this much.", "one-of-two", `${m} × ${num(v)} × ${num(W)} = ${num(F / 2)} N`),
            miss(m * W * W * R, "That is the outward throw m ω² r, which is there even for someone who stands still. The Coriolis force asks how fast one moves.", "extra-forces-mixed", `${m} × ${num(W)}² × ${R} = ${num(m * W * W * R)} N`),
            miss(2 * m * v * W * R, `The ${R} m have no place in this one. It depends on the motion and not on where you are.`, "extra-forces-mixed", `2 × ${m} × ${num(v)} × ${num(W)} × ${R} = ${num(F * R)}`),
          ],
          typed: { unit: "N", hint: "2 m v ω, times the sine of the angle between the path and the axis. The axis is upright and the path is level." },
          solution: ["The axis is upright and the path is level, so they are square to each other and the cross product is full.", `2 m v ω = 2 × ${m} × ${num(v)} × ${num(W)} = ${num(F)} N, to the side of the path.`],
          sense: `That is like a sideways push with the weight of ${num(F / g, 2)} kg.`,
          // From the ground: how fast m ω r² grows on the way out is a twist. Divided by r it is the sideways push.
          proof: () => (m * W * ((R + v * 1e-4) ** 2 - (R - v * 1e-4) ** 2)) / 2e-4 / R,
        };
      }
      if (level === 2) {
        const [thing, M, v] = r.pick([["An airliner", 70000, 250], ["An airliner", 180000, 240], ["A small plane", 1200, 60], ["A fast train", 400000, 80], ["A freight train", 2000000, 20], ["A car", 1500, 30], ["A truck", 20000, 25], ["A ship", 5000000, 10]] as const), lat = r.pick([10, 20, 30, 35, 40, 50, 55, 60, 70]), way = r.pick(LEVEL), ns = way === "north" || way === "south";
        const full = 2 * M * v * EARTH_SPIN, F = ns ? full * sin(lat) : full, line = `2 × ${M < 1e6 ? num(M) : `(${num(M)})`} × ${v} × 7.3 × 10⁻⁵`;
        return {
          question: `${thing} of ${num(M)} kg moves ${toward(way)} at ${v} m/s, at latitude ${lat} degrees. The Earth turns at 7.3 × 10⁻⁵ rad/s. How large is the whole Coriolis force on it?`,
          right: { value: F, why: ns ? `The path makes an angle of ${lat} degrees with the Earth's axis, so the size is ${line} × sin ${lat}° = ${num(F)} N.` : `East and west are square to the axis everywhere on Earth, so nothing is lost: ${line} = ${num(F)} N.` },
          wrong: [
            ns ? miss(full, `That would be right for a path square to the axis. Here the path and the axis are ${lat} degrees apart, so the cross product is smaller.`, "wrong-part", `${line} = ${num(full)} N`) : miss(full * sin(lat), "The sine of the latitude belongs to a path to the north or south. A path to the east or west is square to the axis at every latitude.", "wrong-part", `${line} × sin ${lat}° = ${num(full * sin(lat))} N`),
            miss(full * cos(lat), ns ? "The cosine gives the part of the motion along the axis. A cross product drops that part and keeps the other." : "The path is square to the axis, so no share has to be taken at all.", "wrong-part", `${line} × cos ${lat}° = ${num(full * cos(lat))} N`),
            miss(F / 2, "The 2 is missing. Two things of equal size add up here: ground of another speed, and an arrow that is swung around.", "one-of-two", `The same without the 2: ${num(F / 2)} N`),
          ],
          typed: { unit: "N", hint: `What is the angle between ${way} and the Earth's axis at this place? At the equator, north runs along the axis.` },
          solution: ["The push is 2 m v × ω. Its size is 2 m v ω times the sine of the angle between the path and the axis.", ns ? `At latitude ${lat} degrees the axis rises ${lat} degrees above the northern horizon. That is the angle between the axis and the line from north to south.` : `The axis lies in the plane of north and up. A path toward the ${way} is square to that plane, so the angle is 90 degrees at every latitude.`, ns ? `${line} × sin ${lat}° = ${num(F)} N.` : `${line} = ${num(F)} N.`],
          sense: `Its weight is ${num(M * g)} N, so this is ${num((F / (M * g)) * 100, 2)} percent of it. No wonder that nobody on board notices.`,
          // From space. North: the L about the Earth's axis has to shrink as the way around gets shorter. East: the circle around the axis is run faster.
          proof: () => { const R = EARTH_RADIUS, q = lat * RAD, off = (a: number) => R * Math.cos(a), dt = 1; return ns ? Math.abs((M * EARTH_SPIN * (off(q + (v * dt) / R) ** 2 - off(q - (v * dt) / R) ** 2)) / (2 * dt)) / off(q) : (M * ((EARTH_SPIN * off(q) + v) ** 2 - (EARTH_SPIN * off(q)) ** 2 - v ** 2)) / off(q); },
        };
      }
      if (r.chance(0.5)) {
        const R = r.pick([2, 2.5, 3, 4]), v = r.pick([0.8, 1, 1.2, 1.5]), along = r.chance(0.5), s = along ? 1 : -1, put = [W * W * R, 2 * W * v, (v * v) / R], total = put[0] + s * put[1] + put[2], F = m * total, turned = round(put[0] - s * put[1] + put[2] + 1, 9) - 1;
        if (Math.abs(total) < 0.15 || put[0] > 2.6) return null;
        return {
          question: `${who}, ${m} kg, walks around on a carousel, ${num(R)} m from the middle, at ${num(v)} m/s over the floor and ${along ? "along with" : "against"} the turning. The carousel turns at ${num(W)} rad/s. How hard must the floor push ${who} toward the middle?`,
          right: { value: F, why: `Seen from the ground ${who} moves at ${n4(W * R)} ${along ? "+" : "−"} ${num(v)} = ${n4(W * R + s * v)} m/s on a circle of ${num(R)} m, and m v²/r is ${num(F)} N.` },
          wrong: [
            miss(m * (put[0] + put[2]), "The Coriolis force is missing. It comes with every motion over the floor, and for a walk around the middle it points straight in or out.", "extra-forces-mixed", `${n4(put[2])} + ${n4(put[0])} = ${n4(put[0] + put[2])} for each kilogram`, `${m} × ${n4(put[0] + put[2])} = ${num(m * (put[0] + put[2]))} N`),
            miss(m * turned, `The Coriolis force got the wrong direction. Walking ${along ? "along with" : "against"} the turning, it throws you ${along ? "outward" : "inward"}, so the floor needs to push ${along ? "more" : "less"}.`, "wrong-side", `${n4(put[2])} ${along ? "−" : "+"} ${n4(put[1])} + ${n4(put[0])} = ${n4(turned)}`, `${m} × ${br(turned)} = ${num(m * turned)} N`),
            miss(m * put[0], `That is what someone needs who stands still at this place. ${who} is walking.`, "extra-forces-mixed", `${m} × ${num(W)}² × ${num(R)} = ${num(m * put[0])} N`),
            miss(m * put[2], "That would be right on a floor that does not turn.", "extra-forces-mixed", `${m} × ${num(v)}² / ${num(R)} = ${num(m * put[2])} N`),
          ],
          typed: { unit: "N", hint: `Either count as ${who} does, with v²/r and both extra forces. Or look from the ground: how fast does ${who} really move?` },
          solution: [`Count for each kilogram, as ${who} does. The path is a circle, so an inward push of v²/r = ${num(put[2], 4)} N is needed for it.`, `The outward throw of the place is ω² r = ${num(put[0], 4)} N. The floor has to hold against it.`, `The Coriolis force is 2 v ω = ${num(put[1], 4)} N, ${along ? "outward here, so the floor has to hold against that as well" : "inward here, so it does a part of the work"}.`, `${num(put[2], 4)} + ${num(put[0], 4)} ${along ? "+" : "−"} ${num(put[1], 4)} = ${num(total, 4)} N for each kilogram, and ${m} times that is ${num(F)} N.`],
          sense: `From the ground it is one line: (ω r ${along ? "+" : "−"} v)²/r. Multiply out the square, and the three parts appear.`,
          // From the ground: three places a moment apart give the acceleration.
          proof: () => { const rate = W + (s * v) / R, q = 1e-3, p: V = [R, 0, 0]; return (m * len(sum(sum(swing(p, q), swing(p, -q)), p, -2)) * rate * rate) / (q * q); },
        };
      }
      const v = r.pick([200, 220, 240, 250, 260, 280, 300]), east = r.chance(0.5), s = east ? 1 : -1, c = 2 * m * v * EARTH_SPIN, own = (m * v * v) / EARTH_RADIUS, F = c + s * own;
      return {
        question: `${who}, ${m} kg, flies along the equator toward the ${east ? "east" : "west"} at ${v} m/s. The Earth has a radius of 6.37 × 10⁶ m and turns at 7.3 × 10⁻⁵ rad/s. How much ${east ? "less" : "more"} does the seat have to push up than if the plane stood still at the equator?`,
        right: { value: F, why: `The Coriolis force points ${east ? "up" : "down"} and makes ${n4(c)} N. The path also bends around the Earth. That uses up m v²/r = ${n4(own)} N of gravity's pull, so the seat pushes that much less. Together: ${n4(c)} ${east ? "+" : "−"} ${n4(own)} = ${num(F)} N.` },
        wrong: [
          miss(c, "That is the Coriolis force. But even over an Earth that did not turn, a fast plane goes around a huge circle, and that needs a push toward the center as well.", "one-of-two", `2 × ${m} × ${v} × 7.3 × 10⁻⁵ = ${num(c)} N`),
          miss(own, "That is only what the curved path takes. The Earth turns too, and with the motion over it comes the Coriolis force.", "extra-forces-mixed", `${m} × ${v}² / (6.37 × 10⁶) = ${num(own)} N`),
          miss(c - s * own, `The two effects are put together with the wrong sign. The curved path always takes a push downward. The Coriolis force points ${east ? "up" : "down"} for a flight to the ${east ? "east" : "west"}.`, "wrong-side", `${n4(c)} ${east ? "−" : "+"} ${n4(own)} = ${num(c - s * own)} N`),
          miss(c / 2 + s * own, "The 2 of the Coriolis force is missing.", "one-of-two", `${n4(c / 2)} ${east ? "+" : "−"} ${n4(own)} = ${num(c / 2 + s * own)} N`),
        ],
        typed: { unit: "N", hint: "Two things differ from standing still: the Coriolis force of the motion, and the circle around the Earth on which the plane flies." },
        solution: [`Coriolis: the path is square to the axis, so the size is 2 × ${m} × ${v} × 7.3 × 10⁻⁵ = ${num(c, 4)} N. Toward the ${east ? "east, v × ω points up, away from the Earth" : "west, v × ω points down, toward the Earth"}.`, `Over the ground the plane also goes around the Earth in a circle. For that it needs m v²/r = ${m} × ${v}² / (6.37 × 10⁶) = ${num(own, 4)} N toward the center, so gravity has that much less to press into the seat.`, `The outward throw of the place, m ω² r, is there for a plane at rest too, so it does not count as a difference.`, `The seat pushes ${num(c, 4)} ${east ? "+" : "−"} ${num(own, 4)} = ${num(F)} N ${east ? "less" : "more"}.`],
        sense: `The weight is about ${num(m * g, 2)} N, so this is well below one percent. Research ships that measure gravity have to correct for it all the same.`,
        // From space: the plane runs a circle at ω r ± v, and at rest it runs it at ω r.
        proof: () => Math.abs((m * ((EARTH_SPIN * EARTH_RADIUS + s * v) ** 2 - (EARTH_SPIN * EARTH_RADIUS) ** 2)) / EARTH_RADIUS),
      };
    },
  },
  {
    id: "arrow-is-kept", name: "The total arrow is kept",
    spot: "Someone on a chair that turns freely, or something floating in space, changes a spinning wheel inside. Nothing twists from outside.",
    teach: [
      "Think of a locked cash box with two owners. Money can move from one to the other, but the sum in the box stays the same. A person on a swivel chair and the wheel in the hands are two such owners. The bearing of the chair lets no twist about the upright line in or out. So whatever upright arrow the wheel loses, the person gets.",
      "Say the wheel has 5 up and you sit still. The sum is 5. Tilt the wheel until its axle is level, and it holds nothing upright any more. You have the 5. Tilt it on until it points down. Now it counts as −5, so you must have 10, for 10 − 5 is still 5. It surprises people that you end up with more than the wheel ever had. But you took 5 from it twice.",
      "Nobody has to push you from outside. While you tilt the wheel, it twists back against your hands, and that twist turns the chair.",
      "Spacecraft use this every day. A motor starts a wheel one way, and the craft begins to turn the other way. When the wheel is stopped, the craft stops too. It has turned to look somewhere else, and not a drop of fuel was used.",
    ],
    plan: [
      "Say about which line nothing twists from outside. That part of the total is kept.",
      "Write down what the wheel and the rest have before: up is plus, down is minus.",
      "Write down what the wheel has after. The rest has whatever is missing to the old total.",
      "If a speed is asked, divide by the moment of inertia of what turns.",
    ],
    say: {
      ask: "How can a satellite turn around when there is nothing out there to push against?",
      points: ["Its total angular momentum is zero and stays zero", "A motor spins up a wheel inside", "The satellite must take the opposite arrow, so it turns the other way", "Stop the wheel, and the satellite stops as well"],
      model: "It pushes against a wheel of its own. The total arrow is zero and has to stay zero, because nothing twists from outside. If a motor spins the wheel up one way, the satellite gets the same arrow the other way and turns slowly, because it is so much harder to turn. When it looks in the right direction, the motor brakes the wheel, and both are at rest again.",
    },
    step: "A wheel and a swivel chair",
    before: { lesson: "rotation", what: "why pushes from inside cannot change the total angular momentum" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), over = r.chance(0.6), half = over ? 2 : 1, deed = over ? "turns the wheel over, so that its arrow points down" : "tilts the wheel until its axle is level";
      if (level === 1) {
        if (r.chance(0.5)) {
          const L = r.int(4, 24) / 2;
          return {
            question: `${who} sits at rest on a chair that turns freely and holds a spinning wheel. Its arrow points up and has a length of ${num(L)} kg·m²/s. ${who} ${deed}. How much angular momentum about the upright line do ${who} and the chair have now?`,
            right: { value: half * L, why: `The total was ${num(L)} up and stays ${num(L)}. The wheel now has ${over ? `−${num(L)}` : "nothing upright"}, so ${who} and the chair have ${num(half * L)}.` },
            wrong: [
              over ? miss(L, `That is what the wheel hands over on the first half of the way, until its axle is level. From there to pointing down it hands over ${num(L)} more.`, "one-of-two", `Up ${num(L)}, so ${num(L)} for ${who}`) : miss(2 * L, "That much would be handed over if the wheel were turned all the way over, until its arrow points down. Here it stops halfway.", "other-question", `2 × ${num(L)} = ${num(2 * L)}`),
              miss(0, `${who} pushed only on the wheel, that is true. But the wheel pushes back, and that twist turns the chair.`, "who-twists-whom", "Only the wheel was turned, so nothing happens to the chair."),
              miss(3 * L, "That would leave the total larger than before. Count the wheel now, with its sign, and see what is missing.", "wrong-side"),
            ],
            typed: { unit: "kg·m²/s", hint: "What was the total before? What does the wheel count for now, with its sign? The rest must be with the person." },
            solution: [`The chair turns freely, so nothing from outside twists about the upright line. The total stays ${num(L)}.`, over ? `The wheel's arrow now points down, which counts as −${num(L)}.` : "The wheel's arrow is level now, so it has no upright part.", over ? `So ${who} and the chair have ${num(L)} + ${num(L)} = ${num(2 * L)}, because ${num(2 * L)} − ${num(L)} = ${num(L)}.` : `So ${who} and the chair have all of it: ${num(L)}.`],
            sense: "Turn the wheel back to where it was, and the chair must stop again. With this rule it does.",
            proof: () => handedOver(L, over ? PI : PI / 2),
          };
        }
        const craft = r.pick(["A satellite", "A space telescope", "A space probe", "A small space station"]), way = r.pick(ALL), stop = r.chance(0.3), turn = stop ? way : BACK[way];
        return {
          question: stop ? `${craft} floats without turning. Inside it a wheel spins with its arrow pointing ${toward(way)}. Now a brake brings the wheel to rest inside the craft. Which way does the spin arrow of the whole craft point then?` : `${craft} floats without turning. Inside it a motor starts a wheel, whose arrow points ${toward(way)}. Which way does the spin arrow of the rest of the craft point then?`,
          right: { text: capital(toward(turn)), value: turn, why: stop ? "The total was the arrow of the wheel, and it is kept. Now the whole craft carries it." : "The total was zero and stays zero. So the rest must have the opposite arrow." },
          wrong: [
            { ...pick(capital(toward(BACK[turn])), stop ? "Then the total would have turned around, and nothing from outside has twisted it." : "Then both would turn the same way, and the total would not be zero any more.", stop ? "who-twists-whom" : "arrow-not-change", stop ? "The brake twists against the spin, so the craft goes against it too." : "The wheel takes the craft along."), value: BACK[turn] },
            pick("Nowhere, the craft stays at rest", stop ? "The brake twists the wheel, and the wheel twists the craft back. The arrow of the wheel cannot vanish." : "The motor twists the wheel, and the wheel twists the motor back. The motor is bolted to the craft.", "who-twists-whom"),
          ],
          solution: ["Nothing twists the craft from outside, so the total arrow is kept.", stop ? `Before, all of it was in the wheel, pointing ${toward(way)}.` : `Before, the total was zero. Now the wheel has an arrow pointing ${toward(way)}.`, stop ? `When the wheel no longer turns inside, craft and wheel turn together and carry the same arrow, ${toward(turn)}.` : `The rest must have an equally long one the other way, ${toward(turn)}.`],
          sense: "The craft turns much more slowly than the wheel, because it is so much harder to turn.",
          // The pushes between wheel and craft at the rim, turned around for the craft and added up as r × F.
          proof: () => { const s = WAYS[way], p = WAYS[ALL.find((q) => dot(WAYS[q], s) === 0)!], push = times(cross(s, p), stop ? 1 : -1); return wayOf(cross(p, push)); },
        };
      }
      const J = r.pick([2.5, 3, 3.5, 4, 5, 6]);
      if (level === 2) {
        const M = r.pick([1.5, 2, 2.5, 3, 4]), R = r.pick([0.25, 0.3, 0.35]), n = r.pick([2, 3, 4, 5, 6]), I = M * R * R, w = 2 * PI * n, L = I * w, s = (half * L) / J, slow = (half * I * n) / J, period = r.chance(0.35), end = (x: number) => (period ? (2 * PI) / x : x), tail = (x: number) => (period ? `${n4(x)} rad/s, and 2π / ${n4(x)} = ${num(end(x))} s` : `${num(x)} rad/s`);
        // Faster than this nobody could hold on, and nobody could turn such a wheel over by hand.
        if (s > 5) return null;
        return {
          question: `${who} sits at rest on a chair that turns freely and holds a wheel of ${num(M)} kg with its axle upright. Nearly all of its mass is in the rim, ${num(R)} m from the axle, and it spins ${n} times a second. ${who} ${deed}. The chair, ${who} and what they carry have a moment of inertia of ${num(J)} kg·m². ${period ? "How many seconds does the chair take for one turn now?" : "How fast does the chair turn now?"}`,
          right: { value: end(s), why: `The wheel has L = ${n4(I)} × ${n4(w)} = ${n4(L)}. It hands over ${over ? "twice that" : "all of that"}, and ${over ? "2 × " : ""}${n4(L)} / ${num(J)} = ${tail(s)}.` },
          wrong: [
            miss(end(((3 - half) * L) / J), over ? "The wheel went from up to down. That hands over its L twice: once to get level, and once more to point down." : "The wheel was tilted only until its axle is level. For twice its L it would have to point down.", over ? "one-of-two" : "other-question", `${over ? "" : "2 × "}${n4(L)} / ${num(J)} = ${tail(((3 - half) * L) / J)}`),
            miss(end(slow), `You used ${n} turns a second as ω. One turn is 6.28 radians.`, "turns-not-radians", `L = ${n4(I)} × ${n} = ${n4(I * n)}`, `${over ? "2 × " : ""}${n4(I * n)} / ${num(J)} = ${tail(slow)}`),
            miss(period ? s : half * L, period ? "That is how fast the chair turns, in radians a second. A full turn is 6.28 radians." : "That is the angular momentum of the chair. Divide it by its moment of inertia to get the speed.", "other-question", period ? `${over ? "2 × " : ""}${n4(L)} / ${num(J)} = ${num(s)}` : `L = ${n4(L)}, and the chair gets ${over ? `twice that, ${num(2 * L)}` : "all of it"}`),
          ],
          typed: { unit: period ? "s" : "rad/s", hint: "First the L of the wheel: M R² times ω in radians a second. Then ask how much of it the chair must take over." },
          solution: [`The wheel: I = M R² = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m², and ω = ${n} × 2π = ${num(w, 4)} rad/s. So L = ${num(L, 4)} kg·m²/s, pointing up.`, over ? `After the flip it counts as −${num(L, 4)}. The total must stay +${num(L, 4)}, so the chair has twice ${num(L, 4)}.` : `With its axle level it has no upright part, so the chair has all of the ${num(L, 4)}.`, `The chair turns at ${over ? "2 × " : ""}${num(L, 4)} / ${num(J)} = ${num(s, period ? 4 : 3)} rad/s.`, ...(period ? [`One turn is 2π = 6.28 radians, so it takes 2π / ${num(s, 4)} = ${num(end(s))} s.`] : [])],
          sense: `The wheel makes ${n} turns in a second, and the chair needs ${num((2 * PI) / s, 2)} s for one. It is much harder to turn.`,
          proof: () => end(handedOver(L, over ? PI : PI / 2) / J),
        };
      }
      if (r.chance(0.5)) {
        const L = r.int(4, 16) / 2, s = L / J;
        return {
          question: `${who} sits at rest on a chair that turns freely and holds a wheel with its arrow pointing up, ${num(L)} kg·m²/s long. First ${who} turns the wheel over, so that it points down. Then ${who} presses a hand on the tire until the wheel no longer spins. Chair, ${who} and wheel together have a moment of inertia of ${num(J)} kg·m². How fast do they turn at the end?`,
          right: { value: s, why: `The total was ${num(L)} up and is never changed from outside. At the end everything turns together with it: ${num(L)} / ${num(J)} = ${num(s)} rad/s.` },
          wrong: [
            miss(2 * s, "That is right for the moment after the flip. But the hand that brakes the wheel is twisted back by it, and that changes the chair as well.", "who-twists-whom", `2 × ${num(L)} / ${num(J)} = ${num(2 * s)} rad/s`),
            miss(3 * s, "The wheel had its arrow down, so stopping it hands over something that points down. It has to be taken away, not added.", "wrong-side", `(2 × ${num(L)} + ${num(L)}) / ${num(J)} = ${num(3 * s)} rad/s`),
            miss(L, "That is the total angular momentum. Divide it by the moment of inertia of everything that turns with it.", "other-question"),
          ],
          typed: { unit: "rad/s", hint: "Follow the total about the upright line from the very beginning to the end. Does anything from outside ever change it?" },
          solution: [`At the start the total about the upright line is ${num(L)}, all of it in the wheel.`, `After the flip the wheel counts as −${num(L)}, and the chair has 2 × ${num(L)} = ${num(2 * L)}.`, `Braking the wheel takes its −${num(L)} to zero. The chair gets that −${num(L)}: ${num(2 * L)} − ${num(L)} = ${num(L)}.`, `So they turn at ${num(L)} / ${num(J)} = ${num(s)} rad/s, the way the wheel first turned.`],
          sense: "The flip in between makes no difference. If the hand had stopped the wheel at once, without a flip, the end would be the same.",
          proof: () => (handedOver(L, PI) - handedOver(L, PI / 2)) / J,
        };
      }
      const [craft, Js, Is] = r.pick([["A small satellite", [2, 3, 5], [0.001, 0.002]], ["A satellite", [200, 400, 600, 900], [0.02, 0.05]], ["A space telescope", [30000, 50000, 80000], [0.8, 1, 2]]] as const), A = r.pick([30, 45, 60, 90, 120, 180]), Jc = r.pick(Js), Iw = r.pick(Is), turns = ((Jc / Iw) * A) / 360;
      return {
        question: `${craft} is at rest and has a moment of inertia of ${num(Jc)} kg·m². It turns itself by ${A} degrees with a wheel inside, which has ${num(Iw)} kg·m². A motor starts the wheel and stops it again at the end. How many turns must the wheel make, seen from the stars?`,
        right: { value: turns, why: `The two arrows are always opposite and equally long, so the wheel turns ${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)} times as far as the craft. For ${A} degrees that is ${num(turns)} turns.` },
        wrong: [
          miss(Jc / Iw, `So many turns would swing the craft all the way around. It has to turn only by ${A} degrees.`, "other-question", `${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)}`),
          miss((Jc / Iw) * A, "Those are degrees. A full turn has 360 of them.", "turns-not-radians", `${num(Jc / Iw)} × ${A} = ${num((Jc / Iw) * A)}`),
          miss((Jc / Iw) * A * RAD, "Those are radians. A full turn has 6.28 of them.", "turns-not-radians", `${num(Jc / Iw)} × ${n4(A * RAD)} = ${num((Jc / Iw) * A * RAD)}`),
        ],
        typed: { unit: "turns", hint: "The total stays zero, so at every moment I ω of the wheel is as large as I ω of the craft. What does that say about the angles?" },
        solution: ["The total is zero all the time. So the arrows of wheel and craft are equally long and opposite at every moment.", `So the wheel always turns ${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)} times as fast as the craft, and then it also turns ${num(Jc / Iw)} times as far.`, `The craft makes ${A} / 360 = ${n4(A / 360)} of a turn, so the wheel makes ${num(Jc / Iw)} × ${num(A / 360, 4)} = ${num(turns)} turns.`],
        sense: "How fast it is done makes no difference to the number. The wheel may hurry or take its time.",
        // The motor twists both, one way and then back. Add up the angles in small steps until the craft has turned far enough.
        proof: () => { const T = 1, at = [0, 0, 0, 0], N = 2000; for (let i = 0; i < N; i++) { const twist = i < N / 2 ? T : -T; at[1] += twist / Jc; at[0] += at[1]; at[3] += twist / Iw; at[2] += at[3]; } return ((at[2] / at[0]) * A) / 360; },
      };
    },
  },
  {
    id: "sideways", name: "Push it and it goes sideways",
    spot: "A twist acts on something that spins fast: a leaning top, a hung wheel, a propeller in a turn. You are asked which way it goes, or which way it pushes back.",
    teach: [
      "Think of the Moon. The Earth pulls it straight down, all the time, and it never comes down. It has a large velocity already, and the pull adds a small piece at the side of that arrow. So the arrow swings around, and the Moon goes around with it. Take the speed away, and it would fall like a stone.",
      "A spinning top is the same story with another arrow. Its spin arrow is long. Gravity's twist adds a small piece in every moment, and that piece lies level, at the side. So the arrow swings around, and the top circles. Take the spin away, and the small piece is all there is. Then the top turns the way the twist says, and that is called falling over.",
      "When a wheel sits in a vehicle, go in three steps. First, where does the spin arrow point? Second, which way does its tip move when the vehicle turns? That is the arrow of the twist that the vehicle has to give to the wheel. Third, the wheel gives the opposite twist back, and that is what the vehicle feels.",
      "Try it with a motorcycle. The tops of the wheels go forward, so the arrow points left. Lean to the right, and this arrow tips upward. So the frame twists the wheel with an arrow that points up, and the wheel twists back with one that points down. Seen from above that is clockwise: the front wheel turns to the right, into the lean. The machine helps to steer itself.",
    ],
    see: {
      demo: { plot: "nutation" },
      guess: "Two equal wheels are held level by one end of the axle and let go at the same moment. One spins 3 times a second, the other does not spin. After a third of a second, how far has each one dropped, and has either one moved to the side?",
      saw: "The wheel without spin has already dropped more than 60 degrees, out of the graph at the top. The spinning one dipped a little and is nearly back up at that moment. It has swung about 21 degrees to the side instead. The same twist acts on both.",
    },
    plan: [
      "Draw the spin arrow with the right hand.",
      "Find the arrow of the twist, r × F. For something that is turned by hand, it points the way the tip of the spin arrow is moved.",
      "New arrow = old arrow + a small piece along the twist. So the tip moves the way the twist points.",
      "If you are asked what the vehicle feels, turn the twist around.",
    ],
    say: {
      ask: "Gravity pulls a leaning top straight down. Why does it go sideways?",
      points: ["Gravity's pull makes a twist, and its arrow is level", "A twist says how the spin arrow changes", "The top already has a long spin arrow", "A small level piece added to it only swings it around"],
      model: "Gravity pulls down, but what it does to a spin is a twist, and the arrow of that twist lies level, off to the side. A twist adds small pieces to the spin arrow that is already there. This arrow is long, so a small piece at its side does not tip it down. It only swings it around a little, again and again. Without spin there would be no arrow to swing, and the top would just fall.",
    },
    step: "Push it and it goes sideways",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.7)) {
          const a = r.pick(ALL), b = r.pick(ALL.filter((w) => w !== a && w !== BACK[a])), thing = r.pick(["A gyroscope in rings", "A flywheel on a loose axle", "A satellite", "A bicycle wheel that someone holds by the axle", "A wheel that floats in a space station"]);
          return {
            question: `${thing} spins fast, and its spin arrow points ${toward(a)}. For a moment a twist acts on it, and the arrow of that twist points ${toward(b)}. What does the spin arrow do?`,
            right: { text: `It swings a little ${toward(b)}`, value: b, why: `The twist adds a small piece that points ${toward(b)}. The new arrow is the old one plus this piece.` },
            wrong: [
              { ...pick(`It swings a little ${toward(BACK[b])}`, "The small piece is added along the twist, not against it.", "wrong-side"), value: BACK[b] },
              pick("It stays exactly where it is, because the spin holds against the twist", "No spin can switch a twist off. A long arrow is swung only by a small angle, but it is swung.", "spin-cancels-twist"),
              pick(`It jumps around and points ${toward(b)}`, "That would be the piece alone. The old arrow is long and is still there.", "goes-where-pushed"),
            ],
            solution: ["The torque is the rate at which the spin arrow changes. It does not say where the arrow points, but which way it moves.", `In a short moment a small piece is added, pointing ${toward(b)}.`, `The long old arrow plus this small piece still points nearly ${toward(a)}, but a little ${toward(b)} as well.`],
            sense: "The faster it spins, the longer the old arrow, and the smaller the angle for the same twist.",
            // Try all the ways in which the axle might swing, and see in which case the pieces of the rim need just this twist.
            proof: () => ALL.filter((w) => w !== a && w !== BACK[a]).find((w) => wayOf(times(rimTwist(WAYS[a], cross(WAYS[a], WAYS[w])), -1)) === b)!,
          };
        }
        const [thing, lean] = r.pick([["A toy top stands on its tip, leaning", "tip over"], ["A coin stands on its edge, leaning a little", "tip over"], ["A bicycle wheel hangs by one end of its level axle, held up", "swing"], ["A toy gyroscope sits on its stand, leaning", "tip over"], ["A pencil stands on its point, leaning", "tip over"]] as const), way = r.pick(LEVEL), hung = lean === "swing";
        return {
          question: `${thing} ${hung ? `on the ${BACK[way]} side, with the wheel out to the ${way}` : toward(way)}. It does not spin. What happens when you let go?`,
          right: { text: hung ? "The wheel swings straight down" : `It falls straight over, toward the ${way}`, value: "down", why: "There is no spin arrow to swing around. Gravity's twist starts a turning of its own, and that is falling." },
          wrong: [
            pick("It circles slowly", "Circling is a spin arrow being swung around. Here there is none.", "more-spin-more-circling"),
            pick("It stays as it is", "Gravity twists it, and nothing takes up this twist. A spin would not cancel the twist either, but it would give it something to do.", "spin-cancels-twist"),
          ],
          solution: ["Gravity pulls at the center, and the support holds at another place, so there is a twist.", "A twist adds to the spin arrow that is there. Here there is none, so the small piece is everything.", hung ? "The thing begins to turn along the twist, and that means the wheel swings down." : `The thing begins to turn along the twist, and that means it tips toward the ${way}.`],
          sense: "The law is the same as for a spinning top. Only the arrow at the start is different.",
          proof: () => wayOf(letGo(WAYS[way], 0, 0.1)),
        };
      }
      if (level === 2) {
        const out = r.pick(LEVEL), clock = r.pick(CLOCKS), thing = r.pick(["A bicycle wheel", "A toy gyroscope", "A heavy flywheel", "A spinning disc"]), above = r.chance(0.4), L = clock === "clockwise" ? out : BACK[out], twist = cross(WAYS[out], WAYS.down), way = wayOf(times(twist, L === out ? 1 : -1)), around = cross(WAYS[out], WAYS[way])[2] > 0 ? "counterclockwise" : "clockwise";
        const say = (w: Way) => (above ? `In a level circle, ${cross(WAYS[out], WAYS[w])[2] > 0 ? "counterclockwise" : "clockwise"} from above` : `Level, ${toward(w)}`), key = above ? around : way, down = "On down, until it hangs below the string";
        return {
          question: `${thing} spins fast with its axle level. A string holds the ${BACK[out]} end of the axle, so the wheel is out to the ${out}. Seen from the string, the wheel turns ${clock}. You let go of it, and the axle dips by a tiny bit. ${above ? "How does the wheel move after that?" : "Which way does the wheel go after that?"}`,
          right: { text: say(way), value: key, why: `The spin arrow points ${toward(L)}. Gravity's twist, r × F, points ${toward(wayOf(twist))}, so the tip of the arrow moves that way${L === out ? ", and the wheel with it" : ". The wheel is at the other end, so it moves the opposite way"}.` },
          wrong: [
            { ...pick(say(BACK[way]), "Look again which way the spin arrow points, toward the string or away from it. If the wheel turned the other way around, you would be right.", "wrong-side"), value: above ? other(around) : BACK[way] },
            pick(down, "The first tiny dip is all. After that gravity's twist is busy swinging the spin arrow around, and none is left for tipping.", "goes-where-pushed"),
            pick("Nowhere, it stays where it is", "Then the spin arrow would not change, and gravity's twist would have no effect at all.", "spin-cancels-twist"),
          ],
          solution: [`The spin arrow: seen from the string the wheel turns ${clock}, so the right thumb points ${L === out ? "away from the string" : "back toward the string"}, ${toward(L)}.`, `The twist about the string: r points ${toward(out)}, and the weight points down. Curl from ${out} to down, and the thumb points ${toward(wayOf(twist))}.`, `The tip of the spin arrow moves ${toward(wayOf(twist))}. ${L === out ? "The wheel lies on that side, so it moves the same way." : "This arrow points from the wheel to the string, so the wheel swings the other way."}`, `So the wheel goes ${toward(way)}${above ? `. From ${out} to ${way} is ${around}, seen from above` : ""}.`],
          sense: "Turn the spin around, and the circling turns around as well. Gravity's twist has stayed the same.",
          // The motion worked out in small steps from rest, nods and all.
          proof: () => { const w = wayOf(letGo(WAYS[out], L === out ? 9 : -9, 1)); return above ? (cross(WAYS[out], WAYS[w])[2] > 0 ? "counterclockwise" : "clockwise") : w; },
        };
      }
      // On a vehicle the three directions are forward, left and up.
      const F: V = [1, 0, 0], S: V = [0, 1, 0], U: V = [0, 0, 1], minus = (v: V) => times(v, -1);
      const MOVES = [[U, "steers to the left"], [minus(U), "steers to the right"], [minus(S), "lifts its nose"], [S, "lowers its nose"], [F, "leans to the right"], [minus(F), "leans to the left"]] as const;
      const nose = ["steers to the left", "steers to the right", "lifts its nose", "lowers its nose"], bow = ["lifts its bow on a wave", "lowers its bow behind a wave"];
      const [who, body, part, looks, along, turns, front, steered] = r.pick([
        ["A small plane", "plane", "a propeller that turns", "as the pilot sees it", F, nose, "nose", "nose"],
        ["A plane with one jet engine", "plane", "a turbine that turns", "seen from behind", F, nose, "nose", "nose"],
        ["A ship", "ship", "a turbine lying along the ship. It turns", "seen from the stern", F, ["steers to the left", "steers to the right", ...bow], "bow", "bow"],
        ["A boat", "boat", "a flywheel lying flat in the hull. It turns", "seen from above", minus(U), ["leans to the right", "leans to the left", ...bow], "bow", "bow"],
        ["A motorcycle", "motorcycle", "two wheels that turn", "seen from its right side", S, ["leans to the right", "leans to the left"], "front", "front wheel"],
      ] as const);
      const move = r.pick(turns), W = MOVES.find(([, m]) => move.replace("bow", "nose").startsWith(m))![0], clock = body === "motorcycle" ? "clockwise" : r.pick(CLOCKS), L = times(along, clock === "clockwise" ? 1 : -1), back = cross(L, W);
      const effect = (v: V): string => { const [x, y, z] = v.map(Math.round); return y ? `It pushes the ${front} ${y > 0 ? "down" : "up"}` : z ? `It turns the ${steered} to the ${z > 0 ? "left" : "right"}` : `It tips the ${body} over to the ${x > 0 ? "right" : "left"}`; };
      const point = (v: V) => { const [x, y, z] = v.map(Math.round); return x ? (x > 0 ? "forward" : "backward") : y ? (y > 0 ? "to the left" : "to the right") : z > 0 ? "up" : "down"; };
      const added = point(minus(back)), how = r.pick(["fast", "at full speed", "at high speed"]);
      return {
        question: `${who} has ${part} ${how}, ${clock} ${looks}. Now the ${body} ${move}. What does the spin do to the ${body}?`,
        right: { text: effect(back), value: effect(back), why: `The spin arrow points ${point(L)}, and the move swings its tip ${added}. So the wheel is twisted with an arrow pointing ${added}, and it twists back with one pointing ${point(back)}.` },
        wrong: [
          pick(effect(minus(back)), `That is the twist that the ${body} gives to the wheel. The question asks for the opposite one, which the wheel gives back.`, "who-twists-whom"),
          pick("It holds straight against the move", "A fast wheel does not answer in the direction in which it is turned. It answers at a right angle.", "spin-cancels-twist"),
          pick("Nothing, since it goes on spinning just as fast", "The length of the arrow stays the same. But its direction is changed, and that takes a twist too.", "arrow-not-change"),
        ],
        solution: [`Where does the spin arrow point? It turns ${clock} ${looks}, so the right thumb points ${point(L)}.`, `The ${body} ${move}. That moves the tip of the arrow ${added}, so this is the way the twist on the wheel points.`, `The wheel twists the ${body} back, with an arrow pointing ${point(back)}. Put your right thumb there and look at your fingers.`, `${effect(back)}.`],
        sense: "Turn one thing around, the spin or the move, and the effect turns around. Turn both, and it stays the same.",
        proof: () => effect(rimTwist(L, W)),
      };
    },
  },
  {
    id: "circling-rate", name: "How fast it circles",
    spot: "A spin, a weight and a distance are given, and you are asked how fast the axle goes around. Or something that circles slowly, like the Earth's axis, has to be timed.",
    teach: [
      "Two people carry ladders on their shoulders, one ladder 2 m long, the other 10 m. Both turn until the far end has moved 1 m to the side. The short ladder has turned a lot, the long one hardly at all. The angle is the way of the tip divided by the length.",
      "The spin arrow L is such a ladder. Gravity's twist τ moves its tip to the side, by τ in every second. So the angle in each second is τ divided by L. That is the whole rule: Ω = τ/L.",
      "With numbers: a wheel of 20 N hangs 0.15 m from the string. The twist is 3 N·m. If L is 6, the axle turns 0.5 radians in each second. A full circle has 6.28 radians, so it takes 12.6 seconds. Spin it twice as fast, L is 12, and one circle takes 25 seconds.",
      "For a fast top it makes no difference how much it leans. An axle that stands more upright is twisted less, because the center is less far out. But the level part of L, the only part that goes around, has shrunk by the same share.",
    ],
    see: {
      demo: { plot: "precess" },
      guess: "The wheel spins 3 times a second and hangs 20 cm from the string. It circles about 11 times a minute. What will happen if you spin it 6 times a second: about 22 circles a minute, 11, or 5.5?",
      saw: "It is 5.5. Twice the spin makes the arrow twice as long, and the same twist swings it only half as fast. Now halve the distance to 10 cm as well. That halves the twist, and so the circling once more.",
    },
    plan: [
      "Find the twist: weight times the distance from the support to the center.",
      "Find the arrow: L = I ω, with ω in radians a second.",
      "Divide the twist by the arrow. That is Ω in radians a second.",
      "If a time is asked, a full circle is 6.28 radians.",
    ],
    say: {
      ask: "Why does a toy top circle faster and faster just before it falls?",
      points: ["Rubbing takes away its spin, so its arrow gets shorter", "Gravity's twist stays about the same", "The same small piece swings a short arrow through a larger angle", "The rate is τ/L, with L below the line"],
      model: "Gravity twists the top about as hard as at the beginning, so in every second the tip of the spin arrow is moved by the same small piece. But rubbing has made the arrow shorter and shorter. The same step at the tip of a short arrow is a larger angle. So the circling speeds up as the spin runs down.",
    },
    step: "How fast does it circle?",
    before: { lesson: "rotation", what: "torque as force times lever arm, and angular momentum as I times ω" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const [what, T] = r.pick([["The axis of the Earth", 26000], ["The axis of Mars", 170000], ["The tilted orbit of the Moon", 18.6]] as const), back = r.chance(0.5), A = r.pick([2, 5, 10, 15, 20, 30, 45, 60, 90, 120]), whole = back && T > 1000, t = whole ? Math.round((T * A) / 360) : (T * A) / 360;
          if (T === 18.6 && A < (back ? 30 : 10)) return null;
          return {
            question: back ? `${what} swings around slowly, once in ${num(T)} years. By how many degrees does it swing around in ${num(t)} years?` : `${what} swings around slowly, once in ${num(T)} years. How many years does it take for ${A} degrees?`,
            right: back ? { value: A, why: `${num(t)} years are ${n4(t / T)} of a full circle, and ${n4(t / T)} × 360 = ${num(A)} degrees.` } : { value: t, why: `${A} degrees are ${A}/360 of a full circle, so it takes ${A}/360 of ${num(T)} years.` },
            wrong: back ? [
              miss(A * RAD, "Those are radians. The question asks for degrees, and a full circle has 360 of them.", "turns-not-radians", `2π × ${num(t)} / ${num(T)} = ${num((2 * PI * t) / T)}`),
              miss(A / 360, "That is the share of a full circle. In degrees it is 360 times as much.", "other-question", `${num(t)} / ${num(T)} = ${num(t / T)}`),
              miss(T / t, "That is how many such spans of time make a full circle.", "other-question", `${num(T)} / ${num(t)} = ${num(T / t)}`),
            ] : [
              miss((T * A) / (2 * PI), "You divided by 6.28. That goes with radians, and here the angle is in degrees.", "turns-not-radians", `${num(T)} × ${A} / (2π) = ${num((T * A) / (2 * PI))}`),
              miss(T / 360, "That is the time for a single degree.", "other-question", `${num(T)} / 360 = ${num(T / 360)}`),
              miss(T / A, `That would be right if the full circle had ${A} parts. It has 360 degrees.`, "other-question", `${num(T)} / ${A} = ${num(T / A)}`),
            ],
            typed: { unit: back ? "degrees" : "years", hint: "It swings around evenly. What share of the full circle is this?" },
            solution: back ? [`It swings evenly, so in ${num(t)} of ${num(T)} years it makes ${num(t)} / ${num(T)} = ${n4(t / T)} of a circle.`, `A circle has 360 degrees: ${n4(t / T)} × 360 = ${num(A)} degrees.`] : [`It swings evenly, so one degree takes ${num(T)} / 360 = ${num(T / 360, 4)} years.`, `${A} degrees take ${A} times as long: ${num(t)} years.`],
            sense: T === 26000 ? "In a lifetime of 72 years the Earth's axis moves on by about 1 degree of its circle. Old star maps show the difference." : T > 26000 ? "Mars swings much more slowly than the Earth. It is farther from the Sun, and no large moon pulls at its bulge." : "This swing decides in which years the Moon climbs especially high in the sky.",
            proof: () => { const each = 1000; let years = 0, angle = 0; while (back ? years < t * (1 - 1e-9) : angle < A * (1 - 1e-9)) { years += (back ? t : T / 360) / each; angle += ((back ? t : T / 360) / each / T) * 360; } return back ? angle : years; },
          };
        }
        const [thing, weights, dists, spins] = r.pick([["A bicycle wheel", [15, 20, 25, 30], [0.1, 0.12, 0.15, 0.2], [3, 4, 5, 6, 8]], ["A heavy flywheel", [80, 100, 120], [0.1, 0.2, 0.25], [20, 30, 40, 50]], ["A toy gyroscope", [0.8, 1, 1.2], [0.02, 0.025, 0.03], [0.015, 0.02, 0.025, 0.03]]] as const), w = r.pick(weights), d = r.pick(dists), L = r.pick(spins), t = w * d, rate = t / L, time = r.chance(0.5);
        return {
          question: `${thing} spins with an angular momentum of ${num(L)} kg·m²/s and its axle level. It weighs ${num(w)} N and is held up at a point on the axle, ${num(d)} m from its center. ${time ? "How many seconds does the axle take to swing around once?" : "How fast does the axle swing around?"}`,
          right: { value: time ? (2 * PI) / rate : rate, why: `The twist is ${num(w)} × ${num(d)} = ${num(t)} N·m, and Ω = ${num(t)} / ${num(L)} = ${num(rate, time ? 4 : 3)} rad/s.${time ? ` A circle of 2π = 6.28 radians takes 2π / ${n4(rate)} = ${num((2 * PI) / rate)} s.` : ""}` },
          wrong: [
            miss(time ? 2 * PI * rate : 1 / rate, "The fraction is turned over. A longer spin arrow is swung around more slowly, so L belongs below.", "more-spin-more-circling", `Ω = ${num(L)} / ${num(t)} = ${num(1 / rate, time ? 4 : 3)}`, ...(time ? [`2π / ${n4(1 / rate)} = ${num(2 * PI * rate)} s`] : [])),
            miss(time ? rate : t, time ? "That is how fast it swings, in radians a second. A full circle has 6.28 radians." : "That is gravity's twist, in newton meters. Now divide it by the spin arrow.", "other-question", time ? `${num(t)} / ${num(L)} = ${num(rate)}` : `${num(w)} × ${num(d)} = ${num(t)}`),
            time ? miss(1 / rate, "That is the time for one radian. A full circle has 6.28 of them.", "turns-not-radians", `1 / ${n4(rate)} = ${num(1 / rate)} s`) : miss(w / L, `The lever arm is missing. A weight held at its own center would not twist the wheel at all.`, "wrong-part", `${num(w)} / ${num(L)} = ${num(w / L)}`),
          ],
          typed: { unit: time ? "s" : "rad/s", hint: "First the twist: weight times distance. Then Ω = τ/L." },
          solution: [`Gravity's twist is ${num(w)} × ${num(d)} = ${num(t)} N·m.`, `It moves the tip of an arrow that is ${num(L)} long. The angle in each second is ${num(t)} / ${num(L)} = ${num(rate, time ? 4 : 3)} ${round(rate, 4) === 1 ? "radian" : "radians"}.`, ...(time ? [`A full circle has 2π = 6.28 radians: 2π / ${num(rate, 4)} = ${num((2 * PI) / rate)} s.`] : [])],
          sense: time ? "With twice the spin it would take twice as long." : `One full circle takes 2π / ${n4(rate)} = ${num((2 * PI) / rate)} s.`,
          proof: () => { const T = onceAround(L, w, d); return time ? T : (2 * PI) / T; },
        };
      }
      if (level === 2) {
        const [thing, masses, radii, spins, dists] = r.pick([["A bicycle wheel", [1.5, 2, 2.5, 3], [0.25, 0.3, 0.35], [3, 4, 5, 6, 8], [0.1, 0.12, 0.15, 0.2]], ["A brass wheel", [0.2, 0.25, 0.4], [0.04, 0.05], [30, 40, 50, 60], [0.03, 0.04, 0.05]], ["An iron flywheel", [8, 10, 15], [0.2, 0.25], [10, 15, 20, 25], [0.2, 0.25, 0.3]]] as const);
        const M = r.pick(masses), R = r.pick(radii), n = r.pick(spins), d = r.pick(dists), I = M * R * R, w = 2 * PI * n, L = I * w, t = M * g * d, rate = t / L, T = (2 * PI) / rate;
        return {
          question: `${thing} of ${num(M)} kg has nearly all of its mass in the rim, ${num(R)} m from the axle. It spins ${n} times a second with its axle level, and a string holds the axle ${num(d)} m from the center of the wheel. How many seconds does it take to circle around the string once?`,
          right: { value: T, why: `τ = ${n4(t)} N·m and L = ${n4(I)} × ${n4(w)} = ${num(L)} kg·m²/s, so Ω = τ/L = ${n4(rate)} rad/s. A circle takes 2π / ${n4(rate)} = ${num(T)} s.` },
          wrong: [
            miss(T / (2 * PI), `You used ${n} turns a second as ω. In L = I ω the spin has to be in radians a second.`, "turns-not-radians", `L = ${n4(I)} × ${n} = ${n4(I * n)}`, `2π × ${n4(I * n)} / ${n4(t)} = ${num(T / (2 * PI))} s`),
            miss(2 * PI * rate, "The fraction is turned over: the twist belongs on top and L below.", "more-spin-more-circling", `Ω = ${n4(L)} / ${n4(t)} = ${n4(1 / rate)} rad/s`, `2π / ${n4(1 / rate)} = ${num(round(2 * PI * rate))} s`),
            miss(rate, "That is how fast it circles, in radians a second. The question asks for the seconds of a full circle.", "other-question", `${n4(t)} / ${n4(L)} = ${num(rate)}`),
          ],
          typed: { unit: "s", hint: "Three steps: the arrow L = M R² ω, the twist M g d, and Ω = τ/L. Then see how long 6.28 radians take." },
          solution: [`The spin arrow: I = M R² = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m², ω = ${n} × 2π = ${num(w, 4)} rad/s, so L = ${num(L, 4)} kg·m²/s.`, `The twist: the weight is ${num(M)} × 9.8 = ${num(M * g)} N, and it pulls ${num(d)} m from the string. That makes ${num(t, 4)} N·m.`, `The circling: Ω = ${num(t, 4)} / ${num(L, 4)} = ${num(rate, 4)} rad/s.`, `One circle is 2π = 6.28 radians: 2π / ${num(rate, 4)} = ${num(T)} s.`],
          sense: `In that time the wheel itself makes ${num(n * T, 2)} turns. The circling is much slower than the spin, as it has to be.`,
          proof: () => onceAround(L, M * g, d),
        };
      }
      if (r.chance(0.5)) {
        const M = r.pick([0.08, 0.1, 0.12, 0.15, 0.2]), d = r.pick([0.025, 0.03, 0.04, 0.05]), L = r.pick([0.01, 0.012, 0.015, 0.018, 0.02, 0.025, 0.03, 0.035]), lean = r.pick([10, 15, 20, 25, 30, 35, 40, 50]), full = M * g * d, rate = full / L;
        // A top that is too slow does not circle like this. It staggers, or falls. (Its moment of inertia about the tip is about 1.4 M d².)
        if ((4 * full * 1.4 * M * d * d * cos(lean)) / (L * L) > 0.1 || rate < 0.8) return null;
        return {
          question: `A top of ${num(M)} kg spins fast on its tip, with an angular momentum of ${num(L)} kg·m²/s. Its center of mass is ${num(d)} m from the tip, and it leans ${lean} degrees away from the upright. How fast does it circle?`,
          right: { value: rate, why: `The twist is M g d sin ${lean}°, and the level part of the arrow is L sin ${lean}°. The sine drops out: ${num(full)} / ${num(L)} = ${num(rate)} rad/s.` },
          wrong: [
            miss(rate * sin(lean), `The twist does shrink with the sine of the lean. But only the level part of L goes around, and that shrinks by the same share.`, "wrong-part", `${num(M)} × 9.8 × ${num(d)} × sin ${lean}° = ${n4(full * sin(lean))} N·m`, `${n4(full * sin(lean))} / ${num(L)} = ${num(rate * sin(lean))} rad/s`),
            miss(rate / sin(lean), "You took the level part of L, which is right, but the twist without its sine. The center is only d sin θ to the side of the tip.", "wrong-part", `${num(full)} / (${num(L)} × sin ${lean}°) = ${num(rate / sin(lean))} rad/s`),
            miss(1 / rate, "The fraction is turned over. The twist belongs on top.", "more-spin-more-circling", `${num(L)} / ${num(full)} = ${num(1 / rate)}`),
          ],
          typed: { unit: "rad/s", hint: "How far to the side of the tip is the center? And which part of the arrow L goes around in a circle?" },
          solution: [`The center is ${num(d)} × sin ${lean}° to the side of the tip, so the twist is ${num(M)} × 9.8 × ${num(d)} × sin ${lean}° = ${num(full * sin(lean), 4)} N·m.`, `The arrow L leans as well. Its upright part stays as it is, and only its level part goes around: ${num(L)} × sin ${lean}° = ${num(L * sin(lean), 4)}.`, `The tip of that part has to be moved by the twist: Ω = ${num(full * sin(lean), 4)} / ${num(L * sin(lean), 4)} = ${num(round(rate))} rad/s.`, "The sine stands above and below, so it cancels."],
          sense: "That is why you cannot see from the circling how far a fast top leans.",
          proof: () => (2 * PI) / onceAround(L, M * g, d, lean * RAD),
        };
      }
      const M = r.pick([2, 3, 4, 5]), d = r.pick([0.1, 0.15, 0.2]), m = r.pick([0.5, 1, 1.5, 2]), e = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), n = r.pick([10, 12, 15, 20, 25]), R = r.pick([0.08, 0.1, 0.12]), I = M * R * R, net = g * (M * d - m * e), T = (2 * PI * I * 2 * PI * n) / Math.abs(net);
      if (Math.abs(net) < 0.7 || T > 90) return null;
      const from = (t: number) => (T * t) / (4 * PI * PI * I), then = (t: number) => `${n4(t)} / ${n4((2 * PI) / T)} = ${num((t * T) / (2 * PI))} kg·m²/s, and with I that makes ${num(from(t))} turns a second`;
      return {
        question: `A gyroscope rests on a stand at a point of its level axle. On one side its wheel sits ${num(d)} m from the stand. The wheel has ${num(M)} kg, nearly all in the rim at ${num(R)} m. On the other side a weight of ${num(m)} kg hangs ${num(e)} m from the stand. The axle circles once in ${n4(T)} s. How many turns a second does the wheel make?`,
        right: { value: n, why: `The two weights twist against each other: ${num(M * g * d)} and ${num(m * g * e)} N·m leave ${num(Math.abs(net))} N·m. With Ω = 2π / ${n4(T)} rad/s, L = τ/Ω, and the spin follows from L = I ω.` },
        wrong: [
          miss(from(M * g * d), `You left out the weight on the other side. It takes ${num(m * g * e)} N·m away from the twist of the wheel.`, "one-of-two", `τ = ${num(M)} × 9.8 × ${num(d)} = ${num(M * g * d)} N·m`, `L = ${then(M * g * d)}`),
          miss(from(g * (M * d + m * e)), "The two weights are on opposite sides of the stand, so their twists point opposite ways.", "arrows-as-numbers", `${num(M * g * d)} + ${num(m * g * e)} = ${num(g * (M * d + m * e))} N·m`, `L = ${then(g * (M * d + m * e))}`),
          miss(n * 2 * PI, "That is ω in radians a second. A turn has 6.28 radians.", "turns-not-radians", `ω = ${num(n * 2 * PI)}`),
        ],
        typed: { unit: "turns a second", hint: "Work backward. The circling and the twist that is left give L. From L and I you get the spin." },
        solution: [`The wheel twists the axle one way with ${num(M)} × 9.8 × ${num(d)} = ${num(M * g * d)} N·m, the weight the other way with ${num(m)} × 9.8 × ${num(e)} = ${num(m * g * e)} N·m. What is left is ${num(Math.abs(net), 4)} N·m.`, `The axle circles at Ω = 2π / ${n4(T)} = ${num((2 * PI) / T, 4)} rad/s.`, `From Ω = τ/L, L = ${num(Math.abs(net), 4)} / ${num((2 * PI) / T, 4)} = ${num(I * 2 * PI * n, 4)} kg·m²/s.`, `The wheel has I = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m², so ω = ${num(2 * PI * n, 4)} rad/s. Divided by 2π = 6.28 that is ${n} turns a second.`],
        sense: "If the two twists were exactly equal, the axle would not circle at all, however fast the wheel spins.",
        // At one turn a second it would circle this fast. The time grows evenly with the spin.
        proof: () => T / onceAround(I * 2 * PI, Math.abs(net), 1),
      };
    },
  },
  {
    id: "nods", name: "The dip and the nods",
    spot: "An axle is held still and then let go. You are asked how deep it dips, how quickly it nods, or what a change of the spin does to that.",
    teach: [
      "Hang a bag of apples on a loose spring and let go. It does not stop where it would hang at rest. It falls through to twice that depth, comes up again, and bobs. The axle of a spinning wheel does the same when you let it go, though there is no spring to be seen.",
      "What plays the part of the spring is the spin. As the axle dips, L tilts down a little. Nothing twists about the upright line, so the axle must begin to circle to make up for it. And circling uses up a part of gravity's twist, because the arrow L has to be swung around. The deeper the dip, the faster the circling, and the less twist is left for falling.",
      "At one certain dip all of the twist is used up. This is where the axle would rest. Call it δ₀. Let go from level, it falls through to 2 δ₀, comes back up and nods. In the end rubbing leaves it at δ₀.",
      "The rule is δ₀ = τ J/L², where J says how hard it is to swing the whole wheel about its support. Why the square of L? A longer arrow needs less circling to use up the twist, τ/L. And it needs less dip to bring about a given circling, J/L for each unit. Each brings in one L. The nods themselves go with L/J: a longer arrow is like a stiffer spring.",
    ],
    see: {
      demo: { plot: "nutation" },
      guess: "At 3 turns a second the deepest dip is 6.6 degrees, with 3.2 nods in a second. Set the spin to 6. Will the dip be 3.3 degrees, or less? And will the nods get slower, as the circling does, or quicker?",
      saw: "The dip falls to 1.7 degrees, a quarter. The nods become twice as quick, 6.4 in a second. The average swing to the side, from the reading, goes from 66 to 33 degrees a second, a half. So there are three different rules for one change.",
    },
    plan: [
      "Name what is asked: the resting dip δ₀, the deepest dip 2 δ₀, the nods, or the circling.",
      "Take its own rule: δ₀ = τ J/L², nods with ω = L/J, circling τ/L on average.",
      "For a change of spin, see how often L stands in the rule, and where.",
      "The dip comes out in radians. Times 57.3 gives degrees.",
    ],
    say: {
      ask: "Why does the axle of a wheel dip a little before it circles? Could it not start circling at once?",
      points: ["Circling is a turning about the upright line", "Gravity has no twist about that line", "So the upright total must stay zero", "The dip tilts L down a little, and that pays for the circling"],
      model: "Circling around the string is a turning about the upright line, and gravity cannot twist anything about that line. So the total about it has to stay zero. The axle solves this by dipping. Then its long arrow points a little downward, and this small downward part balances the upward part of the circling. Without the dip it would have to circle for nothing.",
    },
    step: "Going deeper: how deep and how quick are the nods?",
    before: { lesson: "newtons-laws", what: "the block on a spring, whose place follows a cosine" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), slower = r.chance(0.3), f = slower ? 1 / k : k, n = r.pick([4, 5, 6, 8, 10, 12, 15]), what = r.int(0, 2), start = [r.pick([1.2, 1.5, 1.8, 2, 2.4]), r.pick([2, 3, 4, 5, 6]), r.pick([6, 8, 10, 12, 15])][what], unit = ["degrees", "nods a second", "circles a minute"][what];
        const rules = [1 / (f * f), f, 1 / f], names = ["the dip, which goes with 1/L²", "the nods, which go with L", "the circling, which goes with 1/L"], rule = ["The dip goes with 1/L²", "The nods go with L", "The circling goes with 1/L"][what], long = slower ? `shorter by a factor of ${num(k)}` : `${num(k)} times as long`, value = start * rules[what], turns = num(n * f), of = (x: number) => (x < 1 ? `divided by ${num(1 / x)}` : `times ${num(x)}`);
        if ((value > 11 && what === 0) || !Number.isInteger(n * f * 2) || n * f < 1.5) return null;
        const story = r.pick(["A gyroscope", "A bicycle wheel", "A heavy flywheel", "A brass disc"]);
        const others = [0, 1, 2].filter((i) => i !== what).sort((a) => (what === 0 ? (a === 2 ? -1 : 1) : a === 0 ? 1 : -1));
        return {
          question: `${story} spins ${n} times a second. Its axle is held level at one end and let go. ${["The deepest dip is", "The axle makes", "On average the axle makes"][what]} ${num(start)} ${unit}. ${what === 0 ? "How deep is the deepest dip" : `How many are there`} if it spins ${turns} times a second and everything else stays the same?`,
          right: { value, why: `The spin arrow is ${long}. ${rule}, so it is ${num(start)} ${of(rules[what])}, and that is ${num(value)}.` },
          wrong: [
            ...others.map((i) => miss(start * rules[i], `That is the rule for ${names[i]}.`, "same-rule-for-all", `${num(start)} ${of(rules[i])} = ${num(start * rules[i])}`)),
            miss(start, "Gravity's twist is the same as before, that is true. But the spin arrow it has to deal with has changed.", "goes-where-pushed", `The same weight, so still ${num(start)}`),
          ],
          typed: { unit, hint: "Three things, three rules: dip τ J/L², nods L/J, circling τ/L. Which one is asked for, and how does L stand in it?" },
          solution: [`${turns} instead of ${n} turns a second make the arrow L ${long}. Gravity's twist stays the same.`, `${rule}.`, `So it is ${num(start)} ${of(rules[what])}, and that is ${num(value)} ${round(value, 4) === 1 ? unit.replace(/s(?= |$)/, "") : unit}.`],
          sense: [`A ${slower ? "slower" : "faster"} wheel falls ${slower ? "more" : "less"} when it is let go. It fits.`, slower ? "A short arrow works like a loose spring, and loose springs are slow." : "A long arrow works like a stiff spring, and stiff springs are quick.", slower ? "A shorter arrow is easier to swing around, so it circles faster." : "A longer arrow is harder to swing around, so it circles more slowly."][what],
          proof: () => { const [a, b] = [nod(20, 0.5, 8), nod(20 * f, 0.5, 8)]; return start * (what === 0 ? b.deep / a.deep : what === 1 ? a.time / b.time : (b.deep * f) / a.deep); },
        };
      }
      const [thing, Ls, Js, Ts] = r.pick([["A bicycle wheel", [3, 4, 5, 6], [0.15, 0.2, 0.25], [2, 3, 4, 5]], ["A heavy flywheel", [20, 25, 30, 40], [0.8, 1, 1.2], [15, 20, 30]], ["A laboratory gyroscope", [1, 1.2, 1.5, 2], [0.03, 0.04, 0.05], [0.8, 1, 1.5, 2]]] as const), L = r.pick(Ls), J = r.pick(Js), t = r.pick(Ts), low = (t * J) / (L * L), deep = 2 * low, n = L / J;
      if (deep > 0.21 || deep < 0.008) return null;
      const about = `${thing} has a spin arrow L of ${num(L)} kg·m²/s. Gravity twists it with ${num(t)} N·m about the string that holds one end of the axle. For swinging the axle its moment of inertia is J = ${num(J)} kg·m².`;
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `${about} The axle is held level and let go. How deep is the deepest dip, in degrees?`,
          right: { value: deep / RAD, why: `The resting dip is τ J/L² = ${num(low)} radians, and the axle falls to twice that. ${num(deep)} radians are ${num(deep / RAD)} degrees.` },
          wrong: [
            miss(low / RAD, "That is δ₀, where the axle would rest. Let go from level, it falls through that place and just as far beyond.", "one-of-two", `${num(t)} × ${num(J)} / ${num(L)}² = ${num(low)} radians, or ${num(low / RAD)} degrees`),
            miss(deep, "That is the dip in radians. One radian is 57.3 degrees.", "turns-not-radians", `2 × ${n4(low)} = ${num(deep)}`),
            miss((2 * t * J) / L / RAD, "L stands in the rule as a square. One L comes from the circling that uses up the twist, the other from the dip that brings the circling about.", "same-rule-for-all", `2 × ${num(t)} × ${num(J)} / ${num(L)} = ${many((2 * t * J) / L, "radian")}, or ${num((2 * t * J) / L / RAD)} degrees`),
          ],
          typed: { unit: "degrees", hint: "First δ₀ = τ J/L². Then think of a weight that is hung on a spring and let go. How deep does it fall?" },
          solution: [`The resting dip is where circling uses up the whole twist: δ₀ = τ J/L² = ${num(t)} × ${num(J)} / ${num(L)}² = ${num(low, 4)} radians.`, `Let go from level, the axle swings about this place, between zero and 2 δ₀ = ${num(deep, 4)} radians.`, `One radian is 57.3 degrees: ${num(deep, 4)} × 57.3 = ${num(deep / RAD)} degrees.`],
          sense: "Without spin the wheel would swing straight down. The spin leaves only this small dip.",
          proof: () => nod(L, J, t).deep / RAD,
        };
        return {
          question: `${about} The axle is held level and let go. How many times does it nod in each second?`,
          right: { value: n / (2 * PI), why: `The nods follow the cosine of (L/J) t. L/J = ${num(L)} / ${num(J)} = ${num(n)} rad/s, and divided by 2π = 6.28 that is ${num(n / (2 * PI))} nods a second.` },
          wrong: [
            miss(n, "That is L/J in radians a second. A full nod, down and up, takes 6.28 radians.", "turns-not-radians", `${num(L)} / ${num(J)} = ${num(n)}`),
            miss(t / L / (2 * PI), "That is how often the axle circles around the string. The nods are much quicker and follow another rule.", "same-rule-for-all", `${num(t)} / ${num(L)} / (2π) = ${num(t / L / (2 * PI))}`),
            miss((2 * PI) / n, "That is the time for one nod, in seconds.", "other-question", `2π / ${n4(n)} = ${num((2 * PI) / n)}`),
          ],
          typed: { unit: "nods a second", hint: "The dip follows δ₀ (1 − cos(n t)) with n = L/J. By how much does n t grow in one nod?" },
          solution: ["The dip follows δ₀ (1 − cos(n t)), like a block on a spring, with n = L/J.", `n = ${num(L)} / ${num(J)} = ${num(n, 4)} radians a second.`, `The cosine repeats after 6.28 radians, so there are ${num(n, 4)} / (2π) = ${num(n / (2 * PI))} nods in a second.`],
          sense: `Gravity's twist of ${num(t)} N·m does not come in. It decides how deep the nods are, and not how quick.`,
          proof: () => 1 / nod(L, J, t).time,
        };
      }
      if (r.chance(0.5)) {
        const A = r.pick([0.5, 0.8, 1, 1.5, 2, 3, 4, 5]), need = Math.sqrt((2 * t * J) / (A * RAD));
        return {
          question: `${thing} hangs by one end of its axle. Gravity twists it with ${num(t)} N·m, and for swinging the axle its moment of inertia is J = ${num(J)} kg·m². When it is let go from level, it may never dip by more than ${num(A)} ${A === 1 ? "degree" : "degrees"}. How long must its spin arrow L be, at the least?`,
          right: { value: need, why: `The deepest dip is 2 τ J/L², and ${num(A)}° are ${n4(A * RAD)} radians. So L² = 2 × ${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num(need * need)}, and L = ${num(need)}.` },
          wrong: [
            miss(need / Math.SQRT2, "You used τ J/L². That is the dip where it would rest. On the first fall it goes twice as deep.", "one-of-two", `${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num((need * need) / 2)}, and the root is ${num(need / Math.SQRT2)}`),
            miss(Math.sqrt((2 * t * J) / A), "The dip went in as degrees. The rule gives it in radians.", "turns-not-radians", `2 × ${num(t)} × ${num(J)} / ${num(A)} = ${num((2 * t * J) / A)}, and the root is ${num(Math.sqrt((2 * t * J) / A))}`),
            miss(need * need, "That is L². The root is still missing.", "other-question", `2 × ${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num(need * need)}`),
          ],
          typed: { unit: "kg·m²/s", hint: "The deepest dip is 2 δ₀ = 2 τ J/L², in radians. Solve for L." },
          solution: [`A full turn of 360° is 2π radians, so ${num(A)}° are ${num(A)} × 2π / 360 = ${num(A * RAD, 4)} radians.`, "The deepest dip is twice the resting dip: 2 τ J/L².", `So L² = 2 τ J divided by the dip: 2 × ${num(t)} × ${num(J)} / ${num(A * RAD, 4)} = ${num(need * need, 4)}.`, `The root is L = ${num(need)} kg·m²/s.`],
          sense: "Half this dip takes only 1.41 times this spin, because L comes in as a square.",
          proof: () => solve((q) => A * RAD - nod(q, J, t).deep, need / 2, need * 2),
        };
      }
      const heat = (t * low) / 2;
      return {
        question: `${about} It is let go from level. After a while rubbing in the string has ended the nods, and the axle circles steadily at the dip δ₀. How much heat has the rubbing made?`,
        right: { value: heat, why: `Gravity's twist has done the work τ δ₀ = ${num(t)} × ${n4(low)} = ${num(2 * heat)} J. Half of it is now in the circling, ½ J (τ/L)² = ${num(heat)} J, so the other half has become heat.` },
        wrong: [
          miss(2 * heat, "That is all the work that gravity has done. A part of it is not lost, for the axle is circling now.", "one-of-two", `${num(t)} × ${n4(low)} = ${num(2 * heat)} J`),
          miss(4 * heat, "That is the work down to the deepest dip, 2 δ₀. When the nods are over, the axle is only δ₀ below the level.", "other-question", `${num(t)} × 2 × ${n4(low)} = ${num(4 * heat)} J`),
          miss((t * low) / 2 / RAD, "The dip has to go in as radians. A twist times an angle is work only then.", "turns-not-radians", `${n4(low)} radians = ${n4(low / RAD)}°`, `½ × ${num(t)} × ${n4(low / RAD)} = ${num((t * low) / 2 / RAD)}`),
        ],
        typed: { unit: "J", hint: "Compare the beginning and the end. What work has the twist done over the angle δ₀? And what energy is in the steady circling at τ/L?" },
        solution: [`The axle ends up lower by δ₀ = τ J/L² = ${num(t)} × ${num(J)} / ${num(L)}² = ${num(low, 4)} radians.`, `Gravity's twist has done the work τ δ₀ = ${num(t)} × ${num(low, 4)} = ${num(t * low)} J.`, `Now it circles at τ/L = ${num(t / L, 4)} rad/s, and that takes ½ J s² = ½ × ${num(J)} × ${num(t / L, 4)}² = ${num(heat)} J. That is half of the work.`, `The other half is heat: ${num(heat)} J.`],
        sense: "Always half and half, however fast the wheel spins. The same happens to a weight that is hung on a spring and let go: when it has come to rest, half of what gravity gave has become heat.",
        // Add a small rubbing to the nods, follow them until they are gone, and add up the heat on the way.
        proof: () => { let [x, v, q] = [0, 0, 0]; const dt = 0.004 / n, rub = n * 0.2; for (let i = 0; i < 25000; i++) { v += (t / J - n * n * x - rub * v) * dt; x += v * dt; q += J * rub * v * v * dt; } return q; },
      };
    },
  },
  {
    id: "special-axes", name: "When L leaves the spin",
    spot: "Something turns about a line that is not one of its own special axes: a crooked wheel, a slanted stick, a tossed book. Or two or three moments of inertia are given.",
    teach: [
      "Build L bit by bit. A bit of the body counts more, the farther it is from the axis. Every body has three special axes at right angles, along which L and the spin agree. For a box they run along its edges. Split the spin into parts along these three. Each part makes its own piece of L, and the piece is stretched by the moment of inertia for that axis. Large moment, long piece.",
      "Take moments of 3 and 1, and a spin with the parts 1 and 1. The spin slants halfway. But L has the parts 3 and 1, so it leans over toward the axis with the larger moment. For a ball all moments are equal, everything is stretched alike, and the two arrows agree.",
      "Now hold the spin fixed with a shaft. The body carries its L around, on a cone. The arrow keeps its length and changes its direction all the time, so there must be a twist all the time. The bearings supply it, first from one side and then from the other. That is the shaking of a crooked wheel.",
      "Or let the body fly. Then nothing twists it, L stays fixed in space, and the body has to move around it. If it spins about the axis with the largest or the smallest moment, a small slip runs in a small loop. About the middle one, the slips drive each other on, and it tumbles.",
    ],
    see: {
      demo: { plot: "tiltedwheel" },
      guess: "A thin disc is fixed to a shaft at a slant. At which slant are the shaft and L farthest apart: at a small one, at about 55 degrees, or at 90? And how far apart do they get for a ball, with the number 1?",
      saw: "For the disc the gap is largest near 55 degrees, and even there it is only 19.5 degrees. At 0 and at 90 the shaft is a special axis, and there is no gap. For a ball there is never one. A long rod, with the number 0.1, gets as far as 55 degrees.",
    },
    plan: [
      "Find the special axes. For a box they run along its edges, for a disc along its axle and across.",
      "Split the spin into its parts along them.",
      "Multiply each part by its own moment of inertia. These are the parts of L.",
      "If the spin is held by a shaft, L is carried around: the twist is ω times the part of L square to the shaft.",
      "If it flies freely, ask which moment is the middle one.",
    ],
    say: {
      ask: "The center of a car wheel sits exactly on its axle. Why does a garage still put small weights on the rim, some inside and some outside?",
      points: ["A wheel can be balanced at its center and still be crooked", "Then L does not lie along the axle", "It is carried around, and that takes a twist from the bearings", "The weights bring L back in line"],
      model: "A wheel that is balanced at its center does not pull the axle to one side. But if its mass is spread a little crooked, its L points a bit away from the axle. As the wheel turns, this arrow is carried around, and changing it takes a twist. The bearings have to give it, and they are shaken once in every turn. Weights at the right places on both sides bring L back onto the axle.",
    },
    step: "Three special axes",
    before: { lesson: "center-of-mass", what: "the moment of inertia of simple shapes, and why it grows with the square of the distance" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.6)) {
          const [thing, sides] = r.pick(BOXES), s = r.pick(sides), order = r.shuffle(s), text = (i: number) => `Along the ${s[i]} cm edge`;
          const across = (i: number) => s.filter((_, j) => j !== i).map((e) => num(e)).join(" and ");
          return {
            question: `${thing} has edges of ${order[0]}, ${order[1]} and ${order[2]} cm. You toss it so that it spins about a line along one of its edges. For which edge does it begin to tumble in the air?`,
            right: { text: text(1), value: 1, why: `The mass around this line reaches out by ${across(1)} cm. That gives the middle moment of inertia, and a small slip there grows.` },
            wrong: [
              { ...pick(text(0), `Around this line it is thin, with only ${across(0)} cm across, so it has the smallest moment of inertia. A slip there only runs in a small loop.`, "extreme-tumbles", "Spinning about the long edge looks shaky."), value: 0 },
              { ...pick(text(2), `Spun about this line it is wide, ${across(2)} cm, and has the largest moment of inertia. It flies like a plate.`, "extreme-tumbles", "Spinning wide like a plate looks shaky."), value: 2 },
              pick("For none of them, since nothing twists it in the air", "Nothing twists it, so L stays fixed. But the body can still turn over around this fixed arrow, and about the middle axis it does.", "l-follows-spin"),
            ],
            solution: ["Its special axes run along the edges. The moment of inertia about one edge comes from the other two: the wider the body is across the line, the larger the moment.", `About the ${s[0]} cm edge it is smallest, about the ${s[2]} cm edge largest, and about the ${s[1]} cm edge in between.`, "About the largest and the smallest, slips stay small. About the middle one they grow."],
            sense: "The middle edge always has the middle moment. So you only have to put the three lengths in order.",
            // Slices for the moments. Then each axis gets a small slip, and the three rates of the lesson are followed for a few turns.
            proof: () => {
              const I = [0, 1, 2].map((i) => { let all = 0; for (let k = 0; k < 40; k++) for (const [j, e] of s.entries()) if (j !== i) all += (((k + 0.5) / 40 - 0.5) * e) ** 2 / 40; return all; });
              return [0, 1, 2].find((i) => {
                const L = [0.02, 0.02, 0.02]; L[i] = 1;
                let far = 0;
                for (let k = 0; k < 6000; k++) { const w = L.map((x, j) => x / I[j]), dt = 0.01 * I[1], d = cross(L as unknown as V, w as unknown as V); d.forEach((x, j) => { L[j] += x * dt; }); far = Math.max(far, 1 - Math.abs(L[i])); }
                return far > 0.4;
              })!;
            },
          };
        }
        const [one, two] = r.pick([["axis P", "axis Q"], ["axis A", "axis B"], ["axis 1", "axis 2"]] as const), a = r.int(2, 9), b = r.not(1, 9, [a]), more = a > b ? one : two, less = a > b ? two : one, w = r.pick([2, 3, 4, 5]), thing = r.pick(["A large stone in space", "A small broken satellite", "A lost solar panel", "A lost antenna in space", "A boulder in space"]);
        return {
          question: `${thing} has a moment of inertia of ${a} kg·m² about ${one} and ${b} kg·m² about ${two}. These are two of its special axes. At this moment it turns about a line exactly halfway between them, with ${w} rad/s along each. Where does its angular momentum L point?`,
          right: { text: `Nearer to ${more}`, value: more, why: `The parts of L are ${a} × ${w} = ${a * w} along ${one} and ${b} × ${w} = ${b * w} along ${two}. The larger part pulls it over.` },
          wrong: [
            pick("Along the line it turns about", "That would need equal moments of inertia. Here the two parts of the spin are stretched by different amounts.", "l-follows-spin"),
            { ...pick(`Nearer to ${less}`, "It is easier to turn about that axis, so the same spin makes less angular momentum there, not more.", "wrong-side"), value: less },
            pick(`Exactly along ${more}`, "The other part of L is smaller, but it is there. Both parts add as arrows.", "one-of-two"),
          ],
          solution: ["Split the spin into its two parts. They are equal here.", `Each part is multiplied by its own moment: ${a} × ${w} = ${a * w} along ${one}, ${b} × ${w} = ${b * w} along ${two}.`, `The arrow made of ${a * w} and ${b * w} leans toward ${more}.`],
          sense: "If both moments were equal, as in a ball, L would lie exactly on the line of the spin.",
          proof: () => { const L = bits(sixWeights(a, b, (a + b) / 2 + Math.abs(a - b) / 2), [w, w, 0]); return L[0] > L[1] ? one : two; },
        };
      }
      if (level === 2) {
        const [thing, sizes] = r.pick([["A broken satellite", [10, 100]], ["An old rocket stage", [1000]], ["A boulder in space", [1, 10]], ["A space probe out of control", [10, 100]]] as const), [a, b] = r.pick([[2, 6], [3, 8], [4, 5], [5, 9], [6, 2], [8, 3], [9, 4], [10, 4], [3, 7], [7, 2]] as const), k = r.pick(sizes), I = [a * k, b * k], w = [r.int(1, 6) / 10, r.int(1, 6) / 10], P = [I[0] * w[0], I[1] * w[1]], L = Math.hypot(...P), spin = Math.hypot(...w);
        const parts = `${num(I[0])} × ${num(w[0])} = ${num(P[0])} and ${num(I[1])} × ${num(w[1])} = ${num(P[1])}`, kind = r.int(0, 2), at = (y: number, x: number) => Math.atan2(y, x) / RAD, gap = Math.abs(at(P[1], P[0]) - at(w[1], w[0])), E = (P[0] * w[0] + P[1] * w[1]) / 2;
        if (gap < 4) return null;
        const tell = `${thing} has moments of inertia of ${num(I[0])} kg·m² and ${num(I[1])} kg·m² about two of its special axes. At this moment its spin has a part of ${num(w[0])} rad/s along the first of them and ${num(w[1])} rad/s along the second.`, body = sixWeights(I[0], I[1], I[0] + I[1]);
        const answer = [
          { ask: "How large is its angular momentum L?", value: L, unit: "kg·m²/s", why: `The parts of L are ${parts}. At a right angle they make ${num(L)}.`, last: `They stand at a right angle: √(${num(P[0])}² + ${num(P[1])}²) = ${num(L)} kg·m²/s.`, sense: `If the whole spin of ${num(spin)} rad/s went with the larger moment, it would be ${num(spin * Math.max(...I))}. It has to be less than that.` },
          { ask: "How many degrees lie between its spin arrow and its L?", value: gap, unit: "degrees", why: `The spin lies ${num(at(w[1], w[0]))}° from the first axis. L has the parts ${num(P[0])} and ${num(P[1])}, so it lies ${num(at(P[1], P[0]))}° from it.`, last: `From the first axis the spin is ${num(at(w[1], w[0]), 4)}° away and L is ${num(at(P[1], P[0]), 4)}° away. The gap is ${num(gap)}°.`, sense: "L leans over toward the axis with the larger moment. For equal moments there would be no gap." },
          { ask: "How much energy is in its turning?", value: E, unit: "J", why: `Each axis has its own share, ½ I ω²: ${num((P[0] * w[0]) / 2)} + ${num((P[1] * w[1]) / 2)} = ${num(E)} J.`, last: `The energy is ½ L · ω, each part of L times the same part of the spin: ½ × (${num(P[0])} × ${num(w[0])} + ${num(P[1])} × ${num(w[1])}) = ${num(E)} J.`, sense: "Energies are plain numbers, so here the two shares do add, without any triangle." },
        ][kind];
        return {
          question: `${tell} ${answer.ask}`, right: { value: answer.value, why: answer.why },
          wrong: [
            [miss(P[0] + P[1], "The two parts of L stand at a right angle. They do not add like plain numbers.", "arrows-as-numbers", `${num(P[0])} + ${num(P[1])} = ${num(P[0] + P[1])}`), miss(Math.max(...I) * spin, "You took one moment of inertia for the whole spin. Each part of the spin has its own.", "l-follows-spin", `${num(Math.max(...I))} × ${n4(spin)} = ${num(Math.max(...I) * spin)}`), miss(Math.min(...I) * spin, "You took one moment of inertia for the whole spin. Each part of the spin has its own.", "l-follows-spin", `${num(Math.min(...I))} × ${n4(spin)} = ${num(Math.min(...I) * spin)}`)],
            [miss(at(P[1], P[0]), "That is the angle between L and the first axis. The question asks for the gap between L and the spin.", "other-question", `The tangent ${num(P[1])} / ${num(P[0])} belongs to ${num(at(P[1], P[0]))}°`), miss(at(w[1], w[0]), "That is the angle between the spin and the first axis. L does not lie on that axis.", "other-question", `The tangent ${num(w[1])} / ${num(w[0])} belongs to ${num(at(w[1], w[0]))}°`), miss(0, "There is no gap only when the spin runs along a special axis, or when the moments are equal.", "l-follows-spin", "L lies along the spin")],
            [miss((Math.max(...I) * spin * spin) / 2, "You took one moment of inertia for the whole spin. Each part of the spin has its own.", "l-follows-spin", `½ × ${num(Math.max(...I))} × ${n4(spin)}² = ${num((Math.max(...I) * spin * spin) / 2)} J`), miss(2 * E, "That is the dot product L · ω. The energy is half of it, as in ½ I ω².", "other-question", `${num(P[0] * w[0])} + ${num(P[1] * w[1])} = ${num(2 * E)} J`), miss((L * spin) / 2, "You multiplied the lengths of L and ω. They do not point the same way, so it takes the dot product, part by part.", "wrong-part", `½ × ${n4(L)} × ${n4(spin)} = ${num((L * spin) / 2)} J`)],
          ][kind],
          typed: { unit: answer.unit, hint: "Each part of the spin goes with its own moment of inertia. First find the two parts of L." },
          solution: ["The two parts of the spin lie along special axes, and there L is just I times ω, for each axis by itself.", `The parts of L are ${parts} kg·m²/s.`, answer.last],
          sense: answer.sense,
          // The same body made of six single weights, and r × p or ½ m v² added up over them.
          proof: () => { const s: V = [w[0], w[1], 0], M = bits(body, s); return [len(M), Math.acos(dot(M, s) / len(M) / len(s)) / RAD, body.reduce((e, q) => e + (q.m * len(cross(s, q.r)) ** 2) / 2, 0)][kind]; },
        };
      }
      if (r.chance(0.6)) {
        const m = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5]), a = r.pick([0.15, 0.2, 0.25, 0.3, 0.4]), slant = r.pick([20, 25, 30, 40, 50, 60, 65, 70]), w = r.pick([10, 12, 15, 20, 25, 30]), D = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), bearing = r.chance(0.5), L = 2 * m * a * a * w * sin(slant), t = L * cos(slant) * w, F = t / D, k = bearing ? 1 / D : 1, unit = bearing ? "N" : "N·m";
        if (t < 0.5 || t > 150 || D < 2 * a * cos(slant) + 0.05) return null;
        return {
          question: `A light stick is fixed by its middle to a shaft, at an angle of ${slant} degrees to it. At each end, ${num(a)} m from the middle, sits a weight of ${num(m)} kg. The shaft turns at a steady ${w} rad/s. ${bearing ? `It is held by two bearings ${num(D)} m apart, one on each side. How hard is each of them pushed sideways by the crooked stick?` : "How large a twist must the bearings supply all the time?"}`,
          right: { value: t * k, why: `L is square to the stick and ${num(L)} kg·m²/s long. The part of it square to the shaft, ${num(L * cos(slant))}, is carried around at ${w} rad/s, and that takes ${num(t)} N·m.${bearing ? ` Two opposite pushes ${num(D)} m apart make this twist with ${num(F)} N each.` : ""}` },
          wrong: [
            miss((t * k) / 2, "That is the share of a single weight. The other one, at the other end, twists the shaft the same way.", "one-of-two", `${num(m)} × ${num(a)}² × ${w}² × sin ${slant}° × cos ${slant}° = ${n4(t / 2)} N·m`, ...(bearing ? [`${n4(t / 2)} / ${num(D)} = ${num(F / 2)} N`] : [])),
            miss(t * k / cos(slant), "You used the whole L. Its part along the shaft stays as it is. Only the part square to the shaft is carried around.", "wrong-part", `${n4(L)} × ${w} = ${num(L * w)} N·m`, ...(bearing ? [`${n4(L * w)} / ${num(D)} = ${num((L * w) / D)} N`] : [])),
            miss(bearing ? t : L, bearing ? "That is the twist in newton meters. The two bearings share it, with the distance between them as the arm." : "That is L itself. The twist is how fast it changes, and it is carried around at ω.", "other-question", bearing ? `${n4(L * cos(slant))} × ${w} = ${num(t)} N·m` : `2 × ${num(m)} × ${num(a)}² × ${w} × sin ${slant}° = ${num(L)}`),
          ],
          typed: { unit, hint: "Find L = r × p of the two weights. Which part of it lies along the shaft and stays, and which part is carried around?" },
          solution: [`Each weight is ${num(a)} × sin ${slant}° = ${num(a * sin(slant), 4)} m from the shaft and moves at ${w} times that, ${num(w * a * sin(slant), 4)} m/s.`, `r and p are square to each other, so both weights together have L = 2 × ${num(m)} × ${num(a)} × ${num(w * a * sin(slant), 4)} = ${num(L, 4)} kg·m²/s, square to the stick.`, `The part of L square to the shaft is ${num(L, 4)} × cos ${slant}° = ${num(L * cos(slant), 4)}. It is swung around at ${w} rad/s, so it changes at ${num(L * cos(slant), 4)} × ${w} = ${num(t, 4)} N·m.`, ...(bearing ? [`Two equal and opposite pushes, ${num(D)} m apart, make a twist of F × ${num(D)}. So F = ${num(t, 4)} / ${num(D)} = ${num(F)} N.`] : [])],
          sense: "It goes with the square of the spin. A shaft that hums at low speed can tear itself out of its bearings at high speed.",
          // Without L: each weight pulls outward with m ω² times its distance from the shaft, and the two pulls act at different heights.
          proof: () => 2 * (m * w * w * a * sin(slant)) * (a * cos(slant)) * k,
        };
      }
      const [I1, I2, I3] = r.pick([[200, 400, 500], [100, 200, 250], [200, 500, 625], [400, 500, 800], [250, 400, 500], [100, 125, 200]] as const), axis = r.pick([1, 2, 3] as const), big = r.pick([400, 500, 800, 1000]), s1 = r.pick([10, 20, 25]) * r.sign(), s2 = r.pick([10, 20, 25]) * r.sign();
      // The slip whose rate is asked is the first of the two that are not the main spin.
      const L: V = axis === 1 ? [big, s1, s2] : axis === 2 ? [s1, big, s2] : [s1, s2, big], j = axis === 1 ? 1 : 0, inv = [1 / I1, 1 / I2, 1 / I3], pairs = [[1, 2, -1], [0, 2, 1], [0, 1, -1]] as const, [p, q, sign] = pairs[j], bracket = inv[p] - inv[q], rate = sign * bracket * L[p] * L[q], grows = Math.sign(rate) === Math.sign(L[j]), names = ["L₁", "L₂", "L₃"], Is = [I1, I2, I3];
      const text = (x: number) => `${x > 0 ? "+" : ""}${num(x)} N·m, so it moves ${Math.sign(x) === Math.sign(L[j]) ? "away from" : "back toward"} zero`, own = (x: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(x, why, mistake, ...work), text: text(x) });
      return {
        question: `A dead satellite tumbles with nothing to twist it. Along its special axes the moments of inertia are ${I1}, ${I2} and ${I3} kg·m². As seen on board, the parts of its L are now ${num(L[0])}, ${num(L[1])} and ${num(L[2])} kg·m²/s. How fast does the small part ${names[j]} change? (1 N·m is 1 kg·m²/s in each second.)`,
        right: { text: text(rate), value: rate, why: `The rate of ${names[j]} is ${sign < 0 ? "−" : ""}(1/${Is[p]} − 1/${Is[q]}) × ${br(L[p])} × ${br(L[q])} = ${num(rate)}. The part itself is ${num(L[j])}, so it ${grows ? "grows" : "shrinks"}.` },
        wrong: [
          own(-rate, `The size is right. For ${names[j]} the sign in front of the bracket is ${sign < 0 ? "a minus" : "a plus"}. The three rates have minus, plus, minus.`, "wrong-side", `${sign < 0 ? "" : "−"}(1/${Is[p]} − 1/${Is[q]}) × ${br(L[p])} × ${br(L[q])} = ${num(-rate)}`),
          { ...pick("0, because nothing twists it", "Seen from the ground L does not change. But the satellite turns underneath, so on board the fixed arrow moves from one axis toward another.", "l-follows-spin"), value: 0 },
          own(sign * (inv[p] + inv[q]) * L[p] * L[q], "Between the two fractions belongs a minus. If the two moments were equal, the rate would have to be zero.", "wrong-side", `1/${Is[p]} + 1/${Is[q]} = ${num(inv[p] + inv[q])}`, `${sign < 0 ? "−" : ""}${num(inv[p] + inv[q])} × ${br(L[p])} × ${br(L[q])} = ${num(sign * (inv[p] + inv[q]) * L[p] * L[q])}`),
        ],
        solution: [`On board the fixed arrow L is carried around at the rate L × ω, with ω₁ = L₁/I₁ and so on.`, `For ${names[j]} that gives ${sign < 0 ? "−" : ""}(1/I${"₁₂₃"[p]} − 1/I${"₁₂₃"[q]}) ${names[p]} ${names[q]}. The bracket is 1/${Is[p]} − 1/${Is[q]} = ${num(bracket)}.`, `${sign < 0 ? "−" : ""}${num(bracket)} × ${br(L[p])} × ${br(L[q])} = ${num(rate)} N·m.`, `${names[j]} is ${num(L[j])} now and changes ${rate > 0 ? "upward" : "downward"}, so it moves ${grows ? "away from" : "back toward"} zero.`],
        sense: axis === 2 ? "It spins mostly about the middle axis. There the two slips drive each other on. If both shrink at first, one of them soon passes zero. Then both grow, and the satellite turns over." : `It spins mostly about the axis with the ${axis === 1 ? "smallest" : "largest"} moment. There the slips run in a loop, so this one will soon turn back again.`,
        // From the ground: L stays, and the three axes of the satellite turn with ω. After a moment, how much of L lies along that axis?
        proof: () => { const w: V = [L[0] / I1, L[1] / I2, L[2] / I3], e = [WAYS.east, WAYS.north, WAYS.up][j], dt = 1e-5, first = cross(w, e), then = sum(sum(e, first, dt), cross(w, first), (dt * dt) / 2); return (dot(L, then) - dot(L, e)) / dt; },
      };
    },
  },
];

const q = (idea: string, level: 1 | 2 | 3, options: (Miss | null)[], solution: string[], sense: string): About => ({ idea, level, options, solution, sense });
const n = (idea: string, level: 1 | 2 | 3, typed: ReturnType<typeof miss>[], solution: string[], sense: string): About => ({ idea, level, typed: typed as Extract<About, { typed: unknown }>["typed"], solution, sense });
const by = (mistake: string, ...work: string[]): Miss => ({ mistake, ...(work.length > 0 && { work }) });

export const coach: LessonCoach = {
  lesson: "gyroscopes", mistakes, ideas,
  questions: {
    // Seen from above, a wheel lying flat turns counterclockwise.
    "1jcjd86": q("spin-arrow", 1, [by("arrow-in-the-rim"), null, by("wrong-side", "The left hand, or the fingers curled clockwise")],
      ["The wheel lies flat, so its axle is upright. The arrow lies along the axle, and only up or down is left.", "Curl the fingers of your right hand counterclockwise, as you see it from above.", "The thumb points up, toward you."],
      "A screw turned counterclockwise comes out toward you. The arrow points the same way."),
    // A wheel spins with its arrow pointing east. You add an equal spin about an upright line.
    "1ijwb9o": q("spin-arrow", 2, [null, by("arrows-as-numbers", "Two spins, so two lines"), by("arrows-as-numbers", "Spin and spin make more spin")],
      ["Each of the two spins is an arrow, one pointing east and one pointing up, equally long.", "Spins add as arrows. Tip to tail they make the two equal sides of a right triangle.", "The sum slants halfway between east and up, at 45 degrees. That is the one line about which the wheel turns.", "Its length is √(1² + 1²) = 1.41 times each of the two."],
      "Points on that line are at rest: one spin carries them forward just as fast as the other carries them back."),
    // A lever ends 3 m east of its pivot. 2 N toward the east, 5 N toward the north.
    j2i9zx: n("twist-arrow", 1, [
      miss(6, "You took the part toward the east. It runs along the lever, straight away from the pivot, and turns nothing.", "wrong-part", "3 × 2 = 6 N·m"),
      miss(21, "You added both parts of the push. Only the one square to the lever can turn it.", "arrows-as-numbers", "2 + 5 = 7 N", "3 × 7 = 21 N·m"),
      miss(16.2, "That is the lever times the whole push. The part along the lever has to be left out.", "wrong-part", "√(2² + 5²) = 5.39 N", "3 × 5.39 = 16.2 N·m"),
      miss(5, "That is the part of the push that counts. It still has to be multiplied by the 3 m of the lever.", "wrong-part"),
    ], ["The place of the push is x = 3 m, y = 0. The force has the parts 2 N along x and 5 N along y.", "Each part takes the arm that is square to it. The northward part has the arm x: 3 × 5 = 15.", "The eastward part has the arm y, and that is zero: 0 × 2 = 0.", "The twist in the floor is 15 − 0 = 15 N·m. From east to north is counterclockwise, so its arrow points up."],
    "The whole push of 5.39 N straight across would give 16.2 N·m. A small part of it is lost, so 15 fits."),
    // You press on the rim of a spinning wheel, exactly parallel to the axle.
    "15tw3cd": q("twist-arrow", 3, [by("wrong-part", "Power is torque times ω"), null, by("wrong-part", "More push, more torque, more power")],
      ["The place on the rim is out to the side, and the push runs along the axle. So r × F is square to both, and it cannot point along the axle.", "The spin arrow does lie along the axle. The power is τ · ω, and for two arrows at a right angle the dot product is zero.", "The other way: the rim moves around, square to your push. So F · v is zero as well.", "The twist is there, but it tries to tilt the wheel. The bearings hold against that."],
      "Pressing on the side of a bicycle wheel, without rubbing, neither drives it nor brakes it."),
    // You stand on a turning carousel and watch a lamppost outside.
    lvv0nc: q("rider-forces", 3, [by("extra-forces-mixed", "On a carousel there is a centrifugal force."), null, by("extra-forces-mixed", "No rope, no force, and still a circle")],
      ["As you see it, the post runs around you with the speed ω r, against the turning of the floor. A circle at this speed needs m v²/r = m ω² r inward.", "The centrifugal force depends on the place alone: m ω² r, outward.", "The Coriolis force depends on the motion: 2 m v ω, and with v = ω r that is 2 m ω² r. For this motion it points inward.", "Together: 2 m ω² r − m ω² r = m ω² r inward. That is just what the circle needs."],
      "It must come out like this, for seen from the ground the post stands still and no force is needed at all."),
    // A plane flies due north. Where does 2 m v × ω vanish?
    u5ifj: q("rider-forces", 2, [by("extra-forces-mixed", "At the pole the ground does not move, so there is nothing to feel."), by("wrong-part", "m, v and ω are the same everywhere"), null],
      ["The spin arrow of the Earth points along its axis, from the South Pole to the North Pole.", "A cross product is zero when its two arrows lie along one line. So look for the place where north runs parallel to the axis.", "That is at the equator. There the axis lies level under the sky and points due north. So someone who flies north moves parallel to it.", "The farther north you go, the more the path tips over against the axis. Near the pole they are square, and the force is full."],
      "With the latitude λ the size is 2 m v ω sin λ, and the sine of zero is zero."),
    // The wheel turns counterclockwise as seen from above. You flip it over. How do you turn?
    "1ql2iuw": q("arrow-is-kept", 2, [null, by("arrow-not-change", "The wheel turns clockwise now, and it takes you along."), by("who-twists-whom", "I turned the wheel, and not myself.")],
      ["Before, all of the upright angular momentum is in the wheel. Counterclockwise from above means up: +L.", "The chair turns freely, so nothing from outside changes this total.", "After the flip the wheel has −L. You and the chair must have the rest: +L − (−L) = +2L.", "Plus means up, and up means counterclockwise."],
      "Flip the wheel back, and you stop. If you had turned clockwise, the sum could not come out."),
    // What would happen to the leaning top if it were not spinning?
    "1x6vuo2": q("sideways", 1, [by("more-spin-more-circling", "Slow spin, slow circling"), null, by("spin-cancels-twist", "A top holds itself up, so gravity cannot tip it.")],
      ["Gravity pulls at the center, and the tip is held by the floor. For a leaning top this makes a twist.", "A twist adds small pieces to the spin arrow. With a long arrow there, the pieces only swing it around.", "Here there is no arrow. The small pieces are all there is, so the top begins to turn the way the twist says.", "That turning is a tipping. It falls straight over."],
      "It is the same law for both tops. What differs is what was there before."),
    // L = 6 kg·m²/s, 30 N, 0.1 m.
    "1g8s693": n("circling-rate", 1, [
      miss(2, "The fraction is turned over. A longer spin arrow is swung around more slowly, so L belongs below the line.", "more-spin-more-circling", "30 × 0.1 = 3 N·m", "6 / 3 = 2"),
      miss(3, "3 is gravity's twist, in newton meters. It still has to be divided by the spin arrow.", "other-question", "30 × 0.1 = 3"),
      miss(12.6, "That is the time for a full circle in seconds. The question asks how fast the axle swings.", "other-question", "3 / 6 = 0.5 rad/s", "6.28 / 0.5 = 12.6 s"),
      miss(5, "The lever arm is missing. The weight twists the wheel only because it pulls 0.1 m away from the point where the axle hangs.", "wrong-part", "30 / 6 = 5"),
    ], ["Gravity's twist is the weight times its distance from the support: 30 × 0.1 = 3 N·m.", "In every second this twist moves the tip of the spin arrow sideways by 3.", "The arrow is 6 long. So in each second it swings through 3 / 6 = 0.5 radians."],
    "One full circle takes 6.28 / 0.5 = 12.6 seconds, slow enough to follow with your eyes."),
    // The same plane now steers to the right. What does the propeller do to the nose?
    "6e4b12": q("sideways", 3, [by("arrow-not-change", "The spin is the same, so the effect is the same."), null, by("goes-where-pushed", "It is turned to the right, so it goes to the right.")],
      ["As the pilot sees it the propeller turns clockwise, so its spin arrow points forward.", "Steering to the right swings the tip of this arrow to the right. So the plane gives the propeller a twist that points to the right.", "Put the right thumb to the right: the fingers run up in front and back over the top. This twist would lift the propeller's nose.", "The propeller gives the opposite twist back to the plane, and that pushes the plane's nose down."],
      "In the left turn everything was the other way around, and there the nose went up. It fits."),
    // You spin the same wheel twice as fast. How deep is the deepest dip now?
    "8gfxzy": q("nods", 2, [by("same-rule-for-all", "Twice the spin, half the circling, half the dip"), by("goes-where-pushed", "Same weight, same fall"), null],
      ["The deepest dip is 2 δ₀, with δ₀ = τ J/L².", "Twice the spin makes L twice as large. Gravity's twist τ and the moment J stay as they were.", "L stands below the line, as a square. Twice L makes L² four times as large, so the dip is a quarter."],
      "Two things help: less circling is needed to use up the twist, and less dip to bring that circling about."),
    // The Earth's axis takes 26,000 years for 360 degrees. How many years for 1 degree?
    jshyow: n("circling-rate", 1, [
      miss(4138, "You divided by 6.28. That gives the years for one radian. A circle has 360 degrees.", "turns-not-radians", "26,000 / 6.28 = 4,140"),
      miss(0.01385, "That is how many degrees the axis swings in one year. The question asks for the years that one degree takes.", "other-question", "360 / 26,000 = 0.0138"),
      miss(144.4, "You divided by 180. That is half a circle. All the way around it is 360 degrees.", "turns-not-radians", "26,000 / 180 = 144"),
    ], ["The axis swings around evenly, a full circle of 360 degrees in 26,000 years.", "Each degree takes the same time, one part in 360: 26,000 / 360 = 72.2 years."],
    "About one lifetime for a single degree. Nobody sees it happen, but old star maps show it."),
    // A box has edges of 30, 20 and 5 cm. About which line does it tumble?
    "18o3vjj": q("special-axes", 1, [by("extreme-tumbles", "Long and thin looks shaky."), null, by("extreme-tumbles", "Wide and flat looks shaky.")],
      ["The special axes of a box run along its edges. The moment of inertia about one edge comes from how far the mass reaches out along the other two.", "About the 30 cm edge it reaches out by 20 and 5, which is the least. About the 5 cm edge it is 30 and 20, the most. About the 20 cm edge it is 30 and 5, in between.", "About the largest and the smallest moment a slip only runs in a small loop. About the middle one it grows, and the box turns over."],
      "The middle edge always has the middle moment. You can try it with a book and a rubber band."),
    // A wheel sits crooked on its shaft, but its center of mass is exactly on the shaft.
    "1hpjjvw": q("special-axes", 2, [by("l-follows-spin", "The center is at rest, so nothing has to be held."), by("l-follows-spin", "Steady spin, so L stays the same"), null],
      ["The wheel is crooked, so the shaft is not one of its special axes. L does not lie along the spin.", "As the wheel turns, L is carried around with it, on a cone. Its length stays the same and its direction changes.", "A change of L takes a twist. Only the bearings can supply it, with two opposite pushes that go around with the wheel.", "So each bearing is shaken once in every turn, though the two pushes add up to zero and the center stays at rest."],
      "Drivers know it as a wheel that shakes at high speed. The twist goes with the square of the spin."),
  },
};
