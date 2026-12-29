/** What the coach knows about the lesson on gravity. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "forward-push", habit: "everyday", name: "Something must push it along",
    thinking: "On the ground, everything comes to rest once nobody pushes it. So a planet that's been going around for billions of years seems to need something driving it forward, or a push that it still carries inside.",
    why: [
      "Think about what stops things on the ground. It's friction with the floor and the air, and there's neither between the planets. Even a hockey puck on good ice goes a long way after one short hit, with nothing pushing it while it glides.",
      "Now suppose something did push the planet along its path all the time. It would keep gaining energy and spiral outward, and every year would be longer than the last. We don't see that. The year stays the same length.",
    ],
    fix: "Don't ask what keeps it going. Ask what keeps it from going straight, because that's where the force points.",
    always: "Motion keeps going by itself. Look for what bends the path.",
  },
  {
    id: "outward-force", habit: "viewpoint", name: "A force that throws things outward",
    thinking: "When a car takes a turn, you feel pressed against the outside door. So it seems that going around in a circle creates a force away from the middle.",
    why: [
      "Look at the car from above. Your body is trying to go straight while the car turns, until the door meets your shoulder and pushes you inward. Nothing ever pushed you outward.",
      "Or whirl a stone on a string and let go. If something were throwing it outward, it would fly straight away from your hand. Instead it flies off in the direction it was already moving, at right angles to the string.",
    ],
    fix: "Imagine watching from outside, standing still. Which way does the path bend away from a straight line? That's where the force points.",
    always: "Watch it from outside: the path bends the way the force points.",
  },
  {
    id: "in-step", habit: "scaling", name: "Assumed it changes in step",
    thinking: "Twice as far, so half as strong. Twice as far, so twice as long. Prices and recipes work like that, and it's the first thing that comes to mind when one thing depends on another.",
    why: [
      "The Moon lets us test it. It's 60 times as far from the Earth's center as an apple in a tree. If the pull dropped in step with distance, the Moon would fall 60 times less than the apple in one second, which is 82 mm. It really falls 1.4 mm. So the pull is 3,600 times weaker, and that's 60 × 60.",
      "A lamp shows why. Let its light shine through a square frame onto a wall. Twice as far away, the same light covers a patch that's twice as wide and twice as high. That's four times the area, so each part of it gets a quarter of the light.",
    ],
    fix: "Before you change anything, ask which power the rule has. For gravity, find how many times as far away it is and multiply that number by itself.",
    always: "How many times as far? Square it, then divide.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Mixed up square, cube and root",
    thinking: "You knew that it doesn't change in step, and that there's a square, a cube or a root in there somewhere. It's hard to remember which one goes where, because they all look alike on paper.",
    why: [
      "Test your version on a planet you know. Jupiter is 5.2 times as far from the Sun as we are, and its year is 11.9 of ours. The square of 5.2 is 27, which is too much. The cube root of that is 3, which is too little. Only 5.2 times its square root, 5.2 × 2.28, gives 11.9.",
      "There's a reason it's this power. Jupiter's path is 5.2 times as long as ours, and Jupiter also moves more slowly, by the square root of 5.2. Put the longer path and the slower speed together and you get the distance times its root.",
    ],
    fix: "Don't trust how a formula looks. Try it on a case you know, like Jupiter with 5.2 and 11.9, or the Moon with 60 and 3,600.",
    always: "Test the power on a case you know before you use it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it along the way. After some work, a number in the middle can easily feel like the end.",
    why: [
      "Take the year of a planet 4 times as far out as we are. 4 × 4 × 4 = 64 is the square of the time. The year itself can't be 64 times as long as ours, because Jupiter is even farther out and needs only 12.",
      "The same goes for a pull. It may be true that it's 9 times weaker, but if the question asks how many newtons are left, 9 isn't the answer yet.",
    ],
    fix: "Say your number out loud, with its unit and what it stands for. Then read the last sentence of the question again.",
    always: "Before you answer: what is this number, and is it what they asked for?",
  },
  {
    id: "from-the-ground", habit: "part", name: "Counted from the ground, not the center",
    thinking: "We stand on the ground, and heights are measured from there. So 400 km up sounds like a distance of 400 km, and it's easy to forget the 6,370 km below our feet.",
    why: [
      "If the ground counted as zero, your distance would be zero right now. The pull on you would be infinite, and you couldn't lift a finger.",
      "The Earth pulls as if all of it were at its center, so you're already 6,370 km away. Climb 400 km and you're at 6,770 km. That's only 6% farther, so almost nine tenths of the pull is left.",
    ],
    fix: "Add the radius to the height before you put the distance into any rule. If the question asks for a height, subtract the radius again at the end.",
    always: "Distance goes from center to center. Add the radius to the height.",
  },
  {
    id: "gravity-ends", habit: "everyday", name: "Gravity ends where space begins",
    thinking: "Down here there's air, and things fall. Up there there's no air, and in every video from space things float. So it seems that gravity comes with the Earth and its air, and stops where they stop.",
    why: [
      "The Moon is 384,000 km away, far beyond the air, and the Earth still holds it. Without that pull it would have left long ago. And the Moon has no air of its own, yet astronauts stood on it, and a hammer dropped there fell to the ground.",
      "At the height of the Space Station, almost nine tenths of the pull is left. If someone built a tower that tall, you could stand on top and weigh nearly as much as you do here.",
    ],
    fix: "Gravity gets weaker with the square of the distance, but it never ends. When something floats, ask what it's falling around and what's falling along with it.",
    always: "Floating means falling freely. It doesn't mean gravity is gone.",
  },
  {
    id: "whole-pull", habit: "change", name: "Used the whole pull, not the difference",
    thinking: "A tide comes from a pull, and so does anything that gets stretched or torn apart in space. So you went by the pull itself, where it points or how strong it is. Nothing would happen without it, which makes it a natural place to start.",
    why: [
      "Suppose the Moon pulled equally hard on every bit of the Earth and its water. Then they would all fall toward the Moon together, and nothing would move compared with anything else. It's like a falling elevator, where everybody is pulled down but nobody is pressed against anything.",
      "The numbers say the same. The Sun pulls on us about 180 times as hard as the Moon does. If the whole pull counted, the tides would follow the Sun, but they mostly follow the Moon.",
    ],
    fix: "Take the pull at the place you're asking about and subtract the pull at the center of the Earth. What's left over is what moves the water.",
    always: "Tides are what's left after you subtract the pull at the center.",
  },
  {
    id: "push-or-block", habit: "picture", name: "Treated gravity like a magnet or light",
    thinking: "Magnets can push as well as pull, and a wall can stop light. Gravity reaches across empty space just like they do, so it seems that it could push or be blocked too.",
    why: [
      "Nobody has ever found two masses that push each other away. From dust to galaxies, gravity between them only pulls.",
      "And nothing gets in its way. At night the whole Earth is between you and the Sun, but the Sun's pull goes right through. If the Earth blocked it, your weight would change a little between day and night, and sensitive instruments would notice right away. They don't.",
    ],
    fix: "Gravity only pulls, and it goes through everything. If something seems to be pushed away by it, something else is being pulled harder.",
    always: "Gravity only pulls, and nothing blocks it.",
  },
  {
    id: "one-of-two", habit: "part", name: "Used one thing where two count",
    thinking: "Two things matter here, and one of them stands out. You worked with that one, and the other got left behind because nothing in the question calls attention to it.",
    why: [
      "Saturn has 95 times the mass of the Earth, so from the mass alone you'd weigh 95 times as much there. You'd really weigh hardly more than here. Saturn is also 9 times as wide, so you'd be 9 times as far from its center, and 95 / 81 is not much more than 1.",
      "Orbits are like that too. An orbit has a near end and a far end, and a velocity has a speed and a direction. You need both to get the whole story.",
    ],
    fix: "Write down everything you're given. Each thing should either have a place in your answer or a reason why it doesn't matter.",
    always: "Check off what you were given. What didn't you use, and why?",
  },
  {
    id: "smaller-weaker", habit: "scaling", name: "Smaller, so it must pull less",
    thinking: "Small worlds pull weakly and big ones pull hard, as everyone knows from the Moon. So you let a small radius make the pull weaker, or a large one make it stronger.",
    why: [
      "Being small does two things. A small world usually has little mass, and that does weaken its pull. But you count the mass separately. What the radius tells you is how close you're standing to the center, and closer is stronger.",
      "Imagine squeezing the whole Earth to half its width without taking anything away. You'd be standing on just as much rock, at half the distance from its center, so you'd weigh four times as much.",
    ],
    fix: "Count the mass first. Then ask how far you are from the center. A smaller radius brings you closer, and that makes the pull stronger.",
    always: "The same mass in a smaller ball pulls harder at its surface.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule around",
    thinking: "You had the right numbers and the right rule, but one number went in on the wrong side, so you multiplied where you should divide or the other way around. That happens easily when there are squares involved.",
    why: [
      "There's a quick test. Imagine the distance growing to a million times what it is. The pull should almost vanish, so if your version makes it huge, the rule is upside down.",
      "It works for orbits too. Farther out, a planet takes longer and moves more slowly: Mercury goes around in 88 days and Neptune in 165 years.",
    ],
    fix: "Before you calculate, say whether the answer should be more or less than before. Then see if your result agrees.",
    always: "First decide: more or less than before? Then calculate.",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten or a unit",
    thinking: "The digits came out right and only the size slipped. That's easy to do when meters, kilometers, millions and thousandths all go through the same calculation.",
    why: [
      "The digits alone don't tell you much. A factor of 1,000 is the difference between a mouse and a large dog.",
      "When you square 6.37 × 10⁶, you have to square the power too, so 10⁶ becomes 10¹². When you divide by 10⁻¹¹, the power goes up by 11. And a square kilometer is 1,000 × 1,000 square meters.",
    ],
    fix: "Turn everything into meters, kilograms and seconds. Then do two calculations, one for the digits and one for the powers of ten.",
    always: "Digits on one line, powers of ten on another.",
  },
  {
    id: "heavier-faster", habit: "part", name: "Heavier things fall faster",
    thinking: "A heavy object is pulled harder, and you can feel that in your arm. So it seems that it should also fall faster, or swing faster.",
    why: [
      "Hold a heavy stone in one hand and a light one in the other, and feel the difference. Now shake your hands from side to side. The heavy one is also harder to get moving. So when it falls, it's pulled harder but it also takes more to speed it up, and the two cancel.",
      "Try it with a cup on a long string, first nearly empty and then full of coins. Time ten swings each way, and they'll take the same time.",
    ],
    fix: "Divide: how much pull is there for each kilogram that has to be moved? That number is the same for a feather and a truck.",
    always: "Pulled harder, but also harder to move. Count for each kilogram.",
  },
  {
    id: "outside-its-rule", habit: "limits", name: "Used a rule where it doesn't hold",
    thinking: "You remembered a rule that's true and used it. But every rule comes with a condition, and here that condition isn't met, or the question has taken it away.",
    why: [
      "All pendulums of the same length keep the same time, whatever they're made of. That's because gravity pulls equally hard on every kilogram of every material. If a question takes that away with the word \"suppose\", the rule goes with it.",
      "T² = a³ is another one. It works around the Sun, when you count in years and Earth distances. Around Jupiter the time still grows with distance in the same way, but the plain numbers don't fit anymore.",
    ],
    fix: "Say the rule together with its reason or its units. Then check whether those still apply in this question.",
    always: "Ask why the rule is true, and whether that still holds here.",
  },
  {
    id: "judged-too-soon", habit: "cause", name: "Judged it before following it through",
    thinking: "The answer sounds likely, or the idea sounds strange, and you went by that. It's good to be careful, but how an idea sounds isn't a test of it.",
    why: [
      "Plenty of ideas sounded wrong and turned out right: light that takes time, continents that move, a planet nobody had seen. What settled it was a prediction. Rømer said how late a moon of Jupiter would be, and Le Verrier said where to point the telescope.",
      "Other ideas sounded fine and failed the same kind of test. They said what should happen, people looked, and it didn't.",
    ],
    fix: "Take the idea seriously for a moment. If it were true, what would have to happen? Follow it until you get to something you can see, and then look.",
    always: "If it were true, what would we see? Then look.",
  },
];

/** A number below a fraction bar or under a root: one with a power of ten needs brackets there. */
const under = (x: number, digits?: number): string => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
/** The number that a reader sees when it is written with `digits`. */
const seen = (x: number, digits: number): number => (Number.isInteger(x) && Math.abs(x) < 1e6 ? x : Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? round(x, 5) : round(x, digits));
/** Rounds the numbers in the middle of a sum, with just enough digits for the sum to come out right as it is written. */
function written(xs: number[], sum: (...xs: number[]) => number, digits = 3, from = 3): number[] {
  const right = sum(...xs), fits = (now: number) => round(now, digits) === seen(right, digits) || num(now, digits) === num(right, digits);
  // Below 1 a sixth digit would be one too many to read.
  for (let d = from; d < 7; d++) { const now = xs.map((x) => seen(x, x > 1 ? d : Math.min(d, 5))); if (fits(sum(...now))) return now; }
  return xs.map((x) => seen(x, 5));
}
/** Rounds x so that `step(x)` leads to a number that has already been shown. */
function leads(x: number, step: (x: number) => number, shown: number): number {
  return [4, 5, ...(x > 1 ? [6] : [])].map((d) => seen(x, d)).find((now) => [3, 4, 5].some((e) => seen(step(now), e) === shown)) ?? seen(x, 5);
}
/** "a lead", "an iron". */
const some = (word: string): string => `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}`;
/** Writes a number that has been rounded already. */
const say = (x: number): string => num(x, 7);
/** Kilometers for a sentence: 1.883 million, not 1.883 × 10⁶. */
const wide = (km: number): string => (km >= 1e6 ? `${num(km / 1e6, 4)} million` : num(km));
/** "half", "twice" or "0.3 times", for "... the mass of the Sun". */
const timesThe = (n: number): string => (n === 2 ? "twice" : n === 0.5 ? "half" : `${num(n)} times`);
/** The strength of the Sun's pull when distances are counted in Earth distances and times in years. */
const SUN = 4 * Math.PI ** 2;
/** The pull of something at the center, with G times its mass. */
const pull = (gm: number) => (b: { x: number; y: number }): [number, number] => { const r3 = Math.hypot(b.x, b.y) ** 3; return [(-gm * b.x) / r3, (-gm * b.y) / r3]; };
/** Goes once around on a circle in small steps, falling all the time, and reads the clock. */
function lap(r: number, gm: number): number {
  const v = Math.sqrt(gm / r);
  let below = false;
  const b = moving({ x: r, vy: v }, pull(gm), (q) => { if (q.y < 0) below = true; return below && q.y >= 0; }, r / v / 40);
  // The last step goes a little too far.
  return b.t - b.y / b.vy;
}
/** Starts at the nearest point of an orbit and moves in small steps to the other end. */
function otherEnd(near: number, far: number, v: number) {
  const gm = (v * v) / (2 / near - 2 / (near + far)), b = moving({ x: near, vy: v }, pull(gm), (q) => q.t > 0 && q.y <= 0 && q.x < 0, (0.01 * near) / v);
  return { r: Math.hypot(b.x, b.y), v: Math.hypot(b.vx, b.vy), pull: Math.hypot(...pull(gm)(b)) / Math.hypot(...pull(gm)({ x: near, y: 0 })) };
}

const bentByAPull: Idea = {
  id: "bent-by-a-pull", name: "What bends the path", concept: true,
  spot: "Something goes around something else, and the question is which way the force points, what keeps it moving, how fast it is at the near and far ends, or what equal areas tell us.",
  teach: [
    "Picture yourself gliding across a frozen lake in a straight line, with no friction. There's a post in the middle, and a rope runs from it to your belt. Once a second, somebody at the post gives the rope a short tug. You never steer and nobody pushes you from behind, but your path bends around the post a little with every tug. The gliding is yours, and the bending comes from the rope.",
    "So you can see a force in how the path differs from a straight line. Your path bends toward the post, so the force points at the post. And whenever you're gliding partly toward the post, the tug also points partly forward, so you speed up. That's how a comet gets faster on its way in, without any push of its own.",
    "Now think of the rope as a broom sweeping the ice. It only sweeps when you move across it, because moving along the rope sweeps nothing. A tug along the rope only changes how you move along it, so the sweeping goes on at the same rate. That's why equal areas tell us where the force points, but not how strong it is.",
    "At the nearest and farthest points, all of the motion is at right angles to the line. There the rule gets short: distance × speed is the same at both.",
  ],
  see: {
    demo: { module: "orbit", params: { speed: 36, distance: 1 }, sliders: ["speed", "distance"] },
    guess: "This planet starts at its nearest point, 1 AU from the star, at 36 km/s. That's too fast for a circle, so it climbs until it's 2.71 AU away. How fast will it be moving out there? Use distance × speed to work it out before you run it.",
    saw: "It slows down to 13.3 km/s, and 2.71 × 13.3 is 36 again. The only thing holding it back was the star's pull, which points partly backward on the way out. On the way in the same pull points partly forward, and the planet gets its 36 km/s back.",
  },
  plan: [
    "Name the object that's moving and what it goes around.",
    "Ask what it would do with no force at all: go straight, at the same speed.",
    "Compare that with the real path. The force points to the side the path bends toward.",
    "For areas, ask only one thing: does the force point exactly at the center? If so, equal times give equal areas.",
    "At the nearest and farthest points, use distance × speed. It's the same at both.",
  ],
  say: {
    ask: "What pushes the Earth along its path around the Sun?",
    points: ["Nothing pushes it along, and nothing has to", "With no force it would fly in a straight line", "The Sun's pull points sideways and bends the path", "Equal areas in equal times show that the force points at the Sun"],
    model: "Nothing does. A moving object keeps moving by itself, and in space there's no friction. What takes a force is that the Earth doesn't fly in a straight line. The Sun keeps pulling it sideways, toward itself, and that bends its path. Kepler's pattern tells us the direction: the line from the Sun sweeps out equal areas in equal times, and that only happens when the force points straight at the Sun.",
  },
  step: "What pushes a planet along?",
  before: { lesson: "conservation-of-energy", what: "energy of motion, and the other quantities that never change, including the one for turning" },
  make: (r, level): Made | null => {
    // At level 2 and 3 some of the problems are worked out with numbers.
    if (level === 2 && r.chance(0.5)) {
      const [thing, center, near, far, fast, unit] = ((): [string, string, number, number, number, string] => {
        const kind = r.int(0, 2);
        if (kind === 0) return r.pick([["Mercury", "the Sun", 46, 69.8, 59, "million km"], ["Mars", "the Sun", 207, 249, 26.5, "million km"], ["Pluto", "the Sun", 4440, 7380, 6.1, "million km"], ["Halley's comet", "the Sun", 0.59, 35, 54.4, "Earth distances"], ["Encke's comet", "the Sun", 0.34, 4.1, 69.3, "Earth distances"]] as [string, string, number, number, number, string][]);
        if (kind === 1) { const a = r.pick([6700, 7000, 7500, 8000]), b = r.pick([12000, 15000, 20000, 25000, 30000, 40000]); return ["A satellite", "the Earth", a, b, round(Math.sqrt(398600 * (2 / a - 2 / (a + b)))), "km"]; }
        const a = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), b = r.pick([3, 4, 5, 6, 8, 10, 12]); return ["A comet", "the Sun", a, b, round(29.8 * Math.sqrt(2 / a - 2 / (a + b))), "Earth distances"];
      })();
      const slow = (near * fast) / far, out = r.chance(0.6), v = out ? fast : round(slow), answer = out ? slow : (far * v) / near, [here, there] = out ? [near, far] : [far, near], times = far / near, [square] = written([times ** 2], (q) => (out ? v / q : v * q));
      const earth = center === "the Earth" ? " Both distances are measured from the center of the Earth." : "";
      return {
        question: `${thing} gets as close to ${center} as ${num(near)} ${unit} and as far away as ${num(far)} ${unit}.${earth} At the ${out ? "nearest" : "farthest"} point it moves at ${num(v)} km/s. How fast is it at the ${out ? "farthest" : "nearest"} point?`,
        right: { value: answer, why: `Distance times speed is the same at both ends. ${num(here)} × ${num(v)} = ${num(here * v, 5)}, and dividing by ${num(there)} gives ${num(answer)} km/s.` },
        wrong: [
          { value: out ? v * times : v / times, why: `You had it change the other way. Far out, the line to ${center} is long, so a slow motion is enough to sweep out the same area.`, mistake: "upside-down", work: [out ? `${num(v)} × ${num(far)} / ${num(near)} = ${num(v * times)} km/s` : `${num(v)} × ${num(near)} / ${num(far)} = ${num(v / times)} km/s`] },
          { value: out ? v / times ** 2 : v * times ** 2, why: "You used the square of the distance. That's how the strength of the pull changes, but the speed at the two ends only changes in step with the distance.", mistake: "wrong-power", work: [`${num(far)} / ${num(near)} = ${num(times, 4)}, which squared is ${say(square)}`, `${num(v)} ${out ? "/" : "×"} ${say(square)} = ${num(out ? v / times ** 2 : v * times ** 2)} km/s`] },
          { value: v, why: "The speed only stays the same on a circle. Here the distance changes, so the speed has to change too to keep the areas equal.", mistake: "one-of-two", work: [`Still ${num(v)} km/s`] },
        ],
        typed: { unit: "km/s", hint: `At both ends the motion is at right angles to the line to ${center}. So what has to be the same at both?` },
        solution: [`${capital(center)} pulls straight toward itself, so the line from it sweeps out equal areas in equal times.`, "At the nearest and farthest points the motion is at right angles to that line, so the area swept out each second is half the distance times the speed.", `That makes distance × speed the same at both: ${num(here)} × ${num(v)} = ${num(there)} × the speed we want.`, `${num(here)} × ${num(v)} / ${num(there)} = ${num(answer)} km/s.`],
        sense: `It's ${num(times)} times as far away at one end as at the other, and it moves ${num(times)} times as fast at the near end.`,
        proof: () => { const e = otherEnd(near, far, 1); return out ? v * e.v : v / e.v; },
      };
    }
    if (level === 3 && r.chance(0.4)) {
      const k = r.int(2, 12), thing = r.pick(["A comet", "An asteroid", "A planet of another star", "A space probe with its engine off", "A small icy world"]);
      const say = (v: number, p: number) => `${v === 1 ? "The same speed" : `${v} times the speed`}, and ${p} times the pull`, right = say(k, k * k);
      return {
        question: `${thing} is ${k} times as far from its star at the far end of its orbit as at the near end. How do its speed and the star's pull at the near end compare with those at the far end?`,
        right: { text: right, value: right, why: `Distance × speed is the same at both ends, so ${k} times as close means ${k} times as fast. The pull goes with the square, ${k} × ${k} = ${k * k}.` },
        wrong: [
          { text: say(k, k), value: say(k, k), why: "The speed is right. But the pull goes with the square of the distance, not in step with it.", mistake: "in-step", work: [`${k} times as close, so ${k} times as strong`] },
          { text: say(k * k, k), value: say(k * k, k), why: "The square belongs to the pull, not to the speed.", mistake: "wrong-power" },
          { text: say(1, k * k), value: say(1, k * k), why: "The pull is right. But on the way in it also points partly forward, so the speed grows.", mistake: "one-of-two" },
        ],
        solution: ["At both ends the motion is at right angles to the line to the star.", `So equal areas mean that distance × speed is the same, and ${k} times as close is ${k} times as fast.`, `The strength of the pull is a separate question. It goes as 1 / r², so ${k} times as close is ${k} × ${k} = ${k * k} times as strong.`],
        sense: `The two fit together. Near the star the path has to bend just as sharply as at the far end, but at ${k} times the speed, and that takes ${k * k} times the pull.`,
        proof: () => { const e = otherEnd(1, k, 1); return say(Math.round(1 / e.v), Math.round(1 / e.pull)); },
      };
    }
    return bendingCases(r, level);
  },
};

