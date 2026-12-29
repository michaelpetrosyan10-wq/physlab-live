import { moving, solve } from "../tools";
import type { About, Idea, LessonCoach, Made, Miss, Mistake, Value } from "../types";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "arrow-in-the-rim", habit: "picture", name: "Looked for the arrow in the rim",
    thinking: "Arrows usually show where something is going. A spinning wheel isn't going anywhere, and the part you see moving is the rim, so it seems the arrow should follow the rim, or the way the wheel rolls.",
    why: [
      "Look at the second hand of a clock. Its tip moves right at twelve, down at three, left at six and up at nine. An arrow that followed the tip would have to point in every direction at once, so it couldn't tell you anything.",
      "But one line stays put the whole time, the one that goes through the middle, straight into the face of the clock. Every wheel has a line like that, its axle, and that's why we draw the arrow there.",
    ],
    fix: "First find the line that stays still, because the arrow lies along it. Then work out which of its two ends the arrow points to.",
    always: "Find the axle first, then let your right hand pick the end.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Picked the opposite direction",
    thinking: "You had the right pieces, and one direction got flipped: the other end of a line, or a plus for a minus. It happens easily, because clockwise from one side is counterclockwise from the other, and a left hand gives the mirror image.",
    why: [
      "Hold a pencil upright and turn it counterclockwise as you look down on it. Keep turning it while you lift it above your head and look at it from below. Now the same turning is clockwise, and all that changed is where you're looking from.",
      "An ordinary screw makes a good check. Turn it clockwise and it moves away from you. Turn it back and it comes toward you. The spin arrow does the same.",
    ],
    fix: "Say which side you're looking from. Then curl the fingers of your right hand the way the thing turns, and your thumb points along the arrow.",
    always: "Use your right hand, and say which side you're looking from.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "There were two arrows, and you handled them like two plain numbers: you added them, subtracted them, or kept them separate. When arrows point the same way, adding their sizes even works.",
    why: [
      "Walk along two sides of a soccer field, 100 m and then 70 m. You've walked 170 m, but you're only 122 m from where you started. Two arrows at right angles never add up to their full sum.",
      "Spins do the same. Spin a ball at 3 radians a second around a horizontal line and at 4 around a vertical one, and it turns at 5, around a slanted line. And when two torques work against each other, you even have to subtract.",
    ],
    fix: "Draw the arrows tip to tail and look at the sum before you calculate. If they're at right angles, use Pythagoras. If they lie along one line, give each one its sign.",
    always: "Draw them tip to tail first, then do the math.",
  },
  {
    id: "wrong-part", habit: "part", name: "Used the wrong part of an arrow",
    thinking: "You can split an arrow into a part along some line and a part at right angles to it, and here only one of the two counts. But the question gives you the full lengths, so it's easy to use a whole arrow, pick the other part, or lose the lever arm or the angle on the way.",
    why: [
      "Push a door close to its hinges, then push just as hard at the handle. It moves far more easily at the handle. Now pull the handle straight away from the hinges, and nothing turns no matter how hard you pull. So force alone doesn't decide it, and neither does force times distance.",
      "What counts is the part of one arrow that's at right angles to the other. If the two lie along one line, their cross product is zero. At right angles you get the full product, and in between you get the fraction given by the sine of the angle.",
      "Power works the other way. Push a child on a swing along the path, and the swing speeds up. Push at right angles to the path, and it doesn't speed up at all. There, only the part along the motion counts.",
    ],
    fix: "Draw both arrows from the same point. For a torque, for L or for the speed of a point, keep the part at right angles to the other arrow. For power, energy or a part of a spin, keep the part that lies along it.",
    always: "Cross product: the part at right angles. Dot product: the part along.",
  },
  {
    id: "goes-where-pushed", habit: "everyday", name: "Thought it goes where it's pushed",
    thinking: "Push a door, a chair or a cart, and it moves the way you push. So you asked only what the push does, and left out that this thing is already spinning and has a long spin arrow.",
    why: [
      "Roll a coin across a table and let it lean a little to one side. A coin at rest would topple, but the rolling one curves around toward that side, because the torque that wants to tip it turns its spin arrow instead.",
      "The law is the same for both coins: a torque adds a small piece to the arrow that's already there. If there's no arrow, the small piece is all you get, and the coin tips over. If there's a long one, the piece only swings it to the side.",
    ],
    fix: "Draw the spin arrow that's already there, and add a small piece along the torque. Then see where the new arrow points.",
    always: "It's the old arrow plus a small piece, never the piece alone.",
  },
  {
    id: "spin-cancels-twist", habit: "cause", name: "Thought the spin cancels the twist",
    thinking: "A leaning top doesn't fall, a wheel held up by one end stays up, and a fast wheel feels stiff in your hands. So it looks as if gravity had lost its grip, or as if the spin could switch off a twist or push straight back against it.",
    why: [
      "Put a toy gyroscope on a kitchen scale and let it spin. The scale reads the same as before, so gravity is pulling as hard as ever.",
      "Its torque isn't idle, either. It's the reason for the slow circling. If you hold the same wheel right at its center, where gravity has no lever arm, the circling stops. So the torque is there the whole time, and it's busy.",
    ],
    fix: "Don't ask why the torque is missing. Ask what it's doing, and the answer is that it's turning the spin arrow.",
    always: "Gravity never lets go, so look for what its torque is doing.",
  },
  {
    id: "more-spin-more-circling", habit: "everyday", name: "Thought more spin means faster circling",
    thinking: "The faster a motor runs, the faster the fan goes, and your pedals and wheels speed up together too. So it seems a fast top should also circle fast. If you flipped the fraction instead, it comes to the same thing.",
    why: [
      "Watch a toy top from start to finish. When it's spinning hard, it hardly circles at all. As it runs down it circles faster and faster, and just before it falls it staggers around wildly.",
      "A fast spin is a long arrow, and gravity adds a piece of the same length to it every second. On a long arrow that piece makes a small angle, and on a short one it makes a large angle. With no arrow at all there's nothing to turn, so the thing just tips over.",
    ],
    fix: "Put the torque on top and the spin arrow on the bottom: rate of circling = τ/L.",
    always: "A long arrow circles slowly, so L goes on the bottom.",
  },
  {
    id: "same-rule-for-all", habit: "scaling", name: "Used one rule for everything",
    thinking: "Twice the spin gives half the circling, and you're right about that. So it seems everything else about a spinning wheel should change the same way. But the circling, the dip and the nods each follow their own rule.",
    why: [
      "Take the dip. A longer arrow helps twice, because it needs less circling to use up gravity's torque, and it needs less of a dip to get that circling going. When you double the spin, each of those cuts the dip in half, so together they leave a quarter.",
      "The nods go the other way. A longer arrow pulls the axle back harder, like a stiffer spring, so the nods get quicker. Twice the spin gives twice as many nods a second.",
    ],
    fix: "Write down the rule for the one thing you're asked about, and see how L appears in it: τ/L, τ J/L² or L/J.",
    always: "Before you double anything, check whether it goes as 1/L, 1/L² or L.",
  },
  {
    id: "other-question", habit: "reading", name: "Answered a different question",
    thinking: "The number you found belongs to this problem, and you may well need it. But it's not quite what the question asks for. It may be a step on the way, or a quantity that goes with the answer.",
    why: [
      "Say a wheel has a torque of 4 N·m on it, circles at 0.5 radians a second, and takes 12.6 seconds to go around once. Those are three true numbers about one motion, but each of them answers a different question.",
      "The units tell them apart. Newton-meters can't be a rate of circling, and radians per second can't be the time for a full circle. If you say the unit out loud, you'll notice.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up turns, degrees and radians",
    thinking: "Turns, degrees and radians all say how far something has turned, and a question uses whichever is handy. So it's easy for a number to go into a formula, or come out of it, in the wrong one of the three.",
    why: [
      "Take a wheel with a radius of 1 m that turns once a second. In that second a point on the rim goes all the way around, which is 6.28 m. The formula v = ω r only gives you that if ω is 6.28. If you put in 1, the rim would crawl along at 1 m/s.",
      "Formulas with ω are made for radians. One radian is the angle where the distance along the rim equals the radius. A full turn is 2π = 6.28 radians, which is the same as 360 degrees.",
    ],
    fix: "Change everything into radians before it goes into a formula: multiply turns by 6.28, and divide degrees by 57.3.",
    always: "One turn is 6.28 radians, so convert first and calculate second.",
  },
  {
    id: "who-twists-whom", habit: "viewpoint", name: "Forgot that the wheel twists back",
    thinking: "You followed what's being done to the wheel, and that's half of the story. But whatever twists a wheel gets twisted back by it, just as hard and in the opposite direction.",
    why: [
      "Sit on an office chair with your feet off the floor, hold a heavy bag out in front of you and swing it to the left. You and the chair turn to the right. You only pushed on the bag, and still you moved.",
      "Torques come in pairs, just like pushes. When a plane twists its propeller nose down, the propeller twists the plane nose up. If you mix up the two, you get exactly the opposite answer.",
    ],
    fix: "Say what twists what. To get the torque on the other one, flip the arrow.",
    always: "Every torque has a partner, so ask which of the two you want.",
  },
  {
    id: "arrow-not-change", habit: "change", name: "Looked at the arrow, not at its change",
    thinking: "It's easy to see how the wheel is spinning, so you went by that. But what matters here is how its arrow changes, which is the new arrow minus the old one.",
    why: [
      "Think of money. You had 5 dollars, and now you owe 5. It's 5 both times, but you've lost 10.",
      "Or take a propeller that always turns clockwise, as the pilot sees it. In a left turn it pushes the nose up, and in a right turn it pushes the nose down. The arrow is the same in both turns, but its change is reversed, and the torque follows the change.",
    ],
    fix: "Draw the old arrow and the new one from the same point. The little arrow from the old tip to the new tip is what the torque has to supply.",
    always: "New arrow minus old arrow: that's what a torque makes.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two parts",
    thinking: "You found one part, and it's right. But there's a second one behind it, often just as large. Since the first part already explains something, it's hard to notice that anything is missing.",
    why: [
      "Flip a wheel over on a swivel chair. On the way from up to level, it hands you its whole L. From level to down, it hands you the same amount again. If you stop counting after the first half, the wheel is still pointing sideways.",
      "Or walk outward on a carousel. You keep reaching parts of the floor that move faster, and your own velocity is being turned as well. Those two effects are equally large, and that's why there's a 2 in the rule.",
    ],
    fix: "Before you stop, look for a partner to what you found. When a rule has a 2 in it, name both of the things it counts.",
    always: "Ask what else adds to it, and whether it happens twice.",
  },
  {
    id: "extra-forces-mixed", habit: "names", name: "Mixed up the rider's two forces",
    thinking: "Riders on something that turns need two extra forces. You know one of them from cars, the force that throws you outward even when you sit still. The other only shows up when you move, and few people have heard of it, so it gets left out or gets the rule of the first one.",
    why: [
      "Sit still on a carousel and you're thrown outward, harder the farther out you sit. Now get up and walk. A second force joins in, to the side of your path, and it reverses when you walk back. The first one doesn't care which way you walk.",
      "The two depend on different things. m ω² r depends on where you are, and 2 m v ω depends on how you move, not on where. At the North Pole you're on the axis, so the first one is zero, but for a plane flying there the second is as large as it gets.",
    ],
    fix: "Write two lines. For where you are: m ω² r, outward. For how you move: 2 m v ω, at right angles to the path and to the axis.",
    always: "Where am I, and how am I moving? Each one has its own force.",
  },
  {
    id: "l-follows-spin", habit: "limits", name: "Assumed L points along the spin",
    thinking: "For a wheel on its own axle, the spin and L do lie along one line, and that's the case we all learn first. There, a steady spin needs no torque, and a wheel balanced at its center runs smoothly. So it's easy to take that for a law.",
    why: [
      "Hold a stick by its middle so that it slants, and twirl it around a vertical line. Its center stays where it is, but the stick still tugs at your hand, because the upper end pulls out to one side and the lower end to the other.",
      "Those two pulls are equally large, so they don't move the center. But they act at different heights, so your hand has to supply a torque, and that means L is changing. Since the spin is steady, it must be the direction of L that changes, and that can't happen if L lies along the shaft.",
    ],
    fix: "Split the spin into its parts along the three principal axes, and multiply each part by its own moment of inertia. Then put the results back together.",
    always: "L points along the spin only for a principal axis, so check that first.",
  },
  {
    id: "extreme-tumbles", habit: "everyday", name: "Expected an extreme axis to be shaky",
    thinking: "Around its long edge a book spins like a thin pencil, and around its shortest edge it swings wide like a plate. Either of those extremes can look shaky, while the one in between looks harmless.",
    why: [
      "Try it over a bed, with a book held shut by a rubber band. Spin it like a plate or like a rolling pin, and it turns cleanly. Toss it end over end so that it goes around about twice, and it comes down twisted, often with the spine on the other side.",
      "What matters is what happens to a small slip. Around the axis with the largest or the smallest moment of inertia, a slip just goes around in a small loop. Around the middle one it keeps growing.",
    ],
    fix: "Put the three edges in order of length. The body tumbles when it spins around the middle one.",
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
/** Turns an arrow about the vertical line. */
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
/** What a wheel hands over about the vertical line while its arrow is tilted from up by this angle: its twist back, in small steps. */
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
    spot: "The question describes a turning and asks for a direction, puts two spins together, or asks how fast a point on a turning body moves or accelerates.",
    teach: [
      "Close a jar with a screw lid. Seen from above your hand turns clockwise, and the lid moves down, away from you. Turn it the other way and the lid comes up toward you. A spin arrow points the way a screw would move, so every spin has one line that goes with it, and one end of that line.",
      "The arrow tells you three things at once: which line it turns around, which way, and how fast. Its length is the angle turned each second, in radians, so one turn a second makes an arrow of 6.28.",
      "The arrows also work when two spins meet. Turn a ball at 3 radians a second around a horizontal line and at the same time at 4 around a vertical one. Some points stay at rest, because one spin carries them forward just as fast as the other carries them back. They lie on a line that climbs 4 for every 3 across. That's the sum of the two arrows, and its length, 5, is how fast the ball really turns.",
      "Once you have the line, the speed of any point is easy, because all that counts is how far it is from the line. If r starts on the line and leans away from it by θ, that distance is r sin θ, and the speed is ω r sin θ. The velocity arrow is itself carried around, so the acceleration has one more ω: ω² r sin θ, straight in toward the line.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Let arrow A, with length 3 and direction 0°, be a spin around a horizontal line. Let B, with length 4 and direction 90°, be a spin around a vertical line. How long will the sum be: 7, 5 or 4? And will it lean closer to the horizontal line or to the vertical one?",
      saw: "The sum is 5 long. It points 53 degrees above horizontal, closer to the vertical line, because the vertical spin is the stronger one. Now give B the direction 0° as well. Only then do you get 7.",
    },
    plan: [
      "Find the line that stays still. The arrow lies along it.",
      "Curl the fingers of your right hand the way it turns, as seen from the side you're given. Your thumb points along the arrow.",
      "Change the spin into radians a second: turns times 6.28.",
      "For two spins, lay the arrows tip to tail and find the sum.",
      "For the speed of a point, multiply its distance from the line by ω. For its acceleration, multiply by ω² instead. The acceleration points toward the line.",
    ],
    say: {
      ask: "Why do we draw the spin of a wheel along the axle, where nothing moves, and not along the rim?",
      points: ["The rim moves in every direction at once", "The axle is the one line that stays put", "The right hand tells you which end", "The length tells you how fast"],
      model: "Every bit of the rim is moving a different way, and a moment later each one has changed direction again, so no single arrow could show that. The axle is the only line that stays put, so that's where the arrow goes. The right hand tells you which end it points to, and that tells you which way the wheel turns. The length of the arrow tells you how fast.",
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
            right: { text: capital(toward(way)), value: way, why: `Curl your right hand the way it turns, as seen from ${FROM[from]}. Your thumb points ${you}, and that's ${toward(way)}.` },
            wrong: [
              { ...pick(capital(toward(BACK[way])), `That's the arrow of something turning ${other(clock)}, seen from ${FROM[from]}.`, "wrong-side", "Fingers curled the other way around, or the left hand"), value: BACK[way] },
              pick("Around, along with the rim", "Each bit of the rim moves a different way. The one line that stays the same is the axis.", "arrow-in-the-rim"),
              pick(`${capital(toward(edge))}, the way one edge moves`, "At the same moment the opposite edge moves the other way. The arrow lies along the axis.", "arrow-in-the-rim"),
            ],
            solution: [`The line that stays still is the axis. Seen from ${FROM[from]}, it runs straight away from you, so the arrow points either toward you or away from you.`, `Curl the fingers of your right hand ${clock}, as you see it from there. Your thumb points ${you}.`, `You're looking from ${FROM[from]}, so that's ${toward(way)}.`],
            sense: `A screw does the same. If you turn it ${clock}, it moves ${you}.`,
            // L = r × v for the point on the right of the picture. Counterclockwise means that it moves toward the top.
            proof: () => wayOf(cross(WAYS[right], times(WAYS[top], ccw ? 1 : -1))),
          };
        }
        const way = r.pick(LEVEL), thing = r.pick(["car", "train", "bicycle", "skateboard", "baby carriage", "truck", "scooter", "shopping cart"]), arrow = wayOf(cross(WAYS.up, WAYS[way]));
        return {
          question: `A ${thing} rolls ${toward(way)}. Which way do the spin arrows of its wheels point?`,
          right: { text: capital(toward(arrow)), value: arrow, why: `The top of each wheel moves forward. Curl your right hand forward over the top, and your thumb points to the left side of the ride, ${toward(arrow)}.` },
          wrong: [
            { ...pick(capital(toward(way)), "That's where it's going. The spin arrow lies along the axle, and the axle runs across the direction of travel.", "arrow-in-the-rim", "The wheel rolls that way, so the arrow points that way."), value: way },
            { ...pick(capital(toward(BACK[arrow])), "You have the right line. But with your thumb on that side, your fingers would curl backward over the top.", "wrong-side"), value: BACK[arrow] },
            pick(`${capital(toward(arrow))} on one side, ${toward(BACK[arrow])} on the other`, "All the wheels turn the same way. One side looks clockwise and the other counterclockwise only because you walk around to the other side to look at it.", "wrong-side"),
          ],
          solution: ["The axles run across the direction of travel, so the arrows point either to the left or to the right.", `When a wheel rolls ${toward(way)}, its top moves that way too. Curl the fingers of your right hand forward over the top.`, `Your thumb then points to the left of someone riding along. If you face ${way}, your left is ${arrow}.`],
          sense: "If you turn around and roll back, the arrows should reverse as well, and with this rule they do.",
          proof: () => wayOf(sum(cross(WAYS.up, WAYS[way]), cross(WAYS.down, WAYS[BACK[way]]))),
        };
      }
      if (level === 2 && r.chance(0.6)) {
        const [a0, b0, c0] = r.pick(TRIPLES), big = c0 > 20 ? 0.5 : 1, [thing, k, flat, tall] = r.pick([["A tennis ball flies off", 20, "topspin", "sidespin"], ["A table tennis ball flies off", 40, "backspin", "sidespin"], ["A soccer ball curves through the air", 4, "backspin", "sidespin"], ["A baseball leaves the hand", 14, "backspin", "sidespin"], ["A satellite tumbles", 0.02, "one spin", "a second spin"], ["An astronaut trains in a set of rings", 0.2, "one spin", "a second spin"]] as const);
        const [a, b, c] = [a0 * k * big, b0 * k * big, c0 * k * big], slant = Math.atan2(b, a) / RAD, [A, B] = [num(a), num(b)];
        const tell = `${thing} with two spins at once: ${flat} of ${A} rad/s, whose arrow is level, and ${tall} of ${B} rad/s, whose arrow points up.`;
        /** Where one spin undoes the other: the line at rest, as an angle above the level. */
        const still = () => solve((q) => a * Math.sin(q) - b * Math.cos(q), 0, PI / 2);
        const steep = r.chance(0.5);
        return {
          question: `${tell} ${steep ? "Together they make it turn around one slanted line. How steep is that line, in degrees above horizontal?" : "How large is the total spin?"}`,
          right: steep ? { value: slant, why: `The sum arrow goes ${A} across and ${B} up. The angle whose tangent is ${B} / ${A} is ${num(slant)} degrees.` } : { value: c, why: `The two arrows are at right angles, so the total is √(${A}² + ${B}²) = ${num(c)} rad/s, around a slanted line.` },
          wrong: steep ? [
            miss(90 - slant, "That's how far it leans away from vertical. The question asks for the angle above horizontal.", "other-question", `The angle with tangent ${A} / ${B} is ${num(90 - slant)}°`),
            miss(slant * RAD, "Your calculator gave radians, and the question asks for degrees.", "turns-not-radians", `The angle with tangent ${B} / ${A} is ${num(slant * RAD)} radians`),
          ] : [
            miss(a + b, "You added the two as if they turned around the same line. But one arrow is level and the other is vertical.", "arrows-as-numbers", `${A} + ${B} = ${num(a + b)}`),
            miss(Math.max(a, b), "That's the stronger spin alone. The other one is there at the same time, and it tilts the axis.", "one-of-two", `The stronger spin wins: ${num(Math.max(a, b))}`),
            miss(Math.abs(a - b), "One spin takes nothing away from the other here. That only happens when they turn opposite ways around the same line.", "arrows-as-numbers", `The difference is ${num(Math.abs(a - b))}`),
          ],
          typed: { unit: steep ? "degrees" : "rad/s", hint: "Draw the two spin arrows tip to tail, one level and one vertical. The arrow from start to finish is the total spin." },
          solution: ["At any moment a body turns around just one line, and that line lies along the sum of the two spin arrows.", `Tip to tail, the sum goes ${A} across and ${B} up, so it's the long side of a right triangle.`, steep ? `The tangent of its angle above horizontal is ${B} / ${A} = ${num(b / a)}, which gives ${num(slant)} degrees.` : `${A}² + ${B}² = ${num(a * a, 5)} + ${num(b * b, 5)} = ${num(c * c, 5)}, and the root is ${num(c)} rad/s.`],
          sense: steep ? `The ${b > a ? "vertical" : "level"} spin is the stronger one, so the line should be closer to ${b > a ? "vertical" : "horizontal"}, and it is.` : `It's more than the stronger spin alone, ${num(Math.max(a, b))}, and less than the plain sum, ${num(a + b)}.`,
          // The line at rest. Or the speed that the two spins give to a point 1 m straight across from that line.
          proof: () => { const q = still(); return steep ? q / RAD : a * Math.cos(q) + b * Math.sin(q); },
        };
      }
      if (level === 3 && r.chance(0.3)) {
        const [x, y, off] = r.pick(TRIPLES.filter((t) => t[2] <= 17)), z = r.pick([5, 6, 8, 10, 12, 15, 20]), w = r.int(2, 6), a = w * w * off, far = Math.hypot(off, z);
        return {
          question: `A body turns at ${w} rad/s around a vertical axis. Starting from a point on this axis, one bit of the body is ${x} cm east, ${y} cm north and ${z} cm up. How large is the acceleration of this bit?`,
          right: { value: a, why: `The acceleration is ω × (ω × r) = ω (ω · r) − ω² r. The vertical parts cancel, which leaves ω² times the ${off} cm from the axis: ${w}² × ${off} = ${num(a)} cm/s².` },
          wrong: [
            miss(w * w * far, "That's ω² r with the whole arrow r. The rule has a second piece, ω (ω · r), which cancels everything that runs along the axis.", "one-of-two", `r = √(${x}² + ${y}² + ${z}²) = ${n4(far)} cm`, `${w}² × ${n4(far)} = ${num(w * w * far)}`),
            miss(w * w * z, "You used the part of r that runs along the axis. That part doesn't go around anything.", "wrong-part", `${w}² × ${z} = ${num(w * w * z)}`),
            miss(w * off, "That's the speed, the size of ω × r. The velocity arrow is carried around too, and that brings in one more ω.", "other-question", `${w} × ${off} = ${num(w * off)}`),
          ],
          typed: { unit: "cm/s²", hint: "a = ω × (ω × r) = ω (ω · r) − ω² r. Work out each piece in parts: east, north and up." },
          solution: [
            "The velocity is ω × r, and this arrow is carried around with the body, so the acceleration is ω × (ω × r). The rule for a cross product inside a cross product turns that into ω (ω · r) − ω² r.",
            `For the first piece, ω points up, so ω · r = ${w} × ${z} = ${w * z}. Multiplying by ω gives ${w * z} × ${w} = ${num(w * w * z)}, straight up.`,
            `The second piece is −ω² r = −${w * w} × (${x}, ${y}, ${z}) = (−${num(w * w * x)}, −${num(w * w * y)}, −${num(w * w * z)}).`,
            `Together they make (−${num(w * w * x)}, −${num(w * w * y)}, 0). The vertical parts cancel, so the arrow points straight in toward the axis.`,
            `Its length is √(${num(w * w * x)}² + ${num(w * w * y)}²) = ${num(a)} cm/s².`,
          ],
          sense: `The bit goes around a circle with a radius of √(${x}² + ${y}²) = ${off} cm. On a circle the acceleration is ω² times the radius, so this is what we should get.`,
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
            ? `The Earth turns at ${wt} rad/s. The line from its center to ${place} is ${Rt} m long and makes an angle of ${slant} degrees with the axis. How fast is ${place} moving because the Earth turns?`
            : `One end of a straight stick is fixed to a vertical shaft, and the stick slants ${slant} degrees away from it. The stick is ${Rt} m long, and the shaft turns at ${wt} rad/s. How fast does the free end move?`,
          right: { value: v, why: `The point is ${Rt} × sin ${slant}° = ${num(off)} m from the axis, and ω times that is ${num(v)} m/s.` },
          wrong: [
            miss(w * R, `You used the whole ${Rt} m. What counts is how far the point is from the axis, and that's less.`, "wrong-part", `${wt} × ${Rt} = ${num(round(w * R))} m/s`),
            miss(w * R * cos(slant), "You took the part along the axis, which doesn't go around anything. The part at right angles to the axis is the radius of the circle.", "wrong-part", `${wt} × ${Rt} × cos ${slant}° = ${num(w * R * cos(slant))} m/s`),
            miss(off, "That's the distance from the axis in meters. Multiply it by ω to get the speed.", "other-question", `${Rt} × sin ${slant}° = ${num(off)}`),
          ],
          typed: { unit: "m/s", hint: "v = ω × r has the length ω r sin θ, and r sin θ is the distance from the axis." },
          solution: ["The point goes around the axis in a circle, and the radius of that circle is its distance from the axis.", `That distance is ${Rt} × sin ${slant}° = ${num(off, 4)} m.`, `The speed is ω times this distance: ${wt} × ${num(off, 4)} = ${num(v)} m/s.`],
          sense: earth ? `On the equator it would be ${num(round(w * R))} m/s and at the pole zero, so everywhere else it should be in between.` : `If the stick stuck straight out from the shaft it would be ${num(w * R)} m/s, and if it lay along the shaft it would be zero.`,
          proof: () => { const p: V = [off, 0, R * cos(slant)], q = 1e-4; return (len(sum(swing(p, q), p, -1)) / q) * w; },
        };
      }
      if (r.chance(0.5)) {
        const T = 24 / sin(lat), share = num(sin(lat), 4), where = r.pick(["the hall of a museum", "the dome of an old church", "a tall stairwell", "the bell tower of a university"]);
        return {
          question: `In ${where} in ${place}, at latitude ${lat} degrees, a heavy pendulum swings on a very long wire. Under it the floor turns, because one part of the Earth's spin arrow points straight up there. The Earth turns once in 24 hours. How many hours does the floor take for one full turn?`,
          right: { value: T, why: `The vertical part of the spin arrow is sin ${lat}° = ${share} of the whole, so a full turn takes 24 / ${share} = ${num(T)} hours.` },
          wrong: [
            miss(24, "That would be right at the North Pole, where the Earth's axis points straight up. Here only a part of the spin arrow does.", "wrong-part", "The Earth turns once in 24 hours, so the floor does too."),
            miss(24 / cos(lat), "You took the part that lies along the ground, toward the north. That part tips the floor over, but it doesn't turn it around under the pendulum.", "wrong-part", `24 / cos ${lat}° = ${num(24 / cos(lat))} hours`),
            miss(24 * sin(lat), "The floor gets only a part of the spin, so it turns more slowly. A turn then has to take longer than 24 hours, not less.", "wrong-part", `24 × sin ${lat}° = ${num(24 * sin(lat))} hours`),
          ],
          typed: { unit: "hours", hint: "Split the Earth's spin arrow at this place into a part straight up and a part along the ground. What fraction of it points up?" },
          solution: ["The spin of the Earth is an arrow along its axis, and we can split an arrow into parts.", `At latitude ${lat} degrees the axis points ${lat} degrees above the northern horizon. So the part of the arrow that points straight up is sin ${lat}° = ${share} of the whole.`, "Only this part turns the floor around the vertical line.", `The floor makes ${share} of a turn in 24 hours, so a full turn takes 24 / ${share} = ${num(T)} hours.`],
          sense: "At the pole it's 24 hours, and at the equator the floor never turns under the pendulum at all. So in between it should take longer than a day.",
          // The line of the swing is carried around with the place and never turned about the vertical line. Compare it with the floor.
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
      const story = r.pick(["In an old oil mill, a stone wheel rolls in a circle around a post", "In a cocoa mill, a stone wheel rolls in a circle around a post", "To crush olives, a donkey walks in a circle and rolls a stone wheel around a post", "On a playground, a wheel on a level arm rolls in a circle around a post"]);
      return {
        question: `${story}. The wheel has a radius of ${num(R)} m, and its level axle holds its center ${num(D)} m from the post. The axle goes around at ${S} rad/s, and the wheel rolls without slipping. How large is the total spin of the wheel?`,
        right: { value: all, why: `It turns around its axle at ${S} × ${num(D)} / ${num(R)} = ${num(own)} rad/s, and it's carried around the post at ${S}. The arrows are at right angles, so together they make ${num(all)}.` },
        wrong: [
          miss(own + around, "The arrows of the two spins are at right angles, one along the level axle and one vertical, so they don't add like plain numbers.", "arrows-as-numbers", `${num(own)} + ${S} = ${num(own + around)}`),
          miss(own, "That's only the spin around its own axle. The wheel is also carried around the post, and that's a spin too.", "one-of-two", `${S} × ${num(D)} / ${num(R)} = ${num(own)}`),
          miss(around, "That's only how fast it's carried around the post. It also turns around its own axle.", "one-of-two"),
        ],
        typed: { unit: "rad/s", hint: "How fast does the center of the wheel move? That gives you the spin around its own axle. Then add the slow spin around the post, as an arrow." },
        solution: [`The center of the wheel moves in a circle with a radius of ${num(D)} m, so its speed is ${S} × ${num(D)} = ${num(around * D)} m/s.`, `A wheel that rolls without slipping spins at its speed divided by its radius: ${num(around * D)} / ${num(R)} = ${num(own, 4)} rad/s. This arrow lies along the level axle.`, `The wheel is also carried around the post at ${S} rad/s, and this arrow is vertical.`, `They're at right angles, so the total is √(${num(own, 4)}² + ${S}²) = ${num(all)} rad/s.`],
        sense: "The spot touching the ground is at rest for a moment, so the line the wheel really turns around has to go through it. That means the sum arrow should slant, and it does.",
        // The post at the height of the axle and the spot on the ground are both at rest. How far is the center from the line through them?
        proof: () => (around * D) / (D * Math.sin(Math.atan2(R, D))),
      };
    },
  },
  {
    id: "twist-arrow", name: "Torque as an arrow",
    spot: "A force acts at some place on a thing that can turn, or something with momentum passes by a point. You're asked for the torque, for L or for the power.",
    teach: [
      "Put a wrench on a tight bolt. If you pull it straight away from the bolt, nothing turns no matter how hard you pull. If you push at right angles to the wrench, all of your push helps. At a slant only the part at right angles helps. That part is F sin θ, so with the length r the torque is r F sin θ.",
      "Now use positions. The end of the wrench is 3 east and 2 north of the bolt. The northward part of a push has the arm 3 and turns the bolt counterclockwise. The eastward part has the arm 2 and turns it clockwise. A push of 4 north and 1 east gives 3 × 4 − 2 × 1 = 10. That's all x Q − y P says: each part of the push gets the arm at right angles to it, and the two work against each other.",
      "In space there are three flat sheets to turn in, the floor and two walls. Each gives one number like that, which belongs to the line sticking straight out of it. The three together are the torque arrow, which is at right angles to both the lever and the push.",
      "An axle only responds to the part of this arrow that lies along it. If you lift a door by its handle, you strain the hinges, but the door doesn't swing. So the power is τ · ω, only the part along the spin, and it equals F · v.",
    ],
    see: {
      demo: { plot: "leverangle" },
      guess: "You push a door with 30 N at 0.8 m from the hinge. Straight across, that gives 24 N·m. If you push at only 30 degrees to the door, a third of a right angle, will you get a third of the torque?",
      saw: "You get half of it, 12 N·m, because the sine of 30 degrees is a half. The curve is flat near 90 degrees, so a small slant costs little, and it falls to zero when you push along the door. At 150 degrees you get the same 12 N·m as at 30.",
    },
    plan: [
      "Draw the arrow r from the pivot to the place where you push, and the force F at its tip.",
      "Pair the parts that are at right angles, x with the northward part and y with the eastward part, with a minus in between. Or use r F sin θ.",
      "Curl your right hand from r toward F. Your thumb points along the torque.",
      "For the power, keep only the part of the torque along the axle and multiply it by ω.",
    ],
    say: {
      ask: "You press down on the handle of a door with your whole weight. The torque is huge, so why doesn't the door swing?",
      points: ["The torque arrow is at right angles to the lever and to the push", "Here it's level", "The door can only turn around the vertical line of its hinges", "No part of the torque lies along that line, so the door gets no power"],
      model: "My push does make a torque, but a torque arrow is at right angles to the lever and to the push. The lever is level and I'm pushing straight down, so the arrow is level too. All I do is strain the hinges and try to pull the upper one out of the frame. But the door can only turn around the vertical line of its hinges, and my torque has no part along that. You can see it from the motion, too: the handle can only move sideways and I'm pushing down, so I do no work.",
    },
    step: "Multiplying two arrows",
    before: { lesson: "rotation", what: "what torque is, and why only the part of a push at right angles to the lever counts" },
    make: (r, level): Made | null => {
      const unit = "N·m", clockSign = (clock: string) => (clock === "clockwise" ? -1 : 1);
      if (level === 1) {
        const [tool, pivot, arms, pushes] = r.pick([["a wrench", "the bolt", [0.2, 0.25, 0.3, 0.4], [40, 50, 60, 80, 100, 120]], ["a gate", "its hinge", [1.5, 2, 2.5, 3], [10, 20, 30, 40]], ["an oar", "the oarlock", [0.7, 0.8, 0.9, 1], [50, 80, 100, 150]], ["a crank", "its axle", [0.25, 0.3, 0.35], [20, 30, 50, 60]], ["a wooden lever", "its pivot", [1.2, 1.5, 2], [60, 80, 100, 150]]] as const);
        const x = r.pick(arms), push = r.pick(pushes), slanted = r.chance(0.5), way = r.pick(LEVEL), side = r.pick(way === "east" || way === "west" ? ["north", "south"] as const : ["east", "west"] as const), out = r.pick([way, BACK[way]]);
        const slant = r.pick([20, 30, 40, 50, 60, 70, 120, 150]), F = slanted ? push * sin(slant) : push, P = slanted ? push * Math.abs(cos(slant)) : push * r.pick([0.4, 0.5, 0.75, 1.5, 2]), whole = slanted ? push : Math.hypot(P, F), X = num(x), t = x * F;
        return {
          question: slanted
            ? `You push on the end of ${tool}, ${X} m from ${pivot}, with ${num(push)} N. The push makes an angle of ${slant} degrees with the line that runs from ${pivot} out to your hand. How large is the torque?`
            : `The end of ${tool} is ${X} m ${way} of ${pivot}. You push there with a force that has a part of ${num(P)} N toward the ${out} and a part of ${num(F)} N toward the ${side}. How large is the torque?`,
          right: { value: t, why: slanted ? `The length of r × F is r F sin θ: ${X} × ${num(push)} × ${n4(sin(slant))} = ${num(t)} N·m.` : `Only the part at right angles to the lever makes a torque, and that's the ${num(F)} N toward the ${side}: ${X} × ${num(F)} = ${num(t)} N·m.` },
          wrong: [
            miss(x * P, "You took the part along the lever, which only pushes or pulls on the pivot. That's the rule for work, where the part along the path counts. For a torque it's the part at right angles to the lever.", "wrong-part", `${X} × ${n4(P)} = ${num(x * P)} N·m`),
            miss(x * whole, "That's the lever times the whole push. It would be right for a push straight across, but at a slant some of the push is wasted.", "wrong-part", `${X} × ${n4(whole)} = ${num(x * whole)} N·m`),
            miss(F, "That's the part of the push that counts, in newtons. You still have to multiply it by the length of the lever.", "wrong-part"),
            miss(x * (P + F), "You added both parts. They're at right angles, and only one of them can turn anything.", "arrows-as-numbers", `${X} × (${n4(P)} + ${n4(F)}) = ${num(x * (P + F))} N·m`),
          ],
          typed: { unit, hint: "Draw the lever and the push. Which part of the push is at right angles to the lever?" },
          solution: [slanted ? `Split the push into a part along the lever and a part at right angles to it. The second one is ${num(push)} × sin ${slant}° = ${num(F, 4)} N.` : `The lever runs ${way}. The part of ${num(P)} N lies along that line, so it doesn't turn anything. The ${num(F)} N toward the ${side} are at right angles to the lever.`, `Only this part makes a torque, and it has the full arm of ${X} m: ${X} × ${num(F, 4)} = ${num(t)} N·m.`],
          sense: `A push of ${num(whole)} N straight across would give ${num(x * whole)} N·m. Here some of the push is wasted, so the torque has to be smaller.`,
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
            question: `${r.pick(["The end of a long pole", "The tip of a light lever", "A hook on a turntable", "The free end of a swinging gate", "A corner of a floating raft"])} is ${x} m east and ${y} m north of the point it can turn around. A force acts there, with parts of ${parts}. What is the torque around the vertical line through that point? Count counterclockwise, seen from above, as plus.`,
            right: { text: `${num(t)} N·m`, value: t, why: `x Q − y P = ${x} × ${br(Q)} − ${y} × ${br(P)} = ${num(t)}. The torque arrow points ${t > 0 ? "up" : "down"}.` },
            wrong: [
              say(x * Q + y * P, "You added the two pieces. But a push to the north and a push to the east turn it in opposite directions, so there's a minus between them.", "arrows-as-numbers", `${x} × ${br(Q)} + ${y} × ${br(P)} = ${num(x * Q + y * P)}`),
              say(-t, "The size is right, but the sign is flipped. Test it with a push to the north alone, east of the pivot, which turns things counterclockwise.", "wrong-side", `${y} × ${br(P)} − ${x} × ${br(Q)} = ${num(-t)}`),
              say(x * P + y * Q, "You paired the parts that point the same way, like x with the eastward part. That's the rule for work. For a torque, each part of the force goes with the arm at right angles to it.", "wrong-part", `${x} × ${br(P)} + ${y} × ${br(Q)} = ${num(x * P + y * Q)}`),
            ],
            solution: [`The part toward the north or south has the arm x = ${x} m, so it gives ${x} × ${br(Q)} = ${num(x * Q)} N·m.`, `The part toward the east or west has the arm y = ${y} m. North of the pivot, a push to the east turns things clockwise, so this part gets a minus: −${y} × ${br(P)} = ${num(-y * P)} N·m.`, `Together they make ${num(x * Q)} ${-y * P < 0 ? "−" : "+"} ${Math.abs(y * P)} = ${num(t)} N·m.`],
            sense: `The torque is ${t > 0 ? "positive" : "negative"}, so seen from above it turns things ${t > 0 ? "counterclockwise" : "clockwise"}, and its arrow points ${t > 0 ? "up" : "down"}.`,
            proof: () => { const p: V = [x, y, 0], q = 1e-5; return dot([P, Q, 0], sum(swing(p, q), swing(p, -q), -1)) / (2 * q); },
          };
        }
        if (kind === 1) {
          const at = r.pick(LEVEL), way = r.pick(ALL), clock = r.pick(CLOCKS), F = 10 * r.int(1, 6), thing = r.pick(["A heavy grindstone", "A potter's wheel", "A merry-go-round", "A large turntable"]);
          const twist = cross(WAYS[at], WAYS[way]), rim = wayOf(times(cross(WAYS.up, WAYS[at]), clockSign(clock))), radial = way === at || way === BACK[at], key = radial ? 3 : way === rim ? 0 : way === BACK[rim] ? 1 : 2;
          const texts = ["It speeds the wheel up", "It slows the wheel down", "It tries to tilt the wheel, but doesn't change its speed", "It doesn't twist the wheel at all"];
          const why = [`For that you'd have to push along with the rim, and there the rim is moving toward the ${rim}.`, `For that you'd have to push against the rim, and there the rim is moving toward the ${rim}.`, radial ? "Your push runs straight through the axle, so it has no lever arm, not even for tilting." : "For that the torque arrow would have to be level. Here it's vertical, along the axle.", "The push doesn't run through the axle, so it has a lever arm, and that makes a torque."];
          return {
            question: `${thing} lies flat and turns ${clock} as seen from above. You push on the rim at its ${at}ernmost point with ${F} N, ${way === "up" || way === "down" ? `straight ${way}` : `toward the ${way}`}. What does your push do?`,
            right: { text: texts[key], value: texts[key], why: ["The rim there moves the same way you push, so F · v is positive.", "The rim there moves against your push, so F · v is negative.", "The rim there moves sideways and you push up or down, so F · v is zero. The torque arrow has no part along the axle.", "The push points along the line to the axle, so the lever arm is zero, and so is r × F."][key] },
            wrong: [0, 1, 2, 3].filter((i) => i !== key).map((i) => pick(texts[i], why[i], i < 2 && key < 2 ? "wrong-side" : "wrong-part")),
            solution: [`You push ${at} of the axle, and the push points ${toward(way)}. To find r × F, curl your right hand from ${at} toward ${way}.`, radial ? "Both arrows lie along one line, so the cross product is zero." : `Your thumb points ${toward(wayOf(twist))}, so the torque arrow is ${key < 2 ? "vertical, along the axle" : "level, at right angles to the axle"}.`, radial ? "So there's no torque at all. You're only pressing on the bearing." : key === 2 ? "Only a part along the axle could change the speed, and there isn't one. The bearings hold against the tilt." : `The spin arrow points ${clock === "clockwise" ? "down" : "up"}. So the two arrows point ${key === 0 ? "the same way, and the wheel speeds up" : "opposite ways, and the wheel slows down"}.`],
            sense: "You can check it with F · v. Does the rim move with your push, against it, or at right angles to it?",
            // How that piece of rim moves along the push. And does the line of the push miss the axle?
            proof: () => { const p = WAYS[at], q = clockSign(clock) * 1e-4, power = dot(sum(swing(p, q), p, -1), WAYS[way]); return texts[Math.abs(power) > 5e-5 ? (power > 0 ? 0 : 1) : len(sum(p, WAYS[way], -dot(p, WAYS[way]))) > 0.5 ? 2 : 3]; },
          };
        }
        const [near, along, away] = r.pick(TRIPLES), [thing, m, speeds, ks] = r.pick([["A swallow", 0.02, [10, 12, 15], [1, 2, 5]], ["A soccer ball", 0.45, [15, 20, 25], [1]], ["An ice hockey puck", 0.16, [20, 30, 40], [1]], ["A falcon", 0.8, [20, 30, 40], [2, 5, 10]], ["An arrow", 0.03, [50, 60, 70], [1, 2]]] as const), k = r.pick(ks), [d, far] = [near * k, away * k], v = r.pick(speeds), L = m * v * d;
        return {
          question: `${thing} of ${num(m)} kg flies along a straight horizontal line at ${v} m/s. At its nearest point the line passes ${num(d)} m from you. Right now the ${thing.split(" ").slice(1).join(" ")} is still ${num(far)} m away. How large is its angular momentum L around you?`,
          right: { value: L, why: `L = r × p, and only the ${num(d)} m at right angles to the path count: ${num(m)} × ${v} × ${num(d)} = ${num(L)} kg·m²/s.` },
          wrong: [
            miss(m * v * far, `You used the whole ${num(far)} m. But part of that distance runs along the path, and that part adds nothing to L.`, "wrong-part", `${num(m)} × ${v} × ${num(far)} = ${num(m * v * far)}`),
            miss(m * v * along * k, `You took the part of the distance along the path, ${num(along * k)} m. The part at right angles to the path is the one that counts.`, "wrong-part", `√(${num(far)}² − ${num(d)}²) = ${num(along * k)} m`, `${num(m)} × ${v} × ${num(along * k)} = ${num(m * v * along * k)}`),
            miss(m * v, "That's the momentum p itself. To get L, you still have to cross r with it.", "other-question", `${num(m)} × ${v} = ${num(m * v)}`),
          ],
          typed: { unit: "kg·m²/s", hint: "L = r × p. Which part of the arrow from you to it is at right angles to its path?" },
          solution: [`Its momentum is p = ${num(m)} × ${v} = ${num(m * v)} kg·m/s, along the path.`, `In L = r × p, only the part of r at right angles to the path counts. That's the nearest distance, ${num(d)} m, no matter where on the line it is right now.`, `So L = ${num(m * v)} × ${num(d)} = ${num(L)} kg·m²/s.`],
          sense: "Nothing twists it around you, so L should stay the same during the whole flight. With the nearest distance it does, and with the distance right now it wouldn't.",
          // The area that the line from you to it sweeps over in a moment. L is 2 m times that area in each second.
          proof: () => { const dt = 0.01, a = along * k, b = a - v * dt; return (2 * m * Math.abs(a * d - b * d)) / 2 / dt; },
        };
      }
      const x = r.int(1, 4) / 2, y = r.not(-3, 3, [0]) / 2, P = r.not(-9, 9, [0]) * 10, Q = r.int(2, 9) * 10, R = r.pick([20, 30, 40, 60]) * r.sign(), w = r.pick([0.5, 0.8, 1, 1.5, 2]), z = x * Q - y * P, whole = Math.hypot(y * R, x * R, z), rF = Math.hypot(x, y) * Math.hypot(P, Q, R);
      if (z <= 5) return null;
      return {
        question: `${r.pick(["A merry-go-round", "The capstan of an old ship", "A large turntable", "A horse mill"])} turns counterclockwise, seen from above, at ${num(w)} rad/s. You push on it at a place ${num(x)} m east and ${num(Math.abs(y))} m ${y < 0 ? "south" : "north"} of the axle. Your force has the parts ${num(P)} N east, ${num(Q)} N north and ${num(R)} N up${P < 0 || R < 0 ? " (minus means the opposite direction)" : ""}. How much power do you give to the turning?`,
        right: { value: z * w, why: `Only the part of the torque along the vertical axle counts: x Q − y P = ${num(z)} N·m. Times ${num(w)} rad/s, that's ${num(z * w)} W.` },
        wrong: [
          miss(whole * w, "You used the full length of the torque arrow. Its level parts only try to tilt the thing. The power is τ · ω, which keeps only the part along the spin.", "wrong-part", `The torque arrow is ${n4(whole)} N·m long`, `${n4(whole)} × ${num(w)} = ${num(whole * w)} W`),
          miss(rF * w, "You multiplied the whole distance by the whole force. That ignores the angle between them and the direction of the axle.", "wrong-part", `${n4(Math.hypot(x, y))} × ${n4(Math.hypot(P, Q, R))} × ${num(w)} = ${num(rF * w)} W`),
          miss(z, "That's the torque around the axle, in newton-meters. To get the power, multiply it by ω.", "other-question", `${num(x)} × ${num(Q)} − ${br(y)} × ${br(P)} = ${num(z)}`),
          ...(x * Q + y * P > 0 ? [miss((x * Q + y * P) * w, "There's a minus between the two pieces, because pushes to the north and to the east turn it in opposite directions.", "arrows-as-numbers", `${num(x)} × ${num(Q)} + ${br(y)} × ${br(P)} = ${num(x * Q + y * P)}`, `${num(x * Q + y * P)} × ${num(w)} = ${num((x * Q + y * P) * w)} W`)] : []),
        ],
        typed: { unit: "W", hint: "Which way does ω point? Once you know that, you need only one of the three parts of r × F." },
        solution: ["The power of a torque is τ · ω. The spin arrow points straight up, so only the upward part of the torque counts.", `That part is the twist on the floor, x Q − y P = ${num(x)} × ${num(Q)} − ${br(y)} × ${br(P)} = ${num(z)} N·m.`, `The push of ${num(Math.abs(R))} N ${R > 0 ? "up" : "down"} adds only level parts to the torque. They strain the bearing and do no work.`, `So the power is ${num(z)} × ${num(w)} = ${num(z * w)} W.`],
        sense: `By the box rule this has to equal F · v, the force times the velocity of the place where you push. That place never moves up or down, so the push straight ${R > 0 ? "up" : "down"} drops out right away.`,
        proof: () => { const p: V = [x, y, 0], q = 1e-5; return (dot([P, Q, R], sum(swing(p, q), swing(p, -q), -1)) / (2 * q)) * w; },
      };
    },
  },
  {
    id: "rider-forces", name: "The extra forces on a rider",
    spot: "Something moves across a thing that turns, a carousel or the Earth. You're asked how it looks to the rider, or which way and how hard it seems to be pushed.",
    teach: [
      "Put a sheet of paper on a turntable, or have a friend turn it slowly on the table. Hold a ruler still above it and draw a pen along the ruler. The pen moves perfectly straight, but the line on the paper is a curve. Nothing pushed the pen sideways. The paper turned under it.",
      "Someone living on the paper would need forces to explain that curve, and two are enough. One is there for everything, even at rest: m ω² r, outward. The other comes only with motion across the floor: 2 m v × ω, at right angles to the path and to the axis. On a floor that turns counterclockwise it points to the right of the path, and on a clockwise one to the left.",
      "The 2 counts two things. Walk straight out at 1 m/s on a floor that turns at 1 rad/s. After one second you're standing where the floor moves 1 m/s faster, so you had to gain 1 m/s sideways. Your walking velocity is also being turned, and that takes another 1 m/s sideways every second. That makes two.",
      "The cross product also tells you where the force vanishes: when the motion runs along the axis. Then the floor under you gets no faster, and your velocity isn't turned. At the equator the Earth's axis points north, so a plane flying north there feels no Coriolis force. At the pole it gets the full force, and at a latitude λ in between it gets the fraction sin λ.",
    ],
    plan: [
      "Find the arrow ω with your right hand. It points up for counterclockwise, seen from above.",
      "For how it moves: 2 m v ω times the sine of the angle between the path and the axis, at right angles to both.",
      "For where it is: m ω² r, outward, whether it moves or not.",
      "Add them with their directions. If you're not sure, look from the ground, where you don't need any extra forces.",
    ],
    say: {
      ask: "If the Coriolis force isn't a real push, why do winds in the north turn to the right?",
      points: ["Seen from space, the air tends to go straight on", "The ground turns under it", "We draw the wind on a map that turns", "On that map the path curves, and the extra force accounts for that"],
      model: "Seen from space, air that nothing pushes would go straight on. But the ground turns under it, and our maps turn along with the ground. On a map like that a straight path looks bent, in the north to the right. If I want to use Newton's law on the turning map, I have to put in an extra force that does this bending. Nothing is really pushing. It's the price I pay for measuring from something that turns.",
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
            question: onEarth ? `${thing} ${toward(r.pick(LEVEL))} over ${place}. Which way does the Coriolis force push it, as seen from the ground?` : `A ${r.pick(["carousel", "turning stage", "revolving restaurant floor", "large turntable"])} turns ${clock} as seen from above. ${who} walks ${walk}. Which way does the Coriolis force push ${who}?`,
            right: { text: right, value: side, why: onEarth ? `In the ${north ? "north" : "south"} the ground turns ${north ? "counterclockwise" : "clockwise"} under it, seen from above, so a straight path seems to bend to the ${side}.` : `The floor turns ${clock} under ${who}, so on the floor a straight path would bend to the ${side}.` },
            wrong: [
              { ...pick(wrong, `That's what happens on a floor that turns ${left ? "counterclockwise" : "clockwise"}${onEarth ? `, as it does on the other half of the Earth` : ""}. Curl your right hand from v toward ω and look at your thumb.`, "wrong-side"), value: left ? "right" : "left" },
              pick("Nowhere, since there's only the outward force", "The outward force is there for everyone, even at rest. When something moves across the floor, a second force joins in.", "extra-forces-mixed"),
              pick("Along the path, forward or backward", "A cross product is at right angles to both of its arrows. So this force always points to the side of the path and never along it.", "wrong-part"),
            ],
            solution: [onEarth ? `Seen from above, the ground in the ${north ? "northern half of the Earth turns counterclockwise, so there ω points up out of the ground" : "southern half of the Earth turns clockwise, so there ω points down into the ground"}, at least partly.` : `The floor turns ${clock}, so ω points ${left ? "down" : "up"}.`, "The force is 2 m v × ω, at right angles to the path. Point the fingers of your right hand along the path and curl them toward ω.", `Your thumb points to the ${side} of the path, no matter which way the path itself runs.`],
            sense: "Think of the pen above the turning paper. The paper turns one way, and the line on it bends the other way.",
            // Something slides straight across the middle without any push. On the floor, after a moment, it lies off the line on which it began.
            proof: () => { const spin = onEarth ? (north ? 1 : -1) : (clock === "clockwise" ? -1 : 1), seen = swing([1, 0, 0], -spin * 0.01); return seen[1] > 0 ? "left" : "right"; },
          };
        }
        const v = r.pick([0.8, 1, 1.2, 1.5, 2]), R = r.pick([2, 3, 4]), F = 2 * m * v * W;
        if (W * W * R > 2.6) return null;
        return {
          question: `${who} has a mass of ${m} kg and walks at ${num(v)} m/s straight ${r.pick(["outward", "inward"])} on a carousel that turns at ${num(W)} rad/s. How large is the Coriolis force on ${who} at the moment when the middle is ${R} m away?`,
          right: { value: F, why: `It's 2 m v ω = 2 × ${m} × ${num(v)} × ${num(W)} = ${num(F)} N. The path is at right angles to the axis, and the distance doesn't matter.` },
          wrong: [
            miss(F / 2, "The 2 is missing. The floor under the walker gets faster or slower with every step, and the walking velocity is being turned as well. Each of those takes this much force.", "one-of-two", `${m} × ${num(v)} × ${num(W)} = ${num(F / 2)} N`),
            miss(m * W * W * R, "That's the centrifugal force m ω² r, which is there even for someone standing still. The Coriolis force depends on how fast you move.", "extra-forces-mixed", `${m} × ${num(W)}² × ${R} = ${num(m * W * W * R)} N`),
            miss(2 * m * v * W * R, `The ${R} m don't belong in this one. The Coriolis force depends on how you move, not on where you are.`, "extra-forces-mixed", `2 × ${m} × ${num(v)} × ${num(W)} × ${R} = ${num(F * R)}`),
          ],
          typed: { unit: "N", hint: "2 m v ω, times the sine of the angle between the path and the axis. The axis is vertical and the path is level." },
          solution: ["The axis is vertical and the path is level, so they're at right angles and the cross product has its full length.", `2 m v ω = 2 × ${m} × ${num(v)} × ${num(W)} = ${num(F)} N, toward the side of the path.`],
          sense: `That's like a sideways push as strong as the weight of ${num(F / g, 2)} kg.`,
          // From the ground: how fast m ω r² grows on the way out is a twist. Divided by r it is the sideways push.
          proof: () => (m * W * ((R + v * 1e-4) ** 2 - (R - v * 1e-4) ** 2)) / 2e-4 / R,
        };
      }
      if (level === 2) {
        const [thing, M, v] = r.pick([["An airliner", 70000, 250], ["An airliner", 180000, 240], ["A small plane", 1200, 60], ["A fast train", 400000, 80], ["A freight train", 2000000, 20], ["A car", 1500, 30], ["A truck", 20000, 25], ["A ship", 5000000, 10]] as const), lat = r.pick([10, 20, 30, 35, 40, 50, 55, 60, 70]), way = r.pick(LEVEL), ns = way === "north" || way === "south";
        const full = 2 * M * v * EARTH_SPIN, F = ns ? full * sin(lat) : full, line = `2 × ${M < 1e6 ? num(M) : `(${num(M)})`} × ${v} × 7.3 × 10⁻⁵`;
        return {
          question: `${thing} of ${num(M)} kg moves ${toward(way)} at ${v} m/s, at latitude ${lat} degrees. The Earth turns at 7.3 × 10⁻⁵ rad/s. How large is the total Coriolis force on it?`,
          right: { value: F, why: ns ? `The path makes an angle of ${lat} degrees with the Earth's axis, so the force is ${line} × sin ${lat}° = ${num(F)} N.` : `East and west are at right angles to the axis everywhere on Earth, so you get the full force: ${line} = ${num(F)} N.` },
          wrong: [
            ns ? miss(full, `That would be right for a path at right angles to the axis. Here the path and the axis are ${lat} degrees apart, so the cross product is smaller.`, "wrong-part", `${line} = ${num(full)} N`) : miss(full * sin(lat), "The sine of the latitude belongs to a path to the north or south. A path to the east or west is at right angles to the axis at every latitude.", "wrong-part", `${line} × sin ${lat}° = ${num(full * sin(lat))} N`),
            miss(full * cos(lat), ns ? "The cosine gives the part of the motion along the axis. A cross product drops that part and keeps the other one." : "The path is at right angles to the axis, so you don't need to take a part of it at all.", "wrong-part", `${line} × cos ${lat}° = ${num(full * cos(lat))} N`),
            miss(F / 2, "The 2 is missing. Two equal effects add up here: the ground at the next spot moves at a different speed, and your own velocity is being turned.", "one-of-two", `Without the 2 you get ${num(F / 2)} N`),
          ],
          typed: { unit: "N", hint: `What is the angle between ${way} and the Earth's axis at this place? At the equator, north runs along the axis.` },
          solution: ["The force is 2 m v × ω, and its size is 2 m v ω times the sine of the angle between the path and the axis.", ns ? `At latitude ${lat} degrees the axis points ${lat} degrees above the northern horizon. That's the angle between the axis and the line from north to south.` : `The axis has only a northward and an upward part. A path toward the ${way} is at right angles to both, so the angle is 90 degrees at every latitude.`, ns ? `${line} × sin ${lat}° = ${num(F)} N.` : `${line} = ${num(F)} N.`],
          sense: `Its weight is ${num(M * g)} N, so this is only ${num((F / (M * g)) * 100, 2)} percent of that. No wonder nobody on board notices.`,
          // From space. North: the L about the Earth's axis has to shrink as the way around gets shorter. East: the circle around the axis is run faster.
          proof: () => { const R = EARTH_RADIUS, q = lat * RAD, off = (a: number) => R * Math.cos(a), dt = 1; return ns ? Math.abs((M * EARTH_SPIN * (off(q + (v * dt) / R) ** 2 - off(q - (v * dt) / R) ** 2)) / (2 * dt)) / off(q) : (M * ((EARTH_SPIN * off(q) + v) ** 2 - (EARTH_SPIN * off(q)) ** 2 - v ** 2)) / off(q); },
        };
      }
      if (r.chance(0.5)) {
        const R = r.pick([2, 2.5, 3, 4]), v = r.pick([0.8, 1, 1.2, 1.5]), along = r.chance(0.5), s = along ? 1 : -1, put = [W * W * R, 2 * W * v, (v * v) / R], total = put[0] + s * put[1] + put[2], F = m * total, turned = round(put[0] - s * put[1] + put[2] + 1, 9) - 1;
        if (Math.abs(total) < 0.15 || put[0] > 2.6) return null;
        return {
          question: `${who}, ${m} kg, walks around on a carousel, ${num(R)} m from the middle, at ${num(v)} m/s across the floor and ${along ? "in the direction it turns" : "against the direction it turns"}. The carousel turns at ${num(W)} rad/s. How hard must the floor push ${who} toward the middle?`,
          right: { value: F, why: `Seen from the ground, ${who} moves at ${n4(W * R)} ${along ? "+" : "−"} ${num(v)} = ${n4(W * R + s * v)} m/s on a circle of ${num(R)} m, and m v²/r is ${num(F)} N.` },
          wrong: [
            miss(m * (put[0] + put[2]), "The Coriolis force is missing. It's there whenever you move across the floor, and if you walk around the middle it points straight in or out.", "extra-forces-mixed", `${n4(put[2])} + ${n4(put[0])} = ${n4(put[0] + put[2])} N per kilogram`, `${m} × ${n4(put[0] + put[2])} = ${num(m * (put[0] + put[2]))} N`),
            miss(m * turned, `You have the Coriolis force pointing the wrong way. When you walk ${along ? "with" : "against"} the turning, it pushes you ${along ? "outward" : "inward"}, so the floor has to push ${along ? "harder" : "more gently"}.`, "wrong-side", `${n4(put[2])} ${along ? "−" : "+"} ${n4(put[1])} + ${n4(put[0])} = ${n4(turned)}`, `${m} × ${br(turned)} = ${num(m * turned)} N`),
            miss(m * put[0], `That's what someone standing still at this place would need. ${who} is walking.`, "extra-forces-mixed", `${m} × ${num(W)}² × ${num(R)} = ${num(m * put[0])} N`),
            miss(m * put[2], "That would be right on a floor that doesn't turn.", "extra-forces-mixed", `${m} × ${num(v)}² / ${num(R)} = ${num(m * put[2])} N`),
          ],
          typed: { unit: "N", hint: `You can take ${who}'s view, with v²/r and both extra forces. Or look from the ground: how fast is ${who} really moving?` },
          solution: [`Let's take ${who}'s view and work per kilogram. The path is a circle, so it takes an inward push of v²/r = ${num(put[2], 4)} N.`, `The centrifugal force is ω² r = ${num(put[0], 4)} N outward, and the floor has to hold against that.`, `The Coriolis force is 2 v ω = ${num(put[1], 4)} N, ${along ? "outward here, so the floor has to hold against that as well" : "inward here, so it does part of the work"}.`, `That makes ${num(put[2], 4)} + ${num(put[0], 4)} ${along ? "+" : "−"} ${num(put[1], 4)} = ${num(total, 4)} N per kilogram, and ${m} times that is ${num(F)} N.`],
          sense: `From the ground it's just (ω r ${along ? "+" : "−"} v)²/r. Multiply out the square, and you get the same three parts.`,
          // From the ground: three places a moment apart give the acceleration.
          proof: () => { const rate = W + (s * v) / R, q = 1e-3, p: V = [R, 0, 0]; return (m * len(sum(sum(swing(p, q), swing(p, -q)), p, -2)) * rate * rate) / (q * q); },
        };
      }
      const v = r.pick([200, 220, 240, 250, 260, 280, 300]), east = r.chance(0.5), s = east ? 1 : -1, c = 2 * m * v * EARTH_SPIN, own = (m * v * v) / EARTH_RADIUS, F = c + s * own;
      return {
        question: `${who}, ${m} kg, flies along the equator toward the ${east ? "east" : "west"} at ${v} m/s. The Earth has a radius of 6.37 × 10⁶ m and turns at 7.3 × 10⁻⁵ rad/s. How much ${east ? "less" : "more"} does the seat have to push up than if the plane were standing still at the equator?`,
        right: { value: F, why: `The Coriolis force points ${east ? "up" : "down"} and is ${n4(c)} N. The path also curves around the Earth, which uses up m v²/r = ${n4(own)} N of gravity's pull, so the seat pushes that much less. Together that's ${n4(c)} ${east ? "+" : "−"} ${n4(own)} = ${num(F)} N.` },
        wrong: [
          miss(c, "That's the Coriolis force. But even if the Earth didn't turn, a plane would fly around it in a huge circle, and that takes a push toward the center as well.", "one-of-two", `2 × ${m} × ${v} × 7.3 × 10⁻⁵ = ${num(c)} N`),
          miss(own, "That's only what the curved path takes. The Earth is turning too, and moving across it brings in the Coriolis force.", "extra-forces-mixed", `${m} × ${v}² / (6.37 × 10⁶) = ${num(own)} N`),
          miss(c - s * own, `You combined the two effects with the wrong sign. The curved path always takes a push downward. The Coriolis force points ${east ? "up" : "down"} when you fly ${east ? "east" : "west"}.`, "wrong-side", `${n4(c)} ${east ? "−" : "+"} ${n4(own)} = ${num(c - s * own)} N`),
          miss(c / 2 + s * own, "The 2 of the Coriolis force is missing.", "one-of-two", `${n4(c / 2)} ${east ? "+" : "−"} ${n4(own)} = ${num(c / 2 + s * own)} N`),
        ],
        typed: { unit: "N", hint: "Two things are different from standing still: the Coriolis force from the motion, and the circle around the Earth that the plane flies on." },
        solution: [`For the Coriolis force, the path is at right angles to the axis, so it's 2 × ${m} × ${v} × 7.3 × 10⁻⁵ = ${num(c, 4)} N. If you fly ${east ? "east, v × ω points up, away from the Earth" : "west, v × ω points down, toward the Earth"}.`, `The plane also flies around the Earth in a circle. That takes m v²/r = ${m} × ${v}² / (6.37 × 10⁶) = ${num(own, 4)} N toward the center, so gravity has that much less left to press ${who} into the seat.`, `The centrifugal force m ω² r is there for a plane at rest too, so it makes no difference here.`, `So the seat pushes ${num(c, 4)} ${east ? "+" : "−"} ${num(own, 4)} = ${num(F)} N ${east ? "less" : "more"}.`],
        sense: `${who}'s weight is about ${num(m * g, 2)} N, so this is well below one percent of it. Still, research ships that measure gravity have to correct for this effect.`,
        // From space: the plane runs a circle at ω r ± v, and at rest it runs it at ω r.
        proof: () => Math.abs((m * ((EARTH_SPIN * EARTH_RADIUS + s * v) ** 2 - (EARTH_SPIN * EARTH_RADIUS) ** 2)) / EARTH_RADIUS),
      };
    },
  },
  {
    id: "arrow-is-kept", name: "The total arrow stays the same",
    spot: "Someone on a chair that turns freely, or something floating in space, changes a spinning wheel inside, and nothing twists the whole thing from outside.",
    teach: [
      "Think of a locked cash box with two owners. Money can move from one to the other, but the sum in the box stays the same. You on a swivel chair and the wheel in your hands are two owners like that. The bearing of the chair lets no torque around the vertical line in or out, so whatever vertical angular momentum the wheel loses, you get.",
      "Say the wheel has 5 up and you sit still. The sum is 5. Tilt the wheel until its axle is level, and it has nothing vertical anymore, so you have the 5. Tilt it on until it points down. Now it counts as −5, so you must have 10, because 10 − 5 is still 5. It's surprising that you end up with more than the wheel ever had, but you took 5 from it twice.",
      "Nobody has to push you from outside. While you tilt the wheel, it twists back against your hands, and that's what turns the chair.",
      "Spacecraft use this every day. A motor starts a wheel spinning one way, and the craft begins to turn the other way. Stop the wheel, and the craft stops too. Now it's pointing somewhere else, and it hasn't used a drop of fuel.",
    ],
    plan: [
      "Find the line around which nothing twists from outside. The part of the total along it stays the same.",
      "Write down what the wheel and the rest have before, with up as plus and down as minus.",
      "Write down what the wheel has after. The rest has whatever it takes to get back to the old total.",
      "If you're asked for a speed, divide by the moment of inertia of whatever is turning.",
    ],
    say: {
      ask: "How can a satellite turn around when there's nothing out there to push against?",
      points: ["Its total angular momentum is zero and stays zero", "A motor spins up a wheel inside", "The satellite has to take the opposite arrow, so it turns the other way", "Stop the wheel, and the satellite stops as well"],
      model: "It pushes against a wheel of its own. The total arrow is zero and has to stay zero, because nothing twists the satellite from outside. If a motor spins the wheel up one way, the satellite gets an equal arrow the other way, and it turns slowly because it's so much harder to turn. When it's pointing in the right direction, the motor brakes the wheel, and both are at rest again.",
    },
    step: "A wheel and a swivel chair",
    before: { lesson: "rotation", what: "why pushes from inside can't change the total angular momentum" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), over = r.chance(0.6), half = over ? 2 : 1, deed = over ? "flips the wheel over, so that its arrow points down" : "tilts the wheel until its axle is level";
      if (level === 1) {
        if (r.chance(0.5)) {
          const L = r.int(4, 24) / 2;
          return {
            question: `${who} sits at rest on a chair that turns freely and holds a spinning wheel. The wheel's arrow points up and has a length of ${num(L)} kg·m²/s. ${who} ${deed}. How much angular momentum around the vertical line do ${who} and the chair have now?`,
            right: { value: half * L, why: `The total was ${num(L)} up, and it stays ${num(L)}. The wheel now has ${over ? `−${num(L)}` : "no vertical part"}, so ${who} and the chair have ${num(half * L)}.` },
            wrong: [
              over ? miss(L, `That's what the wheel hands over in the first half of the flip, until its axle is level. From there to pointing down it hands over ${num(L)} more.`, "one-of-two", `Up ${num(L)}, so ${num(L)} for ${who}`) : miss(2 * L, "That's how much the wheel would hand over if you flipped it all the way, until its arrow points down. Here it stops halfway.", "other-question", `2 × ${num(L)} = ${num(2 * L)}`),
              miss(0, `It's true that ${who} only pushed on the wheel. But the wheel pushes back, and that turns the chair.`, "who-twists-whom", "Only the wheel was turned, so nothing happens to the chair."),
              miss(3 * L, "That would make the total larger than before. Count what the wheel has now, with its sign, and see how much is missing.", "wrong-side"),
            ],
            typed: { unit: "kg·m²/s", hint: "What was the total before? What does the wheel count as now, with its sign? The person and the chair must have the rest." },
            solution: [`The chair turns freely, so nothing from outside twists around the vertical line, and the total stays ${num(L)}.`, over ? `The wheel's arrow points down now, so it counts as −${num(L)}.` : "The wheel's arrow is level now, so it has no vertical part.", over ? `So ${who} and the chair have ${num(L)} + ${num(L)} = ${num(2 * L)}, because ${num(2 * L)} − ${num(L)} = ${num(L)}.` : `So ${who} and the chair have all of it, ${num(L)}.`],
            sense: "If you put the wheel back the way it was, the chair should stop again, and with this rule it does.",
            proof: () => handedOver(L, over ? PI : PI / 2),
          };
        }
        const craft = r.pick(["A satellite", "A space telescope", "A space probe", "A small space station"]), way = r.pick(ALL), stop = r.chance(0.3), turn = stop ? way : BACK[way];
        return {
          question: stop ? `${craft} floats without turning. Inside it a wheel spins with its arrow pointing ${toward(way)}. Now a brake stops the wheel inside the craft. Which way does the spin arrow of the whole craft point then?` : `${craft} floats without turning. Inside it a motor starts a wheel, whose arrow points ${toward(way)}. Which way does the spin arrow of the rest of the craft point then?`,
          right: { text: capital(toward(turn)), value: turn, why: stop ? "The total was the arrow of the wheel, and it can't change. Now the whole craft carries it." : "The total was zero and stays zero, so the rest must have the opposite arrow." },
          wrong: [
            { ...pick(capital(toward(BACK[turn])), stop ? "Then the total would have reversed, but nothing from outside has twisted the craft." : "Then both would turn the same way, and the total wouldn't be zero anymore.", stop ? "who-twists-whom" : "arrow-not-change", stop ? "The brake works against the spin, so the craft turns against it too." : "The wheel takes the craft along."), value: BACK[turn] },
            pick("Nowhere, since the craft stays at rest", stop ? "The brake twists the wheel, and the wheel twists the craft back. The arrow of the wheel can't just vanish." : "The motor twists the wheel, and the wheel twists the motor back. And the motor is bolted to the craft.", "who-twists-whom"),
          ],
          solution: ["Nothing twists the craft from outside, so the total arrow stays the same.", stop ? `Before, all of it was in the wheel, pointing ${toward(way)}.` : `Before, the total was zero. Now the wheel has an arrow pointing ${toward(way)}.`, stop ? `Once the wheel has stopped inside the craft, the two turn together and carry the same arrow, ${toward(turn)}.` : `The rest must have an equally long arrow the other way, ${toward(turn)}.`],
          sense: "The craft turns much more slowly than the wheel, because it's so much harder to turn.",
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
          question: `${who} sits at rest on a chair that turns freely and holds a wheel of ${num(M)} kg with its axle vertical. Nearly all of its mass is in the rim, ${num(R)} m from the axle, and it spins ${n} times a second. ${who} ${deed}. The chair, ${who} and what they carry have a moment of inertia of ${num(J)} kg·m². ${period ? "How many seconds does the chair take for one turn now?" : "How fast does the chair turn now?"}`,
          right: { value: end(s), why: `The wheel has L = ${n4(I)} × ${n4(w)} = ${n4(L)}. It hands over ${over ? "twice that" : "all of that"}, and ${over ? "2 × " : ""}${n4(L)} / ${num(J)} = ${tail(s)}.` },
          wrong: [
            miss(end(((3 - half) * L) / J), over ? "The wheel went from up to down, so it hands over its L twice: once to get level, and once more to point down." : "The wheel was only tilted until its axle was level. To hand over twice its L, it would have to point down.", over ? "one-of-two" : "other-question", `${over ? "" : "2 × "}${n4(L)} / ${num(J)} = ${tail(((3 - half) * L) / J)}`),
            miss(end(slow), `You used ${n} turns a second as ω. One turn is 6.28 radians.`, "turns-not-radians", `L = ${n4(I)} × ${n} = ${n4(I * n)}`, `${over ? "2 × " : ""}${n4(I * n)} / ${num(J)} = ${tail(slow)}`),
            miss(period ? s : half * L, period ? "That's how fast the chair turns, in radians a second. A full turn is 6.28 radians." : "That's the angular momentum of the chair. Divide it by the moment of inertia to get the speed.", "other-question", period ? `${over ? "2 × " : ""}${n4(L)} / ${num(J)} = ${num(s)}` : `L = ${n4(L)}, and the chair gets ${over ? `twice that, ${num(2 * L)}` : "all of it"}`),
          ],
          typed: { unit: period ? "s" : "rad/s", hint: "First find the L of the wheel, M R² times ω in radians a second. Then ask how much of it the chair has to take over." },
          solution: [`The wheel has I = M R² = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m² and ω = ${n} × 2π = ${num(w, 4)} rad/s. So L = ${num(L, 4)} kg·m²/s, pointing up.`, over ? `After the flip it counts as −${num(L, 4)}. The total has to stay +${num(L, 4)}, so the chair has twice ${num(L, 4)}.` : `With its axle level it has no vertical part, so the chair has all of the ${num(L, 4)}.`, `So the chair turns at ${over ? "2 × " : ""}${num(L, 4)} / ${num(J)} = ${num(s, period ? 4 : 3)} rad/s.`, ...(period ? [`One turn is 2π = 6.28 radians, so it takes 2π / ${num(s, 4)} = ${num(end(s))} s.`] : [])],
          sense: `The wheel makes ${n} turns in a second, and the chair needs ${num((2 * PI) / s, 2)} s for one. That fits, since the chair is much harder to turn.`,
          proof: () => end(handedOver(L, over ? PI : PI / 2) / J),
        };
      }
      if (r.chance(0.5)) {
        const L = r.int(4, 16) / 2, s = L / J;
        return {
          question: `${who} sits at rest on a chair that turns freely and holds a wheel with its arrow pointing up, ${num(L)} kg·m²/s long. First ${who} flips the wheel over, so that it points down. Then ${who} presses a hand on the tire until the wheel stops spinning. Chair, ${who} and wheel together have a moment of inertia of ${num(J)} kg·m². How fast do they turn at the end?`,
          right: { value: s, why: `The total was ${num(L)} up, and nothing from outside ever changes it. At the end everything turns together with that total: ${num(L)} / ${num(J)} = ${num(s)} rad/s.` },
          wrong: [
            miss(2 * s, "That's right for the moment after the flip. But the hand that brakes the wheel gets twisted back by it, and that changes the chair's turning as well.", "who-twists-whom", `2 × ${num(L)} / ${num(J)} = ${num(2 * s)} rad/s`),
            miss(3 * s, "The wheel's arrow pointed down, so stopping it hands over something that points down. You have to subtract it, not add it.", "wrong-side", `(2 × ${num(L)} + ${num(L)}) / ${num(J)} = ${num(3 * s)} rad/s`),
            miss(L, "That's the total angular momentum. Divide it by the moment of inertia of everything that turns.", "other-question"),
          ],
          typed: { unit: "rad/s", hint: "Follow the total around the vertical line from the very beginning to the end. Does anything from outside ever change it?" },
          solution: [`At the start the total around the vertical line is ${num(L)}, all of it in the wheel.`, `After the flip the wheel counts as −${num(L)}, and the chair has 2 × ${num(L)} = ${num(2 * L)}.`, `Braking the wheel brings its −${num(L)} to zero, and the chair gets that −${num(L)}: ${num(2 * L)} − ${num(L)} = ${num(L)}.`, `So they turn at ${num(L)} / ${num(J)} = ${num(s)} rad/s, the way the wheel was turning at first.`],
          sense: "The flip in between makes no difference. If the hand had stopped the wheel right away, without a flip, they would end up turning just as fast.",
          proof: () => (handedOver(L, PI) - handedOver(L, PI / 2)) / J,
        };
      }
      const [craft, Js, Is] = r.pick([["A small satellite", [2, 3, 5], [0.001, 0.002]], ["A satellite", [200, 400, 600, 900], [0.02, 0.05]], ["A space telescope", [30000, 50000, 80000], [0.8, 1, 2]]] as const), A = r.pick([30, 45, 60, 90, 120, 180]), Jc = r.pick(Js), Iw = r.pick(Is), turns = ((Jc / Iw) * A) / 360;
      return {
        question: `${craft} is at rest and has a moment of inertia of ${num(Jc)} kg·m². It turns itself by ${A} degrees using a wheel inside, which has a moment of inertia of ${num(Iw)} kg·m². A motor starts the wheel and stops it again at the end. How many turns must the wheel make, seen from the stars?`,
        right: { value: turns, why: `The two arrows are always opposite and equally long, so the wheel turns ${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)} times as far as the craft. For ${A} degrees that's ${num(turns)} turns.` },
        wrong: [
          miss(Jc / Iw, `That many turns would swing the craft all the way around. It only has to turn by ${A} degrees.`, "other-question", `${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)}`),
          miss((Jc / Iw) * A, "Those are degrees, and a full turn has 360 of them.", "turns-not-radians", `${num(Jc / Iw)} × ${A} = ${num((Jc / Iw) * A)}`),
          miss((Jc / Iw) * A * RAD, "Those are radians, and a full turn has 6.28 of them.", "turns-not-radians", `${num(Jc / Iw)} × ${n4(A * RAD)} = ${num((Jc / Iw) * A * RAD)}`),
        ],
        typed: { unit: "turns", hint: "The total stays zero, so at every moment I ω of the wheel is as large as I ω of the craft. What does that tell you about the angles?" },
        solution: ["The total is zero the whole time, so at every moment the arrows of the wheel and the craft are equally long and opposite.", `That means the wheel always turns ${num(Jc)} / ${num(Iw)} = ${num(Jc / Iw)} times as fast as the craft, so it also turns ${num(Jc / Iw)} times as far.`, `The craft makes ${A} / 360 = ${n4(A / 360)} of a turn, so the wheel makes ${num(Jc / Iw)} × ${num(A / 360, 4)} = ${num(turns)} turns.`],
        sense: "It doesn't matter how fast this is done. The wheel can hurry or take its time, and the number of turns is the same.",
        // The motor twists both, one way and then back. Add up the angles in small steps until the craft has turned far enough.
        proof: () => { const T = 1, at = [0, 0, 0, 0], N = 2000; for (let i = 0; i < N; i++) { const twist = i < N / 2 ? T : -T; at[1] += twist / Jc; at[0] += at[1]; at[3] += twist / Iw; at[2] += at[3]; } return ((at[2] / at[0]) * A) / 360; },
      };
    },
  },
  {
    id: "sideways", name: "Push it and it goes sideways",
    spot: "A torque acts on something that spins fast: a leaning top, a wheel held up by one end, a propeller in a turn. You're asked which way it goes, or which way it pushes back.",
    teach: [
      "Think of the Moon. The Earth pulls on it all the time, and yet it never comes down. It already has a large velocity, and the pull adds a small piece to the side of that arrow. So the arrow swings around, and the Moon goes around with it. If it weren't already moving, it would fall like a stone.",
      "A spinning top is the same story with a different arrow. Its spin arrow is long, and every moment gravity's torque adds a small piece that lies level, off to the side. So the arrow swings around, and the top circles. Without the spin, the small piece is all there is. Then the top turns the way the torque says, and we call that falling over.",
      "When the wheel sits in a vehicle, take three steps. First, where does the spin arrow point? Second, which way does its tip move when the vehicle turns? That's the direction of the torque the vehicle has to give the wheel. Third, the wheel twists back with the opposite torque, and that's what the vehicle feels.",
      "Try it with a motorcycle. The tops of the wheels go forward, so the arrow points left. Lean to the right, and this arrow tips upward. So the frame twists the wheel with an arrow pointing up, and the wheel twists back with one pointing down. Seen from above that's clockwise, so the front wheel turns to the right, into the lean. The motorcycle helps to steer itself.",
    ],
    see: {
      demo: { plot: "nutation" },
      guess: "Two identical wheels are held level by one end of the axle and let go at the same moment. One spins 3 times a second, and the other isn't spinning. After a third of a second, how far has each one dropped, and has either one moved to the side?",
      saw: "The wheel without spin has already dropped more than 60 degrees, off the top of the graph. The spinning one dipped a little and is nearly back up by then. Instead it has swung about 21 degrees to the side. Both have the same torque on them.",
    },
    plan: [
      "Draw the spin arrow, using your right hand.",
      "Find the torque arrow, r × F. If you turn the thing by hand, the torque points the way you move the tip of the spin arrow.",
      "New arrow = old arrow + a small piece along the torque. So the tip moves the way the torque points.",
      "If you're asked what the vehicle feels, reverse the torque.",
    ],
    say: {
      ask: "Gravity pulls a leaning top straight down. Why does it go sideways?",
      points: ["Gravity's pull makes a torque, and its arrow is level", "A torque tells you how the spin arrow changes", "The top already has a long spin arrow", "Adding a small level piece only swings it around"],
      model: "Gravity pulls down, but what changes a spin is a torque, and the arrow of gravity's torque is level, off to the side. A torque adds small pieces to the spin arrow that's already there. This arrow is long, so a small piece at its side doesn't tip it down. It only swings it around a little, again and again. Without spin there would be no arrow to swing, and the top would just fall.",
    },
    step: "Push it and it goes sideways",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.7)) {
          const a = r.pick(ALL), b = r.pick(ALL.filter((w) => w !== a && w !== BACK[a])), thing = r.pick(["A gyroscope in rings", "A flywheel on a loose axle", "A satellite", "A bicycle wheel that someone holds by the axle", "A wheel that floats in a space station"]);
          return {
            question: `${thing} spins fast, and its spin arrow points ${toward(a)}. For a moment a torque acts on it, and the torque arrow points ${toward(b)}. What does the spin arrow do?`,
            right: { text: `It swings a little ${toward(b)}`, value: b, why: `The torque adds a small piece that points ${toward(b)}. The new arrow is the old one plus this piece.` },
            wrong: [
              { ...pick(`It swings a little ${toward(BACK[b])}`, "The small piece gets added along the torque, not against it.", "wrong-side"), value: BACK[b] },
              pick("It stays exactly where it is, because the spin holds against the torque", "No spin can switch off a torque. A long arrow swings only through a small angle, but it does swing.", "spin-cancels-twist"),
              pick(`It jumps over and points ${toward(b)}`, "That would be the small piece alone. The old arrow is long, and it's still there.", "goes-where-pushed"),
            ],
            solution: ["The torque is the rate at which the spin arrow changes. So it doesn't tell you where the arrow points, but which way it's moving.", `In a short moment it adds a small piece pointing ${toward(b)}.`, `The long old arrow plus this small piece still points almost ${toward(a)}, but also a little ${toward(b)}.`],
            sense: "The faster it spins, the longer the old arrow, and the smaller the angle you get from the same torque.",
            // Try all the ways in which the axle might swing, and see in which case the pieces of the rim need just this twist.
            proof: () => ALL.filter((w) => w !== a && w !== BACK[a]).find((w) => wayOf(times(rimTwist(WAYS[a], cross(WAYS[a], WAYS[w])), -1)) === b)!,
          };
        }
        const [thing, lean] = r.pick([["You hold a toy top on its tip, leaning", "tip over"], ["You hold a coin on its edge, leaning a little", "tip over"], ["A bicycle wheel has a level axle that you hold up", "swing"], ["You hold a toy gyroscope on its stand, leaning", "tip over"], ["You hold a pencil on its point, leaning", "tip over"]] as const), way = r.pick(LEVEL), hung = lean === "swing";
        return {
          question: `${thing} ${hung ? `at both ends. A string is tied to the ${BACK[way]} end, and the wheel is out to the ${way}` : toward(way)}. It isn't spinning. What happens when you let go?`,
          right: { text: hung ? "The wheel swings straight down" : `It falls straight over, toward the ${way}`, value: "down", why: "There's no spin arrow to swing around. Gravity's torque starts a turning of its own, and that's what falling is." },
          wrong: [
            pick("It circles slowly around its support", "Circling is a spin arrow being swung around, and here there isn't one.", "more-spin-more-circling"),
            pick("It stays where it is, without falling", "Gravity twists it, and nothing uses up this torque. A spin wouldn't cancel the torque either, but it would give it an arrow to swing.", "spin-cancels-twist"),
          ],
          solution: ["Gravity pulls at the center, and the support holds at a different place, so there's a torque.", "A torque adds to the spin arrow that's already there. Here there's none, so the small piece is all you get.", hung ? "So the wheel begins to turn the way the torque says, and that means it swings down." : `So it begins to turn the way the torque says, and that means it tips toward the ${way}.`],
          sense: "It's the same law as for a spinning top. The only difference is the arrow you start with.",
          proof: () => wayOf(letGo(WAYS[way], 0, 0.1)),
        };
      }
      if (level === 2) {
        const out = r.pick(LEVEL), clock = r.pick(CLOCKS), thing = r.pick(["A bicycle wheel", "A toy gyroscope", "A heavy flywheel", "A heavy disc"]), above = r.chance(0.4), L = clock === "clockwise" ? out : BACK[out], twist = cross(WAYS[out], WAYS.down), way = wayOf(times(twist, L === out ? 1 : -1)), around = cross(WAYS[out], WAYS[way])[2] > 0 ? "counterclockwise" : "clockwise";
        const say = (w: Way) => (above ? `In a level circle, ${cross(WAYS[out], WAYS[w])[2] > 0 ? "counterclockwise" : "clockwise"} from above` : `Level, ${toward(w)}`), key = above ? around : way, down = "Straight down, until it hangs below the string";
        return {
          question: `${thing} spins fast with its axle level. A string holds the ${BACK[out]} end of the axle, so the wheel is out to the ${out}. Seen from the string, the wheel turns ${clock}. You let go of it, and the axle dips a tiny bit. ${above ? "How does the wheel move after that?" : "Which way does the wheel go after that?"}`,
          right: { text: say(way), value: key, why: `The spin arrow points ${toward(L)}. Gravity's torque, r × F, points ${toward(wayOf(twist))}, so the tip of the arrow moves that way${L === out ? ", and the wheel moves with it" : ". The wheel is at the other end, so it moves the opposite way"}.` },
          wrong: [
            { ...pick(say(BACK[way]), "Check again which way the spin arrow points, toward the string or away from it. If the wheel were turning the other way, you'd be right.", "wrong-side"), value: above ? other(around) : BACK[way] },
            pick(down, "That first tiny dip is all you get. After that, gravity's torque is busy swinging the spin arrow around, and there's none left for tipping.", "goes-where-pushed"),
            pick("Nowhere, because the spin holds it in place", "Then the spin arrow wouldn't change, and gravity's torque would have no effect at all.", "spin-cancels-twist"),
          ],
          solution: [`First the spin arrow. Seen from the string the wheel turns ${clock}, so your right thumb points ${L === out ? "away from the string" : "back toward the string"}, ${toward(L)}.`, `Next the torque around the string. r points ${toward(out)}, and the weight points down. Curl from ${out} to down, and your thumb points ${toward(wayOf(twist))}.`, `The tip of the spin arrow moves ${toward(wayOf(twist))}. ${L === out ? "The wheel is on that side, so it moves the same way." : "This arrow points from the wheel back to the string, so the wheel swings the other way."}`, `So the wheel goes ${toward(way)}${above ? `. From ${out} to ${way} is ${around}, seen from above` : ""}.`],
          sense: "If you reverse the spin, the circling reverses as well, even though gravity's torque is still the same.",
          // The motion worked out in small steps from rest, nods and all.
          proof: () => { const w = wayOf(letGo(WAYS[out], L === out ? 9 : -9, 1)); return above ? (cross(WAYS[out], WAYS[w])[2] > 0 ? "counterclockwise" : "clockwise") : w; },
        };
      }
      // On a vehicle the three directions are forward, left and up.
      const F: V = [1, 0, 0], S: V = [0, 1, 0], U: V = [0, 0, 1], minus = (v: V) => times(v, -1);
      const MOVES = [[U, "steers to the left"], [minus(U), "steers to the right"], [minus(S), "lifts its nose"], [S, "lowers its nose"], [F, "leans to the right"], [minus(F), "leans to the left"]] as const;
      const nose = ["steers to the left", "steers to the right", "lifts its nose", "lowers its nose"], bow = ["lifts its bow on a wave", "lowers its bow behind a wave"];
      const [who, body, part, looks, along, turns, front, steered] = r.pick([
        ["A small plane", "plane", "a propeller that turns", "as seen by the pilot", F, nose, "nose", "nose"],
        ["A plane with one jet engine", "plane", "a turbine that turns", "as seen from behind", F, nose, "nose", "nose"],
        ["A ship", "ship", "a turbine lying along its length. It turns", "as seen from the stern", F, ["steers to the left", "steers to the right", ...bow], "bow", "bow"],
        ["A boat", "boat", "a flywheel lying flat in the hull. It turns", "as seen from above", minus(U), ["leans to the right", "leans to the left", ...bow], "bow", "bow"],
        ["A motorcycle", "motorcycle", "two wheels that turn", "as seen from its right side", S, ["leans to the right", "leans to the left"], "front", "front wheel"],
      ] as const);
      const move = r.pick(turns), W = MOVES.find(([, m]) => move.replace("bow", "nose").startsWith(m))![0], clock = body === "motorcycle" ? "clockwise" : r.pick(CLOCKS), L = times(along, clock === "clockwise" ? 1 : -1), back = cross(L, W);
      const effect = (v: V): string => { const [x, y, z] = v.map(Math.round); return y ? `It pushes the ${front} ${y > 0 ? "down" : "up"}` : z ? `It turns the ${steered} to the ${z > 0 ? "left" : "right"}` : `It tips the ${body} over to the ${x > 0 ? "right" : "left"}`; };
      const point = (v: V) => { const [x, y, z] = v.map(Math.round); return x ? (x > 0 ? "forward" : "backward") : y ? (y > 0 ? "to the left" : "to the right") : z > 0 ? "up" : "down"; };
      const added = point(minus(back)), how = r.pick(["fast", "at full speed", "at high speed"]);
      return {
        question: `${who} has ${part} ${how}, ${clock} ${looks}. Now the ${body} ${move}. What does the spinning do to the ${body}?`,
        right: { text: effect(back), value: effect(back), why: `The spin arrow points ${point(L)}, and the move swings its tip ${added}. So the torque on the wheel has an arrow pointing ${added}, and the wheel twists back with one pointing ${point(back)}.` },
        wrong: [
          pick(effect(minus(back)), `That's the torque the ${body} gives the wheel. The question asks for the opposite one, which the wheel gives back.`, "who-twists-whom"),
          pick("It just resists the move and pushes straight back", "A fast wheel doesn't respond in the direction you turn it. It responds at right angles.", "spin-cancels-twist"),
          pick("Nothing, since it keeps spinning just as fast", "The arrow keeps its length, but its direction changes, and that takes a torque too.", "arrow-not-change"),
        ],
        solution: [`Where does the spin arrow point? The spin is ${clock} ${looks}, so your right thumb points ${point(L)}.`, `The ${body} ${move}. That moves the tip of the arrow ${added}, so that's the way the torque on the wheel points.`, `The wheel twists the ${body} back, with an arrow pointing ${point(back)}. Point your right thumb that way and see how your fingers curl.`, `${effect(back)}.`],
        sense: "Reverse either the spin or the move, and the effect reverses. Reverse both, and it stays the same.",
        proof: () => effect(rimTwist(L, W)),
      };
    },
  },
  {
    id: "circling-rate", name: "How fast it circles",
    spot: "You're given a spin, a weight and a distance, and asked how fast the axle goes around. Or you have to time something that circles slowly, like the Earth's axis.",
    teach: [
      "Two people carry ladders on their shoulders, one 2 m long and the other 10 m. Both turn until the far end has moved 1 m to the side. The short ladder has turned a lot, and the long one hardly at all. The angle is the distance the tip moves divided by the length.",
      "The spin arrow L is like that ladder. Gravity's torque τ moves its tip sideways, by τ every second. So the angle it turns each second is τ divided by L, and that's the whole rule: Ω = τ/L.",
      "Let's put in numbers. A wheel of 20 N hangs 0.15 m from the string, so the torque is 3 N·m. If L is 6, the axle turns 0.5 radians every second. A full circle is 6.28 radians, so it takes 12.6 seconds. Spin the wheel twice as fast, and L is 12, so one circle takes 25 seconds.",
      "For a fast top it doesn't matter how much it leans. If the axle is closer to vertical, gravity twists it less, because the center isn't as far out to the side. But the level part of L, the only part that goes around, has shrunk by the same factor.",
    ],
    see: {
      demo: { plot: "precess" },
      guess: "The wheel spins 3 times a second and hangs 20 cm from the string. It circles about 11 times a minute. What will happen if you spin it 6 times a second? Will you get about 22 circles a minute, 11, or 5.5?",
      saw: "You get 5.5. Twice the spin makes the arrow twice as long, so the same torque swings it only half as fast. Now cut the distance to 10 cm as well. That cuts the torque in half, so the circling drops by half once more.",
    },
    plan: [
      "Find the torque: weight times the distance from the support to the center.",
      "Find the arrow: L = I ω, with ω in radians a second.",
      "Divide the torque by the arrow. That's Ω in radians a second.",
      "If you're asked for a time, a full circle is 6.28 radians.",
    ],
    say: {
      ask: "Why does a toy top circle faster and faster just before it falls?",
      points: ["Friction takes away its spin, so its arrow gets shorter", "Gravity's torque stays about the same", "The same small piece swings a short arrow through a larger angle", "The rate is τ/L, with L on the bottom"],
      model: "Gravity twists the top about as hard as it did at the start, so every second it moves the tip of the spin arrow by the same small piece. But friction has made the arrow shorter and shorter, and the same step at the tip of a short arrow is a larger angle. So the circling speeds up as the spin runs down.",
    },
    step: "How fast does it circle?",
    before: { lesson: "rotation", what: "torque as force times lever arm, and angular momentum as I times ω" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const [what, T] = r.pick([["The axis of the Earth", 26000], ["The axis of Mars", 170000], ["The tilted orbit of the Moon", 18.6]] as const), back = r.chance(0.5), A = r.pick([2, 5, 10, 15, 20, 30, 45, 60, 90, 120]), whole = back && T > 1000, t = whole ? Math.round((T * A) / 360) : (T * A) / 360;
          if (T === 18.6 && A < (back ? 30 : 10)) return null;
          return {
            question: back ? `${what} slowly swings around, once in ${num(T)} years. How many degrees does it cover in ${num(t)} years?` : `${what} slowly swings around, once in ${num(T)} years. How many years does it take to cover ${A} degrees?`,
            right: back ? { value: A, why: `${num(t)} years are ${n4(t / T)} of a full circle, and ${n4(t / T)} × 360 = ${num(A)} degrees.` } : { value: t, why: `${A} degrees are ${A}/360 of a full circle, so it takes ${A}/360 of ${num(T)} years.` },
            wrong: back ? [
              miss(A * RAD, "Those are radians. The question asks for degrees, and a full circle has 360 of them.", "turns-not-radians", `2π × ${num(t)} / ${num(T)} = ${num((2 * PI * t) / T)}`),
              miss(A / 360, "That's the fraction of a full circle. In degrees it's 360 times as much.", "other-question", `${num(t)} / ${num(T)} = ${num(t / T)}`),
              miss(T / t, "That's how many stretches of this length it takes to make a full circle.", "other-question", `${num(T)} / ${num(t)} = ${num(T / t)}`),
            ] : [
              miss((T * A) / (2 * PI), "You divided by 6.28, which goes with radians. Here the angle is in degrees.", "turns-not-radians", `${num(T)} × ${A} / (2π) = ${num((T * A) / (2 * PI))}`),
              miss(T / 360, "That's the time for one degree.", "other-question", `${num(T)} / 360 = ${num(T / 360)}`),
              miss(T / A, `That's the time for 1/${A} of a full circle. You need ${A}/360 of it.`, "other-question", `${num(T)} / ${A} = ${num(T / A)}`),
            ],
            typed: { unit: back ? "degrees" : "years", hint: "It swings around at a steady rate. What fraction of the full circle is this?" },
            solution: back ? [`It swings at a steady rate, so in ${num(t)} of ${num(T)} years it makes ${num(t)} / ${num(T)} = ${n4(t / T)} of a circle.`, `A circle has 360 degrees: ${n4(t / T)} × 360 = ${num(A)} degrees.`] : [`It swings at a steady rate, so one degree takes ${num(T)} / 360 = ${num(T / 360, 4)} years.`, `${A} degrees take ${A} times as long: ${num(t)} years.`],
            sense: T === 26000 ? "In a lifetime of 72 years the Earth's axis moves about 1 degree along its circle. You can see the difference on old star maps." : T > 26000 ? "Mars swings much more slowly than the Earth. It's farther from the Sun, and it has no large moon to pull on its bulge." : "This swing decides in which years the Moon climbs especially high in the sky.",
            proof: () => { const each = 1000; let years = 0, angle = 0; while (back ? years < t * (1 - 1e-9) : angle < A * (1 - 1e-9)) { years += (back ? t : T / 360) / each; angle += ((back ? t : T / 360) / each / T) * 360; } return back ? angle : years; },
          };
        }
        const [thing, weights, dists, spins] = r.pick([["A bicycle wheel", [15, 20, 25, 30], [0.1, 0.12, 0.15, 0.2], [3, 4, 5, 6, 8]], ["A heavy flywheel", [80, 100, 120], [0.1, 0.2, 0.25], [20, 30, 40, 50]], ["A toy gyroscope", [0.8, 1, 1.2], [0.02, 0.025, 0.03], [0.015, 0.02, 0.025, 0.03]]] as const), w = r.pick(weights), d = r.pick(dists), L = r.pick(spins), t = w * d, rate = t / L, time = r.chance(0.5);
        return {
          question: `${thing} spins with an angular momentum of ${num(L)} kg·m²/s and its axle level. It weighs ${num(w)} N and is held up at a point on the axle, ${num(d)} m from its center. ${time ? "How many seconds does the axle take to go around once?" : "How fast does the axle swing around?"}`,
          right: { value: time ? (2 * PI) / rate : rate, why: `The torque is ${num(w)} × ${num(d)} = ${num(t)} N·m, so Ω = ${num(t)} / ${num(L)} = ${num(rate, time ? 4 : 3)} rad/s.${time ? ` A full circle of 2π = 6.28 radians takes 2π / ${n4(rate)} = ${num((2 * PI) / rate)} s.` : ""}` },
          wrong: [
            miss(time ? 2 * PI * rate : 1 / rate, "The fraction is upside down. A longer spin arrow swings around more slowly, so L belongs on the bottom.", "more-spin-more-circling", `Ω = ${num(L)} / ${num(t)} = ${num(1 / rate, time ? 4 : 3)}`, ...(time ? [`2π / ${n4(1 / rate)} = ${num(2 * PI * rate)} s`] : [])),
            miss(time ? rate : t, time ? "That's how fast it swings, in radians a second. A full circle has 6.28 radians." : "That's gravity's torque, in newton-meters. Now divide it by the spin arrow.", "other-question", time ? `${num(t)} / ${num(L)} = ${num(rate)}` : `${num(w)} × ${num(d)} = ${num(t)}`),
            time ? miss(1 / rate, "That's the time for one radian. A full circle has 6.28 of them.", "turns-not-radians", `1 / ${n4(rate)} = ${num(1 / rate)} s`) : miss(w / L, `The lever arm is missing. If the wheel were held up at its center, its weight wouldn't twist it at all.`, "wrong-part", `${num(w)} / ${num(L)} = ${num(w / L)}`),
          ],
          typed: { unit: time ? "s" : "rad/s", hint: "First find the torque, weight times distance. Then use Ω = τ/L." },
          solution: [`Gravity's torque is ${num(w)} × ${num(d)} = ${num(t)} N·m.`, `Every second it moves the tip of the spin arrow by that much, and the arrow is ${num(L)} long. So the angle per second is ${num(t)} / ${num(L)} = ${num(rate, time ? 4 : 3)} ${round(rate, 4) === 1 ? "radian" : "radians"}.`, ...(time ? [`A full circle has 2π = 6.28 radians, so it takes 2π / ${num(rate, 4)} = ${num((2 * PI) / rate)} s.`] : [])],
          sense: time ? "With twice the spin it would take twice as long." : `One full circle takes 2π / ${n4(rate)} = ${num((2 * PI) / rate)} s.`,
          proof: () => { const T = onceAround(L, w, d); return time ? T : (2 * PI) / T; },
        };
      }
      if (level === 2) {
        const [thing, masses, radii, spins, dists] = r.pick([["A bicycle wheel", [1.5, 2, 2.5, 3], [0.25, 0.3, 0.35], [3, 4, 5, 6, 8], [0.1, 0.12, 0.15, 0.2]], ["A brass wheel", [0.2, 0.25, 0.4], [0.04, 0.05], [30, 40, 50, 60], [0.03, 0.04, 0.05]], ["An iron flywheel", [8, 10, 15], [0.2, 0.25], [10, 15, 20, 25], [0.2, 0.25, 0.3]]] as const);
        const M = r.pick(masses), R = r.pick(radii), n = r.pick(spins), d = r.pick(dists), I = M * R * R, w = 2 * PI * n, L = I * w, t = M * g * d, rate = t / L, T = (2 * PI) / rate;
        return {
          question: `${thing} of ${num(M)} kg has nearly all of its mass in the rim, ${num(R)} m from the axle. It spins ${n} times a second with its axle level, and a string holds up the axle ${num(d)} m from the center of the wheel. How many seconds does it take to circle around the string once?`,
          right: { value: T, why: `τ = ${n4(t)} N·m and L = ${n4(I)} × ${n4(w)} = ${num(L)} kg·m²/s, so Ω = τ/L = ${n4(rate)} rad/s. A full circle takes 2π / ${n4(rate)} = ${num(T)} s.` },
          wrong: [
            miss(T / (2 * PI), `You used ${n} turns a second as ω. In L = I ω, the spin has to be in radians a second.`, "turns-not-radians", `L = ${n4(I)} × ${n} = ${n4(I * n)}`, `2π × ${n4(I * n)} / ${n4(t)} = ${num(T / (2 * PI))} s`),
            miss(2 * PI * rate, "The fraction is upside down. The torque belongs on top and L on the bottom.", "more-spin-more-circling", `Ω = ${n4(L)} / ${n4(t)} = ${n4(1 / rate)} rad/s`, `2π / ${n4(1 / rate)} = ${num(round(2 * PI * rate))} s`),
            miss(rate, "That's how fast it circles, in radians a second. The question asks how many seconds a full circle takes.", "other-question", `${n4(t)} / ${n4(L)} = ${num(rate)}`),
          ],
          typed: { unit: "s", hint: "Take three steps: the arrow L = M R² ω, the torque M g d, and Ω = τ/L. Then see how long 6.28 radians take." },
          solution: [`For the spin arrow, I = M R² = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m² and ω = ${n} × 2π = ${num(w, 4)} rad/s, so L = ${num(L, 4)} kg·m²/s.`, `For the torque, the weight is ${num(M)} × 9.8 = ${num(M * g)} N, and it pulls ${num(d)} m from the string. That makes ${num(t, 4)} N·m.`, `Now divide to get the circling: Ω = ${num(t, 4)} / ${num(L, 4)} = ${num(rate, 4)} rad/s.`, `One circle is 2π = 6.28 radians, so it takes 2π / ${num(rate, 4)} = ${num(T)} s.`],
          sense: `In that time the wheel itself makes ${num(n * T, 2)} turns. So the circling is much slower than the spin, as it should be.`,
          proof: () => onceAround(L, M * g, d),
        };
      }
      if (r.chance(0.5)) {
        const M = r.pick([0.08, 0.1, 0.12, 0.15, 0.2]), d = r.pick([0.025, 0.03, 0.04, 0.05]), L = r.pick([0.01, 0.012, 0.015, 0.018, 0.02, 0.025, 0.03, 0.035]), lean = r.pick([10, 15, 20, 25, 30, 35, 40, 50]), full = M * g * d, rate = full / L;
        // A top that is too slow does not circle like this. It staggers, or falls. (Its moment of inertia about the tip is about 1.4 M d².)
        if ((4 * full * 1.4 * M * d * d * cos(lean)) / (L * L) > 0.1 || rate < 0.8) return null;
        return {
          question: `A top of ${num(M)} kg spins fast on its tip, with an angular momentum of ${num(L)} kg·m²/s. Its center of mass is ${num(d)} m from the tip, and it leans ${lean} degrees from the vertical. How fast does it circle?`,
          right: { value: rate, why: `The torque is M g d sin ${lean}°, and the level part of the arrow is L sin ${lean}°. The sine cancels, which leaves ${num(full)} / ${num(L)} = ${num(rate)} rad/s.` },
          wrong: [
            miss(rate * sin(lean), `You're right that the torque shrinks with the sine of the lean. But only the level part of L goes around, and that shrinks by the same factor.`, "wrong-part", `${num(M)} × 9.8 × ${num(d)} × sin ${lean}° = ${n4(full * sin(lean))} N·m`, `${n4(full * sin(lean))} / ${num(L)} = ${num(rate * sin(lean))} rad/s`),
            miss(rate / sin(lean), "You used the level part of L, which is right, but the torque needs the sine too. The center is only d sin θ to the side of the tip.", "wrong-part", `${num(full)} / (${num(L)} × sin ${lean}°) = ${num(rate / sin(lean))} rad/s`),
            miss(1 / rate, "The fraction is upside down. The torque belongs on top.", "more-spin-more-circling", `${num(L)} / ${num(full)} = ${num(1 / rate)}`),
          ],
          typed: { unit: "rad/s", hint: "How far to the side of the tip is the center? And which part of the arrow L goes around in a circle?" },
          solution: [`The center is ${num(d)} × sin ${lean}° to the side of the tip, so the torque is ${num(M)} × 9.8 × ${num(d)} × sin ${lean}° = ${num(full * sin(lean), 4)} N·m.`, `The arrow L leans as well. Its vertical part stays as it is, and only its level part goes around: ${num(L)} × sin ${lean}° = ${num(L * sin(lean), 4)}.`, `The torque has to swing that level part around, so Ω = ${num(full * sin(lean), 4)} / ${num(L * sin(lean), 4)} = ${num(round(rate))} rad/s.`, "The sine is on the top and on the bottom, so it cancels."],
          sense: "So for a fast top, the rate of circling doesn't tell you how far it leans.",
          proof: () => (2 * PI) / onceAround(L, M * g, d, lean * RAD),
        };
      }
      const M = r.pick([2, 3, 4, 5]), d = r.pick([0.1, 0.15, 0.2]), m = r.pick([0.5, 1, 1.5, 2]), e = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), n = r.pick([10, 12, 15, 20, 25]), R = r.pick([0.08, 0.1, 0.12]), I = M * R * R, net = g * (M * d - m * e), T = (2 * PI * I * 2 * PI * n) / Math.abs(net);
      if (Math.abs(net) < 0.7 || T > 90) return null;
      const from = (t: number) => (T * t) / (4 * PI * PI * I), then = (t: number) => `${n4(t)} / ${n4((2 * PI) / T)} = ${num((t * T) / (2 * PI))} kg·m²/s, and dividing by I and 2π gives ${num(from(t))} turns a second`;
      return {
        question: `A gyroscope rests on a stand at one point of its level axle. On one side, ${num(d)} m from the stand, is its wheel. The wheel has a mass of ${num(M)} kg, nearly all of it in the rim at ${num(R)} m. On the other side a weight of ${num(m)} kg hangs ${num(e)} m from the stand. The axle circles once in ${n4(T)} s. How many turns a second does the wheel make?`,
        right: { value: n, why: `The two weights twist against each other, so ${num(M * g * d)} and ${num(m * g * e)} N·m leave ${num(Math.abs(net))} N·m. With Ω = 2π / ${n4(T)} rad/s you get L = τ/Ω, and then the spin from L = I ω.` },
        wrong: [
          miss(from(M * g * d), `You left out the weight on the other side. It twists against the wheel with ${num(m * g * e)} N·m.`, "one-of-two", `τ = ${num(M)} × 9.8 × ${num(d)} = ${num(M * g * d)} N·m`, `L = ${then(M * g * d)}`),
          miss(from(g * (M * d + m * e)), "The two weights are on opposite sides of the stand, so their torques point opposite ways.", "arrows-as-numbers", `${num(M * g * d)} + ${num(m * g * e)} = ${num(g * (M * d + m * e))} N·m`, `L = ${then(g * (M * d + m * e))}`),
          miss(n * 2 * PI, "That's ω in radians a second. One turn is 6.28 radians.", "turns-not-radians", `ω = ${num(n * 2 * PI)}`),
        ],
        typed: { unit: "turns a second", hint: "Work backward. The circling and the torque that's left over give you L, and from L and I you get the spin." },
        solution: [`The wheel twists the axle one way with ${num(M)} × 9.8 × ${num(d)} = ${num(M * g * d)} N·m, and the weight twists it the other way with ${num(m)} × 9.8 × ${num(e)} = ${num(m * g * e)} N·m. That leaves ${num(Math.abs(net), 4)} N·m.`, `The axle circles at Ω = 2π / ${n4(T)} = ${num((2 * PI) / T, 4)} rad/s.`, `Since Ω = τ/L, L = ${num(Math.abs(net), 4)} / ${num((2 * PI) / T, 4)} = ${num(I * 2 * PI * n, 4)} kg·m²/s.`, `The wheel has I = ${num(M)} × ${num(R)}² = ${num(I, 4)} kg·m², so ω = L / I = ${num(2 * PI * n, 4)} rad/s. Dividing by 2π = 6.28 gives ${n} turns a second.`],
        sense: "If the two torques were exactly equal, the axle wouldn't circle at all, no matter how fast the wheel spins.",
        // At one turn a second it would circle this fast. The time grows evenly with the spin.
        proof: () => T / onceAround(I * 2 * PI, Math.abs(net), 1),
      };
    },
  },
  {
    id: "nods", name: "The dip and the nods",
    spot: "An axle is held still and then let go. You're asked how deep it dips, how quickly it nods, or how that changes with the spin.",
    teach: [
      "Hang a bag of apples on a loose spring and let go. It doesn't stop at the depth where it could hang at rest. It falls through to twice that depth, comes back up, and bobs. The axle of a spinning wheel does the same when you let it go, although you can't see any spring.",
      "The spin plays the part of the spring. As the axle dips, L tilts with it and gets a small vertical part. Nothing twists around the vertical line, so the axle has to start circling to make up for it. And circling uses up some of gravity's torque, because the arrow L has to be swung around. So the deeper the dip, the faster the circling, and the less torque is left to pull the axle down.",
      "At a certain dip all of the torque is used up, and that's where the axle could stay at rest. We call it δ₀. If you let go from level, it falls through to 2 δ₀, comes back up, and nods. In the end friction leaves it at δ₀.",
      "The rule is δ₀ = τ J/L², where J says how hard it is to swing the whole wheel around its support. Why L squared? A longer arrow needs less circling to use up the torque, only τ/L. It also needs less of a dip to get that circling going, J/L for each unit of it. Each of these brings in one L. The nods themselves go as L/J, because a longer arrow is like a stiffer spring.",
    ],
    see: {
      demo: { plot: "nutation" },
      guess: "At 3 turns a second the deepest dip is 6.6 degrees, with 3.2 nods a second. Set the spin to 6. Will the dip be 3.3 degrees, or less? And will the nods get slower, as the circling does, or quicker?",
      saw: "The dip shrinks to 1.7 degrees, a quarter of what it was. The nods get twice as quick, 6.4 a second. And the average rate of swinging sideways drops from 66 to 33 degrees a second, which is half. So the same change in spin works through three different rules.",
    },
    plan: [
      "Say what you're asked for: the resting dip δ₀, the deepest dip 2 δ₀, the nods, or the circling.",
      "Use its own rule: δ₀ = τ J/L² for the dip, ω = L/J for the nods, and τ/L for the average circling.",
      "If the spin changes, check whether L is on the top or the bottom, and whether it's squared.",
      "The dip comes out in radians. Multiply by 57.3 to get degrees.",
    ],
    say: {
      ask: "Why does the axle of a wheel dip a little before it circles? Couldn't it start circling right away?",
      points: ["Circling is a turning around the vertical line", "Gravity has no torque around that line", "So the vertical total has to stay zero", "The dip tilts L a little, and that balances the circling"],
      model: "Circling around the string is a turning around the vertical line, and gravity can't twist anything around that line. So the total angular momentum around it has to stay zero. The axle manages that by dipping. Say its long arrow points outward. After the dip it points slightly downward, and that small downward part balances the upward angular momentum of the circling. Without the dip, there would be nothing to balance it.",
    },
    step: "Going deeper: how deep and how quick are the nods?",
    before: { lesson: "newtons-laws", what: "the block on a spring, whose position follows a cosine" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), slower = r.chance(0.3), f = slower ? 1 / k : k, n = r.pick([4, 5, 6, 8, 10, 12, 15]), what = r.int(0, 2), start = [r.pick([1.2, 1.5, 1.8, 2, 2.4]), r.pick([2, 3, 4, 5, 6]), r.pick([6, 8, 10, 12, 15])][what], unit = ["degrees", "nods a second", "circles a minute"][what];
        const rules = [1 / (f * f), f, 1 / f], names = ["the dip, which goes as 1/L²", "the nods, which go as L", "the circling, which goes as 1/L"], rule = ["The dip goes as 1/L²", "The nods go as L", "The circling goes as 1/L"][what], long = slower ? `shorter by a factor of ${num(k)}` : `${num(k)} times as long`, value = start * rules[what], turns = num(n * f), of = (x: number) => (x < 1 ? `divided by ${num(1 / x)}` : `times ${num(x)}`);
        if ((value > 11 && what === 0) || !Number.isInteger(n * f * 2) || n * f < 1.5) return null;
        const story = r.pick(["A gyroscope", "A bicycle wheel", "A heavy flywheel", "A brass disc"]);
        const others = [0, 1, 2].filter((i) => i !== what).sort((a) => (what === 0 ? (a === 2 ? -1 : 1) : a === 0 ? 1 : -1));
        return {
          question: `${story} spins ${n} times a second. Its axle is held level at one end, and the other end is let go. ${["The deepest dip is", "The axle makes", "On average the axle makes"][what]} ${num(start)} ${unit}. ${what === 0 ? "How deep is the deepest dip" : `How many does it make`} if it spins ${turns} times a second and everything else stays the same?`,
          right: { value, why: `The spin arrow is ${long}. ${rule}, so it's ${num(start)} ${of(rules[what])}, which is ${num(value)}.` },
          wrong: [
            ...others.map((i) => miss(start * rules[i], `That's the rule for ${names[i]}.`, "same-rule-for-all", `${num(start)} ${of(rules[i])} = ${num(start * rules[i])}`)),
            miss(start, "It's true that gravity's torque is the same as before. But the spin arrow it has to swing around has changed.", "goes-where-pushed", `The same weight, so still ${num(start)}`),
          ],
          typed: { unit, hint: "There are three things with three rules: dip τ J/L², nods L/J, circling τ/L. Which one does the question ask for, and where is L in its rule?" },
          solution: [`At ${turns} instead of ${n} turns a second, the arrow L is ${long}. Gravity's torque stays the same.`, `${rule}.`, `So it's ${num(start)} ${of(rules[what])}, which is ${num(value)} ${round(value, 4) === 1 ? unit.replace(/s(?= |$)/, "") : unit}.`],
          sense: [`A ${slower ? "slower" : "faster"} wheel should fall ${slower ? "farther" : "less far"} when you let it go, and it does.`, slower ? "A short arrow acts like a loose spring, and loose springs are slow." : "A long arrow acts like a stiff spring, and stiff springs are quick.", slower ? "A shorter arrow is easier to swing around, so it circles faster." : "A longer arrow is harder to swing around, so it circles more slowly."][what],
          proof: () => { const [a, b] = [nod(20, 0.5, 8), nod(20 * f, 0.5, 8)]; return start * (what === 0 ? b.deep / a.deep : what === 1 ? a.time / b.time : (b.deep * f) / a.deep); },
        };
      }
      const [thing, Ls, Js, Ts] = r.pick([["A bicycle wheel", [3, 4, 5, 6], [0.15, 0.2, 0.25], [2, 3, 4, 5]], ["A heavy flywheel", [20, 25, 30, 40], [0.8, 1, 1.2], [15, 20, 30]], ["A laboratory gyroscope", [1, 1.2, 1.5, 2], [0.03, 0.04, 0.05], [0.8, 1, 1.5, 2]]] as const), L = r.pick(Ls), J = r.pick(Js), t = r.pick(Ts), low = (t * J) / (L * L), deep = 2 * low, n = L / J;
      if (deep > 0.21 || deep < 0.008) return null;
      const about = `${thing} has a spin arrow L of ${num(L)} kg·m²/s. A string holds one end of its axle, and gravity's torque around the string is ${num(t)} N·m. The moment of inertia for swinging the axle is J = ${num(J)} kg·m².`;
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `${about} The axle is held level and let go. How deep is the deepest dip, in degrees?`,
          right: { value: deep / RAD, why: `The resting dip is τ J/L² = ${num(low)} radians, and the axle falls to twice that. So it dips ${num(deep)} radians, which is ${num(deep / RAD)} degrees.` },
          wrong: [
            miss(low / RAD, "That's δ₀, where the axle could stay at rest. When you let go from level, it falls through that place and just as far beyond it.", "one-of-two", `${num(t)} × ${num(J)} / ${num(L)}² = ${num(low)} radians, or ${num(low / RAD)} degrees`),
            miss(deep, "That's the dip in radians. One radian is 57.3 degrees.", "turns-not-radians", `2 × ${n4(low)} = ${num(deep)}`),
            miss((2 * t * J) / L / RAD, "The rule has L squared. One L comes from the circling that uses up the torque, and the other from the dip that gets the circling going.", "same-rule-for-all", `2 × ${num(t)} × ${num(J)} / ${num(L)} = ${many((2 * t * J) / L, "radian")}, or ${num((2 * t * J) / L / RAD)} degrees`),
          ],
          typed: { unit: "degrees", hint: "First find δ₀ = τ J/L². Then think of a weight that you hang on a spring and let go. How deep does it fall?" },
          solution: [`At the resting dip, the circling uses up the whole torque: δ₀ = τ J/L² = ${num(t)} × ${num(J)} / ${num(L)}² = ${num(low, 4)} radians.`, `When it's let go from level, the axle swings back and forth around that dip, between zero and 2 δ₀ = ${num(deep, 4)} radians.`, `One radian is 57.3 degrees, so that's ${num(deep, 4)} × 57.3 = ${num(deep / RAD)} degrees.`],
          sense: "Without spin the wheel would swing straight down. The spin leaves only this small dip.",
          proof: () => nod(L, J, t).deep / RAD,
        };
        return {
          question: `${about} The axle is held level and let go. How many times does it nod in each second?`,
          right: { value: n / (2 * PI), why: `The nods follow the cosine of (L/J) t. L/J = ${num(L)} / ${num(J)} = ${num(n)} rad/s, and dividing by 2π = 6.28 gives ${num(n / (2 * PI))} nods a second.` },
          wrong: [
            miss(n, "That's L/J in radians a second. A full nod, down and up, takes 6.28 radians.", "turns-not-radians", `${num(L)} / ${num(J)} = ${num(n)}`),
            miss(t / L / (2 * PI), "That's how often the axle circles around the string. The nods are much quicker and follow a different rule.", "same-rule-for-all", `${num(t)} / ${num(L)} / (2π) = ${num(t / L / (2 * PI))}`),
            miss((2 * PI) / n, "That's the time for one nod, in seconds.", "other-question", `2π / ${n4(n)} = ${num((2 * PI) / n)}`),
          ],
          typed: { unit: "nods a second", hint: "The dip follows δ₀ (1 − cos(n t)) with n = L/J. How much does n t grow in one nod?" },
          solution: ["The dip follows δ₀ (1 − cos(n t)), like a block on a spring, with n = L/J.", `Here n = ${num(L)} / ${num(J)} = ${num(n, 4)} radians a second.`, `The cosine repeats after 6.28 radians, so there are ${num(n, 4)} / (2π) = ${num(n / (2 * PI))} nods in a second.`],
          sense: `Gravity's torque of ${num(t)} N·m doesn't come in. It decides how deep the nods are, not how quick.`,
          proof: () => 1 / nod(L, J, t).time,
        };
      }
      if (r.chance(0.5)) {
        const A = r.pick([0.5, 0.8, 1, 1.5, 2, 3, 4, 5]), need = Math.sqrt((2 * t * J) / (A * RAD));
        return {
          question: `${thing} is held up by a string at one end of its axle. Gravity's torque on it is ${num(t)} N·m, and the moment of inertia for swinging the axle is J = ${num(J)} kg·m². When it's let go from level, it must never dip by more than ${num(A)} ${A === 1 ? "degree" : "degrees"}. How long must its spin arrow L be, at the least?`,
          right: { value: need, why: `The deepest dip is 2 τ J/L², and ${num(A)}° is ${n4(A * RAD)} radians. So L² = 2 × ${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num(need * need)}, and L = ${num(need)}.` },
          wrong: [
            miss(need / Math.SQRT2, "You used τ J/L², the dip where it could stay at rest. On the first fall it goes twice as deep.", "one-of-two", `${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num((need * need) / 2)}, and the root is ${num(need / Math.SQRT2)}`),
            miss(Math.sqrt((2 * t * J) / A), "You put the dip in as degrees, but the rule gives it in radians.", "turns-not-radians", `2 × ${num(t)} × ${num(J)} / ${num(A)} = ${num((2 * t * J) / A)}, and the root is ${num(Math.sqrt((2 * t * J) / A))}`),
            miss(need * need, "That's L². You still have to take the root.", "other-question", `2 × ${num(t)} × ${num(J)} / ${n4(A * RAD)} = ${num(need * need)}`),
          ],
          typed: { unit: "kg·m²/s", hint: "The deepest dip is 2 δ₀ = 2 τ J/L², in radians. Solve for L." },
          solution: [`A full turn of 360° is 2π radians, so ${num(A)}° is ${num(A)} × 2π / 360 = ${num(A * RAD, 4)} radians.`, "The deepest dip is twice the resting dip: 2 τ J/L².", `So L² is 2 τ J divided by the dip: 2 × ${num(t)} × ${num(J)} / ${num(A * RAD, 4)} = ${num(need * need, 4)}.`, `Taking the root gives L = ${num(need)} kg·m²/s.`],
          sense: "To cut the dip in half you'd need only 1.41 times as much spin, because L is squared in the rule.",
          proof: () => solve((q) => A * RAD - nod(q, J, t).deep, need / 2, need * 2),
        };
      }
      const heat = (t * low) / 2;
      return {
        question: `${about} It's let go from level. After a while friction in the string has ended the nods, and the axle circles steadily at the dip δ₀. How much heat has the friction made?`,
        right: { value: heat, why: `Gravity's torque has done the work τ δ₀ = ${num(t)} × ${n4(low)} = ${num(2 * heat)} J. Half of it is now in the circling, ½ J (τ/L)² = ${num(heat)} J, so the other half has become heat.` },
        wrong: [
          miss(2 * heat, "That's all the work gravity has done. But part of it isn't lost, because the axle is circling now.", "one-of-two", `${num(t)} × ${n4(low)} = ${num(2 * heat)} J`),
          miss(4 * heat, "That's the work down to the deepest dip, 2 δ₀. Once the nods are over, the axle is only δ₀ below level.", "other-question", `${num(t)} × 2 × ${n4(low)} = ${num(4 * heat)} J`),
          miss((t * low) / 2 / RAD, "You have to put the dip in as radians. Only then is a torque times an angle work.", "turns-not-radians", `${n4(low)} radians = ${n4(low / RAD)}°`, `½ × ${num(t)} × ${n4(low / RAD)} = ${num((t * low) / 2 / RAD)}`),
        ],
        typed: { unit: "J", hint: "Compare the beginning and the end. How much work has the torque done over the angle δ₀? And how much energy is in the steady circling at τ/L?" },
        solution: [`The axle ends up lower by δ₀ = τ J/L² = ${num(t)} × ${num(J)} / ${num(L)}² = ${num(low, 4)} radians.`, `Gravity's torque has done the work τ δ₀ = ${num(t)} × ${num(low, 4)} = ${num(t * low)} J.`, `Now it circles at s = τ/L = ${num(t / L, 4)} rad/s, and that takes ½ J s² = ½ × ${num(J)} × ${num(t / L, 4)}² = ${num(heat)} J, which is half of the work.`, `The other half is heat: ${num(heat)} J.`],
        sense: "It's always half and half, no matter how fast the wheel spins. The same thing happens when you hang a weight on a spring and let go. By the time it comes to rest, half of the energy gravity gave it has become heat.",
        // Add a small rubbing to the nods, follow them until they are gone, and add up the heat on the way.
        proof: () => { let [x, v, q] = [0, 0, 0]; const dt = 0.004 / n, rub = n * 0.2; for (let i = 0; i < 25000; i++) { v += (t / J - n * n * x - rub * v) * dt; x += v * dt; q += J * rub * v * v * dt; } return q; },
      };
    },
  },
  {
    id: "special-axes", name: "When L and the spin disagree",
    spot: "Something turns around a line that isn't one of its principal axes: a crooked wheel, a slanted stick, a tossed book. Or you're given two or three moments of inertia.",
    teach: [
      "Build up L bit by bit. The farther a bit of the body is from the axis, the more it counts. Every body has three principal axes at right angles, along which L and the spin agree. For a box they run parallel to its edges. Split the spin into parts along these three. Each part makes its own piece of L, and the piece is stretched by the moment of inertia for that axis. A large moment makes a long piece.",
      "Take moments of 3 and 1, and a spin with the parts 1 and 1, so it points halfway between the axes. L has the parts 3 and 1, so it leans toward the axis with the larger moment. For a ball all the moments are equal, everything is stretched the same, and the two arrows agree.",
      "Now hold the spin steady with a shaft. The body carries its L around in a cone. The arrow keeps its length but changes direction all the time, so there has to be a torque all the time. The bearings supply it, first from one side and then from the other, and that's why a crooked wheel shakes.",
      "Or let the body fly. Now nothing twists it, so L stays fixed in space, and the body has to move around it. If it spins around the axis with the largest or the smallest moment, a small slip just goes around in a small loop. Around the middle axis the slip keeps growing, and the body tumbles.",
    ],
    see: {
      demo: { plot: "tiltedwheel" },
      guess: "A thin disc is fixed to a shaft at a slant. At which slant are the shaft and L farthest apart: a small one, about 55 degrees, or 90? And how far apart do they get for a ball, with the number 1?",
      saw: "For the disc the gap is largest near 55 degrees, and even there it's only 19.5 degrees. At 0 and at 90 the shaft is a principal axis, so there's no gap, and for a ball there never is one. For a long rod, with the number 0.1, the gap gets as large as 55 degrees.",
    },
    plan: [
      "Find the principal axes. For a box they run parallel to its edges, and for a disc they run along its axle and across it.",
      "Split the spin into its parts along them.",
      "Multiply each part by its own moment of inertia. That gives you the parts of L.",
      "If a shaft holds the spin, L is carried around, and the torque is ω times the part of L at right angles to the shaft.",
      "If the body flies freely, ask which moment is the middle one.",
    ],
    say: {
      ask: "The center of a car wheel is exactly on its axle. Why does a garage still put small weights on the rim, some inside and some outside?",
      points: ["A wheel can be balanced at its center and still be crooked", "Then L doesn't lie along the axle", "It's carried around, and that takes a torque from the bearings", "The weights bring L back in line"],
      model: "A wheel that's balanced at its center doesn't pull the axle to one side. But if its mass is a little crooked, its L points slightly away from the axle. As the wheel turns, this arrow is carried around, and changing it takes a torque. The bearings have to supply it, so they get shaken once in every turn. Weights at the right places on both sides bring L back in line with the axle.",
    },
    step: "Three special axes",
    before: { lesson: "center-of-mass", what: "the moment of inertia of simple shapes, and why it grows with the square of the distance" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.6)) {
          const [thing, sides] = r.pick(BOXES), s = r.pick(sides), order = r.shuffle(s), text = (i: number) => `Around the ${s[i]} cm edge`;
          const across = (i: number) => s.filter((_, j) => j !== i).map((e) => num(e)).join(" and ");
          return {
            question: `${thing} has edges of ${order[0]}, ${order[1]} and ${order[2]} cm. You toss it so that it spins around a line parallel to one of its edges. Around which one does it start to tumble in the air?`,
            right: { text: text(1), value: 1, why: `From this line the mass reaches out by the other two edges, ${across(1)} cm. That gives the middle moment of inertia, and there a small slip grows.` },
            wrong: [
              { ...pick(text(0), `Around this line it's thin, only ${across(0)} cm across, so it has the smallest moment of inertia. A slip there just goes around in a small loop.`, "extreme-tumbles", "Spinning around the long edge looks shaky."), value: 0 },
              { ...pick(text(2), `Around this line it's wide, ${across(2)} cm, so it has the largest moment of inertia. It flies like a plate.`, "extreme-tumbles", "Spinning wide like a plate looks shaky."), value: 2 },
              pick("None of them, since nothing twists it in the air", "It's true that nothing twists it, so L stays fixed. But the body can still turn over around this fixed arrow, and with a spin around the middle axis it does.", "l-follows-spin"),
            ],
            solution: ["Its principal axes run parallel to the edges. The moment of inertia around one edge comes from the other two. The farther the body reaches out from the line, the larger the moment.", `It's smallest around the ${s[0]} cm edge, largest around the ${s[2]} cm edge, and in between around the ${s[1]} cm edge.`, "Around the axes with the largest and the smallest moment, slips stay small. Around the middle one they grow."],
            sense: "The middle edge always goes with the middle moment, so all you have to do is put the three lengths in order.",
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
          question: `${thing} has a moment of inertia of ${a} kg·m² around ${one} and ${b} kg·m² around ${two}. These are two of its principal axes. Right now it's turning around a line exactly halfway between them, with ${w} rad/s along each. Where does its angular momentum L point?`,
          right: { text: `Closer to ${more}`, value: more, why: `The parts of L are ${a} × ${w} = ${a * w} along ${one} and ${b} × ${w} = ${b * w} along ${two}. The larger part pulls L toward its axis.` },
          wrong: [
            pick("Along the line it turns around", "That would take equal moments of inertia. Here the two parts of the spin are stretched by different amounts.", "l-follows-spin"),
            { ...pick(`Closer to ${less}`, "It's easier to turn around that axis, so the same spin makes less angular momentum there, not more.", "wrong-side"), value: less },
            pick(`Exactly along ${more}`, "The other part of L is smaller, but it's still there. The two parts add as arrows.", "one-of-two"),
          ],
          solution: ["Split the spin into its two parts, which are equal here.", `Multiply each part by its own moment: ${a} × ${w} = ${a * w} along ${one}, ${b} × ${w} = ${b * w} along ${two}.`, `The arrow with the parts ${a * w} and ${b * w} leans toward ${more}.`],
          sense: "If both moments were equal, as they are in a ball, L would lie right along the spin.",
          proof: () => { const L = bits(sixWeights(a, b, (a + b) / 2 + Math.abs(a - b) / 2), [w, w, 0]); return L[0] > L[1] ? one : two; },
        };
      }
      if (level === 2) {
        const [thing, sizes] = r.pick([["A broken satellite", [10, 100]], ["An old rocket stage", [1000]], ["A boulder in space", [1, 10]], ["A space probe out of control", [10, 100]]] as const), [a, b] = r.pick([[2, 6], [3, 8], [4, 5], [5, 9], [6, 2], [8, 3], [9, 4], [10, 4], [3, 7], [7, 2]] as const), k = r.pick(sizes), I = [a * k, b * k], w = [r.int(1, 6) / 10, r.int(1, 6) / 10], P = [I[0] * w[0], I[1] * w[1]], L = Math.hypot(...P), spin = Math.hypot(...w);
        const parts = `${num(I[0])} × ${num(w[0])} = ${num(P[0])} and ${num(I[1])} × ${num(w[1])} = ${num(P[1])}`, kind = r.int(0, 2), at = (y: number, x: number) => Math.atan2(y, x) / RAD, gap = Math.abs(at(P[1], P[0]) - at(w[1], w[0])), E = (P[0] * w[0] + P[1] * w[1]) / 2;
        if (gap < 4) return null;
        const tell = `${thing} has moments of inertia of ${num(I[0])} kg·m² and ${num(I[1])} kg·m² around two of its principal axes. Right now its spin has a part of ${num(w[0])} rad/s along the first of them and ${num(w[1])} rad/s along the second.`, body = sixWeights(I[0], I[1], I[0] + I[1]);
        const answer = [
          { ask: "How large is its angular momentum L?", value: L, unit: "kg·m²/s", why: `The parts of L are ${parts}. They're at right angles, so together they make ${num(L)}.`, last: `They're at right angles, so L = √(${num(P[0])}² + ${num(P[1])}²) = ${num(L)} kg·m²/s.`, sense: `If the whole spin of ${num(spin)} rad/s went with the larger moment, L would be ${num(spin * Math.max(...I))}. So it has to be less than that.` },
          { ask: "What is the angle between its spin arrow and its L, in degrees?", value: gap, unit: "degrees", why: `The spin is ${num(at(w[1], w[0]))}° from the first axis. L has the parts ${num(P[0])} and ${num(P[1])}, so it's ${num(at(P[1], P[0]))}° from that axis.`, last: `The spin is ${num(at(w[1], w[0]), 4)}° from the first axis, and L is ${num(at(P[1], P[0]), 4)}° from it. So the gap between them is ${num(gap)}°.`, sense: "L leans toward the axis with the larger moment. With equal moments there would be no gap." },
          { ask: "How much energy is in its spin?", value: E, unit: "J", why: `Each axis has its own energy ½ I ω², so the total is ${num((P[0] * w[0]) / 2)} + ${num((P[1] * w[1]) / 2)} = ${num(E)} J.`, last: `The energy is ½ L · ω, so multiply each part of L by the same part of the spin: ½ × (${num(P[0])} × ${num(w[0])} + ${num(P[1])} × ${num(w[1])}) = ${num(E)} J.`, sense: "Energies are plain numbers, not arrows, so here the two parts just add." },
        ][kind];
        return {
          question: `${tell} ${answer.ask}`, right: { value: answer.value, why: answer.why },
          wrong: [
            [miss(P[0] + P[1], "The two parts of L are at right angles, so they don't add like plain numbers.", "arrows-as-numbers", `${num(P[0])} + ${num(P[1])} = ${num(P[0] + P[1])}`), miss(Math.max(...I) * spin, "You used one moment of inertia for the whole spin, but each part of the spin has its own.", "l-follows-spin", `${num(Math.max(...I))} × ${n4(spin)} = ${num(Math.max(...I) * spin)}`), miss(Math.min(...I) * spin, "You used one moment of inertia for the whole spin, but each part of the spin has its own.", "l-follows-spin", `${num(Math.min(...I))} × ${n4(spin)} = ${num(Math.min(...I) * spin)}`)],
            [miss(at(P[1], P[0]), "That's the angle between L and the first axis. The question asks for the angle between L and the spin.", "other-question", `The angle with tangent ${num(P[1])} / ${num(P[0])} is ${num(at(P[1], P[0]))}°`), miss(at(w[1], w[0]), "That's the angle between the spin and the first axis. But L doesn't lie on that axis.", "other-question", `The angle with tangent ${num(w[1])} / ${num(w[0])} is ${num(at(w[1], w[0]))}°`), miss(0, "There's no gap only if the spin runs along a principal axis, or if the moments are equal.", "l-follows-spin", "L lies along the spin")],
            [miss((Math.max(...I) * spin * spin) / 2, "You used one moment of inertia for the whole spin, but each part of the spin has its own.", "l-follows-spin", `½ × ${num(Math.max(...I))} × ${n4(spin)}² = ${num((Math.max(...I) * spin * spin) / 2)} J`), miss(2 * E, "That's the dot product L · ω. The energy is half of it, as in ½ I ω².", "other-question", `${num(P[0] * w[0])} + ${num(P[1] * w[1])} = ${num(2 * E)} J`), miss((L * spin) / 2, "You multiplied the lengths of L and ω. They don't point the same way, so you need the dot product, part by part.", "wrong-part", `½ × ${n4(L)} × ${n4(spin)} = ${num((L * spin) / 2)} J`)],
          ][kind],
          typed: { unit: answer.unit, hint: "Each part of the spin goes with its own moment of inertia. Find the two parts of L first." },
          solution: ["The two parts of the spin lie along principal axes, and along each of those L is just I times ω.", `The parts of L are ${parts} kg·m²/s.`, answer.last],
          sense: answer.sense,
          // The same body made of six single weights, and r × p or ½ m v² added up over them.
          proof: () => { const s: V = [w[0], w[1], 0], M = bits(body, s); return [len(M), Math.acos(dot(M, s) / len(M) / len(s)) / RAD, body.reduce((e, q) => e + (q.m * len(cross(s, q.r)) ** 2) / 2, 0)][kind]; },
        };
      }
      if (r.chance(0.6)) {
        const m = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5]), a = r.pick([0.15, 0.2, 0.25, 0.3, 0.4]), slant = r.pick([20, 25, 30, 40, 50, 60, 65, 70]), w = r.pick([10, 12, 15, 20, 25, 30]), D = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), bearing = r.chance(0.5), L = 2 * m * a * a * w * sin(slant), t = L * cos(slant) * w, F = t / D, k = bearing ? 1 / D : 1, unit = bearing ? "N" : "N·m";
        if (t < 0.5 || t > 150 || D < 2 * a * cos(slant) + 0.05) return null;
        return {
          question: `The middle of a light stick is fixed to a shaft, at an angle of ${slant} degrees to it. At each end, ${num(a)} m from the middle, is a weight of ${num(m)} kg. The shaft turns at a steady ${w} rad/s. ${bearing ? `It's held by two bearings ${num(D)} m apart, one on each side of the stick. How hard does the crooked stick push sideways on each of them?` : "How large a torque do the bearings have to supply the whole time?"}`,
          right: { value: t * k, why: `L is at right angles to the stick and ${num(L)} kg·m²/s long. The part of it at right angles to the shaft, ${num(L * cos(slant))}, is carried around at ${w} rad/s, and that takes ${num(t)} N·m.${bearing ? ` Two opposite pushes ${num(D)} m apart make this torque with ${num(F)} N each.` : ""}` },
          wrong: [
            miss((t * k) / 2, "That covers only one of the weights. The one at the other end twists the shaft the same way.", "one-of-two", `${num(m)} × ${num(a)}² × ${w}² × sin ${slant}° × cos ${slant}° = ${n4(t / 2)} N·m`, ...(bearing ? [`${n4(t / 2)} / ${num(D)} = ${num(F / 2)} N`] : [])),
            miss(t * k / cos(slant), "You used the whole L. Its part along the shaft stays as it is, and only the part at right angles to the shaft is carried around.", "wrong-part", `${n4(L)} × ${w} = ${num(L * w)} N·m`, ...(bearing ? [`${n4(L * w)} / ${num(D)} = ${num((L * w) / D)} N`] : [])),
            miss(bearing ? t : L, bearing ? "That's the torque in newton-meters. The two bearings make it together, with the distance between them as the arm." : "That's L itself. The torque is how fast L changes as it's carried around at ω.", "other-question", bearing ? `${n4(L * cos(slant))} × ${w} = ${num(t)} N·m` : `2 × ${num(m)} × ${num(a)}² × ${w} × sin ${slant}° = ${num(L)}`),
          ],
          typed: { unit, hint: "Find L = r × p of the two weights. Which part of it lies along the shaft and stays the same, and which part is carried around?" },
          solution: [`Each weight is ${num(a)} × sin ${slant}° = ${num(a * sin(slant), 4)} m from the shaft and moves at ${w} times that, ${num(w * a * sin(slant), 4)} m/s.`, `r and p are at right angles, so the two weights together have L = 2 × ${num(m)} × ${num(a)} × ${num(w * a * sin(slant), 4)} = ${num(L, 4)} kg·m²/s, at right angles to the stick.`, `The part of L at right angles to the shaft is ${num(L, 4)} × cos ${slant}° = ${num(L * cos(slant), 4)}. It's carried around at ${w} rad/s, so it changes at the rate ${num(L * cos(slant), 4)} × ${w} = ${num(t, 4)} N·m.`, ...(bearing ? [`Two equal and opposite pushes, ${num(D)} m apart, make a torque of F × ${num(D)}. So F = ${num(t, 4)} / ${num(D)} = ${num(F)} N.`] : [])],
          sense: "The torque goes as the square of the spin, so a shaft that only hums at low speed can tear itself out of its bearings at high speed.",
          // Without L: each weight pulls outward with m ω² times its distance from the shaft, and the two pulls act at different heights.
          proof: () => 2 * (m * w * w * a * sin(slant)) * (a * cos(slant)) * k,
        };
      }
      const [I1, I2, I3] = r.pick([[200, 400, 500], [100, 200, 250], [200, 500, 625], [400, 500, 800], [250, 400, 500], [100, 125, 200]] as const), axis = r.pick([1, 2, 3] as const), big = r.pick([400, 500, 800, 1000]), s1 = r.pick([10, 20, 25]) * r.sign(), s2 = r.pick([10, 20, 25]) * r.sign();
      // The slip whose rate is asked is the first of the two that are not the main spin.
      const L: V = axis === 1 ? [big, s1, s2] : axis === 2 ? [s1, big, s2] : [s1, s2, big], j = axis === 1 ? 1 : 0, inv = [1 / I1, 1 / I2, 1 / I3], pairs = [[1, 2, -1], [0, 2, 1], [0, 1, -1]] as const, [p, q, sign] = pairs[j], bracket = inv[p] - inv[q], rate = sign * bracket * L[p] * L[q], grows = Math.sign(rate) === Math.sign(L[j]), names = ["L₁", "L₂", "L₃"], Is = [I1, I2, I3];
      const text = (x: number) => `${x > 0 ? "+" : ""}${num(x)} N·m, so it moves ${Math.sign(x) === Math.sign(L[j]) ? "away from" : "back toward"} zero`, own = (x: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(x, why, mistake, ...work), text: text(x) });
      return {
        question: `A dead satellite tumbles with nothing twisting it. Its moments of inertia around its principal axes are ${I1}, ${I2} and ${I3} kg·m². As seen on board, the parts of its L are now ${num(L[0])}, ${num(L[1])} and ${num(L[2])} kg·m²/s. How fast is the small part ${names[j]} changing? (1 N·m is 1 kg·m²/s in each second.)`,
        right: { text: text(rate), value: rate, why: `The rate of ${names[j]} is ${sign < 0 ? "−" : ""}(1/${Is[p]} − 1/${Is[q]}) × ${br(L[p])} × ${br(L[q])} = ${num(rate)}. ${names[j]} itself is ${num(L[j])}, so it ${grows ? "grows" : "shrinks"}.` },
        wrong: [
          own(-rate, `The size is right, but for ${names[j]} there's ${sign < 0 ? "a minus" : "a plus"} in front of the parentheses. The signs of the three rates are minus, plus, minus.`, "wrong-side", `${sign < 0 ? "" : "−"}(1/${Is[p]} − 1/${Is[q]}) × ${br(L[p])} × ${br(L[q])} = ${num(-rate)}`),
          { ...pick("0, because nothing twists it", "Seen from the ground, L doesn't change. But the satellite turns under it, so on board the fixed arrow moves from one axis toward another.", "l-follows-spin"), value: 0 },
          own(sign * (inv[p] + inv[q]) * L[p] * L[q], "There should be a minus between the two fractions. If the two moments were equal, the rate would have to be zero.", "wrong-side", `1/${Is[p]} + 1/${Is[q]} = ${num(inv[p] + inv[q])}`, `${sign < 0 ? "−" : ""}${num(inv[p] + inv[q])} × ${br(L[p])} × ${br(L[q])} = ${num(sign * (inv[p] + inv[q]) * L[p] * L[q])}`),
        ],
        solution: [`As seen on board, the fixed arrow L changes at the rate L × ω, with ω₁ = L₁/I₁ and so on.`, `For ${names[j]} that gives ${sign < 0 ? "−" : ""}(1/I${"₁₂₃"[p]} − 1/I${"₁₂₃"[q]}) ${names[p]} ${names[q]}. What's in the parentheses is 1/${Is[p]} − 1/${Is[q]} = ${num(bracket)}.`, `So the rate is ${sign < 0 ? "−" : ""}${num(bracket)} × ${br(L[p])} × ${br(L[q])} = ${num(rate)} N·m.`, `${names[j]} is ${num(L[j])} now and is changing ${rate > 0 ? "upward" : "downward"}, so it moves ${grows ? "away from" : "back toward"} zero.`],
        sense: axis === 2 ? "It's spinning mostly around the middle axis, where each slip drives the other on. If both shrink at first, one of them soon passes through zero. Then both grow, and the satellite turns over." : `It's spinning mostly around the axis with the ${axis === 1 ? "smallest" : "largest"} moment. There the slips go around in a small loop, so this one swings back and forth around zero and never gets large.`,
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
    "1jcjd86": q("spin-arrow", 1, [by("arrow-in-the-rim"), null, by("wrong-side", "I used my left hand, or curled my fingers clockwise.")],
      ["The wheel lies flat, so its axle is vertical. The arrow lies along the axle, which leaves only up or down.", "Curl the fingers of your right hand counterclockwise, as you see it from above.", "Your thumb points up, toward you."],
      "If you turn a screw counterclockwise, it comes out toward you. The arrow points the same way."),
    // A wheel spins with its arrow pointing east. You add an equal spin about a vertical line.
    u4g91q: q("spin-arrow", 2, [null, by("arrows-as-numbers", "There are two spins, so there are two lines."), by("arrows-as-numbers", "One spin plus another makes more spin.")],
      ["Each of the two spins is an arrow. One points east and one points up, and they're equally long.", "Spins add as arrows. Tip to tail, these two make the equal sides of a right triangle.", "The sum slants halfway between east and up, at 45 degrees. That's the one line the wheel is turning around.", "It's √(1² + 1²) = 1.41 times as long as each of the two."],
      "Points on that line are at rest, because one spin carries them forward just as fast as the other carries them back."),
    // A lever ends 3 m east of its pivot. 2 N toward the east, 5 N toward the north.
    ra9zya: n("twist-arrow", 1, [
      miss(6, "You took the part toward the east. It runs along the lever, straight away from the pivot, so it doesn't turn anything.", "wrong-part", "3 × 2 = 6 N·m"),
      miss(21, "You added both parts of the push, but only the one at right angles to the lever can turn it.", "arrows-as-numbers", "2 + 5 = 7 N", "3 × 7 = 21 N·m"),
      miss(16.2, "That's the lever times the whole push. You have to leave out the part along the lever.", "wrong-part", "√(2² + 5²) = 5.39 N", "3 × 5.39 = 16.2 N·m"),
      miss(5, "That's the part of the push that counts. You still have to multiply it by the 3 m of the lever.", "wrong-part"),
    ], ["You push at x = 3 m, y = 0. The force has the parts 2 N along x and 5 N along y.", "Each part gets the arm at right angles to it. The northward part has the arm x, so it gives 3 × 5 = 15.", "The eastward part has the arm y, which is zero, so it gives 0 × 2 = 0.", "The torque is 15 − 0 = 15 N·m. From east to north is counterclockwise, so its arrow points up."],
    "The whole push of 5.39 N straight across would give 16.2 N·m. A small part of it is wasted here, so 15 fits."),
    // You press on the rim of a spinning wheel, exactly parallel to the axle.
    "15tw3cd": q("twist-arrow", 3, [by("wrong-part", "Power is torque times ω."), null, by("wrong-part", "If I push harder, there's more torque, and so more power.")],
      ["The place on the rim is out to the side, and your push runs along the axle. So r × F, which is at right angles to both, can't point along the axle.", "The spin arrow does lie along the axle. The power is τ · ω, and the dot product of two arrows at right angles is zero.", "You can also see it from the motion. The rim moves around, at right angles to your push, so F · v is zero as well.", "There is a torque, but it's trying to tilt the wheel, and the bearings hold against that."],
      "If you press on the side of a bicycle wheel without rubbing it, you neither speed it up nor slow it down."),
    // You stand on a turning carousel and watch a lamppost outside.
    lvv0nc: q("rider-forces", 3, [by("extra-forces-mixed", "On a carousel you feel the centrifugal force."), null, by("extra-forces-mixed", "There's no rope and no force, and it still goes in a circle.")],
      ["As you see it, the post goes around you at the speed ω r, against the turning of the floor. A circle at this speed takes m v²/r = m ω² r inward.", "The centrifugal force depends only on where the post is. It's m ω² r, outward.", "The Coriolis force depends on how it moves. It's 2 m v ω, and with v = ω r that's 2 m ω² r. For this motion it points inward.", "Together they make 2 m ω² r − m ω² r = m ω² r inward, which is just what the circle takes."],
      "It has to come out like this, because seen from the ground the post stands still and needs no force at all."),
    // A plane flies due north. Where does 2 m v × ω vanish?
    u5ifj: q("rider-forces", 2, [by("extra-forces-mixed", "At the pole the ground doesn't move, so there's nothing to feel."), by("wrong-part", "m, v and ω are the same everywhere."), null],
      ["The Earth's spin arrow points along its axis, from the South Pole to the North Pole.", "A cross product is zero when its two arrows lie along one line. So look for the place where north is parallel to the axis.", "That's at the equator, where the axis direction is level and points due north. So if you fly north there, you're moving parallel to it.", "The farther north you go, the larger the angle between your path and the axis. Near the pole they're at right angles, and you get the full force."],
      "At the latitude λ the force is 2 m v ω sin λ, and the sine of zero is zero."),
    // The wheel turns counterclockwise as seen from above. You flip it over. How do you turn?
    "147dc2g": q("arrow-is-kept", 2, [null, by("arrow-not-change", "The wheel turns clockwise now, and it takes me along."), by("who-twists-whom", "I turned the wheel, not myself.")],
      ["Before the flip, all of the vertical angular momentum is in the wheel. Counterclockwise from above means up, so it's +L.", "The chair turns freely, so nothing from outside can change this total.", "After the flip the wheel has −L. You and the chair must have the rest, +L − (−L) = +2L.", "Plus means up, and up means counterclockwise."],
      "If you flip the wheel back, you stop. And if you had turned clockwise, the total couldn't have come out right."),
    // What would happen to the leaning top if it were not spinning?
    "1x6vuo2": q("sideways", 1, [by("more-spin-more-circling", "A slow spin means slow circling."), null, by("spin-cancels-twist", "A top holds itself up, so gravity can't tip it.")],
      ["Gravity pulls at the center, and the floor holds the tip. When the top leans, this makes a torque.", "A torque adds small pieces to the spin arrow. If the arrow is long, the pieces only swing it around.", "Here there's no arrow. The small pieces are all there is, so the top begins to turn the way the torque says.", "Turning that way means tipping, so it falls straight over."],
      "The law is the same for both tops. The difference is the arrow they start with."),
    // L = 6 kg·m²/s, 30 N, 0.1 m.
    "1g8s693": n("circling-rate", 1, [
      miss(2, "The fraction is upside down. A longer spin arrow swings around more slowly, so L belongs on the bottom.", "more-spin-more-circling", "30 × 0.1 = 3 N·m", "6 / 3 = 2"),
      miss(3, "3 is gravity's torque, in newton-meters. You still have to divide it by the spin arrow.", "other-question", "30 × 0.1 = 3"),
      miss(12.6, "That's the time for a full circle, in seconds. The question asks how fast the axle swings.", "other-question", "3 / 6 = 0.5 rad/s", "6.28 / 0.5 = 12.6 s"),
      miss(5, "The lever arm is missing. The weight twists the wheel only because it pulls 0.1 m away from the point where the axle hangs.", "wrong-part", "30 / 6 = 5"),
    ], ["Gravity's torque is the weight times its distance from the support: 30 × 0.1 = 3 N·m.", "Every second this torque moves the tip of the spin arrow sideways by 3.", "The arrow is 6 long, so each second it swings through 3 / 6 = 0.5 radians."],
    "One full circle takes 6.28 / 0.5 = 12.6 seconds, slow enough to follow with your eyes."),
    // The same plane now steers to the right. What does the propeller do to the nose?
    "6e4b12": q("sideways", 3, [by("arrow-not-change", "The spin is the same, so the effect is the same."), null, by("goes-where-pushed", "It's turned to the right, so it goes to the right.")],
      ["Seen by the pilot, the propeller turns clockwise, so its spin arrow points forward.", "Steering to the right swings the tip of this arrow to the right. So the plane gives the propeller a torque that points to the right.", "Point your right thumb to the right, and your fingers go up in front and back over the top. So this torque lifts the nose of the propeller's axle.", "The propeller twists the plane back the opposite way, and that pushes the plane's nose down."],
      "In the left turn everything was reversed, and there the nose went up. So it fits."),
    // You spin the same wheel twice as fast. How deep is the deepest dip now?
    "8gfxzy": q("nods", 2, [by("same-rule-for-all", "Twice the spin gives half the circling, so half the dip."), by("goes-where-pushed", "It has the same weight, so it falls just as far."), null],
      ["The deepest dip is 2 δ₀, with δ₀ = τ J/L².", "Twice the spin makes L twice as large. Gravity's torque τ and the moment of inertia J stay the same.", "The rule has L² on the bottom. Twice the L makes L² four times as large, so the dip is a quarter of what it was."],
      "A longer arrow helps twice. It takes less circling to use up the torque, and less of a dip to get that circling going."),
    // The Earth's axis takes 26,000 years for 360 degrees. How many years for 1 degree?
    jshyow: n("circling-rate", 1, [
      miss(4138, "You divided by 6.28, which gives the years for one radian. A circle has 360 degrees.", "turns-not-radians", "26,000 / 6.28 = 4,140"),
      miss(0.01385, "That's how many degrees the axis swings in one year. The question asks how many years one degree takes.", "other-question", "360 / 26,000 = 0.0138"),
      miss(144.4, "You divided by 180, but that's only half a circle. All the way around is 360 degrees.", "turns-not-radians", "26,000 / 180 = 144"),
    ], ["The axis swings around at a steady rate, a full circle of 360 degrees in 26,000 years.", "Every degree takes the same time, 1/360 of the whole: 26,000 / 360 = 72.2 years."],
    "That's about one lifetime for a single degree. You'd never see it happen, but old star maps show it."),
    // A box has edges of 30, 20 and 5 cm. About which line does it tumble?
    "1pcufpt": q("special-axes", 1, [by("extreme-tumbles", "Long and thin looks shaky."), null, by("extreme-tumbles", "Wide and flat looks shaky.")],
      ["The principal axes of a box run parallel to its edges. The moment of inertia around one edge depends on how far the mass reaches out along the other two.", "Around the 30 cm edge it reaches out by 20 and 5, which is the least. Around the 5 cm edge it's 30 and 20, the most. Around the 20 cm edge it's 30 and 5, which is in between.", "Around the axis with the largest or the smallest moment, a slip just goes around in a small loop. Around the middle one it grows, and the box turns over."],
      "The middle edge always goes with the middle moment. You can try it with a book and a rubber band."),
    // A wheel sits crooked on its shaft, but its center of mass is exactly on the shaft.
    "1hpjjvw": q("special-axes", 2, [by("l-follows-spin", "The center is at rest, so the bearings have nothing to hold."), by("l-follows-spin", "The spin is steady, so L stays the same."), null],
      ["The wheel is crooked, so the shaft isn't one of its principal axes, and L doesn't lie along the spin.", "As the wheel turns, L is carried around with it in a cone. Its length stays the same, but its direction changes.", "Changing L takes a torque. Only the bearings can supply it, with two opposite pushes that go around with the wheel.", "So each bearing is shaken once in every turn, even though the two pushes add up to zero and the center stays at rest."],
      "Drivers know this as a wheel that shakes at high speed. The torque goes as the square of the spin."),
  },
};
