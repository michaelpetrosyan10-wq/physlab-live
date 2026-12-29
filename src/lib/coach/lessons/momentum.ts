/** Momentum: what one gains, the other loses. */
import type { Random } from "../random";
import { type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-does-the-pushing", habit: "everyday", name: "One pushes, the other is pushed",
    thinking: "In daily talk one thing pushes and the other one gets pushed. So the heavier, faster or more active one seems to do more of it, and something that only stands there seems to do nothing. The damage is often very unequal, which fits the picture.",
    why: [
      "Press your fingertip hard against the edge of a table. The table does nothing, and yet your fingertip is dented and turns white. Something pushes on it, and only the table is there. Press harder, and it pushes back harder.",
      "Or hook two spring scales together and let a strong and a weak person pull. Both scales always show the same number. What differs is the effect: the same push throws a light thing far, and a heavy one hardly notices it.",
    ],
    fix: "There is only one push between two things, and it has two ends. Ask afterward what it does to each mass.",
    always: "Say it with both names: A pushes B, so B pushes A, equally hard.",
  },
  {
    id: "partners-cancel", habit: "viewpoint", name: "Took the partners for a balance",
    thinking: "Equal and opposite: that looks like a tie. When a lamp hangs still, two such forces hold it in balance, and they do cancel. So it is natural to take every such pair for a balance, or to look for the partner among the forces that hold against the first one.",
    why: [
      "Stand on a skateboard and push a wall. If your push and the wall's push canceled, you could not roll away. But you do. The wall's push acts on you, yours acts on the wall, and nobody holds you back.",
      "Only forces on the same thing can cancel. A lamp hangs still because the cable pulls it up as hard as the Earth pulls it down. Those are two forces on the lamp, and they are no partners. Cut the cable, and one of them is gone while the other stays. Real partners come and go together.",
    ],
    fix: "Take one thing and list only the forces on it. To find a partner, swap the two names in the sentence.",
    always: "Partners never act on the same thing, so they never cancel.",
  },
  {
    id: "needs-something-to-push-on", habit: "everyday", name: "Needs something out there to push on",
    thinking: "You walk by pushing on the ground, you swim by pushing on water, and a propeller needs air. So it seems that nothing can be driven, and no push can be felt, until there is something out there to push against.",
    why: [
      "Let go of a blown-up balloon. It races off because it throws out its own air, not because that air hits a wall somewhere. In a large empty hall it flies just as well as in a small room.",
      "The push happens between the thrower and the thing that is thrown, at the moment it leaves. A skater who throws a stone glides back at once, long before the stone lands. What it hits later, or whether it ever hits anything, makes no difference.",
    ],
    fix: "Ask what is thrown off. The thrower is pushed by that thing itself, while it leaves.",
    always: "The push comes from what you throw, at the moment it leaves.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it goes",
    thinking: "You had the right sizes, and one of them went in the wrong way around. In a text 2 m/s to the left looks just like 2 m/s to the right, so the direction slips away between reading and calculating.",
    why: [
      "Throw two equal balls of dough at each other, equally fast. They stick and drop straight down. If you count both as plus, you get a lump that rushes off at full speed. To which side?",
      "A minus does not mean less motion. It means motion the other way. Something that comes in at +5 m/s and goes back at −5 m/s has not changed by 0, and not by 5. It has changed by 10.",
    ],
    fix: "Draw one arrow for each thing and choose which way is plus. Write the sign in front of every velocity before you calculate.",
    always: "First choose plus. Then every velocity gets its sign.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Each thing brings its share, so you put the sizes together, as you would with money. Along one line that works, as long as the signs are there. At an angle it does not.",
    why: [
      "Think of a firework that bursts high up. Every spark is fast, so the sizes add up to a lot. But for each spark to the left there is one to the right. The arrows add up to nothing, and the ball of sparks as a whole goes nowhere.",
      "A right angle lies in between. 3 units east and 4 units north make 5 units, not 7 and not 1. Walk it on a tiled floor and measure the straight way back.",
    ],
    fix: "Do each direction by itself, east and north, or across and up. Put them together at the end with Pythagoras.",
    always: "One sum for each direction. Pythagoras only at the end.",
  },
  {
    id: "masses-left-out", habit: "part", name: "Left the masses out",
    thinking: "Speeds are what you see, and the masses sit quietly in the text. With two equal things the speeds alone do tell the whole story, so this way of thinking has a good root.",
    why: [
      "Let a grown-up and a small child stand on skates and push off from each other. The child shoots away, and the grown-up hardly moves. The push was the same for both. The speeds are not.",
      "Or let a tennis ball meet a truck head-on, both at 20 m/s. The truck does not stop dead. What stays the same in total is mass times velocity, not velocity.",
    ],
    fix: "Write m × v for each thing before you compare, add or share out anything.",
    always: "Never a speed alone. First multiply it by its mass.",
  },
  {
    id: "only-one-counted", habit: "part", name: "Followed only one of them",
    thinking: "The question talks about one thing, so your eyes stay on it. The other one is easily lost: the cart that now moves along, the Earth under your feet, or what has already fallen off.",
    why: [
      "When you jump, your momentum seems to come out of nowhere. But your feet pushed the Earth the other way, and it got exactly as much. You cannot see it, because the Earth is so heavy.",
      "The rule speaks about the total. Take 10 dollars out of one pocket and put them into another. Watch one pocket alone, and money appears by itself. Count both, and nothing has changed.",
    ],
    fix: "List everything that pushes or is pushed. Each of them gets a line in the sum, before and after.",
    always: "Before and after, list everything that takes part.",
  },
  {
    id: "momentum-is-speed", habit: "names", name: "Took momentum for speed",
    thinking: "A loaded wagon is hard to stop, and so is a fast one. In daily talk both have a lot of drive. So mass, momentum and speed seem to go up and down together.",
    why: [
      "Put a heavy book on a toy car that rolls across the table. It does not shoot forward. It gets slower, because the same momentum now has to move more.",
      "A 10,000 kg truck at walking pace, 1 m/s, has a momentum of 10,000. A bullet of 0.01 kg at 800 m/s has 8. Much momentum and much speed are two different things.",
    ],
    fix: "Ask two questions, one after the other. Does the momentum change? And how much mass has to share it?",
    always: "Speed is momentum shared out over the mass.",
  },
  {
    id: "momentum-used-up", habit: "everyday", name: "Let the momentum get used up",
    thinking: "After a crash things lie still, sounds fade and waves get weaker. It looks as if motion wears out, and as if some of it vanishes with every hit.",
    why: [
      "Two equal balls of dough meet head-on and stop. Nothing was destroyed: one brought +6 and the other −6, and that was zero from the start.",
      "Things around us come to rest because they pass their momentum on to the Earth, by rubbing on it. On an air track, where next to nothing rubs, people have measured the total before and after countless crashes. It is always the same. What does disappear from sight is movement energy. It turns into heat.",
    ],
    fix: "Never let momentum vanish. When some is missing, find out who has it now.",
    always: "Momentum is never lost. Ask who has it now.",
  },
  {
    id: "energy-always-kept", habit: "limits", name: "Kept the movement energy",
    thinking: "Energy is never lost. You learned that, and it is true. So it seems safe to let the movement energy, or the full speed, survive the hit.",
    why: [
      "Drop a ball of dough on the floor. It lands with a thud and stays there. Its movement energy is gone within a moment, into warmth and bent dough. No energy was lost, but the part that we see as motion was.",
      "Only a perfect bounce gives all of it back. Momentum has no such place to hide. The atoms of the warm dough do jiggle, but in all directions, so their momenta add up to nothing.",
    ],
    fix: "Use momentum for the crash itself. Carry movement energy across a crash only when the text says that the bounce is perfect.",
    always: "In a crash: momentum. Movement energy only if the bounce is perfect.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. But it is a number from the middle of the way. After some work it feels like the answer.",
    why: [
      "A total momentum of 24 kg·m/s is not a speed. A 12 kg lump goes at 2 m/s with it, and a 240 kg lump at 0.1 m/s. The same 24 is in both, so it cannot be the answer to \"how fast?\".",
      "The unit gives it away. Say \"kilogram meters per second\" out loud, and you hear that there are still kilograms to divide by.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then ask if that was the question.",
  },
  {
    id: "mixed-views", habit: "viewpoint", name: "Mixed the ground and the train",
    thinking: "Your numbers are true, but not all of them are told by the same person. One velocity is how people on the ground see it, and another is how it looks from the train.",
    why: [
      "Sit in a train at 30 m/s and roll a ball forward along the floor at 2 m/s. For you it does 2, and for someone beside the track it does 32. Both are right. But a sum with one of each describes nobody's world.",
      "Seen from the ground the laws hold, and seen from the train they hold too. In a mixture they do not. Then the total before and the total after disagree, though nothing is wrong with nature.",
    ],
    fix: "Choose one view and change every velocity over to it. If the question asks for the other view, change the answer back at the end.",
    always: "Get on the train with every velocity, and get off again at the end.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. For m v that is right, since mass and velocity come in plainly. So it is natural to carry it over to the energy and to rockets.",
    why: [
      "Movement energy goes with the square of the speed. Stop a bicycle from 10 km/h and then from 20, braking equally hard. The second time you need four times the distance, not twice.",
      "Fuel does not pay evenly either, because the fuel for later has to be carried along at first. With 1 ton of fuel for each ton of empty rocket you reach some speed. To double it you need 3 tons, and to double it once more 15.",
    ],
    fix: "Look where the number stands in the formula. In front, twice as much gives twice as much. Under a square, twice as much gives four times as much. Inside the ln, each doubling only adds the same bit.",
    always: "Look where it stands: in front, squared, or inside the ln.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the share around",
    thinking: "You had the right numbers and gave them to the wrong one, or divided the wrong way around. A fraction looks just as good upside down.",
    why: [
      "Test it with an extreme. You stand on a small raft and push off from a big ship. The raft shoots away, and the ship does not notice. So the heavier one has to come out slower and go less far.",
      "If your numbers say that the ship flies off, the fraction is turned over. That check takes two seconds and needs no calculation.",
    ],
    fix: "Before you trust a fraction, say in words: more of this gives more, or less, of that.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "only-stuff-carries", habit: "picture", name: "Only stuff can carry momentum",
    thinking: "Momentum was introduced as mass times velocity. Light has no mass, and empty space has none either. So in a beam of light, or between two things, there seems to be nothing that could carry any.",
    why: [
      "Look at a picture of a comet. Its tail of dust points away from the Sun, even when the comet flies away from the Sun and the tail goes ahead of it. Sunlight pushes the dust there. What can push has momentum to give.",
      "In 2010 the Japanese spacecraft IKAROS unfolded a thin sail in space, 14 meters wide. The light of the Sun pushed it, very weakly but all the time, and sped it up as calculated.",
    ],
    fix: "Ask whether it can push something. Whatever can give a push carries momentum, with mass or without.",
    always: "m v is only one form. Light and fields carry momentum too.",
  },
  {
    id: "newton-too-far", habit: "limits", name: "Used the old rules where they fail",
    thinking: "The rule m v and the plain third law have worked every time, for carts, for skaters and for planets. Nothing in them warns you that they could ever fail.",
    why: [
      "In an accelerator, electrons are pushed along for kilometers. If m v were right, every push would add the same speed, and they would soon outrun light. They never do. The speed creeps up toward that of light, while the momentum goes on growing with every push.",
      "At the speed of a jet plane the two formulas differ by less than one part in a trillion. At 0.6 of light speed the true momentum is a quarter larger, and at 0.99 it is seven times as large.",
    ],
    fix: "Compare the speed with that of light first. From about a tenth of it upward, divide m v by √(1 − v²/c²). For waves and very small things use h / λ, and count what a field carries.",
    always: "Ask first: how fast is it, compared with light?",
  },
];

/** One wrong answer: the mistake behind it, the number, what to say about it, and the work that leads there. */
const no = (mistake: string, value: number, why: string, ...work: string[]) => ({ value, why, mistake, ...(work.length && { work }) });
/** The same for a choice, with its text. */
const opt = (mistake: string, text: string, value: Value, why: string, ...work: string[]) => ({ text, value, why, mistake, ...(work.length && { work }) });
/** "a 60 kg" but "an 80 kg". */
const a = (n: number, unit = "kg"): string => `${/^(8|1[18](?!\d))/.test(num(n)) ? "an" : "a"} ${num(n)} ${unit}`;
const A = (n: number, unit = "kg"): string => capital(a(n, unit));
/** A minus in the middle of a line stands in brackets. */
const br = (n: number): string => (n < 0 ? `(${num(n)})` : num(n));
/** "twice" or "3 times". */
const times = (n: number): string => (n === 2 ? "twice" : `${num(n)} times`);
/** True when a number has at most so many places after the point. */
const neat = (x: number, places = 2): boolean => Math.abs(x * 10 ** places - Math.round(x * 10 ** places)) < 1e-6;
/** What is left of a number when it is printed with so many digits. Large ones keep all their whole digits: 42,188 and not 42,200. */
const printed = (x: number, digits = 3): number => {
  if (Number.isInteger(x) || Math.abs(x) >= 1e6) return x;
  if (Math.abs(x) >= 1000) return neat(x, 1) ? x : Math.round(x);
  return Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? x : round(x, digits);
};
const num = (x: number, digits = 3): string => short(printed(x, digits), Math.abs(x) >= 1e6 ? digits : 8);
/**
 * Prints numbers from the middle of a calculation with three digits, or with as many more as it takes until the sums in which
 * they stand come out as they are written. Each check is such a sum and its true result.
 */
function fit(values: number[], ...checks: [sum: (...v: number[]) => number, result: number][]): string[] {
  let digits = 3;
  const holds = ([sum, result]: (typeof checks)[number]) => { const got = sum(...values.map((x) => printed(x, digits))), want = num(result), counting = want.replace(/ ×.*|[−,.]/g, "").replace(/^0+/, "").length; return num(round(got, Math.max(3, counting))) === want; };
  while (digits < (values.some((x) => Math.abs(x) < 1) ? 5 : 6) && !checks.every(holds)) digits++;
  return values.map((x) => num(x, digits));
}

/** Two things that stick: they push on each other in small equal portions until they move alike. Also gives the energy that these pushes use up. */
function stick(m1: number, v1: number, m2: number, v2: number): { v: number; heat: number } {
  const small = Math.min(m1, m2) / 200, enough = 1e-7 * Math.abs(v1 - v2);
  let p = v1, q = v2, heat = 0;
  while (Math.abs(p - q) > enough) { const before = p - q, push = small * before; p -= push / m1; q += push / m2; heat += (push * (before + p - q)) / 2; }
  return { v: p, heat };
}
/** Two things that bounce: a spring between them is pressed in and lets go again, softer if the bounce is not perfect. */
function bounce(m1: number, v1: number, m2: number, v2: number, e = 1): [number, number] {
  const dt = 0.001 * Math.sqrt(Math.min(m1, m2));
  let p = v1, q = v2, pressed = 0, back = false;
  do {
    const push = pressed * (back ? e * e : 1) * dt;
    p -= push / m1; q += push / m2; pressed += (p - q) * dt;
    if (p <= q) back = true;
  } while (pressed > 0);
  return [p, q];
}
/** Pushes two things apart in small equal portions until the first one has the speed it should have. Gives the speed of the other. */
function pushApart(m1: number, v1: number, m2: number, start = 0): number {
  let p = start, q = start;
  const portion = Math.abs((v1 - start) * m1) / 5000, way = Math.sign(v1 - start);
  while ((v1 - p) * way > portion / m1 / 2) { p += (way * portion) / m1; q -= (way * portion) / m2; }
  return q;
}
/** A rocket that throws its gas out in many small puffs. */
function burn(from: number, to: number, u: number, puffs = 4000): number {
  const puff = (from - to) / puffs;
  let v = 0;
  for (let i = 0; i < puffs; i++) v += (u * puff) / (from - (i + 0.5) * puff);
  return v;
}

const pairCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [event, big, small] = r.pick([["A bus hits a parked bicycle", "the bus", "the bicycle"], ["A bowling ball knocks over a pin", "the ball", "the pin"], ["A beetle splats against the windshield of a fast car", "the windshield", "the beetle"], ["A 110 kg football player runs into a 65 kg player", "the heavy player", "the light player"], ["A freight train hits a car at a crossing", "the train", "the car"]] as const);
      return {
        question: `${event}. Which of the two is pushed harder while they touch?`,
        right: ["Neither, both pushes are equally large", "It is one push between two things, and it has the same size at both ends."],
        wrong: [[`${capital(small)}, because the damage there is worse`, "The damage is worse there, but not because the push is larger. The same push changes the motion of a small mass far more.", "one-does-the-pushing"], [`${capital(big)}, because more motion comes from that side`, "More motion does come from there. But that decides how each one moves afterward, not how large the push between them is.", "one-does-the-pushing"]],
        solution: ["While they touch, each one pushes the other.", "These are the two ends of one push, so they are equally large at every moment.", `The effects differ. a = F / m, and ${small} has much less mass to resist.`],
        sense: "Equal push and equal damage are two different things. An egg and a pan push each other equally hard as well.",
        because: "If one were pushed harder, the two together would gain momentum out of nothing, and a crash could drive them both away for free.",
      };
    },
    (r) => {
      const [force, partner, other, lazy] = r.pick([
        ["When you walk, your foot pushes the ground backward", "The ground pushes your foot forward", "The air holds your body back a little", "the ground"],
        ["A swimmer pushes against the wall of the pool with both feet", "The wall pushes against the swimmer's feet", "The water holds the swimmer back", "the wall"],
        ["The tires of a car push the road backward", "The road pushes the tires forward", "The air holds the car back", "the road"],
        ["A magnet on the table pulls a nail toward itself", "The nail pulls the magnet toward itself", "The table holds the nail back by friction", "the nail"],
        ["A rower's oar pushes the water backward", "The water pushes the oar forward", "The water holds the boat back", "the water"],
        ["A bat pushes a ball away", "The ball pushes the bat back", "The air slows the ball down", "the ball"],
      ] as const);
      return {
        question: `${force}. What is the partner of this force, by the third law?`,
        right: [partner, "The same two things, the same kind of force, with the two names swapped."],
        wrong: [[other, "That force may be real, but it is another story. A partner is always between the same two things, with the names swapped.", "partners-cancel"], [`There is none, because ${lazy} does nothing`, "Nothing has to be active to push or pull back. Without a partner this force could not be there either.", "one-does-the-pushing"]],
        solution: ["Say who acts on whom. Then swap the two names and turn the direction around.", `That gives: ${partner.charAt(0).toLowerCase()}${partner.slice(1)}, just as hard.`],
        sense: "The partner acts on the other thing. That is why the two never cancel.",
        because: "Take one of the two things away, and both forces vanish at the same moment. That is the mark of true partners.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, how, n, holder] = r.pick([["An apple", "hangs on a twig", 2, "twig pulls the apple"], ["A lamp", "hangs on a cable", 30, "cable pulls the lamp"], ["A cat", "sleeps on a sofa", 40, "sofa pushes the cat"], ["A suitcase", "stands on the floor", 180, "floor pushes the suitcase"], ["A bird", "sits on a branch", 5, "branch pushes the bird"]] as const), it = thing.replace(/^An? /, "").toLowerCase();
      return {
        question: `${thing} ${how}. The Earth pulls it down with ${n} N. Which force is the partner of that pull?`,
        right: [`The ${it} pulls the Earth up with ${n} N`, "Swap the two names in \"the Earth pulls it\", and you have the partner. It is gravity at both ends."],
        wrong: [[`The ${holder} up with ${n} N`, `That force is real and just as large. But it acts on the same ${it}, and it has another cause.`, "partners-cancel"], [`There is none, because the ${it} is at rest`, "The third law holds at rest as well. Whatever is pulled pulls back.", "one-does-the-pushing"]],
        solution: [`The sentence is: the Earth pulls the ${it}. Its partner is: the ${it} pulls the Earth.`, "It is equally large and points the other way, so up.", `The ${holder} as well, but that is a force on the ${it}. Partners always act on two different things.`],
        sense: "The Earth hardly minds. The same pull on so much mass has no effect that anyone could see.",
        because: `Take away what holds the ${it}. It falls, and its support no longer acts, but the Earth and the ${it} go on pulling each other.`,
      };
    },
    (r) => {
      const [puller, load, ground] = r.pick([["a horse", "a cart", "its hooves push the road backward, and the road pushes the horse forward"], ["a tractor", "a wagon", "its wheels push the field backward, and the field pushes the tractor forward"], ["a locomotive", "a train", "its wheels push the rails backward, and the rails push the locomotive forward"], ["a dog", "a sled", "its paws push the snow backward, and the snow pushes the dog forward"]] as const), p = puller.slice(2), l = load.slice(2);
      return {
        question: `When ${puller} pulls ${load}, the ${l} pulls back just as hard. How can the ${l} ever get going?`,
        right: [`Only one of these two forces acts on the ${l}, and it points forward`, `The other one acts on the ${p}. To see how the ${l} moves, count only the forces on the ${l}.`],
        wrong: [[`The ${p} has to pull a little harder than the ${l} pulls back`, "The two are always equally large, at rest, while speeding up and at a steady speed.", "one-does-the-pushing"], ["It cannot, because the two forces cancel", `It plainly does. Forces cancel only when they act on the same thing, and these two act on the ${p} and on the ${l}.`, "partners-cancel"]],
        solution: [`Look at the ${l} alone. The ${p} pulls it forward, and only a little friction holds it back. So it speeds up.`, `Now look at the ${p} alone. The ${l} pulls it back. But ${ground}.`, `As long as the ground pushes harder than the ${l} pulls, the ${p} speeds up too.`],
        sense: `On perfectly smooth ice the ${p} would only slip on the spot. Without the push of the ground nothing gets going.`,
        because: `Undo the link between the two for a moment. The ${l} loses the only force that drove it, for its own pull never was a force on itself.`,
      };
    },
    (r) => {
      const [thing, stuff, wall] = r.pick([["A rocket far out in empty space fires its engine", "the hot gas that shoots out of it", "the empty space behind it"], ["A squid shoots off through the water", "the water that it squirts out", "the sea floor"], ["You let go of a blown-up balloon, and it races off", "the air that rushes out of it", "the air in the room"], ["A toy rocket shoots off with water and pressed air", "the water that it squirts out", "the ground"]] as const);
      return {
        question: `${thing}. What is it that pushes it forward?`,
        right: [capital(stuff), "It throws this backward, and what is thrown pushes the thrower forward, equally hard."],
        wrong: [[`${capital(wall)}, on which it pushes`, "It needs nothing out there to push against. The push comes from what is thrown out, at the moment it leaves.", "needs-something-to-push-on"], ["Nothing, it is driven by its own inner force", "Nothing can push itself. The force forward comes from another thing, and that is the stuff which leaves it.", "one-does-the-pushing"]],
        solution: ["To move off, it needs a force on it, from something else.", `It pushes ${stuff.replace(/ that.*/, "")} backward.`, "By the third law that pushes back, forward and equally hard. That is the whole drive."],
        sense: thing.startsWith("A rocket") ? "Empty space is even better for it, because no air holds it back." : "A rocket in empty space works in just this way. Nothing has to be there to push on.",
        because: "The stuff gains momentum backward, and the total has to stay as it was, so the rest must gain as much forward.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), m = r.pick([50, 60, 70, 80]), w = m * g;
      return {
        question: `${who}, ${m} kg, jumps off a chair. On the way down the Earth pulls ${who} with ${num(w)} N. How hard does ${who} pull the Earth, and what does it do?`,
        right: [`With ${num(w)} N, and the Earth moves up a distance far too small to measure`, "The two pulls are equal. But the Earth has some 10²³ times as much mass to move."],
        wrong: [["Hardly at all, because a person is far too small to pull the Earth", "The pull is the same at both ends. Only its effect on the Earth is so small.", "one-does-the-pushing"], [`With ${num(w)} N, so the two pulls cancel and nothing speeds up`, `Then ${who} would float. One pull acts on ${who} and the other on the Earth, so they cannot cancel.`, "partners-cancel"]],
        solution: [`The Earth pulls ${who} with ${m} × 9.8 = ${num(w)} N.`, `The partner is ${who} pulling the Earth, with the same ${num(w)} N.`, `The Earth has a mass of 6 × 10²⁴ kg, so its acceleration is ${num(w)} / (6 × 10²⁴), about ${num(w / 6e24, 1)} m/s².`],
        sense: "During the whole jump the Earth moves much less than the width of an atom.",
        because: `The momentum that ${who} gains downward has to be matched by as much upward, and only the Earth is there to take it.`,
      };
    },
  ],
  3: [
    (r) => {
      const F = r.pick([100, 150, 200, 250, 300]), wall = r.chance(0.5), [one, two] = r.some(PEOPLE, 2);
      return {
        question: wall ? `A rope is tied to a wall, with a spring scale in the middle. ${one} pulls at the free end with ${F} N, and nothing moves. What does the scale show?` : `${one} and ${two} pull at the two ends of a rope, each with ${F} N. A spring scale sits in the middle of the rope, and nothing moves. What does it show?`,
        right: [`${F} N`, "A scale shows how hard it is pulled at one end. The equal pull at the other end only keeps it from flying off."],
        wrong: wall
          ? [[`${2 * F} N`, "You added the pull of the wall. It is there, but it is the other end of the same tension, not a second one.", "arrows-as-numbers", [`${F} + ${F} = ${2 * F} N`]], [`${F / 2} N, because the wall does not pull`, `The wall does pull, with ${F} N. If it did not, rope and scale would fly toward ${one}.`, "one-does-the-pushing", [`${F} / 2 = ${F / 2} N`]]]
          : [[`${2 * F} N`, "You added the two pulls. But a scale that hangs from a ceiling is also pulled at both ends, by the hook and by the load, and it shows only the load.", "arrows-as-numbers", [`${F} + ${F} = ${2 * F} N`]], ["0 N, because the two pulls cancel", "They cancel for the motion of the scale, so it stays where it is. But its spring is stretched all the same.", "partners-cancel", [`${F} − ${F} = 0 N`]]],
        solution: wall
          ? [`${one} pulls with ${F} N, and nothing moves. So the wall pulls at the other end with ${F} N as well.`, "That is just what happens with every scale: something holds one end, and something pulls the other.", `It shows the pull at one end, ${F} N.`]
          : ["Think of an ordinary scale that hangs from a hook. The load pulls it down, and the hook pulls it up equally hard.", "Nobody says that it shows twice the load.", `Here one person plays the hook and the other the load. The scale shows ${F} N.`],
        sense: "Whether a wall or a second person holds the other end makes no difference to the rope.",
        because: wall ? "Put a second person there instead of the wall, who holds on just as firmly, and the scale cannot tell the two apart." : "Tie one end to a wall instead and pull at the other: the wall holds against the pull, and nothing changes for the scale.",
      };
    },
    (r) => {
      const [flyer, jar] = r.pick([["A small drone", "glass box"], ["A bee", "jar"], ["A toy helicopter", "plastic box"], ["A canary", "airtight cage with glass walls"]] as const), it = flyer.replace(/^An? (small )?/, "");
      return {
        question: `${flyer} sits on the bottom of a large closed ${jar}, and the ${jar.split(" ")[0] === "airtight" ? "cage" : jar} stands on a scale. Now the ${it} takes off and hovers in the middle. What does the scale show on average?`,
        right: ["The same as before", `To hover, the ${it} pushes the air down with a force as large as its own weight, and the air passes that on to the bottom.`],
        wrong: [[`Less, by the weight of the ${it}, because it no longer touches the bottom`, "It does not touch the bottom, but it pushes on the air, and the air does touch it. The box is closed, so the push has no way out.", "only-one-counted"], ["More, because the wings or blades also press", "They press on the air exactly as hard as is needed to carry the weight. That is not on top of the weight. It is instead of it.", "one-does-the-pushing"]],
        solution: [`The ${it} hovers, so the air pushes it up with a force as large as its weight.`, `By the third law it pushes the air down equally hard.`, "The air is shut in and stays, on average, where it is. So it presses that much harder on the bottom."],
        sense: "Stand below a drone that hovers high up, and you feel this push as wind.",
        because: `Look at the box with everything in it as one thing. On average nothing in it moves up or down, so the scale must carry the whole weight, the ${it} included.`,
      };
    },
    (r) => {
      const [one, two] = r.some(["the firefighters", "the teachers", "the bakers", "the nurses", "the rowers", "the students"], 2);
      return {
        question: `In a tug of war, ${one} pull ${two} across the line. The rope is light. Who pulled harder on it, and why did ${one} win?`,
        right: ["Both pulled equally hard, but the winners pushed harder against the ground", "The rope passes on the same pull at both ends. What differs is the push of the ground on each team."],
        wrong: [["The winners pulled harder on the rope", "They cannot. If one end were pulled harder, the light rope would fly off that way at once. The pull is the same at both ends.", "one-does-the-pushing"], ["Nobody, so it was chance: equal pulls cancel", "They act on two different teams, so they do not cancel. Each team also has the ground to push on, and there they differ.", "partners-cancel"]],
        solution: ["The rope pulls both teams with the same force, toward the middle.", "On each team acts one more force: the ground pushes it backward, away from the middle, by friction.", `For ${one} the ground pushed harder than the rope pulled, so they moved back. For ${two} it was the other way around.`],
        sense: "So good shoes and a low, heavy stance count for more than strong arms.",
        because: `Put ${one} on ice, and they lose to anyone, however strong their arms are.`,
      };
    },
    (r) => {
      const m = r.pick([0.1, 0.2, 0.5]), k = r.pick([2, 3, 4, 5]), heavy = r.chance(0.5), iron = heavy ? round(m * k) : m, magnet = heavy ? m : round(m * k);
      return {
        question: `A ${magnet} kg magnet and a ${iron} kg piece of iron lie some way apart on very smooth ice. You let go of both. What happens?`,
        right: [`Both move toward each other, the ${heavy ? "magnet" : "iron"} ${times(k)} as fast`, "They pull each other equally hard, so they get equal momentum. The lighter one needs more speed for it."],
        wrong: [["Only the iron moves, because the magnet does the pulling", "The iron pulls the magnet just as hard. Hold the iron in your hand, and the magnet comes to it.", "one-does-the-pushing"], ["Both move toward each other, equally fast", `The pulls are equal, that is true. But one has ${times(k)} the mass, so the same pull speeds it up less.`, "masses-left-out"]],
        solution: ["The magnet pulls the iron, so the iron pulls the magnet, equally hard.", `The same force acts for the same time, so both get the same momentum. ${magnet} × ${heavy ? k : 1} = ${iron} × ${heavy ? 1 : k}.`, `The ${heavy ? "iron" : "magnet"} has ${times(k)} the mass. So at every moment the ${heavy ? "magnet" : "iron"} is ${times(k)} as fast.`],
        sense: "On a wooden table friction would hide this. The heavier one would often not move at all.",
        because: "They start at rest, so the total momentum is zero and must stay zero until they meet. If only one of them moved, it could not.",
      };
    },
  ],
};

const outsideCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [scene, falls, it] = r.pick([["An open coal car rolls freely along level rails. Coal drops into it, straight down, from a chute", "coal", "car"], ["A sled glides freely over smooth level ice. Heavy wet snow falls straight down and piles up on it", "snow", "sled"], ["A flat cart rolls freely across a level hall. A heavy box drops onto it, straight down, from a hoist", "box", "cart"], ["A skateboarder rolls freely along a level street. A friend on a bridge drops a bag straight down into the skateboarder's arms", "bag", "skateboarder"]] as const);
      return {
        question: `${scene}. What happens to the speed of the ${it}?`,
        right: [`It drops, because the ${falls} has to be sped up`, `The ${falls} brings mass but no motion forward. The same momentum now has to move more.`],
        wrong: [["It stays the same, because nothing pushes backward", `Something does. The ${falls} arrives without any forward motion, and the ${it} has to get it up to speed. Meanwhile that holds the ${it} back.`, "only-one-counted"], ["It grows, because more mass has more drive", "More mass does not bring more momentum by itself. The forward momentum stays as it was, so more mass means less speed.", "momentum-is-speed"]],
        solution: [`Look along the way the ${it} moves. The ${falls} falls straight down, so it brings no momentum in that direction, and nothing from outside pushes that way.`, "So the momentum forward stays the same. It is shared by more mass now, and the speed drops."],
        sense: "The more falls in, the slower it goes. But it never stops, and it never turns back.",
        because: `The ${falls} ends up moving forward along with the ${it}. Something must have pushed it forward, and whatever did so was pushed backward.`,
      };
    },
    (r) => {
      const [event, stop, what, large] = r.pick([["A lump of wet clay flies against a brick wall and sticks", "the wall", "the clay", "the Earth"], ["An arrow flies into a tree trunk and stays there", "the tree", "the arrow", "the Earth"], ["A ball falls into mud and lies still", "the mud", "the ball", "the Earth"], ["A small meteorite crashes into the Moon", "the ground there", "the meteorite", "the Moon"], ["A car brakes to a stop on a level road", "the road", "the car", "the Earth"]] as const);
      return {
        question: `${event}. Where is the momentum of ${what} now?`,
        right: [`In ${stop}, and through it in ${large}`, `While ${what} was slowed down, it pushed on what stopped it, and handed over all it had. So much mass moves far too little for anyone to see.`],
        wrong: [["Nowhere, it was used up when it stopped", "Momentum is never used up. Whatever stops a thing takes the momentum over.", "momentum-used-up"], ["It has turned into heat", "The movement energy has. Heat is atoms jiggling in all directions, and all those arrows add up to nothing.", "momentum-used-up"]],
        solution: [`Something pushed on ${what} to stop it, so ${what} pushed back just as hard and for just as long.`, `Force times time is momentum. What ${what} lost went over into ${stop}, and through it into ${large}.`],
        sense: "Shared out over so much mass, it changes the speed by next to nothing.",
        because: `Let something as light as a small raft take the place of ${large}, and you would see it drift off when ${what} is stopped.`,
      };
    },
    (r) => {
      const [scene, inside, outside] = r.pick([["Two skaters glide along together on perfectly smooth ice", ["They pull on each other's hands", "One of them throws a ball to the other"], "One of them pushes against the railing"], ["Three people sit in a small cart that stands on level rails", ["They all push on the front wall from inside", "They swap places"], "Someone beside the rails gives the cart a shove"], ["Two astronauts float beside each other in space, holding on to a rope", ["They pull on the rope as hard as they can", "They push off from each other"], "One of them is hit by a small meteorite"], ["A boat with two people drifts on a still lake", ["They toss a heavy ball back and forth", "One of them pushes on the front of the boat"], "One of them pushes off from the bank with a pole"]] as const);
      return {
        question: `${scene}. Look at everything named here as one group. Which of these changes the group's total momentum?`,
        right: [outside, "This push comes from something that does not belong to the group. Its partner acts outside."],
        wrong: inside.map((text): [string, string, string] => [text, "Both ends of this push are inside the group. What one part gains, another part loses at the same moment.", "only-one-counted"]),
        solution: ["Draw a line around the group and ask for each push whether its partner acts inside or outside.", "Pushes with both ends inside can only pass momentum around. Only a push from outside changes the total."],
        sense: "That is why you cannot get a car to roll by pushing on the dashboard from inside.",
        because: "If pushes inside a group could change its total, a crowd in a closed box could make the box fly away.",
      };
    },
  ],
  2: [
    (r) => {
      const [scene, it, what] = r.pick([["A wagon full of sand rolls freely along level rails. The sand trickles out through a hole in the floor", "wagon", "sand"], ["A tank car rolls freely along level rails. Its bottom valve is open, and water runs straight down out of it", "tank car", "water"], ["A skater glides over smooth ice with a heavy backpack, slips out of the straps and just lets it drop", "skater", "backpack"], ["A sled glides over smooth ice, loaded with bricks. One after another the bricks slip through a gap and drop down", "sled", "bricks"]] as const);
      return {
        question: `${scene}. What happens to the speed of the ${it}?`,
        right: ["It stays the same, because nothing pushes it", `What falls out leaves with the speed that the ${it} has. It takes its own share of the momentum along, and nobody pushes the rest.`],
        wrong: [[`It grows, because the ${it} has less mass now`, `That would be so if the ${it} kept all the momentum. But what falls out is still moving forward and takes its share with it.`, "only-one-counted"], ["It drops, because it loses momentum", "It does lose momentum, but also mass, both in the same proportion. The speed is one divided by the other.", "momentum-is-speed"]],
        solution: [`At the moment it leaves, everything that falls out moves forward just as fast as the ${it}.`, "Nothing pushes the two apart along the way they move. So neither can change the speed of the other.", `The ${it} has less mass and less momentum now, both by the same share. Its speed stays.`],
        sense: "Compare the other case: something that falls in from above does slow it down, because it arrives without any motion forward.",
        because: `Imagine that the ${what} already lay loose beside the rest before. Each part glides along at the same speed by itself, so parting changes nothing.`,
      };
    },
    (r) => {
      const n = r.pick([50, 100, 200, 300]), kind = r.pick(["shell", "ball"]);
      return {
        question: `A firework ${kind} hangs still for an instant at the top of its flight, and just then it bursts into ${n} glowing pieces. What is the total momentum of all the pieces right after the burst?`,
        right: ["Zero, because the pushes cancel in pairs", "It was zero just before, and the pushes of the burst all have their partners among the pieces."],
        wrong: [["Very large, because every piece is fast", "Each piece does have much. But the pieces fly in all directions, and as arrows their momenta add up to nothing.", "arrows-as-numbers"], ["It points upward, because the firework was shot upward", "The Earth has pulled on it all the way up and taken that momentum back, bit by bit. At the top none is left.", "only-one-counted"]],
        solution: [`Just before the burst the ${kind} stands still, so its momentum is zero.`, "The burst pushes the pieces apart, but every push has its partner on another piece.", "Gravity does act from outside, but in such a short moment it adds next to nothing. So the total is still zero."],
        sense: "That is why a good firework makes a round ball, with as much on one side as on the other.",
        because: "By symmetry it could not be otherwise: which way should the total point, when no direction was special before the burst?",
      };
    },
    (r) => {
      const [scene, it, joins] = r.pick([["A flat railroad car rolls freely past a platform", "car", "runs along the platform at the same speed as the car and then steps over onto it"], ["A sled glides freely over smooth ice", "sled", "skates beside it at the same speed and then sits down on it"], ["A long raft drifts freely, without any wind", "raft", "paddles a canoe beside it at the same speed and then climbs over onto it"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${scene}. ${who} ${joins}. What happens to the speed of the ${it}?`,
        right: ["It stays the same, because the speeds are equal", `${who} already has the right speed and brings along just the share of momentum that is needed.`],
        wrong: [[`It drops, because the ${it} has more mass now`, `That would be right if ${who} had come on board from standing still. Here ${who} brings momentum too, not only mass.`, "only-one-counted"], [`It grows, because ${who} adds momentum`, `${who} adds momentum and mass in the same proportion. The speed is one divided by the other.`, "momentum-is-speed"]],
        solution: [`Before: the ${it} and ${who} move at the same speed, call it v.`, `Afterward both move together. The total momentum is (mass of the ${it} + mass of ${who}) × v, as it was before.`, "Divide by both masses, and v comes out again."],
        sense: "Stepping from one walking friend to another who walks at the same pace gives nobody a jolt.",
        because: `Seen from the ${it}, ${who} stands still next to it, and stepping over gently pushes nothing forward or back.`,
      };
    },
  ],
  3: [
    (r) => {
      const [it, place, name] = r.pick([["A flat open wagon", "level rails", "wagon"], ["An open freight car", "level rails", "car"], ["A low cart with an open tray", "a level road", "cart"], ["An open mine cart", "level rails", "cart"]] as const);
      return {
        question: `${it} rolls freely along ${place} in the rain. The rain falls straight down, and just as much water drips out again through holes in the floor. So the mass stays the same. What happens to the speed?`,
        right: ["It keeps dropping, because new rain has to be sped up", "The rain comes in without forward momentum, and it leaves again with some. So every drop carries a little away."],
        wrong: [["It stays the same, because the mass does", "The mass does, but the momentum does not. Follow one drop: it arrives with none and leaves with some.", "momentum-is-speed"], ["It stays the same, because falling water does not change the speed", "That is true for water that only drips out. But here each drop first has to be brought up to speed, and that costs.", "only-one-counted"]],
        solution: ["Follow one drop. It arrives with no motion forward.", `In the ${name} it is dragged up to the speed of the ${name}. That takes momentum from the ${name}.`, "When it drips out, it keeps that speed and takes the momentum with it. Nobody gives it back.", `So the ${name} loses a little with every drop, while its mass stays the same. It gets slower and slower.`],
        sense: "The rain works like a brake here, though it falls straight down.",
        because: `The drops that fall out were moving forward when they landed, and that motion can only have come from the ${name}.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), boat = r.pick(["a light canoe", "a small raft", "a rowing boat", "a long flat cart on smooth level rails"]), it = boat.includes("canoe") ? "canoe" : boat.includes("raft") ? "raft" : boat.includes("cart") ? "cart" : "boat", place = it === "cart" ? "" : " on a still lake";
      return {
        question: `${who} stands at one end of ${boat}${place}. Everything is at rest. ${who} walks to the other end and stops there. Leave out all drag. What has the ${it} done in the end?`,
        right: [`It has shifted the other way, and is at rest again`, `While ${who} walked, the ${it} had to move the other way. When ${who} stopped, it stopped too.`],
        wrong: [["It still glides the other way", `Then ${who} glides along with it, and the total would no longer be zero. It has been zero from the start.`, "only-one-counted"], ["Nothing, because it never moved", `While ${who} walked, ${who} had momentum. Something had to have as much the other way, and only the ${it} is there.`, "only-one-counted"]],
        solution: ["At the start nothing moves, so the total is zero, and there is no push from outside along the way.", `While ${who} walks, the ${it} must have equal momentum the other way. So it slides backward.`, `To stop, ${who} has to push the feet forward against the floor, and that stops the ${it} at the same moment.`, "Moving back for a while and then standing still means that it has shifted."],
        sense: "Anyone who has walked to the front of a canoe to step ashore knows how it backs away from the bank.",
        because: `The feet of ${who} push the floor backward when setting off and forward when stopping, equally much both times. So the ${it} is set in motion and stopped again.`,
      };
    },
    (r) => {
      const [scene, one, two, it] = r.pick([["A small boat has a sail and, fixed to its own deck, a large fan that blows into it. The sail catches all the wind and stops it", "The air pushes the sail forward", "the fan is pushed back by the air it blows", "boat"], ["Someone sits in a cart on level rails and holds a strong magnet on a rod in front of its iron nose", "The magnet pulls the cart forward", "the cart pulls the magnet, the arm that holds it and the seat backward", "cart"], ["Six people stand in a bus that is out of gear, and all of them push on its front wall from inside", "The hands push the wall forward", "the feet push the floor backward", "bus"], ["Someone stands in a large basket and pulls with all their strength on its two handles", "The hands pull the basket up", "the feet press it down", "basket"]] as const);
      return {
        question: `${scene}. Does the ${it} get going?`,
        right: [`No, inside the ${it} everything balances`, `${one}, but ${two}. Both ends of the push belong to the same ${it}.`],
        wrong: [[`Yes, because ${one.charAt(0).toLowerCase()}${one.slice(1)}`, `That is true, but it is only half of it: ${two}.`, "only-one-counted"], [`Only if the push is stronger than the friction, or than the weight`, "A stronger push makes both ends stronger. Between two parts of one thing the sum stays zero.", "only-one-counted"]],
        solution: [`Draw a line around the ${it} and everything on it. Is there a push that crosses the line?`, `${one}, and ${two}.`, "Both ends of this push lie inside the line. They add up to nothing.", `Without a push from outside the total momentum stays zero, and the ${it} stays where it is.`],
        sense: "In stories people pull themselves out of a swamp by their own hair. It fails for the same reason.",
        because: `Otherwise the ${it} would gain momentum while nothing else in the world gained any the other way.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [place, thing, goal] = r.pick([["floats at rest beside a space station, just out of reach, without a rope", "a heavy wrench", "the station"], ["sits in the middle of a frozen lake, on ice so smooth that nobody can walk or crawl on it", "a heavy boot", "the near bank"], ["floats at rest in the middle of a large room in a space station, out of reach of every wall. Air is far too thin to swim in", "a full water bottle", "the door"]] as const);
      return {
        question: `${who} ${place}. What is the best way for ${who} to get to ${goal}?`,
        right: [`Throw ${thing} away from ${goal}`, `What is thrown takes momentum one way, and ${who} gets as much the other way.`],
        wrong: [[`Throw ${thing} toward ${goal}`, `Then ${who} drifts off the other way, away from ${goal}. The two always part in opposite directions.`, "lost-direction"], ["Kick and wave the arms hard, as in swimming", "In water you push water backward. Here there is next to nothing to push backward, and the arms only push the rest of the body the other way. The total stays as good as zero.", "only-one-counted"]],
        solution: ["At rest the total momentum is zero, and nothing outside gives a push.", `So ${who} has to part with something. It gets momentum one way, and ${who} gets the same amount the other way.`, `To move toward ${goal}, throw it the opposite way, as hard as possible.`],
        sense: "The speed is small, but nothing uses it up. Slowly but surely it gets there.",
        because: `Film it and run the film backward: ${thing} comes flying, ${who} catches it and stops. That is a plain sticky crash, and it must obey the same law.`,
      };
    },
  ],
};

const beyondCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [source, light] = r.pick([["A lamp in space flashes once, all its light in one direction", "flash"], ["A laser on a satellite sends a short pulse out into empty space", "pulse"], ["An antenna far out in space sends a short radio signal in one direction", "signal"], ["A star throws out a burst of light on one side only", "burst"]] as const);
      return {
        question: `${source}. The ${light} has not met anything yet. Is the total momentum still what it was before?`,
        right: [`Yes, because the ${light} itself carries momentum`, `What the ${light} takes along one way, the sender got the other way at the moment it left.`],
        wrong: [[`No, momentum is missing until the ${light} hits something`, "A law with breaks in it would be no law. The momentum is on its way.", "momentum-used-up"], ["Yes, because light has no mass and so no momentum", "Light does push on what it hits. A comet's tail shows it.", "only-stuff-carries"], [`Yes, because the sender feels no push until the ${light} arrives somewhere`, `The sender cannot know whether the ${light} will ever hit anything. It is pushed at once.`, "needs-something-to-push-on"]],
        solution: ["The sender gets a tiny push backward while it sends.", `The ${light} carries the same amount forward. Count both, and the total has not changed at any moment.`],
        sense: "The push is tiny, but it has been measured many times.",
        because: "If something far away absorbs it a year later, that thing is pushed. The momentum for this push must have been somewhere all year.",
      };
    },
    (r) => {
      const [short, long, k, name] = r.pick([["violet light, 380 nanometers", "deep red light, 760 nanometers", 2, "violet"], ["ultraviolet light, 200 nanometers", "orange light, 600 nanometers", 3, "ultraviolet"], ["blue light, 450 nanometers", "infrared light, 900 nanometers", 2, "blue"], ["X-rays, 0.1 nanometers", "ultraviolet light, 100 nanometers", 1000, "X-ray"]] as const), part = k === 2 ? "half" : `1/${num(k)} of`;
      return {
        question: `Light comes in small portions, each with the momentum h / λ. Compare one portion of ${short} long from crest to crest, with one of ${long}. Which has more momentum?`,
        right: [`The ${name} one, ${times(k)} as much`, `λ stands below the line. With ${part} the wavelength, the momentum is ${times(k)} as large.`],
        wrong: [[`The other one, ${times(k)} as much, because its wave is longer`, "The fraction is turned over. The length of the wave stands below the line, so a longer wave carries less.", "upside-down"], ["Neither, because light has no mass and so no momentum", "It has no mass, that is true. But it can push, and what can push has momentum.", "only-stuff-carries"]],
        solution: ["p = h / λ, and h is the same for both.", `The ${name} one has ${part} the wavelength of the other. Dividing by a smaller λ makes p larger: ${times(k)} as much.`],
        sense: "The shorter the waves, the more a single portion of light can do. X-rays knock electrons out of atoms, and red light cannot.",
        because: "More waves packed into the same length mean more momentum, so tightly packed waves win.",
      };
    },
    (r) => {
      const [fast, share] = r.pick([["an electron in an old TV tube, at 90,000 km/s", "0.3"], ["a proton in a particle accelerator, at 270,000 km/s", "0.9"], ["a fast electron from a radioactive source, at 240,000 km/s", "0.8"]] as const), slow = r.some(["a jet plane at 250 m/s", "a rifle bullet at 900 m/s", "a space probe at 17 km/s", "the Earth on its way around the Sun, at 30 km/s", "a satellite at 7.8 km/s"], 2);
      return {
        question: "Light goes at 300,000 km/s. For which of these does p = m v give a momentum that is clearly wrong?",
        right: [capital(fast), `That is ${share} of light speed. There the root √(1 − v²/c²) is clearly smaller than 1.`],
        wrong: slow.map((text): [string, string, string] => [capital(text), "Fast for us, but tiny next to light. There the root differs from 1 by less than one part in a hundred million.", "newton-too-far"]),
        solution: ["Compare each speed with that of light, 300,000 km/s.", `Only ${fast.replace(/, at.*/, "")} comes near it, with ${share} of light speed.`, "The square of a small share is much smaller still, so for all the others the root is as good as 1."],
        sense: "At a tenth of light speed the error is half a percent. That is a good place to begin to watch out.",
        because: "Magnets that steer such fast particles have to be built with the corrected formula. For planes and bullets m v has always been good enough.",
      };
    },
  ],
  2: [
    (r) => {
      const [scene, shiny, black] = r.pick([["A strong beam of light hits a mirror straight on. Then the mirror is replaced by a black plate that swallows all the light", "mirror", "black plate"], ["A solar sail in space is a perfect mirror. Its twin is painted black and swallows all the sunlight. Both face the Sun", "mirror", "black sail"], ["Radio waves hit a metal plate that throws them straight back. Then a sheet that absorbs all of them takes its place", "metal plate", "absorbing sheet"]] as const);
      return {
        question: `${scene}. How do the two pushes compare?`,
        right: [`The push on the ${shiny} is twice as large`, "What arrives is not only stopped but sent back. Its momentum changes from +p to −p, by 2 p."],
        wrong: [["They are equal, because the same waves arrive", "The same arrives, but it does not leave in the same way. A bounce changes momentum more than a stop does.", "lost-direction"], [`The ${black} is pushed harder, because it takes everything in`, "It takes in all the energy and gets warm. But its push is only the p that arrived. The other one also has to send p back.", "only-one-counted"]],
        solution: ["Say that the momentum p arrives in some short time.", "If the waves are swallowed, the change is from p to 0. The push is p in that time.", "If they are thrown back, the change is from p to −p. That is 2 p, twice the push."],
        sense: "It is the same with a ball: one that bounces off you pushes you more than one that you catch, if both come equally fast.",
        because: "Do it in two halves. Stopping the waves takes one push, and sending them off again takes a second one just as large.",
      };
    },
    {
      question: "Two electric charges hang still, far apart. You quickly push one of them a little closer to the other. For a short moment the two pushes between them are not equal and opposite. Is momentum lost?",
      right: ["No, the difference sits in the field between them", "The news travels at the speed of light. What is missing in the two charges is on its way in the field."],
      wrong: [["Yes, for that short moment it is", "Not even then. The law holds at every instant, once you count what the field carries.", "momentum-used-up"], ["No, because the third law always holds, so the pushes must be equal", "In its simple form it does not hold here. The far charge cannot feel a change before the news has reached it.", "newton-too-far"], ["No, because there is only empty space between them, and that has no momentum", "There is an electric field in that space, and when it changes, it carries momentum.", "only-stuff-carries"]],
      solution: ["The charge that was moved feels a stronger push at once, because it is now in a stronger field.", "The far charge still feels the old push. A change in the field moves on only as fast as light.", "So for a moment the pushes on the two do not match, and the two together gain some momentum. In that same moment the field between them loses just as much. Count the field too, and the total is right."],
      sense: "Over 3 meters the news takes 10 billionths of a second. In daily life nobody notices.",
      because: "When a radio wave, which is just such a changing field, reaches a distant plate, it pushes it. So the field must have carried something there.",
    },
    (r) => {
      const [one, two, heavier] = r.pick([["An electron", "a proton", "proton"], ["An electron", "a neutron", "neutron"], ["A neutron", "a helium atom", "helium atom"], ["An electron", "a portion of light", ""]] as const);
      return {
        question: `${one} and ${two} have the same wavelength λ. How do their momenta compare?`,
        right: ["They are equal", "p = h / λ holds for everything, with the same h. Same wavelength, same momentum."],
        wrong: [heavier ? [`The ${heavier} has more, because it is heavier`, `It is heavier, and therefore slower. Its m v comes out the same.`, "newton-too-far"] : ["The electron has more, because light has no mass", "Light needs no mass for it. Its momentum is h / λ, just like that of the electron.", "only-stuff-carries"], ["You cannot say without their speeds", "The speeds would be needed for m v. The wavelength alone tells the momentum here.", "newton-too-far"]],
        solution: ["For very small things the momentum shows in the wavelength: p = h / λ.", "h is one fixed number of nature, the same for all.", "The same λ on the bottom gives the same p. Neither mass nor speed has to be known."],
        sense: heavier ? `So the ${heavier} must be the slower one, by as much as it is heavier.` : "People look at crystals with both, X-rays and electrons. What counts is the wavelength. It must not be much longer than the gaps between the atoms.",
        because: "Send both at the same crystal. Waves of equal length are bent to the same spots, and the sideways kick they need for that is the same.",
      };
    },
  ],
  3: [
    (r) => {
      const scene = r.pick(["A particle in a detector is at rest. It vanishes completely and turns into light", "In a hospital scanner an electron meets its opposite, a positron. The pair is at rest, vanishes completely and turns into light", "A small unstable particle is at rest. After a while it falls apart into nothing but light"]);
      return {
        question: `${scene}. Nothing else is left. Can all of it go off as one single flash, in one direction?`,
        right: ["No, at least two flashes must go different ways", "Before, the momentum was zero. One flash alone would carry some, with nothing to balance it."],
        wrong: [["Yes, because light has no mass and so no momentum", "Light has no mass, but it does have momentum, h / λ for each portion. That can never be zero.", "only-stuff-carries"], ["Yes, as long as the energy comes out right", "Energy alone does not decide. Momentum has to add up as well, and it would be zero before and not zero after.", "energy-always-kept"]],
        solution: ["At rest the momentum is zero.", "A single flash carries momentum in its direction, however weak it is. Then the total would not be zero.", "Two flashes can balance: equally strong, equal wavelengths, exactly opposite directions."],
        sense: "Hospital scanners use just this. They look for two flashes on opposite sides, and know that the source lies on the line between them.",
        because: "Nature would have to choose one direction for the single flash, though nothing about a thing at rest points anywhere.",
      };
    },
    (r) => {
      const [lamp, far] = r.pick([["A lamp at the left end", "right"], ["A lamp at the right end", "left"]] as const), box = r.pick(["A closed box floats in empty space", "A long closed tube floats at rest far from any planet"]), it = box.includes("tube") ? "tube" : "box", other = far === "right" ? "left" : "right";
      return {
        question: `${box}. ${lamp} sends one flash to the ${far} end, where a black wall swallows it. What does the ${it} do?`,
        right: [`It drifts a tiny bit to the ${other}, and then it stops`, `The flash carries momentum to the ${far}. As long as it flies, the ${it} has as much the other way. When the wall swallows it, both are gone.`],
        wrong: [["Nothing at all, because light has no mass", "It has no mass, but it has momentum, and so the lamp is pushed back when the flash leaves.", "only-stuff-carries"], ["It stays at rest until the flash arrives, and drifts off then", `The lamp is pushed at the moment when the flash leaves, not when it lands.`, "needs-something-to-push-on"], [`It drifts to the ${other} and goes on drifting`, `When the wall swallows the flash, the ${it} gets its momentum back. The total was zero, so it stands still again.`, "only-one-counted"]],
        solution: [`At first all is at rest, so the total is zero and stays zero.`, `The flash leaves to the ${far} with a little momentum. So the ${it} gets as much the other way and drifts.`, `At the other end the wall takes the momentum of the flash. That cancels the drift exactly, and the ${it} stops.`],
        sense: "It is like someone who walks from one end of a canoe to the other. Afterward the canoe has shifted a little.",
        because: `Replace the flash by a ball that is thrown and caught inside, and everybody agrees on this drift. Light only does it far more weakly.`,
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "equal-pairs", name: "Every push has two ends", concept: true,
    spot: "The question asks who is pushed harder, what the partner of a force is, or how anything can move if every push has an equal one against it.",
    teach: [
      "Stretch a rubber band between your two hands. It pulls the left hand to the right and the right hand to the left. Now try to make it pull one hand harder than the other. You cannot. There is one band, and it has two ends. Every push and every pull in the world is like that.",
      "So finding the partner of a force is only grammar. \"The Earth pulls the book.\" Swap the two names: \"The book pulls the Earth.\" If you also had to change the verb, or bring in a third thing, you have found some other force.",
      "Equal pushes do not have equal effects. A beetle and a windshield press on each other equally hard. The car does not notice, and for the beetle it is the end. The law a = F / m has the same F for both and a very different m.",
      "And since the two ends are on two different things, they never cancel. To see how one thing moves, count only the ends that touch that thing.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 10, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, sliders: ["mass1", "mass2", "velocity1"] },
      guess: "The orange cart is ten times as heavy as the green one. When they hit, which of them is pushed harder? Run it and note how much each velocity changes. Then multiply each change by the mass.",
      saw: "Orange drops from 2 to 1.64 m/s, and green jumps from 0 to 3.64 m/s. So the green one changes ten times as much. But times the mass both come out alike, 3.6 kg·m/s. The push was equally large at both ends.",
    },
    plan: [
      "Say the force as a sentence: who pushes or pulls whom?",
      "For the partner, swap the two names. The size is the same, the direction is opposite.",
      "To see how a thing moves, list only the forces on that thing.",
      "Then divide by its mass. Only here do heavy and light things differ.",
    ],
    say: {
      ask: "If a wall pushes back exactly as hard as I push it, why do I roll away on my skateboard? Shouldn't it cancel?",
      points: ["There are two pushes, equal and opposite", "One acts on the wall, the other on you", "Only forces on the same thing can cancel", "On you there is only the push of the wall, so you speed up"],
      model: "The two pushes are equal, but they act on two different things. Mine acts on the wall, and the wall's acts on me. To see how I move, only the forces on me count, and there is just that one. So I roll away. The wall gets my push, but it is fixed to the Earth, so nobody sees it move.",
    },
    step: "Push and you are pushed",
    before: { lesson: "newtons-laws", what: "what a force does to a mass, and why all the forces on one thing have to be added up" },
    make: fromCases(pairCases),
  },
  {
    id: "same-total", name: "The total stays the same",
    spot: "Two things meet, stick together, or change their speeds in a hit, and you are asked for a speed afterward.",
    teach: [
      "Imagine that the crash happens behind a curtain. You see what rolls in, and later you see what comes out. Behind the curtain there may be glue, springs or fireworks. One thing you can bet on without looking: all the m v that comes out adds up to what went in.",
      "So keep a book. From the left comes 4 kg at 3 m/s and brings +12. From the right comes 2 kg at 3 m/s and brings −6. Now there are +6 units behind the curtain, whatever happens there.",
      "What comes out has to carry those 6. If it is one lump of 6 kg, it comes out at 1 m/s, to the right. If the two come out separately, many pairs of speeds would do, and you need one more fact, such as the speed of one of them.",
      "When things meet at a right angle, keep two books, one for each direction. Nothing ever moves from one book to the other.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 4, mass2: 2, bounciness: 0, velocity1: 3, velocity2: -3 }, sliders: ["bounciness", "velocity1", "velocity2"] },
      guess: "With bounciness 0 the carts stick. How fast will the lump go, and which way? Then set the bounciness to 1. Will the total momentum come out larger, smaller or the same?",
      saw: "Stuck together they go on at 1 m/s to the right. With a perfect bounce orange goes back at 1 m/s and green leaves at 5 m/s. That is quite another crash, but 4 × (−1) + 2 × 5 is 6 again.",
    },
    plan: [
      "Choose which way is plus, and give every velocity its sign.",
      "Add up m v for everything before the hit.",
      "Write down what there is afterward. Things that stick count as one mass.",
      "Set the two totals equal and solve for what is asked.",
      "Check: does the sign fit, and is the speed between those before if they stick?",
    ],
    say: {
      ask: "How can you know the speed after a crash if you have no idea how hard the two hit each other?",
      points: ["The pushes in the crash come in equal and opposite pairs", "What one gains in momentum, the other loses", "So the total of m v is the same before and after", "If they stick, the total mass shares that momentum"],
      model: "I do not need to know. However hard they push, each push has a partner on the other thing, just as strong and just as long. So what one gains in mass times velocity, the other loses. I add it up before the crash, with signs, and afterward the same total is still there. If they stick, I divide it by both masses together.",
    },
    step: "Work one through: two carts meet",
    before: { lesson: "newtons-laws", what: "momentum as mass times velocity, and force as the change of momentum per second" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const [thing, masses, speeds] = r.pick([["cart", [1, 2, 3, 4, 5, 6], [1, 2, 3, 4]], ["skater", [40, 50, 60, 70, 80], [2, 3, 4, 5, 6]], ["bumper car", [200, 250, 300], [1, 2, 3]], ["bowling ball", [4, 5, 6, 7], [3, 4, 5, 6]]] as const);
          const [m1, m2] = [r.pick(masses), r.pick(masses)], [v1, v2] = [r.pick(speeds), r.pick(speeds)], one = m1 * v1, two = m2 * v2, total = one - two, unit = "kg·m/s";
          if (total === 0) return null;
          return {
            question: `${A(m1)} ${thing} moves to the right at ${v1} m/s, and ${a(m2)} ${thing} moves to the left at ${v2} m/s. Right counts as plus. What is their total momentum?`,
            right: { text: `${num(total)} ${unit}`, value: total, why: `Right is plus and left is minus: ${num(one)} − ${num(two)} = ${num(total)}.` },
            wrong: [
              opt("lost-direction", `${num(one + two)} ${unit}`, one + two, "You counted both as plus. The one that moves to the left brings a minus.", `${m1} × ${v1} + ${m2} × ${v2} = ${num(one + two)}`),
              opt("lost-direction", `${num(-total)} ${unit}`, -total, "The size is right. But right counts as plus here, so the signs are the other way around.", `−${num(one)} + ${num(two)} = ${num(-total)}`),
              opt("masses-left-out", `${num((m1 + m2) * (v1 - v2))} ${unit}`, (m1 + m2) * (v1 - v2), "You gave both masses the difference of the speeds. Each mass goes only with its own velocity.", `${v1} − ${v2} = ${num(v1 - v2)}`, `${num(m1 + m2)} × ${br(v1 - v2)} = ${num((m1 + m2) * (v1 - v2))}`),
              opt("only-one-counted", `${num(one)} ${unit}`, one, `That is only the first ${thing}. The other one brings momentum too.`, `${m1} × ${v1} = ${num(one)}`),
            ],
            solution: [`The first one moves to the right, so its momentum is ${m1} × ${v1} = ${num(one)}.`, `The second one moves to the left, so its velocity is −${v2} m/s and its momentum is ${m2} × (−${v2}) = −${num(two)}.`, `Together: ${num(one)} − ${num(two)} = ${num(total)} ${unit}.`],
            sense: `If they stuck together, they would go on to the ${total > 0 ? "right" : "left"}.`,
            proof: () => (m1 + m2) * stick(m1, v1, m2, -v2).v,
          };
        }
        const [m1, v, m2, story] = r.pick([
          () => { const m = 1000 * r.pick([20, 30, 40, 60, 80]), k = 1000 * r.pick([20, 30, 40, 60, 80]), s = r.pick([1, 1.2, 1.5, 2, 2.4, 3]); return [m, s, k, `${A(m)} railroad car rolls at ${s} m/s into ${a(k)} one that stands still. They couple and roll on together.`] as const; },
          () => { const m = r.pick([45, 50, 60, 70, 80, 90]), k = r.pick([30, 40, 50, 60, 70]), s = r.pick([3, 4, 5, 6, 7]); return [m, s, k, `${A(m)} skater glides at ${s} m/s up to ${a(k)} skater who stands still, and holds on. They glide on together.`] as const; },
          () => { const m = r.pick([24, 27, 30, 32, 36, 40]), k = r.pick([6, 8, 9, 10, 12]), s = r.pick([2, 2.5, 3, 4]); return [m, s, k, `${A(m)} child runs at ${s} m/s and jumps onto ${a(k)} sled that stands on smooth ice. Child and sled glide on together.`] as const; },
          () => { const m = r.pick([0.2, 0.3, 0.4, 0.6]), k = r.pick([0.2, 0.3, 0.4, 0.6, 0.8, 1.2]), s = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]); return [m, s, k, `On an air track ${a(m)} glider moves at ${s} m/s into ${a(k)} glider at rest. A bit of clay makes them stick, and they glide on together.`] as const; },
          () => { const m = r.pick([180, 200, 240, 250, 300]), k = r.pick([180, 200, 240, 250, 300]), s = r.pick([1, 1.5, 2, 2.5, 3]); return [m, s, k, `${A(m)} bumper car with its driver rolls at ${s} m/s into ${a(k)} one that stands still. The two hook together.`] as const; },
        ])();
        const p = m1 * v, all = m1 + m2, after = p / all;
        if (!neat(after)) return null;
        return {
          question: `${story} How fast?`,
          right: { value: after, why: `The total is ${num(m1)} × ${v} = ${num(p)}, and now ${num(all)} kg share it: ${num(p)} / ${num(all)} = ${num(after)} m/s.` },
          wrong: [
            no("masses-left-out", v / 2, "You halved the speed. That is right only when both have the same mass.", `${v} / 2 = ${num(v / 2)} m/s`),
            no("only-one-counted", p / m2, `You divided by the second mass alone. But the first one is still there and moves along.`, `${num(p)} / ${num(m2)} = ${num(p / m2)} m/s`),
            no("energy-always-kept", v * Math.sqrt(m1 / all), "You kept the movement energy. In a sticky crash part of it turns into heat. Momentum is what stays.", "½ m v² before = ½ m v² after", `v = ${v} × √(${num(m1)} / ${num(all)}) = ${num(v * Math.sqrt(m1 / all))} m/s`),
            no("stopped-early", p, `${num(p)} is the total momentum. Now share it out over both masses.`, `${num(m1)} × ${v} = ${num(p)}`),
          ],
          typed: { unit: "m/s", hint: "First find the total momentum. Afterward, how many kilograms have to share it?" },
          solution: [`Before, only the first one moves. The total momentum is ${num(m1)} × ${v} = ${num(p)} kg·m/s.`, `Afterward ${num(m1)} + ${num(m2)} = ${num(all)} kg move together, and the total is still ${num(p)}.`, `So the speed is ${num(p)} / ${num(all)} = ${num(after)} m/s.`],
          sense: `It must be less than ${v} m/s, because more mass shares the same momentum.`,
          proof: () => stick(m1, v, m2, 0).v,
        };
      }
      if (level === 2) {
        const [masses, speeds, tell] = r.pick([
          [[70, 80, 85, 90, 95, 100, 110], [3, 4, 5, 6, 7, 8], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} football player jumps for a pass and flies to the right at ${v} m/s. ${meet ? `${n} opponent flies toward the first at ${w} m/s` : `${n} opponent is ahead and flies the same way at ${w} m/s`} and grabs hold in midair.`],
          [[20000, 30000, 40000, 50000, 60000, 80000], [0.5, 1, 1.5, 2, 2.5, 3], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} railroad car rolls to the right at ${v} m/s. ${meet ? `${n} car comes toward it at ${w} m/s` : `Ahead of it ${n.toLowerCase()} car rolls the same way at ${w} m/s`}, and they couple.`],
          [[1, 1.5, 2, 2.5, 3, 4, 5], [1, 1.5, 2, 3, 4, 5], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} lump of clay slides to the right over smooth ice at ${v} m/s. ${meet ? `${n} lump comes toward it at ${w} m/s` : `Ahead of it ${n.toLowerCase()} lump slides the same way at ${w} m/s`}, and they stick.`],
          [[45, 50, 60, 70, 75, 80, 90], [2, 3, 4, 5, 6], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} skater glides to the right at ${v} m/s. ${meet ? `${n} skater comes toward the first at ${w} m/s` : `Ahead, ${n.toLowerCase()} skater glides the same way at ${w} m/s`}, and they hold on to each other.`],
        ] as const);
        const m1 = r.pick(masses), m2 = r.pick(masses), all = m1 + m2, w1 = r.pick(speeds);
        const meet = r.chance(0.7), w2 = r.pick(speeds), v2 = meet ? -w2 : w2, p1 = m1 * w1, p2 = m2 * v2, total = p1 + p2, after = total / all;
        if ((!meet && w2 >= w1) || Math.abs(after) < 0.08 * w1) return null;
        return {
          question: `${tell(A(m1), w1, A(m2), w2, meet)} Right counts as plus. What is their velocity right afterward, with its sign?`,
          right: { value: after, why: `The total is ${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}, and ${num(total)} / ${num(all)} = ${num(after)} m/s.` },
          wrong: [
            no("lost-direction", (p1 - p2) / all, meet ? "You added the two as if they moved the same way. The second one comes from the right, so its velocity is negative." : "You took the second one away. But it moves the same way as the first, so both count as plus.", `${num(p1)} ${p2 < 0 ? "+" : "−"} ${num(Math.abs(p2))} = ${num(p1 - p2)}`, `${num(p1 - p2)} / ${num(all)} = ${num((p1 - p2) / all)} m/s`),
            no("masses-left-out", (w1 + v2) / 2, "That is the middle of the two velocities. The heavier one has more say, so the masses have to come in.", `(${w1} ${v2 < 0 ? "−" : "+"} ${w2}) / 2 = ${num((w1 + v2) / 2)} m/s`),
            no("stopped-early", total, `${num(total)} is the total momentum. Now divide it by both masses together.`, `${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}`),
            no("only-one-counted", total / m1, "You divided by the first mass alone. Both move afterward.", `${num(total)} / ${num(m1)} = ${num(total / m1)} m/s`),
            no("lost-direction", -after, "The size is right. Check the sign: right counts as plus.", `${num(-total)} / ${num(all)} = ${num(-after)} m/s`),
          ],
          typed: { unit: "m/s", hint: "Give each velocity its sign first. Then add up m v, and share the total among both." },
          solution: [`Right is plus. The first one brings ${num(m1)} × ${w1} = ${num(p1)} kg·m/s.`, `The second one moves to the ${meet ? "left" : "right"}, so it brings ${num(m2)} × ${br(v2)} = ${num(p2)} kg·m/s.`, `The total is ${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}, and it stays the same.`, `Afterward ${num(all)} kg move together: ${num(total)} / ${num(all)} = ${num(after)} m/s, so to the ${after > 0 ? "right" : "left"}.`],
          sense: `It lies between the two velocities before, ${num(v2)} and ${w1} m/s, as it must when things stick.`,
          proof: () => stick(m1, w1, m2, v2).v,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, masses, speeds, where, stay] = r.pick([["car", [900, 1000, 1200, 1500, 1800, 2000], [8, 10, 12, 14, 15, 16, 18, 20], "on an icy crossing", "They lock together and slide on as one wreck"], ["skater", [40, 50, 60, 70, 80, 90], [2, 3, 4, 5, 6, 7], "on smooth ice", "They grab each other and glide on together"], ["lump of clay", [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], "on smooth ice", "They stick and slide on together"]] as const);
        const m1 = r.pick(masses), m2 = r.pick(masses), v1 = r.pick(speeds), v2 = r.pick(speeds), all = m1 + m2, e = m1 * v1, n = m2 * v2, total = Math.hypot(e, n), after = total / all, [T] = fit([total], [(t) => t / all, after]);
        return {
          question: `${A(m1)} ${thing} moves east at ${v1} m/s. ${A(m2)} ${thing} moves north at ${v2} m/s. They meet ${where}. ${stay}. How fast?`,
          right: { value: after, why: `East ${num(e)}, north ${num(n)}, at a right angle: √(${num(e)}² + ${num(n)}²) = ${T}. Shared among ${num(all)} kg that is ${num(after)} m/s.` },
          wrong: [
            no("arrows-as-numbers", (e + n) / all, "You added the two momenta like plain numbers. One points east and the other north, so use Pythagoras.", `${num(e)} + ${num(n)} = ${num(e + n)}`, `${num(e + n)} / ${num(all)} = ${num((e + n) / all)} m/s`),
            no("masses-left-out", Math.hypot(v1, v2), "You put the two speeds together and left the masses out. Do it with m v, and divide by the whole mass at the end.", `√(${v1}² + ${v2}²) = ${num(Math.hypot(v1, v2))} m/s`),
            no("stopped-early", total, `That is the size of the total momentum. Now divide by the ${num(all)} kg that carry it.`, `√(${num(e)}² + ${num(n)}²) = ${T}`),
            no("arrows-as-numbers", Math.abs(e - n) / all, "You took one from the other. That is right only when they come from opposite directions.", `(${num(Math.max(e, n))} − ${num(Math.min(e, n))}) / ${num(all)} = ${num(Math.abs(e - n) / all)} m/s`),
          ],
          typed: { unit: "m/s", hint: "Keep two books, one for east and one for north. Put them together only at the end." },
          solution: [`East: only the first one brings momentum, ${num(m1)} × ${v1} = ${num(e)} kg·m/s.`, `North: only the second one does, ${num(m2)} × ${v2} = ${num(n)} kg·m/s.`, `Each of the two stays the same in the crash. At a right angle they make √(${num(e)}² + ${num(n)}²) = ${T} kg·m/s.`, `Afterward ${num(all)} kg carry it, so the speed is ${T} / ${num(all)} = ${num(after)} m/s.`],
          sense: thing === "car" ? "The police work backward in just this way. From the direction and length of the marks they find how fast each car came." : "It must be slower than the faster of the two was, because now all the mass has to share what they brought.",
          proof: () => Math.hypot(stick(m1, v1, m2, 0).v, stick(m2, v2, m1, 0).v),
        };
      }
      if (kind === 1) {
        const [m1, v1, m2, after1, story, first, second] = r.pick([
          () => { const v = r.pick([38, 40, 42, 45, 48]), w = Math.round(v * r.pick([0.66, 0.68, 0.7, 0.72])); return [0.2, v, 0.046, w, `A 0.2 kg golf club head swings at ${v} m/s and hits a 0.046 kg ball at rest. Right afterward the club head still goes forward at ${w} m/s.`, "club head", "ball"] as const; },
          () => { const v = r.pick([350, 400, 500, 600, 800]), w = v - 50 * r.int(2, 4), m = r.pick([0.008, 0.01, 0.012]), M = r.pick([0.5, 1, 1.5, 2]); return [m, v, M, w, `${A(m)} bullet hits a ${M} kg block of wood at ${v} m/s. The block lies on smooth ice. The bullet goes right through and comes out at ${w} m/s.`, "bullet", "block"] as const; },
          () => { const m = r.pick([5, 6, 7]), v = r.pick([6, 7, 8]), w = round(v * r.pick([0.6, 0.65, 0.7])); return [m, v, 1.5, w, `${A(m)} bowling ball hits a 1.5 kg pin straight on at ${v} m/s and rolls on at ${num(w)} m/s right after the hit.`, "ball", "pin"] as const; },
          () => { const m = r.pick([0.2, 0.3, 0.4, 0.5]), M = m * r.pick([2, 3, 4]), v = r.pick([1, 1.5, 2, 2.5, 3]), w = -round(v * r.pick([0.1, 0.2, 0.25])); return [m, v, round(M), w, `On an air track ${a(m)} glider hits ${a(round(M))} glider at rest, at ${v} m/s, and bounces straight back at ${num(-w)} m/s.`, "first glider", "second one"] as const; },
          () => { const v = r.pick([25, 30, 35, 40]), M = r.pick([2, 3, 4, 5]), w = -round(v * r.pick([0.3, 0.4, 0.5])); return [0.17, v, M, w, `A 0.17 kg hockey puck hits a ${M} kg box that stands on the ice, at ${v} m/s, and bounces straight back at ${num(-w)} m/s.`, "puck", "box"] as const; },
        ])();
        const p = m1 * v1, left = m1 * after1, got = p - left, v2 = got / m2;
        const apart = (v2 - after1) / v1;
        if (first !== "bullet" && (apart < 0.1 || apart > 0.95)) return null;
        return {
          question: `${story} How fast does the ${second} move off?`,
          right: { value: v2, why: `The ${first} had ${num(p)} and has ${num(left)} left, so the ${second} got ${num(got)}. ${num(got)} / ${num(m2)} = ${num(v2)} m/s.` },
          wrong: [
            ...(after1 < 0 ? [no("lost-direction", (p + left) / m2, `The ${first} comes back, so its momentum afterward is negative. The ${second} must have more than the ${first} brought, not less.`, `${num(p)} − ${num(-left)} = ${num(p + left)}`, `${num(p + left)} / ${num(m2)} = ${num((p + left) / m2)} m/s`)] : []),
            no("only-one-counted", p / m2, `You gave the ${second} all of the momentum. But the ${first} still has some of its own afterward.`, `${num(p)} / ${num(m2)} = ${num(p / m2)} m/s`),
            no("masses-left-out", v1 - after1, `You passed the lost speed on. What is passed on is momentum, and the ${second} has another mass.`, `${v1} − ${br(after1)} = ${num(v1 - after1)} m/s`),
            no("stopped-early", got, `That is the momentum of the ${second}. Divide it by its mass.`, `${num(p)} − ${br(left)} = ${num(got)}`),
          ],
          typed: { unit: "m/s", hint: `How much momentum does the ${first} have before, and how much after? The rest went to the ${second}.` },
          solution: [`Forward is plus. Before, the ${first} has ${num(m1)} × ${v1} = ${num(p)} kg·m/s, and the ${second} has none.`, `Afterward the ${first} has ${num(m1)} × ${br(after1)} = ${num(left)} kg·m/s.`, `The total is still ${num(p)}, so the ${second} has ${num(p)} − ${br(left)} = ${num(got)} kg·m/s.`, `Its speed is ${num(got)} / ${num(m2)} = ${num(v2)} m/s.`],
          sense: after1 < 0 ? `The ${second} gets even more than the ${first} brought, because the ${first} was not only stopped but sent back.` : first !== "bullet" ? `The ${first} hits something much lighter. So it goes on, only slower, and the ${second} shoots off ahead of it.` : `The bullet was very fast, but it has little mass, and it kept a part of its momentum.`,
          proof: () => { let q = v1, w = 0; const portion = p / 20000; while (q > after1) { q -= portion / m1; w += portion / m2; } return w; },
        };
      }
      const n = r.int(2, 5), k = r.int(1, 2), m = 1000 * r.pick([15, 20, 25, 30, 40]), v = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2, 2.4]), after = (k * v) / (k + n);
      return {
        question: `${k === 1 ? `A railroad car of ${num(m)} kg rolls` : `Two coupled railroad cars of ${num(m)} kg each roll`} at ${v} m/s toward ${n} cars of the same kind that stand on the track one behind the other, with gaps between them. At every hit the cars couple. How fast does the whole row roll in the end?`,
        right: { value: after, why: `The momentum of ${k === 1 ? "one car" : "two cars"} is shared by ${k + n} cars in the end: ${v} × ${k} / ${k + n} = ${num(after)} m/s.` },
        wrong: [
          no("masses-left-out", v / 2 ** n, k === 1 ? "You halved the speed at every hit. Only the first hit can halve it. Later the row is heavier, so a new car slows it down less." : "You halved the speed at every hit. But two cars roll into one, so not even the first hit halves it, and later ones slow the row down even less.", `${v} / 2, and again for each of the ${n} hits`, `${v} / ${2 ** n} = ${num(v / 2 ** n)} m/s`),
          no("only-one-counted", (k * v) / n, `You shared the momentum among the ${n} cars that were hit. The ${k === 1 ? "first car rolls" : "first two roll"} along as well.`, `${k === 1 ? v : `2 × ${v}`} / ${n} = ${num((k * v) / n)} m/s`),
          no("energy-always-kept", v * Math.sqrt(k / (k + n)), "You kept the movement energy. At every coupling a part of it turns into noise and heat.", `${v} × √(${k} / ${k + n}) = ${num(v * Math.sqrt(k / (k + n)))} m/s`),
          no("only-one-counted", v / n, "You left out the cars that rolled in: there are two of them, at the start and also at the end.", `${v} / ${n} = ${num(v / n)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Do not go through the hits one by one. Compare the very beginning with the very end." },
        solution: [`In every hit the pushes come in pairs. So the total momentum is the same at the very beginning and at the very end.`, `At first ${k === 1 ? "one car carries" : "two cars carry"} it: ${k * m === m ? num(m) : `${num(2 * m)}`} × ${v} = ${num(k * m * v)} kg·m/s.`, `In the end ${k + n} cars carry it, ${num((k + n) * m)} kg.`, `${num(k * m * v)} / ${num((k + n) * m)} = ${num(after)} m/s. The mass of a single car cancels, so it was not even needed.`],
        sense: "The gaps between the cars make no difference either. They only decide how long it all takes.",
        proof: () => { let speed = v; for (let i = 0; i < n; i++) speed = stick(k + i, speed, 1, 0).v; return speed; },
      };
    },
  },
  {
    id: "outside-push", name: "Only a push from outside counts", concept: true,
    spot: "Something falls in, drops out, bursts or moves about inside a group of things, and you are asked what happens to the motion of the whole.",
    teach: [
      "Sit in a car that stands on a level road with its brakes off, and push on the dashboard with all your strength. Nothing rolls. Get out and push from behind, and the car moves. It is the same push on the same car. But from inside, your back presses on the seat just as hard the other way. Both ends of the push are in the car.",
      "So draw a line around everything you look at. A push with both ends inside the line can pass momentum around, but it never changes the total. Only a push that crosses the line can do that.",
      "Then go direction by direction. When rain falls straight down into a rolling wagon, there are pushes up and down. Nothing pushes along the rails. So along the rails the momentum stays as it is, and only has to be shared by more mass.",
      "When something leaves, ask what it takes along. Sand that drops out of a rolling wagon leaves at the speed of the wagon. It takes its own share of the momentum, and the rest keeps its speed.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 3, mass2: 1, bounciness: 0, velocity1: 2, velocity2: 0 }, sliders: ["mass2", "velocity1"] },
      guess: "Take the green cart for a load of sand. It has no motion along the track, and the orange cart picks it up. How fast do the two go on with 1 kg of sand, with 3 kg, and with 9 kg? Could enough sand stop them completely?",
      saw: "They go on at 1.5 m/s, at 1 m/s, and at 0.5 m/s. The total momentum reads 6 before and after, every time. It is only shared by more mass. So more sand makes it slower and slower, but nothing here can bring it to a stop.",
    },
    plan: [
      "Draw a line around all the things that take part.",
      "Look for pushes that cross the line, and in which direction they point.",
      "In every direction without such a push, the total momentum stays the same.",
      "For what joins or leaves: how much mass does it have, and how much momentum in that direction?",
      "Speed is momentum divided by mass. Only now say what happens to it.",
    ],
    say: {
      ask: "Sand falls into a rolling wagon and slows it down. Then why doesn't the wagon get faster again when the sand runs out through a hole?",
      points: ["Falling in, the sand brings mass but no forward motion", "The wagon has to share its momentum with it", "Running out, the sand moves forward as fast as the wagon", "It takes its own share of momentum along, so the rest keeps its speed"],
      model: "When it falls in, the sand has no forward motion, so the wagon has to give it some, and gets slower. When it runs out, the sand already moves as fast as the wagon. It keeps that speed as it falls and takes its share of momentum with it. Nobody gives anything back to the wagon, so its speed just stays.",
    },
    step: "A whole crowd of things",
    make: fromCases(outsideCases),
  },
  {
    id: "pushed-apart", name: "Pushed apart from rest",
    spot: "Things are at rest or glide together, and then one throws, shoots or pushes the other away. Or two carts race to the two ends of a track.",
    teach: [
      "Tie two carts together with a squeezed spring between them. Nothing moves, so the total is zero. Now cut the thread. Whatever the spring does, the total has to stay zero. If one cart gets +6, the other gets −6. There is no other way.",
      "The same momentum can mean very different speeds. 6 units are a brisk 6 m/s for a 1 kg cart and a calm 2 m/s for a 3 kg cart. Three times the mass, a third of the speed.",
      "Both run for the same time, so the distances are shared in the same way. While the 3 kg cart makes one step, the 1 kg cart makes three. Together that is four steps. So cut the whole track into four equal parts, and give the light one three of them.",
      "If everything was already moving before the push, the total is not zero. Write it down first, and share it out afterward.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 3, bounciness: 1, velocity1: 3, velocity2: -1 }, sliders: ["mass1", "mass2", "velocity1", "velocity2"] },
      guess: "Here 1 kg comes in at 3 m/s and 3 kg at 1 m/s the other way, so the total is zero. In the middle of a perfect bounce the carts are like a squeezed spring about to let go. How fast will each one leave?",
      saw: "They part at 3 and 1 m/s. The light one goes three times as fast, and the total still reads 0. Try 2 kg against 4 kg at 2 m/s and 1 m/s: again the speeds share out against the masses.",
    },
    plan: [
      "What is the total before the push? At rest it is zero.",
      "Write m v for each part afterward, with a sign for the direction.",
      "From rest: the two sizes are equal, so mass times speed on one side is mass times speed on the other.",
      "For distances in the same time, share the way like the speeds: the light one gets more.",
      "Check: the heavier one must come out slower.",
    ],
    say: {
      ask: "Why does a cannon roll back only slowly when the ball flies off so fast? Aren't both pushed equally hard?",
      points: ["Both are pushed equally hard, and for the same time", "So both get the same momentum, in opposite directions", "Momentum is mass times velocity", "The cannon has far more mass, so the same momentum is a small speed"],
      model: "Yes, both are pushed equally hard and for the same time, so both get the same amount of momentum, in opposite directions. But momentum is mass times velocity. The ball has little mass, so it needs a high speed for that amount. The cannon has perhaps two hundred times the mass, so it gets there with a two hundredth of the speed.",
    },
    step: "Put it to the test",
    make: (r, level): Made | null => {
      if (level === 1) {
        const back = r.chance(0.3);
        const [m, v0, M, story, small, big, unit = "m/s", mass = "kg"] = r.pick<() => readonly [number, number, number, (at: string) => string, string, string, string?, string?]>([
          () => { const m = r.pick([2, 3, 4, 5, 6]), v = r.pick([3, 4, 5, 6, 8]), M = r.pick([40, 50, 60, 75, 80]); return [m, v, M, (at) => `${A(M)} skater stands still on smooth ice and throws ${a(m)} stone forward${at}.`, "stone", "skater"]; },
          () => { const m = r.pick([0.004, 0.008, 0.01, 0.012]), v = r.pick([700, 750, 800, 900]), M = r.pick([3, 4, 5]); return [m, v, M, (at) => `${A(M)} rifle hangs on two threads and fires ${a(m)} bullet${at}.`, "bullet", "rifle"]; },
          () => { const m = r.pick([5, 6, 8, 10, 12]), v = r.pick([150, 200, 250, 300, 400]), M = r.pick([800, 1000, 1200, 1500, 2000]); return [m, v, M, (at) => `${A(M)} cannon on wheels fires ${a(m)} ball${at}.`, "ball", "cannon"]; },
          () => { const m = r.pick([1, 1.5, 2, 2.5, 3]), v = r.pick([4, 5, 6, 8, 10]), M = r.pick([100, 120, 125, 150]); return [m, v, M, (at) => `An astronaut, ${M} kg with the suit, floats at rest and throws away ${a(m)} tool${at}.`, "tool", "astronaut"]; },
          () => { const m = r.pick([25, 30, 35, 40, 50, 60]), v = r.pick([1, 1.5, 2, 2.5, 3]), M = r.pick([80, 100, 120, 150, 200]), who = m > 45 ? "swimmer" : "child"; return [m, v, M, (at) => `${A(M)} boat floats at rest. ${A(m)} ${who} jumps off the front${at}.`, who, "boat"]; },
          () => { const [M, v, name] = r.pick([[234, 14000, "uranium"], [222, 15000, "radium"], [206, 16000, "polonium"], [228, 14000, "thorium"]] as const); return [4, v, M, (at) => `A ${name} nucleus at rest breaks in two. A small piece of 4 mass units flies out${at}, and ${M} mass units are left.`, "small piece", "rest of the nucleus", "km/s", "mass units"]; },
        ])();
        if (back) {
          const V = round((m * v0) / M), p = M * V, v = p / m;
          return {
            question: `${story("")} The ${big} moves back at ${num(V)} ${unit}. How fast is the ${small}?`,
            right: { value: v, why: `The two momenta are equal in size: ${num(M)} × ${num(V)} = ${num(p)}, and ${num(p)} / ${num(m)} = ${num(v)} ${unit}.` },
            wrong: [
              no("masses-left-out", V, "You gave both the same speed. They get the same momentum, and the light one needs more speed for it.", `Both ${num(V)} ${unit}`),
              no("upside-down", (V * m) / M, "The fraction is upside down. The light one must come out faster, not slower.", `${num(V)} × ${num(m)} / ${num(M)} = ${num((V * m) / M)} ${unit}`),
              no("stopped-early", p, `That is the momentum that each of them gets. Divide it by the mass of the ${small}.`, `${num(M)} × ${num(V)} = ${num(p)}`),
            ],
            typed: { unit, hint: `The total was zero. So the ${small} has as much momentum one way as the ${big} has the other way.` },
            solution: ["Before, nothing moved, so the total momentum is zero and stays zero.", `The ${big} has ${num(M)} × ${num(V)} = ${num(p)} one way. So the ${small} has ${num(p)} the other way.`, `Its speed is ${num(p)} / ${num(m)} = ${num(v)} ${unit}.`],
            sense: `The ${big} has ${times(M / m)} the mass of the ${small}, so the ${small} has ${times(M / m)} the speed.`,
            proof: () => Math.abs(pushApart(M, V, m)),
          };
        }
        const v = v0, p = m * v, V = p / M;
        return {
          question: `${story(` at ${num(v)} ${unit}`)} How fast does the ${big} move back?`,
          right: { value: V, why: `Both get ${num(m)} × ${num(v)} = ${num(p)} of momentum, in opposite directions. ${num(p)} / ${num(M)} = ${num(V)} ${unit}.` },
          wrong: [
            no("masses-left-out", v, "You gave both the same speed. They get the same momentum, but the heavy one needs far less speed for it.", `Both ${num(v)} ${unit}`),
            no("upside-down", (v * M) / m, `The fraction is upside down. The heavy one must come out slower, not faster.`, `${num(v)} × ${num(M)} / ${num(m)} = ${num((v * M) / m)} ${unit}`),
            no("stopped-early", p, `That is the momentum that each of them gets. Divide it by the ${num(M)} ${mass} of the ${big}.`, `${num(m)} × ${num(v)} = ${num(p)}`),
          ],
          typed: { unit, hint: `The total was zero. So the ${big} gets as much momentum backward as the ${small} gets forward.` },
          solution: ["Before, nothing moved, so the total momentum is zero and stays zero.", `The ${small} gets ${num(m)} × ${num(v)} = ${num(p)} forward. So the ${big} gets ${num(p)} backward.`, `Its speed is ${num(p)} / ${num(M)} = ${num(V)} ${unit}.`],
          sense: `The ${big} has ${times(M / m)} the mass of the ${small}, so the ${small} has ${times(M / m)} the speed.`,
          proof: () => Math.abs(pushApart(m, v, M)),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const m1 = r.pick([0.2, 0.3, 0.4, 0.5, 1, 2]), k = r.pick([1.5, 2, 3, 4, 5]), m2 = round(m1 * k), L = r.pick([1.2, 1.5, 1.8, 2, 2.4, 3, 4]), light = r.chance(0.6), all = 1 + k, part = (L / all) * (light ? k : 1), [one] = fit([L / all], [(x) => x * (light ? k : 1), part]), [third] = fit([L / k], [(x) => L - x, L - L / k]);
          // An air track carries a few kilograms and no more.
          if (m2 > 3) return null;
          return {
            question: `Two carts of ${m1} kg and ${m2} kg stand together on an air track ${L} m long, with a squeezed spring between them. You let go. Both should hit the two ends of the track at the same moment. How far must the start be from the end that the ${light ? "lighter" : "heavier"} one runs to?`,
            right: { value: part, why: `The light cart goes ${times(k)} as far as the heavy one. Of ${num(all)} equal parts, the ${light ? "lighter" : "heavier"} one takes ${light ? k : 1}: ${num(part)} m.` },
            wrong: [
              no("masses-left-out", L / 2, "In the middle works only for equal masses. The lighter cart is faster and gets farther in the same time.", `${L} / 2 = ${num(L / 2)} m`),
              no("upside-down", L - part, `That is the distance for the ${light ? "heavier" : "lighter"} cart. The ${light ? "lighter one goes farther" : "heavier one goes less far"}.`, `${L} × ${light ? 1 : k} / ${num(all)} = ${num(L - part)} m`),
              no("only-one-counted", light ? L - L / k : L / k, `You shared the track into ${k} parts. But the light cart alone takes ${k}, and the heavy one needs one more.`, `${L} / ${k} = ${light ? third : num(L / k)} m${light ? " for the heavy one" : ""}`, ...(light ? [`${L} − ${third} = ${num(L - L / k)} m`] : [])),
            ],
            typed: { unit: "m", hint: "How many times as fast is the light one? In the same time it goes just as many times as far." },
            solution: [`From rest both get the same amount of momentum. The heavy cart has ${times(k)} the mass, so the light one is ${times(k)} as fast.`, `In the same time the light one goes ${times(k)} as far. For each part of the heavy one it takes ${k} parts.`, `That is ${num(all)} equal parts for ${L} m, each ${one} m long.`, light ? `The light one takes ${k} of them: ${k} × ${one} = ${num(part)} m.` : `The heavy one takes one of them: ${num(part)} m.`],
            sense: "No clock is needed for this test. If you hear one click instead of two, the rule holds.",
            proof: () => { const v2 = Math.abs(pushApart(m1, 1, m2)); const start = solve((x) => x / 1 - (L - x) / v2, 0.001, L - 0.001); return light ? start : L - start; },
          };
        }
        const known = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1, 2]), v1 = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3]), v2 = round(v1 * r.pick([0.25, 0.4, 0.5, 0.75, 1.25, 1.5, 2]), 3), unknown = (known * v1) / v2, thing = r.pick(["block of copper", "piece of rock", "wooden block", "lump of lead"]);
        if (unknown > 3) return null;
        return {
          question: `Two carts on an air track are pushed apart from rest by a squeezed spring. One has a mass of ${known} kg and leaves at ${v1} m/s. The other one carries a ${thing} and leaves at ${num(v2)} m/s. What is the mass of this other cart, together with its load?`,
          right: { value: unknown, why: `Both have the momentum ${known} × ${v1} = ${num(known * v1)}. So the unknown mass is ${num(known * v1)} / ${num(v2)} = ${num(unknown)} kg.` },
          wrong: [
            no("upside-down", (known * v2) / v1, `The fraction is upside down. The ${v2 < v1 ? "slower" : "faster"} one must be the ${v2 < v1 ? "heavier" : "lighter"} one.`, `${known} × ${num(v2)} / ${v1} = ${num((known * v2) / v1)} kg`),
            no("stopped-early", known * v1, "That is the momentum that each of them gets. Divide it by the speed of the unknown one.", `${known} × ${v1} = ${num(known * v1)}`),
            no("masses-left-out", known, "The two would be equally heavy only if they left equally fast.", `The same push, so the same mass: ${known} kg`),
            no("energy-always-kept", known * (v1 / v2) ** 2, "You set the two movement energies equal. It is the momenta that are equal. The spring gives the lighter one more energy.", `½ × ${known} × ${v1}² = ½ m × ${num(v2)}²`, `m = ${num(known * (v1 / v2) ** 2)} kg`),
          ],
          typed: { unit: "kg", hint: "From rest, mass times speed is the same on both sides." },
          solution: ["At rest the total momentum is zero, and it stays zero.", `So both get equally much, in opposite directions. The known cart has ${known} × ${v1} = ${num(known * v1)} kg·m/s.`, `For the other one, mass × ${num(v2)} must be the same ${num(known * v1)}. So the mass is ${num(known * v1)} / ${num(v2)} = ${num(unknown)} kg.`],
          sense: "No scale and no gravity was needed. In a space station this is a good way to find a mass.",
          proof: () => solve((M) => Math.abs(pushApart(known, v1, M)) - v2, 0.01, 60),
        };
      }
      if (r.chance(0.55)) {
        const [thing, M, m, v0, ahead, verb] = r.pick([
          () => ["skater", r.pick([45, 50, 60, 70, 80]), r.pick([3, 4, 5]), r.pick([1, 1.5, 2, 3]), r.pick([6, 7, 8, 9]), "glides over smooth ice"] as const,
          () => ["child on a sled", r.pick([30, 35, 40, 45]), r.pick([1, 1.5, 2]), r.pick([1, 1.5, 2]), r.pick([5, 6, 7]), "glides over smooth ice"] as const,
          () => ["astronaut in a suit", r.pick([110, 120, 140, 150]), r.pick([1, 2, 3, 4]), r.pick([0.2, 0.3, 0.5, 1]), r.pick([4, 5, 6, 8]), "drifts through space"] as const,
        ])();
        // Thrown as hard the other way, it is slower over the ice, because the glide works against the throw.
        const back = r.chance(0.4) && ahead > 2 * v0 + 1, v1 = back ? round(ahead - 2 * v0) : ahead, w = back ? -v1 : v1, all = M + m, p0 = all * v0, left = p0 - m * w, V = left / M;
        if (V < 0.05) return null;
        return {
          question: `${/^a/.test(thing) ? "An" : "A"} ${thing}, ${M} kg, ${verb} at ${v0} m/s and holds a ${m} kg bag. The bag is thrown ${back ? "backward" : "straight ahead"}, so that it moves ${back ? "backward" : "forward"} at ${v1} m/s as seen from ${verb.includes("ice") ? "the ice" : "a space station at rest"}. How fast does the ${thing.split(" ")[0]} move now?`,
          right: { value: V, why: `Together they had ${all} × ${v0} = ${num(p0)}. The bag now has ${num(m * w)}, so ${num(left)} is left for ${M} kg: ${num(V)} m/s.` },
          wrong: [
            no("only-one-counted", (M * v0 - m * w) / M, `You left out that the ${m} kg bag was moving along before. At first ${all} kg were on the move, not ${M}.`, `${M} × ${v0} = ${num(M * v0)}`, `(${num(M * v0)} ${w > 0 ? "−" : "+"} ${num(m * v1)}) / ${M} = ${num((M * v0 - m * w) / M)} m/s`),
            no("lost-direction", (p0 + m * w) / M, back ? "The bag flies backward, so its momentum is negative. What is left for the thrower gets larger, not smaller." : "You added what the bag took away. It flies forward, so less is left for the thrower.", `${num(p0)} ${w > 0 ? "+" : "−"} ${num(m * v1)} = ${num(p0 + m * w)}`, `${num(p0 + m * w)} / ${M} = ${num((p0 + m * w) / M)} m/s`),
            no("stopped-early", (m * v1) / M, "That is the speed it would get from rest. Here everything was already moving.", `${m} × ${v1} / ${M} = ${num((m * v1) / M)} m/s`),
            no("one-does-the-pushing", v0, "The throw changes the speed of the thrower as well. The bag got its momentum from somewhere.", `Only the bag changes its speed, so it is still ${v0} m/s`),
          ],
          typed: { unit: "m/s", hint: "What was the total before the throw, bag included? How much of it does the bag have now?" },
          solution: [`Forward is plus. Before the throw ${M} + ${m} = ${all} kg move at ${v0} m/s: ${num(p0)} kg·m/s in total.`, `Afterward the bag has ${m} × ${br(w)} = ${num(m * w)} kg·m/s.`, `The total stays, so ${num(p0)} − ${br(m * w)} = ${num(left)} is left for the thrower.`, `${num(left)} / ${M} = ${num(V)} m/s.`],
          sense: back ? "Throwing backward makes the thrower faster. That is a rocket with one single puff." : `Throwing forward costs speed: less than ${v0} m/s is left.`,
          proof: () => { let q = v0, b = v0; const portion = (m * Math.abs(w - v0)) / 5000, way = Math.sign(w - v0); while ((w - b) * way > portion / m / 2) { b += (way * portion) / m; q -= (way * portion) / M; } return q; },
        };
      }
      const m = r.pick([40, 50, 60, 70, 75, 80, 90]), [boat, M, L] = r.pick([["canoe", r.pick([25, 30, 35, 40]), r.pick([3, 4])], ["rowing boat", r.pick([90, 100, 120, 150]), r.pick([2, 3, 4])], ["raft", r.pick([100, 150, 200, 300]), r.pick([3, 4, 5, 6])]] as const), shift = (m * L) / (m + M), ground = r.chance(0.35), who = r.pick(PEOPLE);
      return {
        question: `${who}, ${m} kg, stands in a ${M} kg ${boat} that floats at rest, and walks ${L} m from one end toward the other, measured in the ${boat}. ${ground ? `How far does ${who} get, measured against the bank?` : `How far does the ${boat} slip back?`} Leave out the drag of the water.`,
        right: { value: ground ? L - shift : shift, why: `The total stays zero, so the distances share out against the masses. Of ${m + M} parts, the ${boat} takes ${m} and ${who} takes ${M}.` },
        wrong: [
          no("upside-down", ground ? shift : L - shift, ground ? `That is how far the ${boat} slips back. ${who} gets the rest of the ${L} m.` : `That is how far ${who} gets, seen from the bank. The lighter of the two moves farther.`, `${L} × ${ground ? m : M} / ${m + M} = ${num(ground ? shift : L - shift)} m`),
          no("mixed-views", ground ? L : (m * L) / M, ground ? `That is the way measured in the ${boat}. Meanwhile the ${boat} slips back.` : `The ${L} m are measured in the ${boat}, which slips back under the feet. Against the bank ${who} moves less than that.`, ...(ground ? [`${L} m in the ${boat}, so ${L} m against the bank`] : [`${m} × ${L} / ${M} = ${num((m * L) / M)} m`])),
          no("masses-left-out", L / 2, "Half and half is right only when both have the same mass.", `${L} / 2 = ${num(L / 2)} m`),
        ],
        typed: { unit: "m", hint: `At every moment ${who} and the ${boat} have opposite momentum of equal size. The two distances together make ${L} m.` },
        solution: [`The total momentum is zero all the time. So at every moment ${m} × speed of ${who} = ${M} × speed of the ${boat}, both seen from the bank.`, `The distances share out like the speeds: for every ${M} parts that ${who} moves forward, the ${boat} slips ${m} parts back.`, `Together that is ${m + M} parts, and together it is the ${L} m measured in the ${boat}.`, ground ? `${who} gets ${L} × ${M} / ${m + M} = ${num(L - shift)} m.` : `The ${boat} slips ${L} × ${m} / ${m + M} = ${num(shift)} m.`],
        sense: `${who} never gets the full ${L} m ahead. In reality the water holds the ${boat} back a little, so it slips less.`,
        proof: () => { let man = 0, hull = 0, i = 0; const dt = 0.001; while (man + hull < L) { const push = i++ < 500 ? 100 : 0, v = (push || 100) * Math.min(i, 500) * dt; man += (v / m) * dt; hull += (v / M) * dt; } return ground ? man : hull; },
      };
    },
  },
  {
    id: "from-a-train", name: "Get on the right train",
    spot: "Someone watches from a moving train, ship or car. Or a bounce is hard to work out from the ground.",
    teach: [
      "On the moving walkway at an airport you stand beside your suitcase. For you the suitcase is at rest. For someone next to the walkway it goes at 1 m/s. Nobody is wrong. A velocity always belongs to someone who looks.",
      "To get onto the walkway, subtract its velocity from everything, even from things that stand still on the ground. A bench beside the walkway then comes toward you at −1 m/s. To get off again, add the velocity back.",
      "Why bother? Because a crash that is hard to see through from the ground can be easy from the right train. The best one is the train on which the total momentum is zero. Its velocity is the total momentum divided by the total mass. Seen from there, things that stick end up at rest, and a perfect bounce just turns both velocities around.",
      "So: get on, look at the easy crash, get off. The laws are the same on the train, so the answer is as good as if you had worked it out on the ground.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 1, bounciness: 0, velocity1: 4, velocity2: 0 }, sliders: ["velocity1", "velocity2", "bounciness"] },
      guess: "Equal carts stick, one at 4 m/s and one at rest. Run it and note the speed afterward. Now board a train at 2 m/s: set orange to 2 and green to −2. What will come out this time?",
      saw: "Seen from the ground the lump goes on at 2 m/s. Seen from the train it stands still, and 2 − 2 = 0. The total momentum reads 4 in the first run and 0 in the second. But in each run it is the same before and after.",
    },
    plan: [
      "Write down all velocities from the ground, with signs, and the velocity of the train.",
      "Get on: subtract the velocity of the train from every single one.",
      "Work out the crash there. On the train with total zero, sticking gives rest, and a perfect bounce turns both around.",
      "Get off: add the velocity of the train to every answer, if the question asks for the ground.",
    ],
    say: {
      ask: "If momentum has another value for someone on a train, how can it be a law of nature that it never changes?",
      points: ["Different watchers do get different totals", "Each of them subtracts the same speed from every velocity", "The total differs by the whole mass times that speed, before and after alike", "So if it stays the same for one, it stays the same for all"],
      model: "The law does not say how large the total is. It says that it does not change. Someone on the train finds another total, smaller by the whole mass times the speed of the train. But it is smaller by the same amount before and after the crash. So if it stays the same for me, it stays the same for them.",
    },
    step: "Watching from a train",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [watch, speeds, thing, it, others] = r.pick([
          ["You sit in a train that goes east at", [20, 25, 30, 35, 40, 50], "A car on the road beside it goes", "car", [10, 15, 20, 25, 30, 35]],
          ["You stand on a ship that sails east at", [5, 6, 8, 10, 12], "A motorboat beside it goes", "motorboat", [4, 7, 9, 14, 16, 18]],
          ["You ride a bicycle east at", [4, 5, 6, 7, 8], "A runner on the same road goes", "runner", [2.5, 3, 3.5, 4]],
          ["You stand on a moving walkway that goes east at", [0.8, 1, 1.2], "Someone on the solid floor beside it walks", "person", [1.3, 1.4, 1.5, 1.6, 1.8]],
          ["You drive a truck east at", [15, 18, 20, 22, 25], "A bird flies along the road", "bird", [8, 10, 12, 14, 16]],
        ] as const);
        const u = r.pick(speeds), w = r.pick(others), east = r.chance(0.5), v = east ? w : -w, seen = v - u;
        if (seen === 0) return null;
        return {
          question: `${watch} ${u} m/s. ${thing} ${east ? "east" : "west"} at ${w} m/s. Both are measured from the ground, and east counts as plus. What is the velocity of the ${it} as you see it, with its sign?`,
          right: { text: `${num(seen)} m/s`, value: seen, why: `Take your own velocity away: ${num(v)} − ${u} = ${num(seen)} m/s. For you the ${it} moves ${seen < 0 ? "west" : "east"}.` },
          wrong: [
            opt("lost-direction", `${num(v + u)} m/s`, v + u, "You added your own velocity. That is how to get from your view back to the ground. Going the other way, it has to be subtracted.", `${num(v)} + ${u} = ${num(v + u)}`),
            opt("mixed-views", `${num(-seen)} m/s`, -seen, "That is how you look from over there. The question is how it looks to you.", `${u} − ${br(v)} = ${num(-seen)}`),
            opt("mixed-views", `${num(v)} m/s`, v, "That is its velocity for people on the ground. You are moving yourself.", `${num(v)} m/s, whoever looks`),
          ],
          typed: { unit: "m/s", hint: `Take your own velocity away from that of the ${it}, with the signs.` },
          solution: [`On the ground its velocity is ${num(v)} m/s and yours is ${u} m/s.`, `To see it as you do, subtract your own velocity: ${num(v)} − ${u} = ${num(seen)} m/s.`],
          sense: east ? (w < u ? "It goes the same way, but more slowly than you. So it falls back, and for you that is a motion to the west." : "It goes the same way and is faster, so it slowly gets ahead of you.") : `You move in opposite directions. So for you the ${it} is faster than either of you is over the ground.`,
          proof: () => { let gap = 0; for (let i = 0; i < 100; i++) gap += v * 0.1 - u * 0.1; return gap / 10; },
        };
      }
      if (level === 2) {
        const [thing, m1, m2, v1, v2] = r.pick([
          () => ["lump of clay", r.pick([1, 2, 3, 4]), r.pick([1, 2, 3, 4]), r.pick([2, 3, 4, 5, 6]), r.pick([0, 0, -1, -2, -3, -4])] as const,
          () => ["railroad car", 1000 * r.pick([20, 30, 40, 60]), 1000 * r.pick([20, 30, 40, 60]), r.pick([2, 3, 4]), r.pick([0, 0, -1, -2])] as const,
          () => ["skater", r.pick([40, 50, 60, 80]), r.pick([40, 50, 60, 80]), r.pick([3, 4, 5, 6]), r.pick([0, 0, -2, -3, -4])] as const,
        ])();
        const all = m1 + m2, p = m1 * v1 + m2 * v2, after = p / all, scene = `${A(m1)} ${thing} moves to the right at ${v1} m/s, and ${a(m2)} ${thing} ${v2 ? `comes toward it at ${-v2} m/s` : "is at rest"}.`;
        if (r.chance(0.4)) {
          if (Math.abs(after) < 0.2) return null;
          return {
            question: `${scene} Right counts as plus. You want to watch from a train on which the total momentum is zero. What velocity must the train have?`,
            right: { value: after, why: `The total on the ground is ${num(p)}, and the whole mass is ${num(all)} kg. A train at ${num(p)} / ${num(all)} = ${num(after)} m/s takes just that away.` },
            wrong: [
              no("masses-left-out", (v1 + v2) / 2, "That is the middle of the two velocities. It fits only when both have the same mass.", `(${v1} ${v2 < 0 ? "−" : "+"} ${-v2 || 0}) / 2 = ${num((v1 + v2) / 2)} m/s`),
              no("stopped-early", p, "That is the total momentum. The train takes its own speed away from every kilogram, so divide by the whole mass.", `${num(m1 * v1)} ${v2 < 0 ? "−" : "+"} ${num(Math.abs(m2 * v2))} = ${num(p)}`),
              no("only-one-counted", v1, "On that train the first one stands still, but the other one comes with all the momentum there is.", `Keep pace with the first one: ${v1} m/s`),
              no("lost-direction", (m1 * v1 - m2 * v2) / all, "The second one moves the other way, so its momentum counts as minus.", `${num(m1 * v1)} + ${num(-m2 * v2)} = ${num(m1 * v1 - m2 * v2)}`, `${num(m1 * v1 - m2 * v2)} / ${num(all)} = ${num((m1 * v1 - m2 * v2) / all)} m/s`),
            ],
            typed: { unit: "m/s", hint: "A train at speed u takes u away from every velocity. How much does it take off the total?" },
            solution: [`On the ground the total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)} kg·m/s.`, `Seen from a train at velocity u, every velocity is smaller by u, so the total is smaller by ${num(all)} × u.`, `It is zero when ${num(all)} × u = ${num(p)}. So u = ${num(p)} / ${num(all)} = ${num(after)} m/s.`],
            sense: "It is also the velocity that the two would have if they stuck together. On this train such a lump stands still.",
            proof: () => stick(m1, v1, m2, v2).v,
          };
        }
        const pace = r.int(0, 2), u = pace === 0 ? v1 : pace === 1 ? r.pick([1, 2, 3]) : -r.pick([1, 2, 3]), seen = after - u, [V] = fit([after], [(x) => x - u, seen], [(x) => x + u, after + u]);
        if (Math.abs(seen) < 0.15) return null;
        return {
          question: `${scene} They stick together. Right counts as plus. You sit in a train that ${pace === 0 ? "keeps pace with the first one" : `moves to the ${u > 0 ? "right" : "left"} at ${Math.abs(u)} m/s`}. What velocity does the pair have for you afterward, with its sign?`,
          right: { value: seen, why: `On the ground the pair goes at ${num(p)} / ${num(all)} = ${V} m/s. You move at ${num(u)}, so for you it is ${V} − ${br(u)} = ${num(seen)} m/s.` },
          wrong: [
            no("mixed-views", after, "That is the velocity seen from the ground. You are moving yourself, so it looks different to you.", `${num(p)} / ${num(all)} = ${V} m/s`),
            no("lost-direction", after + u, "You added the velocity of the train. To get on the train it has to be subtracted.", `${V} ${u < 0 ? "−" : "+"} ${Math.abs(u)} = ${num(after + u)} m/s`),
            no("mixed-views", (m1 * (v1 - u) + m2 * v2) / all, "You changed only the first velocity to the view from the train. The second one must be changed as well, even when it is zero on the ground.", `${num(m1)} × ${br(v1 - u)} + ${num(m2)} × ${br(v2)} = ${num(m1 * (v1 - u) + m2 * v2)}`, `divided by ${num(all)}: ${num((m1 * (v1 - u) + m2 * v2) / all)} m/s`),
            no("lost-direction", -seen, "The size is right. But you subtracted the wrong way around: it is their velocity minus yours.", `${num(u)} − ${after < 0 ? `(${V})` : V} = ${num(-seen)} m/s`),
          ],
          typed: { unit: "m/s", hint: "First find out how the pair moves over the ground. Then ask how that looks to you." },
          solution: [`On the ground the total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)} kg·m/s.`, `${num(all)} kg share it, so on the ground the pair moves at ${num(p)} / ${num(all)} = ${V} m/s.`, `Your own velocity is ${num(u)} m/s. For you the pair moves at ${V} − ${br(u)} = ${num(seen)} m/s.`],
          sense: seen < 0 ? "The minus sign says that for you the pair moves to the left." : "For you the pair moves to the right.",
          proof: () => stick(m1, v1 - u, m2, v2 - u).v,
        };
      }
      if (r.chance(0.4)) {
        const [story, v, V, unit, thing, big] = r.pick([
          () => { const v = r.pick([10, 12, 15, 20]), V = r.pick([20, 25, 30, 40]); return [`A child throws a rubber ball at the front of an oncoming train. The ball flies at ${v} m/s and the train comes at ${V} m/s, both seen from the ground. The ball bounces perfectly off the flat front.`, v, V, "m/s", "ball", "train"] as const; },
          () => { const v = r.pick([5, 6, 8, 10, 12]), V = r.pick([9.6, 13]); return [`A space probe flies at ${v} km/s toward ${V === 13 ? "Jupiter, which comes the other way at 13 km/s" : "Saturn, which comes the other way at 9.6 km/s"}, both seen from the Sun. It swings around behind the planet without any friction, as in a perfect bounce, and flies back the way it came.`, v, V, "km/s", "probe", "planet"] as const; },
          () => { const v = r.pick([12, 15, 18, 20, 25]), V = r.pick([10, 12, 15, 18, 20]); return [`A tennis ball flies at ${v} m/s toward the middle of a heavy racket that comes the other way at ${V} m/s. Take the bounce as perfect and the racket as very heavy.`, v, V, "m/s", "ball", "racket"] as const; },
        ])();
        const after = v + 2 * V;
        return {
          question: `${story} How fast is the ${thing} afterward${unit === "km/s" ? ", seen from the Sun" : ", seen from the ground"}?`,
          right: { value: after, why: `Seen from the ${big} the ${thing} comes in at ${v} + ${V} = ${num(v + V)} and leaves at the same speed. Get off again, and the ${V} come on top once more: ${num(after)} ${unit}.` },
          wrong: [
            no("mixed-views", v + V, `That is the speed as seen from the ${big}. The ${big} itself moves, so its speed has to be added once more to get off it again.`, `${v} + ${V} = ${num(v + V)} ${unit}`),
            no("energy-always-kept", v, `A perfect bounce keeps the speed only as seen from the thing it bounces off. This one is moving.`, `In at ${v}, out at ${v}`),
            no("lost-direction", Math.abs(V - v) || V, `You ended up with the difference. They move toward each other, so for the ${big} the two speeds add up.`, `The two are opposite: ${num(Math.max(v, V))} − ${num(Math.min(v, V))} = ${num(Math.abs(V - v))} ${unit}`),
          ].filter((w) => v !== V || w.mistake !== "lost-direction"),
          typed: { unit, hint: `Sit on the ${big} first. How fast does the ${thing} come in there, and how fast does it leave?` },
          solution: [`Get on the ${big}. From there the ${thing} comes in at ${v} + ${V} = ${num(v + V)} ${unit}.`, `The ${big} is so heavy that it does not notice. So a perfect bounce only turns the ${thing} around: it leaves at ${num(v + V)} ${unit}, in the direction in which the ${big} moves.`, `Get off again. The ${big} moves at ${V} ${unit} that same way, so the ${thing} goes at ${num(v + V)} + ${V} = ${num(after)} ${unit}.`],
          sense: `The extra speed comes from the ${big}, which gets slower by an amount too small to notice.${unit === "km/s" ? " This is the best case there is. Real probes fly past at an angle and gain less, but still several km/s." : ""}`,
          proof: () => Math.abs(bounce(1, v, 1e6, -V)[0]),
        };
      }
      const [thing, m1, m2, v1, v2] = r.pick([
        () => ["cart", r.pick([1, 2, 3, 4]), r.pick([1, 2, 3, 4, 5, 6]), r.pick([2, 3, 4, 5, 6]), r.pick([0, 0, 0, -1, -2, -3, 1])] as const,
        () => ["glider on an air track", r.pick([0.2, 0.3, 0.4]), r.pick([0.2, 0.3, 0.4, 0.6, 0.8]), r.pick([1, 1.5, 2, 3]), r.pick([0, 0, -0.5, -1])] as const,
        () => ["steel ball", r.pick([1, 2, 3]), r.pick([1, 2, 3, 5, 6]), r.pick([2, 3, 4, 5]), r.pick([0, 0, -1, -2])] as const,
      ])();
      const all = m1 + m2, p = m1 * v1 + m2 * v2, u = p / all, [one, two] = [2 * u - v1, 2 * u - v2], first = r.chance(0.5), ask = first ? one : two, came = first ? v1 : v2;
      if (m1 === m2 || !neat(u, 3) || Math.abs(ask) < 0.1 || v2 >= v1) return null;
      return {
        question: `${A(m1)} ${thing} moves to the right at ${v1} m/s and hits ${a(m2)} one that ${v2 === 0 ? "is at rest" : v2 < 0 ? `comes toward it at ${-v2} m/s` : `moves ahead of it, also to the right, at ${v2} m/s`}. The bounce is perfect. Right counts as plus. What is the velocity of the ${first ? "first" : "second"} one afterward, with its sign?`,
        right: { value: ask, why: `The train with total zero goes at ${num(p)} / ${num(all)} = ${num(u)} m/s. There the ${first ? "first" : "second"} one comes in at ${num(came - u)} and leaves at ${num(u - came)}. Back on the ground that is ${num(ask)} m/s.` },
        wrong: [
          no("mixed-views", u - came, "That is its velocity seen from the train. The question asks for the ground, so add the velocity of the train again.", `${num(came)} − ${br(u)} = ${num(came - u)}`, `turned around: ${num(u - came)} m/s`),
          no("stopped-early", u, "With this velocity both would go on together, as one lump. In a perfect bounce they part.", `${num(p)} / ${num(all)} = ${num(u)} m/s`),
          no("mixed-views", -came, "Turning the velocity around is right only on the train where the total momentum is zero, not on the ground.", `${num(came)} becomes ${num(-came)}`),
          no("masses-left-out", first ? v2 : v1, "They swap velocities only when they are equally heavy.", `Swap: ${num(first ? v2 : v1)} m/s`),
        ].filter((w) => w.value !== 0),
        typed: { unit: "m/s", hint: "Find the train on which the total momentum is zero. There a perfect bounce only turns both velocities around." },
        solution: [
          `The total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)}, and the whole mass is ${num(all)} kg. On a train at ${num(p)} / ${num(all)} = ${num(u)} m/s the total is zero.`,
          `Get on: the ${first ? "first" : "second"} one comes in at ${num(came)} − ${br(u)} = ${num(came - u)} m/s.`,
          `There a perfect bounce just turns it around: ${num(u - came)} m/s.`,
          `Get off: ${num(u - came)} ${u < 0 ? "−" : "+"} ${num(Math.abs(u))} = ${num(ask)} m/s.`,
        ],
        sense: `Check the total: ${num(m1)} × ${br(one)} + ${num(m2)} × ${br(two)} = ${num(m1 * one + m2 * two)}, as before.`,
        proof: () => bounce(m1, v1, m2, v2)[first ? 0 : 1],
      };
    },
  },
  {
    id: "energy-in-crashes", name: "What the crash does to the energy",
    spot: "The question asks for movement energy, heat, a perfect bounce or how bouncy a hit is.",
    teach: [
      "Two equal lumps of clay fly at each other, equally fast, and splat. The total momentum was zero before, and it is zero after, so all is in order. The movement energy was large, and now it is gone, into warm flat clay.",
      "How can one of them survive and the other not? Momentum has a direction, energy has none. The atoms of the warm clay jiggle every which way, so their momenta cancel. But ½ m v² is a plus for every atom, whichever way it goes. So jiggling can hide a lot of energy, and no momentum.",
      "That gives an order for the work. First the speeds, from the sum of m v, which holds in every crash. Then the two energies, before and after, and compare them. Only when the bounce is perfect may you use ½ m v² to find a speed.",
      "And mind the square. When half the speed moves twice the mass, the momentum is the same. The energy is ½ × 2 m × (½ v)², and that is only half.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 2, bounciness: 0, velocity1: 3, velocity2: 0 }, sliders: ["bounciness", "mass1", "mass2"] },
      guess: "Two equal carts stick, and the movement energy drops from 9 to 4.5 joules. Now set the bounciness to 0.5. Will half of the loss be gone?",
      saw: "It drops to 5.63 joules, so three quarters of the loss are still there. The energy goes with squares, so half the bounciness saves only a quarter. Only at 1 do all 9 joules come back. The total momentum reads 6 every time.",
    },
    plan: [
      "Find the speeds after the crash from momentum. Use ½ m v² for this only if the bounce is perfect.",
      "Work out ½ m v² for everything that moves before, and add up.",
      "Do the same after. Do not forget that both may be moving.",
      "Before minus after is what became heat, sound and bending.",
      "Check: it can never come out negative, unless something exploded.",
    ],
    say: {
      ask: "Energy is conserved too, so why can't I use it to find the speed after two carts stick together?",
      points: ["The whole energy is conserved, but not the part in movement", "When things stick, some of it turns into heat, sound and bending", "You do not know beforehand how much", "Momentum cannot hide in the jiggling of atoms, so it works for every crash"],
      model: "The total energy does stay the same. But I can only calculate the movement part, and some of that turns into heat and bent metal, and nobody tells me how much. Momentum cannot hide like that, because atoms jiggle in all directions and that adds up to nothing. So I find the speed from momentum. Then I can work out how much energy got lost.",
    },
    step: "What happens to the energy?",
    before: { lesson: "conservation-of-energy", what: "movement energy, ½ m v², and how height turns into speed" },
    make: (r, level): Made | null => {
      if (level === 1 && r.chance(0.55)) {
        const sticky = r.chance(0.4), [thing, speeds] = sticky
          ? r.pick([["lump of clay", [2, 3, 4, 5, 6, 8]], ["railroad car", [1, 2, 3, 4]], ["bumper car", [1, 2, 3]], ["ball of dough", [2, 3, 4, 5]]] as const)
          : r.pick([["ice hockey puck", [5, 8, 10, 15, 20]], ["billiard ball", [1, 2, 3, 4]], ["curling stone", [1, 2, 3]], ["steel ball", [1, 2, 3, 4, 5]], ["helium atom", [400, 800, 1200]], ["glider on an air track", [1, 1.5, 2, 3]]] as const);
        const v = r.pick(speeds), an = /^[aeiou]/.test(thing) ? "An" : "A", half = num(v / 2), pair = (p: string, q: string) => `The first ${p} and the second ${q}`;
        const both = `Both ${half} m/s`, swap = pair("0", `${num(v)} m/s`), back = pair(`${num(v)} m/s backward`, "0"), kept = `Both ${num(v * Math.SQRT1_2)} m/s`, same = `Both ${num(v)} m/s`;
        return {
          question: `${an} ${thing} at ${num(v)} m/s hits an identical one at rest, straight on. ${sticky ? "They stick together" : "The bounce is perfect"}. How fast are they afterward?`,
          right: sticky ? { text: both, value: both, why: "Twice the mass shares the same momentum, so it moves half as fast." } : { text: swap, value: swap, why: `That keeps both sums, m v and ½ m v². The first one hands over everything.` },
          wrong: sticky ? [
            opt("energy-always-kept", kept, kept, "That keeps the movement energy. But sticking turns part of it into heat. Momentum is what stays.", `½ m × ${num(v)}² = ½ × 2 m × v²`, `v = ${num(v)} / √2 = ${num(v * Math.SQRT1_2)}`),
            opt("momentum-is-speed", same, same, "Then the momentum would have doubled out of nothing.", "The motion goes on as before"),
            opt("energy-always-kept", swap, swap, "That is what a perfect bounce does. Here they stick, so both have the same speed.", "The first one hands over everything"),
          ] : [
            opt("stopped-early", both, both, "The momentum is right. But half of the movement energy would be gone, so that is a sticky crash and no perfect bounce.", `${num(v)} / 2 = ${half}`, "Only the momentum was checked"),
            opt("lost-direction", back, back, "That is how it bounces off a wall. Here the momentum would change from + to −, and nobody would have taken the difference.", "The energy is right, the sign was not looked at"),
            opt("energy-always-kept", kept, kept, "That keeps the energy, but the momentum would be too large.", `v = ${num(v)} / √2 = ${num(v * Math.SQRT1_2)}`),
          ],
          solution: sticky ? [`Momentum before: m × ${num(v)}. Afterward 2 m move together at some speed.`, `2 m × speed = m × ${num(v)}, so the speed is ${half} m/s.`] : [`Try it: 0 and ${num(v)} m/s. The momentum is m × ${num(v)}, as before.`, `The movement energy is ½ m × ${num(v)}², as before. Both sums fit, and nothing else does, except passing right through.`],
          sense: sticky ? "Half of the movement energy is now heat, sound and bending." : "You can see it on a billiard table, when one ball hits another one full and stops on the spot.",
          proof: () => { if (sticky) return `Both ${num(round(stick(1, v, 1, 0).v))} m/s`; const [p, q] = bounce(1, v, 1, 0); return pair(num(Math.abs(p) < v * 0.01 ? 0 : p), `${num(round(q, 2))} m/s`); },
        };
      }
      if (level < 3) {
        const [thing, m1, v1, m2, end] = r.pick([
          () => ["car", r.pick([900, 1000, 1200, 1500, 1800]), r.pick([5, 8, 10, 12, 15]), r.pick([900, 1000, 1200, 1500, 1800]), "They lock together"] as const,
          () => ["lump of clay", r.pick([0.5, 1, 1.5, 2, 3]), r.pick([3, 4, 5, 6, 8]), r.pick([0.5, 1, 2, 3, 4, 5]), "They stick"] as const,
          () => ["railroad car", 1000 * r.pick([20, 30, 40, 60]), r.pick([1, 2, 3, 4]), 1000 * r.pick([20, 30, 40, 60, 80]), "They couple"] as const,
          () => ["glider on an air track", r.pick([0.2, 0.3, 0.4, 0.5]), r.pick([1, 1.2, 1.6, 2, 3]), r.pick([0.2, 0.3, 0.6, 0.8, 1]), "They stick"] as const,
        ])();
        const all = m1 + m2, p = m1 * v1, v = p / all, before = (m1 * v1 * v1) / 2, after = (all * v * v) / 2, lost = before - after, easy = level === 1;
        if ((!neat(v, easy ? 2 : 3) && (easy || m1 > 100)) || m2 > 9 * m1) return null;
        const less = (x: number) => fit([before, x], [(b, y) => b - y, before - x]), own = (m1 * v * v) / 2, half = (all * (v1 / 2) ** 2) / 2;
        const [B, E] = less(after), [B2, own2] = less(own), [B3, half2] = less(half), [V] = fit([v], [(x) => (all * x * x) / 2, after], [(x) => (m1 * x * x) / 2, own]);
        // The energies must come out from the speed as it is written.
        const comesOut = (mass: number, shown: string) => Math.abs((mass * Number(V) ** 2) / 2 - Number(shown.replace(/,/g, ""))) <= 0.51 * 10 ** -(shown.split(".")[1]?.length ?? 0);
        if (!comesOut(all, E) || !comesOut(m1, own2)) return null;
        return {
          question: `${A(m1)} ${thing} at ${v1} m/s runs into ${a(m2)} one at rest. ${end}${easy ? ` and go on at ${num(v)} m/s` : ""}. How much movement energy turns into other forms?`,
          right: { value: lost, why: `They go on at ${easy ? "" : `${num(p)} / ${num(all)} = `}${V} m/s. Before ${B} J, after ${E} J, so ${num(lost)} J are gone.` },
          wrong: [
            no("stopped-early", after, "That is what is left in the motion. The question asks for what has gone.", `½ × ${num(all)} × ${V}² = ${E} J`),
            no("stopped-early", before, "That is all there was. But they still move afterward, so not everything is gone.", `½ × ${num(m1)} × ${v1}² = ${num(before)} J`),
            no("only-one-counted", before - (m1 * v * v) / 2, `Afterward both are moving, so ${num(all)} kg count, not only ${num(m1)}.`, `½ × ${num(m1)} × ${V}² = ${own2}`, `${B2} − ${own2} = ${num(before - own)} J`),
            no("masses-left-out", before - half, "You took half the speed for the pair. That is right only for equal masses.", `½ × ${num(all)} × ${num(v1 / 2)}² = ${half2}`, `${B3} − ${half2} = ${num(before - half)} J`),
          ].filter((w) => w.value > 0),
          typed: { unit: "J", hint: easy ? "Movement energy is ½ m v². Work it out before and after, with the whole mass that moves." : "First the speed afterward, from momentum. Then ½ m v² before and after." },
          solution: [...(easy ? [] : [`Momentum: ${num(m1)} × ${v1} = ${num(p)}, shared by ${num(all)} kg. So they go on at ${num(p)} / ${num(all)} = ${V} m/s.`]), `Energy before: ½ × ${num(m1)} × ${v1}² = ${B} J.`, `Energy after: ½ × ${num(all)} × ${V}² = ${E} J.`, `${B} − ${E} = ${num(lost)} J became heat, sound and bending.`],
          sense: `That is ${num((100 * m2) / all)}% of what there was. The heavier the thing it runs into, the larger this share.`,
          proof: () => stick(m1, v1, m2, 0).heat,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([0.004, 0.008, 0.01, 0.012]), M = r.pick([1, 1.5, 2, 2.5, 3, 4]), v = r.pick([300, 350, 400, 500, 600, 700, 800]), V = (m * v) / (m + M), h = (V * V) / (2 * g), [Vs] = fit([V], [(x) => (x * x) / 19.6, h], [(x) => x / 19.6, V / 19.6]);
        if (h < 0.02 || h > 0.8) return null;
        return {
          question: `${A(m)} bullet at ${v} m/s hits ${a(M)} block of wood that hangs on long strings, and stays in it. How high does the block swing up with the bullet inside?`,
          right: { value: h, why: `The crash: ${m} × ${v} / ${num(m + M)} = ${Vs} m/s. Then the swing: h = v² / (2 g) = ${Vs}² / 19.6 = ${num(h)} m.` },
          wrong: [
            no("energy-always-kept", (m * v * v) / (2 * g * (m + M)), "You took the movement energy of the bullet through the crash. But nearly all of it went into heating and tearing the wood.", `½ × ${m} × ${v}² = ${num((m * v * v) / 2)} J`, `${num((m * v * v) / 2)} / (${num(m + M)} × 9.8) = ${num((m * v * v) / (2 * g * (m + M)))} m`),
            no("stopped-early", V, `${Vs} is the speed of the block right after the hit, in m/s. The height is still to be found.`, `${m} × ${v} / ${num(m + M)} = ${Vs}`),
            no("grows-evenly", V / (2 * g), "The speed was not squared. Height goes with the square of the speed.", `${Vs} / 19.6 = ${num(V / (2 * g))} m`),
          ],
          typed: { unit: "m", hint: "Two parts with two different laws. Momentum for the hit, then energy for the swing." },
          solution: [
            "First the hit. It is a sticky crash, so only momentum holds.",
            `${m} × ${v} = ${num(m * v)}, shared by ${num(m + M)} kg. That is ${num(m * v)} / ${num(m + M)} = ${Vs} m/s for block and bullet.`,
            "Then the swing. Here nothing rubs, and the movement energy turns into height: ½ m v² = m g h.",
            `h = v² / (2 g) = ${Vs}² / 19.6 = ${num(h)} m.`,
          ],
          sense: `Of the bullet's movement energy only ${num((100 * m) / (m + M), 2)}% is left after the hit. People measured the speed of bullets in this way long before there were electronic clocks.`,
          proof: () => moving({ vy: stick(m, v, M, 0).v }, () => [0, -g], (b) => b.vy <= 0, 0.0002).y,
        };
      }
      if (kind === 1) {
        const [thing, m1, m2, v1, e] = r.pick([
          () => ["cart", r.pick([1, 2, 3, 4, 5]), r.pick([1, 2, 3, 4, 5]), r.pick([2, 3, 4, 5]), r.pick([0.2, 0.4, 0.5, 0.6, 0.8])] as const,
          () => ["glider on an air track", r.pick([0.2, 0.3, 0.4]), r.pick([0.2, 0.3, 0.4, 0.6]), r.pick([1, 1.5, 2, 3]), r.pick([0.5, 0.7, 0.8, 0.9])] as const,
          () => ["wooden ball", r.pick([0.2, 0.3, 0.5]), r.pick([0.2, 0.3, 0.5, 0.6]), r.pick([2, 3, 4, 5]), r.pick([0.4, 0.5, 0.6])] as const,
        ])();
        const all = m1 + m2, u = (m1 * v1) / all, part = e * v1, w = u + (m1 * part) / all;
        if (all === 1) return null;
        return {
          question: `${A(m1)} ${thing} at ${v1} m/s hits ${a(m2)} one at rest. The bounciness is ${e}, so they part at ${e} times the speed at which they met. How fast is the second one afterward?`,
          right: { value: w, why: `They part at ${e} × ${v1} = ${num(part)} m/s, and the total stays ${num(m1 * v1)}. Both together give ${num(w)} m/s for the second one.` },
          wrong: [
            no("stopped-early", part, `That is how fast they move apart. It would be the speed of the second one only if the first one stopped.`, `${e} × ${v1} = ${num(part)} m/s`),
            no("stopped-early", u, "That is the speed of a lump, if they stuck. It is also the speed of the train on which the total is zero. Here they part, so the second one is faster than that.", `${num(m1 * v1)} / ${num(all)} = ${num(u)} m/s`),
            no("energy-always-kept", (2 * m1 * v1) / all, "That is for a perfect bounce. Here a part of the movement energy is lost.", `2 × ${num(m1 * v1)} / ${num(all)} = ${num((2 * m1 * v1) / all)} m/s`),
            no("momentum-used-up", (e * m1 * v1) / m2, "You let the bounciness shrink the momentum. It shrinks only the speed at which they part.", `${e} × ${num(m1 * v1)} / ${m2} = ${num((e * m1 * v1) / m2)} m/s`),
          ],
          typed: { unit: "m/s", hint: "You know two things: the total momentum, and how much faster the second one is than the first." },
          solution: [
            `Two unknown speeds need two facts. The first is momentum: ${m1} v₁ + ${m2} v₂ = ${num(m1 * v1)}.`,
            `The second is the bounciness: v₂ − v₁ = ${e} × ${v1} = ${num(part)}. So v₁ = v₂ − ${num(part)}.`,
            `Put that in: ${m1} × (v₂ − ${num(part)}) + ${m2} v₂ = ${num(m1 * v1)}, so ${num(all)} v₂ = ${num(m1 * v1)} + ${num(m1 * part)} = ${num(m1 * v1 + m1 * part)}.`,
            `v₂ = ${num(m1 * v1 + m1 * part)} / ${num(all)} = ${num(w)} m/s.`,
          ],
          sense: `It lies between ${num(u)} m/s for sticking and ${num((2 * m1 * v1) / all)} m/s for a perfect bounce.`,
          proof: () => bounce(m1, v1, m2, 0, e)[1],
        };
      }
      const [name, k, text] = r.pick([["heavy hydrogen", 2, "in heavy water"], ["helium", 4, "in helium gas"], ["beryllium", 9, "in a block of beryllium"], ["carbon", 12, "in graphite"], ["oxygen", 16, "in water"], ["iron", 56, "in a steel wall"], ["lead", 207, "in a lead wall"]] as const), left = ((k - 1) / (k + 1)) ** 2, given = 1 - left, keep = r.chance(0.4), n = r.pick([1, 1, 2]), value = 100 * (keep ? left ** n : 1 - left ** n), v = 2 / (1 + k), bare = 1 - v * v, slow = (k - 1) / (k + 1), pc = (x: number) => `${num(100 * x)}%`;
      if (n === 2 && k > 20) return null;
      /** The share after n hits, if one hit leaves the share x. Written as it would be worked out. */
      const one = (x: number) => (n === 2 ? num(x, 5) : fit([x], [(q) => q * q, x * x], [(q) => 1 - q, 1 - x])[0]), rest = (x: number) => fit([x], [(q) => 1 - q, 1 - x])[0];
      const chain = (x: number) => { const all = x ** n; return [...(n === 2 ? [`${one(x)} × ${one(x)} = ${rest(all)} after two hits`] : []), keep ? `So ${pc(all)} is left` : `1 − ${n === 2 ? rest(all) : one(all)} = ${num(1 - all)}, so ${pc(1 - all)}`]; };
      return {
        question: `A neutron has 1 mass unit. It hits ${/^[aeiou]/.test(name) ? "an" : "a"} ${name} nucleus of ${k} mass units ${text}, straight on, in a perfect bounce. The nucleus was at rest.${n === 2 ? " Then the same happens once more with another nucleus." : ""} What share of its movement energy ${keep ? "is left to the neutron" : "has the neutron lost"}, in percent?`,
        right: { value, why: `The nucleus leaves at 2/${k + 1} of the neutron's speed and takes ${num(100 * given)}% of its energy.${n === 2 ? ` The second time it is the same share of what is left.` : ""} ${keep ? "Left" : "Lost"}: ${num(value)}%.` },
        wrong: [
          no("stopped-early", 100 - value, keep ? "That is the share it has lost. The question asks for what is left." : "That is the share it still has. The question asks for what it lost.", `${num(100 - value)}% is ${keep ? "gone" : "left"}`),
          ...(n === 2 ? [no("stopped-early", 100 * (keep ? left : given), "That is after one hit. The second one takes the same share once more, of what the first one left.", `One hit: ${pc(keep ? left : given)}`)] : []),
          no("grows-evenly", keep ? 100 * slow ** n : 100 * (1 - slow ** n), "That compares the speeds. Energy goes with the square of the speed.", `The neutron comes back with ${k - 1}/${k + 1} = ${one(slow)} of its speed`, ...chain(slow)),
          no("masses-left-out", keep ? 100 * bare ** n : 100 * (1 - bare ** n), `The square of the speed is right, but the nucleus also has ${times(k)} the mass.`, `The nucleus takes (2/${k + 1})² = ${one(v * v)}`, ...(n === 1 && !keep ? [`That is ${pc(v * v)}`] : [`1 − ${one(v * v)} = ${one(bare)}`, ...chain(bare)])),
        ],
        typed: { unit: "%", hint: "Call the speed of the neutron 1. Get on the train with total zero, turn both around and get off. Then compare ½ m v²." },
        solution: [
          `Call the neutron's speed 1. The total momentum is 1 and the whole mass is ${k + 1}, so the train with total zero goes at 1/${k + 1}.`,
          `There the nucleus comes in at −1/${k + 1} and leaves at +1/${k + 1}. Back on the ground it moves at 2/${k + 1}.`,
          `Its energy is ½ × ${k} × (2/${k + 1})², compared with ½ × 1 × 1² for the neutron before. That is ${num(4 * k)} / ${num((k + 1) ** 2)} = ${num(given)}, or ${num(100 * given)}%.`,
          `So ${num(100 * left)}% ${n === 2 ? `is left after one hit, and ${num(100 * left)}% of that, ${num(100 * left * left)}%, after two` : "is left to the neutron"}.${n === 2 && !keep ? ` It has lost ${num(value)}%.` : ""}`,
        ],
        sense: k < 20 ? "Light nuclei slow neutrons down best. That is why nuclear reactors use water or graphite for it." : "A heavy nucleus takes very little. The neutron bounces off it like a ball off a wall.",
        proof: () => { let speed = 1; for (let i = 0; i < n; i++) speed = Math.abs(bounce(1, speed, k, 0)[0]); return 100 * (keep ? speed ** 2 : 1 - speed ** 2); },
      };
    },
  },
  {
    id: "rockets", name: "Rockets count in halvings",
    spot: "A rocket throws out gas, and you are asked for its speed, its fuel or its mass.",
    teach: [
      "You sit in a boat full of stones and throw them backward, one after another, always equally hard. At first the boat is heavy, and a throw hardly moves it. Near the end it is almost empty, and the same throw gives a real kick. That is the whole story of a rocket.",
      "So do not count tons. Count halvings. With gas at 3 km/s, going from 64 tons to 32 burns 32 tons and brings 0.69 × 3 = 2.1 km/s. Going from 2 tons to 1 burns a single ton and brings the same 2.1 km/s. What matters is what part of the rocket is thrown out, not how many tons.",
      "The ln in the formula does this counting. ln 2 is 0.69, one halving. ln 4 is 1.39, two halvings. ln 8 is 2.08, three. For all the numbers in between a calculator knows the ln. The speed of the gas stands in front of it, so gas twice as fast gives twice the final speed.",
      "Read it backward as well. Each time you want one more such step of speed, 0.69 of the speed of the gas, you must double the launch mass. That is why rockets are mostly fuel, and why they throw away empty tanks.",
    ],
    see: {
      demo: { plot: "rocket" },
      guess: "Leave the exhaust at 3 km/s and read off the final speed at mass ratio 2. Now guess it for 4, for 8 and for 16, before you slide there.",
      saw: "2.1, 4.2, 6.2 and 8.3 km/s. Each doubling of the ratio adds the same 2.1 km/s. The curve gets flatter and flatter: the first doubling costs one rocket mass of fuel, and the fourth one costs eight.",
    },
    plan: [
      "Find the mass at launch and the mass at the end. The end mass is what is left, not what was burned.",
      "Divide them: that is the mass ratio.",
      "Final speed = exhaust speed × ln of the ratio. Or count halvings, each worth 0.69 of the exhaust speed.",
      "For several burns, add up the speeds. Tanks that are dropped give no push, but the next burn starts from a smaller mass.",
    ],
    say: {
      ask: "Why don't they just build rockets with twice as much fuel to make them twice as fast?",
      points: ["The extra fuel must itself be carried and sped up", "Most of it is spent on pushing the rest of the fuel", "Doubling the launch mass is only one more halving", "Each halving adds the same speed, 0.69 of the exhaust speed"],
      model: "Because the extra fuel has to be carried along until it burns, and most of it is spent on pushing the other fuel. If I double the launch mass, the rocket has one more halving to go through, and each halving adds only 0.69 of the exhaust speed. That is a fixed extra bit, not twice the speed. Faster gas would really double it.",
    },
    step: "Rockets push on nothing",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.45)) {
          const [thing, M, m, u] = r.pick([
            () => ["satellite", r.pick([400, 500, 800, 1000, 1500]), r.pick([0.5, 1, 2, 4, 5]), r.pick([2000, 2200, 2500, 3000])] as const,
            () => ["space probe", r.pick([200, 250, 600, 750]), r.pick([0.2, 0.5, 1, 1.5]), r.pick([2000, 2200, 2400, 3000])] as const,
            () => ["rocket", 1000 * r.pick([20, 40, 50, 80, 100]), r.pick([50, 100, 200, 400]), r.pick([2500, 3000, 3500, 4000])] as const,
          ])(), gain = (m * u) / M;
          return {
            question: `${A(M)} ${thing} floats in empty space and blows out one short puff of gas: ${num(m)} kg at ${num(u)} m/s. How much speed does it gain?`,
            right: { value: gain, why: `The gas takes ${num(m)} × ${num(u)} = ${num(m * u)} of momentum along. The ${thing} gets as much the other way: ${num(m * u)} / ${num(M)} = ${num(gain)} m/s.` },
            wrong: [
              no("stopped-early", m * u, `That is the momentum of the gas. The ${thing} gets the same, but shares it among its ${num(M)} kg.`, `${num(m)} × ${num(u)} = ${num(m * u)}`),
              no("masses-left-out", u, `That is the speed of the gas. The ${thing} is ${num(M / m)} times heavier, so it gets far less.`, `Gas and ${thing} both ${num(u)} m/s`),
              no("needs-something-to-push-on", 0, "It needs nothing out there. The gas itself pushes the rocket, at the moment it leaves.".replace("rocket", thing), "No air, so nothing to push on"),
            ],
            typed: { unit: "m/s", hint: "What momentum does the gas take along? The rest gets as much the other way." },
            solution: [`The gas carries off ${num(m)} × ${num(u)} = ${num(m * u)} kg·m/s.`, `The total stays the same, so the ${thing} gains ${num(m * u)} kg·m/s the other way.`, `Divided by its ${num(M)} kg that is ${num(gain)} m/s. The puff is so small that its own mass hardly matters.`],
            sense: `It throws out 1/${num(M / m)} of its mass, so it gains 1/${num(M / m)} of the speed of the gas.`,
            proof: () => Math.abs(pushApart(m, u, M)),
          };
        }
        const u = r.pick([1.5, 2.3, 2.5, 3, 3.5, 4.2, 4.4]), n = r.int(1, 4), ratio = 2 ** n, v = u * Math.log(ratio), M = r.pick([8, 16, 40, 64, 80, 160, 320, 480]), how = r.int(0, 1);
        const tell = how ? `burns ${num(M - M / ratio)} of its ${M} tons` : ["", "burns until half of its launch mass is left", "burns until a quarter of its launch mass is left", "burns until an eighth of its launch mass is left", "burns until a sixteenth of its launch mass is left"][n];
        return {
          question: `A rocket far from any planet starts from rest and ${tell}. The gas leaves at ${u} km/s. How fast is the rocket then?`,
          right: { value: v, why: `The mass is halved ${n === 1 ? "once" : times(n)}, and each halving brings 0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s. That makes ${num(v)} km/s.` },
          wrong: [
            no("grows-evenly", n * u, `You counted ${n === 1 ? "the halving" : "the halvings"} right. But each one brings only 0.69 of the speed of the gas, not all of it.`, `${n} × ${u} = ${num(n * u)} km/s`),
            no("grows-evenly", u * (1 - 1 / ratio), "You let all the gas push the full rocket at once. It leaves bit by bit, and the later bits push a much lighter rocket.", `${num(1 - 1 / ratio)} of the mass, so ${num(1 - 1 / ratio)} × ${u} = ${num(u * (1 - 1 / ratio))} km/s`),
            no("grows-evenly", u * ratio, `The mass ratio is ${ratio}, that is right. But the speed goes with its ln, not with the ratio itself.`, `${u} × ${ratio} = ${num(u * ratio)} km/s`),
            no("stopped-early", u * Math.LN2, "That is what one halving brings. Here there are more.", `0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s`),
          ],
          typed: { unit: "km/s", hint: "How many times is the mass halved? Each halving adds 0.69 of the speed of the gas." },
          solution: [how ? `${M} − ${num(M - M / ratio)} = ${num(M / ratio)} tons are left, 1/${ratio} of the start.` : `The mass goes down to 1/${ratio} of the start.`, `${ratio === 2 ? "That is one halving" : `That is ${Array(n).fill("2").join(" × ")}, so ${n} halvings`}. Each brings 0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s.`, `Together ${n === 1 ? "" : `${n} × ${num(u * Math.LN2, 4)} = `}${num(v)} km/s. The formula says the same: ${u} × ln ${ratio}.`],
          sense: v > u ? "It ends up faster than its own gas. That is possible, because it throws out bit after bit." : "It stays slower than its own gas, because it is still heavy.",
          proof: () => burn(ratio, 1, u),
        };
      }
      if (level === 2) {
        const u = r.pick([2.4, 2.5, 2.8, 3, 3.2, 3.5, 4.2, 4.4]);
        if (r.chance(0.6)) {
          const M0 = r.pick([20, 50, 80, 100, 120, 150, 200, 300, 500]), fuel = Math.round(M0 * r.pick([0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.88, 0.9])), M1 = M0 - fuel, v = u * Math.log(M0 / M1), ln = Math.log(M0 / M1), shown = num(round(u * round(ln, 4))) === num(v) ? num(ln, 4) : num(ln, 5);
          return {
            question: `At launch a rocket has ${M0} tons, and ${fuel} tons of them are fuel. The gas leaves at ${u} km/s. How fast does it get from rest when all the fuel is burned? Leave out gravity and air.`,
            right: { value: v, why: `${M1} tons are left. ${u} × ln(${M0} / ${M1}) = ${u} × ${shown} = ${num(v)} km/s.` },
            wrong: [
              no("upside-down", u * Math.log(M0 / fuel), "You divided by the fuel. Below the line belongs what is left at the end.", `${u} × ln(${M0} / ${fuel}) = ${num(u * Math.log(M0 / fuel))} km/s`),
              no("grows-evenly", (u * fuel) / M0, "You let all the gas push the full rocket at once. It leaves bit by bit, and the rocket gets lighter meanwhile.", `${u} × ${fuel} / ${M0} = ${num((u * fuel) / M0)} km/s`),
              no("grows-evenly", (u * M0) / M1, "The ln is missing. The speed does not grow evenly with the mass ratio.", `${u} × ${M0} / ${M1} = ${num((u * M0) / M1)} km/s`),
              no("only-one-counted", (u * fuel) / M1, "You let all the gas push only the empty rocket. Most of it had to push the remaining fuel as well.", `${u} × ${fuel} / ${M1} = ${num((u * fuel) / M1)} km/s`),
            ],
            typed: { unit: "km/s", hint: "What is the mass at the end? Then the speed is the exhaust speed times ln(launch mass / end mass)." },
            solution: [`At the end ${M0} − ${fuel} = ${M1} tons are left.`, `The mass ratio is ${M0} / ${M1} = ${num(M0 / M1)}.`, `Its ln is ${shown}. So the speed is ${u} × ${shown} = ${num(v)} km/s.`],
            sense: `The ratio ${num(M0 / M1)} is ${M0 / M1 < 4 ? "between 2 and 4, so it takes between one and two halvings" : M0 / M1 === 4 ? "2 × 2, so it takes two halvings" : M0 / M1 < 8 ? "between 4 and 8, so it takes between two and three halvings" : "a little over 8, so it takes a little more than three halvings"}. Each brings ${num(u * Math.LN2)} km/s, and that fits.`,
            proof: () => burn(M0, M1, u),
          };
        }
        const base = r.pick([3, 4, 5, 6, 7, 8]), change = r.int(0, 2), k = change === 2 ? r.pick([4, 8]) : 2, adds = u * Math.log(k), v = base + adds, end = round(v, v < 10 ? 3 : 4), [extra] = fit([adds], [(x) => base + x, end]);
        const what = change === 0 ? "gets so much more fuel that its launch mass doubles, with the same mass at the end" : change === 1 ? "is built so much lighter that it has only half the mass at the end, with the same launch mass" : `gets so much more fuel that its launch mass is ${k} times as large, with the same mass at the end`;
        return {
          question: `A rocket reaches ${base} km/s from rest, with gas that leaves at ${u} km/s. The next one is of the same kind, but ${what}. What speed does it reach?`,
          right: { value: v, why: `The mass ratio is ${times(k)} as large. That is ${k === 2 ? "one more halving" : `${Math.log2(k)} more halvings`}, and brings ${extra} km/s more: ${num(end)} km/s.` },
          wrong: [
            no("grows-evenly", base * k, "The mass stands inside the ln. There a factor does not multiply the speed. It only adds something.", `${k} × ${base} = ${num(base * k)} km/s`),
            no("stopped-early", adds, "That is only what comes on top. The first part is still there.", `${u} × ln ${k} = ${extra} km/s`),
            no("grows-evenly", base + u * Math.log2(k), "You counted the halvings right. But each brings only 0.69 of the speed of the gas.", `${base} + ${k === 2 ? "" : `${Math.log2(k)} × `}${u} = ${num(base + u * Math.log2(k))} km/s`),
          ],
          typed: { unit: "km/s", hint: "How many more halvings does the mass go through now? Each adds 0.69 of the speed of the gas." },
          solution: [`Launch mass divided by end mass is ${times(k)} as large as before.`, `So the mass goes through ${k === 2 ? "one more halving" : `${Math.log2(k)} more halvings`}. ${k === 2 ? "It" : "They"} bring${k === 2 ? "s" : ""} ${u} × ln ${k} = ${u} × ${num(Math.log(k), 4)} = ${extra} km/s.`, `Before it was ${base} km/s, so now it is ${base} + ${extra} = ${num(end)} km/s.`],
          sense: `Compare: gas twice as fast, with the masses as they were, would give 2 × ${base} = ${num(2 * base)} km/s.`,
          proof: () => { const ratio = solve((q) => burn(q, 1, u, 2000) - base, 1.01, 60); return burn(k * ratio, 1, u, 20000); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const u = r.pick([2.5, 3, 3.5, 4, 4.4]), n = r.int(2, 4), M1 = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ratio = 2 ** n, v = round(u * n * Math.LN2), fuel = r.chance(0.5), M0 = M1 * ratio, answer = fuel ? M0 - M1 : M0;
        return {
          question: `The empty rocket with its load has ${M1} ${M1 === 1 ? "ton" : "tons"}. Its gas leaves at ${u} km/s. ${fuel ? "How many tons of fuel does it need" : "What must its mass at launch be"} to reach ${num(v)} km/s from rest? Leave out gravity and air.`,
          right: { value: answer, why: `One halving brings ${num(u * Math.LN2)} km/s, so ${num(v)} km/s take ${n} halvings. The launch mass is ${ratio} × ${M1} = ${M0} tons${fuel ? `, and ${M0 - M1} of them are fuel` : ""}.` },
          wrong: [
            no("stopped-early", fuel ? M0 : M0 - M1, fuel ? "That is the whole mass at launch. The empty rocket itself is no fuel." : "That is only the fuel. The rocket and its load come on top.", fuel ? `${ratio} × ${M1} = ${M0} tons` : `${M0} − ${M1} = ${M0 - M1} tons`),
            no("grows-evenly", fuel ? (M1 * v) / u : M1 * (1 + v / u), "You let the mass grow evenly with the speed. Every further bit of speed has to be paid for by doubling the whole mass.", `Fuel: ${M1} × ${num(v)} / ${u} = ${num((M1 * v) / u)} tons`, ...(fuel ? [] : [`${M1} + ${num((M1 * v) / u)} = ${num(M1 * (1 + v / u))} tons`])),
            no("grows-evenly", fuel ? M1 * n * 2 - M1 : M1 * n * 2, `${n} halvings do not mean ${n} × 2. Each one halves what the one before has left, so it is ${Array(n).fill("2").join(" × ")} = ${ratio}.`, `${n} × 2 × ${M1} = ${M1 * n * 2} tons`, ...(fuel ? [`${M1 * n * 2} − ${M1} = ${M1 * n * 2 - M1} tons`] : [])),
          ],
          typed: { unit: "tons", hint: "How many halvings does this speed take? Then go backward from the end mass and double it that many times." },
          solution: [`One halving of the mass brings 0.693 × ${u} = ${num(u * Math.LN2)} km/s.`, `So ${num(v)} km/s take ${num(v)} / ${num(u * Math.LN2)} = ${n} halvings.`, `Go backward from the end: double ${M1} ${M1 === 1 ? "ton" : "tons"} ${times(n)}. That is ${M1} × ${ratio} = ${M0} tons at launch.`, ...(fuel ? [`Of these ${M0} − ${M1} = ${M0 - M1} tons are fuel.`] : [])],
          sense: `Then ${num(100 * (1 - 1 / ratio))}% of the rocket at launch is fuel. For real ones that go into orbit it is about 90%.`,
          proof: () => { const M = solve((q) => burn(q, M1, u, 2000) - v, M1 * 1.01, M1 * 60); return fuel ? M - M1 : M; },
        };
      }
      if (kind === 1) {
        const u = r.pick([2.5, 3, 3.5, 4]), f1 = r.pick([2, 4]), f2 = r.pick([2, 4, 8]), M3 = r.pick([1, 2, 3, 4, 5]), M2 = f2 * M3, tank = r.int(Math.ceil(M2 * 0.15), Math.ceil(M2 * 0.5)), M1 = M2 + tank, M0 = f1 * M1, v1 = u * Math.log(f1), v2 = u * Math.log(f2), v = v1 + v2, [one, two] = fit([v1, v2], [(x, y) => x + y, v]);
        if (tank < 2) return null;
        const late = u * Math.log(M1 / M3), [first, wrongLate] = fit([v1, late], [(x, y) => x + y, v1 + late]);
        return {
          question: `A rocket of ${M0} tons burns fuel until ${M1} tons are left. Then it drops an empty tank of ${tank} tons, very gently, and burns on until ${M3} ${M3 === 1 ? "ton is" : "tons are"} left. The gas always leaves at ${u} km/s. How fast does it get from rest?`,
          right: { value: v, why: `First burn: ${u} × ln(${M0} / ${M1}) = ${one} km/s. Second burn, from ${M2} tons: ${u} × ln(${M2} / ${M3}) = ${two} km/s. Together ${num(v)} km/s.` },
          wrong: [
            no("momentum-is-speed", u * Math.log(M0 / M3), `That counts the dropped tank as if it had been blown out like the gas. Dropped gently, it gives no push.`, `${u} × ln(${M0} / ${M3}) = ${num(u * Math.log(M0 / M3))} km/s`),
            no("only-one-counted", v1 + late, `The second burn starts after the tank is gone, so from ${M2} tons and not from ${M1}.`, `${u} × ln(${M1} / ${M3}) = ${wrongLate}`, `${first} + ${wrongLate} = ${num(v1 + late)} km/s`),
            no("stopped-early", v1, "That is only the first burn.", `${u} × ln(${M0} / ${M1}) = ${num(v1)} km/s`),
            no("stopped-early", v2, "That is only the second burn. It began when the rocket was already moving.", `${u} × ln(${M2} / ${M3}) = ${num(v2)} km/s`),
            no("grows-evenly", u * f1 + u * f2, "The ln is missing in both burns.", `${u} × ${f1} + ${u} × ${f2} = ${num(u * f1 + u * f2)} km/s`),
          ],
          typed: { unit: "km/s", hint: "Two burns, two mass ratios. What is the mass when the second burn begins?" },
          solution: [`First burn: from ${M0} to ${M1} tons, the ratio is ${f1}. It brings ${u} × ln ${f1} = ${one} km/s.`, `The tank keeps the speed of the rocket when it is let go. So it does not change that speed. It only takes away mass: ${M1} − ${tank} = ${M2} tons.`, `Second burn: from ${M2} to ${M3} ${M3 === 1 ? "ton" : "tons"}, the ratio is ${f2}. It brings ${u} × ln ${f2} = ${two} km/s more.`, `Together ${one} + ${two} = ${num(v)} km/s.`],
          sense: `Had it dragged the tank along, it could have burned the same ${M2 - M3} tons of fuel only down to ${M3 + tank} tons. That gives ${num(u * Math.log(M0 / M1) + u * Math.log(M1 / (M3 + tank)))} km/s instead.`,
          proof: () => burn(M0, M1, u) + burn(M2, M3, u),
        };
      }
      const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5]), [trip, burns, what] = r.pick([["reach that speed and later brake back to rest with the same engine", 2, "speeding up and braking"], ["fly to another planet's orbit and stop there, then fly back and stop again, each time at that same speed", 4, "setting off, stopping, setting off and stopping"], ["reach that speed, brake back to rest, and reach the same speed once more", 3, "speeding up, braking and speeding up"]] as const), need = ratio ** burns;
      if (need > 700) return null;
      return {
        question: `To reach a certain speed from rest, a rocket needs a launch mass ${ratio} times its end mass. Now it is to ${trip}, all without filling up. How many times its end mass must it have at launch? Leave out gravity and air.`,
        right: { value: need, why: `Each of the ${burns} burns divides the mass by ${ratio}. Together that is ${Array(burns).fill(ratio).join(" × ")} = ${num(need)}.` },
        wrong: [
          no("grows-evenly", ratio * burns, `You added up the ratios. But every burn divides what is left, so the ratios multiply.`, `${burns} × ${ratio} = ${num(ratio * burns)}`),
          no("only-one-counted", ratio, burns === 2 ? "Braking is the same change of speed as setting off, only backward. It needs fuel as well." : "Every one of the burns needs fuel, not only the first one.", `It only has to get going: ${ratio}`),
          no("grows-evenly", 1 + burns * (ratio - 1), `You added the fuel of ${burns} separate burns. But the fuel for later has to be carried and sped up by the earlier burns.`, `Fuel for one burn: ${num(ratio - 1)}`, `1 + ${burns} × ${num(ratio - 1)} = ${num(1 + burns * (ratio - 1))}`),
          ...(burns > 2 ? [no("stopped-early", ratio * ratio, `That is enough for two burns. Here there are ${burns}: ${what}.`, `${ratio} × ${ratio} = ${num(ratio * ratio)}`)] : []),
        ],
        typed: { unit: "times", hint: "How many burns are there? Start at the end and go backward: what mass must be there before the last burn?" },
        solution: [`There are ${burns} burns of equal size: ${what}. A change of speed is a change of speed, whichever way it points.`, `Go backward from the end, with the end mass as 1. Before the last burn it must be ${ratio}.`, `Before the one before that it is ${ratio} × ${ratio} = ${num(ratio * ratio)}${burns > 2 ? `, and so on: ${Array(burns).fill(ratio).join(" × ")} = ${num(need)}` : ""}.`],
        sense: `The formula agrees: ${times(burns)} the speed needs ${times(burns)} the ln, and that means multiplying the ratio by itself. ${need > 50 ? "No real rocket can do this in one piece, so it would have to fill up on the way." : "That is why landing somewhere costs so much more than just flying past."}`,
        proof: () => { const v = burn(ratio, 1, 1); let mass = 1; for (let i = 0; i < burns; i++) { const end = mass; mass = solve((q) => burn(q, end, 1, 2000) - v, end * 1.01, end * 9); } return mass; },
      };
    },
  },
  {
    id: "beyond-m-v", name: "Momentum beyond m v", concept: true,
    spot: "Light, radio waves, a field or a wavelength comes in, or something moves nearly as fast as light.",
    teach: [
      "What is momentum, if m v is not always right? Think about how you would measure it. Let the thing run into something, and see how hard a push it gives and for how long. Whatever can give a push has momentum.",
      "Do this with electrons close to the speed of light, and they push harder than m v says. At 0.6 of light speed it is 1.25 times as much, at 0.99 seven times. The rule p = m v / √(1 − v²/c²) fits all of them. For slow things the root is as good as 1, and Newton's rule is left.",
      "Do it with light. A bright lamp pushes on a mirror, very weakly. Light has no mass, but it has a wavelength λ, and p = h / λ says how much momentum each small portion of it carries. Short waves carry more. The same rule holds for electrons and for everything else that is very small.",
      "So when something sends out light or radio waves, it hands over momentum at that moment and is pushed back at once. The momentum is on its way until something catches it. Count what is on the way, and the total is right at every instant.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "At 0.6 of light speed Newton's rule gives 0.6, and the true momentum is 0.75, a quarter more. How much more will it be at 0.8, and at 0.95? Guess, then slide.",
      saw: "At 0.8 it is 1.33 instead of 0.8, two thirds more. At 0.95 it is 3.04, more than three times what Newton says. The last bit of speed costs the most momentum.",
    },
    plan: [
      "Ask what carries the momentum: slow stuff, fast stuff, or a wave or field.",
      "Slow stuff: m v. Fast stuff: m v / √(1 − v²/c²). A wave: h / λ.",
      "Add up everything at one instant, with directions, and count what is on its way too.",
      "Whatever sends something out is pushed the other way at that very moment.",
    ],
    say: {
      ask: "How can light push anything if it has no mass?",
      points: ["Mass times velocity is only the rule for slow things", "Light does push on what it hits, as with the dust of a comet", "Its momentum goes with the wavelength, p = h / λ", "Something that sends out light is pushed the other way"],
      model: "Mass times velocity is only what momentum looks like for slow things. The better test is whether something can give a push, and light can. Sunlight pushes the dust of a comet into a tail. Each portion of light carries h divided by its wavelength. And whatever sends the light out is pushed the other way, so the total still never changes.",
    },
    step: "Light and empty space carry it too",
    make: (r, level): Made | null => {
      const C = 3e8, H = 6.63e-34;
      if (level === 2 && r.chance(0.6)) {
        const [v, w] = r.pick([[0.3, 0.6], [0.4, 0.9], [0.45, 0.9], [0.3, 0.9], [0.2, 0.8], [0.6, 0.8], [0.6, 0.9], [0.5, 0.95], [0.8, 0.96], [0.6, 0.98]] as const), thing = r.pick(["electron", "proton"]), p = (b: number) => b / Math.sqrt(1 - b * b), k = p(w) / p(v), [before, after] = fit([p(v), p(w)], [(x, y) => y / x, k], [(_, y) => y / v, p(w) / v]);
        return {
          question: `${thing === "electron" ? "An electron" : "A proton"} is sped up from ${v} to ${w} of light speed. By what factor does its momentum grow?`,
          right: { value: k, why: `In units of m c it goes from ${before} to ${after}. That is ${num(k)} times as much.` },
          wrong: [
            no("newton-too-far", w / v, "That is how much the speed has grown, and with m v the momentum would follow it. Up here the root below adds a lot.", `${w} / ${v} = ${num(w / v)}`),
            no("stopped-early", p(w), "That is the momentum at the end, in units of m c. Compare it with the one at the start.", `${w} / √(1 − ${w}²) = ${after}`),
            no("newton-too-far", p(w) / v, `At ${v} of light speed the root must be used as well.`, `${after} / ${v} = ${num(p(w) / v)}`),
            no("upside-down", ((w / v) * Math.sqrt(1 - w * w)) / Math.sqrt(1 - v * v), "You multiplied by the root. The momentum must come out larger than m v, so divide by it.", `${w} × √(1 − ${w}²) = ${num(w * Math.sqrt(1 - w * w))}`, `${v} × √(1 − ${v}²) = ${num(v * Math.sqrt(1 - v * v))}`, `Divided: ${num(((w / v) * Math.sqrt(1 - w * w)) / Math.sqrt(1 - v * v))}`),
          ],
          typed: { unit: "times", hint: "Work out v / √(1 − v²) for both speeds, counted in light speeds. The mass cancels." },
          solution: [`Count speeds in light speeds and momentum in units of m c. Then p = v / √(1 − v²).`, `Before: ${v} / √(1 − ${num(v * v)}) = ${before}.`, `After: ${w} / √(1 − ${num(w * w)}) = ${after}.`, `${after} / ${before} = ${num(k)} times as much.`],
          sense: `The speed is only ${times(w / v)} as large as before. The rest comes from the root.`,
          // Another way: which momentum belongs to a speed? Look for it with v = p / √(1 + p²).
          proof: () => { const back = (b: number) => solve((q) => q / Math.sqrt(1 + q * q) - b, 0.001, 50); return back(w) / back(v); },
        };
      }
      if (level === 3 && r.chance(0.45)) {
        const [atom, m, nm] = r.pick([["hydrogen", 1.67e-27, 122], ["hydrogen", 1.67e-27, 656], ["helium", 6.65e-27, 588], ["lithium", 1.17e-26, 671], ["sodium", 3.82e-26, 589], ["calcium", 6.66e-26, 423], ["rubidium", 1.42e-25, 780], ["cesium", 2.21e-25, 852], ["mercury", 3.33e-25, 254], ["iron", 9.27e-26, 0.086]] as const), L = nm * 1e-9, v = H / (L * m), [P] = fit([H / L], [(x) => x / m, v]);
        return {
          question: `${/^[aeiou]/.test(atom) ? "An" : "A"} ${atom} atom of ${num(m)} kg is at rest and sends out one portion of light with a wavelength of ${num(L)} m. How fast does the atom move afterward? Take h = 6.63 × 10⁻³⁴ J·s.`,
          right: { value: v, why: `The light takes h / λ = ${P} kg·m/s along. The atom gets as much the other way: divided by its mass that is ${num(v)} m/s.` },
          wrong: [
            no("only-stuff-carries", 0, "Light has no mass, but it carries momentum. So the atom must recoil.", "Light weighs nothing, so nothing pushes back"),
            no("stopped-early", H / L, "That is the momentum. Divide it by the mass of the atom to get its speed.", `h / λ = ${P}`),
            no("masses-left-out", C, "The light and the atom get the same momentum, not the same speed.", "Both at the speed of light"),
            no("upside-down", 1 / v, "The fraction is upside down. A heavier atom must come out slower.", `m × λ / h = ${num(1 / v)}`),
          ],
          typed: { unit: "m/s", hint: "The total was zero. How much momentum does the light carry, by p = h / λ?" },
          solution: ["At rest the total momentum is zero, and it stays zero.", `The light carries p = h / λ = 6.63 × 10⁻³⁴ / (${num(L)}) = ${P} kg·m/s.`, "So the atom gets the same amount the other way. It is slow enough for m v.", `v = ${P} / (${num(m)}) = ${num(v)} m/s.`],
          sense: v < 1 ? "Slower than a stroll. But people use such tiny kicks, with many thousands of portions of laser light, to push atoms around and bring them nearly to rest." : v > 20 ? "That is fast, because the waves of this light are so short. It is not visible light but gamma rays." : "Hydrogen is the lightest atom of all, so it gets the hardest kick.",
          // Another way: the energy of the portion, h times its frequency, divided by the speed of light.
          proof: () => (H * (C / L)) / C / m,
        };
      }
      return fromCases(beyondCases)(r, level);
    },
  },
];