const bendingCases = fromCases({
  1: [
    (r) => {
      const [story, center] = r.pick([["Titan circles Saturn", "Saturn"], ["A weather satellite circles the Earth", "the Earth"], ["Phobos, a small moon, circles Mars", "Mars"], ["Venus circles the Sun", "the Sun"], ["Io circles Jupiter", "Jupiter"], ["A probe circles the Moon with its engine off", "the Moon"]] as const);
      return {
        question: `${story} at a steady speed. Which way does the force on it point?`,
        right: [`Toward ${center}`, `The path keeps bending toward ${center}, and the force points the way the path bends.`],
        wrong: [["Forward, along its path", "A forward force would make it speed up. Here the speed is steady, so there isn't one.", "forward-push"], [`Away from ${center}`, "Then the path would bend outward. What you feel in a turning car is your own body trying to go straight.", "outward-force"], ["Nowhere: there's no force, because the speed is steady", "The speed is steady, but the direction keeps changing. Without a force the path would be straight.", "one-of-two"]],
        solution: ["With no force it would fly in a straight line.", `Its real path bends away from that line, always toward ${center}.`, `So the force points toward ${center}. It's gravity, and it's the only force there is.`],
        sense: "The speed stays the same because this pull points neither forward nor backward.",
        because: `Compare the direction of motion now with the direction a moment later. The change from one arrow to the other points toward ${center}.`,
      };
    },
    (r) => {
      const [body, thing] = r.pick([["the Sun", "the Earth"], ["Jupiter", "its moon Europa"], ["the Earth", "a satellite"], ["Mars", "its moon Deimos"], ["the Sun", "a comet"], ["the Earth", "the Moon"]] as const);
      return {
        question: `Suppose the pull of ${body} were switched off right now. What would ${thing} do from then on?`,
        right: ["Fly straight on in the direction it's moving now", "Nothing bends its path anymore, and nothing slows it down."],
        wrong: [[`Fly straight away from ${body}`, `It was moving around ${body}, not away from it, and nothing pushes it outward.`, "outward-force"], ["Slow down and come to rest", "There's no friction in space. With no force on it, it keeps the speed it has.", "forward-push"], ["Keep circling the empty spot on the same path", "Going around takes a pull the whole time. An orbit isn't a rail.", "forward-push"]],
        solution: [`Until now there was one force, the pull of ${body}, and it kept bending the path.`, "Now there's no force at all.", "With no force, neither the speed nor the direction changes, so it keeps going straight in the direction it was moving at that moment."],
        sense: "An orbit is straight flight that gets bent a little at every moment. Take away the bending, and only the straight flight is left.",
        because: "Think of the motion in short steps. In each step the object moves in a straight line, and only the pull turns the next step a little. Without the pull, all the steps lie on one line.",
      };
    },
    (r) => {
      const [thing, near, far] = r.pick([["Mercury", 46, 70], ["Mars", 207, 249], ["Pluto", 4440, 7380], ["The asteroid Vesta", 322, 385], ["Halley's comet", 88, 5250]] as const);
      return {
        question: `The distance of ${thing.replace("The ", "the ")} from the Sun varies between ${num(near)} and ${num(far)} million km. Where does it move fastest?`,
        right: [`Where it is ${num(near)} million km away`, "There its line to the Sun is shortest, so it has to move fast to sweep out the same area."],
        wrong: [[`Where it is ${num(far)} million km away`, "Out there the line to the Sun is long and sweeps out a lot of area even in slow motion. So that's where it's slowest.", "upside-down"], ["It's equally fast everywhere", "It would be on a circle. Here the distance changes, so the speed has to change too to keep the areas equal.", "one-of-two"]],
        solution: ["The line from the Sun sweeps out equal areas in equal times.", "Near the Sun that line is short, and a short line has to turn faster to sweep out as much as a long one.", `So it's fastest at its nearest point, ${num(near)} million km away.`],
        sense: "The Earth does this too. It's nearest to the Sun in early January, and that's when it moves a little faster.",
        because: "On the way in the Sun's pull points partly forward, so the speed grows until the nearest point. On the way out the pull points partly backward.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["planet", "comet", "space probe", "asteroid"]), [way, change] = r.pick([["straight toward the Sun", 0], ["straight away from the Sun", 0], ["forward, at right angles to its line to the Sun", 1], ["backward, at right angles to its line to the Sun", -1]] as const);
      const same = "It stays the same", more = "It gets larger", less = "It gets smaller";
      return {
        question: `${capital(some(thing))} is going around the Sun. Something gives it one short extra push, ${way}. What happens to the area its line to the Sun sweeps out each day?`,
        right: change === 0 ? [same, "The push points along the line to the Sun, so it doesn't change the motion across that line, and only that motion sweeps out area."] : change > 0 ? [more, "The push speeds up the motion across the line, and that's the motion that sweeps out area."] : [less, "The push slows down the motion across the line, and that's the motion that sweeps out area."],
        wrong: change === 0 ? [[more, "It may well be faster now, but the added motion points along the line, and that part sweeps out nothing.", "one-of-two"], [less, "The push changed how it moves along the line, in or out. The motion across the line is the same as before.", "one-of-two"]] : [[same, "The areas stay equal as long as every force points straight at the Sun or straight away from it. This push points sideways.", "outside-its-rule"], [change > 0 ? less : more, "The push only adds to the motion across the line if it points forward. So forward sweeps out more, and backward less.", "upside-down"]],
        solution: ["Split the motion into two parts, one along the line to the Sun and one at right angles to it.", "Only the part across the line sweeps out area. Moving along the line sweeps out nothing.", change === 0 ? "This push points along the line. The part across it stays the same, and so does the area swept out each day." : `This push points across the line, and ${change > 0 ? "forward, so it adds to" : "backward, so it takes away from"} that part. The area swept out each day gets ${change > 0 ? "larger" : "smaller"}.`],
        sense: "The Sun's own pull always points along the line. That's why it never changes the area, no matter how strong it is.",
        because: change === 0 ? "Draw the triangle for the next day with and without the push. Its far corner slides parallel to the base, so the height and the area stay the same." : "Draw the triangle for the next day with and without the push. Its far corner moves " + (change > 0 ? "farther away from" : "closer to") + " the base, so the area changes.",
      };
    },
    (r) => {
      const [mark, craft] = r.pick([["a buoy floating in space", "A spacecraft"], ["a lamp on a frozen lake", "A puck with no friction"], ["a lone rock", "A probe"], ["a flag on a wide sheet of ice", "A curling stone with no friction"]] as const);
      return {
        question: `${craft} glides past ${mark} in a straight line at a steady speed, with no overall force on it. Every second you draw the line between the two. How do the areas between one line and the next compare?`,
        right: ["They're all equal, because each has the same base and height", "The triangles have equal bases along the path, and they all have the same height above it."],
        wrong: [["They grow as it moves away, because the lines get longer", "The lines do get longer, but the triangles get thinner by just as much.", "one-of-two"], ["They can't be equal, because no force holds it there", "Equal areas don't need a pull. They only need that no force points sideways, and here there's no force at all.", "judged-too-soon"]],
        solution: ["It covers the same distance every second. Those distances are the bases of the triangles, and they lie on one straight line.", "The third corner of every triangle is at the same place, so they all have the same height above that line.", "The same base and the same height give the same area."],
        sense: "This is where Kepler's equal areas come from. A pull straight toward the center doesn't change them.",
        because: "Only the motion across the line sweeps out area. Farther out that part of the motion gets smaller while the line gets longer, and the two make up for each other.",
      };
    },
  ],
  3: [
    (r) => {
      const [story, why] = r.pick([["A block slides on smooth ice, attached to a peg by a spring. It swings around the peg on an oval path, and the spring pulls harder the farther out it is", "the spring always pulls straight toward the peg"], ["A small piece of ice slides around on an oval path in a smooth round bowl. The bowl pushes it back toward the middle, harder the farther out it is", "the bowl always pushes it straight toward the middle"], ["A puck on smooth ice is tied to a post with a rubber band and swings around it on an oval path. The band pulls harder the longer it gets", "the band always pulls straight toward the post"]] as const);
      return {
        question: `${story}. Seen from above, does the line from the middle sweep out equal areas in equal times?`,
        right: [`Yes, because ${why}`, "Equal areas need only one thing, that the force points at the center. It doesn't matter how strong it is."],
        wrong: [["No, because this force gets stronger with distance, and gravity gets weaker", "That's a real difference, but it doesn't affect the areas. They only tell us where a force points.", "judged-too-soon"], ["No, because equal areas are a law about planets and the Sun", "Planets are where Kepler found it. But the reason is the direction of the force, and that's the same here.", "judged-too-soon"]],
        solution: ["Only the motion across the line to the middle sweeps out area.", "A force along that line can't change the motion across it.", `Here ${why}. So the areas stay equal, even though the force grows with distance.`],
        sense: "The strength shows up somewhere else. On this oval the middle is at the center of the path, but the Sun is off to one side of a planet's orbit.",
        because: "Give it one short tug toward the middle, gentle or hard. The next triangle has the same base, and its corner slides parallel to that base, so the area can't change.",
      };
    },
    (r) => {
      const thing = r.pick(["A dead satellite", "An empty rocket stage", "An old space station", "A lost tool bag"]);
      return {
        question: `${thing} circles the Earth so low that it rubs against a trace of air. What happens to the area that the line from the Earth's center sweeps out each minute?`,
        right: ["It gets smaller, little by little", "The air pushes backward, across the line to the center instead of along it."],
        wrong: [["It stays the same, by Kepler's second pattern", "That pattern holds when the force points at the center. Friction with the air doesn't.", "outside-its-rule"], ["It gets larger, because it sinks and gets faster", "It does get faster as it sinks. But the shorter line matters more than the extra speed, so the area shrinks.", "one-of-two"]],
        solution: ["There are two forces on it. The Earth's pull points at the center and leaves the area alone.", "The air rubs against the motion, so it pushes backward along the path, and that's across the line to the center.", "A backward push across the line makes the area swept out each minute smaller. It keeps shrinking until the object comes down."],
        sense: "On a lower circle the speed is higher, but only by the square root, while the distance shrinks in full. So distance times speed gets smaller as it sinks.",
        because: "Think of the end. Once it's lying on the ground, turning with the Earth, its line sweeps out less than a tenth of what it did in orbit.",
      };
    },
  ],
});

/** Average distance from the Sun, in Earth distances. */
const AROUND_THE_SUN = [["Mercury", 0.387], ["Venus", 0.723], ["Jupiter", 5.2], ["Saturn", 9.54], ["Uranus", 19.2], ["Neptune", 30.1], ["Pluto", 39.5], ["The dwarf planet Ceres", 2.77], ["The dwarf planet Eris", 67.9], ["The dwarf planet Haumea", 43.2], ["The dwarf planet Makemake", 45.6], ["The asteroid Vesta", 2.36], ["The asteroid Hygiea", 3.14], ["The asteroid Eros", 1.46], ["The icy body Chiron", 13.7]] as const;
/** Moons, with distance in thousands of kilometers and time in days. */
const MOONS = [
  ["Jupiter", [["Io", 422, 1.77], ["Europa", 671, 3.55], ["Ganymede", 1070, 7.15], ["Callisto", 1883, 16.7]]],
  ["Saturn", [["Mimas", 186, 0.942], ["Enceladus", 238, 1.37], ["Tethys", 295, 1.89], ["Dione", 377, 2.74], ["Rhea", 527, 4.52], ["Titan", 1222, 15.9], ["Iapetus", 3561, 79.3]]],
  ["Uranus", [["Miranda", 130, 1.41], ["Ariel", 191, 2.52], ["Umbriel", 266, 4.14], ["Titania", 436, 8.71], ["Oberon", 584, 13.5]]],
] as const;

const keplerThird: Idea = {
  id: "kepler-third", name: "Kepler's rule for the time of an orbit",
  spot: "A question connects the time of an orbit with its size and asks for one of them, or it compares two objects going around the same center.",
  teach: [
    "Two runners go around a pond, one on an inner path and one on a path 4 times as wide. The outer path is also 4 times as long, so at the same speed the outer runner would need 4 times as long. In the sky, though, the outer one is also slower, and that's the whole secret.",
    "How much slower? At 4 times the distance the Sun pulls 16 times more weakly. Staying on a circle takes a pull of v² / r on each kilogram. Here r is 4 times as large and the pull is 16 times smaller, so v² has to be 4 times smaller, and v is half. Four times the path at half the speed takes 8 times as long.",
    "So the time grows as the distance times its own square root: 4 × √4 = 8, and 9 × √9 = 27. Square the 8 and you have Kepler's form, T² = a³, with 64 on both sides. On an ellipse, a is the average of the nearest and farthest distances.",
    "The pattern is the same around any other center. If one moon of Jupiter is 4 times as far out as another, it takes 8 times as long. But the plain numbers in T² = a³ only fit around the Sun, in years and Earth distances. Around a heavier star everything goes faster.",
  ],
  see: {
    demo: { plot: "keplerthird" },
    guess: "Read off the time at 4 Earth distances. If you double the distance to 8, will the time double too? Pick a number before you move the slider.",
    saw: "It goes from 8 years to 22.63, which is 2.83 times as long. The path is twice as long, and the speed also drops from 14.9 to 10.5 km/s. You get 2.83 wherever you start. Try going from 2 to 4.",
  },
  plan: [
    "What's at the center? Only compare objects that go around the same one. For planets of the Sun, compare with the Earth: 1 distance, 1 year.",
    "Find the size a. On a circle it's the distance, and on an ellipse it's the average of the nearest and farthest distances.",
    "How many times as large is this orbit? The time is longer by that number times its square root.",
    "To go from the time back to the distance, square the time and then take the cube root.",
    "Check: farther out has to take longer, and by more than in step.",
  ],
  say: {
    ask: "Why does a planet 4 times as far from the Sun take 8 years to go around, and not 4?",
    points: ["Its path is 4 times as long", "The Sun's pull is 16 times weaker there", "So it can only move half as fast and still be held on its circle", "4 times the path at half the speed takes 8 times as long"],
    model: "Its path is 4 times as long, so at our speed it would take 4 years. But it can't move at our speed. The Sun's pull out there is 16 times weaker, and a pull that weak can only hold a slow planet on its circle, one that moves half as fast as we do. Four times the path at half the speed takes 8 times as long.",
  },
  step: "Three patterns in the numbers",
  before: { lesson: "time-and-distance", what: "how times and distances in the sky are measured in the first place" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [thing, a] = r.chance(0.55) ? r.pick(AROUND_THE_SUN) : r.pick([["A rock between Mars and Jupiter", r.int(20, 34) / 10], ["A newly found asteroid", r.int(13, 38) / 10], ["A small dark asteroid", r.int(13, 38) / 10], ["A space probe with its engine off", r.int(13, 38) / 10], ["An icy body beyond Jupiter", r.int(12, 90) / 2]] as [string, number][]);
      const T = a * Math.sqrt(a), given = round(T), far = a > 1, [root] = written([Math.sqrt(a)], (q) => a * q, 3, 4);
      if (r.chance(0.6)) return {
        question: `${thing} goes around the Sun at an average of ${num(a)} times the Earth's distance. How many years does one orbit take?`,
        right: { value: T, why: `The time is the distance times its square root: ${num(a)} × ${say(root)} = ${num(T)} years.` },
        wrong: [
          { value: a, why: "You let the time change in step with the distance. The length of the path does that, but the speed is different out there as well.", mistake: "in-step", work: [`${num(a)} times the distance, so ${num(a)} years`] },
          { value: a ** 3, why: `${num(a ** 3)} is a³, which is the square of the time. You still have to take the square root.`, mistake: "stopped-early", work: [`${num(a)} × ${num(a)} × ${num(a)} = ${num(a ** 3)}`] },
          { value: Math.cbrt(a * a), why: "The powers traded places. The time is squared, and the distance is cubed.", mistake: "wrong-power", work: [`T³ = ${num(a)}² = ${num(a * a)}`, `T = ${num(Math.cbrt(a * a))}`] },
          { value: a * a, why: "The time doesn't go with the square of the distance. It's the distance times its square root.", mistake: "wrong-power", work: [`${num(a)}² = ${num(a * a)}`] },
        ],
        typed: { unit: "years", hint: "T² = a³, in years and Earth distances. That's the same as T = a × √a." },
        solution: ["The Earth is at distance 1 and takes 1 year, so if we count in years and Earth distances, T² = a³.", `a³ = ${num(a)} × ${num(a)} × ${num(a)} = ${num(a ** 3, 5)}, and T is the square root of that: ${num(T)} years.`, `Or in one step: ${num(a)} × √${num(a)} = ${num(a)} × ${say(root)} = ${num(T)}.`],
        sense: far ? `It's farther out than we are, so it takes more than a year. It even takes more than ${num(a)} years, because it's also slower than the Earth.` : "It's closer in than we are, so it takes less than a year. Its path is shorter, and it also moves faster than the Earth.",
        proof: () => lap(a, SUN),
      };
      const size = Math.cbrt(given * given);
      return {
        question: `${thing} goes around the Sun once in ${num(given, 4)} years. What is its average distance from the Sun, in Earth distances?`,
        right: { value: size, why: `a³ = T² = ${num(given * given, 4)}, and the cube root of that is ${num(size, 4)}.` },
        wrong: [
          { value: given, why: "You let the distance change in step with the time. But a wider orbit is also a slower one, so the distance changes less than the time does.", mistake: "in-step", work: [`${num(given, 4)} years, so ${num(given, 4)} Earth distances`] },
          { value: given ** 1.5, why: "You used the rule the wrong way around. It's the distance that gets cubed, not the time.", mistake: "wrong-power", work: [`${num(given, 4)} × √${num(given, 4)} = ${num(given ** 1.5)}`] },
          { value: given * given, why: `${num(given * given)} is T², which is the cube of the distance. You still have to take the cube root.`, mistake: "stopped-early", work: [`${num(given, 4)}² = ${num(given * given)}`] },
          { value: Math.sqrt(given), why: "You took a square root. But the square of the time equals the cube of the distance, so what you need is the cube root of T².", mistake: "wrong-power", work: [`√${num(given, 4)} = ${num(Math.sqrt(given))}`] },
        ],
        typed: { unit: "× the Earth's distance", hint: "a³ = T². Work out T² first. Which number gives that when you cube it?" },
        solution: ["In years and Earth distances, a³ = T².", `T² = ${num(given, 4)} × ${num(given, 4)} = ${num(given * given, 4)}.`, `The cube root of that is ${num(size, 4)}, because ${num(size, 4)} × ${num(size, 4)} × ${num(size, 4)} is about ${num(round(size ** 3))}.`],
        sense: far ? `It takes longer than a year, so it has to be farther out than we are. But it's less than ${num(given, 4)} times as far, because things also move more slowly out there.` : "It takes less than a year, so it has to be closer in than we are.",
        proof: () => solve((q) => lap(q, SUN) - given, 0.2, 100),
      };
    }
    if (level === 2) {
      const satellite = r.chance(0.35), [planet, moons] = r.pick(MOONS), [one, two] = r.some<readonly [string, number, number]>(moons, 2);
      const r1 = satellite ? r.pick([6700, 6780, 7000, 7200]) : one[1], r2 = satellite ? r.pick([8000, 10000, 13400, 16000, 20000, 26600, 30000, 42200]) : two[1], T1 = satellite ? round(2 * Math.PI * Math.sqrt(r1 ** 3 / 398600) / 60) : one[2];
      const k = r2 / r1, T2 = T1 * k ** 1.5, [longer] = written([k ** 1.5], (q) => T1 * q, 3, 4), wider = leads(k, (q) => q ** 1.5, longer), [unit, far] = satellite ? ["minutes", "km"] : ["days", "thousand km"];
      const [A, B, center] = satellite ? ["One satellite", "Another satellite", "the Earth"] : [one[0], two[0], planet];
      return {
        question: `${A} circles ${center} at ${num(r1)} ${far}${satellite ? " from its center" : ""} and takes ${num(T1)} ${unit} for one orbit. ${B}${satellite ? "" : `, another moon of ${planet},`} circles at ${num(r2)} ${far}. How many ${unit} does ${satellite ? "it" : B} take?`,
        right: { value: T2, why: `Its orbit is ${say(wider)} times as wide, so it takes ${say(wider)} × √${say(wider)} = ${say(longer)} times as long: ${num(T2)} ${unit}.` },
        wrong: [
          { value: T1 * k, why: `The path is ${num(k)} times as long. But the speed is different too, because the pull is.`, mistake: "in-step", work: [`${num(T1)} × ${say(written([k], (q) => T1 * q, 3, 4)[0])} = ${num(T1 * k)} ${unit}`] },
          { value: T1 * k * k, why: "The square of the distance goes with the strength of the pull. The time goes with the distance times its square root.", mistake: "wrong-power", work: [`${num(T1)} × ${say(written([k], (q) => T1 * q * q, 3, 4)[0])}² = ${num(T1 * k * k)} ${unit}`] },
          { value: T1 / k ** 1.5, why: `You divided where you should multiply. The ${k > 1 ? "wider orbit takes longer" : "narrower orbit takes less time"}.`, mistake: "upside-down", work: [`${num(T1)} / ${say(written([k ** 1.5], (q) => T1 / q, 3, 4)[0])} = ${num(T1 / k ** 1.5)} ${unit}`] },
          { value: r2 ** 1.5, why: `T = a × √a only gives years for Earth distances around the Sun. Around ${center} you have to compare two orbits with each other.`, mistake: "outside-its-rule", work: [`${num(r2)} × √${num(r2)} = ${num(r2 ** 1.5)}`] },
        ],
        typed: { unit, hint: `How many times as wide is the second orbit? Both go around ${center}, so the time grows by that number times its square root.` },
        solution: [`Both go around ${center}, so Kepler's third pattern connects them: T² grows as the cube of the distance.`, `The second orbit is ${num(r2)} / ${num(r1)} = ${say(wider)} times as wide.`, `So it takes ${say(wider)} × √${say(wider)} = ${say(longer)} times as long.`, `${num(T1)} × ${say(longer)} = ${num(T2)} ${unit}.`],
        sense: satellite ? `That's about ${num(T2 / 60, 2)} hours. ${r2 > 42000 ? "A satellite above the equator that takes exactly as long as the Earth takes to turn stays above one place." : "The farther out, the longer it takes."}` : `The path is ${num(k)} times as long, and the speed is ${num(1 / Math.sqrt(k))} times as large. ${num(k)} / ${num(1 / Math.sqrt(k))} is about ${num(k ** 1.5, 2)}, the same as above.`,
        proof: () => lap(r2, (4 * Math.PI ** 2 * r1 ** 3) / T1 ** 2),
      };
    }
    const kind = r.int(1, 10);
    if (kind <= 4) {
      const [thing, T, near] = r.chance(0.5) ? r.pick([["Halley's comet", 76, 0.59], ["Encke's comet", 3.3, 0.34], ["The comet Swift-Tuttle", 133, 0.96], ["The comet Tempel-Tuttle", 33.2, 0.98], ["The Rosetta probe's comet", 6.45, 1.24], ["The comet Borrelly", 6.85, 1.35], ["The comet Crommelin", 27.9, 0.75]] as const) : [r.pick(["A newly found comet", "An asteroid on a long thin orbit", "A space probe with its engine off"]), r.int(3, 30), r.int(3, 9) / 10];
      const a = Math.cbrt(T * T), far = 2 * a - near, [size] = written([a], (q) => 2 * q - near, 3, 4), long = T ** 1.5, [wrongSize] = written([long], (q) => 2 * q - near), [half] = written([a], (q) => q - near);
      return {
        question: `${thing} comes back to the Sun every ${num(T)} years. At its nearest it's ${num(near)} Earth distances from the Sun. How far away does it get at the other end?`,
        right: { value: far, why: `The average distance is a = ${say(size)}, since a³ = ${num(T)}². The two ends add up to twice that, so the far one is ${say(2 * size)} − ${num(near)} = ${num(far)}.` },
        wrong: [
          { value: a, why: `${num(a)} is the average of the two ends. The far end is as much above it as the near end is below it.`, mistake: "stopped-early", work: [`a³ = ${num(T)}² = ${num(T * T, 4)}`, `a = ${num(a)}`] },
          { value: a - near, why: "The near end is measured from the Sun, not from the middle of the orbit. The full length is twice the average.", mistake: "one-of-two", work: [`${say(half)} − ${num(near)} = ${num(a - near)}`] },
          { value: 2 * T - near, why: "You let the size change in step with the time. But the time is squared and the distance is cubed.", mistake: "in-step", work: [`a = ${num(T)}`, `2 × ${num(T)} − ${num(near)} = ${num(2 * T - near)}`] },
          { value: 2 * T ** 1.5 - near, why: "You put the time where the distance belongs. It's the distance that gets cubed.", mistake: "wrong-power", work: [`a = ${num(T)} × √${num(T)} = ${say(wrongSize)}`, `2 × ${say(wrongSize)} − ${num(near)} = ${num(2 * long - near)}`] },
        ],
        typed: { unit: "Earth distances", hint: "First use the time to find the size a. That's the average of the nearest and farthest distances." },
        solution: ["The time alone tells us the size a of the orbit, no matter how long and thin it is.", `a³ = T² = ${num(T)}² = ${num(T * T, 5)}, so a = ${say(size)} Earth distances.`, `This a is the average of the two ends, so together they add up to 2 × ${say(size)} = ${say(2 * size)}.`, `The far end is at ${say(2 * size)} − ${num(near)} = ${num(far)} Earth distances.`],
        sense: far > 30 ? "Neptune is at 30 Earth distances, so this goes out beyond the last planet." : far > 9.5 ? "That's beyond Saturn." : far > 5.2 ? "That's beyond Jupiter." : "That's closer to the Sun than Jupiter is.",
        // Another way: the whole area of the oval, divided by the area that is swept in a year.
        proof: () => solve((q) => {
          const half = (near + q) / 2, wide = Math.sqrt(near * q), speed = Math.sqrt(SUN * (2 / near - 1 / half));
          return (2 * area((x) => 2 * wide * Math.sqrt(Math.max(0, 1 - (x / half) ** 2)), -half, half)) / (near * speed) - T;
        }, near, 200),
      };
    }
    if (kind <= 7) {
      const M = r.pick([0.1, 0.2, 0.25, 0.3, 0.5, 0.8, 1.5, 2, 2.5, 3, 4]), a = M < 0.4 ? r.pick([0.05, 0.1, 0.15, 0.2, 0.25]) : r.pick([0.4, 0.5, 0.8, 1, 1.5, 2, 3, 4, 5]), days = a < 0.3, unit = days ? "days" : "years", one = days ? 365 : 1, sun = a ** 1.5 * one, T = sun / Math.sqrt(M), [mine, root] = written([sun, Math.sqrt(M)], (s, q) => s / q);
      return {
        question: `A star has ${timesThe(M)} the mass of the Sun. A planet circles it at ${a === 1 ? "" : `${timesThe(a)} `}the distance between the Earth and the Sun. How many ${unit} does one orbit take?`,
        right: { value: T, why: `Around the Sun it would take ${say(mine)} ${a === 1 ? "year" : unit}. Here the pull is ${num(M)} times as strong, so the speed is √${num(M)} times as large, and the time is ${say(mine)} / ${say(root)} = ${num(T)} ${unit}.` },
        wrong: [
          { value: sun, why: "T² = a³ is for the Sun. This star has a different mass, so its pull is different at the same distance.", mistake: "outside-its-rule", work: [`${num(a)} × √${num(a)} = ${num(a ** 1.5)} ${a === 1 ? "year" : "years"}${days ? `, or ${num(sun)} days` : ""}`] },
          { value: sun / M, why: `The pull is ${num(M)} times as strong. But the pull has to be v² / r, so the speed on a circle only goes with the square root of the pull.`, mistake: "in-step", work: [`${say(written([sun], (s) => s / M)[0])} / ${num(M)} = ${num(sun / M)} ${unit}`] },
          { value: sun * Math.sqrt(M), why: `${M > 1 ? "A heavier star pulls harder, so its planets move faster and take less time." : "A lighter star pulls more weakly, so its planets move more slowly and take more time."} You had it the other way around.`, mistake: "upside-down", work: [`${say(written([sun], (s) => s * Math.sqrt(M))[0])} × √${num(M)} = ${num(sun * Math.sqrt(M))} ${unit}`] },
        ],
        typed: { unit, hint: "First find the time for this distance around the Sun. Then ask how the star's mass changes the pull, and how that changes the speed." },
        solution: [`Around the Sun a planet at this distance would take ${num(a)} × √${num(a)} = ${days ? num(a ** 1.5, 4) : say(mine)} ${a === 1 ? "year" : "years"}${days ? `, which is ${say(mine)} days` : ""}.`, `This star has ${timesThe(M)} the mass, so at the same distance it pulls ${num(M)} times as hard.`, `On a circle the pull on each kilogram is v² / r. Since r is the same, v² is ${num(M)} times as large, and v is √${num(M)} = ${say(root)} times as large.`, `The path is the same length, so the time is ${say(mine)} / ${say(root)} = ${num(T)} ${unit}.`],
        sense: M < 0.4 ? "Many planets have been found this close to small, dim stars. A year there is far shorter than ours." : `That's ${M > 1 ? "less" : "more"} than around the Sun, as it should be for a ${M > 1 ? "heavier" : "lighter"} star.`,
        proof: () => lap(a, SUN * M) * one,
      };
    }
    const [world, day, moon, dist, T] = r.pick([["The Earth", 23.9, "The Space Station", 6780, 1.54], ["The Earth", 23.9, "The Hubble telescope", 6910, 1.59], ["The Earth", 23.9, "A GPS satellite", 26600, 12], ["Mars", 24.6, "The moon Phobos", 9380, 7.65], ["Mars", 24.6, "The moon Deimos", 23500, 30.3], ["Jupiter", 9.93, "The moon Io", 422000, 42.5], ["Jupiter", 9.93, "The moon Europa", 671000, 85.2], ["Saturn", 10.6, "The moon Mimas", 186000, 22.6], ["Saturn", 10.6, "The moon Titan", 1222000, 383], ["Neptune", 16.1, "The moon Triton", 355000, 141], ["Uranus", 17.2, "The moon Miranda", 130000, 33.9], ["Uranus", 17.2, "The moon Ariel", 191000, 60.5]] as const);
    const k = day / T, third = Math.cbrt(k * k), size = dist * third, [step] = written([third], (q) => dist * q, 3, 4), [much] = written([k ** 1.5], (q) => dist * q, 3, 4), far = `${num(dist)} km`;
    return {
      question: `${world} turns once in ${num(day)} hours. ${moon} circles it at ${far} from its center in ${num(T)} hours. How far from the center does a satellite above the equator have to be to stay over the same place on ${world.replace("The ", "the ")} all the time?`,
      right: { value: size, why: `It has to go around once in ${num(day)} hours, ${num(k)} times the time of the other orbit. The cube root of ${num(k, 4)}² is ${say(step)}, and ${far} times that is ${num(size)} km.` },
      wrong: [
        { value: dist * k, why: "You let the distance change in step with the time. But the square of the time goes with the cube of the distance.", mistake: "in-step", work: [`${num(dist)} × ${say(written([k], (q) => dist * q, 3, 4)[0])} = ${num(dist * k)} km`] },
        { value: dist * k ** 1.5, why: "The powers traded places. That's how you get from the distance to the time, and here you're going the other way.", mistake: "wrong-power", work: [`${say(leads(k, (q) => q ** 1.5, much))} × √${say(leads(k, (q) => q ** 1.5, much))} = ${say(much)}`, `${num(dist)} × ${say(much)} = ${num(dist * k ** 1.5)} km`] },
        { value: dist / Math.cbrt(k * k), why: `You divided where you should multiply. ${k > 1 ? "It has to take longer, so it must be farther out" : "It has to be quicker, so it must be closer in"} than the other orbit.`, mistake: "upside-down", work: [`${num(dist)} / ${say(written([third], (q) => dist / q, 3, 4)[0])} = ${num(dist / third)} km`] },
        { value: dist, why: "At that distance it doesn't keep time with the ground below, so it drifts across the sky. The time decides the distance.", mistake: "one-of-two" },
      ],
      typed: { unit: "km", hint: "To stay above one place, it has to go around in the same time that the ground takes to turn. Compare that with the time of the other orbit." },
      solution: [`To stay above one place, the satellite has to go around once while ${world.replace("The ", "the ")} turns once, in ${num(day)} hours.`, `Compare that with the orbit we know: ${num(day)} / ${num(T)} = ${num(k, 4)} times its time.`, `The square of that is ${num(k * k, 4)}. The cube of the distance changes by the same factor, so the distance changes by its cube root, ${say(step)}.`, `${num(dist)} × ${say(step)} = ${num(size)} km from the center.`],
      sense: world === "The Earth" ? "That's almost 36,000 km above the ground, where television satellites are. A dish on a house can point at one without ever moving." : `It's ${k > 1 ? "farther out" : "closer in"} than ${moon.replace("The ", "the ")}, because it has to take ${k > 1 ? "longer" : "less time"}.`,
      proof: () => solve((q) => lap(q, (4 * Math.PI ** 2 * dist ** 3) / T ** 2) - day, dist / 30, dist * 30),
    };
  },
};

