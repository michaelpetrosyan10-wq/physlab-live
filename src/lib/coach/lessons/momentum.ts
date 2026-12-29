/** Momentum: what one gains, the other loses. */
import type { Random } from "../random";
import { type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-does-the-pushing", habit: "everyday", name: "One pushes, the other gets pushed",
    thinking: "In everyday talk, one thing does the pushing and the other gets pushed. So it feels like the heavier, faster or more active one must do more of it, while something that just sits there does nothing. The damage is often very unequal too, which seems to prove it.",
    why: [
      "Press your fingertip hard against the edge of a table. The table seems to do nothing, yet your fingertip gets dented and turns white. Something is pushing on it, and the table is the only thing there. Press harder and it pushes back harder.",
      "Or hook two spring scales together and let a strong person and a weak person pull. Both scales always show the same number. What differs is the effect, because the same push that sends a light thing flying hardly bothers a heavy one.",
    ],
    fix: "Between two things there's only one push, and it has two ends. Once you have that, ask what it does to each mass.",
    always: "Say it with both names: A pushes B, so B pushes A just as hard.",
  },
  {
    id: "partners-cancel", habit: "viewpoint", name: "Thought the two partners cancel",
    thinking: "Equal and opposite sounds like a tie. When a lamp hangs at rest, two equal and opposite forces really do cancel. So it's natural to think every such pair cancels, or to look for the partner among the forces that hold the thing in place.",
    why: [
      "Stand on a skateboard and push a wall. If your push and the wall's push canceled, you couldn't roll away, but you do. The wall's push acts on you and yours acts on the wall, so there's nothing on you to cancel it.",
      "Only forces on the same thing can cancel. A lamp hangs at rest because the cable pulls it up as hard as the Earth pulls it down. Both of those act on the lamp, so they aren't partners. Cut the cable and one disappears while the other stays, but real partners always come and go together.",
    ],
    fix: "Pick one thing and list only the forces on it. To find a force's partner, swap the two names in the sentence.",
    always: "Partners never act on the same thing, so they never cancel.",
  },
  {
    id: "needs-something-to-push-on", habit: "everyday", name: "Needs something out there to push on",
    thinking: "You walk by pushing on the ground, you swim by pushing on the water, and a propeller needs air. So it seems nothing can get moving, or feel a push, until there's something out there to push against.",
    why: [
      "Let go of a blown-up balloon. It races off because it's throwing out its own air, not because that air hits a wall somewhere. It flies just as well in a huge empty hall as in a small room.",
      "The push happens between the thrower and the thing being thrown, while it's leaving. A skater who throws a stone starts gliding back right away, long before the stone lands. It makes no difference what the stone hits later, or whether it ever hits anything.",
    ],
    fix: "Ask what's being thrown off. That thing itself pushes the thrower as it leaves.",
    always: "The push comes from what you throw, at the moment it leaves.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of the direction",
    thinking: "You had the right sizes, but a direction got mixed up along the way. On paper, 2 m/s to the left looks just like 2 m/s to the right, so it's easy to lose the direction between reading and calculating.",
    why: [
      "Throw two equal balls of dough at each other at the same speed. They stick and drop straight down. If you count both as plus, you get a lump that rushes off at full speed, but to which side?",
      "A minus sign doesn't mean less motion, it means motion the other way. If something comes in at +5 m/s and goes back at −5 m/s, its velocity hasn't changed by 0, or by 5. It has changed by 10.",
    ],
    fix: "Draw an arrow for each thing and choose which way is plus. Then put a sign on every velocity before you calculate.",
    always: "Choose plus first, then give every velocity its sign.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Each thing brings its share, so you combined the sizes the way you would with money. That does work along a single line, as long as you keep track of the signs. It just doesn't work for arrows that point in different directions.",
    why: [
      "Think of a firework bursting high in the air. Every spark is fast, so the sizes add up to a lot. But for each spark going left there's one going right, so as arrows they add up to zero, and the ball of sparks as a whole goes nowhere.",
      "A right angle is somewhere in between. Go 3 units east and 4 units north, and you end up 5 units from where you started, not 7 and not 1. You can check that on a tiled floor.",
    ],
    fix: "Work out each direction separately, like east and north, or across and up. Put them together at the end with Pythagoras.",
    always: "One sum for each direction, and Pythagoras only at the end.",
  },
  {
    id: "masses-left-out", habit: "part", name: "Left the masses out",
    thinking: "Speeds are what you see, while the masses sit quietly in the text. And when two things have equal mass, the speeds really do tell the whole story, so this idea comes from somewhere sensible.",
    why: [
      "Put a grown-up and a small child on skates and let them push off from each other. The child shoots away and the grown-up hardly moves. They got the same push but very different speeds.",
      "Or let a tennis ball meet a truck head-on, both at 20 m/s. The truck doesn't stop dead. The total that stays the same is mass times velocity, not velocity.",
    ],
    fix: "Write m × v for each thing before you compare, add or share out anything.",
    always: "Never use a speed alone. Multiply it by its mass first.",
  },
  {
    id: "only-one-counted", habit: "part", name: "Followed only one of them",
    thinking: "The question is about one thing, so that's where your eyes stay. It's easy to lose track of the rest, like the cart that's now moving along, the Earth under your feet, or whatever just fell off.",
    why: [
      "When you jump, your momentum seems to come out of nowhere. But your feet pushed the Earth the other way, and it got exactly as much. You can't see that, because the Earth is so heavy.",
      "The law is about the total. Take 10 dollars out of one pocket and put them in another. If you watch only the second pocket, money seems to appear from nowhere, but count both and nothing has changed.",
    ],
    fix: "List everything that pushes or gets pushed, and give each one its own line in the sum, before and after.",
    always: "Before and after, list everything that takes part.",
  },
  {
    id: "momentum-is-speed", habit: "names", name: "Mixed up momentum and speed",
    thinking: "A loaded wagon is hard to stop, and so is a fast one. In everyday talk they both have a lot of momentum. So it seems that mass, momentum and speed all go up and down together.",
    why: [
      "Put a heavy book on a toy car that's rolling across the table. It doesn't shoot forward. It slows down, because the same momentum now has to move more mass.",
      "A 10,000 kg truck at walking pace, 1 m/s, has a momentum of 10,000 kg·m/s. A 0.01 kg bullet at 800 m/s has only 8. So you can have a lot of momentum without much speed, and the other way around.",
    ],
    fix: "Ask two questions, one after the other. Does the momentum change? And how much mass has to share it?",
    always: "Speed is momentum shared out over the mass.",
  },
  {
    id: "momentum-used-up", habit: "everyday", name: "Let the momentum get used up",
    thinking: "After a crash things come to rest, sounds fade and waves die down. It looks as if motion wears out, and a little of it disappears with every hit.",
    why: [
      "Two equal balls of dough meet head-on and stop. Nothing was destroyed, because one brought +6 and the other −6, so the total was zero from the start.",
      "Things around us come to rest because friction passes their momentum on to the Earth. On an air track there's almost no friction, and there the total comes out the same before and after every crash anyone has measured. What does disappear is kinetic energy, because some of it turns into heat.",
    ],
    fix: "Never let momentum vanish. If some is missing, find out what has it now.",
    always: "Momentum is never lost, so ask what has it now.",
  },
  {
    id: "energy-always-kept", habit: "limits", name: "Kept the kinetic energy",
    thinking: "You learned that energy is never lost, and that's true. So it seems safe to assume that the kinetic energy, or the full speed, survives the hit.",
    why: [
      "Drop a ball of dough on the floor. It lands with a thud and stays there. In an instant its kinetic energy has gone into heat and squashed dough. No energy was lost, but the part we see as motion is gone.",
      "Only a perfect bounce gives all of it back. Momentum has nowhere like that to hide. The atoms in the warm dough do jiggle, but in all directions, so their momenta add up to zero.",
    ],
    fix: "Use momentum for the crash itself. Keep the kinetic energy the same only when the question says the bounce is perfect.",
    always: "In a crash, use momentum. Use kinetic energy only if the bounce is perfect.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is a real part of this problem, but it isn't what the question asks for. After you've put in some work, a number like that feels like the answer.",
    why: [
      "A total momentum of 24 kg·m/s isn't a speed. It could be a 12 kg lump at 2 m/s or a 240 kg lump at 0.1 m/s. Both have the same 24, so 24 can't be the answer to \"how fast?\".",
      "The unit gives it away. Say \"kilogram meters per second\" out loud, and you can hear that there are still kilograms to divide by.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then ask if that was the question.",
  },
  {
    id: "mixed-views", habit: "viewpoint", name: "Mixed the ground and the train",
    thinking: "Your numbers can all be true and still not belong together, because each velocity is what somebody sees. One may be what people on the ground see, and another how it looks from the train.",
    why: [
      "Sit in a train at 30 m/s and roll a ball forward along the floor at 2 m/s. You see it do 2, and someone beside the track sees it do 32. You're both right, but a sum with one velocity from each of you describes what nobody sees.",
      "The laws work as seen from the ground, and they work as seen from the train. Mix the two, though, and the totals before and after don't match, even though nature did nothing wrong.",
    ],
    fix: "Choose one view and change every velocity over to it. If the question asks about the other view, change your answer back at the end.",
    always: "Get on the train with every velocity, and get off again at the end.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as much of one thing, so twice as much of the other. For m v that's right, since doubling the mass or the velocity doubles it. So it's natural to expect the same from energy and from rockets.",
    why: [
      "Kinetic energy goes with the square of the speed. Stop a bike from 10 km/h and then from 20, braking equally hard, and the second time you need four times the distance, not twice.",
      "Fuel doesn't pay off evenly either, because the fuel you'll burn later has to be carried along at first. With 1 ton of fuel for each ton of empty rocket you reach a certain speed. To double it you need 3 tons, and to double it again, 15.",
    ],
    fix: "Look at where the number sits in the formula. If it's in front, doubling it doubles the result. If it's squared, doubling it gives four times as much. Inside the ln, each doubling only adds the same amount again.",
    always: "See where it sits: in front, squared, or inside the ln.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers, but you gave them to the wrong one or divided the wrong way around. That's easy to do, because a fraction looks just as good upside down.",
    why: [
      "Test it with an extreme case. You stand on a small raft and push off from a big ship. The raft shoots away and the ship doesn't notice. So the heavier one has to come out slower and go less far.",
      "If your numbers say the ship flies off, the fraction is upside down. That check takes two seconds, and you don't have to calculate anything.",
    ],
    fix: "Before you trust a fraction, say it in words: if this gets bigger, does that get bigger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "only-stuff-carries", habit: "picture", name: "Only matter can carry momentum",
    thinking: "You first met momentum as mass times velocity. Light has no mass, and neither does empty space. So it seems there's nothing in a beam of light, or in the space between two things, that could carry any.",
    why: [
      "Look at a picture of a comet. Its dust tail points away from the Sun, even when the comet is flying away from the Sun and the tail goes ahead of it. Sunlight is pushing that dust, and anything that can push has momentum to give.",
      "In 2010 the Japanese spacecraft IKAROS unfolded a thin sail in space, 14 meters wide. Sunlight pushed on it very weakly but all the time, and it sped up just as predicted.",
    ],
    fix: "Ask whether it can push something. Whatever can give a push carries momentum, with or without mass.",
    always: "m v is only one form. Light and fields carry momentum too.",
  },
  {
    id: "newton-too-far", habit: "limits", name: "Used the old rules where they fail",
    thinking: "The rule m v and the simple third law have worked every time, for carts, skaters and planets. Nothing about them warns you that they could ever fail.",
    why: [
      "Some accelerators push electrons along for kilometers. If m v were right, every push would add the same speed, and they'd soon outrun light. They never do. Their speed creeps up toward the speed of light, while their momentum keeps growing with every push.",
      "At the speed of a jet plane, the two formulas differ by less than one part in a trillion. At 0.6 of light speed the true momentum is a quarter larger, and at 0.99 it's seven times as large.",
    ],
    fix: "First compare the speed with the speed of light. From about a tenth of it upward, divide m v by √(1 − v²/c²). For waves and very small things use h / λ, and count what a field carries.",
    always: "Ask first: how fast is it compared with light?",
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
        question: `${event}. Which of the two gets pushed harder while they touch?`,
        right: ["Neither, because both pushes are equally hard", "It's one push between two things, and it's just as strong at both ends."],
        wrong: [[`${capital(small)}, because the damage there is worse`, "The damage is worse there, but not because the push is stronger. The same push changes the motion of a small mass much more.", "one-does-the-pushing"], [`${capital(big)}, because it brings more motion into the hit`, "It does bring more motion. But that affects how each one moves afterward, not how hard they push on each other.", "one-does-the-pushing"]],
        solution: ["While they touch, each one pushes on the other.", "Those are the two ends of a single push, so they're equally strong at every moment.", `The effects are different, though. Since a = F / m and ${small} has much less mass, its motion changes much more.`],
        sense: "An equal push doesn't mean equal damage. An egg and a frying pan push on each other equally hard too.",
        because: "If one were pushed harder, the two together would come out of the hit with momentum from nowhere.",
      };
    },
    (r) => {
      const [force, partner, other, lazy] = r.pick([
        ["When you walk, your foot pushes the ground backward", "The ground pushes your foot forward", "The air holds your body back a little", "the ground"],
        ["A swimmer pushes against the wall of the pool with both feet", "The wall pushes against the swimmer's feet", "The water holds the swimmer back", "the wall"],
        ["The tires of a car push the road backward", "The road pushes the tires forward", "The air holds the car back", "the road"],
        ["A magnet on the table pulls a nail toward itself", "The nail pulls the magnet toward itself", "Friction with the table holds the nail back", "the nail"],
        ["A rower's oar pushes the water backward", "The water pushes the oar forward", "The water holds the boat back", "the water"],
        ["A bat pushes a ball away", "The ball pushes the bat back", "The air slows the ball down", "the ball"],
      ] as const);
      return {
        question: `${force}. By the third law, what is the partner of this force?`,
        right: [partner, "It's the same two things and the same kind of force, with the names swapped."],
        wrong: [[other, "That force may be real, but it isn't the partner. Partners are always between the same two things, with the names swapped.", "partners-cancel"], [`There is none, because ${lazy} does nothing`, "A thing doesn't have to be active to push or pull back. Without a partner, this force couldn't exist either.", "one-does-the-pushing"]],
        solution: ["Say what acts on what. Then swap the two names and reverse the direction.", `That gives us: ${partner.charAt(0).toLowerCase()}${partner.slice(1)}, just as hard.`],
        sense: "The partner acts on the other thing, and that's why the two never cancel.",
        because: "Take away one of the two things and both forces vanish at the same moment. That's how you recognize true partners.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, how, n, holder] = r.pick([["An apple", "hangs from a twig", 2, "twig pulls the apple"], ["A lamp", "hangs from a cable", 30, "cable pulls the lamp"], ["A cat", "sleeps on a sofa", 40, "sofa pushes the cat"], ["A suitcase", "stands on the floor", 180, "floor pushes the suitcase"], ["A bird", "sits on a branch", 5, "branch pushes the bird"]] as const), it = thing.replace(/^An? /, "").toLowerCase();
      return {
        question: `${thing} ${how}. The Earth pulls it down with ${n} N. Which force is the partner of that pull?`,
        right: [`The ${it} pulls the Earth up with ${n} N`, "Take \"the Earth pulls it\" and swap the two names, and you have the partner. It's gravity at both ends."],
        wrong: [[`The ${holder} up with ${n} N`, `That force is real and just as strong. But it acts on the same ${it}, and it isn't gravity, so it can't be the partner.`, "partners-cancel"], [`There is none, because the ${it} is at rest`, "The third law holds at rest too. Whatever gets pulled pulls back.", "one-does-the-pushing"]],
        solution: [`Start with the sentence: the Earth pulls the ${it}. Swap the names and you get its partner: the ${it} pulls the Earth.`, "It's just as strong and points the other way, so up.", `The ${holder} too, but that's a force on the ${it}. Partners always act on two different things.`],
        sense: "The Earth hardly notices, because the same pull on so much mass has no effect anyone could see.",
        because: `Take away whatever holds the ${it} up. It falls and the support stops pushing or pulling, but the Earth and the ${it} still pull on each other.`,
      };
    },
    (r) => {
      const [puller, load, ground] = r.pick([["a horse", "a cart", "its hooves push the road backward, and the road pushes the horse forward"], ["a tractor", "a wagon", "its wheels push the field backward, and the field pushes the tractor forward"], ["a locomotive", "a train", "its wheels push the rails backward, and the rails push the locomotive forward"], ["a dog", "a sled", "its paws push the snow backward, and the snow pushes the dog forward"]] as const), p = puller.slice(2), l = load.slice(2);
      return {
        question: `When ${puller} pulls ${load}, the ${l} pulls back just as hard. So how can the ${l} ever get going?`,
        right: [`Only one of these two forces acts on the ${l}, and it points forward`, `The other one acts on the ${p}. To see how the ${l} moves, count only the forces on the ${l}.`],
        wrong: [[`The ${p} has to pull a little harder than the ${l} pulls back`, "The two are always equally strong, whether they're at rest, speeding up or moving steadily.", "one-does-the-pushing"], ["It can't, because the two forces cancel", `But we know it does get going. Forces cancel only when they act on the same thing, and here one acts on the ${p} and the other on the ${l}.`, "partners-cancel"]],
        solution: [`Look at the ${l} alone. The ${p} pulls it forward and only a little friction holds it back, so it speeds up.`, `Now look at the ${p} alone. The ${l} pulls it back, but ${ground}.`, `As long as the ground pushes harder than the ${l} pulls, the ${p} speeds up too.`],
        sense: `On perfectly smooth ice the ${p} would just slip in place. Nothing gets going without that push from the ground.`,
        because: `Unhook the ${l} for a moment. It loses the only force that was driving it, because its own pull was never a force on itself.`,
      };
    },
    (r) => {
      const [thing, stuff, wall] = r.pick([["A rocket far out in empty space fires its engine", "the hot gas that shoots out of it", "the empty space behind it"], ["A squid shoots off through the water", "the water that it squirts out", "the sea floor"], ["You let go of a blown-up balloon, and it races off", "the air that rushes out of it", "the air in the room"], ["A toy rocket shoots off, powered by water and compressed air", "the water that it squirts out", "the ground"]] as const);
      return {
        question: `${thing}. What pushes it forward?`,
        right: [capital(stuff), "It throws this backward, and whatever gets thrown pushes the thrower forward just as hard."],
        wrong: [[`${capital(wall)}, because it pushes against that`, "It doesn't need anything out there to push against. The push comes from what it throws out, at the moment that leaves.", "needs-something-to-push-on"], ["Nothing, because it's driven by its own inner force", "Nothing can push itself forward. The force has to come from something else, and here that's the stuff that leaves it.", "one-does-the-pushing"]],
        solution: ["To get moving, it needs a force from something else.", `It pushes ${stuff.replace(/ that.*/, "")} backward.`, "By the third law, that pushes it forward just as hard, and that's all the drive it needs."],
        sense: thing.startsWith("A rocket") ? "Empty space even works better, because there's no air to hold it back." : "A rocket in empty space works the same way. There doesn't have to be anything out there to push on.",
        because: "What leaves carries momentum backward. The total has to stay the same, so the rest must gain just as much forward.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), m = r.pick([50, 60, 70, 80]), w = m * g;
      return {
        question: `${who}, ${m} kg, jumps off a chair. On the way down the Earth pulls ${who} with ${num(w)} N. How hard does ${who} pull the Earth, and what does that do?`,
        right: [`With ${num(w)} N, and the Earth moves up by far too little to measure`, "The two pulls are equal, but the Earth has around 10²³ times as much mass to move."],
        wrong: [["Hardly at all, because a person is far too small to pull the Earth", "The pull is the same at both ends. It's only the effect on the Earth that's so tiny.", "one-does-the-pushing"], [`With ${num(w)} N, so the two pulls cancel and nothing speeds up`, `Then ${who} would float. One pull acts on ${who} and the other on the Earth, so they can't cancel.`, "partners-cancel"]],
        solution: [`The Earth pulls ${who} with ${m} × 9.8 = ${num(w)} N.`, `The partner of that force is ${who} pulling the Earth with the same ${num(w)} N.`, `The Earth has a mass of 6 × 10²⁴ kg, so its acceleration is ${num(w)} / (6 × 10²⁴), about ${num(w / 6e24, 1)} m/s².`],
        sense: "During the whole jump, the Earth moves by much less than the width of an atom.",
        because: `As ${who} gains momentum downward, something has to gain just as much upward, and only the Earth is there to take it.`,
      };
    },
  ],
  3: [
    (r) => {
      const F = r.pick([100, 150, 200, 250, 300]), wall = r.chance(0.5), [one, two] = r.some(PEOPLE, 2);
      return {
        question: wall ? `A rope is tied to a wall, with a spring scale in the middle. ${one} pulls on the free end with ${F} N, and nothing moves. What does the scale show?` : `${one} and ${two} pull on the two ends of a rope, each with ${F} N. There's a spring scale in the middle of the rope, and nothing moves. What does it show?`,
        right: [`${F} N`, "A scale shows how hard one end is pulled. The equal pull on the other end just keeps it from flying off."],
        wrong: wall
          ? [[`${2 * F} N`, "You added the wall's pull. It's there, but it's the other end of the same tension, not something extra.", "arrows-as-numbers", [`${F} + ${F} = ${2 * F} N`]], [`${F / 2} N, because the wall doesn't pull`, `The wall does pull, with ${F} N. If it didn't, the rope and scale would fly toward ${one}.`, "one-does-the-pushing", [`${F} / 2 = ${F / 2} N`]]]
          : [[`${2 * F} N`, "You added the two pulls. But a scale hanging from the ceiling is also pulled at both ends, by the hook and by the load, and it shows only the load.", "arrows-as-numbers", [`${F} + ${F} = ${2 * F} N`]], ["0 N, because the two pulls cancel", "They cancel as far as the scale's motion goes, so it stays put. But they still stretch the spring inside.", "partners-cancel", [`${F} − ${F} = 0 N`]]],
        solution: wall
          ? [`${one} pulls with ${F} N and nothing moves, so the wall must be pulling on the other end with ${F} N as well.`, "That's how every scale works. Something holds one end while something else pulls on the other.", `It shows the pull on one end, ${F} N.`]
          : ["Think of an ordinary scale hanging from a hook. The load pulls it down, and the hook pulls it up just as hard.", "Nobody expects it to show twice the load.", `Here one person plays the hook and the other plays the load, so the scale shows ${F} N.`],
        sense: "The rope can't tell whether a wall or a person is holding the other end.",
        because: wall ? "Replace the wall with a second person who holds on just as firmly, and nothing changes for the scale." : "Tie one end to a wall instead and pull on the other. The wall holds on just as hard, so nothing changes for the scale.",
      };
    },
    (r) => {
      const [flyer, jar] = r.pick([["A small drone", "glass box"], ["A bee", "jar"], ["A toy helicopter", "plastic box"], ["A canary", "airtight cage with glass walls"]] as const), it = flyer.replace(/^An? (small )?/, "");
      return {
        question: `${flyer} sits on the bottom of a large closed ${jar}, and the ${jar.split(" ")[0] === "airtight" ? "cage" : jar} stands on a scale. Now the ${it} takes off and hovers in the middle. What does the scale show on average?`,
        right: ["The same as before", `To hover, the ${it} pushes the air down with a force equal to its own weight, and the air passes that on to the bottom.`],
        wrong: [[`Less, by the weight of the ${it}, because it no longer touches the bottom`, "It isn't touching the bottom, but it's pushing on the air, and the air is touching the bottom. In a closed container that push can't get out.", "only-one-counted"], ["More, because the wings or blades push down as well", "They push on the air just hard enough to hold up the weight. That push replaces the weight on the bottom, it doesn't add to it.", "one-does-the-pushing"]],
        solution: [`The ${it} is hovering, so the air must be pushing it up with a force equal to its weight.`, `By the third law, it pushes the air down just as hard.`, "The air is closed in and on average stays where it is, so it presses that much harder on the bottom."],
        sense: "If you stand under a hovering drone, you can feel this push as wind.",
        because: `Think of the container and everything in it as one thing. On average nothing in it moves up or down, so the scale must hold up all the weight, including the ${it}.`,
      };
    },
    (r) => {
      const [one, two] = r.some(["the firefighters", "the teachers", "the bakers", "the nurses", "the rowers", "the students"], 2);
      return {
        question: `In a tug of war, ${one} pull ${two} across the line. The rope is light. Who pulled harder on it, and why did ${one} win?`,
        right: ["Equally hard, but the winners pushed harder on the ground", "The rope passes on the same pull at both ends. The difference is how hard the ground pushes on each team."],
        wrong: [["The winners pulled harder on the rope", "They can't. If one end were pulled harder, the light rope would fly off that way at once, so the pull is the same at both ends.", "one-does-the-pushing"], ["Nobody, because equal pulls cancel, so it was luck", "The pulls act on two different teams, so they don't cancel. Each team also has the ground to push on, and that's where they differ.", "partners-cancel"]],
        solution: ["The rope pulls both teams toward the middle with the same force.", "There's one more force on each team. Friction with the ground pushes them backward, away from the middle.", `The ground pushed ${one} harder than the rope pulled them, so they moved back. For ${two} it was the other way around.`],
        sense: "That's why good shoes and a low, heavy stance matter more than strong arms.",
        because: `Put ${one} on ice and they'd lose to anyone, no matter how strong their arms are.`,
      };
    },
    (r) => {
      const m = r.pick([0.1, 0.2, 0.5]), k = r.pick([2, 3, 4, 5]), heavy = r.chance(0.5), iron = heavy ? round(m * k) : m, magnet = heavy ? m : round(m * k);
      return {
        question: `A ${magnet} kg magnet and a ${iron} kg piece of iron lie some distance apart on very smooth ice. You let go of both. What happens?`,
        right: [`Both move toward each other, the ${heavy ? "magnet" : "iron"} ${times(k)} as fast`, "They pull on each other equally hard, so they get equal momentum, and the lighter one needs more speed for that."],
        wrong: [["Only the iron moves, because the magnet does the pulling", "The iron pulls the magnet just as hard. Hold the iron in your hand and the magnet will come to it.", "one-does-the-pushing"], ["Both move toward each other, equally fast", `The pulls really are equal. But one has ${times(k)} the mass, so the same pull speeds it up less.`, "masses-left-out"]],
        solution: ["The magnet pulls the iron, so the iron pulls the magnet just as hard.", `They feel the same force for the same time, so they get the same momentum: ${magnet} × ${heavy ? k : 1} = ${iron} × ${heavy ? 1 : k}.`, `The ${heavy ? "iron" : "magnet"} has ${times(k)} the mass, so at every moment the ${heavy ? "magnet" : "iron"} is ${times(k)} as fast.`],
        sense: "On a wooden table, friction would hide this. The heavier one often wouldn't move at all.",
        because: "They start at rest, so the total momentum is zero and has to stay zero until they meet. It couldn't if only one of them moved.",
      };
    },
  ],
};

const outsideCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [scene, falls, it] = r.pick([["An open coal car rolls freely along level rails. Coal drops straight down into it from a chute", "coal", "car"], ["A sled glides freely over smooth, level ice. Heavy, wet snow falls straight down and piles up on it", "snow", "sled"], ["A flat cart rolls freely across a level floor. A heavy box is dropped straight down onto it", "box", "cart"], ["A skateboarder rolls freely along a level street. A friend on a bridge drops a bag straight down into the skateboarder's arms", "bag", "skateboarder"]] as const);
      return {
        question: `${scene}. What happens to the speed of the ${it}?`,
        right: [`It drops, because the ${falls} has to be brought up to speed`, `The ${falls} brings mass but no forward momentum, so the same momentum now has to move more mass.`],
        wrong: [["It stays the same, because nothing pushes backward", `Something does. The ${falls} arrives with no forward motion, so the ${it} has to bring it up to speed, and that holds the ${it} back.`, "only-one-counted"], ["It grows, because more mass means more momentum", "More mass doesn't bring more momentum by itself. The forward momentum is still what it was, so more mass means less speed.", "momentum-is-speed"]],
        solution: [`Look only at the direction the ${it} is moving in. The ${falls} falls straight down, so it brings no momentum in that direction, and nothing from outside pushes that way.`, "So the forward momentum stays the same. Now more mass shares it, and the speed drops."],
        sense: "The more mass gets added, the slower the motion, but it never stops completely or turns around.",
        because: `The ${falls} ends up moving forward along with the ${it}. Something must have pushed it forward, and whatever did that got pushed backward.`,
      };
    },
    (r) => {
      const [event, stop, what, large] = r.pick([["A lump of wet clay hits a brick wall and sticks", "the wall", "the clay", "the Earth"], ["An arrow hits a tree trunk and gets stuck in it", "the tree", "the arrow", "the Earth"], ["A ball drops into mud and stays there", "the mud", "the ball", "the Earth"], ["A small meteorite crashes into the Moon", "the Moon's surface", "the meteorite", "the Moon"], ["A car brakes to a stop on a level road", "the road", "the car", "the Earth"]] as const);
      return {
        question: `${event}. Where is the momentum of ${what} now?`,
        right: [`In ${stop}, and through it in ${large}`, `As ${what} slowed down, it pushed on what was stopping it and handed over all its momentum. With so much mass, the motion is far too small to see.`],
        wrong: [["Nowhere, it was used up when it stopped", "Momentum never gets used up. Whatever stops a thing takes over its momentum.", "momentum-used-up"], ["It has turned into heat", "That's what happened to the kinetic energy. Heat is atoms jiggling in all directions, so their momenta add up to zero.", "momentum-used-up"]],
        solution: [`Something pushed on ${what} to stop it, so ${what} pushed back just as hard for just as long.`, `Force times time is the change in momentum. So whatever ${what} lost went into ${stop}, and through it into ${large}.`],
        sense: "Spread over that much mass, it changes the speed by next to nothing.",
        because: `Imagine that ${what} was stopped by something as light as a small raft instead of ${large}. Then you'd see the raft drift off.`,
      };
    },
    (r) => {
      const [scene, inside, outside] = r.pick([["Two skaters glide along together on perfectly smooth ice", ["They pull on each other's hands", "One of them throws a ball to the other"], "One of them pushes against the railing"], ["Three people sit in a small cart that stands on level rails", ["They all push on the front wall from inside", "They trade places"], "Someone beside the rails gives the cart a shove"], ["Two astronauts float next to each other in space, holding on to a rope", ["They pull on the rope as hard as they can", "They push off from each other"], "One of them gets hit by a small meteorite"], ["A boat with two people drifts on a still lake", ["They toss a heavy ball back and forth", "One of them pushes on the front of the boat"], "One of them pushes off from the bank with a pole"]] as const);
      return {
        question: `${scene}. Treat everything named here as one group. Which of these changes the group's total momentum?`,
        right: [outside, "This push comes from something that isn't part of the group, so its partner acts outside."],
        wrong: inside.map((text): [string, string, string] => [text, "Both ends of this push are inside the group, so whatever one part gains, another part loses at the same moment.", "only-one-counted"]),
        solution: ["Draw a line around the group. For each push, ask whether its partner acts inside or outside the line.", "Pushes with both ends inside only pass momentum around. It takes a push from outside to change the total."],
        sense: "That's why you can't get a car rolling by sitting inside and pushing on the dashboard.",
        because: "If pushes inside a group could change its total, a crowd in a closed box could make the box fly away.",
      };
    },
  ],
  2: [
    (r) => {
      const [scene, it, what] = r.pick([["A wagon full of sand rolls freely along level rails. The sand trickles out through a hole in the floor", "wagon", "sand"], ["A tank car rolls freely along level rails. Its bottom valve is open, and water runs straight down out of it", "tank car", "water"], ["A skater glides over smooth ice with a heavy backpack, slips out of the straps and just lets it drop", "skater", "backpack"], ["A sled loaded with bricks glides over smooth ice. One after another, the bricks slip through a gap and drop down", "sled", "bricks"]] as const);
      return {
        question: `${scene}. What happens to the speed of the ${it}?`,
        right: ["It stays the same, because there's no push", `Whatever leaves is moving as fast as the ${it}. It takes its own share of the momentum with it, and nothing pushes the rest.`],
        wrong: [[`It grows, because the ${it} has less mass now`, `That would be true if the ${it} kept all the momentum. But what leaves is still moving forward, so it takes its share with it.`, "only-one-counted"], ["It drops, because it loses momentum", "It does lose momentum, but it loses mass in the same proportion. Speed is one divided by the other, so it doesn't change.", "momentum-is-speed"]],
        solution: [`When something leaves, it's moving forward just as fast as the ${it}.`, "Nothing pushes the two apart along the direction they're moving, so neither can change the other's speed.", `The ${it} now has less mass and less momentum, both by the same fraction, so the speed stays the same.`],
        sense: "Compare that with something falling in from above. That does slow it down, because it arrives with no forward motion.",
        because: `Imagine that the ${what} had been gliding along loose beside the rest from the start, at the same speed. Then nothing would change when they part.`,
      };
    },
    (r) => {
      const n = r.pick([50, 100, 200, 300]), kind = r.pick(["shell", "ball"]);
      return {
        question: `A firework ${kind} stops for an instant at the top of its flight, and right then it bursts into ${n} glowing pieces. What is the total momentum of all the pieces right after the burst?`,
        right: ["Zero, because the pushes cancel in pairs", "It was zero just before, and every push in the burst has its partner on another piece."],
        wrong: [["Very large, because every piece is fast", "Each piece does have a lot. But they fly off in all directions, and as arrows their momenta add up to zero.", "arrows-as-numbers"], ["It points upward, because the firework was shot upward", "The Earth has been pulling on it all the way up and has taken that momentum back, bit by bit. At the top there's none left.", "only-one-counted"]],
        solution: [`Just before the burst the ${kind} is at rest, so its momentum is zero.`, "The burst pushes the pieces apart, but every push has its partner on another piece.", "Gravity does push from outside, but in such a short moment it adds next to nothing. So the total is still zero."],
        sense: "That's why a good firework makes a round ball, with as much going one way as the other.",
        because: "Symmetry says the same thing. No direction was special before the burst, so which way could the total point?",
      };
    },
    (r) => {
      const [scene, it, joins] = r.pick([["A flat railroad car rolls freely past a platform", "car", "runs along the platform at the same speed as the car and then steps onto it"], ["A sled glides freely over smooth ice", "sled", "skates beside it at the same speed and then sits down on it"], ["A long raft drifts freely with no wind", "raft", "paddles a canoe beside it at the same speed and then climbs onto it"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${scene}. ${who} ${joins}. What happens to the speed of the ${it}?`,
        right: ["It stays the same, because the speeds are equal", `${who} is already moving at the right speed, and brings just the share of momentum that's needed.`],
        wrong: [[`It drops, because the ${it} has more mass now`, `That would be right if ${who} had been standing still before getting on. But here ${who} brings momentum along with the mass.`, "only-one-counted"], [`It grows, because ${who} adds momentum`, `${who} does add momentum, but also mass in the same proportion. Speed is one divided by the other, so it doesn't change.`, "momentum-is-speed"]],
        solution: [`Before, the ${it} and ${who} move at the same speed. Let's call it v.`, `Afterward they move together. The total momentum is still (mass of the ${it} + mass of ${who}) × v, the same as before.`, "Divide by the two masses together, and we get v again."],
        sense: "It's like stepping from one moving walkway onto another that runs at the same speed. You don't feel a jolt.",
        because: `As seen from the ${it}, ${who} is standing still right next to it. A gentle step across doesn't push anything forward or back.`,
      };
    },
  ],
  3: [
    (r) => {
      const [it, place, name] = r.pick([["A flat open wagon", "level rails", "wagon"], ["An open freight car", "level rails", "car"], ["A low cart with an open tray", "a level road", "cart"], ["An open mine cart", "level rails", "cart"]] as const);
      return {
        question: `${it} rolls freely along ${place} in the rain. The rain falls straight down, and just as much water drips out again through holes in the floor, so the mass stays the same. What happens to the speed?`,
        right: ["It keeps dropping, because new rain has to be brought up to speed", "The rain comes in with no forward momentum and leaves with some, so every drop carries a little away."],
        wrong: [["It stays the same, because the mass does", "The mass does, but the momentum doesn't. Follow one drop: it arrives with none and leaves with some.", "momentum-is-speed"], ["It stays the same, because falling water doesn't change the speed", "That's true for water that only drips out. But here each drop has to be brought up to speed first, and that takes momentum.", "only-one-counted"]],
        solution: ["Follow one drop. It arrives with no forward motion.", `Once it lands, the ${name} has to drag it up to speed, and that costs the ${name} some momentum.`, `When the drop drips out, it keeps that speed and takes the momentum with it. The ${name} never gets it back.`, `So the ${name} loses a little momentum with every drop while its mass stays the same, and it gets slower and slower.`],
        sense: "The rain acts like a brake here, even though it falls straight down.",
        because: `The drops that fall out are moving forward, but they weren't when they landed. That motion can only have come from the ${name}.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), boat = r.pick(["a light canoe", "a small raft", "a rowboat", "a long flat cart on smooth level rails"]), it = boat.includes("canoe") ? "canoe" : boat.includes("raft") ? "raft" : boat.includes("cart") ? "cart" : "boat", place = it === "cart" ? "" : " on a still lake";
      return {
        question: `${who} stands at one end of ${boat}${place}. Everything is at rest. ${who} walks to the other end and stops there. If you ignore all drag, what has the ${it} done in the end?`,
        right: [`It has shifted the other way and stopped`, `While ${who} walked, the ${it} had to move the other way. When ${who} stopped, it stopped too.`],
        wrong: [["It keeps gliding the other way", `Then ${who} would be gliding along with it, and the total momentum would no longer be zero. But it was zero from the start.`, "only-one-counted"], ["Nothing, because it never moved", `While walking, ${who} had momentum. Something had to have just as much the other way, and only the ${it} is there.`, "only-one-counted"]],
        solution: ["Nothing moves at the start, so the total momentum is zero, and nothing pushes from outside in that direction.", `While ${who} walks, the ${it} must have equal momentum the other way, so it slides backward.`, `To stop, ${who} has to push forward on the floor with both feet, and that stops the ${it} at the same moment.`, "It moved back for a while and then stopped, so it has shifted."],
        sense: "If you've ever walked to the front of a canoe to step ashore, you know how it backs away from the bank.",
        because: `With each start and stop, the feet of ${who} push on the floor, first backward and then forward by the same amount. So the ${it} is set in motion and then stopped again.`,
      };
    },
    (r) => {
      const [scene, one, two, it] = r.pick([["A small boat has a sail and a large fan fixed to its own deck that blows into it. The sail catches all the wind and stops it", "The air pushes the sail forward", "the air pushes the fan backward as it blows", "boat"], ["Someone sits in a cart on level rails and holds a strong magnet on a rod in front of the cart's iron nose", "The magnet pulls the cart forward", "the cart pulls the magnet backward, along with the arm that holds it and the seat", "cart"], ["Six people stand in a bus that's out of gear, and all of them push on its front wall from inside", "The hands push the wall forward", "the feet push the floor backward", "bus"], ["Someone stands in a large basket and pulls up on its two handles as hard as possible", "The hands pull the basket up", "the feet press it down", "basket"]] as const);
      return {
        question: `${scene}. Does the ${it} get going?`,
        right: [`No, inside the ${it} everything balances`, `${one}, but ${two}. Both ends of the push belong to the same ${it}.`],
        wrong: [[`Yes, because ${one.charAt(0).toLowerCase()}${one.slice(1)}`, `That's true, but it's only half the story: ${two}.`, "only-one-counted"], [`Only if the push is stronger than the friction or the weight`, "A stronger push is stronger at both ends. Between two parts of the same thing, the sum is always zero.", "only-one-counted"]],
        solution: [`Draw a line around the ${it} and everything on it. Does any push cross that line?`, `${one}, and ${two}.`, "Both ends of this push are inside the line, so they add up to zero.", `Without a push from outside, the total momentum stays zero and the ${it} stays where it is.`],
        sense: "It's the same reason you can't lift yourself off the ground by pulling on your own hair.",
        because: `Otherwise the ${it} would gain momentum while nothing else in the world gained any the other way.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [place, thing, goal] = r.pick([["floats at rest beside a space station, just out of reach, with no rope", "a heavy wrench", "the station"], ["sits in the middle of a frozen lake, on ice so smooth that nobody can walk or crawl on it", "a heavy boot", "the nearest shore"], ["floats at rest in the middle of a large room in a space station, out of reach of every wall. The air is far too thin to swim in", "a full water bottle", "the door"]] as const);
      return {
        question: `${who} ${place}. What is the best way for ${who} to get to ${goal}?`,
        right: [`Throw ${thing} away from ${goal}`, `The thing you throw takes momentum one way, and ${who} gets just as much the other way.`],
        wrong: [[`Throw ${thing} toward ${goal}`, `Then ${who} drifts the other way, away from ${goal}. The two always go in opposite directions.`, "lost-direction"], ["Kick and wave both arms hard, as if swimming", "In water, you push the water backward. Here there's almost nothing to push backward, and the arms only push the rest of the body the other way. The total stays practically zero.", "only-one-counted"]],
        solution: ["Everything is at rest, so the total momentum is zero, and nothing pushes from outside.", `So ${who} has to let go of something. It gets momentum one way, and ${who} gets the same amount the other way.`, `To move toward ${goal}, throw it the opposite way, as hard as possible.`],
        sense: "The speed will be small, but almost nothing takes it away again, so it works in the end.",
        because: `Film it and run the film backward: ${thing} comes flying in, ${who} catches it, and both stop. That's just a sticky crash, and it has to obey the same law.`,
      };
    },
  ],
};

const beyondCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [source, light] = r.pick([["A lamp in space flashes once, with all its light going in one direction", "flash"], ["A laser on a satellite sends a short pulse out into empty space", "pulse"], ["An antenna far out in space sends a short radio signal in one direction", "signal"], ["A star sends out a burst of light on one side only", "burst"]] as const);
      return {
        question: `${source}. The ${light} hasn't hit anything yet. Is the total momentum still what it was before?`,
        right: [`Yes, because the ${light} itself carries momentum`, `Whatever momentum the ${light} takes one way, the sender got the other way at the moment it left.`],
        wrong: [[`No, momentum is missing until the ${light} hits something`, "The law has to hold at every moment, without gaps. The missing momentum is on its way.", "momentum-used-up"], ["Yes, because light has no mass and so no momentum", "Light has no mass, but it does push on what it hits, as a comet's tail shows. So it must carry momentum.", "only-stuff-carries"], [`Yes, because the sender feels no push until the ${light} arrives somewhere`, `The sender can't know whether the ${light} will ever hit anything. It gets its push right away.`, "needs-something-to-push-on"]],
        solution: ["The sender gets a tiny push backward as it sends.", `The ${light} carries the same amount forward. Count both, and the total never changed at any moment.`],
        sense: "The push is tiny, but it has been measured many times.",
        because: "If something far away absorbs it a year later, that thing gets pushed. The momentum for that push must have been somewhere all year.",
      };
    },
    (r) => {
      const [short, long, k, name] = r.pick([["violet light, 380 nanometers", "deep red light, 760 nanometers", 2, "violet"], ["ultraviolet light, 200 nanometers", "orange light, 600 nanometers", 3, "ultraviolet"], ["blue light, 450 nanometers", "infrared light, 900 nanometers", 2, "blue"], ["X-rays, 0.1 nanometers", "ultraviolet light, 100 nanometers", 1000, "X-ray"]] as const), part = k === 2 ? "half" : `1/${num(k)} of`;
      return {
        question: `Light comes in small packets, each with momentum h / λ. Compare a packet of ${short} from crest to crest, with a packet of ${long}. Which has more momentum?`,
        right: [`The ${name} one, ${times(k)} as much`, `λ is on the bottom of the fraction. With ${part} the wavelength, the momentum is ${times(k)} as large.`],
        wrong: [[`The other one, ${times(k)} as much, because its wave is longer`, "That turns the fraction upside down. The wavelength is on the bottom, so a longer wave carries less.", "upside-down"], ["Neither, because light has no mass and so no momentum", "It really has no mass. But it can push, and anything that can push has momentum.", "only-stuff-carries"]],
        solution: ["p = h / λ, and h is the same for both.", `The ${name} one has ${part} the wavelength of the other. Dividing by a smaller λ makes p larger, so it has ${times(k)} as much.`],
        sense: "The shorter the waves, the more a single packet of light can do. X-rays can knock electrons out of atoms, and red light can't.",
        because: "The more waves are packed into the same length, the more momentum there is, so the shorter waves win.",
      };
    },
    (r) => {
      const [fast, share] = r.pick([["an electron in an old TV tube, at 90,000 km/s", "0.3"], ["a proton in a particle accelerator, at 270,000 km/s", "0.9"], ["a fast electron from a radioactive source, at 240,000 km/s", "0.8"]] as const), slow = r.some(["a jet plane at 250 m/s", "a rifle bullet at 900 m/s", "a space probe at 17 km/s", "the Earth in its orbit around the Sun, at 30 km/s", "a satellite at 7.8 km/s"], 2);
      return {
        question: "Light travels at 300,000 km/s. For which of these does p = m v give a momentum that's clearly wrong?",
        right: [capital(fast), `That's ${share} of light speed, where the root √(1 − v²/c²) is clearly smaller than 1.`],
        wrong: slow.map((text): [string, string, string] => [capital(text), "That's fast for us but tiny next to light. The root differs from 1 by less than one part in a hundred million.", "newton-too-far"]),
        solution: ["Compare each speed with the speed of light, 300,000 km/s.", `Only ${fast.replace(/, at.*/, "")} comes close, with ${share} of light speed.`, "When you square a small fraction it gets much smaller still, so for the others the root is practically 1."],
        sense: "At a tenth of light speed the error is half a percent, so that's a good place to start being careful.",
        because: "The magnets that steer such fast particles have to be designed with the corrected formula. For planes and bullets, m v has always been good enough.",
      };
    },
  ],
  2: [
    (r) => {
      const [scene, shiny, black] = r.pick([["A strong beam of light hits a mirror straight on. Then the mirror is replaced by a black plate that absorbs all the light", "mirror", "black plate"], ["A solar sail in space is a perfect mirror. Its twin is painted black and absorbs all the sunlight. Both face the Sun", "mirror", "black sail"], ["Radio waves hit a metal plate that reflects them straight back. Then it's replaced by a sheet that absorbs them all", "metal plate", "absorbing sheet"]] as const);
      return {
        question: `${scene}. How do the two pushes compare?`,
        right: [`The push on the ${shiny} is twice as large`, "What arrives isn't just stopped, it's sent back. Its momentum changes from +p to −p, and that's a change of 2 p."],
        wrong: [["They are equal, because the same waves arrive", "The same waves arrive, but what happens next is different. A bounce changes momentum more than a stop does.", "lost-direction"], [`The ${black} is pushed harder, because it takes everything in`, "It takes in all the energy and warms up. But its push comes only from the p that arrived, while the other one also has to send p back.", "only-one-counted"]],
        solution: ["Let's say momentum p arrives in some short time.", "If the waves are absorbed, their momentum goes from p to 0, a change of p.", "If they're reflected, it goes from p to −p. That's a change of 2 p in the same time, so twice the push."],
        sense: "It's the same with a ball. If two come at you equally fast, the one that bounces off pushes you more than the one you catch.",
        because: "Think of it in two halves. Stopping the waves takes one push, and sending them back takes a second one just as large.",
      };
    },
    {
      question: "Two electric charges are at rest, far apart. You quickly push one of them a little closer to the other. For a short moment the two pushes between them aren't equal and opposite. Is momentum lost?",
      right: ["No, the difference is in the field between them", "The news travels at the speed of light. Whatever momentum the two charges are missing is in the field."],
      wrong: [["Yes, for that short moment it is", "Not even then. The law holds at every instant, once you count what the field carries.", "momentum-used-up"], ["No, because the third law always holds, so the pushes must be equal", "In its simple form the third law doesn't hold here. The far charge can't feel a change before the news has reached it.", "newton-too-far"], ["No, because there is only empty space between them, and that has no momentum", "That space has an electric field in it, and when the field changes, it carries momentum.", "only-stuff-carries"]],
      solution: ["The charge you moved feels a stronger push right away, because the field is stronger where it is now.", "The far charge still feels the old push, because a change in the field travels only as fast as light.", "So for a moment the two pushes don't match, and the charges together gain some momentum. The field loses just as much at the same moment. Count the field too, and the total is right."],
      sense: "Over 3 meters the news takes 10 billionths of a second, so you never notice this in everyday life.",
      because: "A radio wave is just such a changing field, and when it reaches a distant plate, it pushes on it. So the field must have carried momentum there.",
    },
    (r) => {
      const [one, two, heavier] = r.pick([["An electron", "a proton", "proton"], ["An electron", "a neutron", "neutron"], ["A neutron", "a helium atom", "helium atom"], ["An electron", "a packet of light", ""]] as const);
      return {
        question: `${one} and ${two} have the same wavelength λ. How do their momenta compare?`,
        right: ["They are equal", "p = h / λ holds for everything, with the same h. So the same wavelength means the same momentum."],
        wrong: [heavier ? [`The ${heavier} has more, because it is heavier`, `It's heavier, but it's also slower by just as much, so its momentum comes out the same.`, "newton-too-far"] : ["The electron has more, because light has no mass", "Light doesn't need mass for this. Its momentum is h / λ, just like the electron's.", "only-stuff-carries"], ["You can't tell without their speeds", "You'd need the speeds for m v. But here the wavelength alone tells you the momentum.", "newton-too-far"]],
        solution: ["For very small things, the wavelength tells you the momentum: p = h / λ.", "h is a fixed number of nature, the same for everything.", "With the same λ on the bottom, you get the same p. You don't need to know the mass or the speed."],
        sense: heavier ? `So the ${heavier} must be slower by the same factor that it's heavier.` : "People study crystals with both X-rays and electrons. What matters is that the wavelength isn't much longer than the gaps between the atoms.",
        because: "Send both at the same crystal. Equal wavelengths get bent toward the same spots, and it takes the same sideways kick to send them there.",
      };
    },
  ],
  3: [
    (r) => {
      const scene = r.pick(["A particle in a detector is at rest. It vanishes completely and turns into light", "In a hospital scanner, an electron meets its opposite, a positron. The pair is at rest, vanishes completely and turns into light", "A small unstable particle is at rest. After a while it breaks up into nothing but light"]);
      return {
        question: `${scene}. Nothing else is left. Can it all go off as one single flash, in one direction?`,
        right: ["No, at least two flashes must go different ways", "The momentum was zero before. A single flash would carry some, with nothing to balance it."],
        wrong: [["Yes, because light has no mass and so no momentum", "Light has no mass, but each packet of it has momentum h / λ, and that can never be zero.", "only-stuff-carries"], ["Yes, as long as the energy comes out right", "Getting the energy right isn't enough. The momentum has to match too, and it would be zero before but not after.", "energy-always-kept"]],
        solution: ["It starts at rest, so the momentum is zero.", "A single flash carries momentum in its direction, however weak it is. Then the total wouldn't be zero anymore.", "Two flashes can balance each other if they're equally strong, have the same wavelength and go in exactly opposite directions."],
        sense: "Hospital scanners rely on this. They look for two flashes on opposite sides, and then they know the source is on the line between them.",
        because: "A single flash would have to pick a direction, but nothing about a thing at rest points any particular way.",
      };
    },
    (r) => {
      const [lamp, far] = r.pick([["A lamp at the left end", "right"], ["A lamp at the right end", "left"]] as const), box = r.pick(["A closed box floats in empty space", "A long closed tube floats at rest far from any planet"]), it = box.includes("tube") ? "tube" : "box", other = far === "right" ? "left" : "right";
      return {
        question: `${box}. ${lamp} sends one flash to the ${far} end, where a black wall absorbs it. What does the ${it} do?`,
        right: [`It drifts a tiny bit to the ${other}, and then it stops`, `While the flash is flying ${far}, the ${it} has just as much momentum the other way. When the wall absorbs the flash, both are gone.`],
        wrong: [["Nothing at all, because light has no mass", "Light has no mass, but it has momentum, so the lamp gets pushed back when the flash leaves.", "only-stuff-carries"], ["It stays at rest until the flash arrives, and drifts off then", `The lamp gets its push when the flash leaves, not when it lands.`, "needs-something-to-push-on"], [`It drifts to the ${other} and keeps on drifting`, `When the wall absorbs the flash, the ${it} gets that momentum back. The total was zero, so the ${it} is at rest again.`, "only-one-counted"]],
        solution: [`At first everything is at rest, so the total is zero and stays zero.`, `The flash leaves to the ${far} with a little momentum, so the ${it} gets as much the other way and drifts.`, `At the other end, the wall takes on the momentum of the flash. That cancels the drift exactly, and the ${it} stops.`],
        sense: "It's like someone walking from one end of a canoe to the other. Afterward the canoe has shifted a little.",
        because: `If someone threw a ball inside and it was caught at the other end, you'd expect this drift. Light does the same thing, just far more weakly.`,
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "equal-pairs", name: "Every push has two ends", concept: true,
    spot: "The question asks which one gets pushed harder, what the partner of a force is, or how anything can move if every push comes with an equal one against it.",
    teach: [
      "Stretch a rubber band between your two hands. It pulls your left hand to the right and your right hand to the left. Now try to make it pull harder on one hand than on the other. You can't, because it's one band with two ends. Every push and pull in the world works like that.",
      "That makes it easy to find the partner of a force. Take \"the Earth pulls the book\" and swap the two names: \"the book pulls the Earth.\" If you had to change the verb or bring in a third thing, you've found some other force.",
      "Equal pushes don't have equal effects, though. A beetle and a windshield push on each other equally hard, but the car doesn't notice, and the beetle doesn't survive. In a = F / m, both have the same F and a very different m.",
      "And since the two ends are on two different things, they never cancel. To see how one thing moves, count only the forces on that thing.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 10, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, sliders: ["mass1", "mass2", "velocity1"] },
      guess: "The orange cart is ten times as heavy as the green one. When they hit, which one gets pushed harder? Run it and write down how much each velocity changes, then multiply each change by the mass.",
      saw: "Orange slows from 2 to 1.64 m/s and green jumps from 0 to 3.64 m/s, so green's velocity changes ten times as much. But multiply by the masses and both come out the same, 3.6 kg·m/s. The push was just as strong at both ends.",
    },
    plan: [
      "Say the force as a sentence: what pushes or pulls what?",
      "To get the partner, swap the two names. It has the same size and the opposite direction.",
      "To see how a thing moves, list only the forces on that thing.",
      "Then divide by its mass. This is the only step where heavy and light things differ.",
    ],
    say: {
      ask: "If a wall pushes back exactly as hard as I push it, why do I roll away on my skateboard? Shouldn't the pushes cancel?",
      points: ["There are two pushes, equal and opposite", "One acts on the wall, the other on you", "Only forces on the same thing can cancel", "The only push on you is the wall's, so you speed up"],
      model: "The two pushes are equal, but they act on two different things. Mine acts on the wall, and the wall's acts on me. Only the forces on me decide how I move, and there's just that one, so I roll away. The wall feels my push too, but it's anchored to the Earth, so you don't see it move.",
    },
    step: "Push and you are pushed",
    before: { lesson: "newtons-laws", what: "what a force does to a mass, and why you add up all the forces on one thing" },
    make: fromCases(pairCases),
  },
  {
    id: "same-total", name: "The total stays the same",
    spot: "Two things meet, stick together or change their speeds in a crash, and you're asked for a speed afterward.",
    teach: [
      "Imagine that the crash happens behind a curtain. You see what rolls in, and later you see what comes out. There could be glue, springs or fireworks back there. But there's one thing you can bet on without looking: all the m v that comes out adds up to what went in.",
      "So let's keep a record. A 4 kg cart comes in from the left at 3 m/s and brings +12. A 2 kg cart comes in from the right at 3 m/s and brings −6. Now there's +6 behind the curtain, whatever happens there.",
      "Whatever comes out has to carry that +6. If it's one lump of 6 kg, it comes out at 1 m/s to the right. If the two come out separately, many pairs of speeds would work, so you need one more fact, like the speed of one of them.",
      "When things meet at a right angle, keep two records, one for each direction. Nothing ever moves from one to the other.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 4, mass2: 2, bounciness: 0, velocity1: 3, velocity2: -3 }, sliders: ["bounciness", "velocity1", "velocity2"] },
      guess: "With bounciness 0 the carts stick. How fast will the lump go, and which way? Then set the bounciness to 1. Will the total momentum come out larger, smaller or the same?",
      saw: "When they stick, they go on at 1 m/s to the right. With a perfect bounce, orange goes back at 1 m/s and green leaves at 5 m/s. It's a completely different crash, but 4 × (−1) + 2 × 5 is 6 again.",
    },
    plan: [
      "Choose which way is plus, and give every velocity its sign.",
      "Add up m v for everything before the crash.",
      "Write down what there is afterward. Things that stick count as one mass.",
      "Set the two totals equal and solve for what you need.",
      "Check the sign. If they stick, the speed should also be between the ones they had before.",
    ],
    say: {
      ask: "How can you know the speed after a crash if you have no idea how hard the two hit each other?",
      points: ["The pushes in a crash come in equal and opposite pairs", "Whatever momentum one gains, the other loses", "So the total of m v is the same before and after", "If they stick, the total mass shares that momentum"],
      model: "I don't need to know. However hard they push, each push has a partner on the other thing that's just as strong and lasts just as long. So whatever one gains in mass times velocity, the other loses. I add it up before the crash, with signs, and the total is the same afterward. If they stick, I divide it by the two masses together.",
    },
    step: "Work one through: two carts meet",
    before: { lesson: "newtons-laws", what: "momentum as mass times velocity, and force as how much the momentum changes each second" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const [thing, masses, speeds] = r.pick([["cart", [1, 2, 3, 4, 5, 6], [1, 2, 3, 4]], ["skater", [40, 50, 60, 70, 80], [2, 3, 4, 5, 6]], ["bumper car", [200, 250, 300], [1, 2, 3]], ["bowling ball", [4, 5, 6, 7], [3, 4, 5, 6]]] as const);
          const [m1, m2] = [r.pick(masses), r.pick(masses)], [v1, v2] = [r.pick(speeds), r.pick(speeds)], one = m1 * v1, two = m2 * v2, total = one - two, unit = "kg·m/s";
          if (total === 0) return null;
          return {
            question: `${A(m1)} ${thing} moves to the right at ${v1} m/s, and ${a(m2)} ${thing} moves to the left at ${v2} m/s. Right counts as plus. What is their total momentum?`,
            right: { text: `${num(total)} ${unit}`, value: total, why: `Right is plus and left is minus, so ${num(one)} − ${num(two)} = ${num(total)}.` },
            wrong: [
              opt("lost-direction", `${num(one + two)} ${unit}`, one + two, "You counted both as plus. The one moving to the left has a negative momentum.", `${m1} × ${v1} + ${m2} × ${v2} = ${num(one + two)}`),
              opt("lost-direction", `${num(-total)} ${unit}`, -total, "The size is right. But right counts as plus here, so the sign should be the other way around.", `−${num(one)} + ${num(two)} = ${num(-total)}`),
              opt("masses-left-out", `${num((m1 + m2) * (v1 - v2))} ${unit}`, (m1 + m2) * (v1 - v2), "You multiplied both masses by the difference of the speeds. Each mass goes only with its own velocity.", `${v1} − ${v2} = ${num(v1 - v2)}`, `${num(m1 + m2)} × ${br(v1 - v2)} = ${num((m1 + m2) * (v1 - v2))}`),
              opt("only-one-counted", `${num(one)} ${unit}`, one, `That's only the first ${thing}. The other one brings momentum too.`, `${m1} × ${v1} = ${num(one)}`),
            ],
            solution: [`The first one moves to the right, so its momentum is ${m1} × ${v1} = ${num(one)}.`, `The second one moves to the left, so its velocity is −${v2} m/s and its momentum is ${m2} × (−${v2}) = −${num(two)}.`, `Together: ${num(one)} − ${num(two)} = ${num(total)} ${unit}.`],
            sense: `If they stuck together, they'd go on to the ${total > 0 ? "right" : "left"}.`,
            proof: () => (m1 + m2) * stick(m1, v1, m2, -v2).v,
          };
        }
        const [m1, v, m2, story] = r.pick([
          () => { const m = 1000 * r.pick([20, 30, 40, 60, 80]), k = 1000 * r.pick([20, 30, 40, 60, 80]), s = r.pick([1, 1.2, 1.5, 2, 2.4, 3]); return [m, s, k, `${A(m)} railroad car rolls at ${s} m/s into ${a(k)} one at rest. They couple and roll on together.`] as const; },
          () => { const m = r.pick([45, 50, 60, 70, 80, 90]), k = r.pick([30, 40, 50, 60, 70]), s = r.pick([3, 4, 5, 6, 7]); return [m, s, k, `${A(m)} skater glides at ${s} m/s up to ${a(k)} skater at rest and holds on. They glide on together.`] as const; },
          () => { const m = r.pick([24, 27, 30, 32, 36, 40]), k = r.pick([6, 8, 9, 10, 12]), s = r.pick([2, 2.5, 3, 4]); return [m, s, k, `${A(m)} child runs at ${s} m/s and jumps onto ${a(k)} sled at rest on smooth ice. The child and the sled glide on together.`] as const; },
          () => { const m = r.pick([0.2, 0.3, 0.4, 0.6]), k = r.pick([0.2, 0.3, 0.4, 0.6, 0.8, 1.2]), s = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]); return [m, s, k, `On an air track, ${a(m)} glider moves at ${s} m/s into ${a(k)} glider at rest. A bit of clay makes them stick, and they glide on together.`] as const; },
          () => { const m = r.pick([180, 200, 240, 250, 300]), k = r.pick([180, 200, 240, 250, 300]), s = r.pick([1, 1.5, 2, 2.5, 3]); return [m, s, k, `${A(m)} bumper car with its driver rolls at ${s} m/s into ${a(k)} one at rest. The two hook together and roll on.`] as const; },
        ])();
        const p = m1 * v, all = m1 + m2, after = p / all;
        if (!neat(after)) return null;
        return {
          question: `${story} How fast?`,
          right: { value: after, why: `The total is ${num(m1)} × ${v} = ${num(p)}, and now ${num(all)} kg share it, so ${num(p)} / ${num(all)} = ${num(after)} m/s.` },
          wrong: [
            no("masses-left-out", v / 2, "You cut the speed in half. That works only when both have the same mass.", `${v} / 2 = ${num(v / 2)} m/s`),
            no("only-one-counted", p / m2, `You divided by the second mass alone. But the first one is still there, moving along with it.`, `${num(p)} / ${num(m2)} = ${num(p / m2)} m/s`),
            no("energy-always-kept", v * Math.sqrt(m1 / all), "You kept the kinetic energy the same. When things stick, part of it turns into heat, but the momentum stays.", "½ m v² before = ½ m v² after", `v = ${v} × √(${num(m1)} / ${num(all)}) = ${num(v * Math.sqrt(m1 / all))} m/s`),
            no("stopped-early", p, `${num(p)} is the total momentum. Now divide it by the two masses together.`, `${num(m1)} × ${v} = ${num(p)}`),
          ],
          typed: { unit: "m/s", hint: "Find the total momentum first. How many kilograms have to share it afterward?" },
          solution: [`At first, only the first one moves. The total momentum is ${num(m1)} × ${v} = ${num(p)} kg·m/s.`, `Afterward ${num(m1)} + ${num(m2)} = ${num(all)} kg move together, and the total is still ${num(p)}.`, `So the speed is ${num(p)} / ${num(all)} = ${num(after)} m/s.`],
          sense: `It has to be less than ${v} m/s, because more mass is sharing the same momentum.`,
          proof: () => stick(m1, v, m2, 0).v,
        };
      }
      if (level === 2) {
        const [masses, speeds, tell] = r.pick([
          [[70, 80, 85, 90, 95, 100, 110], [3, 4, 5, 6, 7, 8], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} football player jumps for a pass and flies to the right at ${v} m/s. ${meet ? `${n} opponent flies toward the first at ${w} m/s` : `${n} opponent is ahead, flying the same way at ${w} m/s`}, and they grab each other in midair.`],
          [[20000, 30000, 40000, 50000, 60000, 80000], [0.5, 1, 1.5, 2, 2.5, 3], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} railroad car rolls to the right at ${v} m/s. ${meet ? `${n} car comes toward it at ${w} m/s` : `Ahead of it, ${n.toLowerCase()} car rolls the same way at ${w} m/s`}, and they couple.`],
          [[1, 1.5, 2, 2.5, 3, 4, 5], [1, 1.5, 2, 3, 4, 5], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} lump of clay slides to the right over smooth ice at ${v} m/s. ${meet ? `${n} lump comes toward it at ${w} m/s` : `Ahead of it, ${n.toLowerCase()} lump slides the same way at ${w} m/s`}, and they stick.`],
          [[45, 50, 60, 70, 75, 80, 90], [2, 3, 4, 5, 6], (m: string, v: number, n: string, w: number, meet: boolean) => `${m} skater glides to the right at ${v} m/s. ${meet ? `${n} skater comes toward the first at ${w} m/s` : `Ahead, ${n.toLowerCase()} skater glides the same way at ${w} m/s`}, and they hold on to each other.`],
        ] as const);
        const m1 = r.pick(masses), m2 = r.pick(masses), all = m1 + m2, w1 = r.pick(speeds);
        const meet = r.chance(0.7), w2 = r.pick(speeds), v2 = meet ? -w2 : w2, p1 = m1 * w1, p2 = m2 * v2, total = p1 + p2, after = total / all;
        if ((!meet && w2 >= w1) || Math.abs(after) < 0.08 * w1) return null;
        return {
          question: `${tell(A(m1), w1, A(m2), w2, meet)} Right counts as plus. What is their velocity right afterward, including the sign?`,
          right: { value: after, why: `The total is ${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}, and ${num(total)} / ${num(all)} = ${num(after)} m/s.` },
          wrong: [
            no("lost-direction", (p1 - p2) / all, meet ? "You added the two as if they were moving the same way. The second one is moving to the left, so its velocity is negative." : "You subtracted the second one. But it's moving the same way as the first, so both count as plus.", `${num(p1)} ${p2 < 0 ? "+" : "−"} ${num(Math.abs(p2))} = ${num(p1 - p2)}`, `${num(p1 - p2)} / ${num(all)} = ${num((p1 - p2) / all)} m/s`),
            no("masses-left-out", (w1 + v2) / 2, "That's halfway between the two velocities, which works only for equal masses. Here the heavier one counts for more.", `(${w1} ${v2 < 0 ? "−" : "+"} ${w2}) / 2 = ${num((w1 + v2) / 2)} m/s`),
            no("stopped-early", total, `${num(total)} is the total momentum. Now divide it by the two masses together.`, `${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}`),
            no("only-one-counted", total / m1, "You divided by the first mass alone. But both of them are moving afterward.", `${num(total)} / ${num(m1)} = ${num(total / m1)} m/s`),
            no("lost-direction", -after, "The size is right, but check the sign. Right counts as plus.", `${num(-total)} / ${num(all)} = ${num(-after)} m/s`),
          ],
          typed: { unit: "m/s", hint: "Give each velocity its sign first. Then add up m v and divide by the two masses together." },
          solution: [`Right is plus. The first one brings ${num(m1)} × ${w1} = ${num(p1)} kg·m/s.`, `The second one is moving to the ${meet ? "left" : "right"}, so it brings ${num(m2)} × ${br(v2)} = ${num(p2)} kg·m/s.`, `The total is ${num(p1)} ${p2 < 0 ? "−" : "+"} ${num(Math.abs(p2))} = ${num(total)}, and it stays the same.`, `Afterward ${num(all)} kg move together at ${num(total)} / ${num(all)} = ${num(after)} m/s, so they go to the ${after > 0 ? "right" : "left"}.`],
          sense: `It's between the two velocities from before, ${num(v2)} and ${w1} m/s, as it has to be when things stick.`,
          proof: () => stick(m1, w1, m2, v2).v,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, masses, speeds, where, stay] = r.pick([["car", [900, 1000, 1200, 1500, 1800, 2000], [8, 10, 12, 14, 15, 16, 18, 20], "at an icy intersection", "They lock together and slide on as one wreck"], ["skater", [40, 50, 60, 70, 80, 90], [2, 3, 4, 5, 6, 7], "on smooth ice", "They grab each other and glide on together"], ["lump of clay", [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], "on smooth ice", "They stick and slide on together"]] as const);
        const m1 = r.pick(masses), m2 = r.pick(masses), v1 = r.pick(speeds), v2 = r.pick(speeds), all = m1 + m2, e = m1 * v1, n = m2 * v2, total = Math.hypot(e, n), after = total / all, [T] = fit([total], [(t) => t / all, after]);
        return {
          question: `${A(m1)} ${thing} moves east at ${v1} m/s. ${A(m2)} ${thing} moves north at ${v2} m/s. They meet ${where}. ${stay}. How fast?`,
          right: { value: after, why: `East ${num(e)} and north ${num(n)} are at a right angle, so the total is √(${num(e)}² + ${num(n)}²) = ${T}. Divide by ${num(all)} kg to get ${num(after)} m/s.` },
          wrong: [
            no("arrows-as-numbers", (e + n) / all, "You added the two momenta like plain numbers. One points east and the other north, so you need Pythagoras.", `${num(e)} + ${num(n)} = ${num(e + n)}`, `${num(e + n)} / ${num(all)} = ${num((e + n) / all)} m/s`),
            no("masses-left-out", Math.hypot(v1, v2), "You combined the two speeds and left the masses out. Do it with m v, then divide by the total mass at the end.", `√(${v1}² + ${v2}²) = ${num(Math.hypot(v1, v2))} m/s`),
            no("stopped-early", total, `That's the size of the total momentum. Now divide by the ${num(all)} kg that carry it.`, `√(${num(e)}² + ${num(n)}²) = ${T}`),
            no("arrows-as-numbers", Math.abs(e - n) / all, "You subtracted one from the other. That works only when they come from opposite directions.", `(${num(Math.max(e, n))} − ${num(Math.min(e, n))}) / ${num(all)} = ${num(Math.abs(e - n) / all)} m/s`),
          ],
          typed: { unit: "m/s", hint: "Work out the momentum to the east and to the north separately. Put them together only at the end." },
          solution: [`East: only the first one brings momentum, ${num(m1)} × ${v1} = ${num(e)} kg·m/s.`, `North: only the second one does, ${num(m2)} × ${v2} = ${num(n)} kg·m/s.`, `Each of these stays the same in the crash. They're at a right angle, so together they make √(${num(e)}² + ${num(n)}²) = ${T} kg·m/s.`, `Afterward ${num(all)} kg carry that momentum, so the speed is ${T} / ${num(all)} = ${num(after)} m/s.`],
          sense: thing === "car" ? "Police work this out backward. From the direction and length of the skid marks, they can find how fast each car was going." : "It has to be slower than the faster of the two was, because now all the mass shares the momentum they brought.",
          proof: () => Math.hypot(stick(m1, v1, m2, 0).v, stick(m2, v2, m1, 0).v),
        };
      }
      if (kind === 1) {
        const [m1, v1, m2, after1, story, first, second] = r.pick([
          () => { const v = r.pick([38, 40, 42, 45, 48]), w = Math.round(v * r.pick([0.66, 0.68, 0.7, 0.72])); return [0.2, v, 0.046, w, `A 0.2 kg golf club head swings at ${v} m/s and hits a 0.046 kg ball at rest. Right afterward, the club head is still moving forward at ${w} m/s.`, "club head", "ball"] as const; },
          () => { const v = r.pick([350, 400, 500, 600, 800]), w = v - 50 * r.int(2, 4), m = r.pick([0.008, 0.01, 0.012]), M = r.pick([0.5, 1, 1.5, 2]); return [m, v, M, w, `${A(m)} bullet hits a ${M} kg block of wood at ${v} m/s. The block is at rest on smooth ice. The bullet goes right through and comes out at ${w} m/s.`, "bullet", "block"] as const; },
          () => { const m = r.pick([5, 6, 7]), v = r.pick([6, 7, 8]), w = round(v * r.pick([0.6, 0.65, 0.7])); return [m, v, 1.5, w, `${A(m)} bowling ball hits a 1.5 kg pin straight on at ${v} m/s and keeps rolling at ${num(w)} m/s right after the hit.`, "ball", "pin"] as const; },
          () => { const m = r.pick([0.2, 0.3, 0.4, 0.5]), M = m * r.pick([2, 3, 4]), v = r.pick([1, 1.5, 2, 2.5, 3]), w = -round(v * r.pick([0.1, 0.2, 0.25])); return [m, v, round(M), w, `On an air track, ${a(m)} glider moving at ${v} m/s hits ${a(round(M))} glider at rest and bounces straight back at ${num(-w)} m/s.`, "first glider", "second one"] as const; },
          () => { const v = r.pick([25, 30, 35, 40]), M = r.pick([2, 3, 4, 5]), w = -round(v * r.pick([0.3, 0.4, 0.5])); return [0.17, v, M, w, `A 0.17 kg hockey puck moving at ${v} m/s hits a ${M} kg box at rest on the ice and bounces straight back at ${num(-w)} m/s.`, "puck", "box"] as const; },
        ])();
        const p = m1 * v1, left = m1 * after1, got = p - left, v2 = got / m2;
        const apart = (v2 - after1) / v1;
        if (first !== "bullet" && (apart < 0.1 || apart > 0.95)) return null;
        return {
          question: `${story} How fast does the ${second} move off?`,
          right: { value: v2, why: `The ${first} had ${num(p)} and now has ${num(left)}, so the ${second} got ${num(got)}. ${num(got)} / ${num(m2)} = ${num(v2)} m/s.` },
          wrong: [
            ...(after1 < 0 ? [no("lost-direction", (p + left) / m2, `The ${first} bounces back, so its momentum afterward is negative. The ${second} must end up with more than the ${first} brought, not less.`, `${num(p)} − ${num(-left)} = ${num(p + left)}`, `${num(p + left)} / ${num(m2)} = ${num((p + left) / m2)} m/s`)] : []),
            no("only-one-counted", p / m2, `You gave the ${second} all of the momentum. But the ${first} still has some of its own afterward.`, `${num(p)} / ${num(m2)} = ${num(p / m2)} m/s`),
            no("masses-left-out", v1 - after1, `You passed on the change in speed. What gets passed on is momentum, and the ${second} has a different mass.`, `${v1} − ${br(after1)} = ${num(v1 - after1)} m/s`),
            no("stopped-early", got, `That's the momentum of the ${second}. Divide it by its mass.`, `${num(p)} − ${br(left)} = ${num(got)}`),
          ],
          typed: { unit: "m/s", hint: `How much momentum does the ${first} have before the hit, and how much after? The difference went to the ${second}.` },
          solution: [`Forward is plus. Before the hit, the ${first} has ${num(m1)} × ${v1} = ${num(p)} kg·m/s and the ${second} has none.`, `Afterward the ${first} has ${num(m1)} × ${br(after1)} = ${num(left)} kg·m/s.`, `The total is still ${num(p)}, so the ${second} must have ${num(p)} − ${br(left)} = ${num(got)} kg·m/s.`, `Its speed is ${num(got)} / ${num(m2)} = ${num(v2)} m/s.`],
          sense: after1 < 0 ? `The ${second} gets even more than the ${first} brought, because the ${first} wasn't just stopped but sent back.` : first !== "bullet" ? `The ${first} hits something much lighter, so it keeps going, only slower, and the ${second} shoots off ahead of it.` : `The bullet was very fast, but it has little mass, and it kept part of its momentum.`,
          proof: () => { let q = v1, w = 0; const portion = p / 20000; while (q > after1) { q -= portion / m1; w += portion / m2; } return w; },
        };
      }
      const n = r.int(2, 5), k = r.int(1, 2), m = 1000 * r.pick([15, 20, 25, 30, 40]), v = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2, 2.4]), after = (k * v) / (k + n);
      return {
        question: `${k === 1 ? `A railroad car of ${num(m)} kg rolls` : `Two coupled railroad cars of ${num(m)} kg each roll`} at ${v} m/s toward ${n} identical cars at rest on the track, one behind the other with gaps between them. The cars couple at every hit. How fast is the whole row rolling in the end?`,
        right: { value: after, why: `In the end, ${k + n} cars share the momentum of ${k === 1 ? "one car" : "two cars"}: ${v} × ${k} / ${k + n} = ${num(after)} m/s.` },
        wrong: [
          no("masses-left-out", v / 2 ** n, k === 1 ? "You cut the speed in half at every hit. Only the first hit does that. After that the row is heavier, so a new car slows it down less." : "You cut the speed in half at every hit. But two cars roll into one, so even the first hit takes away less than half, and later ones take even less.", `${v} / 2, and again for each of the ${n} hits`, `${v} / ${2 ** n} = ${num(v / 2 ** n)} m/s`),
          no("only-one-counted", (k * v) / n, `You shared the momentum among the ${n} cars that were hit. But the ${k === 1 ? "first car keeps" : "first two keep"} rolling along with them.`, `${k === 1 ? v : `2 × ${v}`} / ${n} = ${num((k * v) / n)} m/s`),
          no("energy-always-kept", v * Math.sqrt(k / (k + n)), "You kept the kinetic energy the same. But each time cars couple, part of it turns into noise and heat.", `${v} × √(${k} / ${k + n}) = ${num(v * Math.sqrt(k / (k + n)))} m/s`),
          no("only-one-counted", v / n, "You left out the cars that rolled in. There are two of them, and they count both at the start and at the end.", `${v} / ${n} = ${num(v / n)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Don't go through the hits one by one. Compare the very beginning with the very end." },
        solution: [`The pushes in every hit come in pairs, so the total momentum is the same at the very end as at the very beginning.`, `At first ${k === 1 ? "one car carries" : "two cars carry"} all of it: ${k * m === m ? num(m) : `${num(2 * m)}`} × ${v} = ${num(k * m * v)} kg·m/s.`, `In the end ${k + n} cars carry it, and that's ${num((k + n) * m)} kg.`, `${num(k * m * v)} / ${num((k + n) * m)} = ${num(after)} m/s. The mass of a single car cancels, so we didn't even need it.`],
        sense: "The gaps between the cars don't matter either. They only decide how long it all takes.",
        proof: () => { let speed = v; for (let i = 0; i < n; i++) speed = stick(k + i, speed, 1, 0).v; return speed; },
      };
    },
  },
  {
    id: "outside-push", name: "Only a push from outside counts", concept: true,
    spot: "Something falls in, drops out, bursts or moves around inside a group of things, and you're asked what happens to the motion of the whole group.",
    teach: [
      "Sit in a car on a level road with its brakes off, and push on the dashboard as hard as you can. The car doesn't roll. Get out and push from behind, and it does. The difference is that when you're inside, your back presses on the seat just as hard the other way, so both ends of the push are in the car.",
      "So draw a line around everything you're looking at. A push with both ends inside the line can pass momentum around, but it never changes the total. Only a push that crosses the line can do that.",
      "Then take one direction at a time. When rain falls straight down into a rolling wagon, there are pushes up and down, but nothing from outside pushes along the rails. So along the rails the total momentum stays the same, and more mass has to share it.",
      "When something leaves, ask what it takes with it. Sand that drops out of a rolling wagon leaves at the wagon's speed. It takes its own share of the momentum, and the rest keeps its speed.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 3, mass2: 1, bounciness: 0, velocity1: 2, velocity2: 0 }, sliders: ["mass2", "velocity1"] },
      guess: "Think of the green cart as a load of sand. It isn't moving along the track, and the orange cart picks it up. How fast do the two go on with 1 kg of sand, with 3 kg and with 9 kg? Could enough sand stop them completely?",
      saw: "They go on at 1.5 m/s, at 1 m/s and at 0.5 m/s. The total momentum is 6 before and after, every time, but more and more mass shares it. So more sand makes it slower and slower, but it never brings it to a stop.",
    },
    plan: [
      "Draw a line around everything that takes part.",
      "Look for pushes that cross the line, and see which direction they point in.",
      "In every direction without a push like that, the total momentum stays the same.",
      "If something joins or leaves, how much mass does it have, and how much momentum in that direction?",
      "Speed is momentum divided by mass, so now you can say what happens to it.",
    ],
    say: {
      ask: "Sand falls into a rolling wagon and slows it down. So why doesn't the wagon speed up again when the sand runs out through a hole?",
      points: ["When it falls in, the sand brings mass but no forward motion", "The wagon has to share its momentum with it", "When it runs out, the sand is moving forward as fast as the wagon", "It takes its own share of the momentum with it, so the rest keeps its speed"],
      model: "When the sand falls in, it has no forward motion, so the wagon has to give it some, and that slows the wagon down. When it runs out, it's already moving as fast as the wagon. It keeps that speed as it falls and takes its share of the momentum with it. Nothing gives any momentum back to the wagon, so its speed stays the same.",
    },
    step: "A whole crowd of things",
    make: fromCases(outsideCases),
  },
  {
    id: "pushed-apart", name: "Pushed apart from rest",
    spot: "Things are at rest or gliding along together, and then one throws, shoots or pushes the other away. Or two carts race to the two ends of a track.",
    teach: [
      "Tie two carts together with a squeezed spring between them. Nothing is moving, so the total momentum is zero. Now cut the thread. Whatever the spring does, the total has to stay zero, so if one cart gets +6, the other has to get −6.",
      "The same amount of momentum can mean very different speeds. For a 1 kg cart, 6 kg·m/s means a brisk 6 m/s, but for a 3 kg cart it's a calm 2 m/s. With three times the mass, you get a third of the speed.",
      "Both carts run for the same time, so their distances compare the same way as their speeds. Every time the 3 kg cart covers one step, the 1 kg cart covers three, and that's four steps in all. So divide the whole track into four equal parts and give the light cart three of them.",
      "If everything was already moving before the push, the total isn't zero. Work it out first, then see how the two share it afterward.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 3, bounciness: 1, velocity1: 3, velocity2: -1 }, sliders: ["mass1", "mass2", "velocity1", "velocity2"] },
      guess: "Here a 1 kg cart comes in at 3 m/s and a 3 kg cart at 1 m/s from the other side, so the total is zero. In the middle of a perfect bounce, they're like two carts with a squeezed spring between them that's about to let go. How fast will each one leave?",
      saw: "They separate at 3 and 1 m/s. The light one goes three times as fast, and the total is still 0. Try 2 kg against 4 kg, at 2 m/s and 1 m/s. Again, the one with half the mass gets twice the speed.",
    },
    plan: [
      "What's the total before the push? If everything is at rest, it's zero.",
      "Write m v for each part afterward, with a sign for its direction.",
      "If they started from rest, mass times speed is the same on both sides.",
      "In the same time, the distances compare the way the speeds do, so the light one goes farther.",
      "Check that the heavier one comes out slower.",
    ],
    say: {
      ask: "Why does a cannon roll back so slowly when the ball flies off so fast? Aren't they both pushed equally hard?",
      points: ["Both are pushed equally hard for the same time", "So both get the same amount of momentum, in opposite directions", "Momentum is mass times velocity", "The cannon has far more mass, so the same momentum means a small speed"],
      model: "Yes, they're both pushed equally hard and for the same time, so they get the same amount of momentum in opposite directions. But momentum is mass times velocity. The ball has little mass, so it needs a high speed to have that much. The cannon might have two hundred times the mass, so it needs only a two-hundredth of the speed.",
    },
    step: "Put it to the test",
    make: (r, level): Made | null => {
      if (level === 1) {
        const back = r.chance(0.3);
        const [m, v0, M, story, small, big, unit = "m/s", mass = "kg"] = r.pick<() => readonly [number, number, number, (at: string) => string, string, string, string?, string?]>([
          () => { const m = r.pick([2, 3, 4, 5, 6]), v = r.pick([3, 4, 5, 6, 8]), M = r.pick([40, 50, 60, 75, 80]); return [m, v, M, (at) => `${A(M)} skater is at rest on smooth ice and throws ${a(m)} stone forward${at}.`, "stone", "skater"]; },
          () => { const m = r.pick([0.004, 0.008, 0.01, 0.012]), v = r.pick([700, 750, 800, 900]), M = r.pick([3, 4, 5]); return [m, v, M, (at) => `${A(M)} rifle hangs from two threads and fires ${a(m)} bullet${at}.`, "bullet", "rifle"]; },
          () => { const m = r.pick([5, 6, 8, 10, 12]), v = r.pick([150, 200, 250, 300, 400]), M = r.pick([800, 1000, 1200, 1500, 2000]); return [m, v, M, (at) => `${A(M)} cannon on wheels fires ${a(m)} ball${at}.`, "ball", "cannon"]; },
          () => { const m = r.pick([1, 1.5, 2, 2.5, 3]), v = r.pick([4, 5, 6, 8, 10]), M = r.pick([100, 120, 125, 150]); return [m, v, M, (at) => `An astronaut, ${M} kg including the suit, floats at rest and throws away ${a(m)} tool${at}.`, "tool", "astronaut"]; },
          () => { const m = r.pick([25, 30, 35, 40, 50, 60]), v = r.pick([1, 1.5, 2, 2.5, 3]), M = r.pick([80, 100, 120, 150, 200]), who = m > 45 ? "swimmer" : "child"; return [m, v, M, (at) => `${A(M)} boat floats at rest. ${A(m)} ${who} jumps off the front${at}.`, who, "boat"]; },
          () => { const [M, v, name] = r.pick([[234, 14000, "uranium"], [222, 15000, "radium"], [206, 16000, "polonium"], [228, 14000, "thorium"]] as const); return [4, v, M, (at) => `A ${name} nucleus at rest breaks in two. A small piece of 4 mass units flies out${at}, and ${M} mass units are left.`, "small piece", "rest of the nucleus", "km/s", "mass units"]; },
        ])();
        if (back) {
          const V = round((m * v0) / M), p = M * V, v = p / m;
          return {
            question: `${story("")} The ${big} moves back at ${num(V)} ${unit}. How fast is the ${small}?`,
            right: { value: v, why: `The two momenta are equal in size. That's ${num(M)} × ${num(V)} = ${num(p)}, and ${num(p)} / ${num(m)} = ${num(v)} ${unit}.` },
            wrong: [
              no("masses-left-out", V, "You gave both the same speed. But they get the same momentum, and the light one needs more speed for that.", `Both ${num(V)} ${unit}`),
              no("upside-down", (V * m) / M, "The fraction is upside down. The light one has to come out faster, not slower.", `${num(V)} × ${num(m)} / ${num(M)} = ${num((V * m) / M)} ${unit}`),
              no("stopped-early", p, `That's the momentum each of them gets. Divide it by the mass of the ${small}.`, `${num(M)} × ${num(V)} = ${num(p)}`),
            ],
            typed: { unit, hint: `The total was zero, so the ${small} has as much momentum one way as the ${big} has the other way.` },
            solution: ["Nothing moved at first, so the total momentum is zero and stays zero.", `The ${big} has ${num(M)} × ${num(V)} = ${num(p)} one way, so the ${small} has ${num(p)} the other way.`, `So the speed is ${num(p)} / ${num(m)} = ${num(v)} ${unit}.`],
            sense: `The ${big} has ${times(M / m)} the mass of the ${small}, so the ${small} has ${times(M / m)} the speed.`,
            proof: () => Math.abs(pushApart(M, V, m)),
          };
        }
        const v = v0, p = m * v, V = p / M;
        return {
          question: `${story(` at ${num(v)} ${unit}`)} How fast does the ${big} move back?`,
          right: { value: V, why: `Both get ${num(m)} × ${num(v)} = ${num(p)} of momentum, in opposite directions. ${num(p)} / ${num(M)} = ${num(V)} ${unit}.` },
          wrong: [
            no("masses-left-out", v, "You gave both the same speed. But they get the same momentum, and the heavy one needs far less speed for that.", `Both ${num(v)} ${unit}`),
            no("upside-down", (v * M) / m, `The fraction is upside down. The heavy one has to come out slower, not faster.`, `${num(v)} × ${num(M)} / ${num(m)} = ${num((v * M) / m)} ${unit}`),
            no("stopped-early", p, `That's the momentum each of them gets. Divide it by the ${num(M)} ${mass} of the ${big}.`, `${num(m)} × ${num(v)} = ${num(p)}`),
          ],
          typed: { unit, hint: `The total was zero, so the ${big} gets as much momentum backward as the ${small} gets forward.` },
          solution: ["Nothing moved at first, so the total momentum is zero and stays zero.", `The ${small} gets ${num(m)} × ${num(v)} = ${num(p)} forward, so the ${big} gets ${num(p)} backward.`, `So the speed is ${num(p)} / ${num(M)} = ${num(V)} ${unit}.`],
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
            question: `Two carts of ${m1} kg and ${m2} kg are at rest side by side on an air track ${L} m long, with a squeezed spring between them. You let go, and you want them to hit the two ends of the track at the same moment. How far should they start from the end that the ${light ? "lighter" : "heavier"} one runs to?`,
            right: { value: part, why: `The light cart goes ${times(k)} as far as the heavy one. Out of ${num(all)} equal parts, the ${light ? "lighter" : "heavier"} one covers ${light ? k : 1}, and that's ${num(part)} m.` },
            wrong: [
              no("masses-left-out", L / 2, "The middle works only for equal masses. The lighter cart is faster, so it gets farther in the same time.", `${L} / 2 = ${num(L / 2)} m`),
              no("upside-down", L - part, `That's the distance for the ${light ? "heavier" : "lighter"} cart. The ${light ? "lighter one goes farther" : "heavier one doesn't go as far"}.`, `${L} × ${light ? 1 : k} / ${num(all)} = ${num(L - part)} m`),
              no("only-one-counted", light ? L - L / k : L / k, `You divided the track into ${k} parts. But the light cart alone covers ${k}, and the heavy one needs one more.`, `${L} / ${k} = ${light ? third : num(L / k)} m${light ? " for the heavy one" : ""}`, ...(light ? [`${L} − ${third} = ${num(L - L / k)} m`] : [])),
            ],
            typed: { unit: "m", hint: "How many times as fast is the light one? In the same time, it goes that many times as far." },
            solution: [`They start from rest, so both get the same amount of momentum. The heavy cart has ${times(k)} the mass, so the light one is ${times(k)} as fast.`, `In the same time, the light one goes ${times(k)} as far. For every part the heavy one covers, it covers ${k}.`, `That makes ${num(all)} equal parts in ${L} m, each ${one} m long.`, light ? `The light one covers ${k} of them, so ${k} × ${one} = ${num(part)} m.` : `The heavy one covers one of them, so ${num(part)} m.`],
            sense: "You don't need a clock for this test. If you hear one click instead of two, they arrived together.",
            proof: () => { const v2 = Math.abs(pushApart(m1, 1, m2)); const start = solve((x) => x / 1 - (L - x) / v2, 0.001, L - 0.001); return light ? start : L - start; },
          };
        }
        const known = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1, 2]), v1 = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3]), v2 = round(v1 * r.pick([0.25, 0.4, 0.5, 0.75, 1.25, 1.5, 2]), 3), unknown = (known * v1) / v2, thing = r.pick(["block of copper", "piece of rock", "wooden block", "lump of lead"]);
        if (unknown > 3) return null;
        return {
          question: `Two carts at rest on an air track are pushed apart by a squeezed spring. One has a mass of ${known} kg and leaves at ${v1} m/s. The other one carries a ${thing} and leaves at ${num(v2)} m/s. What is the mass of this other cart, including its load?`,
          right: { value: unknown, why: `Both have a momentum of ${known} × ${v1} = ${num(known * v1)}, so the unknown mass is ${num(known * v1)} / ${num(v2)} = ${num(unknown)} kg.` },
          wrong: [
            no("upside-down", (known * v2) / v1, `The fraction is upside down. The ${v2 < v1 ? "slower" : "faster"} one has to be the ${v2 < v1 ? "heavier" : "lighter"} one.`, `${known} × ${num(v2)} / ${v1} = ${num((known * v2) / v1)} kg`),
            no("stopped-early", known * v1, "That's the momentum each of them gets. Divide it by the speed of the unknown one.", `${known} × ${v1} = ${num(known * v1)}`),
            no("masses-left-out", known, "The two would have equal mass only if they left equally fast.", `The same push, so the same mass: ${known} kg`),
            no("energy-always-kept", known * (v1 / v2) ** 2, "You set the two kinetic energies equal, but it's the momenta that are equal. The spring gives the lighter one more energy.", `½ × ${known} × ${v1}² = ½ m × ${num(v2)}²`, `m = ${num(known * (v1 / v2) ** 2)} kg`),
          ],
          typed: { unit: "kg", hint: "They started from rest, so mass times speed is the same on both sides." },
          solution: ["Everything starts at rest, so the total momentum is zero and stays zero.", `So both get the same amount, in opposite directions. The known cart has ${known} × ${v1} = ${num(known * v1)} kg·m/s.`, `For the other one, mass × ${num(v2)} has to be the same ${num(known * v1)}, so its mass is ${num(known * v1)} / ${num(v2)} = ${num(unknown)} kg.`],
          sense: "We didn't need a scale or even gravity, so this is a good way to find a mass on a space station.",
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
          question: `${/^a/.test(thing) ? "An" : "A"} ${thing}, ${M} kg, ${verb} at ${v0} m/s while holding a ${m} kg bag. The bag is thrown ${back ? "backward" : "straight ahead"}, so that it moves ${back ? "backward" : "forward"} at ${v1} m/s as seen from ${verb.includes("ice") ? "the ice" : "a space station at rest"}. How fast is the ${thing.split(" ")[0]} moving now?`,
          right: { value: V, why: `Together they had ${all} × ${v0} = ${num(p0)}. The bag now has ${num(m * w)}, so ${num(left)} is left for ${M} kg, and that gives ${num(V)} m/s.` },
          wrong: [
            no("only-one-counted", (M * v0 - m * w) / M, `You left out that the ${m} kg bag was already moving too. Before the throw ${all} kg were moving, not ${M}.`, `${M} × ${v0} = ${num(M * v0)}`, `(${num(M * v0)} ${w > 0 ? "−" : "+"} ${num(m * v1)}) / ${M} = ${num((M * v0 - m * w) / M)} m/s`),
            no("lost-direction", (p0 + m * w) / M, back ? "The bag flies backward, so its momentum is negative. That leaves more for the thrower, not less." : "You added what the bag took away. It flies forward, so there's less left for the thrower.", `${num(p0)} ${w > 0 ? "+" : "−"} ${num(m * v1)} = ${num(p0 + m * w)}`, `${num(p0 + m * w)} / ${M} = ${num((p0 + m * w) / M)} m/s`),
            no("stopped-early", (m * v1) / M, "That would be the speed after starting from rest. But here everything was already moving.", `${m} × ${v1} / ${M} = ${num((m * v1) / M)} m/s`),
            no("one-does-the-pushing", v0, "The throw changes the thrower's speed too. The bag's extra momentum had to come from somewhere.", `Only the bag changes its speed, so it's still ${v0} m/s`),
          ],
          typed: { unit: "m/s", hint: "What was the total before the throw, including the bag? How much of it does the bag have now?" },
          solution: [`Forward is plus. Before the throw ${M} + ${m} = ${all} kg move at ${v0} m/s, so the total is ${num(p0)} kg·m/s.`, `Afterward the bag has ${m} × ${br(w)} = ${num(m * w)} kg·m/s.`, `The total stays the same, so ${num(p0)} − ${br(m * w)} = ${num(left)} is left for the thrower.`, `${num(left)} / ${M} = ${num(V)} m/s.`],
          sense: back ? "Throwing something backward makes the thrower faster. It's a rocket with just one puff." : `Throwing something forward costs the thrower speed, so there's less than ${v0} m/s left.`,
          proof: () => { let q = v0, b = v0; const portion = (m * Math.abs(w - v0)) / 5000, way = Math.sign(w - v0); while ((w - b) * way > portion / m / 2) { b += (way * portion) / m; q -= (way * portion) / M; } return q; },
        };
      }
      const m = r.pick([40, 50, 60, 70, 75, 80, 90]), [boat, M, L] = r.pick([["canoe", r.pick([25, 30, 35, 40]), r.pick([3, 4])], ["rowboat", r.pick([90, 100, 120, 150]), r.pick([2, 3, 4])], ["raft", r.pick([100, 150, 200, 300]), r.pick([3, 4, 5, 6])]] as const), shift = (m * L) / (m + M), ground = r.chance(0.35), who = r.pick(PEOPLE);
      return {
        question: `${who}, ${m} kg, stands in a ${M} kg ${boat} that floats at rest, then walks ${L} m from one end toward the other, measured in the ${boat}. ${ground ? `How far does ${who} get, measured from the bank?` : `How far does the ${boat} slip back?`} Ignore the drag of the water.`,
        right: { value: ground ? L - shift : shift, why: `The total stays zero, so the lighter one moves farther. If you divide the ${L} m into ${m + M} parts, the ${boat} covers ${m} and ${who} covers ${M}.` },
        wrong: [
          no("upside-down", ground ? shift : L - shift, ground ? `That's how far the ${boat} slips back. ${who} gets the rest of the ${L} m.` : `That's how far ${who} gets, as seen from the bank. The lighter of the two moves farther.`, `${L} × ${ground ? m : M} / ${m + M} = ${num(ground ? shift : L - shift)} m`),
          no("mixed-views", ground ? L : (m * L) / M, ground ? `That's the distance measured in the ${boat}. But the ${boat} slips back at the same time.` : `The ${L} m are measured in the ${boat}, which is slipping back the whole time. As seen from the bank, ${who} moves less than that.`, ...(ground ? [`${L} m in the ${boat}, so ${L} m from the bank too`] : [`${m} × ${L} / ${M} = ${num((m * L) / M)} m`])),
          no("masses-left-out", L / 2, "Half and half works only when both have the same mass.", `${L} / 2 = ${num(L / 2)} m`),
        ],
        typed: { unit: "m", hint: `At every moment ${who} and the ${boat} have equal and opposite momentum. Their two distances add up to ${L} m.` },
        solution: [`The total momentum is zero the whole time. So at every moment ${m} × speed of ${who} = ${M} × speed of the ${boat}, both seen from the bank.`, `The distances compare the same way as the speeds. For every ${M} parts ${who} moves forward, the ${boat} slips ${m} parts back.`, `That's ${m + M} parts in all, and they add up to the ${L} m measured in the ${boat}.`, ground ? `${who} gets ${L} × ${M} / ${m + M} = ${num(L - shift)} m.` : `The ${boat} slips ${L} × ${m} / ${m + M} = ${num(shift)} m.`],
        sense: `${who} never gets the full ${L} m ahead. In reality the water holds the ${boat} back a little, so it slips less.`,
        proof: () => { let man = 0, hull = 0, i = 0; const dt = 0.001; while (man + hull < L) { const push = i++ < 500 ? 100 : 0, v = (push || 100) * Math.min(i, 500) * dt; man += (v / m) * dt; hull += (v / M) * dt; } return ground ? man : hull; },
      };
    },
  },
  {
    id: "from-a-train", name: "Get on the right train",
    spot: "Someone is watching from a moving train, ship or car. Or a bounce is hard to work out from the ground.",
    teach: [
      "You're standing on a moving walkway at the airport with your suitcase next to you. To you the suitcase is at rest, but to someone standing beside the walkway it's going 1 m/s. Neither of you is wrong. A velocity always depends on who's looking.",
      "To get on the walkway, subtract its velocity from everything, even from things at rest on the ground. A bench beside the walkway then comes toward you at −1 m/s. To get off again, add the velocity back.",
      "Why bother? Because a crash that looks hard from the ground can be easy from the right train. The best one is the train where the total momentum is zero, and its velocity is the total momentum divided by the total mass. From there, things that stick end up at rest, and a perfect bounce just turns both velocities around.",
      "So get on, work out the easy crash, and get off. The laws are the same on the train, so the answer is just as good as if you'd worked it out on the ground.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 1, bounciness: 0, velocity1: 4, velocity2: 0 }, sliders: ["velocity1", "velocity2", "bounciness"] },
      guess: "Two equal carts stick, one moving at 4 m/s and one at rest. Run it and write down the speed afterward. Now get on a train at 2 m/s by setting orange to 2 and green to −2. What will come out this time?",
      saw: "As seen from the ground, the lump goes on at 2 m/s. As seen from the train it's at rest, because 2 − 2 = 0. The total momentum is 4 in the first run and 0 in the second, but in each run it's the same before and after.",
    },
    plan: [
      "Write down all the velocities as seen from the ground, with signs, and the velocity of the train.",
      "To get on, subtract the train's velocity from every one of them.",
      "Work out the crash there. On the train where the total is zero, things that stick end up at rest, and a perfect bounce turns both around.",
      "To get off, add the train's velocity back to every answer, if the question asks about the ground.",
    ],
    say: {
      ask: "If momentum has a different value for someone on a train, how can it be a law of nature that it never changes?",
      points: ["Different observers do get different totals", "Changing trains subtracts the same speed from every velocity", "The total differs by the whole mass times that speed, both before and after", "So if it stays the same for one observer, it stays the same for all"],
      model: "The law doesn't say how big the total is. It says the total doesn't change. Someone on the train gets a different total, lower by the whole mass times the speed of the train. But it's lower by the same amount before and after the crash. So if the total stays the same for me, it stays the same for them.",
    },
    step: "Watching from a train",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [watch, speeds, thing, it, others] = r.pick([
          ["You're sitting on a train that goes east at", [20, 25, 30, 35, 40, 50], "A car on the road beside it goes", "car", [10, 15, 20, 25, 30, 35]],
          ["You're standing on a ship that sails east at", [5, 6, 8, 10, 12], "A motorboat beside it goes", "motorboat", [4, 7, 9, 14, 16, 18]],
          ["You're riding a bike east at", [4, 5, 6, 7, 8], "A runner on the same road goes", "runner", [2.5, 3, 3.5, 4]],
          ["You're standing on a moving walkway that goes east at", [0.8, 1, 1.2], "Someone on the floor beside it walks", "person", [1.3, 1.4, 1.5, 1.6, 1.8]],
          ["You're driving a truck east at", [15, 18, 20, 22, 25], "A bird flies along the road", "bird", [8, 10, 12, 14, 16]],
        ] as const);
        const u = r.pick(speeds), w = r.pick(others), east = r.chance(0.5), v = east ? w : -w, seen = v - u;
        if (seen === 0) return null;
        return {
          question: `${watch} ${u} m/s. ${thing} ${east ? "east" : "west"} at ${w} m/s. Both are measured from the ground, and east counts as plus. What is the velocity of the ${it} as you see it, including the sign?`,
          right: { text: `${num(seen)} m/s`, value: seen, why: `Subtract your own velocity: ${num(v)} − ${u} = ${num(seen)} m/s. To you, the ${it} is moving ${seen < 0 ? "west" : "east"}.` },
          wrong: [
            opt("lost-direction", `${num(v + u)} m/s`, v + u, "You added your own velocity. That's how you get from your view back to the ground. To get to your view, you subtract it.", `${num(v)} + ${u} = ${num(v + u)}`),
            opt("mixed-views", `${num(-seen)} m/s`, -seen, "That's how you look from over there. The question is how it looks to you.", `${u} − ${br(v)} = ${num(-seen)}`),
            opt("mixed-views", `${num(v)} m/s`, v, "That's the velocity as seen from the ground. But you're moving too.", `${num(v)} m/s, no matter who's looking`),
          ],
          typed: { unit: "m/s", hint: `Subtract your own velocity from the velocity of the ${it}, and keep the signs.` },
          solution: [`As seen from the ground, the velocity of the ${it} is ${num(v)} m/s and yours is ${u} m/s.`, `To get your view, subtract your own velocity: ${num(v)} − ${u} = ${num(seen)} m/s.`],
          sense: east ? (w < u ? `You're both going east, but you're faster. So the ${it} falls behind, and to you that looks like moving west.` : `You're both going east, but the ${it} is faster and pulls ahead of you.`) : `You're moving in opposite directions, so to you the ${it} looks faster than to someone on the ground.`,
          proof: () => { let gap = 0; for (let i = 0; i < 100; i++) gap += v * 0.1 - u * 0.1; return gap / 10; },
        };
      }
      if (level === 2) {
        const [thing, m1, m2, v1, v2] = r.pick([
          () => ["lump of clay", r.pick([1, 2, 3, 4]), r.pick([1, 2, 3, 4]), r.pick([2, 3, 4, 5, 6]), r.pick([0, 0, -1, -2, -3, -4])] as const,
          () => ["railroad car", 1000 * r.pick([20, 30, 40, 60]), 1000 * r.pick([20, 30, 40, 60]), r.pick([2, 3, 4]), r.pick([0, 0, -1, -2])] as const,
          () => ["skater", r.pick([40, 50, 60, 80]), r.pick([40, 50, 60, 80]), r.pick([3, 4, 5, 6]), r.pick([0, 0, -2, -3, -4])] as const,
        ])();
        const all = m1 + m2, p = m1 * v1 + m2 * v2, after = p / all, scene = `${A(m1)} ${thing} moves to the right at ${v1} m/s, and ${a(m2)} ${thing} ${v2 ? `comes the other way at ${-v2} m/s` : "is at rest"}.`;
        if (r.chance(0.4)) {
          if (Math.abs(after) < 0.2) return null;
          return {
            question: `${scene} Right counts as plus. You want to watch from a train where the total momentum is zero. What velocity does the train need?`,
            right: { value: after, why: `The total on the ground is ${num(p)}, and the whole mass is ${num(all)} kg. A train at ${num(p)} / ${num(all)} = ${num(after)} m/s takes away exactly that much.` },
            wrong: [
              no("masses-left-out", (v1 + v2) / 2, "That's halfway between the two velocities. It works only when both have the same mass.", `(${v1} ${v2 < 0 ? "−" : "+"} ${-v2 || 0}) / 2 = ${num((v1 + v2) / 2)} m/s`),
              no("stopped-early", p, "That's the total momentum. The train takes its own speed off every kilogram, so divide by the whole mass.", `${num(m1 * v1)} ${v2 < 0 ? "−" : "+"} ${num(Math.abs(m2 * v2))} = ${num(p)}`),
              no("only-one-counted", v1, "On that train the first one is at rest, but the other one is still moving, so the total isn't zero.", `Keep pace with the first one: ${v1} m/s`),
              no("lost-direction", (m1 * v1 - m2 * v2) / all, "The second one is moving the other way, so its momentum counts as minus.", `${num(m1 * v1)} + ${num(-m2 * v2)} = ${num(m1 * v1 - m2 * v2)}`, `${num(m1 * v1 - m2 * v2)} / ${num(all)} = ${num((m1 * v1 - m2 * v2) / all)} m/s`),
            ],
            typed: { unit: "m/s", hint: "A train at speed u takes u off every velocity. How much does that take off the total?" },
            solution: [`On the ground the total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)} kg·m/s.`, `As seen from a train at velocity u, every velocity is lower by u, so the total is lower by ${num(all)} × u.`, `It's zero when ${num(all)} × u = ${num(p)}, so u = ${num(p)} / ${num(all)} = ${num(after)} m/s.`],
            sense: "It's also the velocity the two would have if they stuck together. From this train, that lump would be at rest.",
            proof: () => stick(m1, v1, m2, v2).v,
          };
        }
        const pace = r.int(0, 2), u = pace === 0 ? v1 : pace === 1 ? r.pick([1, 2, 3]) : -r.pick([1, 2, 3]), seen = after - u, [V] = fit([after], [(x) => x - u, seen], [(x) => x + u, after + u]);
        if (Math.abs(seen) < 0.15) return null;
        return {
          question: `${scene} They stick together. Right counts as plus. You're sitting on a train that ${pace === 0 ? "keeps pace with the first one" : `moves to the ${u > 0 ? "right" : "left"} at ${Math.abs(u)} m/s`}. What is the pair's velocity afterward as you see it, including the sign?`,
          right: { value: seen, why: `On the ground the pair moves at ${num(p)} / ${num(all)} = ${V} m/s. You're moving at ${num(u)}, so to you it's ${V} − ${br(u)} = ${num(seen)} m/s.` },
          wrong: [
            no("mixed-views", after, "That's the velocity as seen from the ground. You're moving too, so it looks different to you.", `${num(p)} / ${num(all)} = ${V} m/s`),
            no("lost-direction", after + u, "You added the velocity of the train. To get on the train, you have to subtract it.", `${V} ${u < 0 ? "−" : "+"} ${Math.abs(u)} = ${num(after + u)} m/s`),
            no("mixed-views", (m1 * (v1 - u) + m2 * v2) / all, "You changed only the first velocity to the view from the train. The second one has to change too, even if it's zero on the ground.", `${num(m1)} × ${br(v1 - u)} + ${num(m2)} × ${br(v2)} = ${num(m1 * (v1 - u) + m2 * v2)}`, `divided by ${num(all)}: ${num((m1 * (v1 - u) + m2 * v2) / all)} m/s`),
            no("lost-direction", -seen, "The size is right, but you subtracted the wrong way around. It's their velocity minus yours.", `${num(u)} − ${after < 0 ? `(${V})` : V} = ${num(-seen)} m/s`),
          ],
          typed: { unit: "m/s", hint: "First find out how the pair moves over the ground. Then ask how that looks to you." },
          solution: [`On the ground the total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)} kg·m/s.`, `Now ${num(all)} kg share it, so on the ground the pair moves at ${num(p)} / ${num(all)} = ${V} m/s.`, `Your own velocity is ${num(u)} m/s, so to you the pair moves at ${V} − ${br(u)} = ${num(seen)} m/s.`],
          sense: seen < 0 ? "The minus sign says that to you, the pair is moving to the left." : "To you, the pair is moving to the right.",
          proof: () => stick(m1, v1 - u, m2, v2 - u).v,
        };
      }
      if (r.chance(0.4)) {
        const [story, v, V, unit, thing, big] = r.pick([
          () => { const v = r.pick([10, 12, 15, 20]), V = r.pick([20, 25, 30, 40]); return [`A child throws a rubber ball at the front of an oncoming train. The ball flies at ${v} m/s and the train comes at ${V} m/s, both as seen from the ground. The ball bounces perfectly off the flat front.`, v, V, "m/s", "ball", "train"] as const; },
          () => { const v = r.pick([5, 6, 8, 10, 12]), V = r.pick([9.6, 13]); return [`A space probe flies at ${v} km/s toward ${V === 13 ? "Jupiter, which is coming the other way at 13 km/s" : "Saturn, which is coming the other way at 9.6 km/s"}, both as seen from the Sun. It swings around behind the planet without any friction, as in a perfect bounce, and flies back the way it came.`, v, V, "km/s", "probe", "planet"] as const; },
          () => { const v = r.pick([12, 15, 18, 20, 25]), V = r.pick([10, 12, 15, 18, 20]); return [`A tennis ball flies at ${v} m/s toward the middle of a racket that's coming the other way at ${V} m/s. Assume that the bounce is perfect and the racket is very heavy.`, v, V, "m/s", "ball", "racket"] as const; },
        ])();
        const after = v + 2 * V;
        return {
          question: `${story} How fast is the ${thing} afterward${unit === "km/s" ? ", as seen from the Sun" : ", as seen from the ground"}?`,
          right: { value: after, why: `As seen from the ${big}, the ${thing} comes in at ${v} + ${V} = ${num(v + V)} and leaves at the same speed. When you get off again, you add another ${V}, and that makes ${num(after)} ${unit}.` },
          wrong: [
            no("mixed-views", v + V, `That's the speed as seen from the ${big}. The ${big} itself is moving, so you have to add its speed once more to get off again.`, `${v} + ${V} = ${num(v + V)} ${unit}`),
            no("energy-always-kept", v, `A perfect bounce keeps the speed only as seen from the thing it bounces off, and this one is moving.`, `In at ${v}, out at ${v}`),
            no("lost-direction", Math.abs(V - v) || V, `You took the difference. But they're moving toward each other, so as seen from the ${big} the two speeds add up.`, `The two are opposite: ${num(Math.max(v, V))} − ${num(Math.min(v, V))} = ${num(Math.abs(V - v))} ${unit}`),
          ].filter((w) => v !== V || w.mistake !== "lost-direction"),
          typed: { unit, hint: `Picture yourself riding on the ${big}. How fast does the ${thing} come in from there, and how fast does it leave?` },
          solution: [`Get on the ${big}. From there, the ${thing} comes in at ${v} + ${V} = ${num(v + V)} ${unit}.`, `The ${big} is so heavy that it doesn't notice. So a perfect bounce just turns the ${thing} around, and it leaves at ${num(v + V)} ${unit} in the direction the ${big} is moving.`, `Now get off again. The ${big} moves at ${V} ${unit} that same way, so the ${thing} goes at ${num(v + V)} + ${V} = ${num(after)} ${unit}.`],
          sense: `The extra speed comes from the ${big}, which slows down by far too little to notice.${unit === "km/s" ? " This is the best possible case. Real probes fly past at an angle and gain less, but it can still be several km/s." : ""}`,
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
        question: `${A(m1)} ${thing} moves to the right at ${v1} m/s and hits ${a(m2)} one that ${v2 === 0 ? "is at rest" : v2 < 0 ? `comes toward it at ${-v2} m/s` : `is ahead of it, also moving to the right, at ${v2} m/s`}. The bounce is perfect. Right counts as plus. What is the velocity of the ${first ? "first" : "second"} one afterward, including the sign?`,
        right: { value: ask, why: `The train where the total is zero moves at ${num(p)} / ${num(all)} = ${num(u)} m/s. From there, the ${first ? "first" : "second"} one comes in at ${num(came - u)} and leaves at ${num(u - came)}. Back on the ground, that's ${num(ask)} m/s.` },
        wrong: [
          no("mixed-views", u - came, "That's its velocity as seen from the train. The question asks about the ground, so add the train's velocity back.", `${num(came)} − ${br(u)} = ${num(came - u)}`, `turned around: ${num(u - came)} m/s`),
          no("stopped-early", u, "At this velocity they'd both go on together as one lump. In a perfect bounce they separate.", `${num(p)} / ${num(all)} = ${num(u)} m/s`),
          no("mixed-views", -came, "You turned the velocity around, but that works only on the train where the total momentum is zero, not on the ground.", `${num(came)} becomes ${num(-came)}`),
          no("masses-left-out", first ? v2 : v1, "They trade velocities only when they have equal mass.", `Swap: ${num(first ? v2 : v1)} m/s`),
        ].filter((w) => w.value !== 0),
        typed: { unit: "m/s", hint: "Find the train where the total momentum is zero. From there, a perfect bounce just turns both velocities around." },
        solution: [
          `The total is ${num(m1)} × ${v1} + ${num(m2)} × ${br(v2)} = ${num(p)}, and the whole mass is ${num(all)} kg. So on a train at ${num(p)} / ${num(all)} = ${num(u)} m/s, the total is zero.`,
          `Get on: the ${first ? "first" : "second"} one comes in at ${num(came)} − ${br(u)} = ${num(came - u)} m/s.`,
          `From there, a perfect bounce just turns it around, so it leaves at ${num(u - came)} m/s.`,
          `Get off: ${num(u - came)} ${u < 0 ? "−" : "+"} ${num(Math.abs(u))} = ${num(ask)} m/s.`,
        ],
        sense: `Check the total: ${num(m1)} × ${br(one)} + ${num(m2)} × ${br(two)} = ${num(m1 * one + m2 * two)}, the same as before.`,
        proof: () => bounce(m1, v1, m2, v2)[first ? 0 : 1],
      };
    },
  },
  {
    id: "energy-in-crashes", name: "What a crash does to the energy",
    spot: "The question is about kinetic energy, heat, a perfect bounce or how bouncy a crash is.",
    teach: [
      "Two equal lumps of clay fly at each other at the same speed and splat. The total momentum was zero before and it's zero after, so that's fine. But there was a lot of kinetic energy, and now it's gone into warm, flattened clay.",
      "How can one survive and the other not? Momentum has a direction and energy doesn't. The atoms in the warm clay jiggle every which way, so their momenta cancel. But ½ m v² is positive for every atom, whichever way it's going. So jiggling can hide a lot of energy, but it can't hide momentum.",
      "That tells you what order to work in. First find the speeds by adding up m v, which works in every crash. Then work out the kinetic energy before and after, and compare. You can use ½ m v² to find a speed only when the bounce is perfect.",
      "And watch out for the square. If twice the mass moves at half the speed, the momentum is the same. But the kinetic energy is ½ × 2 m × (½ v)², and that's only half as much.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 2, bounciness: 0, velocity1: 3, velocity2: 0 }, sliders: ["bounciness", "mass1", "mass2"] },
      guess: "Two equal carts stick, and the kinetic energy drops from 9 to 4.5 joules. Now set the bounciness to 0.5. Will only half as much be lost?",
      saw: "It drops to 5.63 joules, so three quarters of the loss is still there. Energy goes with the square, so half the bounciness saves only a quarter of it. Only at 1 do you get all 9 joules back. The total momentum is 6 every time.",
    },
    plan: [
      "Find the speeds after the crash from momentum. Use ½ m v² for this only if the bounce is perfect.",
      "Work out ½ m v² for everything that's moving before the crash, and add it up.",
      "Do the same for afterward, and remember that both may be moving.",
      "Subtract after from before. That's what turned into heat, sound and bending.",
      "Check that it isn't negative. It can't be, unless something exploded.",
    ],
    say: {
      ask: "Energy is conserved too, so why can't I use it to find the speed after two carts stick together?",
      points: ["The total energy is conserved, but the kinetic energy isn't", "When things stick, some of it turns into heat, sound and bending", "You don't know how much ahead of time", "Momentum can't hide in jiggling atoms, so it works for every crash"],
      model: "The total energy does stay the same. But I can only calculate the kinetic part, and some of that turns into heat and bent metal, and nobody tells me how much. Momentum can't hide like that, because the atoms jiggle in all directions and it adds up to zero. So I find the speed from momentum, and then I can work out how much kinetic energy was lost.",
    },
    step: "What happens to the energy?",
    before: { lesson: "conservation-of-energy", what: "kinetic energy, ½ m v², and how height turns into speed" },
    make: (r, level): Made | null => {
      if (level === 1 && r.chance(0.55)) {
        const sticky = r.chance(0.4), [thing, speeds] = sticky
          ? r.pick([["lump of clay", [2, 3, 4, 5, 6, 8]], ["railroad car", [1, 2, 3, 4]], ["bumper car", [1, 2, 3]], ["ball of dough", [2, 3, 4, 5]]] as const)
          : r.pick([["hockey puck", [5, 8, 10, 15, 20]], ["billiard ball", [1, 2, 3, 4]], ["curling stone", [1, 2, 3]], ["steel ball", [1, 2, 3, 4, 5]], ["helium atom", [400, 800, 1200]], ["glider on an air track", [1, 1.5, 2, 3]]] as const);
        const v = r.pick(speeds), an = /^[aeiou]/.test(thing) ? "An" : "A", half = num(v / 2), pair = (p: string, q: string) => `First: ${p}, second: ${q}`;
        const both = `Both ${half} m/s`, swap = pair("0", `${num(v)} m/s`), back = pair(`${num(v)} m/s backward`, "0"), kept = `Both ${num(v * Math.SQRT1_2)} m/s`, same = `Both ${num(v)} m/s`;
        return {
          question: `${an} ${thing} moving at ${num(v)} m/s hits an identical one at rest, straight on. ${sticky ? "They stick together" : "The bounce is perfect"}. How fast are they afterward?`,
          right: sticky ? { text: both, value: both, why: "Twice the mass shares the same momentum, so it moves half as fast." } : { text: swap, value: swap, why: `That keeps both m v and ½ m v² the same. The first one hands over everything it had.` },
          wrong: sticky ? [
            opt("energy-always-kept", kept, kept, "That keeps the kinetic energy the same. But when things stick, part of it turns into heat, and it's the momentum that stays.", `½ m × ${num(v)}² = ½ × 2 m × v²`, `v = ${num(v)} / √2 = ${num(v * Math.SQRT1_2)}`),
            opt("momentum-is-speed", same, same, "Then the momentum would have doubled out of nothing.", "The motion goes on as before"),
            opt("energy-always-kept", swap, swap, "That's what happens in a perfect bounce. Here they stick, so both have the same speed.", "The first one hands over everything"),
          ] : [
            opt("stopped-early", both, both, "The momentum is right. But half the kinetic energy would be gone, and that's what happens when they stick, not in a perfect bounce.", `${num(v)} / 2 = ${half}`, "Only the momentum was checked"),
            opt("lost-direction", back, back, "That's how it would bounce off a wall. Here the momentum would change from plus to minus, with nothing to take up the difference.", "The energy is right, but the sign wasn't checked"),
            opt("energy-always-kept", kept, kept, "That keeps the kinetic energy the same, but the total momentum would be too large.", `v = ${num(v)} / √2 = ${num(v * Math.SQRT1_2)}`),
          ],
          solution: sticky ? [`The momentum before is m × ${num(v)}. Afterward 2 m move together at some speed.`, `2 m × speed = m × ${num(v)}, so the speed is ${half} m/s.`] : [`Try 0 and ${num(v)} m/s. The momentum is m × ${num(v)}, the same as before.`, `The kinetic energy is ½ m × ${num(v)}², also the same as before. Nothing else keeps both the same, except passing right through.`],
          sense: sticky ? "Half of the kinetic energy has turned into heat, sound and bending." : "You can see this on a pool table, when one ball hits another one straight on and stops dead.",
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
          question: `${A(m1)} ${thing} moving at ${v1} m/s runs into ${a(m2)} one at rest. ${end}${easy ? ` and go on at ${num(v)} m/s` : ""}. How much kinetic energy turns into other forms?`,
          right: { value: lost, why: `They go on at ${easy ? "" : `${num(p)} / ${num(all)} = `}${V} m/s. There were ${B} J before and there are ${E} J after, so ${num(lost)} J are gone.` },
          wrong: [
            no("stopped-early", after, "That's the kinetic energy that's left. The question asks how much is gone.", `½ × ${num(all)} × ${V}² = ${E} J`),
            no("stopped-early", before, "That's all there was before. But they're still moving afterward, so it isn't all gone.", `½ × ${num(m1)} × ${v1}² = ${num(before)} J`),
            no("only-one-counted", before - (m1 * v * v) / 2, `Both are moving afterward, so you need all ${num(all)} kg, not just ${num(m1)}.`, `½ × ${num(m1)} × ${V}² = ${own2}`, `${B2} − ${own2} = ${num(before - own)} J`),
            no("masses-left-out", before - half, "You gave the pair half the speed. That works only for equal masses.", `½ × ${num(all)} × ${num(v1 / 2)}² = ${half2}`, `${B3} − ${half2} = ${num(before - half)} J`),
          ].filter((w) => w.value > 0),
          typed: { unit: "J", hint: easy ? "Kinetic energy is ½ m v². Work it out before and after, using all the mass that's moving." : "First find the speed afterward from momentum. Then work out ½ m v² before and after." },
          solution: [...(easy ? [] : [`Momentum: ${num(m1)} × ${v1} = ${num(p)}, shared by ${num(all)} kg. So they go on at ${num(p)} / ${num(all)} = ${V} m/s.`]), `Energy before: ½ × ${num(m1)} × ${v1}² = ${B} J.`, `Energy after: ½ × ${num(all)} × ${V}² = ${E} J.`, `${B} − ${E} = ${num(lost)} J turned into heat, sound and bending.`],
          sense: `That's ${num((100 * m2) / all)}% of the kinetic energy there was. The heavier the thing it runs into, the larger this share.`,
          proof: () => stick(m1, v1, m2, 0).heat,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([0.004, 0.008, 0.01, 0.012]), M = r.pick([1, 1.5, 2, 2.5, 3, 4]), v = r.pick([300, 350, 400, 500, 600, 700, 800]), V = (m * v) / (m + M), h = (V * V) / (2 * g), [Vs] = fit([V], [(x) => (x * x) / 19.6, h], [(x) => x / 19.6, V / 19.6]);
        if (h < 0.02 || h > 0.8) return null;
        return {
          question: `${A(m)} bullet moving at ${v} m/s hits ${a(M)} block of wood that hangs from long strings, and stays inside it. How high does the block swing up with the bullet in it?`,
          right: { value: h, why: `First the hit: ${m} × ${v} / ${num(m + M)} = ${Vs} m/s. Then the swing: h = v² / (2 g) = ${Vs}² / 19.6 = ${num(h)} m.` },
          wrong: [
            no("energy-always-kept", (m * v * v) / (2 * g * (m + M)), "You kept the bullet's kinetic energy through the crash. But nearly all of it went into heating and tearing the wood.", `½ × ${m} × ${v}² = ${num((m * v * v) / 2)} J`, `${num((m * v * v) / 2)} / (${num(m + M)} × 9.8) = ${num((m * v * v) / (2 * g * (m + M)))} m`),
            no("stopped-early", V, `${Vs} is the speed of the block right after the hit, in m/s. You still need the height.`, `${m} × ${v} / ${num(m + M)} = ${Vs}`),
            no("grows-evenly", V / (2 * g), "You didn't square the speed. Height goes with the square of the speed.", `${Vs} / 19.6 = ${num(V / (2 * g))} m`),
          ],
          typed: { unit: "m", hint: "There are two parts with two different laws. Use momentum for the hit, then energy for the swing." },
          solution: [
            "First the hit. The bullet sticks, so kinetic energy is lost and we can use only momentum.",
            `${m} × ${v} = ${num(m * v)}, shared by ${num(m + M)} kg. That's ${num(m * v)} / ${num(m + M)} = ${Vs} m/s for the block and the bullet.`,
            "Then the swing. There's no friction here, so the kinetic energy turns into height: ½ m v² = m g h.",
            `h = v² / (2 g) = ${Vs}² / 19.6 = ${num(h)} m.`,
          ],
          sense: `Only ${num((100 * m) / (m + M), 2)}% of the bullet's kinetic energy is left after the hit. People measured the speed of bullets this way long before there were electronic clocks.`,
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
          question: `${A(m1)} ${thing} moving at ${v1} m/s hits ${a(m2)} one at rest. The bounciness is ${e}, so they separate at ${e} times the speed at which they came together. How fast is the second one afterward?`,
          right: { value: w, why: `They separate at ${e} × ${v1} = ${num(part)} m/s, and the total momentum is still ${num(m1 * v1)}. Those two facts give ${num(w)} m/s for the second one.` },
          wrong: [
            no("stopped-early", part, `That's how fast they separate. The second one would have that speed only if the first one stopped.`, `${e} × ${v1} = ${num(part)} m/s`),
            no("stopped-early", u, "That's the speed they'd have if they stuck together. Here they separate, so the second one is faster than that.", `${num(m1 * v1)} / ${num(all)} = ${num(u)} m/s`),
            no("energy-always-kept", (2 * m1 * v1) / all, "That's for a perfect bounce. Here some of the kinetic energy is lost.", `2 × ${num(m1 * v1)} / ${num(all)} = ${num((2 * m1 * v1) / all)} m/s`),
            no("momentum-used-up", (e * m1 * v1) / m2, "You let the bounciness shrink the momentum. It shrinks only the speed at which they separate.", `${e} × ${num(m1 * v1)} / ${m2} = ${num((e * m1 * v1) / m2)} m/s`),
          ],
          typed: { unit: "m/s", hint: "You know two things: the total momentum, and how much faster the second one is than the first." },
          solution: [
            `With two unknown speeds we need two facts. The first is momentum: ${m1} v₁ + ${m2} v₂ = ${num(m1 * v1)}.`,
            `The second is the bounciness: v₂ − v₁ = ${e} × ${v1} = ${num(part)}, so v₁ = v₂ − ${num(part)}.`,
            `Put that in: ${m1} × (v₂ − ${num(part)}) + ${m2} v₂ = ${num(m1 * v1)}, so ${num(all)} v₂ = ${num(m1 * v1)} + ${num(m1 * part)} = ${num(m1 * v1 + m1 * part)}.`,
            `v₂ = ${num(m1 * v1 + m1 * part)} / ${num(all)} = ${num(w)} m/s.`,
          ],
          sense: `It's between ${num(u)} m/s for sticking and ${num((2 * m1 * v1) / all)} m/s for a perfect bounce, as it should be.`,
          proof: () => bounce(m1, v1, m2, 0, e)[1],
        };
      }
      const [name, k, text] = r.pick([["heavy hydrogen", 2, "in heavy water"], ["helium", 4, "in helium gas"], ["beryllium", 9, "in a block of beryllium"], ["carbon", 12, "in graphite"], ["oxygen", 16, "in water"], ["iron", 56, "in a steel wall"], ["lead", 207, "in a lead wall"]] as const), left = ((k - 1) / (k + 1)) ** 2, given = 1 - left, keep = r.chance(0.4), n = r.pick([1, 1, 2]), value = 100 * (keep ? left ** n : 1 - left ** n), v = 2 / (1 + k), bare = 1 - v * v, slow = (k - 1) / (k + 1), pc = (x: number) => `${num(100 * x)}%`;
      if (n === 2 && k > 20) return null;
      /** The share after n hits, if one hit leaves the share x. Written as it would be worked out. */
      const one = (x: number) => (n === 2 ? num(x, 5) : fit([x], [(q) => q * q, x * x], [(q) => 1 - q, 1 - x])[0]), rest = (x: number) => fit([x], [(q) => 1 - q, 1 - x])[0];
      const chain = (x: number) => { const all = x ** n; return [...(n === 2 ? [`${one(x)} × ${one(x)} = ${rest(all)} after two hits`] : []), keep ? `So ${pc(all)} is left` : `1 − ${n === 2 ? rest(all) : one(all)} = ${num(1 - all)}, so ${pc(1 - all)}`]; };
      return {
        question: `A neutron has 1 mass unit. It hits ${/^[aeiou]/.test(name) ? "an" : "a"} ${name} nucleus of ${k} mass units ${text}, straight on, in a perfect bounce. The nucleus was at rest.${n === 2 ? " Then the same thing happens again with another nucleus." : ""} What percentage of its kinetic energy ${keep ? "does the neutron have left" : "has the neutron lost"}?`,
        right: { value, why: `The nucleus leaves at 2/${k + 1} of the neutron's speed and takes ${num(100 * given)}% of its energy.${n === 2 ? ` The second hit takes the same share of what's left.` : ""} ${keep ? "Left" : "Lost"}: ${num(value)}%.` },
        wrong: [
          no("stopped-early", 100 - value, keep ? "That's the share it has lost. The question asks how much is left." : "That's the share it still has. The question asks how much it has lost.", `${num(100 - value)}% is ${keep ? "gone" : "left"}`),
          ...(n === 2 ? [no("stopped-early", 100 * (keep ? left : given), "That's after one hit. The second one takes the same share again, out of what the first one left.", `One hit: ${pc(keep ? left : given)}`)] : []),
          no("grows-evenly", keep ? 100 * slow ** n : 100 * (1 - slow ** n), "That compares the speeds. Energy goes with the square of the speed.", `The neutron comes back with ${k - 1}/${k + 1} = ${one(slow)} of its speed`, ...chain(slow)),
          no("masses-left-out", keep ? 100 * bare ** n : 100 * (1 - bare ** n), `You're right to square the speed, but the nucleus also has ${times(k)} the mass.`, `The nucleus takes (2/${k + 1})² = ${one(v * v)}`, ...(n === 1 && !keep ? [`That is ${pc(v * v)}`] : [`1 − ${one(v * v)} = ${one(bare)}`, ...chain(bare)])),
        ],
        typed: { unit: "%", hint: "Call the neutron's speed 1. Get on the train where the total is zero, turn both around and get off. Then compare ½ m v²." },
        solution: [
          `Call the neutron's speed 1. The total momentum is 1 and the whole mass is ${k + 1}, so the train where the total is zero moves at 1/${k + 1}.`,
          `From there, the nucleus comes in at −1/${k + 1} and leaves at +1/${k + 1}. Back on the ground, it moves at 2/${k + 1}.`,
          `Its energy is ½ × ${k} × (2/${k + 1})², compared with ½ × 1 × 1² for the neutron before the hit. That's ${num(4 * k)} / ${num((k + 1) ** 2)} = ${num(given)}, or ${num(100 * given)}%.`,
          `So ${n === 2 ? `the neutron has ${num(100 * left)}% left after one hit, and ${num(100 * left)}% of that, ${num(100 * left * left)}%, after two` : `the neutron has lost that much and has ${num(100 * left)}% left`}.${n === 2 && !keep ? ` It has lost ${num(value)}%.` : ""}`,
        ],
        sense: k < 20 ? "Light nuclei are best at slowing neutrons down. That's why nuclear reactors use water or graphite for it." : "A heavy nucleus takes very little. The neutron bounces off it like a ball off a wall.",
        proof: () => { let speed = 1; for (let i = 0; i < n; i++) speed = Math.abs(bounce(1, speed, k, 0)[0]); return 100 * (keep ? speed ** 2 : 1 - speed ** 2); },
      };
    },
  },
  {
    id: "rockets", name: "Rockets count in halvings",
    spot: "A rocket throws out gas, and you're asked for its speed, its fuel or its mass.",
    teach: [
      "Imagine sitting in a boat full of stones and throwing them backward one after another, always equally hard. At first the boat is heavy, and a throw hardly moves it. Near the end it's almost empty, and the same throw gives you a real kick. A rocket works the same way.",
      "So don't count tons, count halvings. Say the gas leaves at 3 km/s. Going from 64 tons to 32 burns 32 tons and adds 0.69 × 3 = 2.1 km/s. Going from 2 tons to 1 burns just one ton and adds the same 2.1 km/s. What matters is what fraction of the rocket you throw out, not how many tons.",
      "The ln in the formula does this counting for you. ln 2 is 0.69, for one halving. ln 4 is 1.39, for two, and ln 8 is 2.08, for three. For numbers in between, use the ln key on a calculator. The exhaust speed multiplies the ln, so gas that's twice as fast gives you twice the final speed.",
      "It works in reverse too. Every time you want another 0.69 of the exhaust speed, you have to double the launch mass. That's why rockets are mostly fuel, and why they drop their empty tanks.",
    ],
    see: {
      demo: { plot: "rocket" },
      guess: "Leave the exhaust at 3 km/s and read off the final speed at a mass ratio of 2. Now guess what it will be at 4, 8 and 16 before you slide there.",
      saw: "You get 2.1, 4.2, 6.2 and 8.3 km/s, so each doubling of the ratio adds the same 2.1 km/s. The curve gets flatter and flatter, because the first doubling costs one empty rocket's mass in fuel, and the fourth costs eight.",
    },
    plan: [
      "Find the mass at launch and the mass at the end. The end mass is what's left, not what was burned.",
      "Divide launch mass by end mass to get the mass ratio.",
      "Final speed = exhaust speed × ln of the ratio. Or count halvings, each worth 0.69 of the exhaust speed.",
      "If there are several burns, add up the speeds. Dropping a tank gives no push, but the next burn starts from a smaller mass.",
    ],
    say: {
      ask: "Why don't they just put twice as much fuel in a rocket to make it twice as fast?",
      points: ["The extra fuel has to be carried and sped up too", "Most of it gets used up pushing the rest of the fuel", "Doubling the launch mass gives only one more halving", "Each halving adds the same speed, 0.69 of the exhaust speed"],
      model: "Because the extra fuel has to be carried along until it burns, and most of it gets used up pushing the other fuel. If I double the launch mass, the rocket has one more halving to go through, and each halving adds only 0.69 of the exhaust speed. That's a fixed extra amount, not twice the speed. Faster exhaust really would double it.",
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
            question: `${A(M)} ${thing} floats in empty space and blows out one short puff of gas, ${num(m)} kg at ${num(u)} m/s. How much speed does it gain?`,
            right: { value: gain, why: `The gas carries off ${num(m)} × ${num(u)} = ${num(m * u)} of momentum, and the ${thing} gets as much the other way. ${num(m * u)} / ${num(M)} = ${num(gain)} m/s.` },
            wrong: [
              no("stopped-early", m * u, `That's the momentum of the gas. The ${thing} gets the same amount, but ${num(M)} kg have to share it.`, `${num(m)} × ${num(u)} = ${num(m * u)}`),
              no("masses-left-out", u, `That's the speed of the gas. The ${thing} is ${num(M / m)} times as heavy, so it gets far less.`, `Gas and ${thing} both ${num(u)} m/s`),
              no("needs-something-to-push-on", 0, "It doesn't need anything out there. The gas itself pushes the rocket as it leaves.".replace("rocket", thing), "There's no air, so there's nothing to push on"),
            ],
            typed: { unit: "m/s", hint: "How much momentum does the gas carry off? The rest gets as much the other way." },
            solution: [`The gas carries off ${num(m)} × ${num(u)} = ${num(m * u)} kg·m/s.`, `The total stays the same, so the ${thing} gains ${num(m * u)} kg·m/s the other way.`, `Divide by its ${num(M)} kg to get ${num(gain)} m/s. The puff is so small that its own mass hardly matters.`],
            sense: `It throws out 1/${num(M / m)} of its mass, so it gains 1/${num(M / m)} of the speed of the gas.`,
            proof: () => Math.abs(pushApart(m, u, M)),
          };
        }
        const u = r.pick([1.5, 2.3, 2.5, 3, 3.5, 4.2, 4.4]), n = r.int(1, 4), ratio = 2 ** n, v = u * Math.log(ratio), M = r.pick([8, 16, 40, 64, 80, 160, 320, 480]), how = r.int(0, 1);
        const tell = how ? `burns ${num(M - M / ratio)} of its ${M} tons` : ["", "burns until only half of its launch mass is left", "burns until only a quarter of its launch mass is left", "burns until only an eighth of its launch mass is left", "burns until only a sixteenth of its launch mass is left"][n];
        return {
          question: `A rocket far from any planet starts from rest and ${tell}. The gas leaves at ${u} km/s. How fast is the rocket moving then?`,
          right: { value: v, why: `The mass is cut in half ${n === 1 ? "once" : times(n)}, and each halving adds 0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s. That makes ${num(v)} km/s.` },
          wrong: [
            no("grows-evenly", n * u, `You counted the ${n === 1 ? "halving" : "halvings"} correctly. But each one adds only 0.69 of the speed of the gas, not all of it.`, `${n} × ${u} = ${num(n * u)} km/s`),
            no("grows-evenly", u * (1 - 1 / ratio), "You let all the gas push the full rocket at once. But it leaves bit by bit, and the later bits push a much lighter rocket.", `${num(1 - 1 / ratio)} of the mass, so ${num(1 - 1 / ratio)} × ${u} = ${num(u * (1 - 1 / ratio))} km/s`),
            no("grows-evenly", u * ratio, `The mass ratio really is ${ratio}. But the speed goes with the ln of the ratio, not with the ratio itself.`, `${u} × ${ratio} = ${num(u * ratio)} km/s`),
            no("stopped-early", u * Math.LN2, "That's what one halving adds. But there's more than one here.", `0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s`),
          ],
          typed: { unit: "km/s", hint: "How many times does the mass get cut in half? Each halving adds 0.69 of the speed of the gas." },
          solution: [how ? `${M} − ${num(M - M / ratio)} = ${num(M / ratio)} tons are left, and that's 1/${ratio} of the launch mass.` : `The mass goes down to 1/${ratio} of what it was at launch.`, `${ratio === 2 ? "That's one halving" : `Since ${ratio} is ${Array(n).fill("2").join(" × ")}, that's ${n} halvings`}. Each halving adds 0.693 × ${u} = ${num(u * Math.LN2, 4)} km/s.`, `So the speed is ${n === 1 ? "" : `${n} × ${num(u * Math.LN2, 4)} = `}${num(v)} km/s. The formula says the same: ${u} × ln ${ratio}.`],
          sense: v > u ? "It ends up faster than its own gas. That's possible because it throws the gas out bit by bit." : "It's still slower than its own gas, because it hasn't thrown out enough of its mass yet.",
          proof: () => burn(ratio, 1, u),
        };
      }
      if (level === 2) {
        const u = r.pick([2.4, 2.5, 2.8, 3, 3.2, 3.5, 4.2, 4.4]);
        if (r.chance(0.6)) {
          const M0 = r.pick([20, 50, 80, 100, 120, 150, 200, 300, 500]), fuel = Math.round(M0 * r.pick([0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.88, 0.9])), M1 = M0 - fuel, v = u * Math.log(M0 / M1), ln = Math.log(M0 / M1), shown = num(round(u * round(ln, 4))) === num(v) ? num(ln, 4) : num(ln, 5);
          return {
            question: `At launch a rocket has a mass of ${M0} tons, and ${fuel} tons of that is fuel. The gas leaves at ${u} km/s. Starting from rest, how fast is it when all the fuel is burned? Ignore gravity and air.`,
            right: { value: v, why: `There are ${M1} tons left, so ${u} × ln(${M0} / ${M1}) = ${u} × ${shown} = ${num(v)} km/s.` },
            wrong: [
              no("upside-down", u * Math.log(M0 / fuel), "You divided by the fuel. The number on the bottom should be the mass that's left at the end.", `${u} × ln(${M0} / ${fuel}) = ${num(u * Math.log(M0 / fuel))} km/s`),
              no("grows-evenly", (u * fuel) / M0, "You let all the gas push the full rocket at once. But it leaves bit by bit, and the rocket gets lighter as it goes.", `${u} × ${fuel} / ${M0} = ${num((u * fuel) / M0)} km/s`),
              no("grows-evenly", (u * M0) / M1, "The ln is missing. The speed doesn't grow evenly with the mass ratio.", `${u} × ${M0} / ${M1} = ${num((u * M0) / M1)} km/s`),
              no("only-one-counted", (u * fuel) / M1, "You let all the gas push only the empty rocket. But most of it had to push the remaining fuel as well.", `${u} × ${fuel} / ${M1} = ${num((u * fuel) / M1)} km/s`),
            ],
            typed: { unit: "km/s", hint: "What's the mass at the end? Then the speed is the exhaust speed times ln(launch mass / end mass)." },
            solution: [`At the end there are ${M0} − ${fuel} = ${M1} tons left.`, `The mass ratio is ${M0} / ${M1} = ${num(M0 / M1)}.`, `Its ln is ${shown}, so the speed is ${u} × ${shown} = ${num(v)} km/s.`],
            sense: `The ratio ${num(M0 / M1)} is ${M0 / M1 < 4 ? "between 2 and 4, so it takes between one and two halvings" : M0 / M1 === 4 ? "2 × 2, so it takes two halvings" : M0 / M1 < 8 ? "between 4 and 8, so it takes between two and three halvings" : "a little over 8, so it takes a little more than three halvings"}. Each one adds ${num(u * Math.LN2)} km/s, so our answer fits.`,
            proof: () => burn(M0, M1, u),
          };
        }
        const base = r.pick([3, 4, 5, 6, 7, 8]), change = r.int(0, 2), k = change === 2 ? r.pick([4, 8]) : 2, adds = u * Math.log(k), v = base + adds, end = round(v, v < 10 ? 3 : 4), [extra] = fit([adds], [(x) => base + x, end]);
        const what = change === 0 ? "has so much more fuel that its launch mass is doubled, with the same mass at the end" : change === 1 ? "is built so much lighter that it has only half the mass at the end, with the same launch mass" : `has so much more fuel that its launch mass is ${k} times as large, with the same mass at the end`;
        return {
          question: `A rocket reaches ${base} km/s from rest with gas that leaves at ${u} km/s. The next one is the same kind, but it ${what}. What speed does it reach?`,
          right: { value: v, why: `The mass ratio is ${times(k)} as large. That's ${k === 2 ? "one more halving" : `${Math.log2(k)} more halvings`}, which adds ${extra} km/s and makes ${num(end)} km/s.` },
          wrong: [
            no("grows-evenly", base * k, "The mass is inside the ln. In there, a factor doesn't multiply the speed, it only adds something to it.", `${k} × ${base} = ${num(base * k)} km/s`),
            no("stopped-early", adds, "That's only the extra speed. You still need to add the speed it had before the change.", `${u} × ln ${k} = ${extra} km/s`),
            no("grows-evenly", base + u * Math.log2(k), "You counted the halvings correctly. But each one adds only 0.69 of the speed of the gas.", `${base} + ${k === 2 ? "" : `${Math.log2(k)} × `}${u} = ${num(base + u * Math.log2(k))} km/s`),
          ],
          typed: { unit: "km/s", hint: "How many more halvings does the mass go through now? Each one adds 0.69 of the speed of the gas." },
          solution: [`Launch mass divided by end mass is ${times(k)} as large as before.`, `So the mass goes through ${k === 2 ? "one more halving" : `${Math.log2(k)} more halvings`}. ${k === 2 ? "It" : "Together they"} add${k === 2 ? "s" : ""} ${u} × ln ${k} = ${u} × ${num(Math.log(k), 4)} = ${extra} km/s.`, `It was ${base} km/s before, so now it's ${base} + ${extra} = ${num(end)} km/s.`],
          sense: `For comparison, gas that's twice as fast would give 2 × ${base} = ${num(2 * base)} km/s with the original masses.`,
          proof: () => { const ratio = solve((q) => burn(q, 1, u, 2000) - base, 1.01, 60); return burn(k * ratio, 1, u, 20000); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const u = r.pick([2.5, 3, 3.5, 4, 4.4]), n = r.int(2, 4), M1 = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ratio = 2 ** n, v = round(u * n * Math.LN2), fuel = r.chance(0.5), M0 = M1 * ratio, answer = fuel ? M0 - M1 : M0;
        return {
          question: `Without fuel, a rocket and its load have a mass of ${M1} ${M1 === 1 ? "ton" : "tons"}. Its gas leaves at ${u} km/s. ${fuel ? "How many tons of fuel does it need" : "What does its launch mass have to be"} to reach ${num(v)} km/s from rest? Ignore gravity and air.`,
          right: { value: answer, why: `One halving adds ${num(u * Math.LN2)} km/s, so ${num(v)} km/s takes ${n} halvings. The launch mass is ${ratio} × ${M1} = ${M0} tons${fuel ? `, and ${M0 - M1} of them are fuel` : ""}.` },
          wrong: [
            no("stopped-early", fuel ? M0 : M0 - M1, fuel ? "That's the whole launch mass. The empty rocket itself isn't fuel." : "That's only the fuel. You still have to add the rocket and its load.", fuel ? `${ratio} × ${M1} = ${M0} tons` : `${M0} − ${M1} = ${M0 - M1} tons`),
            no("grows-evenly", fuel ? (M1 * v) / u : M1 * (1 + v / u), "You let the mass grow evenly with the speed. But each time you want the same extra speed again, you have to multiply the whole mass again.", `Fuel: ${M1} × ${num(v)} / ${u} = ${num((M1 * v) / u)} tons`, ...(fuel ? [] : [`${M1} + ${num((M1 * v) / u)} = ${num(M1 * (1 + v / u))} tons`])),
            no("grows-evenly", fuel ? M1 * n * 2 - M1 : M1 * n * 2, `${n} halvings don't mean ${n} × 2. Each one halves what the one before has left, so it's ${Array(n).fill("2").join(" × ")} = ${ratio}.`, `${n} × 2 × ${M1} = ${M1 * n * 2} tons`, ...(fuel ? [`${M1 * n * 2} − ${M1} = ${M1 * n * 2 - M1} tons`] : [])),
          ],
          typed: { unit: "tons", hint: "How many halvings does this speed take? Start from the end mass and double it that many times." },
          solution: [`One halving of the mass adds 0.693 × ${u} = ${num(u * Math.LN2)} km/s.`, `So ${num(v)} km/s takes ${num(v)} / ${num(u * Math.LN2)} = ${n} halvings.`, `Work backward from the end and double ${M1} ${M1 === 1 ? "ton" : "tons"} ${times(n)}. That's ${M1} × ${ratio} = ${M0} tons at launch.`, ...(fuel ? [`Of those, ${M0} − ${M1} = ${M0 - M1} tons are fuel.`] : [])],
          sense: `So ${num(100 * (1 - 1 / ratio))}% of the rocket is fuel at launch. For real ones that go into orbit, it's about 90%.`,
          proof: () => { const M = solve((q) => burn(q, M1, u, 2000) - v, M1 * 1.01, M1 * 60); return fuel ? M - M1 : M; },
        };
      }
      if (kind === 1) {
        const u = r.pick([2.5, 3, 3.5, 4]), f1 = r.pick([2, 4]), f2 = r.pick([2, 4, 8]), M3 = r.pick([1, 2, 3, 4, 5]), M2 = f2 * M3, tank = r.int(Math.ceil(M2 * 0.15), Math.ceil(M2 * 0.5)), M1 = M2 + tank, M0 = f1 * M1, v1 = u * Math.log(f1), v2 = u * Math.log(f2), v = v1 + v2, [one, two] = fit([v1, v2], [(x, y) => x + y, v]);
        if (tank < 2) return null;
        const late = u * Math.log(M1 / M3), [first, wrongLate] = fit([v1, late], [(x, y) => x + y, v1 + late]);
        return {
          question: `A rocket of ${M0} tons burns fuel until ${M1} tons are left. Then it drops an empty tank of ${tank} tons, very gently, and keeps burning until ${M3} ${M3 === 1 ? "ton is" : "tons are"} left. The gas always leaves at ${u} km/s. How fast is it at the end if it started from rest?`,
          right: { value: v, why: `First burn: ${u} × ln(${M0} / ${M1}) = ${one} km/s. Second burn, from ${M2} tons: ${u} × ln(${M2} / ${M3}) = ${two} km/s. Together ${num(v)} km/s.` },
          wrong: [
            no("momentum-is-speed", u * Math.log(M0 / M3), `That treats the dropped tank as if it had been blown out like the gas. But it was dropped gently, so it gives no push.`, `${u} × ln(${M0} / ${M3}) = ${num(u * Math.log(M0 / M3))} km/s`),
            no("only-one-counted", v1 + late, `The second burn starts after the tank is gone, so it starts from ${M2} tons, not ${M1}.`, `${u} × ln(${M1} / ${M3}) = ${wrongLate}`, `${first} + ${wrongLate} = ${num(v1 + late)} km/s`),
            no("stopped-early", v1, "That's only the first burn.", `${u} × ln(${M0} / ${M1}) = ${num(v1)} km/s`),
            no("stopped-early", v2, "That's only the second burn. The rocket was already moving when it began.", `${u} × ln(${M2} / ${M3}) = ${num(v2)} km/s`),
            no("grows-evenly", u * f1 + u * f2, "The ln is missing in both burns.", `${u} × ${f1} + ${u} × ${f2} = ${num(u * f1 + u * f2)} km/s`),
          ],
          typed: { unit: "km/s", hint: "There are two burns with two mass ratios. What's the mass when the second burn begins?" },
          solution: [`First burn: from ${M0} to ${M1} tons, so the ratio is ${f1}. It adds ${u} × ln ${f1} = ${one} km/s.`, `The tank is moving as fast as the rocket when it's let go, so dropping it doesn't change the rocket's speed. It only takes away mass: ${M1} − ${tank} = ${M2} tons.`, `Second burn: from ${M2} to ${M3} ${M3 === 1 ? "ton" : "tons"}, so the ratio is ${f2}. It adds ${u} × ln ${f2} = ${two} km/s.`, `Together ${one} + ${two} = ${num(v)} km/s.`],
          sense: `If it had dragged the tank along, the same ${M2 - M3} tons of fuel would have left it with ${M3 + tank} tons at the end, and it would reach only ${num(u * Math.log(M0 / M1) + u * Math.log(M1 / (M3 + tank)))} km/s.`,
          proof: () => burn(M0, M1, u) + burn(M2, M3, u),
        };
      }
      const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5]), [trip, burns, what] = r.pick([["reach that speed and later brake back to rest with the same engine", 2, "speeding up and braking"], ["fly to another planet's orbit and stop there, then fly back and stop again, using that same speed each way", 4, "speeding up, stopping, speeding up and stopping"], ["reach that speed, brake back to rest, and reach the same speed once more", 3, "speeding up, braking and speeding up"]] as const), need = ratio ** burns;
      if (need > 700) return null;
      return {
        question: `To reach a certain speed from rest, a rocket needs a launch mass ${ratio} times its end mass. Now it has to ${trip}, all without refueling. How many times its end mass must it have at launch? Ignore gravity and air.`,
        right: { value: need, why: `Each of the ${burns} burns divides the mass by ${ratio}. Together that's ${Array(burns).fill(ratio).join(" × ")} = ${num(need)}.` },
        wrong: [
          no("grows-evenly", ratio * burns, `You added up the ratios. But every burn divides what's left, so the ratios multiply.`, `${burns} × ${ratio} = ${num(ratio * burns)}`),
          no("only-one-counted", ratio, burns === 2 ? "Braking is the same change in speed as speeding up, just backward, so it needs fuel as well." : "Every one of the burns needs fuel, not just the first one.", `It only has to get going: ${ratio}`),
          no("grows-evenly", 1 + burns * (ratio - 1), `You added the fuel for ${burns} separate burns. But the earlier burns also have to carry and speed up the fuel for the later ones.`, `Fuel for one burn: ${num(ratio - 1)}`, `1 + ${burns} × ${num(ratio - 1)} = ${num(1 + burns * (ratio - 1))}`),
          ...(burns > 2 ? [no("stopped-early", ratio * ratio, `That's enough for two burns. But here there are ${burns}: ${what}.`, `${ratio} × ${ratio} = ${num(ratio * ratio)}`)] : []),
        ],
        typed: { unit: "times", hint: "How many burns are there? Start at the end and work backward: how much mass must there be before the last burn?" },
        solution: [`There are ${burns} equal burns: ${what}. A change in speed costs the same whichever way it points.`, `Work backward from the end, and call the end mass 1. Before the last burn, the mass must be ${ratio}.`, `Before the burn before that, it's ${ratio} × ${ratio} = ${num(ratio * ratio)}${burns > 2 ? `, and so on: ${Array(burns).fill(ratio).join(" × ")} = ${num(need)}` : ""}.`],
        sense: `The formula agrees. ${capital(times(burns))} the speed needs ${times(burns)} the ln, and that means multiplying the ratios together. ${need > 50 ? "No real rocket can do this in one piece, so it would have to refuel on the way." : "That's why landing somewhere costs so much more than just flying past."}`,
        proof: () => { const v = burn(ratio, 1, 1); let mass = 1; for (let i = 0; i < burns; i++) { const end = mass; mass = solve((q) => burn(q, end, 1, 2000) - v, end * 1.01, end * 9); } return mass; },
      };
    },
  },
  {
    id: "beyond-m-v", name: "Momentum beyond m v", concept: true,
    spot: "The question involves light, radio waves, a field or a wavelength, or something that moves nearly as fast as light.",
    teach: [
      "What is momentum, if m v isn't always right? Think about how you'd measure it. Let the thing run into something, and see how hard it pushes and for how long. Whatever can give a push has momentum.",
      "Try this with electrons close to the speed of light, and they push harder than m v says. At 0.6 of light speed it's 1.25 times as much, and at 0.99 it's seven times. The formula p = m v / √(1 − v²/c²) fits all of them. For slow things the root is practically 1, and we're back to m v.",
      "Now try it with light. A bright lamp pushes on a mirror, very weakly. Light has no mass, but it has a wavelength λ, and p = h / λ tells you how much momentum each small packet of it carries. Shorter waves carry more. The same rule works for electrons and for everything else that's very small.",
      "So when something sends out light or radio waves, it hands over momentum at that moment and gets pushed back right away. That momentum is on its way until something catches it. As long as you count it, the total is right at every instant.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "At 0.6 of light speed, Newton's rule gives 0.6, but the true momentum is 0.75, a quarter more. How much more will it be at 0.8, and at 0.95? Guess, then slide.",
      saw: "At 0.8 it's 1.33 instead of 0.8, two thirds more. At 0.95 it's 3.04, more than three times what Newton says. The last bit of speed costs the most momentum.",
    },
    plan: [
      "Ask what's carrying the momentum: something slow, something fast, or a wave or field.",
      "Slow things have m v. Fast things have m v / √(1 − v²/c²). A wave has h / λ.",
      "Add up everything at one instant, with directions, and include whatever is still on its way.",
      "Whatever sends something out gets pushed the other way at that very moment.",
    ],
    say: {
      ask: "How can light push anything if it has no mass?",
      points: ["Mass times velocity is only the rule for slow things", "Light does push on what it hits, like the dust of a comet", "Its momentum depends on the wavelength, p = h / λ", "Something that sends out light gets pushed the other way"],
      model: "Mass times velocity is only what momentum looks like for slow things. The better test is whether something can give a push, and light can. Sunlight pushes the dust of a comet into a tail. Each packet of light carries h divided by its wavelength. And whatever sends the light out gets pushed the other way, so the total still never changes.",
    },
    step: "Light and empty space carry it too",
    make: (r, level): Made | null => {
      const C = 3e8, H = 6.63e-34;
      if (level === 2 && r.chance(0.6)) {
        const [v, w] = r.pick([[0.3, 0.6], [0.4, 0.9], [0.45, 0.9], [0.3, 0.9], [0.2, 0.8], [0.6, 0.8], [0.6, 0.9], [0.5, 0.95], [0.8, 0.96], [0.6, 0.98]] as const), thing = r.pick(["electron", "proton"]), p = (b: number) => b / Math.sqrt(1 - b * b), k = p(w) / p(v), [before, after] = fit([p(v), p(w)], [(x, y) => y / x, k], [(_, y) => y / v, p(w) / v]);
        return {
          question: `${thing === "electron" ? "An electron" : "A proton"} is sped up from ${v} to ${w} of light speed. By what factor does its momentum grow?`,
          right: { value: k, why: `In units of m c it goes from ${before} to ${after}, and that's ${num(k)} times as much.` },
          wrong: [
            no("newton-too-far", w / v, "That's how much the speed has grown, and with m v the momentum would grow just as much. But this close to light speed, dividing by the root adds a lot.", `${w} / ${v} = ${num(w / v)}`),
            no("stopped-early", p(w), "That's the momentum at the end, in units of m c. Compare it with the momentum at the start.", `${w} / √(1 − ${w}²) = ${after}`),
            no("newton-too-far", p(w) / v, `You need the root at ${v} of light speed as well.`, `${after} / ${v} = ${num(p(w) / v)}`),
            no("upside-down", ((w / v) * Math.sqrt(1 - w * w)) / Math.sqrt(1 - v * v), "You multiplied by the root. The momentum has to come out larger than m v, so divide by it.", `${w} × √(1 − ${w}²) = ${num(w * Math.sqrt(1 - w * w))}`, `${v} × √(1 − ${v}²) = ${num(v * Math.sqrt(1 - v * v))}`, `Divided: ${num(((w / v) * Math.sqrt(1 - w * w)) / Math.sqrt(1 - v * v))}`),
          ],
          typed: { unit: "times", hint: "Work out v / √(1 − v²) for both speeds, measured as fractions of light speed. The mass cancels." },
          solution: [`Measure speed as a fraction of light speed and momentum in units of m c. Then p = v / √(1 − v²).`, `Before: ${v} / √(1 − ${num(v * v)}) = ${before}.`, `After: ${w} / √(1 − ${num(w * w)}) = ${after}.`, `${after} / ${before} = ${num(k)} times as much.`],
          sense: `The speed is only ${times(w / v)} as large as before. The rest comes from the root.`,
          // Another way: which momentum belongs to a speed? Look for it with v = p / √(1 + p²).
          proof: () => { const back = (b: number) => solve((q) => q / Math.sqrt(1 + q * q) - b, 0.001, 50); return back(w) / back(v); },
        };
      }
      if (level === 3 && r.chance(0.45)) {
        const [atom, m, nm] = r.pick([["hydrogen", 1.67e-27, 122], ["hydrogen", 1.67e-27, 656], ["helium", 6.65e-27, 588], ["lithium", 1.17e-26, 671], ["sodium", 3.82e-26, 589], ["calcium", 6.66e-26, 423], ["rubidium", 1.42e-25, 780], ["cesium", 2.21e-25, 852], ["mercury", 3.33e-25, 254], ["iron", 9.27e-26, 0.086]] as const), L = nm * 1e-9, v = H / (L * m), [P] = fit([H / L], [(x) => x / m, v]);
        return {
          question: `${/^[aeiou]/.test(atom) ? "An" : "A"} ${atom} atom of ${num(m)} kg is at rest and sends out one packet of light with a wavelength of ${num(L)} m. How fast does the atom move afterward? Use h = 6.63 × 10⁻³⁴ J·s.`,
          right: { value: v, why: `The light carries off h / λ = ${P} kg·m/s, and the atom gets as much the other way. Divided by its mass, that's ${num(v)} m/s.` },
          wrong: [
            no("only-stuff-carries", 0, "Light has no mass, but it does carry momentum. So the atom has to recoil.", "Light weighs nothing, so nothing pushes back"),
            no("stopped-early", H / L, "That's the momentum. Divide it by the mass of the atom to get its speed.", `h / λ = ${P}`),
            no("masses-left-out", C, "The light and the atom get the same momentum, not the same speed.", "Both move at the speed of light"),
            no("upside-down", 1 / v, "The fraction is upside down. A heavier atom has to come out slower.", `m × λ / h = ${num(1 / v)}`),
          ],
          typed: { unit: "m/s", hint: "The total was zero. How much momentum does the light carry, according to p = h / λ?" },
          solution: ["The atom starts at rest, so the total momentum is zero and stays zero.", `The light carries p = h / λ = 6.63 × 10⁻³⁴ / (${num(L)}) = ${P} kg·m/s.`, "So the atom gets the same amount the other way. It's slow enough that we can use m v.", `v = ${P} / (${num(m)}) = ${num(v)} m/s.`],
          sense: v < 1 ? "That's slower than a stroll. But people use many thousands of these tiny kicks from laser light to push atoms around and bring them nearly to rest." : v > 20 ? "That's fast, because the waves of this light are so short. It isn't visible light but gamma rays." : "Hydrogen is the lightest atom of all, so it gets the most speed from a kick.",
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
      solution: ["The truck and the car push on each other where they touch. That's one push with two ends.", "So at every moment they're pushed equally hard, in opposite directions.", "The difference is the mass. Since a = F / m, the same force changes the light car's motion far more, and the people in it feel that."],
      sense: "If the truck has ten times the mass, its speed changes by only a tenth as much. Equal pushes can have very unequal effects.",
    },
    // A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick.
    "1chxlpv": {
      idea: "same-total", level: 1,
      typed: [
        no("masses-left-out", 1.5, "You cut the speed in half. That works only for two equal carts, and here the moving one is heavier.", "3 / 2 = 1.5 m/s"),
        no("stopped-early", 6, "6 is the total momentum. Divide it by the 3 kg that are moving now.", "2 × 3 = 6"),
        no("energy-always-kept", 2.449, "You kept the kinetic energy the same. When carts stick, part of it turns into heat, and it's the momentum that stays.", "½ × 2 × 3² = 9 J", "½ × 3 × v² = 9, so v = √6 = 2.45 m/s"),
        no("momentum-is-speed", 3, "If they both went on at 3 m/s, the momentum would be 9 after the hit, but it was only 6 before.", "3 kg × 3 m/s = 9"),
        no("masses-left-out", 1, "You divided the 3 m/s by 3 kg. You left out the mass of the moving cart, whose momentum is 2 × 3.", "3 / 3 = 1 m/s"),
      ],
      solution: ["Before the hit, only the 2 kg cart is moving. The total momentum is 2 × 3 = 6 kg·m/s.", "The pushes in the hit come in a pair, so the total is still 6 afterward.", "Now 2 + 1 = 3 kg share it and move together: 6 / 3 = 2 m/s."],
      sense: "It's slower than 3 m/s, because more mass shares the momentum. But it's more than half of that, because the heavier cart was the one moving.",
    },
    // A book lies on a table. The Earth pulls it down with 10 N.
    nlitpn: {
      idea: "equal-pairs", level: 2, options: [null, { mistake: "partners-cancel" }, { mistake: "one-does-the-pushing" }],
      solution: ["Say the force as a sentence: the Earth pulls the book down with 10 N.", "Swap the two names and you get the partner: the book pulls the Earth up with 10 N.", "The table's push on the book is a different force. It's just as strong only because the book is at rest, and it acts on the same book. Its own partner is the book's push on the table."],
      sense: "Snatch the table away and its push is gone at once, but the Earth and the book still pull on each other. So those two are the pair.",
    },
    // An open wagon rolls freely along level rails. Rain falls straight down.
    "1e2ujvx": {
      idea: "outside-push", level: 2, options: [{ mistake: "only-one-counted" }, { mistake: "momentum-is-speed" }, null],
      solution: ["Look only along the rails. The rain falls straight down, so it brings no momentum in that direction.", "Nothing from outside pushes along the rails either, since the wagon rolls freely. So the momentum m v along the rails stays the same.", "The mass m grows with every drop, so v has to shrink."],
      sense: "Once the water weighs as much as the wagon itself, the wagon goes half as fast. Every drop arrives with no motion along the rails and has to be dragged up to speed, and that holds the wagon back.",
    },
    // Two equal lumps fly at each other, each at 3 m/s, and stick.
    q5pv58: {
      idea: "from-a-train", level: 2,
      typed: [
        no("mixed-views", 0, "The pair really is at rest on the ground. But you're on a moving train, so to you it goes past.", "Equal and opposite, so the pair is at rest"),
        no("stopped-early", 6, "6 m/s is how fast the other lump comes at you before the crash. The question is about the pair afterward.", "3 + 3 = 6 m/s"),
        no("mixed-views", 1.5, "You took half of 3, but that's the speed as seen from the ground. From the train, the other lump comes in at 6 m/s, and the pair has half of that.", "3 / 2 = 1.5 m/s"),
      ],
      solution: ["On the ground the two are alike in every way, so the pair stops dead at 0 m/s.", "You keep pace with one lump, so you're moving at 3 m/s over the ground.", "Anything at rest on the ground goes past you at 3 m/s, and so does the pair.", "Check it from the train. One lump is at rest and the other comes at 6 m/s, so there's m × 6 before and 2 m × 3 after, which is the same."],
      sense: "This is the step that gets us m v without the third law: twice the mass, half the speed.",
    },
    // An air track is 2 m long. A 1 kg cart and a 3 kg cart start at one place.
    "19wpyqk": {
      idea: "pushed-apart", level: 2,
      typed: [
        no("masses-left-out", 1, "The middle works only for equal carts. The light one is faster, so it gets farther in the same time.", "2 / 2 = 1 m"),
        no("upside-down", 0.5, "That's the distance for the heavy cart. The light one goes three times as far.", "2 × 1 / 4 = 0.5 m"),
        no("only-one-counted", 1.333, "You divided the track into 3 parts. But the light cart alone covers 3 and the heavy one needs one more, so there are 4.", "2 / 3 = 0.667 m for the heavy one", "2 − 0.667 = 1.33 m"),
      ],
      solution: ["They start from rest, so both carts get the same amount of momentum: 1 × v₁ = 3 × v₂. That makes the light one 3 times as fast.", "Both run for the same time, so the light one goes 3 times as far.", "Divide the track into 3 + 1 = 4 equal parts of 0.5 m. The light one covers 3 of them, so 3 × 0.5 = 1.5 m."],
      sense: "That leaves only 0.5 m for the heavy cart, and it makes sense that the slower one gets the shorter distance.",
    },
    // A 1 kg lump at 4 m/s hits a 3 kg lump at rest and they stick.
    vduv4w: {
      idea: "energy-in-crashes", level: 2,
      typed: [
        no("stopped-early", 2, "2 J is the kinetic energy that's left afterward. The question asks how much is gone.", "½ × 4 × 1² = 2 J"),
        no("stopped-early", 8, "8 J is all there was before. But the lumps are still moving afterward, so it isn't all gone.", "½ × 1 × 4² = 8 J"),
        no("only-one-counted", 7.5, "Afterward 4 kg are moving, not just the first 1 kg.", "½ × 1 × 1² = 0.5", "8 − 0.5 = 7.5 J"),
        no("grows-evenly", 4.5, "You subtracted the speeds first and then squared. Square each speed first, then subtract.", "4 − 1 = 3", "½ × 1 × 3² = 4.5 J"),
        no("energy-always-kept", 0, "The total energy is conserved, but the kinetic energy isn't. When things stick, some of it turns into heat.", "Energy is conserved, so nothing changes"),
      ],
      solution: ["First we get the speed afterward from momentum: 1 × 4 = 4, shared by 1 + 3 = 4 kg. So they go on at 1 m/s.", "Energy before: ½ × 1 × 4² = 8 J.", "Energy after: ½ × 4 × 1² = 2 J.", "8 − 2 = 6 J turned into heat, sound and bending."],
      sense: "Three quarters of the kinetic energy is gone, and three quarters of the mass was at rest. That's no accident. When something hits a thing at rest and sticks, those two fractions are always equal.",
    },
    // A gliding puck hits an identical puck at rest, straight on, and the bounce is perfectly elastic.
    "7fnw85": {
      idea: "energy-in-crashes", level: 2, options: [null, { mistake: "stopped-early", work: ["v / 2 each: the momentum fits", "The energy was not checked"] }, { mistake: "lost-direction", work: ["½ m v² fits", "But m v turned into −m v"] }],
      solution: ["Two things have to come out the same as before: m v, as always, and ½ m v², because the bounce is perfect.", "If both go at half the speed, m v is right. But 2 × ½ m (½ v)² is only half the energy.", "If the first goes straight back, the energy is right, but the momentum changes from m v to −m v.", "If the first stops and the second leaves at v, we get 0 + m v and 0 + ½ m v². Both are right."],
      sense: "From the train where the total is zero, the two come in equally fast and just turn around. Back on the ground, they've traded velocities.",
    },
    // A 60 kg skater at rest throws a 3 kg ball forward at 10 m/s over the ice.
    "18c1ldf": {
      idea: "pushed-apart", level: 1,
      typed: [
        no("masses-left-out", 10, "They get the same momentum, not the same speed. The skater is 20 times as heavy.", "Both 10 m/s"),
        no("stopped-early", 30, "30 is the momentum each of them gets. Divide it by the mass of the skater.", "3 × 10 = 30"),
        no("upside-down", 200, "The fraction is upside down. The heavy one has to come out slower, not faster.", "10 × 60 / 3 = 200 m/s"),
        no("only-one-counted", 0.4762, "You divided by the skater and the ball together. But the ball is on its own now, so only the skater's 60 kg count.", "30 / 63 = 0.476 m/s"),
      ],
      solution: ["Nothing is moving before the throw, so the total momentum is zero.", "The ball gets 3 × 10 = 30 kg·m/s forward, so the skater gets 30 backward.", "The skater has a mass of 60 kg, so 30 / 60 = 0.5 m/s."],
      sense: "The skater is 20 times as heavy as the ball, so the skater gets a twentieth of the speed.",
    },
    // A rocket with exhaust at 3 km/s burns down to a quarter of its launch mass.
    bq0a1i: {
      idea: "rockets", level: 3, options: [{ mistake: "grows-evenly", work: ["Twice the mass, twice the speed", "2 × 4.16 = 8.3 km/s, just as good as the faster gas"] }, null, { mistake: "grows-evenly", work: ["Twice the gas or twice the speed: both give twice the m v"] }],
      solution: ["Going down to a quarter is two halvings. So right now it reaches 3 × ln 4 = 3 × 1.39 = 4.2 km/s.", "With exhaust twice as fast, we get 6 × ln 4 = 8.3 km/s. The final speed doubles, because the exhaust speed multiplies everything.", "With twice the launch mass, we get 3 × ln 8 = 6.2 km/s. That's one more halving, and it adds only 0.69 × 3 = 2.1 km/s.", "So the faster exhaust wins by far."],
      sense: "That's why so much work goes into engines with fast exhaust. With hydrogen fuel it's about 4.4 km/s. Electric engines get 30 km/s and more, but with only a tiny push.",
    },
    // A dish sends a short pulse of radio waves out into space in one direction.
    hnf93h: {
      idea: "beyond-m-v", level: 2, options: [{ mistake: "momentum-used-up" }, null, { mistake: "needs-something-to-push-on" }],
      solution: ["As the dish sends, it gets a tiny push the other way. It can't wait for the waves to hit something.", "The pulse carries the same amount of momentum forward, in its electric and magnetic fields.", "So at every instant, the dish and the pulse together have the same total as before. If something absorbs the pulse one day, it takes over that share."],
      sense: "A strong beam of 100 kW pushes back with only about 0.0003 N. Nobody at the dish would notice, but it's there.",
    },
  },
};