export const coach: LessonCoach = {
  lesson: "momentum", mistakes, ideas,
  questions: {
    // A loaded truck and a small car crash head-on.
    "80k49s": {
      idea: "equal-pairs", level: 1, options: [{ mistake: "one-does-the-pushing" }, null, { mistake: "one-does-the-pushing" }],
      solution: ["Truck and car press on each other where they touch. That is one push with two ends.", "So at every moment both are pushed equally hard, in opposite directions.", "What differs is the mass. By a = F / m the same force changes the motion of the light car far more, and the people in it feel that."],
      sense: "With ten times the mass, the truck changes its speed by only a tenth as much. Equal pushes, very unequal effects.",
    },
    // A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick.
    "1chxlpv": {
      idea: "same-total", level: 1,
      typed: [
        no("masses-left-out", 1.5, "You halved the speed. That is right only for two equal carts. Here the moving one is the heavier one.", "3 / 2 = 1.5 m/s"),
        no("stopped-early", 6, "6 is the total momentum. Share it out over the 3 kg that move now.", "2 × 3 = 6"),
        no("energy-always-kept", 2.449, "You kept the movement energy. When carts stick, a part of it turns into heat. Momentum is what stays.", "½ × 2 × 3² = 9 J", "½ × 3 × v² = 9, so v = √6 = 2.45 m/s"),
        no("momentum-is-speed", 3, "If both went on at 3 m/s, there would be 9 units of momentum after the hit, and there were only 6 before.", "3 kg × 3 m/s = 9"),
        no("masses-left-out", 1, "You divided the 3 m/s by 3 kg. The mass of the moving cart is missing: its momentum is 2 × 3.", "3 / 3 = 1 m/s"),
      ],
      solution: ["Before, only the 2 kg cart moves. The total momentum is 2 × 3 = 6 kg·m/s.", "The pushes of the hit come in a pair, so the total is still 6 afterward.", "Now 2 + 1 = 3 kg share it and move together: 6 / 3 = 2 m/s."],
      sense: "Slower than 3 m/s, because more mass shares the momentum, but more than half, because the heavier cart was the one that moved.",
    },
    // A book lies on a table. The Earth pulls it down with 10 N.
    nlitpn: {
      idea: "equal-pairs", level: 2, options: [null, { mistake: "partners-cancel" }, { mistake: "one-does-the-pushing" }],
      solution: ["Say the force as a sentence: the Earth pulls the book down with 10 N.", "Swap the two names: the book pulls the Earth up with 10 N. That is the partner.", "The push of the table on the book is another force. It is as large only because the book lies still, and it acts on the same book. Its own partner is the push of the book on the table."],
      sense: "Snatch the table away. Its push is gone at once, but the Earth and the book still pull each other. So those two are the pair.",
    },
    // An open wagon rolls freely along level rails. Rain falls straight down.
    "1e2ujvx": {
      idea: "outside-push", level: 2, options: [{ mistake: "only-one-counted" }, { mistake: "momentum-is-speed" }, null],
      solution: ["Look along the rails only. The rain falls straight down, so it brings no momentum in that direction.", "Nothing pushes along the rails from outside either, since the wagon rolls freely. So the momentum m v along the rails stays the same.", "The mass m grows with every drop. So v has to shrink."],
      sense: "With as much water as the wagon weighs, it goes half as fast. Seen drop by drop: each one arrives without any motion along the rails and must be dragged up to speed, and that holds the wagon back.",
    },
    // Two equal lumps fly at each other, each at 3 m/s, and stick.
    q5pv58: {
      idea: "from-a-train", level: 2,
      typed: [
        no("mixed-views", 0, "The pair stands still on the ground, that is right. But you are in a train that moves, so for you it goes past.", "Equal and opposite, so the pair is at rest"),
        no("stopped-early", 6, "6 m/s is how fast the other lump comes at you before the crash. Now ask about the pair afterward.", "3 + 3 = 6 m/s"),
        no("mixed-views", 1.5, "You took half of 3, but that is the speed seen from the ground. On the train the other lump comes in at 6 m/s, and the pair has half of that.", "3 / 2 = 1.5 m/s"),
      ],
      solution: ["On the ground the two are equal in every way, so the pair stops dead: 0 m/s.", "You keep pace with one lump, so you move at 3 m/s over the ground.", "Whatever rests on the ground goes past you at 3 m/s, and so does the pair.", "Check it on the train: one lump at rest, the other at 6 m/s. m × 6 before, and 2 m × 3 after. The same."],
      sense: "This is the step that gives m v without the third law: twice the mass, half the speed.",
    },
    // An air track is 2 m long. A 1 kg cart and a 3 kg cart start at one place.
    "19wpyqk": {
      idea: "pushed-apart", level: 2,
      typed: [
        no("masses-left-out", 1, "The middle is right only for equal carts. The light one is faster and gets farther in the same time.", "2 / 2 = 1 m"),
        no("upside-down", 0.5, "That is the distance for the heavy cart. The light one goes three times as far.", "2 × 1 / 4 = 0.5 m"),
        no("only-one-counted", 1.333, "You cut the track into 3 parts. But the light cart alone takes 3, and the heavy one needs one more. So there are 4.", "2 / 3 = 0.667 m for the heavy one", "2 − 0.667 = 1.33 m"),
      ],
      solution: ["From rest both carts get the same amount of momentum: 1 × v₁ = 3 × v₂. So the light one is 3 times as fast.", "Both run for the same time, so the light one goes 3 times as far.", "Cut the track into 3 + 1 = 4 equal parts of 0.5 m. The light one takes 3 of them: 3 × 0.5 = 1.5 m."],
      sense: "The heavy cart has only 0.5 m to go. A small mass gets the long way.",
    },
    // A 1 kg lump at 4 m/s hits a 3 kg lump at rest and they stick.
    vduv4w: {
      idea: "energy-in-crashes", level: 2,
      typed: [
        no("stopped-early", 2, "2 J is what is still in the motion afterward. The question asks for what has left it.", "½ × 4 × 1² = 2 J"),
        no("stopped-early", 8, "8 J is all that there was before. The lumps still move afterward, so not all of it is gone.", "½ × 1 × 4² = 8 J"),
        no("only-one-counted", 7.5, "Afterward 4 kg are moving, not only the first 1 kg.", "½ × 1 × 1² = 0.5", "8 − 0.5 = 7.5 J"),
        no("grows-evenly", 4.5, "You subtracted the speeds first and then squared. Square each speed first, then subtract.", "4 − 1 = 3", "½ × 1 × 3² = 4.5 J"),
        no("energy-always-kept", 0, "The whole energy is conserved, but not the part that is motion. Sticking turns some of it into heat.", "Energy is conserved, so nothing changes"),
      ],
      solution: ["First the speed afterward, from momentum: 1 × 4 = 4, shared by 1 + 3 = 4 kg. So they go on at 1 m/s.", "Energy before: ½ × 1 × 4² = 8 J.", "Energy after: ½ × 4 × 1² = 2 J.", "8 − 2 = 6 J have turned into heat, sound and bending."],
      sense: "Three quarters are gone, and three quarters of the mass was at rest. That is no accident: for a sticky hit on something at rest the two shares are always the same.",
    },
    // A gliding puck hits an identical puck at rest, straight on, and the bounce is perfectly elastic.
    "7fnw85": {
      idea: "energy-in-crashes", level: 2, options: [null, { mistake: "stopped-early", work: ["v / 2 each: the momentum fits", "The energy was not checked"] }, { mistake: "lost-direction", work: ["½ m v² fits", "But m v has become −m v"] }],
      solution: ["Two sums must come out as before: m v, as always, and ½ m v², because the bounce is perfect.", "Half and half keeps m v. But 2 × ½ m (½ v)² is only half of the energy.", "Straight back keeps the energy, but the momentum changes from m v to −m v.", "Stop and hand over: 0 + m v and 0 + ½ m v². Both fit."],
      sense: "From the train that has a total of zero, the two come in equally fast and just turn around. Back on the ground, they have swapped velocities.",
    },
    // A 60 kg skater at rest throws a 3 kg ball forward at 10 m/s over the ice.
    "18c1ldf": {
      idea: "pushed-apart", level: 1,
      typed: [
        no("masses-left-out", 10, "Both get the same momentum, not the same speed. The skater is 20 times as heavy.", "Both 10 m/s"),
        no("stopped-early", 30, "30 is the momentum that each of them gets. Divide it by the mass of the skater.", "3 × 10 = 30"),
        no("upside-down", 200, "The fraction is upside down. The heavy one must come out slower, not faster.", "10 × 60 / 3 = 200 m/s"),
        no("only-one-counted", 0.4762, "You divided by skater and ball together. The ball is on its own way now, so the skater's 60 kg alone count.", "30 / 63 = 0.476 m/s"),
      ],
      solution: ["Before the throw nothing moves, so the total momentum is zero.", "The ball gets 3 × 10 = 30 kg·m/s forward. So the skater gets 30 backward.", "The skater has 60 kg: 30 / 60 = 0.5 m/s."],
      sense: "The skater is 20 times as heavy and gets a twentieth of the speed.",
    },
    // A rocket with exhaust at 3 km/s burns down to a quarter of its launch mass.
    bq0a1i: {
      idea: "rockets", level: 3, options: [{ mistake: "grows-evenly", work: ["Twice the mass, twice the speed", "2 × 4.16 = 8.3 km/s, just as good as the faster gas"] }, null, { mistake: "grows-evenly", work: ["Twice the gas or twice the speed: both give twice the m v"] }],
      solution: ["A quarter means two halvings. So now it reaches 3 × ln 4 = 3 × 1.39 = 4.2 km/s.", "Exhaust twice as fast: 6 × ln 4 = 8.3 km/s. The final speed doubles, because the exhaust speed stands in front.", "Launch mass twice as large: 3 × ln 8 = 6.2 km/s. That is one more halving, and it adds only 0.69 × 3 = 2.1 km/s.", "So the faster exhaust wins by far."],
      sense: "That is why so much work goes into engines with fast exhaust. Hydrogen fuel reaches about 4.4 km/s, and electric engines reach 30 km/s and more, though with a tiny push.",
    },
    // A dish sends a short pulse of radio waves out into space in one direction.
    hnf93h: {
      idea: "beyond-m-v", level: 2, options: [{ mistake: "momentum-used-up" }, null, { mistake: "needs-something-to-push-on" }],
      solution: ["While the dish sends, it is pushed a tiny bit the other way. It cannot wait for something to be hit.", "The pulse carries the same amount of momentum forward, in the electric and magnetic field.", "So dish and pulse together have the same total as before, at every instant. When something absorbs the pulse one day, that thing takes over its share."],
      sense: "A strong beam of 100 kW pushes back with only about 0.0003 N. Nobody at the dish notices it, but it is there.",
    },
  },
};