const squareOfDistance: Idea = {
  id: "square-of-distance", name: "The pull weakens with the square",
  spot: "You know the pull at one distance and need it at another. Or you know how much weaker it is and need to find the place.",
  teach: [
    "Blow up a balloon. There's always the same amount of rubber, but it has to cover more and more area, so the skin gets thinner. At twice the radius it covers 4 times the area, twice as much one way and twice as much the other, so the skin is a quarter as thick. Gravity thins out by the same numbers, as if it had to cover bigger and bigger balls around whatever is pulling. That's only a picture, though. Nobody has found anything actually spread out there.",
    "Now let's use numbers. Say the pull is 36 at distance 1. At distance 2 it's 36 / 4 = 9, at distance 3 it's 36 / 9 = 4, and at distance 6 only 36 / 36 = 1 is left.",
    "The distance counts from the center, so on the ground you're already one Earth radius away. Climbing a mountain adds almost nothing to that. You have to go 6,370 km up to double it, and only there is the pull down to a quarter.",
    "It works backward too. Where is the pull 9 times weaker? Take the square root: 3 times as far from the center.",
  ],
  see: {
    demo: { plot: "earthshaft" },
    guess: "Look only at the right half of the graph, from 1, which is the ground, outward. At a distance of 1, both numbers read 1. How much of the pull do you think is left at 1.5 Earth radii from the center, and how much at 2?",
    saw: "At 1.5 it's 0.44, already less than half, and at 2 it's 0.25. The two curves are the same out there, because from outside it doesn't matter how the rock is spread inside the ball. Below the ground it's different, because some of the rock is then above you.",
  },
  plan: [
    "Write down both distances from center to center. If you're given a height, add the radius.",
    "How many times as far is it? Divide one distance by the other.",
    "Square that number. Farther out, divide the pull by it. Closer in, multiply.",
    "To go backward, take the square root of how many times weaker it is. That's how many times as far.",
    "Check the direction: farther away has to be weaker.",
  ],
  say: {
    ask: "An airplane climbs from 5 km to 10 km. A friend says: \"Twice as high, so only a quarter of the weight is left.\" What do you say?",
    points: ["The rule counts from the center of the Earth, not from the ground", "The plane goes from 6,375 to 6,380 km", "That's hardly any farther, so the weight hardly changes", "You'd have to be 6,370 km above the ground to have a quarter left"],
    model: "The square is right, but you have to count the distance from the center of the Earth. The plane was 6,375 km from it and now it's 6,380 km away. That's less than a thousandth more, so the weight drops by less than two thousandths. To have only a quarter left, the plane would have to be twice as far from the center, and that's 6,370 km above the ground.",
  },
  step: "Out of Kepler comes 1/r²",
  before: { lesson: "time-and-distance", what: "how the brightness of distant stars fades with the square of the distance in the same way" },
  make: (r, level): Made | null => {
    /** How much the same amount thins out from a ball of radius 1 to one of radius k, with both surfaces added up in strips. */
    const thinner = (k: number) => { const skin = (R: number) => area((q) => 2 * Math.PI * R * R * Math.sin(q), 0, Math.PI, 400); return skin(k) / skin(1); };
    if (level === 1) {
      if (r.chance(0.5)) {
        const [thing, m] = r.pick([["satellite", 250], ["satellite", 1200], ["space telescope", 11000], ["small satellite", 50], ["capsule with its crew", 9000], ["probe", 600], ["empty rocket stage", 3000], ["crate of tools", 100]] as const), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10]), W = m * g, answer = W / k ** 2;
        return {
          question: `On the ground, one Earth radius from the center, the Earth pulls with ${num(W)} N on ${some(thing)}. How hard does it pull when the distance is ${num(k)} Earth radii from the center?`,
          right: { value: answer, why: `It's ${num(k)} times as far away, so the pull is ${num(k)} × ${num(k)} = ${num(k * k)} times weaker: ${num(W)} / ${num(k * k)} = ${num(answer)} N.` },
          wrong: [
            { value: W / k, why: "You divided by the distance just once. The pull goes down with the square of the distance.", mistake: "in-step", work: [`${num(W)} / ${num(k)} = ${num(W / k)} N`] },
            { value: k * k, why: `${num(k * k)} is how many times weaker the pull is. The question asks how many newtons are left.`, mistake: "stopped-early", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] },
            { value: W * k * k, why: "You multiplied. But farther away the pull has to be weaker than on the ground.", mistake: "upside-down", work: [`${num(W)} × ${num(k * k)} = ${num(W * k * k)} N`] },
            { value: 0, why: "Far out in space the pull is weaker, but it never stops completely.", mistake: "gravity-ends" },
          ],
          typed: { unit: "N", hint: "How many times as far from the center is it now? Square that number." },
          solution: ["On the ground it's 1 Earth radius from the center, so that's the distance to compare with.", `Now it's ${num(k)} times as far away. The pull goes with the square of the distance, so it's ${num(k)} × ${num(k)} = ${num(k * k)} times weaker.`, `${num(W)} / ${num(k * k)} = ${num(answer)} N.`],
          sense: `It's weaker, as it should be, but far from zero. The mass is still ${num(m)} kg.`,
          proof: () => W / thinner(k),
        };
      }
      // The last number says how many times closer it could come without touching the ground.
      const [a, b, most] = r.pick([["the Moon", "the Earth", 10], ["Titan", "Saturn", 10], ["a planet", "its star", 10], ["a satellite", "Mars", 2], ["a comet", "the Sun", 10], ["Io", "Jupiter", 5], ["the Earth", "the Sun", 10]] as const), k = r.pick([2, 3, 4, 5, 6, 8, 10]), out = k > most || r.chance(0.6), share = (n: number) => `1/${num(n)} as strong`, more = (n: number) => `${num(n)} times as strong`;
      return {
        question: `Suppose ${a} were ${out ? `${k} times as far from ${b} as it is now` : `so close to ${b} that the distance is 1/${k} of what it is now`}. How strong would the pull of ${b} on it be?`,
        right: out ? { text: share(k * k), value: 1 / (k * k), why: `${k} times the distance, squared, is ${k * k}, and the pull is divided by that.` } : { text: more(k * k), value: k * k, why: `It's ${k} times closer, and ${k} squared is ${k * k}. Closer in, the pull is stronger.` },
        wrong: [
          { text: out ? share(k) : more(k), value: out ? 1 / k : k, why: "That would be in step with the distance. The pull goes with its square.", mistake: "in-step", work: [out ? `${k} times as far, so 1/${k}` : `${k} times closer, so ${k} times`] },
          { text: out ? more(k * k) : share(k * k), value: out ? k * k : 1 / (k * k), why: out ? "The square is right, but farther away the pull gets weaker, not stronger." : "The square is right, but closer in the pull gets stronger, not weaker.", mistake: "upside-down" },
          { text: "Just as strong as now", value: 1, why: "It's true that the masses are the same as before. But the distance counts too.", mistake: "one-of-two" },
        ],
        solution: ["The masses don't change, only the distance does.", `The pull goes as 1 / r². With a distance ${k} times as ${out ? "large" : "small"}, the square is ${k} × ${k} = ${k * k}.`, out ? `Farther out it's weaker, so 1/${k * k} of the pull is left.` : `Closer in it's stronger, so the pull is ${k * k} times as large.`],
        sense: out ? `Even 1/${k * k} isn't nothing. The pull gets small, but it never reaches zero.` : "For comparison, Mercury is 2.6 times closer to the Sun than we are, and the Sun pulls on each kilogram of it 6.7 times as hard.",
        proof: () => (out ? 1 / thinner(k) : 1 / thinner(1 / k)),
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const [world, R, here, heights] = r.pick([["the Earth", 6370, 9.8, [300, 400, 540, 800, 1200, 2000, 3000, 5000, 6370, 10000, 12740, 20200, 35800]], ["the Earth", 6370, 9.8, [500, 1000, 1500, 4000, 8000, 19110, 60000]], ["Mars", 3390, 3.71, [300, 1000, 3390, 6000, 17000]], ["the Moon", 1737, 1.62, [300, 500, 1737, 3000, 5000]]] as const), h = r.pick(heights), k = (R + h) / R, weigh = r.chance(0.5), who = r.pick(PEOPLE), m = weigh ? r.pick([50, 60, 70, 80, 90, 100, 120]) : 1, unit = weigh ? "N" : "m/s²";
        const ground = m * here, answer = ground / k ** 2, [weaker] = written([k * k], (q) => ground / q, 3, 4), far = leads(k, (q) => q * q, weaker), upside = written([k * k], (q) => ground * q, 3, 4)[0], [ratio] = written([h / R], (q) => ground / q ** 2, 3, 4);
        return {
          question: weigh ? `${who} is ${num(h)} km above the surface of ${world} and has a mass of ${m} kg, space suit included. The radius of ${world} is ${num(R)} km, and at the ground each kilogram is pulled with ${here} N. How hard does ${world} pull on ${who}?` : `At the surface of ${world}, ${num(R)} km from its center, falling objects gain ${here} m/s every second. How much do they gain every second when they're ${num(h)} km above the ground?`,
          right: { value: answer, why: `The distance from the center is ${num(R)} + ${num(h)} = ${num(R + h)} km, ${say(far)} times as far as the ground. So the pull is ${say(weaker)} times weaker: ${num(answer)} ${unit}.` },
          wrong: [
            { value: ground / (h / R) ** 2, why: `You counted from the ground. The distance from the center is ${num(R)} + ${num(h)} km.`, mistake: "from-the-ground", work: [`${num(h)} / ${num(R)} = ${say(ratio)}`, `${num(ground)} / ${say(ratio)}² = ${num(ground / (h / R) ** 2)} ${unit}`] },
            { value: ground / k, why: "The distance is right, but you divided by it only once. The pull goes with the square.", mistake: "in-step", work: [`${num(ground)} / ${say(written([k], (q) => ground / q, 3, 4)[0])} = ${num(ground / k)} ${unit}`] },
            { value: 0, why: `The pull of ${world} doesn't end up there. Things in orbit float because they're falling together.`, mistake: "gravity-ends" },
            { value: ground * k * k, why: "You multiplied. But higher up the pull has to be weaker.", mistake: "upside-down", work: [`${num(ground)} × ${say(upside)} = ${num(ground * k * k)} ${unit}`] },
          ],
          typed: { unit, hint: "How far is it from the center? Compare that with the radius, and square the result." },
          solution: [`The distance counts from the center: ${num(R)} + ${num(h)} = ${num(R + h)} km.`, `That's ${num(R + h)} / ${num(R)} = ${say(far)} times as far as the ground.`, `So the pull is ${say(far)} × ${say(far)} = ${say(weaker)} times weaker than at the ground.`, weigh ? `At the ground it would be ${m} × ${here} = ${num(ground)} N. Up there it's ${num(ground)} / ${say(weaker)} = ${num(answer)} N.` : `${here} / ${say(weaker)} = ${num(answer)} m/s every second.`],
          sense: k < 1.2 ? `That's still ${num(100 / k ** 2, 2)}% of the pull at the ground. A few hundred kilometers isn't much compared with ${num(R)}.` : `About ${num(100 / k ** 2, 2)}% of the pull at the ground is left.`,
          proof: () => ground / thinner(k),
        };
      }
      const sun = r.chance(0.4), [thing, k] = sun ? r.pick([["Jupiter", 5.2], ["Saturn", 9.54], ["Mars", 1.52], ["Venus", 0.723], ["Mercury", 0.387], ["Ceres", 2.77], ["Uranus", 19.2]] as const) : [r.pick(["a lost satellite", "a rock from space", "a probe on its way to the Moon", "an empty rocket stage"]), r.pick([2, 2.5, 3, 4, 5, 6.6, 8, 10, 15, 20, 30, 40, 50])];
      const near = sun ? 2.97 : 4900, answer = near / k ** 2;
      return {
        question: sun ? `In one second the Earth falls 2.97 mm toward the Sun, measured from the straight line it would otherwise follow. How many millimeters does ${thing} fall toward the Sun in one second, at ${num(k)} times the distance?` : `Near the ground an apple falls 4.9 m in its first second. How many millimeters does ${thing} fall toward the Earth in one second if it starts from rest ${num(k)} Earth radii from the center?`,
        right: { value: answer, why: `The pull goes as 1 / r², and the fall in the first second is proportional to the pull: ${num(near)} / ${num(k * k)} = ${num(answer)} mm.` },
        wrong: [
          { value: near / k, why: "You divided by the distance just once. The pull goes with the square of the distance, and so does the fall.", mistake: "in-step", work: [`${num(near)} / ${num(k)} = ${num(near / k)} mm`] },
          ...(sun ? [] : [{ value: 4.9 / k ** 2, why: "That's right in meters. But the question asks for millimeters, and there are 1,000 of them in a meter.", mistake: "power-of-ten", work: [`4.9 / ${num(k * k)} = ${num(4.9 / k ** 2)}`] }, { value: k * k, why: `${num(k * k)} is how many times weaker the pull is. Now divide the fall by it.`, mistake: "stopped-early", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] }]),
          { value: near * k * k, why: "You multiplied by the square. Things fall less when they're farther away and more when they're closer in.", mistake: "upside-down", work: [`${num(near)} × ${num(k * k)} = ${num(near * k * k)} mm`] },
          { value: near, why: "It would only fall that far if the pull were just as strong. The distance changes the pull.", mistake: "one-of-two" },
        ],
        typed: { unit: "mm", hint: `${sun ? "" : "4.9 m is 4,900 mm. "}How far something falls in one second depends on the strength of the pull. How does that change with distance?` },
        solution: [`${sun ? "Compare it with the Earth." : "Compare it with the apple, which is 1 Earth radius from the center."} The distance is ${num(k)} times as large.`, `The pull goes as 1 / r², so divide by ${num(k)} × ${num(k)} = ${num(k * k)}.`, "Half the pull gives half the speed, and so half the distance in the first second. That means the fall changes by the same factor as the pull.", `${num(near)} / ${num(k * k)} = ${num(answer)} mm.`],
        sense: sun ? `That's ${k > 1 ? "less" : "more"} than the Earth's 2.97 mm, because ${thing} is ${k > 1 ? "farther out" : "closer in"}.` : "The Moon, at 60 Earth radii, falls 1.36 mm. This is closer in, so it should be more.",
        proof: () => near / thinner(k),
      };
    }
    if (r.chance(0.5)) {
      const [world, R] = r.pick([["the Earth", 6370], ["the Earth", 6370], ["Mars", 3390], ["the Moon", 1737]] as const), n = r.pick([1.5, 2, 3, 4, 5, 6, 9, 10, 16, 20, 25, 50, 100]), k = Math.sqrt(n), answer = (k - 1) * R, reach = Math.round(k * R), far = leads(k, (q) => Math.round(q * R), reach), left = n === 2 ? "half" : n === 4 ? "a quarter" : n === 3 ? "a third" : n === 1.5 ? "two thirds" : `1/${n}`;
      return {
        question: `The radius of ${world} is ${num(R)} km. How high above the ground does a probe have to climb until ${world} pulls on it with only ${left} of the strength at the ground?`,
        right: { value: answer, why: `The pull is ${num(n)} times weaker at √${num(n)} = ${say(far)} times the distance from the center, or ${say(reach)} km. The first ${num(R)} km of that are below the ground, which leaves ${say(reach - R)} km.` },
        wrong: [
          { value: k * R, why: `That's the distance from the center. Height is measured from the ground, so subtract the radius of ${num(R)} km.`, mistake: "from-the-ground", work: [`${say(far)} × ${num(R)} = ${say(reach)} km`] },
          { value: (n - 1) * R, why: `You let the pull drop in step with the distance. At ${num(n)} times the distance it would be ${num(n * n)} times weaker.`, mistake: "in-step", work: [`${num(n)} × ${num(R)} − ${num(R)} = ${num((n - 1) * R)} km`] },
          { value: (n * n - 1) * R, why: `You squared the ${num(n)}. Squaring takes you from the distance to the pull. To get from the pull back to the distance, you take the square root.`, mistake: "upside-down", work: [`${num(n)}² = ${num(n * n)}`, `${num(n * n)} × ${num(R)} − ${num(R)} = ${num((n * n - 1) * R)} km`] },
          { value: R / k, why: "You divided the radius by the square root, which would put the probe below the ground. The pull gets weaker farther out.", mistake: "upside-down", work: [`${num(R)} / ${say(written([k], (q) => R / q, 3, 4)[0])} = ${num(R / k)} km`] },
        ],
        typed: { unit: "km", hint: "First find how many times as far from the center it has to be. Then ask how much of that is above the ground." },
        solution: [`The pull goes as 1 / r², so it's ${num(n)} times weaker where r² is ${num(n)} times as large.`, `That makes the distance from the center √${num(n)} = ${say(far)} times as large: ${say(far)} × ${num(R)} = ${say(reach)} km.`, `The ground is ${num(R)} km from the center, so the height is ${say(reach)} − ${num(R)} = ${say(reach - R)} km.`],
        sense: world === "the Earth" ? `The Space Station is only 400 km up, so nobody has to go this high to float. This is ${answer > 35800 ? "even higher than the television satellites" : "far beyond the station"}.` : `Measured from the center, that's ${num(k)} times the radius of ${world}.`,
        proof: () => solve((h) => 1 / n - 1 / thinner((R + h) / R), 0, R * 20),
      };
    }
    const [big, small, ratio, D, unit] = r.chance(0.4) ? r.pick([["the Earth", "the Moon", 81, 384000, "km"], ["the Sun", "the Earth", 333000, 149.6, "million km"], ["the Sun", "Jupiter", 1048, 778, "million km"], ["the Sun", "Saturn", 3500, 1430, "million km"], ["Pluto", "Charon", 8.2, 19600, "km"], ["Jupiter", "Ganymede", 12800, 1070000, "km"], ["Saturn", "Titan", 4230, 1222000, "km"]] as const) : [r.pick(["the bright star", "the white star", "the blue star"]), r.pick(["the dim star", "the red star", "the small star"]), r.pick([2, 3, 4, 5, 6, 9, 10, 16, 25]), r.int(3, 40) * 5, "million km"] as const;
    const s = Math.sqrt(ratio), fromSmall = ratio > 100 || r.chance(0.5), part = D / (s + 1), answer = fromSmall ? part : D - part, [parts] = written([s + 1], (q) => D / q, 3, 4), times = round(parts - 1, 6), body = fromSmall ? small : big, other = fromSmall ? big : small;
    return {
      question: `${capital(big)} has ${timesThe(ratio)} the mass of ${["Charon", "Ganymede", "Titan"].includes(small) ? "its moon " : ""}${small}, and the two are ${unit === "km" ? wide(D) : num(D)} ${unit} apart. Somewhere on the line between them, their pulls on a probe are equally strong. How far is that spot from ${body}?`,
      right: { value: answer, why: `The larger distance has to make up for the ${num(ratio)} times larger mass, and it counts squared. √${num(ratio)} = ${num(s)}, so the spot is ${num(s)} times as far from ${big} as from ${small}. That's ${num(answer)} ${unit} from ${body}.` },
      wrong: [
        { value: fromSmall ? D / (ratio + 1) : (D * ratio) / (ratio + 1), why: `You split the distance in step with the masses. But the pull goes with the square of the distance, so ${num(s)} times as far is enough.`, mistake: "in-step", work: [`${num(D)} ${fromSmall ? "" : `× ${num(ratio)} `}/ ${num(ratio + 1, 4)} = ${num(fromSmall ? D / (ratio + 1) : (D * ratio) / (ratio + 1))} ${unit}`] },
        { value: D - answer, why: `That's the distance from ${other}. The question asks for the distance from ${body}.`, mistake: "stopped-early", work: [`From ${other}: ${num(D - answer)} ${unit}`] },
        { value: D / 2, why: `Halfway between them the distances are equal, so ${big}, which is heavier, pulls ${num(ratio)} times as hard.`, mistake: "one-of-two", work: [`${num(D)} / 2 = ${num(D / 2)} ${unit}`] },
      ],
      typed: { unit, hint: "The heavier one pulls harder because of its mass. How many times as far away does it have to be to make up for that?" },
      solution: [`At equal distances ${big} pulls ${num(ratio)} times as hard, so the spot has to be farther from it.`, `Being s times as far away makes its pull s × s times weaker. For that to make up for ${num(ratio)}, s has to be √${num(ratio)} = ${say(times)}.`, `So divide the whole distance into ${say(times)} + 1 = ${say(parts)} parts. One part is on the side of ${small}, and the rest is on the side of ${big}.`, `One part is ${num(D)} / ${say(parts)} = ${num(part)} ${unit}.${fromSmall ? "" : ` From ${big} it's ${num(D)} − ${num(part, 4)} = ${num(answer)} ${unit}.`}`],
      sense: small === "the Earth" ? "The Moon is 0.384 million km from us, farther than this. So the Sun pulls harder on the Moon than the Earth does! The Moon stays with us because the Earth falls around the Sun along with it." : `It's closer to ${small}, as it should be, because ${big} is heavier.`,
      proof: () => solve((x) => { const away = fromSmall ? x : D - x; return 1 / away ** 2 - ratio / (D - away) ** 2; }, fromSmall ? D * 0.999 : D * 0.001, fromSmall ? D * 0.00001 : D * 0.99999),
    };
  },
};

/** In orbit: what, around what, distance from the center in km, speed in km/s. */
const ORBITS = [["The Space Station", "the Earth", 6780, 7.67], ["The Hubble telescope", "the Earth", 6910, 7.6], ["A GPS satellite", "the Earth", 26600, 3.87], ["A television satellite", "the Earth", 42200, 3.07], ["A weather satellite", "the Earth", 7200, 7.44], ["Io", "Jupiter", 422000, 17.3], ["Europa", "Jupiter", 671000, 13.7], ["Callisto", "Jupiter", 1883000, 8.2], ["Titan", "Saturn", 1222000, 5.57], ["Mimas", "Saturn", 186000, 14.3], ["Phobos", "Mars", 9380, 2.14], ["Deimos", "Mars", 23500, 1.35], ["Triton", "Neptune", 355000, 4.39], ["Venus", "the Sun", 1.082e8, 35], ["Mars", "the Sun", 2.279e8, 24.1], ["Jupiter", "the Sun", 7.785e8, 13.1], ["Saturn", "the Sun", 1.43e9, 9.64]] as const;
/** Worlds without air, or nearly: pull at the ground in m/s² and radius in km. */
const AIRLESS = [["the Moon", 1.62, 1737], ["Mercury", 3.7, 2440], ["Io, a moon of Jupiter,", 1.8, 1822], ["Europa, a moon of Jupiter,", 1.31, 1561], ["Ganymede, a moon of Jupiter,", 1.43, 2634], ["Callisto, a moon of Jupiter,", 1.24, 2410], ["Pluto", 0.62, 1188], ["the dwarf planet Ceres", 0.28, 470], ["the asteroid Vesta", 0.25, 262], ["Rhea, a moon of Saturn,", 0.264, 764], ["Enceladus, a moon of Saturn,", 0.113, 252]] as const;

const fallingAround: Idea = {
  id: "falling-around", name: "An orbit is a fall that never lands", concept: true,
  spot: "Something is in orbit, and the question is why it stays up, why things float in it, how fast it has to be, or how far it falls in a second.",
  teach: [
    "Stand on a tower and drop a stone. After one second it's 4.9 m lower. Now throw another one sideways as hard as you like. After one second it's also 4.9 m below the straight line it started on. Moving sideways doesn't hold it up. It only decides where the stone is by the time it has fallen.",
    "Now walk around a round pond like this: one long step straight ahead, which takes you a little away from the middle, and then a tiny step inward, back to the shore. Then do it again. The Space Station does the same thing, just without any breaks. In one second it goes 7.67 km straight ahead, which by itself would take it 4.3 m farther from the center of the Earth. But in that same second it falls 4.3 m. So it's as far away as before, and the next second is just like the first. It's always falling and never gets any lower.",
    "In letters, something on a circle falls (v t)² / 2r below its straight line in a short time t. That's ½ a t² with a = v² / r. For the station, that's 7,670² / 6,780,000 = 8.7 m/s², which is exactly what gravity gives at that height. Nothing else is needed to hold it.",
    "Everything inside gains the same 8.7 m/s every second, the station, the astronaut and the pen. So none of them presses on another, and that's what floating is.",
  ],
  see: {
    demo: { module: "orbit", params: { speed: 29.8, distance: 0.5 }, sliders: ["speed", "distance"] },
    guess: "At 1 AU a planet needs 29.8 km/s for a circle around this star. This one starts at half that distance, where the pull is 4 times as strong. Run it, and you'll see that 29.8 km/s isn't enough and it dives. What speed makes a circle here? Guess before you go looking for it.",
    saw: "It takes 42.1 km/s, which is 1.41 times as much. The pull has to be v² / r, so v² is the pull times r. The pull is 4 times as strong and r is half as big, so v² is twice as large, and v is √2 = 1.41 times as large.",
  },
  plan: [
    "List the forces. In orbit there's only one, the pull toward the center.",
    "If something floats, ask what's falling along with it.",
    "Use the distance from the center: radius plus height.",
    "Staying on a circle takes v² / r for each kilogram. Set that equal to the pull there.",
    "In a short time t, it falls (v t)² / 2r below the straight line.",
  ],
  say: {
    ask: "If the Earth pulls on the Moon, why doesn't the Moon fall down?",
    points: ["It does fall, all the time", "It also moves sideways, about 1 km every second", "While it falls 1.4 mm, the circle has curved away by the same 1.4 mm", "So it never gets any closer"],
    model: "It is falling, all the time. But it's also moving sideways, about 1 km every second. Without the pull it would fly off in a straight line. In one second it falls 1.4 mm below that line, and in that same second the circle curves away from the line by 1.4 mm. So it keeps falling and never gets any closer. If you could stop it for a moment, it would come straight down.",
  },
  step: "Falling without landing",
  before: { lesson: "time-and-distance", what: "how far something gets when it speeds up steadily: as the time squared" },
  make: (r, level): Made | null => {
    if (level === 2 && r.chance(0.6)) {
      const [name, center, d, v] = r.pick(ORBITS), sun = center === "the Sun", t = sun ? r.pick([10, 20, 60]) : r.pick([1, 2, 5, 10]);
      const fall = ((v * t) ** 2 / (2 * d)) * 1000, small = fall < 0.1, unit = small ? "mm" : "m", scale = small ? 1000 : 1, a = ((v * v) / d) * 1000;
      if (r.chance(0.6)) return {
        question: `${name} circles ${center} at ${num(v)} km/s, ${wide(d)} km from its center. How far does it fall toward ${center} in ${t === 1 ? "one second" : `${t} seconds`}, measured from the straight line it would otherwise follow?`,
        right: { value: fall * scale, why: `In that time it would go ${num(v * t)} km straight ahead. The circle is (${num(v * t)} km)² / (2 × ${num(d)} km) below that line, which is ${num(fall * scale)} ${unit}.` },
        wrong: [
          { value: 0, why: `It's true that it stays the same distance from ${center}. But it does that by falling exactly as far as the circle curves away from the straight line.`, mistake: "one-of-two" },
          { value: 2 * fall * scale, why: "You left out the ½. That would be right if it had its full falling speed from the start, but that speed grows from zero.", mistake: "stopped-early", work: [`${num(v * t)}² / ${under(d)} = ${num((2 * fall) / 1000)} km, or ${num(2 * fall * scale)} ${unit}`] },
          { value: fall / 1000, why: `That's in kilometers. The question asks for ${small ? "millimeters" : "meters"}.`, mistake: "power-of-ten", work: [`${num(v * t)}² / (2 × ${num(d)}) = ${num(fall / 1000)}`] },
          { value: ((v * t) / (2 * d)) * 1000 * scale, why: "You have to square the distance it goes in this time. Without the square, the units don't even give a length.", mistake: "in-step", work: [`${num(v * t)} / (2 × ${num(d)}) = ${num((v * t) / (2 * d))}`, `Taken as kilometers, that's ${num(((v * t) / (2 * d)) * 1000 * scale)} ${unit}`] },
        ],
        typed: { unit, hint: "How far would it go straight ahead in this time? Square that distance and divide by 2r, and you have how far the circle is below the line." },
        solution: [`Straight ahead it would go ${num(v)} × ${t} = ${num(v * t)} km.`, `The circle curves away from that line by (v t)² / 2r. We got that from the Pythagorean theorem, using the center, the starting point and the end of the line.`, `${num(v * t)}² / (2 × ${num(d)}) = ${say(written([(v * t) ** 2], (q) => q / (2 * d))[0])} / ${under(2 * d)} = ${num(fall / 1000)} km.`, `That's ${num(fall * scale)} ${unit}.`],
        sense: center === "the Earth" ? `Near the ground things fall ${num(4.9 * t * t)} m in the same time. Here it's less, because the pull is weaker.` : `That's tiny compared with the ${num(v * t)} km it moves ahead, and yet it's enough to close the circle.`,
        proof: () => ((v * t) ** 2 / (Math.sqrt(d * d + (v * t) ** 2) + d)) * 1000 * scale,
      };
      const mm = a < 0.1, s = mm ? 1000 : 1, u = mm ? "mm/s²" : "m/s²";
      return {
        question: `${name} circles ${center} at ${num(v)} km/s, ${wide(d)} km from its center. How strongly does ${center} have to pull on each kilogram of it to hold it on this circle? Give the acceleration in ${u}.`,
        right: { value: a * s, why: `a = v² / r = (${num(v * 1000)} m/s)² / ${under(d * 1000)} m = ${num(a)} m/s².${mm ? ` That's ${num(a * 1000)} mm/s².` : ""}` },
        wrong: [
          { value: (v / d) * s, why: "The speed has to be squared. At twice the speed there's twice as much to turn, and it has to be turned twice as quickly.", mistake: "in-step", work: [`${num(v)} / ${under(d)} = ${num(v / d)}`, ...(mm ? [`Times 1,000 for millimeters: ${num((v / d) * 1000)}`] : [])] },
          { value: a / 1000, why: "You left everything in kilometers. In meters both the speed and the distance are 1,000 times larger, and the speed gets squared.", mistake: "power-of-ten", work: [`${num(v)}² / ${under(d)} = ${num((v * v) / d)}`] },
          { value: (a * s) / 2, why: "The ½ belongs to the distance fallen, ½ a t². The acceleration itself doesn't have one.", mistake: "outside-its-rule", work: [`v² / 2r = ${num((a * s) / 2)} ${u}`] },
          { value: d / (v * v) / 1000, why: "The fraction is upside down. Moving faster on the same circle takes a stronger pull.", mistake: "upside-down", work: [`${num(d * 1000)} / ${num(v * 1000)}² = ${num(d / v / v / 1000)}`] },
        ],
        typed: { unit: u, hint: "On a circle a = v² / r. Put in the speed in m/s and the distance in m." },
        solution: ["Without a pull it would fly straight ahead. Bending the path into this circle takes an acceleration of a = v² / r.", `In meters: v = ${num(v * 1000)} m/s and r = ${num(d * 1000)} m.`, `a = ${num(v * 1000)}² / ${under(d * 1000)} = ${num(a)} m/s²${mm ? `, which is ${num(a * 1000)} mm/s²` : ""}.`],
        sense: center === "the Earth" ? "At the ground gravity gives 9.8 m/s². Out here it's weaker, and it gives exactly this much, so nothing else has to hold the satellite." : "Gravity supplies all of it. It doesn't take an engine or a rope.",
        // Another way: how much the velocity arrow turns in a very short time.
        proof: () => { const dt = (1e-3 * d) / v, turn = (v * dt) / d; return ((2 * v * Math.sin(turn / 2)) / dt) * 1000 * s; },
      };
    }
    if (level === 3 && r.chance(0.6)) {
      /** Sends something off level at speed v and looks how far from the center it is after a quarter of a trip. */
      const quarter = (d: number, gm: number, v: number) => { const b = moving({ x: d, vy: v }, pull(gm), (q) => q.x <= 0 || q.t > (4 * d) / v, d / v / 200); return Math.hypot(b.x, b.y); };
      if (r.chance(0.55)) {
        const [world, gw, R] = r.pick(AIRLESS), v = Math.sqrt(gw * R * 1000);
        return {
          question: `On ${world} falling objects gain ${gw} m/s every second, and there's hardly any air. The radius is ${num(R)} km. How fast would you have to throw a stone, level from the top of a mountain, so that it flies all the way around and comes back to you? Ignore the height of the mountain.`,
          right: { value: v, why: `The circle takes v² / R, and gravity gives ${gw} m/s². So v = √(${gw} × ${num(R * 1000)}) = ${num(v)} m/s.` },
          wrong: [
            { value: Math.sqrt(gw * R), why: "You put the radius in as kilometers. With meters everywhere, the speed comes out in m/s.", mistake: "power-of-ten", work: [`√(${gw} × ${num(R)}) = ${num(Math.sqrt(gw * R))}`] },
            { value: gw * R * 1000, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`${gw} × ${num(R * 1000)} = ${num(gw * R * 1000)}`] },
            { value: 7900, why: "That's the speed for the Earth. Here the pull is weaker and the ground curves away more quickly, so you don't need as much.", mistake: "outside-its-rule", work: ["7.9 km/s, or 7,900 m/s, as in the lesson"] },
            { value: v * Math.SQRT2, why: "That's the speed for leaving for good, which comes from ½ v². On a circle the pull is v² / r, without the ½.", mistake: "outside-its-rule", work: [`v = √(2 × ${gw} × ${num(R * 1000)}) = ${num(v * Math.SQRT2)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "On its circle the stone needs v² / R toward the center. What provides that?" },
          solution: ["The stone has to fall just as much as the ground curves away. That makes a circle with the same radius as this world.", "That circle takes an acceleration of v² / R toward the center.", `Gravity supplies ${gw} m/s². So v² = ${gw} × ${num(R * 1000)} = ${num(gw * R * 1000)}.`, `v = √${under(gw * R * 1000)} = ${num(v)} m/s.`],
          sense: v < 300 ? "You throw a stone at about 30 m/s, so you couldn't do it by hand. A rifle bullet, at 800 m/s, would be too fast and would leave this little world for good." : `On the Earth it takes 7,900 m/s, ${num(7900 / v, 2)} times as much. It's easier to get into orbit around a smaller world.`,
          proof: () => { const R1 = R * 1000; return solve((q) => quarter(R1, gw * R1 * R1, q) - R1, v * 0.7, v * 1.3); },
        };
      }
      const h = r.pick([200, 300, 500, 800, 1000, 1500, 2000, 3000, 5000, 10000, 20200, 35800]), d = 6370 + h, k = d / 6370, here = g / k ** 2, v = Math.sqrt(here * d * 1000) / 1000, [far] = written([k], (q) => g / q ** 2, 4, 4);
      return {
        question: `A satellite is supposed to circle the Earth ${num(h)} km above the ground. How fast does it have to be, in km/s? The Earth's radius is 6,370 km, and at the ground gravity gives 9.8 m/s².`,
        right: { value: v, why: `Up there gravity gives 9.8 / ${say(far)}² = ${num(here)} m/s², and that has to be v² / r with r = ${num(d)} km. So v = ${num(v)} km/s.` },
        wrong: [
          { value: Math.sqrt(9.8 * d * 1000) / 1000, why: "The distance is right. But you used the pull at the ground, and it's weaker up there.", mistake: "one-of-two", work: [`√(9.8 × ${num(d * 1000)}) = ${num(Math.sqrt(9.8 * d * 1000))} m/s, or ${num(Math.sqrt(9.8 * d * 1000) / 1000)} km/s`] },
          { value: Math.sqrt((9.8 * h) / 1000), why: `You used the height as the radius of the circle. But the satellite goes around the center of the Earth, ${num(d)} km away.`, mistake: "from-the-ground", work: [`√(9.8 × ${num(h * 1000)}) = ${num(Math.sqrt(9.8 * h * 1000))} m/s, or ${num(Math.sqrt((9.8 * h) / 1000))} km/s`] },
          { value: 7.9 / k, why: "The speed goes down with the square root of the distance, not in step with it.", mistake: "in-step", work: [`7.9 / ${say(written([k], (q) => 7.9 / q)[0])} = ${num(7.9 / k)} km/s`] },
        ],
        typed: { unit: "km/s", hint: "First find the pull at that height. Then set it equal to v² / r, with r measured from the center of the Earth." },
        solution: [`The distance from the center is 6,370 + ${num(h)} = ${num(d)} km, which is ${say(far)} times the radius.`, `So up there gravity gives 9.8 / ${say(far)}² = ${num(here, 4)} m/s².`, `The circle takes v² / r, so v² = ${num(here, 4)} × ${num(d * 1000)} = ${num(here * d * 1000, 4)}.`, `v = ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
        sense: h < 1500 ? "That's a little slower than the 7.9 km/s just above the ground." : `That's slower than the 7.9 km/s just above the ground. High satellites are slow ones. The Moon, which is much farther out, only does 1 km/s.`,
        proof: () => { const gm = g * 6370e3 ** 2, m = d * 1000; return solve((q) => quarter(m, gm, q) - m, v * 700, v * 1300) / 1000; },
      };
    }
    return orbitCases(r, level);
  },
};

const orbitCases = fromCases({
  1: [
    (r) => {
      const [thing, craft, h] = r.pick([["A pen", "the Space Station", 400], ["A drop of water", "the Space Station", 400], ["An apple", "a space capsule", 300], ["A camera", "a space station", 390], ["A forgotten spoon", "the Space Station", 400], ["A lost screw", "a cargo ship in orbit", 350]] as const);
      return {
        question: `${thing} floats in the middle of a cabin in ${craft}, ${h} km up, and doesn't drift toward any wall. Why?`,
        right: ["It's falling around the Earth, and so is the cabin", "Both gain the same speed toward the Earth every second, so neither one catches up with the other."],
        wrong: [["There's no gravity at that height", "Almost nine tenths of the pull is left there. Without it the craft would fly off in a straight line.", "gravity-ends"], ["There's no air outside to press it down", "Weight doesn't come from air. The Moon has none at all, and things still fall there.", "gravity-ends"], ["The Earth's pull and an outward force cancel each other", "If the forces canceled, the path would be straight. It's a circle, so nothing is balancing the pull.", "outward-force"]],
        solution: [`At ${h} km the Earth's pull is still about nine tenths of what it is here.`, `Nothing holds the craft up. It's falling all the time, but it moves sideways so fast that it never lands.`, "Everything inside falls in exactly the same way, so nothing moves toward the floor and nothing presses on it."],
        sense: "It would be the same in a falling elevator, just for a much shorter time.",
        because: "The craft goes around in a circle, and that takes a pull the whole time. So gravity has to be there, inside the cabin as well.",
      };
    },
    (r) => {
      const [story, who, high] = r.pick([["For training, an airplane flies for 20 seconds along the same kind of arc as a thrown stone, 9 km above the ground", "the astronauts inside", "9 km up"], ["In a tall tower, a capsule is dropped and falls for 4 seconds through a pipe without air", "small things inside the capsule", "in the tower"], ["At an amusement park, a cabin falls freely down a tower for 2 seconds", "the people in it", "at the top of the tower"], ["For a movie, an airplane flies for 25 seconds along the same kind of arc as a thrown stone, 8 km above the ground", "the actors inside", "8 km up"]] as const);
      return {
        question: `${story}. During that time ${who} float. Why?`,
        right: ["They're falling exactly the same way as everything around them", "The floor gains the same downward speed as they do, so it doesn't press on them."],
        wrong: [[`Because there's hardly any gravity ${high}`, "That height is nothing compared with the 6,370 km to the center. The pull is within a few thousandths of what it is on the ground.", "gravity-ends"], ["Because the motion throws them outward against gravity", "Nothing pushes them up. If something did, they'd hit the ceiling.", "outward-force"]],
        solution: ["What we feel as our weight is the floor holding us up against gravity.", "Here the floor doesn't hold anything up, because it's falling just as fast as they are.", "So nothing presses them against the floor, and they float, even though gravity pulls as hard as ever."],
        sense: "The Space Station is falling in the same way, except that its fall never ends.",
        because: "When the free fall ends, they're pressed against the floor right away. So gravity must have been there the whole time.",
      };
    },
    (r) => {
      const [thing, h, time] = r.pick([["the Space Station", "400 km", "in about five minutes"], ["a dead satellite", "800 km", "in about seven minutes"], ["a television satellite", "36,000 km", "after about four hours"], ["the Moon", "384,000 km", "after about five days"]] as const);
      return {
        question: `Suppose something stopped ${thing} completely, ${h} away from us, and then let it go. What would it do?`,
        right: ["Fall straight down to the Earth", `It only kept missing the Earth because of its sideways motion. Without that, it falls straight to the ground, ${time}.`],
        wrong: [["Stay where it is, because it's outside the Earth's gravity", "The Earth's pull reaches that far and much farther. That pull is what bent the path into an orbit.", "gravity-ends"], ["Drift away into space", "Nothing pushes it outward. The only force on it points to the Earth.", "outward-force"], ["Start circling again by itself", "The pull points straight down. It can't give back the sideways motion that's gone.", "forward-push"]],
        solution: ["There's one force on it, the pull toward the Earth, and that force was there before too.", "In orbit it was also moving sideways, so it kept falling past the Earth.", "Without the sideways motion, the same pull brings it straight down."],
        sense: "An orbit takes both the pull and the sideways motion. Take either one away, and it's over.",
        because: "Follow it in short steps, starting from rest. In the first step it gains a little speed toward the Earth, in the next a little more, and nothing ever turns it aside.",
      };
    },
    (r) => {
      const [speed, right, why] = r.pick([["6 km/s", 0, "In the first second it falls 4.9 m, but over 6 km the ground curves away by only 2.8 m. So it keeps getting closer to the ground."], ["7.9 km/s", 1, "Every second it falls 4.9 m, and the ground curves away by the same 4.9 m."], ["12 km/s", 2, "The pull slows it down, but it gets weaker with every kilometer and never manages to turn the stone back."]] as const);
      const all = ["It lands, but far away", "It goes all the way around and never lands", "It leaves the Earth and doesn't come back"], reasons = [
        ["", "one-of-two"], ["", "one-of-two"], ["", "gravity-ends"],
      ] as [string, string][];
      reasons[0][0] = right === 1 ? "The ground isn't flat. It curves away just as fast as the stone falls." : "At this speed the ground curves away under it faster than it falls.";
      reasons[1][0] = right === 0 ? "The ground would have to curve away as fast as the stone falls, and that takes 7.9 km/s." : "At 7.9 km/s it would circle. This is much faster, so it climbs, and it's fast enough to climb for good.";
      reasons[2][0] = right === 1 ? "Gravity doesn't end above the mountain. It bends the path all the way around." : "The pull doesn't end in space. At this speed it brings the stone down quickly.";
      const mine = r.pick(["Imagine a mountain so high that there's no air at the top.", "Ignore the air, and imagine a very high mountain.", "Imagine that the Earth had no air and you're standing on its highest mountain."]);
      return {
        question: `${mine} You fire a stone from there, level, at ${speed}. What happens to it?`,
        right: [all[right], why],
        wrong: all.flatMap((text, i) => (i === right ? [] : [[text, reasons[i][0], reasons[i][1]] as [string, string, string]])),
        solution: ["In its first second a stone falls 4.9 m below its straight line, no matter how fast it moves sideways.", "The ground curves away too. Over 7.9 km it drops 4.9 m.", right === 0 ? "At 6 km/s the stone doesn't get that far, and the ground drops only 2.8 m. So the stone gets closer to the ground and lands." : right === 1 ? "At 7.9 km/s the two are the same, so the stone keeps falling but stays at the same height." : "At 12 km/s the ground drops 11 m in the first second, so the stone gets higher and higher. It's also fast enough to leave for good, which takes 11.2 km/s."],
        sense: "Real rockets climb out of the air first, and only then get up to this speed.",
        because: right === 0 ? "At very low speed it lands at your feet, and the faster you throw it, the farther away it lands. The landing spot only makes it all the way around the Earth when the speed reaches 7.9 km/s." : right === 1 ? "v² / r is 7,900² / 6,370,000 = 9.8 m/s². That's exactly what gravity gives, so the circle fits." : "Its energy of motion is 72 million joules for each kilogram, and climbing all the way out only costs 62 million.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["wrench", "glove", "camera", "bolt", "bag of tools"]), who = r.pick(PEOPLE);
      return {
        question: `${who} is working outside the Space Station, which moves at 7.7 km/s, and gently lets go of a ${thing}. What happens in the next minute?`,
        right: [`It keeps going around the Earth beside ${who}`, "It has the same speed and gets the same pull, so it falls around the Earth on almost the same path."],
        wrong: [["It falls straight down to the Earth", "It's moving sideways at 7.7 km/s like everything else there, so it falls around the Earth instead of onto it.", "one-of-two"], ["It gets left behind, because the station flies on", "It doesn't stop moving when the hand opens. It flies on at 7.7 km/s without any push.", "forward-push"], ["It floats off into space, because nothing pulls on it", "The pull there is almost nine tenths of ours. That pull is the only reason anything goes around at all.", "gravity-ends"]],
        solution: [`The ${thing} was already moving at 7.7 km/s, just like the station.`, "Letting go doesn't change that motion, and the Earth pulls equally hard on every kilogram.", `So the ${thing} and ${who} fall around the Earth side by side.`],
        sense: "Astronauts have lost tools this way, and some circled the Earth for months as little satellites of their own.",
        because: "It starts at the same place with the same velocity and has the same acceleration, so it follows the same path.",
      };
    },
    (r) => {
      const [light, heavy] = r.pick([[100, 5000], [500, 2000], [10, 6000], [300, 9000]] as const);
      return {
        question: `Two satellites circle the Earth at the same height. One has a mass of ${num(light)} kg, the other ${num(heavy)} kg. Which one has to go faster to stay on its circle?`,
        right: ["Neither, because every kilogram is pulled equally hard", `The heavy one is pulled ${num(heavy / light)} times as hard, but it's also ${num(heavy / light)} times as hard to turn. So both need the same speed.`],
        wrong: [["The heavy one, because it's pulled down harder", "It's pulled harder, but it's also harder to turn. For each kilogram everything is the same.", "heavier-faster"], ["The light one, because it's pulled down less", "The pull on it is weaker, but it also has less mass to be turned. The two cancel.", "one-of-two"]],
        solution: ["To stay on the circle, each kilogram needs an acceleration of v² / r.", "Gravity gives each kilogram G M / r², and the mass of the satellite isn't in there.", "With the same r on both sides, both need the same v."],
        sense: "It has to be that way, because an 80 kg astronaut and a 400,000 kg station float along side by side.",
        because: `Imagine cutting the heavy satellite into ${num(heavy / light)} pieces of ${num(light)} kg. Each piece would circle like the light one, and they'd stay together. Joining them changes nothing.`,
      };
    },
  ],
  3: [
    (r) => {
      const [craft, center] = r.pick([["A satellite", "the Earth"], ["A probe", "Mars"], ["A spaceship", "the Moon"], ["A capsule", "the Earth"]] as const), slower = r.chance(0.5);
      return {
        question: `${craft} is circling ${center}. It fires its engine for a moment, ${slower ? "against" : "along with"} its motion, and is now a little ${slower ? "slower" : "faster"}. What path does it take after that?`,
        right: slower ? [`An oval that goes closer to ${center} and then back up`, "It's now too slow for the circle, so it falls inward and speeds up there. That carries it back out to this height."] : ["An oval that goes farther out and then back again", "It's now too fast for the circle, so it climbs and slows down there. Then the pull brings it back in to this height."],
        wrong: [[`A circle at the same height, just ${slower ? "slower" : "faster"}`, "Each circle has one speed that fits it. At any other speed the pull bends the path too much or too little.", "one-of-two"], slower ? [`A spiral leading down to the surface of ${center}`, "For a spiral, something would have to keep slowing it down. After the short push there's only gravity, and the motion goes on.", "forward-push"] : [`A straight line leading away from ${center} for good`, "A little more speed doesn't end the pull. It would need about 1.4 times the speed to leave for good.", "gravity-ends"]],
        solution: [`On the circle the pull was just right for its speed. Now it's ${slower ? "slower, and the same pull bends its path more" : "faster, and the same pull bends its path less"}.`, slower ? "So it dips inward. On the way in the pull points partly forward, and it speeds up." : "So it moves outward. On the way out the pull points partly backward, and it slows down.", slower ? "On the other side it's too fast for a circle there, so it climbs again and comes back to where it was." : "On the other side it's too slow for a circle there, so it falls in again and comes back to where it was."],
        sense: slower ? "This is how a capsule comes home to the Earth. The dip goes deep enough to touch the air, and the air does the rest." : "This is how satellites get to high orbits: one push at the bottom, and a second one at the top, half an orbit later.",
        because: "After the push the energy stays the same. So whenever it's back at the old height it has the same speed again, and it repeats the same path.",
      };
    },
    (r) => {
      const [craft, goal] = r.pick([["A capsule", "a space station"], ["A cargo ship", "the Space Station"], ["A repair ship", "a broken satellite"]] as const), forward = r.chance(0.5), it = goal.replace(/^a /, "the ");
      return {
        question: `${craft} is 100 km behind ${goal}, on the same circle around the Earth. It fires its engine once for a short moment, ${forward ? "to get a little faster" : "to get a little slower"}, and then waits until it has gone around once. Is it closer to ${it} now?`,
        right: forward ? ["No, it's farther behind, because its orbit is now larger", "The extra speed carries it farther out, so its orbit is larger, and a larger orbit takes longer."] : ["Yes, because its orbit is now smaller and takes less time", "With less speed it dips inward, so its orbit is smaller, and a smaller orbit takes less time."],
        wrong: forward ? [["Yes, because it's faster now", "It's only faster for a little while. Then it climbs and slows down, and its path around is longer too.", "one-of-two"], ["No, it's as far behind as before, because the engine is off again", "A short push is over quickly, but the new path stays. It doesn't take an engine to keep it.", "forward-push"]] : [["No, it's farther behind, because it's slower now", "It's only slower for a little while. Then it falls inward and speeds up, and its path around is shorter too.", "one-of-two"], ["No, it's as far behind as before, because the engine is off again", "A short push is over quickly, but the new path stays. It doesn't take an engine to keep it.", "forward-push"]],
        solution: [`Both were on the same circle, so both took the same time to go around, and the gap stayed the same.`, forward ? "Now it's a little too fast for the circle. It climbs, and its new orbit is an oval that's larger on average." : "Now it's a little too slow for the circle. It dips inward, and its new orbit is an oval that's smaller on average.", `By Kepler's third pattern, a ${forward ? "larger orbit takes longer" : "smaller orbit takes less time"}.`, forward ? `So ${it} gets back to the starting place first, and the gap has grown.` : `So it gets back to the starting place a little sooner than before, and the gap has shrunk.`],
        sense: `${forward ? "So real ships do the opposite" : "Real ships do it this way"}. To catch up with something ahead of them, they go lower first.`,
        because: "Compare whole orbits. Low satellites take about 92 minutes to go around, and television satellites, high up, take a whole day. Whoever is lower comes around sooner.",
      };
    },
  ],
});

const tides: Idea = {
  id: "tides", name: "Tides are what's left over", concept: true,
  spot: "The sea rises and falls, or something large gets stretched by a pull. You're asked how many bulges there are, where they are, or how strong the tide is.",
  teach: [
    "Three balls float in space in a row, one behind the other, all falling toward a planet. The first one is closest and gets pulled hardest, and the last one gets pulled least. So the first gets ahead, the last falls behind, and the row grows longer, even though all three are pulled the same way. If you rode on the middle ball, you'd see the others drift away, one ahead of you and one behind. That's a tide.",
    "The Earth is a row like that: the water facing the Moon, the Earth itself, and the water on the far side. The Moon is 60 Earth radii from the Earth's center, 59 from the near water and 61 from the far water. Call its pull at the center 100. On the near side it's 100 × (60 / 59)² = 103.4, and on the far side it's 100 × (60 / 61)² = 96.7. Subtract the 100, and you're left with +3.4 and −3.3. That makes two bulges, and in one day we turn through both.",
    "So the size of the pull doesn't settle it. What matters is how much the pull changes from one side of the Earth to the other. At twice the distance the pull is a quarter as strong, and the Earth is also only half as wide compared with the distance. Together that leaves an eighth, so the leftover pull goes as 1 over the cube of the distance.",
  ],
  see: {
    demo: { plot: "tidalpull" },
    guess: "Start with the Moon at 380 thousand km and read off both sides. If it came closer, to 300 thousand km, its pull would be 1.6 times as strong. Will the leftover on the near side also grow 1.6 times?",
    saw: "It grows from 1.17 to 2.39, which is twice as much, because the leftover goes with the cube of the distance, and 380 / 300 cubed is 2.03. Look at the far side too. It has almost the same amount with a minus sign, so there's a bulge there as well.",
  },
  plan: [
    "Name three places: the near side, the center and the far side.",
    "Ask how strong the pull is at each one. Closer means stronger.",
    "Subtract the pull at the center from the other two. What's left over makes the tide.",
    "To find the strength of a tide, ask how much the pull changes across the body, not how strong it is.",
    "If the distance changes k times, the leftover changes k × k × k times.",
  ],
  say: {
    ask: "A friend says: \"The Moon pulls up the water below it, so on the other side of the Earth it must be low tide.\" What do you say?",
    points: ["The Moon pulls on the whole Earth, not just the water", "The whole Earth falls toward the Moon", "The far water is pulled less than the Earth, so it's left behind", "Only the difference counts, and that makes a bulge on both sides"],
    model: "The Moon does pull hardest on the water below it. But it also pulls on the Earth itself, and the whole Earth falls toward the Moon. The water on the far side is pulled less than the Earth is, so it's left a little behind. Seen from the center of the Earth, the water moves away on both sides, one ahead and one behind. So there are two bulges, and high tide comes twice a day.",
  },
  step: "Why the sea rises twice a day",
  make: (r, level): Made | null => {
    if (level === 2 && r.chance(0.35)) {
      const past = r.chance(0.5), d = r.pick([200, 240, 260, 300, 320, 360, 384, 420, 480]), far = r.chance(0.6);
      const at = (x: number) => (4.903e12 / (d * 1e6 - x * 6.371e6) ** 2) * 1e6, near = round(at(1), 4), mid = round(at(0), 4), back = round(at(-1), 4), mine = far ? back : near, left = round(Math.abs(mine - mid), 3), way = far ? "away from" : "toward";
      const say = (n: number, w: string) => `${num(n, 4)}, ${w} the Moon`;
      return {
        question: `${past ? "Take" : "Suppose we take"} the Moon at ${d},000 km. It pulls on each kilogram of water on the near side of the Earth with ${num(near, 4)} millionths of a newton, on each kilogram at the center with ${num(mid, 4)}, and on the far side with ${num(back, 4)}. What's left over for the tide on the ${far ? "far" : "near"} side, in millionths of a newton?`,
        right: { text: say(left, way), value: `${left} ${way}`, why: far ? "The far water is pulled less than the Earth as a whole, so it's left behind. Seen from the Earth, that's away from the Moon." : "The near water is pulled more than the Earth as a whole, so it gets ahead, toward the Moon." },
        wrong: [
          { text: say(mine, "toward"), value: `${mine} toward`, why: "That's the whole pull on this water. But the whole Earth is pulled almost as hard and falls along with it, so only the difference moves the water.", mistake: "whole-pull", work: [`The Moon pulls it with ${num(mine, 4)}.`] },
          { text: say(left, far ? "toward" : "away from"), value: `${left} ${far ? "toward" : "away from"}`, why: far ? "The size is right. But this water is pulled less than the center, so it falls behind." : "The size is right. But this water is pulled more than the center, so it gets ahead.", mistake: "upside-down" },
          { text: say(round(near - back, 3), way), value: `${round(near - back, 3)} ${way}`, why: "That's the difference between the two sides. Compare each side with the center, because the Earth falls the way its center does.", mistake: "one-of-two", work: [`${num(near, 4)} − ${num(back, 4)} = ${num(near - back)}`] },
        ],
        solution: ["The whole Earth falls toward the Moon exactly the way its center does.", `The center gets ${num(mid, 4)}, and the water on the ${far ? "far" : "near"} side gets ${num(mine, 4)}.`, `The difference is ${far ? `${num(mid, 4)} − ${num(mine, 4)}` : `${num(mine, 4)} − ${num(mid, 4)}`} = ${num(left, 4)}.`, far ? "It's pulled less, so it falls behind the Earth. Seen from here, it's drawn away from the Moon." : "It's pulled more, so it gets ahead of the Earth, toward the Moon."],
        sense: "The Earth pulls on each kilogram with 9.8 whole newtons, so nothing gets lifted. The water only gets dragged a little sideways, all across the ocean.",
        // Let water and Earth fall for a while, and see how far apart they get.
        proof: () => { const fall = (a: number) => moving({}, () => [a, 0], (b) => b.t > 9.95, 0.1).x, gap = fall(mine) - fall(mid); return `${round(Math.abs((2 * gap) / 100), 3)} ${gap > 0 ? "toward" : "away from"}`; },
      };
    }
    if (level === 3 && r.chance(0.75)) {
      /** The leftover across a small body, by plain subtraction. */
      const leftover = (mass: number, d: number, half = 1e-4) => mass / (d - half) ** 2 - mass / d ** 2, kind = r.int(0, 2);
      if (kind === 0) {
        const [story, k] = r.pick([["Long ago the Moon was much closer. Suppose it was at half its present distance", 2], ["Long ago the Moon was closer. Suppose it was at two thirds of its present distance", 1.5], ["Long ago the Moon was closer. Suppose it was at four fifths of its present distance", 1.25], ["Suppose the Moon came as close as a third of its present distance", 3], ["Suppose the Moon came as close as a quarter of its present distance", 4], ["The Moon moves away from us by 3.8 cm a year. Suppose that one day it's 1.2 times as far away as now", 1 / 1.2], ["The Moon moves away from us by 3.8 cm a year. Suppose that one day it's 1.5 times as far away as now", 1 / 1.5], ["Suppose the Moon were twice as far away as now", 0.5], ["Suppose the Moon were at a fifth of its present distance", 5], ["Suppose the Moon came to five sixths of its present distance", 1.2]] as const), heavy = story.startsWith("Suppose") ? r.pick([1, 2, 3, 0.5]) : 1, answer = heavy * k ** 3;
        const extra = heavy === 1 ? "" : ` and had ${heavy === 0.5 ? "half" : `${heavy} times`} its present mass`;
        if (Math.abs(answer - 1) < 0.1) return null;
        // Farther away is told with numbers above 1, closer in as well.
        const out = k < 1, q = round(out ? 1 / k : k), cube = `${num(q)} × ${num(q)} × ${num(q)} = ${num(q ** 3, 4)}`, weigh = heavy === 1 ? "" : `, and the mass makes it ${timesThe(heavy)} as strong`;
        /** The last lines of a wrong calculation: the factor of the distance together with that of the mass. */
        const ends = (first: string, by: number, below = out) => (below || heavy !== 1 ? [first, `${num(heavy)} ${below ? "/" : "×"} ${num(by, 4)} = ${num(below ? heavy / by : heavy * by)}`] : [first]);
        return {
          question: `${story}${extra}. How many times as strong as today would its tides be?`,
          right: { value: answer, why: `The leftover pull goes as 1 over the cube of the distance. ${cube}, so it's ${num(q ** 3, 4)} times as ${out ? "weak" : "strong"}${weigh}: ${num(answer)}.` },
          wrong: [
            { value: heavy * k * k, why: "That's how the Moon's whole pull changes. The tide is the difference in the pull across the Earth, and that changes by the same factor once more.", mistake: "whole-pull", work: ends(`${num(q)} × ${num(q)} = ${num(q * q)}`, q * q) },
            { value: heavy * k, why: "You let it change in step with the distance. The pull goes with the square of it, and the tide goes with the cube.", mistake: "in-step", work: ends(`${num(q)} times as ${out ? "far" : "close"}, so ${num(q)} times as ${out ? "weak" : "strong"}`, q) },
            { value: heavy / k ** 3, why: `${k > 1 ? "Closer in the tides get stronger" : "Farther out the tides get weaker"}. You had it the other way around.`, mistake: "upside-down", work: ends(cube, q ** 3, !out) },
            ...(heavy === 1 ? [] : [{ value: k ** 3, why: "You got the distance right. But the mass is different too, and every kilogram of the Moon pulls.", mistake: "one-of-two", work: [cube, ...(out ? [`1 / ${num(q ** 3, 4)} = ${num(k ** 3)}`] : [])] }]),
          ],
          typed: { unit: "times", hint: "How does the pull change? And how wide is the Earth now, compared with the distance?" },
          solution: [`The Moon's pull goes as 1 / r². It would be ${num(q)} times as ${out ? "far away" : "close"}, so each kilogram would be pulled ${num(q)} × ${num(q)} = ${num(q * q)} times as ${out ? "weakly" : "hard"}.`, "The tide is only the difference in this pull between the center of the Earth and its near or far side.", `That difference is a fraction of the pull, about twice the Earth's radius divided by the distance. This fraction is ${num(q)} times as ${out ? "small" : "large"} too.`, `Together that's ${cube} times as ${out ? "weak" : "strong"}${weigh}. So the answer is ${heavy === 1 ? "" : `${num(heavy)} ${out ? "/" : "×"} ${num(q ** 3, 4)} = `}${heavy === 1 && out ? `1 / ${num(q ** 3, 4)} = ` : ""}${num(answer)}.`],
          sense: answer > 1 ? `In the open ocean, the Moon's high and low tides are about half a meter apart today. That would become ${num(answer / 2, 2)} m.` : "The tides would be weaker, and the Sun's tides would matter more.",
          proof: () => leftover(heavy, 1 / k) / leftover(1, 1),
        };
      }
      if (kind === 1) {
        const sun = r.chance(0.12), m = r.pick([2, 3, 5, 10, 20, 50, 80, 200]), f = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]);
        const [who, base, mass, far, text] = sun ? (["the Sun's", "the Moon's", 2.7e7, 389, "27 million times the mass of the Moon and is 389 times as far away"] as const) : (["the outer moon's", "the inner moon's", m, f, `${m} times the mass of the inner one and is ${f} times as far away`] as const), answer = mass / far ** 3;
        if (Math.abs(answer - 1) < 0.1) return null;
        return {
          question: `${sun ? `The Sun has ${text}` : `A planet with an ocean has two moons. The outer one has ${text}`}. How many times as strong as ${base} tides ${sun ? "on the Earth " : ""}are ${who}?`,
          right: { value: answer, why: `The mass makes the tide ${num(mass)} times as strong, and the distance divides it by ${num(far)}³ = ${num(far ** 3, 4)}. ${num(mass)} / ${under(far ** 3, 4)} = ${num(answer)}.` },
          wrong: [
            { value: mass / far ** 2, why: "That compares the whole pulls. For the tide the distance counts once more, because the pull of a distant body is almost the same on both sides.", mistake: "whole-pull", work: [`${num(mass)} / ${num(far)}² = ${num(mass / far ** 2)}`] },
            { value: mass / far, why: "You used the distance without its power. The pull goes with the square, and the tide with the cube.", mistake: "in-step", work: [`${num(mass)} / ${num(far)} = ${num(mass / far)}`] },
            { value: 1 / far ** 3, why: "You only counted the distance. The mass matters too.", mistake: "one-of-two", work: [`1 / ${num(far)}³ = ${num(1 / far ** 3)}`] },
          ],
          typed: { unit: "times", hint: "The tide is proportional to the mass, and to 1 over the cube of the distance." },
          solution: [`${num(mass)} times the mass pulls ${num(mass)} times as hard at the same distance.`, `${num(far)} times as far makes the pull ${num(far)}² = ${num(far * far)} times weaker.`, `And the difference in the pull across the planet is a ${num(far)} times smaller fraction of it. Altogether the distance divides the tide by ${num(far)}³ = ${num(far ** 3, 4)}.`, `${num(mass)} / ${under(far ** 3, 4)} = ${num(answer)}.`],
          sense: !sun ? `The whole pulls compare as ${num(mass / far ** 2)} to 1. The tide always favors the closer body.` : "So the Sun's tides are a little less than half as strong as the Moon's, even though its pull is about 180 times as strong.",
          proof: () => leftover(mass, far) / leftover(1, 1),
        };
      }
      const D = r.pick([4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 18, 20, 25, 30, 40, 50, 60]), side = r.chance(0.5), factor = (D / (side ? D - 1 : D + 1)) ** 2, answer = 100 * Math.abs(factor - 1);
      return {
        question: `A moon is ${D} planet radii from the center of its planet, which is covered by water. By what percentage is the moon's pull on the water ${side ? "directly below it stronger" : "on the far side weaker"} than its pull at the center of the planet?`,
        right: { value: answer, why: `The water is ${side ? D - 1 : D + 1} radii from the moon, and the center is ${D}. (${D} / ${side ? D - 1 : D + 1})² = ${num(factor, 4)}, so it's ${num(answer)}% ${side ? "more" : "less"}.` },
        wrong: [
          { value: 100 * factor, why: "That's the whole pull there, with the pull at the center as 100. What moves the water is the difference.", mistake: "whole-pull", work: [`100 × (${D} / ${side ? D - 1 : D + 1})² = ${num(100 * factor, 4)}`] },
          { value: 100 * Math.abs(D / (side ? D - 1 : D + 1) - 1), why: "The distances are right. But the pull goes with their square.", mistake: "in-step", work: [`${D} / ${side ? D - 1 : D + 1} = ${num(Math.sqrt(factor), 4)}`, `That's ${num(100 * Math.abs(Math.sqrt(factor) - 1))}% ${side ? "more" : "less"}`] },
          { value: 100 * Math.abs((D / (side ? D + 1 : D - 1)) ** 2 - 1), why: `That's the ${side ? "far" : "near"} side. The water in the question is ${side ? "one radius closer to the moon than the center" : "one radius farther from the moon than the center"}.`, mistake: "upside-down", work: [`(${D} / ${side ? D + 1 : D - 1})² = ${num((D / (side ? D + 1 : D - 1)) ** 2, 4)}`, `That's ${num(100 * Math.abs((D / (side ? D + 1 : D - 1)) ** 2 - 1))}% ${side ? "less" : "more"}`] },
        ],
        typed: { unit: "%", hint: "How far is that water from the moon, in planet radii? Compare the squares of the two distances." },
        solution: [`From the moon to the center of the planet is ${D} radii. To the water ${side ? "below the moon" : "on the far side"} it's one radius ${side ? `less, ${D - 1}` : `more, ${D + 1}`}.`, `The pull goes as 1 / r², so there it's (${D} / ${side ? D - 1 : D + 1})² = ${num(factor, 4)} times the pull at the center.`, `The difference is ${num(Math.abs(factor - 1), 4)}, or ${num(answer)}%.`],
        sense: D === 60 ? "That's our own Moon. Our tides come from about 3% of a pull that's already tiny." : `For our Moon, at 60 Earth radii, it's about 3%. This moon is closer, so the difference is larger.`,
        proof: () => { const u = 1 / D, near = side ? u : -u; let sum = 0; for (let n = 1; n < 400; n++) sum += (n + 1) * near ** n; return 100 * Math.abs(sum); },
      };
    }
    return tideCases(r, level);
  },
};

const tideCases = fromCases({
  1: [
    (r) => {
      const [things, body] = r.pick([["Three stones", "a planet"], ["Three drops of water", "the Earth"], ["Three astronauts", "the Moon"], ["Three small rocks", "a star"], ["Three steel balls", "Jupiter"]] as const), it = body.replace(/^a /, "the ");
      return {
        question: `${things} in a row, one behind the other, fall freely toward ${body}. There's no air. What happens to the gaps between them?`,
        right: ["They get longer, because the first one is pulled hardest", `The first one is closest to ${it} and is pulled a little harder than the middle one, and the last one a little less.`],
        wrong: [["They stay the same, because all objects fall equally fast", "Objects fall equally fast at the same place. These three are at different distances, so the pull on them isn't the same.", "outside-its-rule"], [`They get shorter, because ${it} pulls them all toward one point`, "The pull is toward one point, but the front one is already ahead and gets pulled hardest, so it runs away from the others.", "whole-pull"]],
        solution: [`All three are pulled toward ${it}, but the pull gets weaker with distance.`, "The front one gains speed fastest, and the last one slowest.", "So the front one gets ahead of the middle one, and the last one falls behind. Both gaps grow."],
        sense: "Replace the middle one with the Earth and the other two with the sea on either side, and you have the tides.",
        because: "Imagine riding on the middle one. The front one pulls ahead and the last one falls behind, so from there both move away.",
      };
    },
    (r) => {
      const h = r.int(1, 11), later = h < 6 ? "afternoon" : "evening", half = r.pick(["00", "15", "30"]), place = r.pick(["At a beach in France", "At a harbor in England", "In a bay on the Atlantic", "On a beach in Portugal", "At a pier in South Africa"]);
      return {
        question: `${place}, the water is highest at ${h}:${half} in the morning. When is the next high tide?`,
        right: [`A little after ${h}:${half} in the ${later}`, "There are two bulges, and the Earth's turning carries the coast from one to the other in about half a day."],
        wrong: [[`A little after ${h}:${half} the next morning`, "That would be true with one bulge, below the Moon. But there's a second one on the far side.", "whole-pull"], ["About six hours later", "After six hours the coast is halfway between the two bulges, and that's low tide.", "stopped-early"]],
        solution: ["The Moon makes two bulges in the sea, one facing it and one on the far side.", "The Earth turns once in 24 hours, so a coast passes through a bulge about every 12 hours.", "Meanwhile the Moon has moved along its orbit, so it takes about 25 minutes more."],
        sense: "People who live on these coasts know it well: two high tides a day, each day a little later.",
        because: "The next high tide from the same bulge comes after almost 25 hours, when the Moon is above the same place again. The other bulge comes halfway through that time.",
      };
    },
    (r) => {
      const [water, body] = r.pick([["the Earth's ocean on the side facing away from the Moon", "the Moon"], ["the Earth's ocean on the night side", "the Sun"], ["an ocean on a planet, on the side facing away from its moon", "the moon"]] as const);
      return {
        question: `Think of ${water}. Which way does ${body} pull on this water?`,
        right: [`Toward ${body}, but weaker than on the rest`, "Gravity always pulls toward the body, straight through everything in between. The far water is just a little farther away."],
        wrong: [[`Away from ${body}, and that makes the bulge`, "Gravity never pushes. There's a far bulge because this water is pulled less than the planet and gets left behind.", "push-or-block"], ["Not at all, because the planet is in between", "Nothing blocks gravity. The pull goes right through the planet.", "push-or-block"]],
        solution: [`The pull of ${body} reaches everything, and it always points toward ${body}.`, "The planet in between doesn't weaken it. Only the distance counts, and the far side is a little farther away.", "So this water is pulled the same way as everything else, just a little less. That's why it falls behind, and the sea rises there."],
        sense: `The planet as a whole falls toward ${body} a little faster than this water does. Seen from the planet, the water moves away.`,
        because: `If the planet blocked the pull, its near half would be pulled and its far half wouldn't be pulled at all. The difference between the two sides would be many times larger than it is, and so would the tides.`,
      };
    },
    (r) => {
      const [puller, place, planet, moon] = r.pick([["the Moon", "the Earth", "the Earth", "the Moon"], ["a moon", "the planet it circles", "the planet", "the moon"], ["a star", "an ocean world that goes around it", "that world", "the star"]] as const);
      return {
        question: `Suppose the pull of ${puller} were exactly the same everywhere on ${place}, in strength and direction: on the near side, at the center and on the far side. How would that make the sea there rise and fall?`,
        right: ["Not at all, because the ground falls along", "The water and the ground would fall together in exactly the same way, so there'd be nothing left over."],
        wrong: [[`Once a day, below ${moon}`, `The water there is pulled, but so is the ground under it, and just as hard. So the water doesn't rise compared with the ground.`, "whole-pull"], ["Twice a day, just like our sea now", "The two bulges come from the difference between the near side and the far side, and here that difference is gone.", "whole-pull"]],
        solution: ["Tides come from the pull at a place minus the pull at the center.", "Here those two are the same everywhere, so nothing is left over.", `All of ${planet} falls toward ${moon} in one piece, and the sea stays still.`],
        sense: "People in a falling elevator are all pulled hard, and yet they float side by side. If a pull acts equally on everything, you can't notice it from inside.",
        because: "Ask what a fish in this sea could notice. The fish, the water and the ground are all falling at the same speed, so nothing moves compared with anything else.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, wide] = r.pick([["a cup of tea", "8 cm"], ["a bathtub", "1.5 m"], ["a swimming pool", "50 m"], ["a village pond", "100 m"], ["a small lake", "2 km"]] as const);
      return {
        question: `The sea rises and falls, but nobody has ever seen a tide in ${thing}. Why not?`,
        right: ["The Moon pulls almost equally on all of its water", `A tide takes a difference in the pull from place to place. Over just ${wide} there's almost none.`],
        wrong: [["There's too little water in it for the Moon to pull on", "The Moon pulls on each kilogram of it as hard as on each kilogram of the sea, so that's not what's missing.", "whole-pull"], ["The ground around it blocks the Moon's pull", "Nothing blocks gravity. The Moon's pull goes through walls and through the whole Earth.", "push-or-block"]],
        solution: ["The Moon pulls on every kilogram here just like it does in the sea.", "But the tide comes from differences. Some water is pulled a little more and some a little less, and that's what makes it flow together.", `Across the Earth's 12,700 km this difference is a few percent of the Moon's pull. Across ${wide} it's far too small to see.`],
        sense: "Even the Mediterranean, which is 3,800 km long, only has small tides. It takes a whole ocean to get big ones.",
        because: "Think of the water as falling together with everything around it. Drops that are close together fall almost exactly alike, so they stay together.",
      };
    },
    (r) => {
      const [body, falls, puller] = r.pick([["the Earth", "the Moon", "the Moon"], ["a planet with an ocean", "its only moon", "that moon"], ["a small ocean world", "its star", "that star"]] as const);
      return {
        question: `Imagine that ${body} were nailed down in space and couldn't fall toward ${falls} anymore. How many bulges would ${puller} make in the sea then?`,
        right: [`One, on the side facing ${puller}`, "Now the ground no longer falls along, so the whole pull acts on the water and draws it to one side."],
        wrong: [["Two, as before", "The far bulge comes from the ground falling away from under that water. Ground that's nailed down doesn't fall.", "outside-its-rule"], ["None, because a body that stands still has no tides", `The pull on the water is still there. Now nothing cancels any of it, so the water is moved much more than before.`, "judged-too-soon"]],
        solution: [`In free fall the ground falls too, so only differences are left, and they make two bulges.`, "If it's nailed down, the ground stays where it is, and the water feels the full strength of the pull.", `It points toward ${puller} everywhere, so all the water piles up on that side and is low on the other.`],
        sense: "This is how many people picture the tides, and it would be right if the Earth were nailed down. The second high tide each day shows that it isn't.",
        because: "Hold a flat dish of water and tilt it. All the water runs to one side, because the same pull acts on all of it while the dish doesn't follow.",
      };
    },
    (r) => {
      const [when, how] = r.pick([["At full moon the Sun and the Moon are on opposite sides of the Earth", "on opposite sides"], ["At new moon the Sun and the Moon are on the same side of the Earth", "on the same side"]] as const), full = how.startsWith("on opp");
      return {
        question: `${when}, and the tides are higher than usual. Why do the Sun and the Moon help each other then${full ? ", instead of working against each other" : ""}?`,
        right: ["Because the bulges that each of them makes line up", full ? "Each makes a bulge on both sides. The near bulge of one and the far bulge of the other end up in the same place." : "Each makes a bulge on both sides. Their near bulges end up in one place, and their far bulges on the opposite side."],
        wrong: [full ? ["Because the Earth is between them and holds back the pull of each one", "Nothing blocks gravity. Both of them pull on the whole Earth.", "push-or-block"] : ["Because the Moon is in the Sun's way, so the Sun can't disturb its pull", "Nothing blocks gravity. The Sun's pull goes right through the Moon and reaches the whole Earth.", "push-or-block"], full ? ["They do work against each other, but the Moon wins", "The whole pulls do point in opposite directions. But tides come from the differences, and those point outward on both sides for both bodies.", "whole-pull"] : ["Because their pulls add up and lift the water on that one side", "The tides are higher on the far side as well. What adds up is the leftover pulls, on both sides.", "whole-pull"]],
        solution: ["The Moon alone makes two bulges, one facing it and one on the far side.", "The Sun alone also makes two, a little less than half as high.", "When all three are in line, the four bulges fall in the same two places and add up."],
        sense: "At half moon the Sun and the Moon are at right angles. Then the bulges of one fall on the low tide of the other, and the tides are small.",
        because: full ? "If the Sun only made a bulge on its own side, the tides at full moon and at new moon would be quite different. They're almost the same." : "The tides at full moon, when the two are on opposite sides, are just as high. So it can't just be two pulls adding up on one side.",
      };
    },
  ],
  3: [
    (r) => {
      const [who, body] = r.pick([["An astronaut falls feet first toward a burnt-out star as heavy as the Sun but only as wide as a city", "the star"], ["A long steel rod falls end first toward a black hole", "the black hole"], ["A space probe falls nose first toward a tiny star as heavy as the Sun", "the star"]] as const);
      return {
        question: `${who}, freely and without any air. Is there any strain on ${who.startsWith("An") ? "the body" : who.startsWith("A long") ? "the rod" : "the probe"}?`,
        right: ["Yes. It gets stretched lengthwise, more and more", `The lower end is closer to ${body} and is pulled much harder than the upper end.`],
        wrong: [["No. In free fall there's no strain on anything", "That's nearly true close to the Earth, where the pull is almost the same at both ends. Here it changes a lot over a few meters.", "outside-its-rule"], ["Yes. It gets crushed by the enormous pull", "In free fall, being pulled hard doesn't crush anything. Only the difference between the two ends is felt, and that pulls them apart.", "whole-pull"]],
        solution: ["In free fall you can't feel the whole pull, because every part is falling.", `But close to such a small, heavy body, the pull at the lower end is much stronger than at the upper end.`, "The lower end tends to fall faster and the upper end more slowly, so the whole thing gets stretched."],
        sense: "This is the same effect that makes the tides, just millions of times stronger. It even gets squeezed a little from the sides, because left and right are both pulled toward one point.",
        because: "Imagine cutting it into three pieces and letting them fall one behind the other. The gaps grow. So if the pieces are joined, something has to hold them together, and that's the strain.",
      };
    },
    (r) => {
      const [story, thing, body] = r.pick([["In 1992 a comet passed very close to Jupiter, and afterward it was more than twenty pieces in a row. Nothing had hit it", "the comet", "Jupiter"], ["A loose pile of rubble flies past the Earth, very close but outside the air, and comes apart into a long row of stones. Nothing hit it", "the pile", "the Earth"], ["An icy moon gets closer and closer to a planet like Saturn. One day, before it touches anything, it breaks into pieces that spread out into a ring", "the moon", "the planet"]] as const);
      return {
        question: `${story}. What broke ${thing} apart?`,
        right: ["The pull on its near side was much stronger than on its far side", `${capital(thing)} was stretched the way the Moon stretches the sea, only much harder because it was so close. Its own weak gravity couldn't hold it together.`],
        wrong: [[`The pull of ${body} was so strong that it crushed ${thing}`, "A pull that acts equally on every part makes them all fall together, and that crushes nothing. Only a difference can tear something apart.", "whole-pull"], [`Nothing could break it in free fall, so ${thing} must have burst from inside`, "Free fall only hides the part of the pull that's the same everywhere. This close, the difference from one side to the other is no longer small.", "outside-its-rule"]],
        solution: [`${capital(thing)} was falling freely, so the whole pull of ${body} couldn't be felt.`, "But the near side was pulled harder than the center, and the far side less. Seen from its center, both sides were drawn outward.", "This leftover goes as 1 over the cube of the distance, so very close in it became huge.", `What held ${thing} together was mostly its own weak gravity. Once the leftover was stronger than that, the pieces drifted apart.`],
        sense: "Saturn's rings are in the region where a leftover like this wins, so the ice there doesn't gather into a large moon.",
        because: "The pieces ended up in a row, one behind the other. A blow would have thrown them in all directions, but stretching along one line leaves a row.",
      };
    },
  ],
});

/** Worlds one could stand on, compared with the Earth: mass, radius. Then the pull at the ground in m/s² and the radius in units of 10⁶ m. */
const WORLDS = [["Mercury", 0.0553, 0.383, 3.7, 2.44], ["Venus", 0.815, 0.95, 8.87, 6.05], ["Mars", 0.107, 0.532, 3.71, 3.39], ["the Moon", 0.0123, 0.273, 1.62, 1.737], ["Titan, a moon of Saturn", 0.0225, 0.404, 1.35, 2.575], ["Io, a moon of Jupiter", 0.015, 0.286, 1.8, 1.82], ["Europa, a moon of Jupiter", 0.008, 0.245, 1.31, 1.56], ["Ganymede, a moon of Jupiter", 0.0248, 0.413, 1.43, 2.63], ["Callisto, a moon of Jupiter", 0.018, 0.378, 1.24, 2.41], ["Triton, a moon of Neptune", 0.00358, 0.212, 0.78, 1.35], ["the dwarf planet Pluto", 0.00218, 0.186, 0.62, 1.188], ["the dwarf planet Eris", 0.00279, 0.183, 0.82, 1.163]] as const;
/** Rocky planets of other stars grow more slowly in width than in mass, because they are squeezed. */
const FAR_WORLDS = [[1.5, 1.12], [2, 1.21], [3, 1.35], [4, 1.45], [5, 1.54], [6, 1.62], [8, 1.75], [0.5, 0.83], [0.3, 0.72]] as const;
const shortName = (world: string) => world.split(",")[0];

const otherWorlds: Idea = {
  id: "other-worlds", name: "Your weight on another world",
  spot: "Two worlds are compared by mass and radius, and you need the weight or the falling on one of them. You don't need any big numbers.",
  teach: [
    "Think of the ground as a place to stand at a certain distance from the center. Two things decide how hard you're pulled there: how much mass is under you, and how close you are to the middle of it.",
    "Start with the Earth and change one thing at a time. If you double the mass and keep the size, every kilogram of you is pulled twice as hard. Now go back and shrink the Earth to half its radius without taking anything away. You're twice as close to the center, and that makes the pull 2 × 2 = 4 times as strong.",
    "Small worlds have less mass and a smaller radius, and the two work against each other. The Moon has only 1/81 of the mass, which by itself would leave you with 1/81 of your weight. But you're standing 1 / 0.27 = 3.7 times closer to its center, and that gives back a factor of 13.7. So you keep 13.7 / 81 = 0.17 of your weight, about a sixth.",
    "Your own mass and G are the same on both worlds, so they cancel. That's why comparing is so much quicker than putting in every number.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 45, speed: 10, airDensity: 0, gravity: 9.81 }, sliders: ["gravity", "mass"] },
    guess: "Thrown like this, a ball lands 10.2 m away on the Earth, without air. Now set gravity to 1.62, as on the Moon, where the pull is a sixth as strong. How far will the ball fly? And what changes if you make it ten times as heavy?",
    saw: "On the Moon it flies 61.7 m, six times as far, because the weaker pull takes six times as long to bring it down. The mass of the ball changes nothing on either world. What counts is the world, its mass and its radius.",
  },
  plan: [
    "Write down two numbers: how many times the mass, and how many times the radius, compared with the Earth.",
    "Mass: multiply by it.",
    "Radius: divide by it twice. A smaller radius makes the pull stronger.",
    "Multiply your weight here by the result. The 9.8 m/s² changes by the same factor.",
    "Check with the Moon: 1/81 of the mass and 0.27 of the radius give a sixth of the weight.",
  ],
  say: {
    ask: "Saturn has 95 times the mass of the Earth. Why would you weigh hardly more there, at the top of its clouds?",
    points: ["More mass makes the pull 95 times as strong", "But Saturn is also about 9 times as wide", "So you're 9 times as far from its center, which makes the pull about 80 times weaker", "The two almost cancel"],
    model: "Its mass alone would make me 95 times as heavy. But Saturn is also about 9 times as wide as the Earth. So at the top of its clouds I'm 9 times as far from the center, and that makes the pull 81 times weaker. 95 divided by 81 isn't much more than 1, so I'd weigh hardly more than at home. How hard a world pulls on you depends on both how much mass it has and how close you can get to its center.",
  },
  step: "Work one through: your weight on Mars",
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE), W = r.int(9, 19) * 50;
    if (level === 1) {
      const byMass = r.chance(0.45), n = byMass ? r.pick([0.1, 0.2, 0.25, 0.5, 2, 3, 4, 5, 8]) : r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]), factor = byMass ? n : 1 / n ** 2, answer = W * factor, times = timesThe(n);
      return {
        question: `Imagine a planet that has ${byMass ? `the same radius as the Earth and ${times} its mass` : `the same mass as the Earth and ${times} its radius`}. ${who} weighs ${W} N on the Earth. How much would ${who} weigh there?`,
        right: { value: answer, why: byMass ? `At the same distance from the center, ${num(n)} times the mass pulls ${num(n)} times as hard: ${W} × ${num(n)} = ${num(answer)} N.` : `${who} would be ${num(n)} times as far from the center. The pull is divided by ${num(n)}² = ${num(n * n)}: ${num(answer)} N.` },
        wrong: byMass ? [
          { value: W * n * n, why: "The square goes with the distance. The pull is proportional to the mass itself.", mistake: "wrong-power", work: [`${W} × ${num(n)}² = ${num(W * n * n)} N`] },
          { value: W / n, why: "You divided. But more mass pulls harder, and less mass pulls more weakly.", mistake: "upside-down", work: [`${W} / ${num(n)} = ${num(W / n)} N`] },
          { value: W, why: `${who} would have the same mass there. But weight is the pull, and that changes with the mass of the planet.`, mistake: "one-of-two" },
        ] : [
          { value: W / n, why: "The pull goes with the square of the distance from the center, not in step with it.", mistake: "in-step", work: [`${W} / ${num(n)} = ${num(W / n)} N`] },
          { value: W * n * n, why: n < 1 ? "You made the pull weaker because the planet is smaller. But the mass is the same, and you'd be closer to the center." : "You made the pull stronger because the planet is larger. But the mass is the same, and you'd be farther from the center.", mistake: "smaller-weaker", work: [`${W} × ${num(n)}² = ${num(W * n * n)} N`] },
          { value: W, why: "It's true that the masses are the same. But the distance to the center isn't, and it counts too.", mistake: "one-of-two" },
        ],
        typed: { unit: "N", hint: byMass ? "Only one thing is different, the mass that pulls. What happens to the pull when that changes?" : "Only one thing is different, the distance to the center. What happens to the pull when that changes?" },
        solution: byMass ? ["The weight is G M m / R². Compare it with the weight on the Earth.", `G, m and R are the same. Only M is ${num(n)} times as large.`, `So the weight is ${num(n)} times as large: ${W} × ${num(n)} = ${num(answer)} N.`] : ["The weight is G M m / R². Compare it with the weight on the Earth.", `G, M and m are the same. Only R is ${num(n)} times as large, and R² is ${num(n)} × ${num(n)} = ${num(n * n)} times as large.`, `R² is on the bottom, so we divide: ${W} / ${num(n * n)} = ${num(answer)} N.`],
        sense: byMass ? `${num(n)} times the mass under your feet gives ${num(n)} times the weight.` : n < 1 ? `Closer to the center means heavier. That planet would have to be ${num(1 / n ** 3)} times as dense as ours, so it would be made of strange stuff.` : "Farther from the center means lighter, even though no mass is missing.",
        // Another way: thin shells. Half the pull through the same mass, seen as the fall in one second at that distance.
        proof: () => { const gm = 4 * Math.PI ** 2 * (byMass ? n : 1), R = byMass ? 1 : n, T = lap(R, gm), T0 = lap(1, 4 * Math.PI ** 2); return W * (R / T ** 2) * T0 ** 2; },
      };
    }
    const real = r.chance(level === 2 ? 0.75 : 0.5), [name, M, R] = real ? r.pick(WORLDS) : (["a rocky planet of another star", ...r.pick(FAR_WORLDS)] as const), f = M / R ** 2, there = real ? shortName(name) : "that planet", area2 = (sum: (q: number) => number) => say(written([R * R], sum)[0]);
    /** Compares two worlds by letting a probe circle just above the ground of each. */
    const compare = (m: number, q: number) => { const T = lap(q, SUN * m), T0 = lap(1, SUN); return (q / T ** 2) * T0 ** 2; };
    if (level === 2) return {
      question: `${capital(name)}${name.includes(",") ? "," : ""} has ${timesThe(M)} the mass of the Earth and ${timesThe(R)} its radius. ${who} weighs ${W} N on the Earth. How much would ${who} weigh there?`,
      right: { value: W * f, why: `The mass gives a factor of ${num(M)}, and the radius divides by ${num(R)}² = ${area2((q) => (W * M) / q)}. ${W} × ${num(M)} / ${area2((q) => (W * M) / q)} = ${num(W * f)} N.` },
      wrong: [
        { value: W * M, why: `You used only the mass. ${there.charAt(0).toUpperCase() + there.slice(1)} also has a different radius, so you'd be ${R < 1 ? "closer to" : "farther from"} its center.`, mistake: "one-of-two", work: [`${W} × ${num(M)} = ${num(W * M)} N`] },
        { value: (W * M) / R, why: "You used the radius without squaring it.", mistake: "in-step", work: [`${W} × ${num(M)} / ${num(R)} = ${num((W * M) / R)} N`] },
        { value: W * M * R * R, why: `You multiplied by the square of the radius. A ${R < 1 ? "smaller" : "larger"} radius puts you ${R < 1 ? "closer to the center, and that makes the pull stronger" : "farther from the center, and that makes the pull weaker"}.`, mistake: "smaller-weaker", work: [`${W} × ${num(M)} × ${area2((q) => W * M * q)} = ${num(W * M * R * R)} N`] },
        { value: W / R ** 2, why: "You used only the radius. The mass is different too.", mistake: "one-of-two", work: [`${W} / ${area2((q) => W / q)} = ${num(W / R ** 2)} N`] },
      ],
      typed: { unit: "N", hint: `Take the two changes one after the other. First the mass, ${num(M)} times. Then the distance from the center, ${num(R)} times.` },
      solution: ["The weight is G M m / R². G and the person's own mass are the same in both places, so we only have to compare M and R.", `The mass is ${num(M)} times the Earth's. That alone would give ${W} × ${num(M)} = ${num(W * M, 4)} N.`, `The ground is ${num(R)} times as far from the center, so we divide by ${num(R)}² = ${num(R * R, 4)}.`, `${num(W * M, 4)} / ${num(R * R, 4)} = ${num(W * f)} N.`],
      sense: `That's ${num(f)} times the weight on the Earth. ${f < 0.2 ? "You could jump several times as high there." : f < 0.85 ? "You'd feel light there, and heavy bags would be easy to carry." : f < 1.25 ? "That's not far from what we're used to." : "Climbing stairs would be hard work there."}`,
      proof: () => W * compare(M, R),
    };
    const kind = r.int(0, 2);
    if (kind === 0) {
      const h = r.pick([1.2, 1.5, 1.6, 1.8, 2, 2.5]), gw = g * f, t = Math.sqrt((2 * h) / gw), thing = r.pick(["a hammer", "a wrench", "a stone", "a glove", "a camera"]);
      return {
        question: `${capital(name)}${name.includes(",") ? "," : ""} has ${timesThe(M)} the mass of the Earth and ${timesThe(R)} its radius. ${who} drops ${thing} there from a height of ${h} m. How long does it take to land, if there's no air? On the Earth, falling objects gain 9.8 m/s every second.`,
        right: { value: t, why: `There, falling objects gain 9.8 × ${num(M)} / ${num(R)}² = ${num(gw)} m/s every second. From ${h} = ½ × ${num(gw)} × t² we get t = ${num(t)} s.` },
        wrong: [
          { value: Math.sqrt((2 * h) / 9.8), why: "That's the time on the Earth. The pull there is different.", mistake: "one-of-two", work: [`√(2 × ${h} / 9.8) = ${num(Math.sqrt((2 * h) / 9.8))} s`] },
          { value: gw, why: `${num(gw)} m/s² is how quickly things speed up there. You still have to get the time from that.`, mistake: "stopped-early", work: [`9.8 × ${num(M)} / ${area2((q) => (9.8 * M) / q)} = ${num(gw)}`] },
          { value: Math.sqrt((2 * h) / (g * M)), why: "You used only the mass. The radius is different too.", mistake: "one-of-two", work: [`9.8 × ${num(M)} = ${num(g * M)}`, `√(2 × ${h} / ${num(g * M)}) = ${num(Math.sqrt((2 * h) / (g * M)))} s`] },
          { value: (2 * h) / gw, why: "You still have to take the square root, because the distance goes with t².", mistake: "stopped-early", work: [`2 × ${h} / ${say(written([gw], (q) => (2 * h) / q)[0])} = ${num(round((2 * h) / gw))}`] },
        ],
        typed: { unit: "s", hint: "First find how quickly things speed up there, compared with 9.8 m/s². Then use h = ½ a t²." },
        solution: [`The pull on each kilogram is proportional to the mass and to 1 over the square of the radius: ${num(M)} / ${num(R)}² = ${num(f, 4)} of ours.`, `So falling objects there gain 9.8 × ${num(f, 4)} = ${num(gw)} m/s every second.`, `Something that speeds up steadily from rest goes ½ a t². So ${h} = ½ × ${num(gw)} × t², and t² = ${num((2 * h) / gw)}.`, `t = ${num(t)} s.`],
        sense: `On the Earth it takes ${num(Math.sqrt((2 * h) / 9.8), 2)} s. ${gw < 9.8 ? "With a weaker pull it should take longer." : "With a stronger pull it should be quicker."} It doesn't matter how heavy the object is.`,
        proof: () => { const down = -g * compare(M, R); return moving({ y: h }, () => [0, down], (b) => b.y <= 0, t / 1000).t; },
      };
    }
    if (kind === 1) {
      const there2 = round(W * f), share = there2 / W, answer = share * R * R, shown = (sum: (q: number) => number) => say(written([share], sum)[0]);
      return {
        question: `A probe finds that ${name}${name.includes(",") ? "," : ""} has ${num(R)} times the radius of the Earth. A robot that weighs ${W} N on the Earth weighs ${num(there2)} N there. How many times the mass of the Earth does ${there} have?`,
        right: { value: answer, why: `The weight is ${shown((q) => q * R * R)} times as large. Weight goes as M / R², so M is ${shown((q) => q * R * R)} × ${num(R)}² = ${num(answer)} times as large.` },
        wrong: [
          { value: there2 / W, why: `That would be right if the ground there were as far from the center as ours is. But the radius is ${num(R)} times ours.`, mistake: "one-of-two", work: [`${num(there2)} / ${W} = ${num(there2 / W)}`] },
          { value: there2 / W / R ** 2, why: `You divided by the square of the radius. Think it through: ${R < 1 ? "you'd be closer to the center there, so it takes even less mass to give this weight" : "you'd be farther from the center there, so it takes even more mass to give this weight"}.`, mistake: "smaller-weaker", work: [`${shown((q) => q / R ** 2)} / ${num(R)}² = ${num(round(share / R ** 2))}`] },
          { value: (there2 / W) * R, why: "You used the radius without squaring it.", mistake: "in-step", work: [`${shown((q) => q * R)} × ${num(R)} = ${num(round(share * R))}`] },
        ],
        typed: { unit: "times", hint: "Weight goes as M / R². You know how the weight and the radius compare, so solve for the mass." },
        solution: [`The weight there is ${num(there2)} / ${W} = ${num(there2 / W, 4)} times the weight here.`, `Weight goes as M / R², so M goes as the weight times R².`, `R² is ${num(R)} × ${num(R)} = ${num(R * R, 4)} times ours, so M is ${shown((q) => q * seen(R * R, 4))} × ${num(R * R, 4)} = ${num(answer)} times the mass of the Earth.`],
        sense: "This is how we weigh worlds that nobody can put on a scale: by what falls on them, or around them.",
        proof: () => solve((m) => W * compare(m, R) - there2, 1e-5, 100),
      };
    }
    const k = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1.5, 2, 2.5, 3]);
    return {
      question: `Imagine a ball made of the same stuff as the Earth, just as dense, with ${timesThe(k)} the Earth's radius. ${who} weighs ${W} N on the Earth. How much would ${who} weigh there?`,
      right: { value: W * k, why: `The mass is ${num(k)}³ = ${num(k ** 3)} times ours, and the distance divides by ${num(k)}² = ${num(k * k)}. That leaves a factor of ${num(k)}: ${num(W * k)} N.` },
      wrong: [
        { value: W * k ** 3, why: "You found the mass and stopped there. But the ground is also at a different distance from the center.", mistake: "one-of-two", work: [`${num(k)}³ = ${num(k ** 3, 4)}`, `${W} × ${num(k ** 3, 4)} = ${num(W * k ** 3)} N`] },
        { value: W / k ** 2, why: `You changed only the distance. A ${k < 1 ? "smaller" : "larger"} ball of the same stuff also has ${k < 1 ? "less" : "more"} mass.`, mistake: "one-of-two", work: [`${W} / ${num(k)}² = ${num(W / k ** 2)} N`] },
        { value: W, why: `The stuff is the same, but there's ${k < 1 ? "less" : "more"} of it, and the center is ${k < 1 ? "closer" : "farther away"}. The two changes don't cancel completely.`, mistake: "judged-too-soon" },
      ],
      typed: { unit: "N", hint: "The mass goes with the volume, so with the cube of the radius. Then divide by the square of the distance to the center." },
      solution: [`The volume of a ball goes with the cube of its radius. At the same density that gives ${num(k)} × ${num(k)} × ${num(k)} = ${num(k ** 3)} times the mass.`, `The ground is ${num(k)} times as far from the center, so the pull is divided by ${num(k)} × ${num(k)} = ${num(k * k)}.`, `Together that's ${num(k ** 3)} / ${num(k * k)} = ${num(k)}. Two of the three factors on top cancel, and one is left.`, `${W} × ${num(k)} = ${num(W * k)} N.`],
      sense: "So if balls are made of the same stuff, the larger one always pulls harder at its surface, in step with its radius.",
      proof: () => W * area((q) => 3 * q * q, 0, k, 2000) * (1 / (Math.hypot(k, 0) ** 2)),
    };
  },
};

const BIG_G = 6.67e-11;
/** 5570 is 5.57 and 3, for 5.57 × 10³. */
const split = (x: number): [number, number] => { const p = Math.floor(Math.log10(x) + 1e-9); return [round(x / 10 ** p, 4), p]; };
const ten = (p: number) => `10${raised(p)}`;

const lawWithNumbers: Idea = {
  id: "law-with-numbers", name: "The law with real numbers",
  spot: "The question gives you G, or asks for the mass of a whole world. The numbers have large powers of ten.",
  teach: [
    "The law F = G m₁ m₂ / r² is a recipe with four places to fill in. Try it on two people of 70 kg, one meter apart. 70 × 70 = 4,900, and 1 × 1 = 1. Then 4,900 × 6.67 × 10⁻¹¹ is 3.3 × 10⁻⁷ N. They do pull on each other, but with no more than the weight of a grain of sand.",
    "Now run it backward. Hold up 1 kg. The Earth pulls on it with 9.8 N. In the recipe, one mass is this 1 kg, the distance is the Earth's radius, and we know G. The only empty place is the mass of the Earth, so we can work it out: M = g R² / G. A falling stone alone only gives G × M, and Cavendish's lead balls gave G. It took both to weigh the Earth.",
    "You can weigh any world like this, as long as something falls on it or goes around it. On a circle each kilogram needs v² / r, and gravity gives G M / r². Set the two equal, and M = v² r / G.",
    "The powers of ten look scary, but they're the easy part. Do the digits first, then the powers on a line of their own: multiplying adds them, dividing subtracts them, and squaring doubles them.",
  ],
  see: {
    demo: { module: "orbit", params: { speed: 42.1, distance: 1, starMass: 1 }, sliders: ["starMass", "speed"] },
    guess: "Let's weigh a star by its planet. This planet moves at 42.1 km/s at 1 AU, and around a star like our Sun it would just barely get away. A circle at this distance around the Sun takes 29.8 km/s. How heavy does the star have to be to hold this planet on a circle? Guess, then move the star's mass.",
    saw: "It takes two Suns. M goes with v² r, the distance is the same, and (42.1 / 29.8)² is 2.0. That's how we find the masses of real stars. Nobody weighs the star, we just watch how fast something goes around it.",
  },
  plan: [
    "Turn everything into meters, kilograms and seconds. Distances go from center to center.",
    "Do you need a force or a mass? For a mass, write down what each kilogram really gets: g at the ground, or v² / r in orbit. Set it equal to G M / r².",
    "Solve for the unknown with letters first, and put in the numbers last.",
    "Digits on one line, powers of ten on another. Squaring a distance also doubles its power of ten.",
    "Compare with something you know. The Earth's mass is 6 × 10²⁴ kg.",
  ],
  say: {
    ask: "How can anybody know how heavy the Earth is? You can't put it on a scale.",
    points: ["The Earth pulls each kilogram at the ground with 9.8 N", "The law says that's G M / R²", "We know R from surveying the Earth", "G was measured with lead balls whose mass was known", "Then only M is left to find"],
    model: "You weigh it by what it does. The Earth pulls on every kilogram at the ground with 9.8 N, and the law says that this pull is G times the Earth's mass divided by its radius squared. People had known the radius for a long time. The missing piece was G, and Cavendish found it by measuring the tiny pull between lead balls whose mass he knew. After that only one unknown was left, the mass of the Earth.",
  },
  step: "Weighing the Earth in a shed",
  make: (r, level): Made | null => {
    if (level === 1) {
      const [one, two, m1s, m2s, ds] = r.pick([["person", "person", [50, 60, 70, 80, 90], [50, 60, 70, 80, 90], [0.5, 1.5, 2, 3]], ["car", "car", [1000, 1200, 1500, 1800], [1000, 1200, 1500, 2000], [2, 3, 4, 5]], ["ship", "ship", [2e7, 5e7, 8e7, 1e8], [2e7, 4e7, 6e7], [100, 200, 300, 500]], ["elephant", "elephant", [3000, 4000, 5000], [4000, 5000, 6000], [3, 4, 5]], ["large lead ball", "small lead ball", [150, 158, 200], [0.5, 0.73, 1], [0.2, 0.23, 0.3]], ["loaded truck", "person", [10000, 20000, 30000], [60, 70, 80], [2, 3, 4]], ["bowling ball", "bowling ball", [5, 6, 7], [5, 6, 7], [0.25, 0.3, 0.4]]] as const);
      const m1 = r.pick(m1s), m2 = r.pick(m2s), d = r.pick(ds), F = (BIG_G * m1 * m2) / d ** 2, p = F < 0.01 ? split(F)[1] : 0, scale = 10 ** p, product = m1 * m2, each = product / d ** 2, quotient = each > 1000 && each < 1e6 ? num(Math.round(each)) : say(written([each], (q) => q * BIG_G)[0]), typed = r.chance(0.5), off = r.pick([1e3, 1e-3]), show = (x: number) => ({ text: `${x < 0.01 ? `${split(round(x))[0]} × ${ten(split(round(x))[1])}` : num(x)} N`, value: typed ? x / scale : x });
      const second = one === two ? `another ${two} of ${num(m2)} kg` : `a ${two} of ${num(m2)} kg`, article = one === "elephant" ? "An" : "A";
      /** The same force in the unit of the box, when that is another power of ten. */
      const inBox = (x: number) => (typed && p !== 0 && split(x)[1] !== p ? `, or ${num(x / scale)} × ${ten(p)} N` : "");
      return {
        question: `${article} ${one} of ${num(m1)} kg and ${second} are ${num(d)} m apart, from center to center. How hard does gravity pull them toward each other? G = 6.67 × 10⁻¹¹ N m² / kg².`,
        right: { ...show(F), why: `6.67 × 10⁻¹¹ × ${num(m1)} × ${num(m2)} / ${num(d)}² = ${num(F)} N.` },
        wrong: [
          { ...show((BIG_G * product) / d), why: "You used the distance without squaring it.", mistake: "in-step", work: [`6.67 × 10⁻¹¹ × ${num(product)} / ${num(d)} = ${num((BIG_G * product) / d)} N${inBox((BIG_G * product) / d)}`] },
          ...(typed ? [{ ...show((BIG_G * product) / (2 * d)), why: `You doubled the distance. Squaring means multiplying it by itself: ${num(d)} × ${num(d)} = ${num(d * d)}.`, mistake: "wrong-power", work: [`2 × ${num(d)} = ${num(2 * d)}`, `6.67 × 10⁻¹¹ × ${num(product)} / ${num(2 * d)} = ${num((BIG_G * product) / (2 * d))} N${inBox((BIG_G * product) / (2 * d))}`] }] : []),
          ...r.shuffle([
            { ...show(BIG_G * product * d * d), why: `You multiplied by the square of the distance. Then objects far apart would pull hardest.`, mistake: "upside-down", work: [`6.67 × 10⁻¹¹ × ${num(product)} × ${num(d * d)} = ${num(BIG_G * product * d * d)} N${inBox(BIG_G * product * d * d)}`] },
            ...(typed ? [] : [{ ...show(F * off), why: "The digits are right, but a power of ten got lost along the way.", mistake: "power-of-ten", work: [off > 1 ? "10⁻¹¹ was taken for 10⁻⁸" : "10⁻¹¹ was taken for 10⁻¹⁴"] }]),
            ...(typed ? [] : [{ ...show((BIG_G * m1) / d ** 2), why: `You only used the ${num(m1)} kg. Both masses count, because each one pulls on the other.`, mistake: "one-of-two", work: [`6.67 × 10⁻¹¹ × ${num(m1)} / ${num(d)}² = ${num((BIG_G * m1) / d ** 2)}`] }]),
          ]),
        ],
        ...(typed && { typed: { unit: p === 0 ? "N" : `× ${ten(p)} N`, hint: "F = G m₁ m₂ / r². Multiply the two masses, divide by the distance squared, and then bring in G." } }),
        solution: ["The law is F = G m₁ m₂ / r².", `The masses: ${num(m1)} × ${num(m2)} = ${num(product)}. The distance squared: ${num(d)}² = ${num(d * d)}.`, `${num(product)} / ${num(d * d)} = ${quotient}.`, `${quotient} × 6.67 × 10⁻¹¹ = ${num(F)} N.`],
        sense: F < 2e-5 ? "A mosquito weighs about 2 × 10⁻⁵ N, so this pull is less than the weight of a mosquito. No wonder nobody notices it." : `That's the weight of ${F < 0.1 ? `${num((F / g) * 1e6, 2)} milligrams` : F < g ? `${num((F / g) * 1000, 2)} grams` : `${num(F / g, 2)} kg`}. For objects this size, nobody would notice it.`,
        // Another way: cut the heavier one into kilograms and compare each with the pull of the whole Earth.
        proof: () => { const earth = (g * 6.37e6 ** 2) / BIG_G; let sum = 0; for (let i = 0; i < 1000; i++) sum += (m1 / 1000 / earth) * g * m2 * (6.37e6 / d) ** 2; return typed ? sum / scale : sum; },
      };
    }
    if (level === 2) {
      const [name, , , gw, R6] = r.pick(WORLDS), there = shortName(name), way = r.int(0, 2), secs = r.pick([2, 3, 4]), fallen = way === 0 ? 0 : way === 1 ? round(gw / 2, 4) : round((gw * secs * secs) / 2), used = way === 0 ? gw : way === 1 ? 2 * fallen : round((2 * fallen) / secs ** 2);
      const M = (used * (R6 * 1e6) ** 2) / BIG_G, [, p] = split(M), scale = 10 ** p, digits = (used * R6 * R6) / 6.67;
      const given = way === 0 ? `falling objects gain ${gw} m/s every second` : way === 1 ? `a stone falls ${num(fallen, 4)} m in the first second after you drop it` : `a stone falls ${num(fallen)} m in the first ${secs} seconds after you drop it`;
      const inBox = (d: number) => `${num(d)} × 10²³ kg${p === 23 ? "" : `, or ${num(d * 10 ** (23 - p))} × ${ten(p)} kg`}`;
      return {
        question: `On ${name}${name.includes(",") ? "," : ""} ${given}. ${way > 0 && /^(Venus|Titan|Mars)/.test(name) ? "Ignore the air. " : ""}The radius there is ${num(R6, 4)} × 10⁶ m. With G = 6.67 × 10⁻¹¹, what is the mass of ${there}, in units of ${ten(p)} kg?`,
        right: { value: M / scale, why: `M = g R² / G = ${num(used)} × (${num(R6, 4)} × 10⁶)² / (6.67 × 10⁻¹¹) = ${num(M)} kg.` },
        wrong: [
          { value: (used * R6 * 1e12) / 6.67e-11 / scale, why: "You squared the power of ten, but not the digits in front of it.", mistake: "in-step", work: [`${num(used)} × ${num(R6, 4)} / 6.67 = ${num((used * R6) / 6.67)}`, inBox((used * R6) / 6.67)] },
          ...(way === 0 ? [] : [{ value: ((fallen * (R6 * 1e6) ** 2) / BIG_G) / scale, why: `You used the distance fallen in place of g. A stone that speeds up steadily from rest goes ½ g t², so g is ${num(used)} m/s².`, mistake: "stopped-early", work: [`g = ${num(fallen, 4)}`, `${num(fallen, 4)} × ${num(R6, 4)}² / 6.67 = ${num((fallen * R6 * R6) / 6.67)}`, inBox((fallen * R6 * R6) / 6.67)] }]),
          { value: (9.8 * (R6 * 1e6) ** 2) / BIG_G / scale, why: `You used the Earth's 9.8 m/s². Things fall differently on ${there}, and that's exactly what tells you its mass.`, mistake: "outside-its-rule", work: [`9.8 × ${num(R6, 4)}² / 6.67 = ${num((9.8 * R6 * R6) / 6.67)}`, inBox((9.8 * R6 * R6) / 6.67)] },
          { value: (used * R6 * R6 * 6.67 * 1e23) / scale, why: "You multiplied by G. But G is on the same side as the mass, G M = g R², so you have to divide by it.", mistake: "upside-down", work: [`${num(used)} × ${say(written([R6 * R6], (q) => used * q * 6.67, 3, 4)[0])} × 6.67 = ${num(used * R6 * R6 * 6.67)}`, inBox(used * R6 * R6 * 6.67)] },
        ],
        typed: { unit: `× ${ten(p)} kg`, hint: `${way === 0 ? "" : "First find g from h = ½ g t². Then "}g = G M / R² gives M = g R² / G. Do the digits and the powers of ten separately.` },
        solution: [
          ...(way === 0 ? [] : [`From rest a stone falls ½ g t². So g = 2 × ${num(fallen, 4)}${way === 1 ? "" : ` / ${secs}²`} = ${num(used)} m/s².`]),
          "Each kilogram at the ground is pulled with G M / R², and that's g. So M = g R² / G.",
          `The digits: ${num(R6, 4)}² = ${say(written([R6 * R6], (q) => (used * q) / 6.67, 4, 4)[0])}, and ${num(used)} × ${say(written([R6 * R6], (q) => (used * q) / 6.67, 4, 4)[0])} / 6.67 = ${num(digits, 4)}.`,
          "The powers of ten: 10⁶ squared is 10¹², and dividing by 10⁻¹¹ makes it 10²³.",
          `Together that's ${digits >= 1 && digits < 10 ? "" : `${num(digits, 4)} × 10²³ kg, or `}${num(M)} kg.`,
        ],
        sense: `The Earth's mass is 5.96 × 10²⁴ kg, ${num(5.96e24 / M, 2)} times as much.`,
        // Another way: compare with the Earth, whose mass is known, by letting a probe circle low around both.
        proof: () => { const R = R6 * 1e6, T = lap(R, used * R * R); return (4 * Math.PI ** 2 * R ** 3) / (T * T) / BIG_G / scale; },
      };
    }
    if (r.chance(0.7)) {
      const [moon, center, km, v] = r.pick([...ORBITS, ["The Moon", "the Earth", 384000, 1.02], ["Ganymede", "Jupiter", 1070000, 10.9], ["Rhea", "Saturn", 527000, 8.48], ["Titania", "Uranus", 436000, 3.64], ["Oberon", "Uranus", 584000, 3.15]] as [string, string, number, number][]);
      const d = km * 1000, seconds = (2 * Math.PI * d) / (v * 1000), byTime = r.chance(0.4), [size, name] = seconds < 18000 ? [60, "minutes"] : seconds < 360000 ? [3600, "hours"] : [86400, "days"], shown = round(seconds / size, 4);
      const speed = byTime ? (2 * Math.PI * d) / (shown * size) : v * 1000, M = (speed ** 2 * d) / BIG_G, [, p] = split(M), scale = 10 ** p, [vd, vp] = split(speed), [rd, rp] = split(d), digits = (vd * vd * rd) / 6.67, all = 2 * vp + rp + 11;
      const inBox = (x: number) => `${num(x)} × ${ten(all)} kg${p === all ? "" : `, or ${num(x * 10 ** (all - p))} × ${ten(p)} kg`}`;
      return {
        question: `${moon} circles ${center} ${byTime ? `once in ${num(shown, 4)} ${name}` : `at ${num(v)} km/s`}, ${num(d)} m from its center. What is the mass of ${center}, in units of ${ten(p)} kg? G = 6.67 × 10⁻¹¹ N m² / kg².`,
        right: { value: M / scale, why: `The circle takes v² / r for each kilogram, and gravity gives G M / r². So M = v² r / G = ${num(M)} kg${byTime ? `, with v = ${num(speed, 4)} m/s` : ""}.` },
        wrong: [
          { value: (vd * rd * 10 ** (2 * vp + rp)) / BIG_G / scale, why: "You have to square the speed, its digits as well as its power of ten.", mistake: "in-step", work: [`${num(vd, 4)} × ${num(rd, 4)} / 6.67 = ${num((vd * rd) / 6.67)}`, inBox((vd * rd) / 6.67)] },
          { value: (vd * vd * rd * rd * 10 ** (2 * vp + rp)) / BIG_G / scale, why: "You squared the distance. In M = v² r / G one r cancels, because the pull has r² on the bottom and v² / r has one r there too.", mistake: "wrong-power", work: [`${num(vd, 4)}² × ${num(rd, 4)}² / 6.67 = ${num((vd * vd * rd * rd) / 6.67)}`, inBox((vd * vd * rd * rd) / 6.67)] },
          { value: (M * 6.67) / scale, why: "You still have to divide by the 6.67 of G. Without that you have v² r, which is G × M. Divide by all of G, digits and power of ten.", mistake: "stopped-early", work: [`${num(vd, 4)}² × ${num(rd, 4)} = ${num(vd * vd * rd)}`, inBox(vd * vd * rd)] },
          { value: (M * 6.67 ** 2) / scale, why: "You multiplied by G. But it's on the same side as the mass, G M = v² r, so you have to divide by it.", mistake: "upside-down", work: [`${num(vd, 4)}² × ${num(rd, 4)} × 6.67 = ${num(vd * vd * rd * 6.67)}`, inBox(vd * vd * rd * 6.67)] },
        ],
        typed: { unit: `× ${ten(p)} kg`, hint: `${byTime ? "The speed is the length of the path, 2π r, divided by the time in seconds. " : ""}The circle takes v² / r, and gravity gives G M / r². Set them equal and solve for M.` },
        solution: [
          ...(byTime ? [`The path is 2π × ${num(d)} = ${num(2 * Math.PI * d, 4)} m long, and the time is ${num(shown * size, 4)} seconds. So v = ${num(speed, 4)} m/s.`] : [`In meters per second, v = ${num(speed)}.`]),
          "To stay on its circle, each kilogram needs v² / r. Gravity gives G M / r².",
          "Set them equal. One r cancels: v² = G M / r, so M = v² r / G.",
          `The digits: ${num(vd, 4)}² × ${num(rd, 4)} / 6.67 = ${num(digits, 4)}. The powers: 10${raised(vp)} squared, times 10${raised(rp)}, divided by 10⁻¹¹, is ${ten(all)}.`,
          `So M = ${digits >= 1 && digits < 10 ? "" : `${num(digits, 4)} × ${ten(all)} kg, or `}${num(M)} kg.`,
        ],
        sense: center === "the Earth" ? "That's the same as you get from a stone falling at the ground. Two quite different methods give one mass." : `The Earth's mass is 6 × 10²⁴ kg. ${M > 6e24 ? `So this is about ${num(M / 5.96e24, 2)} Earths.` : `So the Earth is about ${num(5.96e24 / M, 2)} times as heavy.`}`,
        // Another way: let something fall around it in small steps, and look for the mass that makes the time fit.
        proof: () => { const time = (2 * Math.PI * d) / speed; return solve((m) => time - lap(d, BIG_G * m * scale), 0.3, 30); },
      };
    }
    const [name, , , gw, R6] = r.pick(WORLDS), R = R6 * 1e6, M = (gw * R * R) / BIG_G, volume = (4 / 3) * Math.PI * R ** 3, density = M / volume, inTimes = r.chance(0.5), unit = inTimes ? "times" : "kg", scale = inTimes ? 1000 : 1, over = (a: number, b: number) => { const [x, y] = written([a, b], (p, q) => p / q); return `${say(x)} / ${say(y).includes("×") ? `(${say(y)})` : say(y)} = ${num(a / b)}`; }, [stuff, room] = written([M, volume], (p, q) => p / q), water = (kg: number) => (inTimes ? `, or ${num(kg / 1000)} times water` : "");
    return {
      question: `On ${name}${name.includes(",") ? "," : ""} falling objects gain ${gw} m/s every second. Its radius is ${num(R6, 4)} × 10⁶ m, and G = 6.67 × 10⁻¹¹. ${inTimes ? "On average, how many times as dense as water is it? A cubic meter of water has a mass of 1,000 kg." : "How many kilograms does a cubic meter of it have on average?"}`,
      right: { value: density / scale, why: `Its mass is g R² / G = ${num(M)} kg and its volume is (4/3) π R³ = ${num(volume)} m³. That makes ${num(density)} kg in each cubic meter.` },
      wrong: [
        { value: M / R ** 3 / scale, why: "You used R³ for the volume, but that's a cube. A ball of radius R has (4/3) π R³, which is 4.19 times as much.", mistake: "one-of-two", work: [`${over(M, R ** 3)} kg${water(M / R ** 3)}`] },
        { value: (density * 9.8) / gw / scale, why: "You used the Earth's 9.8 m/s². This world's pull has a different strength.", mistake: "outside-its-rule", work: [`9.8 × R² / G = ${num((9.8 * R * R) / BIG_G)} kg`, `Divided by the volume, ${num((density * 9.8) / gw)} kg${water((density * 9.8) / gw)}`] },
        { value: M / (4 * Math.PI * R * R) / scale, why: "You divided by 4π R², which is the surface of the ball. Its volume is (4/3) π R³.", mistake: "wrong-power", work: [`4π × (${num(R, 4)})² = ${num(4 * Math.PI * R * R)}`, `${over(M, 4 * Math.PI * R * R)}${water(M / (4 * Math.PI * R * R))}`] },
      ],
      typed: { unit, hint: "This takes two steps. First get the mass from g = G M / R². Then divide by the volume of a ball, (4/3) π R³." },
      solution: [`First the mass. Since g = G M / R², M = g R² / G = ${num(gw)} × (${num(R, 4)})² / (6.67 × 10⁻¹¹) = ${say(stuff)} kg.`, `Then the volume of the ball: (4/3) π × (${num(R, 4)})³ = ${say(room)} m³.`, `${over(M, volume)} kg in each cubic meter.${inTimes ? ` That's ${num(density / 1000)} times as much as water.` : ""}`],
      sense: density < 2700 ? "Ordinary rock has about 2,700 kg in a cubic meter, and water ice has 920. So this world must be partly ice." : density < 4200 ? "Ordinary rock has about 2,700 kg in a cubic meter. Squeezed deep inside a world it gets denser, so this one is mostly rock." : "Ordinary rock has about 2,700 kg in a cubic meter. So there must be a lot of iron deep inside, as in the Earth.",
      // Another way: a probe that circles low needs a time that depends on the density alone.
      proof: () => { const T = lap(R, gw * R * R); return (3 * Math.PI) / (BIG_G * T * T) / scale; },
    };
  },
};

const whatWouldFollow: Idea = {
  id: "what-would-follow", name: "Follow an idea to what you'd see", concept: true,
  spot: "The question begins with \"suppose\", or asks why an idea fails, or what decides between two explanations.",
  teach: [
    "Somebody tells you that a cat lives in the empty house next door. You've never seen it, but you can still ask what else would have to be true. There'd be hairs on the step, and milk left out at night would be gone in the morning. So you put out some milk and look. We do the same with ideas about gravity. We don't ask whether an idea sounds likely, but what would have to happen if it were true.",
    "Take the strange coincidence that a kilogram of gold and a kilogram of wood are pulled equally hard, so they fall alike and swing alike. Suppose gold were pulled 1 part in 100 harder. Each of its swings would be about half a part in 100 shorter, and after 100 swings the two pendulums would be half a swing apart. Anybody could see that, and nobody ever has.",
    "Look at what else an idea brings along. The rain of particles was invented to explain why gravity fades with the square of the distance, and it does explain that. But it also brings a wind from ahead that would slow the Earth down. Nobody asked for that, and it's what sinks the idea.",
    "When a calculation fails, either the law is wrong or something is missing from the list of what's out there. With Uranus the list was missing a planet, Neptune. With Mercury it was the law, and Einstein had to improve it. Both times a new prediction decided.",
  ],
  see: {
    demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 5, gravity: 9.81 }, sliders: ["mass", "gravity"] },
    guess: "In our world the mass makes no difference to a pendulum. Try it. Now pretend that each kilogram of gold is pulled a tenth harder. For a gold ball it would be as if gravity were 10.79. How much sooner would its swing be over: a tenth, or less?",
    saw: "One swing takes 2.01 s at 9.81 and 1.91 s at 10.79. That's about 5 parts in 100 less, because the time goes with a square root. It looks small, but after ten swings the gold ball would be half a swing ahead, and nobody could miss that.",
  },
  plan: [
    "Say the idea in one sentence that begins with \"if\".",
    "Follow it step by step to something you can see or measure. How large would it be?",
    "Ask what else it brings along besides what it was invented for.",
    "Compare with the world. If something has to happen and doesn't, the idea is out, no matter how good it sounds.",
    "If a calculation fails, ask both: is something missing from the list, or is the law itself off?",
  ],
  say: {
    ask: "Nobody has ever seen the particles in the rain idea. Why isn't that what sinks it?",
    points: ["Many true ideas began with things nobody could see, like atoms", "An idea is judged by what it makes happen", "The rain would hit the moving Earth harder from ahead", "The Earth would be slowed down, and it isn't"],
    model: "Atoms were a good idea long before anybody could see one, so not being seen doesn't disprove something. You test an idea by what has to follow from it. If particles rained on the Earth from all sides, the moving Earth would run into more of them in front than behind. It would slow down, and it would have spiraled into the Sun long ago. But it's been going around for over 4 billion years, and that's what sinks the idea.",
  },
  step: "But what is it?",
  before: { lesson: "what-physics-is-about", what: "how we guess the rules of nature and then test them, and why the experiment decides" },
  make: fromCases({
    1: [
      (r) => {
        const [idea, test, how, empty, unseen] = r.pick([
          ["Airplanes stay up because gravity ends above the clouds.", "A cup let go in the cabin would float in the air", "Everyone who has dropped something on a flight knows that it falls, so the idea is out.", "Airplanes really do stay up", "Nobody has seen the place where gravity ends"],
          ["Things fall because the air presses them down.", "On the Moon, without air, nothing would fall", "Astronauts dropped things there, and they fell, so the idea is out.", "Things on the ground stay where they are", "Nobody can see the air press"],
          ["A planet stops unless something pushes it along.", "A probe would soon stop with its engine off", "Probes have coasted for decades with their engines off, so the idea is out.", "The planets do keep moving on their paths", "Nobody has seen what pushes the planets"],
          ["A magnet inside the Earth pulls everything down.", "Iron would fall faster than wood of the same shape", "Without air both fall alike, so the idea is out.", "Everything falls down and nothing falls up", "Nobody has been to the center of the Earth to look"],
        ] as const);
        return {
          question: `A friend says: "${idea}" You want to test this. Which of these can decide it, because it has to be true if your friend is right but not if your friend is wrong?`,
          right: [test, `This follows from your friend's idea, but not from the law of gravity. ${how}`],
          wrong: [[empty, "That's true, but it's true either way. Something that both sides expect decides nothing.", "judged-too-soon"], [unseen, "That doesn't count for or against it. Plenty of true things went unseen for a long time.", "judged-too-soon"]],
          solution: ["Take the idea seriously and ask what it would make happen.", "Look for something that would be different without the idea, because only that can decide.", `In this case: ${test.charAt(0).toLowerCase() + test.slice(1)}. ${how}`],
          sense: "A test that comes out the same either way isn't a test.",
          because: "Make a small table with two columns, \"friend is right\" and \"friend is wrong\". This is the only line where the two columns differ.",
        };
      },
      (r) => {
        const [heavy, light, k] = r.pick([["a lead ball", "a wooden ball of the same size", 16], ["a full bottle", "an empty bottle", 3], ["a gold ring", "an aluminum ring of the same size", 7], ["an iron ball", "a glass ball of the same size", 3]] as const);
        return {
          question: `In a pipe without air you let ${heavy} and ${light} fall side by side. Gravity pulls ${k} times as hard on the first one, and yet they land together. Why?`,
          right: [`The first one is also ${k} times as hard to get moving`, "The pull and the resistance to moving are both proportional to the mass, so they cancel."],
          wrong: [["The first one does fall faster, but too little to see", "People have tested this to a few parts in 10¹⁵, a 1 with 15 zeros, and nobody has ever found a difference.", "heavier-faster"], ["Nothing has weight without air, so both fall alike", "Weight doesn't come from air. In the pipe both are pulled just as hard as outside.", "gravity-ends"]],
          solution: [`The pull on the first one is ${k} times as strong.`, `It also has ${k} times the mass, so it takes ${k} times the force to speed it up the same way.`, `${k} / ${k} = 1. Each kilogram gets the same pull in both, so both speed up alike.`],
          sense: "In air a feather sinks slowly, but that's because of the air, not gravity.",
          because: `Think of the first one as ${k} small pieces that each weigh as much as the second. Each piece falls like the second one, so they all stay together.`,
        };
      },
      (r) => {
        const [thing, medium] = r.pick([["The Earth, moving at 30 km/s", "tiny particles that fly through space equally in all directions"], ["A cyclist, riding fast", "a cloud of gnats hovering in the air"], ["A comet, moving at 40 km/s", "fine dust floating at rest in space"], ["A car on the highway", "snowflakes hanging almost still in the air"], ["The Moon, moving at 1 km/s", "tiny particles that fly through space equally in all directions"]] as const);
        return {
          question: `${thing}${thing.includes(",") ? "," : ""} goes through ${medium}. Which side takes most of the hits?`,
          right: ["The front, so it gets slowed down", "It runs into what's ahead of it and away from what's behind it."],
          wrong: [["All sides equally, front and back", "That would be true if it stood still. Its own motion changes how many it meets and how hard they hit.", "one-of-two"], ["The back, so it gets pushed along", "Anything coming from behind has to catch up first, so it hits less often and more softly.", "judged-too-soon"]],
          solution: ["Look at it from the point of view of the moving object. Everything around it has an extra motion toward it, from ahead.", "So it gets more hits from the front, and harder ones.", "The hits from the front and from behind don't balance, and what's left over slows it down."],
          sense: "This is what sinks the idea that gravity is a rain of particles, because the planets would be slowed down.",
          because: "Think of the extreme case. If it moves faster than the particles, none of them can catch it from behind at all, and all the hits come from the front.",
        };
      },
    ],
    2: [
      (r) => {
        const [one, two] = r.pick([["copper", "aluminum"], ["silver", "glass"], ["lead", "wood"], ["platinum", "titanium"], ["iron", "ice"]] as const), n = r.pick([50, 100, 200]);
        return {
          question: `Suppose gravity pulled each kilogram of ${one} ${n === 50 ? "2 parts" : n === 100 ? "1 part" : "half a part"} in 100 harder than each kilogram of ${two}. ${capital(some(one))} ball and one of ${two}, the same size, hang on strings of the same length, without air, and are let go together. What happens?`,
          right: [`The ${one} ball swings a little faster, and they slowly get out of step`, "It's pulled back a little harder for its inertia. After many swings even a small difference shows."],
          wrong: [["Nothing. Only the length of the string matters", "That rule only holds because gravity pulls equally on every kilogram, and the question has just taken that away.", "outside-its-rule"], [`The ${one} ball runs ahead, as it does in the real world, because it's heavier`, "In the real world the heavier ball is also harder to move, and strings of the same length keep the same time.", "heavier-faster"]],
          solution: ["The time of a swing depends on the length and on how hard each kilogram is pulled back.", `The lengths are equal. But we're supposing that a kilogram of ${one} is pulled harder.`, `So the ${one} ball comes back a little sooner each time. The time is shorter by half the percentage that the pull is larger, so after ${n} swings it's half a swing ahead.`],
          sense: "Newton did this experiment with many materials. They all stayed in step, so the pull is the same to better than 1 part in 1,000.",
          because: "Take it to the extreme. If the pull on one of them were four times as strong, its swing would take half the time. So if the pull is a little stronger, the swing has to be a little faster.",
        };
      },
      (r) => {
        const [place, k] = r.pick([["the Moon, 60 Earth radii away", 60], ["a probe 20 Earth radii away", 20], ["a rock 50 Earth radii away", 50], ["a satellite 10 Earth radii away", 10], ["a probe 30 Earth radii away", 30]] as const), step = num(4900 / k), square = num(4900 / k ** 2);
        return {
          question: `Suppose gravity faded in step with the distance and not with its square, so twice as far would mean half as strong. An apple at the ground falls 4.9 m in its first second. How far would ${place}, counted from the center, fall toward the Earth in a second?`,
          right: [`${step} mm`, `The pull would be ${k} times weaker, not ${num(k * k)} times. 4,900 / ${k} = ${step}.`],
          wrong: [[`${square} mm`, "That's what happens in the real world, with the square. Here we're supposing a different rule, so we have to follow it.", "outside-its-rule", [`4,900 / ${k}² = ${square}`]], ["4,900 mm, as at the ground", "Under this rule the pull fades with distance too, just more slowly.", "one-of-two"]],
          solution: ["Take the supposed rule at its word: the pull gets weaker by the same factor as the distance grows.", `It's ${k} times as far from the center as the apple, so the pull would be ${k} times weaker and the fall ${k} times smaller.`, `4.9 m is 4,900 mm, and 4,900 / ${k} = ${step} mm.`],
          sense: `Measurements say something else. The real Moon falls 1.4 mm in a second, and with this rule it would have to fall 82 mm. A single number can rule out a law.`,
          because: `${k} of these falls laid end to end make ${num((4900 / k) * k)} mm, the fall of the apple. That's what "${k} times weaker" means.`,
        };
      },
      (r) => {
        const [fact, idea, right] = r.pick([["A distant planet strays from the path that was calculated for it", "an unseen planet is tugging on it", "Work out where this planet must be, and look there"], ["A star wobbles back and forth a little, with nothing visible beside it", "an unseen planet is going around it", "Work out where this planet must be, and look there"], ["A comet comes back a few weeks later than calculated", "Jupiter tugged on it when it passed by", "Work out the delay that Jupiter must have caused"], ["A probe near an asteroid drifts off its path", "the asteroid has an unseen little moon", "Work out where this moon must be, and look there"]] as const);
        return {
          question: `${fact}. Somebody suggests that ${idea}. What's the best next step?`,
          right: [right, "An idea becomes useful when it says what we should find, because then we can compare that with what's really there."],
          wrong: [["Give up the law of gravity, because it failed", "Maybe the law is wrong. But check the list first, because there may be something out there that nobody has counted.", "judged-too-soon"], ["Accept it, because it would explain what we saw", "It was made up to explain exactly that. It has to say something new that turns out to be true.", "judged-too-soon"]],
          solution: ["When a calculation doesn't fit, either the law is off or something is missing from the list.", "The idea says what's missing. It fits what was seen, but it was invented for that, so this isn't a test.", "So follow it further, to something nobody has looked at yet. Then look."],
          sense: "In 1846 this is how Neptune was found, and it took less than an hour at the telescope.",
          because: "Many different unseen things could explain one stray path. Only another prediction, one that could fail, can tell them apart.",
        };
      },
      (r) => {
        const [when, body, gone] = r.pick([["During an eclipse of the Moon, the Earth is exactly between the Sun and the Moon", "the Moon", "the Earth"], ["During an eclipse of the Sun, the Moon is exactly between the Sun and a part of the Earth", "that part of the Earth", "the Moon"]] as const);
        return {
          question: `${when}. Suppose gravity could be blocked like light. What would happen?`,
          right: [`The Sun wouldn't pull on ${body} for that time`, "That's what blocking would mean. Sensitive instruments would show a jolt, and measurements like that have been made. There's no jolt."],
          wrong: [["Nothing, because gravity can't be blocked", "That's true in the real world. But the question asks what would happen if it could, and that's how we find out that it can't.", "outside-its-rule"], [`${capital(body)} would stop moving until the eclipse is over`, "Without the Sun's pull it would keep going in a straight line. Taking away a force doesn't stop a motion.", "forward-push"]],
          solution: [`Light from the Sun doesn't reach ${body} then, because ${gone} is in the way.`, `If gravity were blocked in the same way, the Sun's pull on ${body} would be gone for that time.`, "Its path would no longer bend toward the Sun, and that would show up as a small jolt in precise measurements.", "People have looked, and nothing like that happens. So bodies don't block gravity."],
          sense: "The whole Earth is between you and the Sun every night, and your weight doesn't jump at sunset.",
          because: gone === "the Moon" ? "The Sun pulls on each kilogram here with about 6 parts in 10,000 of its weight. The best instruments notice a change of 1 part in a billion, so they couldn't miss it." : "Laser light bounced off mirrors on the Moon measures its distance to a few centimeters or better. Without the Sun's pull for even an hour, the Moon would end up many kilometers off its path.",
        };
      },
    ],
    3: [
      () => ({
        question: "Somebody wants to save the rain of particles. They say the particles are so enormously fast that the Earth's 30 km/s makes no difference, so there's no drag worth mentioning. What else would still follow from the idea?",
        right: ["The Earth would get enormously hot from the particles it stops", "To cast a shadow, a body has to stop particles. Then their energy of motion stays in it as heat."],
        wrong: [["Nothing else. With this change the idea is saved", "One bad consequence is fixed, but there may be others. An idea has to survive all of them.", "judged-too-soon"], ["The pull would no longer fade with the square of the distance", "At twice the distance, the shadow of a body still covers a quarter as much of the sky. That part works as before.", "judged-too-soon"]],
        solution: ["The idea needs shadows, and a body only casts a shadow if it stops some of the particles.", "A stopped particle gives up its energy of motion, which turns into heat. The faster the particles, the more heat.", "If you work out the numbers, the Earth would melt in no time. It doesn't, so the idea fails again."],
        sense: "People noticed this in the 1800s, after they had learned that energy is never lost.",
        because: "If the particles bounced off without losing energy, there would be no heat. But then the ones that bounce off would fill in the shadow, and the pull would be gone.",
      }),
      (r) => {
        const [heavy, light] = r.pick([["lead", "wooden"], ["gold", "glass"], ["iron", "cork"]] as const);
        return {
          question: `In another version of the rain of particles, each particle is stopped at the surface of whatever it hits. Take ${some(heavy)} ball and ${some(light)} ball of the same size. How would they fall if gravity came from a rain like that?`,
          right: [`The ${heavy} ball would fall more slowly`, "Both have the same surface, so both would be pushed equally hard. But the heavy one is harder to get moving."],
          wrong: [["Both the same, as everything does", "Everything falls alike because the pull grows with the mass. In this idea the push grows with the surface instead, so that rule is gone.", "outside-its-rule"], [`The ${heavy} ball would fall faster, because it's heavier`, "In this idea the push doesn't depend on what's inside the ball. And more mass is harder to move.", "heavier-faster"]],
          solution: ["Follow the idea. The surface is what stops the particles, so the push depends only on the size of the ball.", "The two balls are the same size, so they get the same push.", `The ${heavy} ball has more mass, so the same push speeds it up less, and it falls more slowly.`, "In the real world both fall alike, so this version fails too."],
          sense: "For the push to be proportional to the mass, the particles would have to fly right through most things and only rarely get caught, deep inside.",
          because: "In a rain like that, a big hollow ball and a small solid one of the same mass would fall quite differently, like a sail and a stone in the wind. Without air we never see that.",
        };
      },
      () => ({
        question: "Mercury's elliptical orbit turns a tiny bit more than all the known planets can explain. In the 1800s people suggested that a small unseen planet close to the Sun was causing it. The same kind of idea had just led to Neptune. What finally spoke against it?",
        right: ["It should have been seen near the Sun, and it never was", "The idea said where to look: beside the Sun, or crossing in front of it. People looked for decades and found nothing there."],
        wrong: [["It can't be right, because Einstein thought of something better", "A new idea doesn't make an old one wrong by itself. What counts is that the planet wasn't where it had to be.", "judged-too-soon"], ["A planet that nobody has seen isn't an explanation", "Nobody had seen Neptune either, until they looked for it. Not having seen something yet isn't an argument against it.", "judged-too-soon"]],
        solution: ["When something doesn't fit, a body may be missing, or the law may not be quite right.", "The missing body was worth a try. It should have shown up during eclipses, or as a dark dot in front of the Sun.", "It didn't. So this time the law had to change, and Einstein's theory gave just the missing amount."],
        sense: "The same idea was right for Uranus and wrong for Mercury. You can't tell ahead of time, so you have to look.",
        because: "Einstein's law gives 43 seconds of arc per century with nothing added just for Mercury, and that's exactly what was left over. The extra planet would have to be put in by hand, and nobody can find it.",
      }),
      (r) => {
        const [what, seen] = r.pick([["The outer stars of galaxies move much faster than the pull of all the visible matter allows", "stars moving that fast"], ["In large groups of galaxies, the galaxies move much faster than the pull of all the visible matter could hold", "galaxies moving that fast"]] as const);
        return {
          question: `${what}. Which conclusion is the careful one?`,
          right: ["Either some matter is unseen, or the law is different there", "The mismatch alone doesn't say which, so we have to follow both to new predictions. Most physicists expect unseen matter, but nobody has caught any of it yet."],
          wrong: [["Newton's law is wrong, because the calculation has failed", "Maybe. But the calculated path of Uranus failed too, and there the law was right and a planet was missing.", "judged-too-soon"], ["Unseen matter is proved, because it explains the speeds", "It was suggested for exactly that reason. To prove it, something new has to follow from it and be found.", "judged-too-soon"]],
          solution: [`There are ${seen}, and the calculation says they should fly off.`, "Two things went into the calculation, the law and the list of matter, and either one can be off.", "So follow both ideas further. Unseen matter should also bend light, for example, and we can measure that."],
          sense: "It's Neptune against Mercury all over again, and this time we don't know the answer yet.",
          because: "History has examples of both. In 1846 the list was wrong, and in 1915 it was the law. So you can't rule out either one ahead of time.",
        };
      },
      (r) => {
        const [where, stone, einstein, seen] = r.pick([["close to its edge", 0.87, 1.75, 1.7], ["at twice its radius from the center", 0.44, 0.87, 0.9], ["at three times its radius from the center", 0.29, 0.58, 0.6]] as const);
        return {
          question: `Starlight passing the Sun ${where} gets bent. If light fell like a very fast stone in Newton's theory, it would be bent by ${stone} seconds of arc. Einstein's theory says ${einstein}. Suppose a measurement gives ${seen}, give or take 0.1. What does it show?`,
          right: ["It fits Einstein's theory and not the fast stone", `${seen} is within 0.1 of ${einstein}, and it's much more than 0.1 away from ${stone}.`],
          wrong: [["It fits both, because both say that light is bent", "Both say it's bent, but not by the same amount, and here the amount decides.", "one-of-two"], [`It fits neither, because it isn't exactly ${einstein}`, "No measurement is exact. This one may be off by 0.1, and within that it fits.", "judged-too-soon"]],
          solution: ["Both ideas predict bending, so the bending alone doesn't decide between them.", `What differs is the amount: ${stone} against ${einstein}.`, `The measurement says something between ${num(seen - 0.1)} and ${num(seen + 0.1)}. That includes ${einstein} and leaves out ${stone}.`],
          sense: "A second of arc is tiny, about the width of a small coin seen from 4 km away. That's why it took an eclipse and a lot of care to measure this.",
          because: `The gap between the two predictions is ${num(einstein - stone)}, which is larger than the uncertainty of 0.1. So this measurement is good enough to choose, and it lands right next to one of them.`,
        };
      },
    ],
  }),
};

const ideas: Idea[] = [bentByAPull, keplerThird, squareOfDistance, fallingAround, tides, otherWorlds, lawWithNumbers, whatWouldFollow];

export const coach: LessonCoach = {
  lesson: "gravity", mistakes, ideas,
  questions: {
    // A planet orbits 4 times farther from the Sun than the Earth.
    "1mouxlu": {
      idea: "kepler-third", level: 1,
      typed: [
        { value: 4, why: "You let the time change in step with the distance. The path is 4 times as long, but the planet is also slower than the Earth, because the pull is weaker out there.", mistake: "in-step", work: ["4 times the distance, so 4 years"] },
        { value: 64, why: "64 is a³, which is the square of the time. You still have to take the square root.", mistake: "stopped-early", work: ["4 × 4 × 4 = 64"] },
        { value: 16, why: "You squared the distance. In Kepler's rule the distance is cubed and the time is squared.", mistake: "wrong-power", work: ["4 × 4 = 16"] },
        { value: 2.52, why: "The powers traded places. It's the time that's squared and the distance that's cubed.", mistake: "wrong-power", work: ["T³ = 4² = 16", "T = 2.52"] },
      ],
      solution: ["The Earth is at distance 1 and takes 1 year, and in these units Kepler's rule is T² = a³.", "a³ = 4 × 4 × 4 = 64.", "So T² = 64. Which number times itself gives 64? T = 8 years.", "You can also think of the trip: the path is 4 times as long, and the planet moves half as fast. 4 × 2 = 8."],
      sense: "Jupiter is at 5.2 and takes 12 years, so a planet somewhat closer in should take less.",
    },
    // A planet goes around the Sun in a circle at a steady speed. Which way is the force on it?
    l3k1rw: {
      idea: "bent-by-a-pull", level: 1, options: [{ mistake: "forward-push" }, null, { mistake: "outward-force" }],
      solution: ["Ask what the planet would do with no force on it: fly in a straight line at the same speed.", "What it really does is bend away from that straight line, always toward the Sun.", "A force points the way the path bends, so it points sideways, straight at the Sun.", "No part of it points forward or backward, because then the speed would change, and the speed is steady."],
      sense: "That makes sense, because the force is the Sun's pull, and that can only point at the Sun.",
    },
    // If the Earth were twice as far from the Sun, how strong would the Sun's pull on it be?
    "1nag1vd": {
      idea: "square-of-distance", level: 1, options: [{ mistake: "in-step", work: ["Twice as far, so half as strong"] }, null, { mistake: "one-of-two" }],
      solution: ["The masses stay the same. Only the distance changes, to twice what it was.", "The pull goes as 1 / r². Twice the distance, squared, is 2 × 2 = 4.", "So the pull is divided by 4, and a quarter is left."],
      sense: "Three times as far would leave a ninth, and ten times as far a hundredth. It gets weak quickly, but it never reaches zero.",
    },
    // An apple falls 4.9 m in the first second. At the Moon the pull is 3,600 times weaker.
    px6mxm: {
      idea: "square-of-distance", level: 2,
      typed: [
        { value: 81.7, why: "You divided by 60, the distance in Earth radii. The pull goes with the square of the distance, and 60 × 60 is 3,600.", mistake: "in-step", work: ["4,900 / 60 = 81.7 mm"] },
        { value: 0.00136, why: "That's right in meters. The question asks for millimeters.", mistake: "power-of-ten", work: ["4.9 / 3,600 = 0.00136 m"] },
        { value: 4900, why: "That's the fall near the ground, in millimeters. At the Moon the pull is much weaker, so the fall is much smaller.", mistake: "one-of-two", work: ["4.9 m = 4,900 mm"] },
        { value: 17640000, why: "You multiplied. A weaker pull should give a smaller fall.", mistake: "upside-down", work: ["4,900 × 3,600 = 17,640,000"] },
      ],
      solution: ["In the first second something falls ½ a t². So if the pull is 3,600 times weaker, the fall is 3,600 times smaller.", "4.9 m is 4,900 mm.", "4,900 / 3,600 = 1.36 mm.", "We can check it from the other side. The Moon moves 1.022 km in a second, and its circle curves away by 1.022² / (2 × 384,000) km, which is 1.36 mm too."],
      sense: "That's a bit more than a millimeter in a second, while it moves a whole kilometer sideways. No wonder it never seems to fall.",
    },
    // Why do astronauts float in the Space Station?
    nmdvrp: {
      idea: "falling-around", level: 1, options: [{ mistake: "gravity-ends" }, { mistake: "gravity-ends" }, null],
      solution: ["First check whether gravity is gone. The station is 6,770 km from the Earth's center, and we're 6,370 km from it. That's 6% farther, so about nine tenths of the pull is left.", "So the station falls. But it also moves sideways at 7.7 km/s, so it falls around the Earth.", "The astronauts are at the same place with the same speed, so they fall in exactly the same way.", "Nothing presses them against the floor, because the floor falls as fast as they do. That's floating."],
      sense: "You can feel it for half a second when you jump off a wall. On the way down nothing presses on your feet.",
    },
    // Why is there a high tide on the side of the Earth facing away from the Moon?
    cr5v2: {
      idea: "tides", level: 2, options: [null, { mistake: "push-or-block" }, { mistake: "push-or-block" }],
      solution: ["The Moon pulls on everything here: the near water, the Earth itself and the far water.", "Farther away means weaker, so the far water is pulled a little less than the Earth as a whole.", "The whole Earth falls toward the Moon. The far water falls a little more slowly, so it's left behind.", "Seen from the ground, the water there moves away from the Earth's center, and that's a high tide."],
      sense: "The near water gets ahead of the Earth in the same way. Two bulges and one turn a day make two high tides, just as you see at the beach.",
    },
    // With g = 9.8 m/s², R = 6.37 × 10⁶ m and G = 6.67 × 10⁻¹¹, what is the mass of the Earth?
    "9mk3hf": {
      idea: "law-with-numbers", level: 2,
      typed: [
        { value: 0.936, why: "You squared the power of ten, but not the 6.37 in front of it.", mistake: "in-step", work: ["9.8 × 6.37 / 6.67 = 9.36", "9.36 × 10²³ kg"] },
        { value: 59.6, why: "The digits are right. But 59.6 goes with 10²³, and the question counts in units of 10²⁴.", mistake: "power-of-ten", work: ["9.8 × 40.58 / 6.67 = 59.6"] },
        { value: 265, why: "You multiplied by G. Since g = G M / R², we have G M = g R², so you have to divide by G.", mistake: "upside-down", work: ["9.8 × 40.58 × 6.67 = 2,650", "2,650 × 10²³ is 265 × 10²⁴"] },
        { value: 39.8, why: "You still have to divide by the 6.67 of G. Without that you have g R², which is G × M, and that's all a falling stone can tell you. Divide by all of G.", mistake: "stopped-early", work: ["9.8 × 40.58 = 398", "398 × 10²³ is 39.8 × 10²⁴"] },
      ],
      solution: ["One kilogram at the ground is pulled with G M / R², and we know that's 9.8 N. So g = G M / R².", "Solve for the mass: M = g R² / G.", "The digits: 6.37² = 40.58, and 9.8 × 40.58 / 6.67 = 59.6.", "The powers of ten: 10⁶ squared is 10¹², and dividing by 10⁻¹¹ adds 11, which makes 10²³.", "So M = 59.6 × 10²³ kg = 5.96 × 10²⁴ kg."],
      sense: "Spread over the volume of the Earth, that's 5,500 kg in each cubic meter, twice as much as ordinary rock. With an iron core inside, that makes sense.",
    },
    // The Moon has 1/81 of the Earth's mass and 0.27 of its radius.
    oqw72k: {
      idea: "other-worlds", level: 2,
      typed: [
        { value: 7.41, why: "You used only the mass. On the Moon you're also closer to the center, and that makes the pull stronger.", mistake: "one-of-two", work: ["600 / 81 = 7.41 N"] },
        { value: 27.4, why: "You used the radius without squaring it.", mistake: "in-step", work: ["600 / 81 = 7.41", "7.41 / 0.27 = 27.4 N"] },
        { value: 0.54, why: "You multiplied by 0.27². But a smaller radius brings you closer to the center, and closer means a stronger pull.", mistake: "smaller-weaker", work: ["7.41 × 0.27² = 0.54 N"] },
        { value: 8230, why: "You used only the radius. The Moon also has far less mass than the Earth.", mistake: "one-of-two", work: ["600 / 0.27² = 8,230 N"] },
      ],
      solution: ["The weight is G M m / R². G and your own mass m are the same on both, so we only have to compare M and R.", "81 times less mass pulls 81 times less: 600 / 81 = 7.41 N.", "But the ground of the Moon is only 0.27 times as far from the center, and that makes the pull 1 / 0.27² = 13.7 times stronger.", "7.41 × 13.7 = 101.5 N, or about 102 N if you round less along the way."],
      sense: "That's a sixth of 600 N. The astronauts on the Moon hopped around easily, in suits that had more mass than they did.",
    },
    // Suppose gravity pulled a little harder on gold than on wood, for the same inertia.
    qc37gj: {
      idea: "what-would-follow", level: 2, options: [null, { mistake: "heavier-faster" }, { mistake: "outside-its-rule" }],
      solution: ["What decides the time of a swing? It's how hard each kilogram is pulled back, and the length of the string.", "In our world gravity pulls equally on a kilogram of anything. Then only the length matters, and all pendulums of the same length keep the same time.", "The question takes that away, because here a kilogram of gold is pulled harder than a kilogram of wood.", "So the gold ball comes back a little sooner each time, and after many swings you can see that the two are out of step."],
      sense: "This is a very sensitive test, because small differences add up swing after swing. In the real world the two stay in step.",
    },
    // Why does the idea of a rain of tiny particles fail?
    p6m0j9: {
      idea: "what-would-follow", level: 2, options: [{ mistake: "judged-too-soon" }, { mistake: "judged-too-soon" }, null],
      solution: ["Take the idea seriously and see what it does well. At twice the distance the Sun's shadow covers a quarter as much of the sky, so the push fades as 1 / r². That fits.", "Now see what else it brings along. The particles fly in all directions, but the Earth moves through them at 30 km/s.", "So it hits more of them in front than behind, and harder, and that slows it down.", "In over 4 billion years it would have lost its motion and fallen into the Sun. It hasn't, so the idea fails."],
      sense: "If one thing has to happen and doesn't, that's enough to sink an idea, no matter how much else it explains.",
    },
  },
};
