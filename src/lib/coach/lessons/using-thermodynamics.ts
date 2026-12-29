/** The coach for "Reasoning without atoms". See README.md in the folder above. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, HBAR, LIGHT, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "held-wrong", habit: "part", name: "Forgot what is held still",
    thinking: "\"How much does the pressure rise for one degree?\" sounds like a complete question with one answer. The small letter beside the bracket is easy to take for decoration.",
    why: [
      "Warm the air in a locked steel bottle by one degree, and the pressure goes up by a third of a percent. Warm the same air in a balloon by one degree, and the pressure hardly changes, because the balloon gives way. It's the same air and the same degree, and yet you get two answers.",
      "It's like asking how much longer a trip takes if one more friend comes along. By car it takes no longer, but with everybody on one bicycle it does. The question only makes sense once you say what stays the same.",
    ],
    fix: "Read the small letter first and say it out loud: \"with the volume held\". Then picture the lock that holds it.",
    always: "Before anything else, ask what's being held still.",
  },
  {
    id: "remembers-the-way", habit: "change", name: "Thought that stuff remembers its past",
    thinking: "When something has been squeezed, heated and cooled many times, you'd think it must leave a trace. Metal does get tired from bending and an old rubber band does go slack, so the idea comes from somewhere real.",
    why: [
      "Take some air, squeeze it, heat it, and then bring it back to one liter and room temperature. The gauge shows what it showed at the start. If it didn't, you could never look up the pressure of a gas in a table, because you'd have to know its life story first.",
      "Water warmed in a kettle and water warmed in the sun wash your hands equally well. Nobody can feel which one it was.",
    ],
    fix: "For air, water and the like, just ask what the temperature and the volume are now. Those two settle everything else.",
    always: "Same temperature, same volume, same everything.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one of the parts",
    thinking: "One number stands out, so you worked with that one. The other part is quieter and easy to miss, like the heat a battery takes from the room, the push against the air, or the light that comes back from the walls.",
    why: [
      "Suppose money goes into your purse from two people and you only notice one of them. Your sums will never work out. A battery's energy account has three entries: what the chemicals give, what the room gives, and the work that goes out.",
      "If you leave one out, the battery seems to make energy from nothing, or to lose some. When that happens, go and look for the entry you missed.",
    ],
    fix: "Write down what comes in, what goes out and what stays inside. Give every entry its own line, even when it's zero.",
    always: "List every entry in the account before you add anything up.",
  },
  {
    id: "wrong-sign", habit: "direction", name: "Lost track of which way it goes",
    thinking: "You had the right sizes, but one of them got the wrong sign. It happens easily, because \"for each degree\" sounds the same whether something grows or shrinks.",
    why: [
      "A voltage that falls by 0.0004 V for each degree changes at a rate of −0.0004. If you subtract something negative you end up with more, so 1 − (−0.1) is 1.1. It's only a small stroke on paper, but in a battery it decides whether heat comes in from the room or goes out into it.",
      "It's the same with pressing and letting go. If something takes in heat when it swells, it has to give heat out when you press it back. Otherwise you could go back and forth and collect heat for nothing.",
    ],
    fix: "Give each rate its own sign, plus if it grows with the temperature and minus if it falls. Before you calculate, say in words where the heat goes.",
    always: "If it grows it's plus, if it falls it's minus. Write the sign down.",
  },
  {
    id: "squeeze-warms", habit: "everyday", name: "Thought that squeezing always warms",
    thinking: "Everything you've ever squeezed got warmer, like the air in a pump or clay in your hands, and a hammered nail gets warm too. So it seems that squeezing or crashing always brings warmth, and that stretching must do the opposite.",
    why: [
      "You do put work in. But energy can also go into moving the molecules closer or farther apart, and not only into making them faster. To find out which one wins, ask the stuff itself: does it swell when you warm it, or shrink?",
      "Water at 2 °C shrinks when you warm it, and if you squeeze it suddenly, it gets a little colder. If it got warmer instead, a small engine filled with that water could break the second law.",
      "Rubber is reversed too. Stretch a wide band quickly and touch it to your lip, and it feels warm. Let it go, and it feels cool.",
    ],
    fix: "Ask how the size changes with temperature. If it swells when warmed, it warms when squeezed. If it shrinks when warmed, like cold water or stretched rubber, everything is reversed.",
    always: "First ask whether it swells or shrinks when you warm it.",
  },
  {
    id: "like-metal", habit: "everyday", name: "Expected rubber to act like metal",
    thinking: "Rails, bridges and wires get longer in summer. Heat does that to nearly everything around us, so it's natural to expect it here too.",
    why: [
      "Hang a bunch of keys on a rubber band and blow a hair dryer on it. The keys go up. It's only a few millimeters, but you can see it if you hold a ruler beside them.",
      "Your lip can tell you the same thing. A band feels warm when you stretch it quickly, and the tiny engine says that anything that gives off heat when it's stretched must pull harder when it's heated.",
    ],
    fix: "Don't let the word \"heat\" decide it for you. Ask whether the pull at a fixed length grows or falls with the temperature. For rubber it grows, for metal it falls.",
    always: "Hot rubber pulls harder, hot metal pulls less.",
  },
  {
    id: "celsius", habit: "units", name: "Used degrees Celsius for the temperature",
    thinking: "The thermometer shows degrees Celsius, so that's the number you have at hand. For a difference it even gives the right answer, because the steps are the same size.",
    why: [
      "The T in all these rules comes from Carnot's engine, and that counts from absolute zero. If you put in 27 where 300 belongs, the heat comes out eleven times too small.",
      "At 0 °C it gets absurd, because then the rule would say that nothing takes in heat when it swells. And why there? Only because that's where water happens to freeze, and the liquid in your cylinder knows nothing about water.",
    ],
    fix: "Add 273 to every temperature before it goes into a formula. Only a difference can stay in degrees Celsius.",
    always: "T counts from absolute zero, so add 273.",
  },
  {
    id: "energy-is-temperature", habit: "names", name: "Mixed up energy and temperature",
    thinking: "Hotter things have more energy, and in a thin gas the two go up and down exactly together. So it seems that the same energy must mean the same temperature, and more energy a higher one.",
    why: [
      "Put a pot of ice and water on the stove. Heat goes in for minutes while the thermometer stays at zero. All that energy goes into pulling the molecules out of their places, and none of it makes them faster.",
      "It can also happen without a stove. When a real gas gets more room, its molecules pull at each other as they move apart, and that slows them down. The energy is the same as before, but the gas is cooler.",
    ],
    fix: "Keep two accounts, one for the energy of the motion, which the thermometer shows, and one for how far apart the molecules are. Then ask which one the energy goes into.",
    always: "The thermometer only shows the energy of the motion.",
  },
  {
    id: "gas-rule", habit: "limits", name: "Used the gas rule for other stuff",
    thinking: "Everything is so easy with a gas. The pressure goes as the temperature, and pressure times the change in volume gives you the work and the heat at once. So it's natural to use the same rules for everything else.",
    why: [
      "For a thin gas at a steady temperature the work and the heat are equal, because nothing stays inside. But that's special. It only works because the molecules of a thin gas don't hold on to each other.",
      "In a liquid they do. When a liquid swells by 2 cm³ against the air, the push costs 0.2 J, but it takes some 300 J to pull the molecules apart, and all of that has to come in as heat. The push hardly matters beside it.",
    ],
    fix: "For the work, use the pressure itself. For the heat, use the temperature times the rise in pressure per degree.",
    always: "Work takes the pressure. Heat takes T times its rise per degree.",
  },
  {
    id: "pressure-brings-heat", habit: "cause", name: "Thought the pressure does the cooking",
    thinking: "A pressure cooker has a lot of pressure, and food gets done sooner in it. From there it's a short step to thinking that the pressure pushes the heat into the potatoes.",
    why: [
      "Dive ten meters down in a lake, and the pressure is as high as in a pressure cooker. You don't get cooked there, you get cold.",
      "It takes a high temperature to cook something. The pressure only helps in a roundabout way: it keeps the water from boiling at 100 °C, so that the water can get to 120 °C.",
    ],
    fix: "Take it in two steps. More pressure means the water boils only at a higher temperature, and at a higher temperature the food cooks faster.",
    always: "Pressure raises the boiling point, and the temperature does the cooking.",
  },
  {
    id: "boils-at-100", habit: "everyday", name: "Thought the boiling point is fixed",
    thinking: "You've known since school that water boils at 100 °C, and at home that's nearly right. So the boiling point looks like a property of the liquid, as fixed as its color.",
    why: [
      "That number is only true for water under the air pressure at sea level. On a 3,000 m mountain water boils at about 90 °C, and noodles take much longer there.",
      "Here's why. A bubble in the water can only hold itself open if its steam pushes as hard as the pressure outside. If there's less pressure outside, cooler steam is enough. With a good pump, you can even boil a glass of water at room temperature.",
    ],
    fix: "Never give a boiling point without a pressure. When the pressure changes, ask how far the boiling point moves.",
    always: "Ask under what pressure it boils, and only then say the temperature.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "You knew that one thing grows with the other, and you had to say how fast. In daily life, twice as much of this usually means twice as much of that, so that's the first guess. A square or a cube comes to mind easily too.",
    why: [
      "Compare a stove plate at 800 K with a wall at 400 K. If the light were proportional to the temperature, the plate would give only twice as much as the wall, and you'd hardly notice. In fact it gives 16 times as much, and you pull your hand away.",
      "The four comes from the pressure of light, which is a third of its energy per volume. In the engine's rule that third gets added to one whole, which makes four thirds, and that's where the fourth power comes from.",
    ],
    fix: "Write the power down before you put any numbers in. The light goes as T⁴, so use the factor four times over. To get back from light to temperature, take the fourth root.",
    always: "Write down the power before you put in any numbers.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers and knew they belonged together. Then one of them landed on the wrong side of the fraction, and on paper both ways look equally good.",
    why: [
      "Try an extreme case. Suppose a substance swells enormously when it boils. Then even a small rise in pressure must move its boiling point a lot, so the pressure per degree is small. That means the change in volume belongs on the bottom.",
      "The units help too. Joules divided by kelvins and by cubic meters give you pascals per degree. If you turn it over, what comes out isn't a pressure at all.",
    ],
    fix: "Imagine that one of the numbers is huge, and ask whether the answer should grow or shrink. Then check that your fraction does the same.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. It's just a number from the middle of the calculation, and it feels like the answer because it took some work to get there.",
    why: [
      "You can tell from the units. A rise in pressure per degree is in pascals per kelvin, so it isn't a heat yet. To get joules, you still have to multiply it by a temperature and a change in volume.",
      "Or read the last sentence of the question again. If it asks how warm something gets, the joules only take you halfway.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a thousand or a million",
    thinking: "One problem can have cubic centimeters, liters, cubic meters, pascals and kilopascals in it. You had the right figures, and a power of ten slipped away somewhere in between.",
    why: [
      "A cubic meter is about the size of a small wardrobe, and it holds a million cubic centimeters. So if you use 2 m³ in place of 2 cm³, your liquid has swelled by two wardrobes.",
      "You only get joules if everything goes in as pascals, cubic meters and kelvins. A liter is 0.001 m³, and a cm³ is 0.000001 m³.",
    ],
    fix: "Turn everything into pascals, cubic meters and kelvins on the first line, before you multiply anything.",
    always: "First line: pascals, cubic meters, kelvins.",
  },
  {
    id: "engine-knows-all", habit: "limits", name: "Asked too much of the engine",
    thinking: "The tiny engine has given us so many exact answers, for rubber, batteries, steam and light, that you'd like to use it everywhere and get every number from it.",
    why: [
      "Look at what it did each time. It took one thing you had measured and turned it into another. It used the swelling to find the heat of a squeeze, and the latent heat to find how fast the boiling pressure climbs. It never gave us a number from nothing.",
      "It's the same with light. The engine says that twice as hot means 16 times as much. But to know how much it is at any one temperature, you have to measure it or ask quantum mechanics.",
    ],
    fix: "Ask whether a statement compares two things or just gives a number. Thermodynamics can compare, but it can't give you the first number.",
    always: "Thermodynamics connects facts, but you have to bring the first one.",
  },
];

/** N k for one mole of gas, in J/K. */
const R = 8.31;

/** Numbers in the middle of a calculation are rounded to four digits before they are used, so that every sum comes out as it is written. */
const r4 = (x: number) => round(x, 4), n4 = (x: number) => num(x, 4);

/** A number that stands below a line: (3 × 10⁻⁶) in brackets, 25 as it is. */
const below = (x: number, digits = 3) => { const t = num(x, digits); return t.includes("×") ? `(${t})` : t; };

/** Small rates as the lesson writes them: 0.00045 and not 4.5 × 10⁻⁴. */
const plain = (x: number) => String(round(x, 4)).replace("-", "−");

/** Often the numbers are there to choose from instead of being typed. */
function maybeChoice(r: Random, m: Made, share = 0.35): Made {
  if (!m.typed || !r.chance(share)) return m;
  const { unit } = m.typed, text = (v: number | string) => (v === 1 && unit.startsWith("times") ? "Just as much" : v === 1 && /^(degrees|atmospheres|units)$/.test(unit) ? `1 ${unit.slice(0, -1)}` : `${num(v as number)}${unit === "%" || !unit ? "" : " "}${unit}`);
  if ([m.right, ...m.wrong].some((w) => /^10[^0-9,.]/.test(num(w.value as number)))) return m;
  return { ...m, typed: undefined, right: { ...m.right, text: text(m.right.value) }, wrong: r.shuffle(m.wrong).map((w) => ({ ...w, text: text(w.value) })) };
}

/**
 * The tiny engine itself, as a proof. Something pushes with push(T, x) at the temperature T and the size x. It goes out from
 * `from` to `to` at T and comes back a hundredth of a degree colder. The work is the area between the two lines, added up
 * in strips, and Carnot says that this is the share ΔT/T of the heat taken in.
 */
function tinyEngine(push: (T: number, x: number) => number, T: number, from: number, to: number): number {
  const dT = 0.01;
  return (area((x) => push(T, x) - push(T - dT, x), from, to, 400) * T) / dT;
}

const ideas: Idea[] = [
  {
    id: "hold-still", name: "Say what you hold still", concept: true,
    spot: "You see a curly ∂ with a small letter beside the bracket, or you're asked how much one thing changes for each bit of another. Or two things change at once.",
    teach: [
      "Think of a shower with two taps, one hot and one cold. How much warmer does the water get if you open the hot tap a little? You can't say until you know what happens to the cold tap in the meantime. If nobody touches it, the water might get 3 degrees warmer for each turn. If somebody opens the cold tap at the same time, it might not get warmer at all.",
      "Air in a cylinder has two taps as well, its temperature and its volume, and the pressure is what comes out of the shower. (∂P/∂T) with a small V tells you to turn the temperature, keep your hand off the volume, and see how the pressure moves. The curly ∂ says that there's a second tap, and the small letter says which one you leave alone.",
      "What if you turn both a little? Then you add the two effects. Air that's 1 percent warmer has 1 percent more pressure, and 1 percent more room takes about 1 percent away, so together almost nothing changes. For tiny turns, adding is as good as exact, because one small change hardly disturbs the other.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "Squeeze air to half its volume twice. The first time, do it slowly, so that it stays at room temperature. The second time, do it so quickly that no heat gets out. Will the pressure be the same?",
      saw: "When you squeeze slowly, the pressure doubles. When you squeeze quickly, it gets 2.6 times as high, and the air is at 114 °C. The same air and the same squeeze give two answers because something different was held still, so you always have to say what.",
    },
    plan: [
      "Say what you're watching and what you change.",
      "Read the small letter, because that's what is held. Picture the lock, the oven or the weight that holds it.",
      "Make sure that nothing else changes in the experiment.",
      "If two things change, work out each effect with the other one held, and add them with their signs.",
    ],
    say: {
      ask: "What is the curly ∂ good for? Why not just write Δ over Δ?",
      points: ["The pressure depends on more than one thing", "The ∂ says that only one of them is changed", "The small letter tells you which one is held", "If you held something else, you'd get another answer"],
      model: "The pressure of a gas depends on two things, how warm it is and how much room it has. If I only ask how the pressure changes for one degree, you don't know whether the gas was allowed to make more room for itself. The curly sign warns you that there's a second thing, and the small letter says it was held still. In a locked box I get one number, and under a loose piston I get zero.",
    },
    step: "How fast does a dial move?",
    before: { lesson: "gases", what: "how the pressure, volume and temperature of a gas are connected" },
    make: fromCases({
      1: [
        (r) => {
          const [stuff, vessel, lock] = r.pick([["air", "a bicycle pump with a finger on the hole", "Lock the handle"], ["helium", "a cylinder with a piston", "Lock the piston"], ["oil", "a strong steel tube with a plunger", "Lock the plunger"], ["steam", "the cylinder of an engine", "Lock the piston"]] as const), n = r.pick([1, 2, 5, 10]);
          const by = n === 1 ? "by one degree" : `by ${n} degrees`;
          return {
            question: `You have ${stuff} in ${vessel}. How would you measure (∂P/∂T) with a small V beside it?`,
            right: [n === 1 ? `${lock}, warm it ${by}, and read how far the pressure climbs` : `${lock}, warm it ${by}, read how far the pressure climbs, and divide by ${n}`, "The small V says that the volume is held, so nothing may move while you warm it."],
            wrong: [[`Warm it ${by}, let it swell as much as it likes, and read the pressure`, "Then the volume changes, and the pressure stays at whatever the outside air makes it. You've held the wrong thing.", "held-wrong"], ["Hold the temperature, push a little, and read how far the pressure climbs", "Now you've held the temperature and changed the volume. That gives you (∂P/∂V) with a small T.", "held-wrong"], ["Push, and read how far the pressure and the temperature climb together", "Then the push and the warmth both raise the pressure, and you can't tell how much each one did.", "one-side-only"]],
            solution: ["(∂P/∂T) asks for the change in P for each degree of T.", "The small V says that the volume is held, so nothing may move.", `So you lock it, warm it, and read the gauge.`],
            sense: stuff === "oil" ? "In a liquid this number is large, some 10 atmospheres for each degree, so the tube had better be strong." : "For a thin gas at room temperature, it's about a third of a percent of the pressure for each degree.",
            because: "If you held anything else, the answer would depend on how hard the outside air presses, and that has nothing to do with what's in the vessel.",
          };
        },
        (r) => {
          const [sign, shown, held, other, wrongHeld] = r.pick([
            ["(∂P/∂T) with a small V", "how much the pressure climbs for each degree", "while the volume is held", "how much the volume grows for each degree", "while the pressure is held"],
            ["(∂V/∂T) with a small P", "how much the volume grows for each degree", "while the pressure is held", "how much the pressure climbs for each degree", "while the volume is held"],
            ["(∂U/∂V) with a small T", "how much the energy inside changes for each bit of volume", "while the temperature is held", "how much the temperature changes for each bit of volume", "while the energy inside is held"],
            ["(∂U/∂T) with a small V", "how much the energy inside grows for each degree", "while the volume is held", "how much the volume grows for each degree", "while the energy inside is held"],
          ] as const);
          return {
            question: `What does ${sign} beside it mean in words?`,
            right: [`${capital(shown)}, ${held}`, "You watch the letter on top, you change the one on the bottom, and you leave the small one alone."],
            wrong: [[`${capital(shown)}, while no heat gets in or out`, "The small letter tells you what's held, and here it's a different one.", "held-wrong"], [`${capital(other)}, ${wrongHeld}`, "The letters have changed places. The one on top is what you watch, and the small one is held.", "upside-down"], [`${capital(shown)}, whatever happens to the rest`, "Then there would be many answers. That's what the small letter is there to prevent.", "held-wrong"]],
            solution: ["The letter on top is what you watch.", "The letter on the bottom is what you change a little.", "The small letter beside the bracket is what you hold still meanwhile."],
            sense: "Read this way, every one of these signs tells you how to do an experiment.",
            because: "Any two of these numbers settle all the others. So if you change one and hold one, nothing is left open.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [stuff, steps, state] = r.pick([["a liter of air at 300 K", "squeezes it to half its volume, warms it to 500 K, lets it swell to 3 liters and cools it", "one liter and 300 K"], ["2 liters of helium at 290 K", "cools it with ice, squeezes it hard and warms it again", "2 liters and 290 K"], ["a liter of nitrogen at 320 K", "lets it swell to 10 liters, heats it and squeezes it", "one liter and 320 K"], ["half a liter of oxygen at 280 K", "heats it over a flame, squeezes it and puts it into ice", "half a liter and 280 K"]] as const);
          return {
            question: `${who} has ${stuff} and reads its pressure, then ${steps}, and finally brings it back to ${state}. No gas got out. What does the gauge show now?`,
            right: ["The same as at the start", "The temperature and volume are what they were, and for a fixed amount of gas those two settle the pressure."],
            wrong: [["More than at the start, because the gas has been squeezed", "It was also let go again. All that counts is where it is now, and that's where it began.", "remembers-the-way"], ["Less than at the start, because the gas has gotten tired", "A gas doesn't get tired. Its molecules fly today just as they did yesterday.", "remembers-the-way"]],
            solution: ["What settles the pressure? The amount of gas, its temperature and its volume.", "All three are what they were at the start.", "So the pressure is too, whatever happened in between."],
            sense: "If this weren't true, nobody could make a table of the pressure of a gas.",
            because: "The past doesn't appear anywhere in P V = N k T. If you put in the same N, V and T, you get the same P.",
          };
        },
      ],
      2: [
        (r) => {
          const a = r.pick([1, 2, 3, 4]), b = r.pick([1, 2, 3, 4].filter((x) => x !== a)), more = r.chance(0.5), P = r.pick([100000, 200000, 500000]), net = more ? a - b : a + b, say = (x: number) => (x === 0 ? "It stays as it is" : `It ${x > 0 ? "rises" : "falls"} by about ${num(Math.abs((x * P) / 100))} Pa`);
          return {
            question: `Air has a pressure of ${num(P)} Pa. You make it ${a} percent warmer, counted in kelvins, and at the same time you give it ${b} percent ${more ? "more" : "less"} room. What does the pressure do, roughly?`,
            right: [say(net), `Being ${a} percent warmer gives ${a} percent more pressure, and ${b} percent ${more ? "more" : "less"} room gives ${b} percent ${more ? "less" : "more"}. Together that's ${Math.abs(net)} percent ${net > 0 ? "up" : "down"}.`],
            wrong: [[say(more ? a + b : a - b), `You put the two effects together with the wrong sign. ${more ? "More room lowers the pressure." : "Less room raises the pressure."}`, "wrong-sign"], [say(a), "That's what the warming does alone, but the room has changed too.", "one-side-only"], [say(more ? -b : b), "That's what the change in room does alone, but the air has gotten warmer too.", "one-side-only"]],
            solution: [`First hold the volume and warm the air by ${a} percent. The pressure goes as T, so it rises by ${a} percent.`, `Then hold the temperature and give it ${b} percent ${more ? "more" : "less"} room. The pressure goes as 1/V, so it ${more ? "falls" : "rises"} by about ${b} percent.`, `Add the two with their signs: ${more ? `${a} − ${b}` : `${a} + ${b}`} = ${num(net)} percent of ${num(P)} Pa, or ${num((net * P) / 100)} Pa.`],
            sense: "It's only roughly right, because the first change has already moved the pressure a little when the second one starts. With smaller steps the error quickly becomes tiny.",
            because: `You can also do it in one go: ${num(1 + a / 100)} divided by ${num(more ? 1 + b / 100 : 1 - b / 100)} is ${num(round((1 + a / 100) / (more ? 1 + b / 100 : 1 - b / 100), 4), 4)}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [vessel, gives] = r.pick([["a soft plastic bottle", "bulges a little"], ["a balloon in a loose net", "swells a little"], ["a tin can with thin walls", "bends outward a little"], ["a tube with a rubber stopper", "gives way a little"]] as const);
          return {
            question: `${who} wants to find (∂P/∂T) with a small V for air. So ${who} puts some in ${vessel}, warms it, and divides the rise in pressure by the degrees. But the vessel ${gives}. What's wrong with the number?`,
            right: ["It comes out too small", "The volume grew, and more room lowers the pressure. That hid part of the rise."],
            wrong: [["It comes out too large", "The vessel gives way, so the air gets more room, and that takes pressure away.", "wrong-sign"], ["Nothing, because only the temperature was changed on purpose", "What counts is what really changed, not what was meant to change. The volume did too.", "held-wrong"], ["Nothing, because the pressure of a gas doesn't depend on its volume", "It does. Squeeze a balloon and you can feel it.", "one-side-only"]],
            solution: ["The small V asks for a fixed volume.", `But the vessel ${gives}, so two things changed at once. The air got warmer, and it got more room.`, "The warmth raised the pressure, and the extra room lowered it.", "The gauge shows the difference, and that's less than the warmth alone would have done."],
            sense: "In the extreme case, a balloon that gives way freely, the pressure doesn't rise at all.",
            because: "A thick steel bottle would show the full rise, about a third of a percent for each degree at room temperature.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5, 10]), T = r.pick([290, 300, 310]), P = 100000;
          return {
            question: `Air at ${T} K and 100,000 Pa is warmed by ${n} degrees. ${r.pick(PEOPLE)} says the pressure rises by about ${num((P * n) / T, 2)} Pa. ${r.pick(["A friend", "The teacher", "A sister"])} says it doesn't rise at all. Can both be right?`,
            right: ["Yes, if one held the volume and the other held the pressure", "In a locked box it rises. Under a loose piston the air makes more room for itself instead."],
            wrong: [["No, warm air always has a higher pressure", "Think of the air in a warm room with an open window. Its pressure is no higher than the pressure outside.", "held-wrong"], ["No, the pressure depends only on how much air there is", "It also depends on the temperature and the volume. That's what the gas law says.", "one-side-only"], ["Yes, because the air remembers how it was warmed", "It doesn't. The two end up in different places, one with the same volume and one with a larger one.", "remembers-the-way"]],
            solution: ["Ask each of them what they held still.", `In a locked box the pressure goes as T, and 100,000 × ${n} / ${T} is about ${num((P * n) / T, 2)} Pa.`, "Under a piston that slides freely, the pressure stays at whatever the outside air makes it, and the volume grows.", "So they did two different experiments, and both answers are right."],
            sense: "That's why the small letter has to be there.",
            because: "In P V = N k T, a larger T can show up in P or in V. Which one it is depends on the walls and not on the air.",
          };
        },
        (r) => {
          const C = r.pick([[4200, "1 kg of water"], [8400, "2 kg of water"], [20.8, "a mole of air"], [12.5, "a mole of helium"], [390, "1 kg of copper"]] as const), d = r.pick([2, 3, 4, 5, 10]), Q = C[0] * d;
          return {
            question: `${capital(C[1])} in a rigid vessel ${C[1].startsWith("2") ? "take" : "takes"} in ${num(Q)} J of heat, and nothing can move. One degree costs ${num(C[0])} J. How much does the energy inside grow, and how much the temperature?`,
            right: [`By ${num(Q)} J and ${d} degrees`, "Nothing moves, so no work is done and all the heat stays inside."],
            wrong: [[`By less than ${num(Q)} J, because some of the heat becomes work`, "Work is force times distance, so where nothing moves, no work is done.", "held-wrong"], [`By ${num(Q)} J, but the temperature stays the same`, "At a fixed volume the energy makes the molecules move faster, and the thermometer shows it.", "energy-is-temperature"], [`By ${num(C[0])} J and ${d} degrees`, `That's the energy for one degree, but it got ${d} degrees warmer.`, "stopped-early"]],
            solution: ["The volume is held. The walls don't move, so there's no work.", `By the first law, all ${num(Q)} J go into the energy inside.`, `One degree costs ${num(C[0])} J, so the temperature rises by ${num(Q)} / ${num(C[0])} = ${d} degrees.`],
            sense: "These joules for each degree are exactly (∂U/∂T) with a small V.",
            because: "If the vessel could swell, part of the heat would go out again as a push, and it wouldn't get as warm.",
          };
        },
      ],
      3: [
        (r) => {
          const [stuff, vessel] = r.pick([["a liquid", "a cylinder with a strong piston"], ["a real gas", "a cylinder with a piston"], ["steam", "a cylinder with a piston"], ["a gel", "a cylinder with a plunger"]] as const);
          return {
            question: `You want to measure how the energy inside ${stuff} changes with its volume at a steady temperature, (∂U/∂V) with a small T. It's in ${vessel}, standing in a large bath of water. What do you have to measure while it swells a little?`,
            right: ["The heat that comes in and the work that goes out", "The energy inside changes by the heat minus the work, and the bath keeps the temperature steady."],
            wrong: [["Only the work that it does on the piston", "The bath gives heat at the same time. Without that, you know only half of the account.", "one-side-only"], ["Only the change in its temperature", "The temperature is held, so it shows you nothing, and yet the energy may change.", "energy-is-temperature"], ["The rise in pressure in the locked cylinder, and nothing else is needed", "That's a good way too, but then you also need the temperature and the pressure itself: T × ∂P/∂T − P.", "stopped-early"]],
            solution: ["There's no gauge that shows the energy inside, so you have to find it from what goes in and out.", "Heat comes in from the bath, and work goes out at the piston.", "ΔU is the heat minus the work. Divide it by the change in volume, and you have the rate we want.", "The heat is hard to catch. That's why the rule of the tiny engine helps so much: it lets you read a gauge on a locked cylinder instead."],
            sense: "In a thin gas the two would be equal, and the rate would be zero.",
            because: "The first law has three entries, so to find one of them you need the other two and nothing else.",
          };
        },
        (r) => {
          const big = r.pick([1, 2]), small = r.pick([10, 100]), miss = big * big, e = miss * 10;
          return {
            question: `Air at 100,000 Pa is warmed by ${big} percent and gets ${big} percent more room. If you work out each effect alone and add the two, you're off by about ${num(e)} Pa. Now make both steps ${small} times smaller. How far off is the sum then?`,
            right: [`By about ${num(e / (small * small))} Pa`, `Both steps are ${small} times smaller, and the error is a small bit of a small bit. So it's ${small} × ${small} times smaller.`],
            wrong: [[`By about ${num(e / small)} Pa`, "You shrank the error by as much as the steps. But it goes as the product of the two steps.", "wrong-power"], [`Still by about ${num(e)} Pa`, "The error is there because the first step has already moved the pressure when the second one starts. If the first step is smaller, so is the error.", "one-side-only"], ["By nothing at all, the sum is exact", "However small the steps are, a tiny bit is always left. But you can make it as small as you like.", "one-side-only"]],
            solution: ["Where does the error come from? We worked out the second effect from the old pressure, but the first one has already moved it a little.", `So the error is a fraction of a fraction. With steps of ${big} percent it's ${num(big / 100)} × ${num(big / 100)} = ${plain(miss / 10000)} of 100,000 Pa, or ${num(e)} Pa.`, `If both steps are ${small} times smaller, the product is ${num(small * small)} times smaller.`, `${num(e)} / ${num(small * small)} = ${num(e / (small * small))} Pa.`],
            sense: "The changes themselves are only as much smaller as the steps. So the error matters less and less, and for tiny steps adding is as good as exact.",
            because: "Multiply it out: (1 + a) × (1 − b) is 1 + a − b − a × b. The sum leaves out only the last piece.",
          };
        },
        (r) => {
          const t = r.pick([1, 2, 3]), who = r.pick(PEOPLE);
          return {
            question: `Between 0 and 4 °C, water shrinks when you warm it at a steady pressure. ${who} fills a rigid steel bottle to the brim with water at ${t} °C, closes it, and warms it by half a degree. What does the pressure in the bottle do?`,
            right: ["It falls", "The water wants less room, but the bottle doesn't shrink with it. So it presses less on the walls."],
            wrong: [["It rises, because anything you warm in a closed bottle presses harder", "That's true for air and for warm water, because they'd swell if they could. This water would shrink.", "like-metal"], ["It stays the same, because the volume is held", "The volume is held, and that's exactly why the pressure has to change.", "held-wrong"]],
            solution: ["Ask what the water would do if it were free. Warmed from this temperature, it would shrink.", "In the bottle it can't, because the volume is held.", "To keep the larger volume, it has to be under less pressure. So the pressure falls as you warm it.", "In general the two rates have the same sign, the swelling per degree at a fixed pressure and the rise in pressure per degree at a fixed volume."],
            sense: "Above 4 °C it's the other way around, and then a full bottle can burst when you warm it.",
            because: "By the rule of the tiny engine, this water gives off heat when it swells. That fits the other odd fact about it, that it cools when you squeeze it.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} looks at the rule ∂U/∂V = T × ∂P/∂T − P. On the left side T is held, and on the right side V is held. ${who} says: "That must be a misprint. Both sides of an equation have to be about the same experiment." What do you answer?`,
            right: ["It's right as it stands: it connects the results of two different experiments", "The left side is about swelling in a warm bath, and the right side is about a gauge on a locked cylinder. That's what makes the rule useful."],
            wrong: [["It's a misprint, T must be held on both sides", "If you hold T, ∂P/∂T makes no sense. You can't hold the temperature and change it too.", "held-wrong"], ["It doesn't matter what is held, so you can leave the small letters out", "It matters a lot. Under a loose piston ∂P/∂T is zero, and in a locked box it isn't.", "held-wrong"], ["It only holds for thin gases, where both sides come out the same", "It holds for every substance. For thin gases both sides just happen to be zero.", "gas-rule"]],
            solution: ["Go back to where the rule comes from. In the tiny engine the stuff swells at a steady T, and that gives the left side.", "The strip is as high as the pressure lost by cooling at a fixed volume, and that gives the right side.", "Carnot says the two have to match, even though you measure them in different ways.", "So you can measure the easy one and get the hard one."],
            sense: "The height of a tower and the length of its shadow are two different things too, and the sun connects them.",
            because: "Test it on air at 300 K and 100,000 Pa. The left side is zero, and the right side is 300 × 333 − 100,000, which is as good as zero.",
          };
        },
      ],
    }),
  },
  {
    id: "heat-and-gauge", name: "The heat, read off a pressure gauge",
    spot: "Something swells or gets pressed together at a steady temperature, and you're told how much its pressure climbs per degree in a locked vessel. Or you're asked where that heat goes.",
    teach: [
      "Put some liquid in a cylinder, lock the piston, warm it by a degree and read a gauge. From that alone, can you say how much heat the liquid takes in when it swells? It sounds impossible, because a gauge knows nothing about heat.",
      "But Carnot does. Let the liquid swell at 300 K, cool it by one degree, press it back, and warm it up again. On the way back it presses less, by exactly what the gauge shows for one degree. So you gain a bit of work, that difference in pressure times the change in volume. Carnot says this work is 1/300 of the heat that went in, so the heat is 300 times the work.",
      "That's the whole rule: heat = T × (rise in pressure per degree) × (change in volume). For a gas the rise per degree is P/T, so the T drops out and the heat is just P ΔV, the work of the push. Nothing stays inside.",
      "For a liquid like water, the heat is more than a thousand times larger than the push. The rest stays inside, where it pays for pulling the molecules apart. For each bit of volume, what stays is T × (rise per degree) − P.",
    ],
    see: {
      demo: { plot: "boilstrip" },
      guess: "This is the strip of the tiny engine, for a kilogram of boiling water. Set the step between the two temperatures to 5 °C and compare the last two numbers, the area of the strip and what Carnot says it must be. If you then make the step 1 °C, will they agree better or worse?",
      saw: "With 5 °C you get 30.2 against 29.9 kJ, and with 1 °C both are 6.0 kJ, so a thinner strip agrees better. The area comes only from pressures and volumes, and the other number comes from heat. That's how a gauge can tell you about heat.",
    },
    plan: [
      "Turn everything into kelvins, pascals and cubic meters.",
      "Find how much the pressure rises per degree at a fixed volume. For a thin gas it's P/T.",
      "Heat in = T × rise per degree × change in volume.",
      "Work out = P × change in volume. What stays inside is the heat minus the work.",
      "In a thin gas nothing stays inside. In a liquid nearly all of it does.",
    ],
    say: {
      ask: "How can a pressure gauge tell you how much heat a liquid takes in?",
      points: ["Send the liquid through a tiny perfect engine", "The gauge tells you how much less it presses when it's one degree colder, and that gives you the work", "Carnot tells you what share of the heat this work is", "So you know the heat without measuring any"],
      model: "I imagine a tiny engine filled with the liquid. It swells while it's warm and gets pressed back a degree colder. The gauge tells me how much less it presses then, so I know how much work I gain. Carnot tells me what share of the heat that is, and at 300 kelvins it's one part in 300. So I multiply by 300 and I have the heat, though I never measured any.",
    },
    step: "One side is heat, the other a pressure gauge",
    before: { lesson: "laws-of-thermodynamics", what: "Carnot's engine, and why the share of the heat that becomes work depends only on the two temperatures" },
    make: (r, level): Made | null => {
      const [liquid, rise] = r.pick([["water", 500000], ["alcohol", 970000], ["olive oil", 1100000], ["glycerin", 2200000], ["benzene", 1300000], ["mercury", 4500000], ["gasoline", 1200000]] as const), cm3 = r.pick([0.5, 1, 2, 3, 4, 5, 10]), V = cm3 * 1e-6, T = r.pick(liquid === "water" ? [293, 295, 298, 300] : [280, 290, 300, 310, 320]), say = (x: number) => num(x);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const Q = T * rise * V;
          return maybeChoice(r, {
            question: `In a locked steel bottle, the pressure of ${liquid} climbs by about ${say(rise)} Pa for each degree. Some ${liquid} at ${T} K swells by ${num(cm3)} cm³ (${num(V)} m³) and stays at that temperature. How much heat must it take in?`,
            right: { value: Q, why: `The heat is T times the rise per degree times the change in volume: ${T} × ${say(rise)} × ${num(V)}, about ${num(Q)} J.` },
            wrong: [
              { value: rise * V, why: "You left out the temperature. This is the work you'd gain for one degree of difference, and the heat is T times as large.", mistake: "stopped-early", work: [`${say(rise)} × ${num(V)} = ${num(rise * V)}`] },
              { value: (T - 273) * rise * V, why: "You used degrees Celsius. The T comes from Carnot's engine and counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${say(rise)} × ${num(V)} = ${num((T - 273) * rise * V)} J`] },
              { value: 101300 * V, why: "That's the work of pushing the outside air away. In a liquid it hardly matters beside the heat.", mistake: "gas-rule", work: [`101,300 × ${num(V)} = ${num(101300 * V)} J`] },
            ],
            typed: { unit: "J", hint: "T × rise in pressure per degree × change in volume, in kelvins, pascals and cubic meters." },
            solution: ["The rule of the tiny engine: heat = T × (rise in pressure per degree, volume held) × (change in volume).", `Everything is in kelvins, pascals and cubic meters already.`, `${T} × ${say(rise)} × ${num(V)} = ${num(Q)} J.`],
            sense: "All of this comes from a gauge and a thermometer. Nobody had to measure any heat.",
            proof: () => tinyEngine((t, x) => 5e7 + rise * (t - T) - (2e9 * x) / 0.001, T, 0, V),
          });
        }
        if (kind === 1) {
          const P = r.pick([100000, 200000, 250000, 300000, 500000, 800000]), T0 = r.pick([250, 300, 320, 350, 400, 500]), per = P / T0, gas = r.pick(["air", "helium", "nitrogen", "argon"]);
          return maybeChoice(r, {
            question: `${capital(gas)} in a locked steel bottle has a pressure of ${num(P)} Pa at ${T0} K. How much does the pressure climb when it gets one degree warmer?`,
            right: { value: per, why: `At a fixed volume the pressure goes as T. One degree in ${T0} adds one part in ${T0}, so it's ${num(P)} / ${T0}, about ${num(per)} Pa.` },
            wrong: [
              ...(T0 < 273 ? [] : [{ value: P / (T0 - 273), why: "You divided by degrees Celsius. The pressure of a gas goes as the temperature counted from absolute zero.", mistake: "celsius", work: [`${num(P)} / ${T0 - 273} = ${num(P / (T0 - 273))} Pa`] }]),
              { value: P / 273, why: `One part in 273 for each degree is only right at 0 °C. Here it's ${T0} K.`, mistake: "celsius", work: [`${num(P)} / 273 = ${num(P / 273)} Pa`] },
              { value: P, why: "That's the pressure itself. The question asks how much it climbs.", mistake: "stopped-early", work: [`${num(P)} Pa`] },
            ],
            typed: { unit: "Pa", hint: "At a fixed volume the pressure goes as T. What fraction of T is one degree?" },
            solution: ["The volume is held, so the pressure of a thin gas goes as the temperature in kelvins.", `One degree is one part in ${T0} of that, so the pressure climbs by one part in ${T0} too.`, `${num(P)} / ${T0} = ${num(per)} Pa.`],
            sense: "For a liquid it would be hundreds or even thousands of times more. That's why a full bottle can burst in the sun when a bottle of air doesn't.",
            proof: () => { const n = 1, V0 = (n * R * T0) / P; return (n * R * (T0 + 1)) / V0 - (n * R * T0) / V0; },
          });
        }
        const d = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20]), up = (rise * d) / 1e5;
        return maybeChoice(r, {
          question: `A steel bottle is filled to the brim with ${liquid} and closed. Locked in like this, its pressure climbs by about ${say(rise)} Pa for each degree. The sun warms it by ${d} degrees. By how many atmospheres does the pressure climb? (Take 100,000 Pa for one.)`,
          right: { value: up, why: `${say(rise)} × ${d} is ${num(rise * d)} Pa, and that's ${num(up)} times 100,000 Pa.` },
          wrong: [
            { value: up / d, why: `That's for one degree, but it got ${d} degrees warmer.`, mistake: "stopped-early", work: [`${say(rise)} / 100,000 = ${num(up / d)}`] },
            { value: rise * d, why: "That's in pascals. The question asks for atmospheres.", mistake: "units-slip", work: [`${say(rise)} × ${d} = ${num(rise * d)}`] },
            { value: 1 + d / 293, why: "That's how a gas would behave. In a liquid the molecules are already close together, so there's hardly any room to give.", mistake: "gas-rule", work: [`1 + ${d}/293 = ${num(1 + d / 293)}`] },
          ],
          typed: { unit: "atmospheres", hint: "How many pascals is that for all the degrees together? Then turn it into atmospheres." },
          solution: [`The volume is held, so each degree adds ${say(rise)} Pa.`, `${d} degrees add ${say(rise)} × ${d} = ${num(rise * d)} Pa.`, `Divided by 100,000, that's ${num(up)} atmospheres.`],
          sense: up > 40 ? "Few bottles can take that. That's why you always leave a little air under the cork." : "A strong bottle can take that, but a thin one can't. That's why you leave a little air under the cork.",
          proof: () => { let P = 0; for (let i = 0; i < 100 * d; i++) P += rise * 0.01; return P / 1e5; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const outside = r.pick([1, 1, 5, 10, 20]) * 1e5, Q = r4(T * rise * V), push = outside * V, stays = Q - push;
          return maybeChoice(r, {
            question: `Some ${liquid} at ${T} K swells by ${num(cm3)} cm³ (${num(V)} m³) at that temperature, against a pressure of ${num(outside)} Pa. In a locked bottle its pressure climbs by ${say(rise)} Pa for each degree. How much does the energy inside grow?`,
            right: { value: stays, why: `${n4(Q)} J of heat come in, and the push costs only ${num(push)} J of it. The rest stays inside.` },
            wrong: [
              { value: push, why: "That's the work of the push, and it goes out.", mistake: "gas-rule", work: [`${num(outside)} × ${num(V)} = ${num(push)} J`] },
              { value: Q / T, why: "You left out the temperature, so this isn't the heat yet.", mistake: "stopped-early", work: [`${say(rise)} × ${num(V)} = ${num(Q / T)}`] },
              { value: (T - 273) * rise * V, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${say(rise)} × ${num(V)} = ${num((T - 273) * rise * V)} J`] },
            ],
            typed: { unit: "J", hint: "How much heat comes in by the rule of the tiny engine? And how much work goes out?" },
            solution: [`Heat in: ${T} × ${say(rise)} × ${num(V)} = ${n4(Q)} J.`, `Work out: the ${liquid} pushes with ${num(outside)} Pa over ${num(V)} m³, and that's ${num(push)} J.`, `By the first law, ${n4(Q)} − ${num(push)}, or about ${num(stays)} J, stay inside.`],
            sense: "The temperature hasn't changed, so the molecules are no faster. The energy went into pulling them apart.",
            proof: () => tinyEngine((t, x) => outside + rise * (t - T) - (1e6 * x) / 0.001, T, 0, V) - area(() => outside, 0, V),
          });
        }
        if (kind === 1) {
          const Q = r.pick([50, 100, 150, 200, 300, 400, 600]), dV = r.pick([0.5, 1, 2, 3, 4]), per = Q / (T * dV * 1e-6);
          // Real liquids lie between about 4 and 45 atmospheres for each degree.
          if (per < 4e5 || per > 4.6e6) return null;
          return maybeChoice(r, {
            question: `At ${T} K, a new liquid takes in ${Q} J of heat when it swells by ${num(dV)} cm³ (${num(dV * 1e-6)} m³) at that temperature. If you lock it in a rigid bottle, by how many atmospheres will its pressure climb for each degree? (Take 100,000 Pa for one.)`,
            right: { value: per / 1e5, why: `Turn the rule around: ${Q} / (${T} × ${num(dV * 1e-6)}) is about ${num(per)} Pa for each degree.` },
            wrong: [
              { value: (per * T) / 1e5, why: "You left out the temperature. The heat has to be divided by that too.", mistake: "stopped-early", work: [`${Q} / ${below(dV * 1e-6)} = ${num(per * T)} Pa, or ${num((per * T) / 1e5)} atmospheres`] },
              { value: per / 1000, why: "That's in kilopascals, and it takes 100 of them to make an atmosphere.", mistake: "units-slip", work: [`${num(per)} Pa = ${num(per / 1000)} kPa`] },
              { value: (per * T) / (T - 273) / 1e5, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${Q} / (${T - 273} × ${num(dV * 1e-6)}) = ${num((per * T) / (T - 273))} Pa, or ${num((per * T) / (T - 273) / 1e5)} atmospheres`] },
            ],
            typed: { unit: "atmospheres", hint: "Heat = T × rise per degree × change in volume. Which of them don't you know yet?" },
            solution: ["The rule is heat = T × rise per degree × change in volume.", `So the rise per degree is ${Q} / (${T} × ${num(dV * 1e-6)}) = ${num(per)} Pa.`, `Divided by 100,000, that's ${num(per / 1e5)} atmospheres.`],
            sense: "So measuring some heat tells you what a gauge will show, before you've even built the bottle.",
            proof: () => solve((x) => tinyEngine((t, v) => 1e8 + x * 1e5 * (t - T) - (1e9 * v) / 0.001, T, 0, dV * 1e-6) - Q, 0, 500),
          });
        }
        const P = r.pick([100000, 150000, 200000, 300000, 500000]), liters = r.pick([0.5, 1, 2, 3, 5]), T0 = r.pick([250, 300, 350, 400, 500]), per = r4(P / T0), W = P * liters * 0.001;
        return maybeChoice(r, {
          question: `A very large cylinder holds air at ${T0} K and ${num(P)} Pa. It swells by ${num(liters)} ${liters === 1 ? "liter" : "liters"} (${num(liters * 0.001)} m³) and stays at that temperature. How much heat goes in?`,
          right: { value: W, why: `The pressure climbs by ${num(P)}/${T0}, about ${n4(per)} Pa, for each degree, and T times that is ${num(P)} Pa again. So the heat is ${num(P)} × ${num(liters * 0.001)} = ${num(W)} J.` },
          wrong: [
            { value: 0, why: "You're right that the temperature stays the same. But the air does work while it swells, and that has to come in as heat.", mistake: "energy-is-temperature", work: ["No warming, so no heat"] },
            { value: per * liters * 0.001, why: "You left out the temperature. The rise per degree has to be multiplied by it.", mistake: "stopped-early", work: [`${n4(per)} × ${num(liters * 0.001)} = ${num(per * liters * 0.001)}`] },
            { value: W * 1000, why: "You used liters as if they were cubic meters. A liter is only a thousandth of one.", mistake: "units-slip", work: [`${num(P)} × ${num(liters)} = ${num(W * 1000)} J`] },
          ],
          typed: { unit: "J", hint: "For a thin gas the pressure climbs by P/T for each degree." },
          solution: [`If you lock the air in, its pressure goes as T, so it climbs by ${num(P)} / ${T0} = ${n4(per)} Pa for each degree.`, `Heat = T × rise per degree × change in volume. T × P/T is P, so it's ${num(P)} × ${num(liters * 0.001)} = ${num(W)} J.`, "That's also the work of the push. In a thin gas nothing stays inside."],
          sense: "The rule and the first law agree, even though the rule knows nothing about molecules.",
          proof: () => { const V0 = 100, k = P * V0; return tinyEngine((t, x) => (k * t) / T0 / x, T0, V0, V0 + liters * 0.001); },
        });
      }
      const kind = r.int(0, 1);
      if (kind === 0) {
        // Real gases with van der Waals's numbers for one mole, in Pa m⁶ and m³.
        const [gas, a, b, C] = r.pick([["carbon dioxide", 0.364, 4.27e-5, 28.5], ["nitrogen", 0.137, 3.87e-5, 20.8], ["oxygen", 0.138, 3.19e-5, 21.1], ["methane", 0.23, 4.31e-5, 27.4], ["ethane", 0.558, 6.51e-5, 44.3]] as const), V0 = r.pick([0.8, 1, 1.2, 1.5, 2]) * 1e-3, dV = r.pick([1, 2, 3, 4, 5]) * 1e-5, t0 = r.pick([300, 320, 350]);
        const X = round(R / (V0 - b), 3), P = round(t0 * X - a / (V0 * V0), 5), inside = r4(t0 * X - P), cost = r4(inside * dV), fall = cost / C;
        if (fall < 0.1) return null;
        return maybeChoice(r, {
          question: `A mole of ${gas} at ${t0} K has a pressure of ${num(P, 5)} Pa. Locked in, its pressure climbs by ${num(X)} Pa for each degree. Now it's let into an empty space and gets ${num(dV)} m³ more room, with no heat going in or out. At a fixed volume it takes ${C} J to warm it by one degree. By how many degrees does it cool? (The step is so small that the other numbers hardly change.)`,
          right: { value: fall, why: `For each cubic meter, pulling the molecules apart costs T × ${num(X)} − P, about ${n4(inside)} J. For ${num(dV)} m³ that's ${n4(cost)} J, and it has to come out of their motion.` },
          wrong: [
            { value: 0, why: "You're right that the energy is the same as before. But some of it has gone from the motion into pulling the molecules apart, and the thermometer only shows the motion.", mistake: "energy-is-temperature", work: ["The same energy, the same temperature"] },
            { value: (t0 * X * dV) / C, why: "You forgot the −P. The pull between the molecules only accounts for what's left of T times the rise per degree once you take the pressure away.", mistake: "one-side-only", work: [`${t0} × ${num(X)} × ${num(dV)} = ${num(t0 * X * dV)} J`, `${num(t0 * X * dV)} / ${C} = ${num((t0 * X * dV) / C)}`] },
            { value: cost, why: "That's the energy in joules. Divide it by the heat for one degree.", mistake: "stopped-early", work: [`${n4(inside)} × ${num(dV)} = ${n4(cost)} J`] },
          ],
          typed: { unit: "degrees", hint: "The total energy stays the same. How much of it goes into pulling the molecules apart: (T × rise per degree − P) × change in volume?" },
          solution: [
            "The gas rushes into nothing, so it does no work, and no heat comes in. The energy inside stays the same.",
            `At a steady temperature, though, the energy would grow by T × ∂P/∂T − P for each cubic meter: ${t0} × ${num(X)} − ${num(P, 5)} = ${n4(inside)} J.`,
            `For ${num(dV)} m³ that's ${n4(cost)} J.`,
            "Nothing brings in these joules, so they have to come out of the motion of the molecules. The gas cools.",
            `One degree is worth ${C} J, so it cools by ${n4(cost)} / ${C} = ${num(fall)} degrees.`,
          ],
          sense: "In a perfectly thin gas T × ∂P/∂T is just P, so nothing is left and it doesn't cool at all.",
          // Another way: molecules that attract each other have the energy −a/v in their places. How fast does it climb with v?
          proof: () => (slope((v) => -a / v, V0, V0 / 1000) * dV) / C,
        });
      }
      const m = r.pick([0.5, 1, 2]), [name, X, c] = r.pick([["water", 500000, 4200], ["alcohol", 970000, 2400], ["olive oil", 1100000, 1900], ["glycerin", 2200000, 2400]] as const), dV = r.pick([1, 2, 3, 4, 5]) * 1e-6 * m, T1 = r.pick([293, 295, 298, 300]), Q = r4(T1 * X * dV), cool = Q / (m * c);
      return maybeChoice(r, {
        question: `A well insulated cylinder holds ${num(m)} kg of ${name} at ${T1} K under high pressure. The piston is let out a little, and the ${name} swells by ${num(dV * 1e6)} cm³ (${num(dV)} m³). Locked in, its pressure climbs by ${num(X)} Pa per degree, and it takes ${num(c)} J to warm 1 kg by one degree. No heat gets in. By about how many degrees does it cool?`,
        right: { value: cool, why: `To stay at ${T1} K it would have to take in ${T1} × ${num(X)} × ${num(dV)}, about ${n4(Q)} J. None can get in, so it cools by ${n4(Q)} / ${num(m * c)}.` },
        wrong: [
          { value: 0, why: "You're right that no heat goes in or out. But the liquid needs energy to swell, and it takes that from its own warmth.", mistake: "energy-is-temperature", work: ["No heat, so no change"] },
          { value: Q, why: "That's the heat in joules it would have to take in to stay warm. Divide it by the heat for one degree.", mistake: "stopped-early", work: [`${T1} × ${num(X)} × ${num(dV)} = ${n4(Q)} J`] },
          ...(m === 1 ? [] : [{ value: Q / c, why: `You divided by the heat for 1 kg, but here there ${m > 1 ? "are" : "is"} ${num(m)} kg.`, mistake: "one-side-only", work: [`${n4(Q)} / ${num(c)} = ${num(Q / c)}`] }]),
          { value: Q / T1 / (m * c), why: "You left the temperature out of the heat.", mistake: "stopped-early", work: [`${num(X)} × ${num(dV)} = ${num(Q / T1)}`, `${num(Q / T1)} / ${num(m * c)} = ${num(Q / T1 / (m * c))}`] },
        ],
        typed: { unit: "degrees", hint: "How much heat would it take in to stay at the same temperature? And what happens if it can't get that heat?" },
        solution: [`First ask how much heat it would need to stay at ${T1} K: ${T1} × ${num(X)} × ${num(dV)} = ${n4(Q)} J.`, "The cylinder is insulated, so this heat can't get in. The liquid has to take it from itself.", `One degree is worth ${num(m)} × ${num(c)} = ${num(m * c)} J.`, `So it cools by ${n4(Q)} / ${num(m * c)} = ${num(cool)} degrees.`],
        sense: "It isn't much, because the pressure of a liquid drops so quickly when it swells. But a good thermometer shows it. A gas would cool much more.",
        // Another way: in small steps, cooling a little after each bit of swelling.
        proof: () => { let t = T1; for (let i = 0; i < 1000; i++) t -= (t * X * dV) / 1000 / (m * c); return T1 - t; },
      });
    },
  },
  {
    id: "rubber", name: "What pulls instead of pushes",
    spot: "A rubber band, a wire or a spring is stretched, let go, heated or cooled, and you're asked for the heat, for the pull, or for which way it moves.",
    teach: [
      "A gas pushes, so it works for you when it gets larger. A band pulls, so it works for you when it gets shorter. Everything is turned around: a band that shrinks is like a gas that swells, and a band you stretch is like a gas you squeeze. A squeezed gas gets warm, and so does a stretched band.",
      "Now some numbers. A band at 300 K pulls with 10 N, and with 10.03 N when it's one degree warmer. Let it shrink by 0.1 m while it's warm, and stretch it back a degree colder. You gain 0.03 × 0.1 = 0.003 J. By Carnot that's 1/300 of the heat that went in while it shrank, so 0.9 J went in. When you stretch it, the same 0.9 J come out.",
      "So the heat is T × (change in the pull per degree) × (change in length). It connects two things that don't seem to have anything to do with each other, what your lip feels and what a weight on the band does when you heat it.",
      "In a metal wire, the pull at a fixed length falls with the temperature, so all the signs are reversed. A wire cools a little when you stretch it, and it gets longer when you heat it.",
    ],
    plan: [
      "Write down how much the pull changes for each degree at a fixed length, with its sign. It's plus for rubber and minus for metal.",
      "Heat given out when it's stretched = T × that rate × the change in length, in kelvins, newtons and meters.",
      "If the result is negative, heat goes in. And if no heat can get in, it cools.",
      "For a hanging weight, a stronger pull lifts it and a weaker pull lets it sink.",
      "Letting go is stretching backward, so all the signs are reversed.",
    ],
    say: {
      ask: "If a rubber band gets warm when you stretch it, why must it pull harder when you heat it?",
      points: ["Send the band through a tiny engine", "It takes in heat when it shrinks warm, and gives it off when it's stretched cold", "A perfect engine must give work, so the warm band has to pull harder than the cold one", "If it didn't, you could carry heat from cold to warm for nothing"],
      model: "Think of the band as an engine. It shrinks while it's warm and takes in heat, and then you stretch it back while it's a bit cooler and it gives heat off. Carnot says that some of the heat must come out as work, and you only have work left over if the warm band pulls harder than the cold one. If nothing were left over, I could run it backward and carry heat from cold to warm for nothing. So if you've felt a band get warm on your lip, you already know that heating it makes it pull harder.",
    },
    step: "The two facts are one",
    before: { lesson: "work", what: "that work is force times distance" },
    make: (r, level): Made | null => {
      const T = r.pick([280, 290, 295, 300, 310]), F = r.pick([2, 4, 5, 6, 8, 10, 12, 15, 20]), rate = round((F / T) * r.pick([0.8, 0.85, 0.9]), 2), cm = r.pick([5, 8, 10, 15, 20, 25, 30]), L = cm / 100;
      const band = r.pick(["A rubber band", "A strip cut from a bicycle tube", "The band of a slingshot", "An exercise band", "A wide rubber ring"]);
      if (level === 1) {
        if (r.chance(0.4)) {
          const metal = r.chance(0.4), what = metal ? r.pick(["steel wire", "copper wire", "piano string of steel"]) : r.pick(["rubber band", "strip of rubber", "loop cut from a bicycle tube"]), weight = r.pick(["a bunch of keys", "a small bucket", "a stone", "a toy", "a bag of marbles"]);
          const kind = r.int(0, 2), hot = r.chance(0.5), up = (hot ? 1 : -1) * (metal ? -1 : 1) > 0;
          if (kind < 2) {
            const right = up ? "It rises a little" : "It sinks a little";
            return {
              question: `${capital(weight)} hangs on a stretched ${what}. You ${hot ? "warm" : "cool"} the ${what} ${hot ? "with a hair dryer" : "with ice water"}. What does the weight do?`,
              right: { text: right, value: right, why: metal ? `At the same length, a metal pulls ${hot ? "less" : "harder"} when it's ${hot ? "warmer" : "colder"}, so the weight ${hot ? "wins" : "loses"}.` : `At the same length, rubber pulls ${hot ? "harder" : "less"} when it's ${hot ? "warmer" : "colder"}, so the weight ${hot ? "loses" : "wins"}.` },
              wrong: [
                { text: up ? "It sinks a little" : "It rises a little", value: up ? "It sinks a little" : "It rises a little", why: metal ? "That's what rubber would do. A metal does the opposite." : `That's what a metal wire would do. Rubber does the opposite: ${hot ? "heat makes it shorter" : "cold makes it slack"}.`, mistake: metal ? "wrong-sign" : "like-metal", work: [metal ? "It behaves like rubber" : `${hot ? "Heated things get longer" : "Cooled things get shorter"}`] },
                { text: "It stays where it is", value: "It stays where it is", why: "The weight hasn't changed, but the pull has. The two only balance again once the length has changed.", mistake: "one-side-only" },
              ],
              solution: [`First think of a fixed length. There, ${metal ? "a metal wire" : "rubber"} pulls ${(metal ? -1 : 1) * (hot ? 1 : -1) > 0 ? "harder" : "less"} when it's ${hot ? "warmer" : "colder"}.`, `The weight pulls as it did before, so the ${what} ${up ? "gets shorter" : "gets longer"} until the two balance again.`, `The weight ${up ? "rises" : "sinks"}.`],
              sense: metal ? "That's why overhead wires hang lower in summer." : "You can try this at home in two minutes. Hold a ruler beside it.",
              proof: () => { const pull = (t: number, x: number) => (metal ? 1000 * (x - 1 - 0.002 * (t - 300)) : (10 * t * (x - 1 / (x * x))) / 300), load = pull(300, metal ? 1.01 : 1.6), at = (t: number) => solve((x) => pull(t, x) - load, 1, 5); return at(hot ? 330 : 275) < at(300) ? "It rises a little" : "It sinks a little"; },
            };
          }
          const stretch = r.chance(0.5), warm = stretch !== metal, text = (w: boolean) => (w ? "It gets a little warmer" : "It gets a little cooler");
          return {
            question: stretch ? `You stretch a ${what} so quickly that no heat can get in or out. What does its temperature do?` : `You let go of a stretched ${what} so quickly that no heat can get in or out. What does its temperature do?`,
            right: { text: text(warm), value: text(warm), why: metal ? "A metal pulls less when it's warm, so by the rule it takes in heat when you stretch it. If none can get in, it cools. Letting go is the reverse." : "Rubber pulls harder when it's warm, so by the rule it gives out heat when you stretch it. If that can't get away, the rubber warms. Letting go is the reverse." },
            wrong: [
              { text: text(!warm), value: text(!warm), why: metal ? "That's what rubber does. In a metal the pull falls with the temperature, so all the signs are reversed." : "Try it with a wide band on your lip. Stretching warms it, and letting go cools it.", mistake: metal ? "wrong-sign" : "squeeze-warms", work: [metal ? "It behaves like rubber" : stretch ? "Squeezing warms, so stretching must cool" : "Stretching cools, so letting go must warm"] },
              { text: "It stays the same, because no heat gets in or out", value: "It stays the same, because no heat gets in or out", why: "Work goes in or out too, and that changes the temperature. A pump gets warm without any flame.", mistake: "energy-is-temperature" },
            ],
            solution: [`At a fixed length ${metal ? "a metal pulls less" : "rubber pulls harder"} when it's warmer, so the rate per degree is ${metal ? "negative" : "positive"}.`, `By the rule, the heat given out when you stretch it is T × rate × change in length. That's ${metal ? "negative, so heat would go in" : "positive, so heat would come out"}.`, `But here no heat can get in or out. So it ${metal ? "cools" : "warms"} when you stretch it, and it ${metal ? "warms" : "cools"} when you let it go.`],
            sense: metal ? "In a wire it's only a small fraction of a degree, so you need a good thermometer to see it." : "It's anything from less than a degree to a few degrees, which is enough for your lip to notice.",
            proof: () => { const change = tinyEngine((t, x) => (metal ? -1000 * (x - 1 - 0.0002 * (t - 300)) : -t * x), 300, 1, stretch ? 1.01 : 0.99); return text(change < 0); },
          };
        }
        const Q = T * rate * L, out = r.chance(0.6);
        return maybeChoice(r, {
          question: `${band} at ${T} K pulls with ${F} N, and ${num(rate)} N harder for each degree. You ${out ? "stretch it" : "let it shrink"} slowly by ${num(L)} m, and it stays at ${T} K. How much heat ${out ? "comes out" : "goes in"}?`,
          right: { value: Q, why: `The heat is T times the change in the pull per degree times the change in length: ${T} × ${num(rate)} × ${num(L)}, about ${num(Q)} J.` },
          wrong: [
            { value: F * L, why: "That's the work, the pull times the change in length. For the heat you need T times the change in the pull per degree.", mistake: "gas-rule", work: [`${F} × ${num(L)} = ${num(F * L)} J`] },
            { value: rate * L, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(rate)} × ${num(L)} = ${num(rate * L)}`] },
            { value: (T - 273) * rate * L, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${num(rate)} × ${num(L)} = ${num((T - 273) * rate * L)} J`] },
          ],
          typed: { unit: "J", hint: "T × change in the pull per degree × change in length." },
          solution: ["The rule of the tiny engine, for a pull and a length: heat = T × (change in the pull per degree) × (change in length).", `${T} × ${num(rate)} × ${num(L)} = ${num(Q)} J.`, out ? "Rubber pulls harder when it's warm, so stretching it brings heat out." : "Letting it shrink is stretching backward, so the heat goes in."],
          sense: `The work is about ${F} × ${num(L)} = ${num(F * L)} J, so the heat is nearly as large as the work.`,
          proof: () => tinyEngine((t, x) => -(F + rate * (t - T) + 20 * x), T, 0, -L),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), Q = r4(T * rate * L), W = F * L;
        if (kind === 0) return maybeChoice(r, {
          question: `${band} at ${T} K pulls with about ${F} N, and ${num(rate)} N harder for each degree. You stretch it slowly by another ${num(L)} m at ${T} K. What percent of your work comes out again as heat?`,
          right: { value: (100 * Q) / W, why: `The heat is ${T} × ${num(rate)} × ${num(L)}, about ${n4(Q)} J, and the work is ${F} × ${num(L)} = ${num(W)} J.` },
          wrong: [
            { value: Q, why: "That's the heat in joules. Now compare it with the work.", mistake: "stopped-early", work: [`${T} × ${num(rate)} × ${num(L)} = ${n4(Q)} J`] },
            { value: 100 - (100 * Q) / W, why: "That's the part of the work that stays in the band.", mistake: "one-side-only", work: [`${num(W)} − ${n4(Q)} = ${num(W - Q)} J`] },
            { value: (100 * rate) / F, why: "You left the temperature out of the heat.", mistake: "stopped-early", work: [`${num(rate)} / ${F} = ${num(rate / F)}`] },
          ],
          typed: { unit: "%", hint: "Find the heat with the rule and the work as pull times length. Then compare the two." },
          solution: [`Heat out: ${T} × ${num(rate)} × ${num(L)} = ${n4(Q)} J.`, `Work in: ${F} × ${num(L)} = ${num(W)} J.`, `${n4(Q)} / ${num(W)} = ${num(Q / W)}, so about ${num((100 * Q) / W)} percent of the work comes out as heat.`],
          sense: "Rubber is almost like a thin gas here. The work hardly changes its energy, because the pull doesn't come from molecules holding on to each other.",
          proof: () => { const heat = tinyEngine((t) => -(F + rate * (t - T)), T, 0, -L), work = area(() => F, 0, L); return (100 * heat) / work; },
        });
        if (kind === 1) {
          const gram = r.pick([1, 2, 3, 4, 5]), c = 1.9, warm = Q / (gram * c);
          if (warm < 0.1 || warm > 6) return null;
          return maybeChoice(r, {
            question: `${band} of ${gram} g at ${T} K pulls ${num(rate)} N harder for each degree. You stretch it by ${num(L)} m so quickly that no heat gets out. It takes 1.9 J to warm 1 g of rubber by one degree. By about how many degrees does it get warmer?`,
            right: { value: warm, why: `If you stretched it slowly, it would give off ${T} × ${num(rate)} × ${num(L)}, about ${n4(Q)} J. Now that stays in and warms ${gram} g.` },
            wrong: [
              { value: Q, why: "That's the heat in joules. Now divide it by the heat for one degree.", mistake: "stopped-early", work: [`${T} × ${num(rate)} × ${num(L)} = ${n4(Q)} J`] },
              { value: 0, why: "You're right that no heat gets in or out. But the heat that would have come out is still inside.", mistake: "energy-is-temperature", work: ["No heat, so no change"] },
              ...(gram === 1 ? [] : [{ value: Q / c, why: `That's for 1 g, but the band has ${gram} g.`, mistake: "one-side-only", work: [`${n4(Q)} / 1.9 = ${num(Q / c)}`] }]),
            ],
            typed: { unit: "degrees", hint: "How much heat would come out if you stretched it slowly? And what does that heat do if it can't get out?" },
            solution: [`If you stretched it slowly, it would give off ${T} × ${num(rate)} × ${num(L)} = ${n4(Q)} J.`, "When you stretch it quickly, this heat has no time to get out. It warms the band itself.", `One degree costs ${gram} × 1.9 = ${num(gram * c)} J.`, `So it gets ${n4(Q)} / ${num(gram * c)} = ${num(warm)} degrees warmer.`],
            sense: warm < 0.4 ? "Your lip can only just notice a few tenths of a degree." : "Your lip can notice a few tenths of a degree, so you'd feel this easily.",
            proof: () => { let t = T; for (let i = 0; i < 1000; i++) t += (t * rate * L) / 1000 / (gram * c); return t - T; },
          });
        }
        const heat = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1.2, 1.5, 2]), per = heat / (T * L);
        // Bands that you can stretch by hand pull with 2 to 25 N.
        if (heat / L < 2 || heat / L > 25) return null;
        return maybeChoice(r, {
          question: `You measure that ${band.toLowerCase().replace(/^the /, "the ")} at ${T} K gives off ${num(heat)} J of heat when you stretch it slowly by ${num(L)} m. If you hold its length fixed, how much does its pull grow for each degree?`,
          right: { value: per, why: `Turn the rule around: ${num(heat)} / (${T} × ${num(L)}) is about ${num(per)} N for each degree.` },
          wrong: [
            { value: heat / L, why: "You left out the temperature. The heat has to be divided by that too.", mistake: "stopped-early", work: [`${num(heat)} / ${num(L)} = ${num(heat / L)}`] },
            { value: heat / ((T - 273) * L), why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${num(heat)} / (${T - 273} × ${num(L)}) = ${num(heat / ((T - 273) * L))}`] },
            { value: (heat * L) / T, why: "You put the length on top. But if a shorter stretch gives the same heat, the rate must be larger, so the length belongs on the bottom.", mistake: "upside-down", work: [`${num(heat)} × ${num(L)} / ${T} = ${num((heat * L) / T)}`] },
          ],
          typed: { unit: "N per degree", hint: "Heat = T × change in the pull per degree × change in length. Which of them don't you know yet?" },
          solution: ["The rule is heat = T × rate × change in length.", `So the rate is ${num(heat)} / (${T} × ${num(L)}).`, `That's ${num(heat)} / ${num(T * L)} = ${num(per)} N for each degree.`],
          sense: "It's positive, so the band pulls harder when it's warm. Your lip could have told you that already.",
          proof: () => solve((x) => tinyEngine((t, y) => -(5 + x * (t - T) + y), T, 0, -L) - heat, 0, 5),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const warmer = r.pick([10, 15, 20, 25, 30, 40]), stiff = r.pick([20, 25, 40, 50, 80, 100]), more = rate * warmer, mm = (1000 * more) / stiff, load = r.pick(F <= 2 ? ["a bunch of keys", "a small toy"] : F <= 6 ? ["a small bag of sand", "a full mug", "a wooden block"] : ["a brick", "a full bottle of water", "a pair of heavy shoes"]);
        if (mm > 40) return null;
        return maybeChoice(r, {
          question: `${capital(load)} hangs on a rubber band. At a fixed length, the band pulls ${num(rate)} N harder for each degree. At a fixed temperature, it pulls ${stiff} N harder for each meter you stretch it. You warm it by ${warmer} degrees. Which way does the weight move, and by how many millimeters? (Answer with the millimeters.)`,
          right: { value: mm, why: `At the old length it would pull ${num(rate)} × ${warmer} = ${num(more)} N harder. It gets shorter until that's gone, and that takes ${num(more)} / ${stiff} = ${num(mm / 1000)} m. The weight rises.` },
          wrong: [
            { value: mm / warmer, why: `That's for one degree, but the band got ${warmer} degrees warmer.`, mistake: "stopped-early", work: [`${num(rate)} / ${stiff} = ${num(rate / stiff)} m`] },
            { value: more, why: "That's the extra pull in newtons. Now ask how much the band must shorten to lose it.", mistake: "stopped-early", work: [`${num(rate)} × ${warmer} = ${num(more)} N`] },
            { value: mm / 1000, why: "That's in meters. The question asks for millimeters.", mistake: "units-slip", work: [`${num(more)} / ${stiff} = ${num(mm / 1000)} m`] },
            { value: more * stiff, why: "You multiplied. But a stiffer band needs to shorten less, so the stiffness belongs on the bottom.", mistake: "upside-down", work: [`${num(more)} × ${stiff} = ${num(more * stiff)}`] },
          ],
          typed: { unit: "mm", hint: "The weight hasn't changed, so in the end the pull must be what it was. The warmth adds some pull, and getting shorter has to take it away again." },
          solution: ["The temperature and the length both change the pull. In the end the pull must equal the weight again, so the two effects have to cancel.", `The warmth adds ${num(rate)} × ${warmer} = ${num(more)} N.`, `Getting shorter takes away ${stiff} N for each meter. To lose ${num(more)} N, it takes ${num(more)} / ${stiff} = ${num(mm / 1000)} m.`, `That's ${num(mm)} mm, and the weight rises.`],
          sense: `${mm < 12 ? "It isn't much, but you can see it with a ruler beside it" : "You can't miss that with a ruler beside it"}. On a metal wire the weight would sink, and by far less.`,
          proof: () => { const pull = (t: number, x: number) => 5 + rate * t + stiff * x; return -1000 * solve((x) => pull(warmer, x) - pull(0, 0), -1, 1); },
        });
      }
      if (kind === 1) {
        // At a fixed length a metal pulls less by E A α for each degree.
        const [metal, E, alpha] = r.pick([["steel", 2e11, 1.2e-5], ["copper", 1.2e11, 1.7e-5], ["aluminum", 7e10, 2.3e-5]] as const), mm2 = r.pick([0.5, 1, 2, 3]), less = round(E * mm2 * 1e-6 * alpha, 2), stretch = r.pick([1, 2, 3, 4, 5]) * 1e-3, heat = T * less * stretch;
        return maybeChoice(r, {
          question: `A long ${metal} wire is held at a fixed length. For each degree it gets warmer, it pulls ${num(less)} N less. At ${T} K you stretch it slowly by ${num(stretch * 1000)} mm, and it stays at that temperature. How much heat goes in?`,
          right: { value: heat, why: `T × rate × change in length is ${T} × (−${num(less)}) × ${num(stretch)}, about −${num(heat)} J given out. The minus means that ${num(heat)} J go in.` },
          wrong: [
            { value: heat * 1000, why: "You put the length in as millimeters. In meters the number is a thousand times smaller.", mistake: "units-slip", work: [`${T} × ${num(less)} × ${num(stretch * 1000)} = ${num(heat * 1000)}`] },
            { value: less * stretch, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(less)} × ${num(stretch)} = ${num(less * stretch)}`] },
            { value: (T - 273) * less * stretch, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${num(less)} × ${num(stretch)} = ${num((T - 273) * less * stretch)} J`] },
          ],
          typed: { unit: "J", hint: "It's the same rule as for rubber, but here the pull falls with the temperature. What does that do to the direction of the heat?" },
          solution: ["The rule is the same for everything that pulls: heat given out = T × (change in the pull per degree) × (change in length).", `Here the pull falls as it gets warmer, so the rate is −${num(less)} N per degree.`, `The heat given out is ${T} × (−${num(less)}) × ${num(stretch)} = −${num(heat)} J.`, `The minus sign says that the heat goes the other way, so ${num(heat)} J go in.`],
          sense: "So a wire gets a tiny bit cooler when you stretch it quickly. Engineers use this with a heat camera to see where a loaded machine part is under strain.",
          proof: () => tinyEngine((t, x) => -(100 - less * (t - T) + 1000 * x), T, 0, stretch),
        });
      }
      // How much of the pull comes from motion and how much from energy.
      const pull = r.pick([5, 8, 10, 12, 20]), rt = round((pull / T) * r.pick([0.75, 0.8, 0.85, 0.9, 1.1]), 2), Lm = r.pick([0.05, 0.1, 0.15, 0.2, 0.3]), Qo = r4(T * rt * Lm), Wk = r4(pull * Lm), grow = Wk - Qo;
      if (Math.abs(grow) < 0.07 * Wk) return null;
      const falls = grow < 0;
      return maybeChoice(r, {
        question: `A band of rubber pulls with ${pull} N at ${T} K, and ${num(rt)} N harder for each degree at a fixed length. You stretch it slowly by ${num(Lm)} m at ${T} K. (Take the pull as steady over this short way.) How much does the energy inside the band ${falls ? "fall" : "grow"}?`,
        right: { value: Math.abs(grow), why: `Your work of ${n4(Wk)} J goes in, and ${T} × ${num(rt)} × ${num(Lm)}, about ${n4(Qo)} J, come out as heat. The energy inside ${falls ? "loses" : "gains"} the difference.` },
        wrong: [
          { value: Wk, why: "That's your work. A large part of it comes out again as heat.", mistake: "one-side-only", work: [`${pull} × ${num(Lm)} = ${n4(Wk)} J`] },
          { value: Qo, why: "That's the heat that comes out. The question is about the energy that's inside.", mistake: "one-side-only", work: [`${T} × ${num(rt)} × ${num(Lm)} = ${n4(Qo)} J`] },
          { value: Wk + Qo, why: "You added the heat, but it goes out of the band when you stretch it.", mistake: "wrong-sign", work: [`${n4(Wk)} + ${n4(Qo)} = ${num(Wk + Qo)} J`] },
        ],
        typed: { unit: "J", hint: "There are two entries, the work you put in and the heat that comes out. How large is each?" },
        solution: [`Work in: ${pull} × ${num(Lm)} = ${n4(Wk)} J.`, `Heat out, by the rule: ${T} × ${num(rt)} × ${num(Lm)} = ${n4(Qo)} J.`, `By the first law, the energy inside changes by ${n4(Wk)} − ${n4(Qo)} = ${num(grow)} J.`, ...(falls ? [`The minus means that it falls by ${num(-grow)} J.`] : [])],
        sense: "It's small beside the work. If the pull went exactly as T, the energy wouldn't change at all, just like in a thin gas. The pull of rubber comes from wriggling chains, not from molecules holding on to each other.",
        proof: () => { const heat = tinyEngine((t) => -(pull + rt * (t - T)), T, 0, -Lm); return Math.abs(area(() => pull, 0, Lm) - heat); },
      });
    },
  },
  {
    id: "pressing", name: "Press, and heat comes out",
    spot: "The pressure on something is raised or lowered, slowly at a steady temperature or all at once, and you know how much it swells per degree. You're asked for a heat or for a change in temperature.",
    teach: [
      "Think of a sponge full of water. Press it and water comes out, let it go and it soaks water up again. Most things do that with heat. If you press them slowly, heat comes out, and if you let them go, heat goes in. And if you press so quickly that the heat has no time to get out, the thing gets warmer.",
      "How much heat is it? With the tiny engine, a ruler is enough to find out. Something that swells a lot when you warm it gives a lot of heat when you press it, and something that hardly swells gives hardly any. The rule is: heat out = T × (swelling per degree) × (rise in pressure).",
      "Try it on a liter of alcohol at 300 K. It swells by 1.1 cm³ for each degree, which is 0.0000011 m³. If you add 100 atmospheres, or 10,000,000 Pa, then 300 × 0.0000011 × 10,000,000 = 3,300 J come out. That's as much heat as you'd get by cooling it by nearly two degrees.",
      "A few things shrink when you warm them, like water just above freezing. For those the swelling per degree is negative and everything is reversed. When you press them they take heat in, or get colder if they can't.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "Squeeze air from 1 to 0.9 of its volume, first slowly, so that its heat can get out, and then quickly, so that it can't. In which case is the air warmer at the end? And what happened to the heat in the other case?",
      saw: "When you squeeze slowly, it stays at 20 °C, because the heat went out through the walls. When you squeeze quickly, it ends up at 33 °C, because the heat stayed in. A liquid does the same, but only by a few tenths of a degree, because it swells so little when it's warmed.",
    },
    plan: [
      "Find the swelling per degree at a fixed pressure, in cubic meters. Does it swell or shrink when you warm it?",
      "Use kelvins and pascals. Add 273 to degrees Celsius, and count 100,000 Pa for each atmosphere.",
      "Heat out = T × swelling per degree × rise in pressure.",
      "If the heat can't get out, divide it by the heat for one degree. That's how much warmer it gets.",
      "If it shrinks when warmed, or if the pressure is lowered, the heat goes the other way.",
    ],
    say: {
      ask: "How can a ruler and a thermometer tell you how much heat comes out when you squeeze something?",
      points: ["With them you can measure how much it swells for each degree", "The tiny engine connects this swelling to the heat of pressing", "The heat is T × swelling per degree × rise in pressure", "If it doesn't swell when you warm it, it gives no heat when you press it"],
      model: "With a ruler and a thermometer I find out how much the thing swells for each degree. Then I imagine it in a tiny engine, where I press it warm and let it go a bit colder. The swelling between those two temperatures times the rise in pressure is the work, and Carnot tells me what share of the heat that is. So the heat is the temperature times the swelling per degree times the rise in pressure, and I never had to measure any heat. Something that doesn't swell at all wouldn't give any.",
    },
    step: "Which way does it flow?",
    make: (r, level): Made | null => {
      // Swelling of one liter for each degree in cm³, and the heat for one degree of that liter.
      const [stuff, swell, C, solid] = r.pick([["alcohol", 1.1, 1900, false], ["olive oil", 0.7, 1800, false], ["water", 0.27, 4200, false], ["mercury", 0.18, 1900, false], ["glycerin", 0.5, 3000, false], ["gasoline", 0.95, 1600, false], ["copper", 0.05, 3400, true], ["aluminum", 0.07, 2400, true], ["lead", 0.087, 1450, true]] as const);
      const T = r.pick(stuff === "water" ? [300] : [280, 290, 295, 300, 310]), liters = r.pick([0.5, 1, 2, 3]), atm = r.pick(solid ? [100, 200, 400, 500, 1000] : [20, 50, 100, 150, 200]), dP = atm * 1e5, per = round(swell * liters, 5), V = per * 1e-6, many = liters > 1 && !solid, size = liters === 1 ? "a liter" : liters === 0.5 ? "half a liter" : `${liters} liters`, some = solid ? `a block of ${stuff} with a volume of ${size}` : `${size} of ${stuff}`, Q = r4(T * V * dP), warm = Q / (C * liters);
      const swells = `${many ? "swell" : "swells"} by ${num(per)} cm³ (${num(V)} m³) for each degree`;
      if (level === 1) {
        if (r.chance(0.3)) {
          const [what, how] = r.pick([["alcohol", "swells"], ["olive oil", "swells"], ["water at 30 °C", "swells"], ["a block of copper", "swells"], ["water at 2 °C", "shrinks"], ["water at 1 °C", "shrinks"], ["water at 3 °C", "shrinks"], ["air", "swells"], ["gasoline", "swells"], ["mercury", "swells"]] as const), press = r.chance(0.6), quick = r.chance(0.5), warmer = (how === "swells") === press, bars = how === "shrinks" ? 10 : 100;
          const text = (w: boolean) => (quick ? (w ? "It gets a little warmer" : "It gets a little colder") : w ? "Heat comes out of it" : "Heat goes into it"), middle = quick ? "Its temperature stays the same" : "No heat flows at all";
          return {
            question: `${capital(what)} ${how} when you warm it. ${quick ? `You suddenly ${press ? `press on it with ${bars} atmospheres` : `take away a pressure of ${bars} atmospheres`}, and no heat can get in or out. What happens to its temperature?` : `You slowly ${press ? "raise" : "lower"} the pressure on it by ${bars} atmospheres and keep its temperature steady. Which way does heat flow?`}`,
            right: { text: text(warmer), value: text(warmer), why: `${how === "swells" ? "If something swells when you warm it, it gives heat out when you press it and takes heat in when you let it go." : "If something shrinks when you warm it, it takes heat in when you press it and gives heat out when you let it go."}${quick ? " If no heat can get in or out, the temperature changes instead." : ""}` },
            wrong: [
              { text: text(!warmer), value: text(!warmer), why: how === "shrinks" ? "That's true for things that swell when you warm them. This water shrinks, so everything is reversed." : press ? "Something that swells when you warm it gives heat out when you press it. It doesn't take any in." : "Letting go is pressing backward, so the heat goes the other way.", mistake: how === "shrinks" && press ? "squeeze-warms" : "wrong-sign", work: [how === "shrinks" ? "It behaves like other things" : "The sign is reversed"] },
              { text: middle, value: middle, why: quick ? "You're right that no heat gets in or out. But you do work on it or it does some, its molecules move closer or farther apart, and that changes the temperature." : "The swelling per degree isn't zero, so some heat has to flow to keep the temperature steady.", mistake: "energy-is-temperature" },
            ],
            solution: [`Ask how the volume changes with temperature. It ${how} when you warm it, so the swelling per degree is ${how === "swells" ? "positive" : "negative"}.`, `Heat out = T × swelling per degree × rise in pressure. Here the pressure ${press ? "rises" : "falls"}.`, `So ${warmer ? "heat comes out" : "heat goes in"}${quick ? `, and if none can, it gets ${warmer ? "warmer" : "colder"}` : ""}.`],
            sense: how === "shrinks" ? "Water below 4 °C is one of the few exceptions." : "Nearly everything behaves like this.",
            proof: () => { const v = (t: number) => 1 + (how === "swells" ? 1e-3 : -1e-3) * (t - 300), out = ((v(300) - v(299.99)) * 300) / 0.01; return text(out * (press ? 1 : -1) > 0); },
          };
        }
        return maybeChoice(r, {
          question: `${capital(some)} at ${T} K ${swells}. You slowly raise the pressure by ${num(atm)} atmospheres (${num(dP)} Pa) and keep the temperature steady. How much heat comes out?`,
          right: { value: Q, why: `The heat is T times the swelling per degree times the rise in pressure: ${T} × ${num(V)} × ${num(dP)}, about ${num(Q)} J.` },
          wrong: [
            { value: V * dP, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(V)} × ${num(dP)} = ${num(V * dP)}`] },
            { value: (T - 273) * V * dP, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${num(V)} × ${num(dP)} = ${num((T - 273) * V * dP)} J`] },
            { value: T * V * atm, why: "You put the pressure in as atmospheres. One of them is 100,000 Pa.", mistake: "units-slip", work: [`${T} × ${num(V)} × ${num(atm)} = ${num(T * V * atm)}`] },
          ],
          typed: { unit: "J", hint: "T × swelling per degree × rise in pressure, in kelvins, cubic meters and pascals." },
          solution: ["It swells when you warm it, so it gives off heat when you press it.", "Heat out = T × (swelling per degree, pressure held) × (rise in pressure).", `${T} × ${num(V)} × ${num(dP)} = ${num(Q)} J.`],
          sense: `If this heat couldn't get out, the ${stuff} would get about ${num(warm, 2)} degrees warmer.`,
          // The same engine, with the pressure to the right and the volume up: the strip is as high as it swells.
          proof: () => tinyEngine((t) => V * (t - T), T, 0, dP),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) return maybeChoice(r, {
          question: `${capital(some)} at ${T} K ${swells}, and it takes ${num(C * liters)} J to warm all of it by one degree. You suddenly press on it with ${num(atm)} atmospheres (${num(dP)} Pa), so quickly that no heat gets out. By about how many degrees does it get warmer?`,
          right: { value: warm, why: `If you pressed slowly, ${T} × ${num(V)} × ${num(dP)}, about ${n4(Q)} J, would come out. Now that stays in, and ${n4(Q)} / ${num(C * liters)} is about ${num(warm)} degrees.` },
          wrong: [
            { value: Q, why: "That's the heat in joules. Now divide it by the heat for one degree.", mistake: "stopped-early", work: [`${T} × ${num(V)} × ${num(dP)} = ${n4(Q)} J`] },
            { value: 0, why: "You're right that no heat gets in or out. But pressing would drive heat out, and if that can't get out, it warms the stuff itself.", mistake: "energy-is-temperature", work: ["No heat, so no change"] },
            { value: ((T - 273) * V * dP) / (C * liters), why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${num(V)} × ${num(dP)} / ${num(C * liters)} = ${num(((T - 273) * V * dP) / (C * liters))}`] },
          ],
          typed: { unit: "degrees", hint: "How much heat would come out if you pressed slowly? And what does that heat do if it can't get out?" },
          solution: [`If you pressed slowly, ${T} × ${num(V)} × ${num(dP)} = ${n4(Q)} J would come out.`, "When you press suddenly, this heat has no time to get out.", `One degree costs ${num(C * liters)} J, so it gets ${n4(Q)} / ${num(C * liters)} = ${num(warm)} degrees warmer.`],
          sense: `Air would get hundreds of degrees hotter under that pressure. A ${solid ? "solid" : "liquid"} hardly gets warmer, because it swells so little when you heat it.`,
          proof: () => { let t = T; for (let i = 0; i < 1000; i++) t += (t * V * dP) / 1000 / (C * liters); return t - T; },
        });
        if (kind === 1) {
          const heat = r.pick([200, 300, 500, 600, 900, 1200, 1500, 2000, 3000]), p2 = r.pick([50, 100, 200, 250]), cm3 = (heat / (T * p2 * 1e5)) * 1e6, new1 = r.pick(["A new oil", "A new brake fluid", "A strange liquid", "A new coolant"]);
          if (cm3 > 1.5 || cm3 < 0.15) return null;
          return maybeChoice(r, {
            question: `A liter of ${new1.replace(/^A /, "a ")} at ${T} K gives off ${num(heat)} J of heat when you slowly raise the pressure by ${p2} atmospheres (${num(p2 * 1e5)} Pa) at a steady temperature. By how many cm³ does it swell if you warm it by one degree in an open vessel?`,
            right: { value: cm3, why: `Turn the rule around: ${num(heat)} / (${T} × ${num(p2 * 1e5)}) is ${num(cm3 * 1e-6)} m³, and a cubic meter has a million cm³.` },
            wrong: [
              { value: cm3 * T, why: "You left out the temperature. The heat has to be divided by that too.", mistake: "stopped-early", work: [`${num(heat)} / ${below(p2 * 1e5)} = ${num(cm3 * T * 1e-6)} m³, or ${num(cm3 * T)} cm³`] },
              { value: cm3 / 1000, why: "That's in liters. The question asks for cm³.", mistake: "units-slip", work: [`${num(cm3 * 1e-6)} m³ = ${num(cm3 / 1000)} liters`] },
              { value: (cm3 * T) / (T - 273), why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${num(heat)} / (${T - 273} × ${num(p2 * 1e5)}) = ${num(((cm3 * T) / (T - 273)) * 1e-6)} m³, or ${num((cm3 * T) / (T - 273))} cm³`] },
            ],
            typed: { unit: "cm³", hint: "Heat = T × swelling per degree × rise in pressure. Which of them don't you know yet?" },
            solution: ["The rule is heat out = T × swelling per degree × rise in pressure.", `So the swelling per degree is ${num(heat)} / (${T} × ${num(p2 * 1e5)}) = ${num(cm3 * 1e-6)} m³.`, `A cubic meter has a million cm³, so that's ${num(cm3)} cm³ for each degree.`],
            sense: "At room temperature, a liter of water swells by about 0.3 cm³ for each degree and a liter of alcohol by about 1.1, so this is a sensible size.",
            proof: () => solve((x) => tinyEngine((t) => x * 1e-6 * (t - T), T, 0, p2 * 1e5) - heat, 0, 100),
          });
        }
        // Water just above freezing: it shrinks when warmed. Only small pressures, for a hundred atmospheres move the odd point from 4 to 2 °C.
        const t0 = r.pick([1, 2, 3] as const), shrink = { 1: 0.05, 2: 0.033, 3: 0.016 }[t0], l = r.pick([1, 2, 5, 10, 20]), a2 = r.pick(t0 === 3 ? [5, 10] : [5, 10, 15, 20]), Tk = t0 + 273, vol = round(shrink * l, 5), heat = r4(Tk * vol * 1e-6 * a2 * 1e5), cools = r.chance(0.6), deg = heat / (4200 * l);
        const x = cools ? deg : heat;
        return maybeChoice(r, {
          question: `${num(l)} ${l === 1 ? "liter" : "liters"} of water at ${t0} °C ${l === 1 ? "shrinks" : "shrink"} by ${num(vol)} cm³ for each degree you warm ${l === 1 ? "it" : "them"}. You raise the pressure by ${a2} atmospheres (${num(a2 * 1e5)} Pa). ${cools ? "You do it so quickly that no heat can get in or out. By how many degrees does the water cool? (It takes 4,200 J to warm 1 liter by one degree.)" : "You do it slowly, at a steady temperature. How much heat goes into the water?"}`,
          right: { value: x, why: `The swelling per degree is −${num(vol)} cm³. So the heat is ${Tk} × ${num(vol * 1e-6)} × ${num(a2 * 1e5)}, about ${n4(heat)} J, and it goes in.${cools ? ` None can get in, so the water cools by ${n4(heat)} / ${num(4200 * l)}.` : ""}` },
          wrong: [
            ...(cools ? [{ value: heat, why: "That's the heat the water would need, in joules. Divide it by the heat for one degree.", mistake: "stopped-early", work: [`${Tk} × ${num(vol * 1e-6)} × ${num(a2 * 1e5)} = ${n4(heat)} J`] }, ...(l === 1 ? [] : [{ value: heat / 4200, why: `That's for one liter, but here there are ${num(l)}.`, mistake: "one-side-only", work: [`${n4(heat)} / 4,200 = ${num(heat / 4200)}`] }])]
              : [{ value: heat / Tk, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(vol * 1e-6)} × ${num(a2 * 1e5)} = ${num(heat / Tk)}`] }]),
            { value: (x * t0) / Tk, why: `You put in ${t0} for T. The rule counts from absolute zero, so it's ${Tk} K.`, mistake: "celsius", work: [`${t0} × ${num(vol * 1e-6)} × ${num(a2 * 1e5)} = ${num((heat * t0) / Tk)} J`, ...(cools ? [`${num((heat * t0) / Tk)} / ${num(4200 * l)} = ${num((x * t0) / Tk)}`] : [])] },
            { value: x * 1e6, why: "You used cm³ as if they were cubic meters.", mistake: "units-slip", work: [`${Tk} × ${num(vol)} × ${num(a2 * 1e5)} = ${num(heat * 1e6)} J`, ...(cools ? [`${num(heat * 1e6)} / ${num(4200 * l)} = ${num(x * 1e6)}`] : [])] },
          ],
          typed: { unit: cools ? "degrees" : "J", hint: "It's the same rule, but the swelling per degree is negative. Watch the kelvins and the cubic meters." },
          solution: ["This water shrinks when you warm it, so the swelling per degree has a minus sign.", `Heat out = T × swelling per degree × rise in pressure = ${Tk} × (−${num(vol * 1e-6)}) × ${below(a2 * 1e5)} = −${n4(heat)} J.`, `The minus sign means that the heat goes in, ${n4(heat)} J of it.`, ...(cools ? [`None can get in, so the water takes it from its own warmth. One degree is worth ${num(4200 * l)} J, so it cools by ${n4(heat)} / ${num(4200 * l)} = ${num(deg)} degrees.`] : [])],
          sense: "The effect is tiny, but it goes the way nobody expects. At about 200 atmospheres the odd shrinking is gone, and beyond that even this water gets warmer when you press harder.",
          proof: () => { const q = tinyEngine((t) => vol * 1e-6 * (t - Tk), Tk, 0, a2 * 1e5); return cools ? q / l / 4200 : q; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // The account of a squeeze: far more heat comes out than work goes in.
        const [name, sw, squash] = r.pick([["water", 0.27, 0.0045], ["alcohol", 1.1, 0.011], ["olive oil", 0.7, 0.006], ["glycerin", 0.5, 0.0023], ["mercury", 0.18, 0.0004]] as const), p = r.pick([50, 100, 200]), t1 = 300, heat = r4(t1 * sw * 1e-6 * p * 1e5), less = round(squash * 1000 * (p / 100), 4), work = r4(0.5 * p * 1e5 * less * 1e-6), fall = heat - work;
        return maybeChoice(r, {
          question: `A liter of ${name} at ${t1} K swells by ${num(sw)} cm³ for each degree. You slowly raise the pressure on it from almost nothing to ${p} atmospheres (${num(p * 1e5)} Pa) at a steady temperature, and it shrinks by ${num(less)} cm³. The average pressure on the way is half of the final one. How much does the energy inside fall?`,
          right: { value: fall, why: `${t1} × ${num(sw * 1e-6)} × ${num(p * 1e5)}, about ${n4(heat)} J, come out as heat. Your squeezing only puts in ${num((p * 1e5) / 2)} × ${num(less * 1e-6)}, about ${n4(work)} J.` },
          wrong: [
            { value: heat, why: "That's the heat that comes out. Your work goes in and makes up for part of it.", mistake: "one-side-only", work: [`${t1} × ${num(sw * 1e-6)} × ${num(p * 1e5)} = ${n4(heat)} J`] },
            { value: work, why: "That's the work you put in. Much more than that goes out as heat.", mistake: "one-side-only", work: [`${num((p * 1e5) / 2)} × ${num(less * 1e-6)} = ${n4(work)} J`] },
            { value: heat + work, why: "You added the work, but it goes in while the heat goes out.", mistake: "wrong-sign", work: [`${n4(heat)} + ${n4(work)} = ${num(heat + work)} J`] },
          ],
          typed: { unit: "J", hint: "There are two entries. The heat that comes out follows from the rule, and the work you put in is the average pressure times the change in volume." },
          solution: [`Heat out: ${t1} × ${num(sw * 1e-6)} × ${num(p * 1e5)} = ${n4(heat)} J.`, `Work in: the average pressure is ${num((p * 1e5) / 2)} Pa, and ${num((p * 1e5) / 2)} × ${num(less * 1e-6)} = ${n4(work)} J.`, `By the first law, ${n4(heat)} − ${n4(work)}, about ${num(fall)} J, more go out than come in. That's how much the energy inside falls.`],
          sense: "It sounds odd that you squeeze something and it ends up with less energy. But the molecules have moved closer together, where they like to be, and the energy this sets free leaves as heat.",
          proof: () => { let U = 0; const n = 2000; for (let i = 0; i < n; i++) { const pr = ((i + 0.5) / n) * p * 1e5; U += (pr * less * 1e-6) / n - (t1 * sw * 1e-6 * p * 1e5) / n; } return -U; },
        });
      }
      if (kind === 1) {
        const km = r.pick([1, 2, 3, 4, 5]), t1 = r.pick([290, 295, 300]), sw = t1 === 300 ? 0.27 : t1 === 295 ? 0.23 : 0.18, dp = km * 1e7, deg = (t1 * sw * 1e-6 * dp) / 4200, lake = r.pick(["A liter of water in a sealed plastic bag", "A thin rubber bag with a liter of water", "A closed bag that holds a liter of water"]);
        return maybeChoice(r, {
          question: `${lake} is at ${t1} K and quickly sinks ${km} km deep into the sea. Each kilometer adds 100 atmospheres (10⁷ Pa). The water swells by ${num(sw)} cm³ for each degree, and it takes 4,200 J to warm it by one degree. (Take both as the same at every depth.) No heat gets through the bag. By about how many degrees does the water get warmer?`,
          right: { value: deg, why: `The pressure rises by ${num(dp)} Pa. If you pressed slowly, ${t1} × ${num(sw * 1e-6)} × ${num(dp)}, about ${num(t1 * sw * 1e-6 * dp)} J, would come out. Here they stay in and warm the liter.` },
          wrong: [
            { value: deg / km, why: `That's for one kilometer, but it sinks ${km}.`, mistake: "stopped-early", work: [`${t1} × ${num(sw * 1e-6)} × 10⁷ / 4,200 = ${num(deg / km)}`] },
            { value: 0, why: "You're right that no heat gets in. But the pressure grows, and the heat it would drive out has to stay in the bag.", mistake: "energy-is-temperature", work: ["No heat, so no change"] },
            { value: (deg * (t1 - 273)) / t1, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${t1 - 273} × ${num(sw * 1e-6)} × ${num(dp)} / 4,200 = ${num((deg * (t1 - 273)) / t1)}`] },
            { value: t1 * sw * 1e-6 * dp, why: "That's the heat in joules. Now divide it by the heat for one degree.", mistake: "stopped-early", work: [`${t1} × ${num(sw * 1e-6)} × ${num(dp)} = ${num(t1 * sw * 1e-6 * dp)} J`] },
          ],
          typed: { unit: "degrees", hint: "How much does the pressure grow in all? How much heat would that drive out, and what does that heat do if it can't get out?" },
          solution: [`${km === 1 ? "One kilometer adds" : `${km} kilometers add`} ${km * 100} atmospheres, and that's ${num(dp)} Pa.`, `At a steady temperature this would drive out ${t1} × ${num(sw * 1e-6)} × ${num(dp)} = ${num(t1 * sw * 1e-6 * dp)} J.`, "The heat can't get out, so it warms the water.", `${num(t1 * sw * 1e-6 * dp)} / 4,200 = ${num(deg)} degrees.`],
          sense: "The same thing happens to deep sea water. It cools a little when it's brought up, and people who measure the temperature of the deep sea have to allow for that.",
          proof: () => { let t = t1; for (let i = 0; i < 1000; i++) t += (t1 * sw * 1e-6 * dp) / 1000 / 4200; return t - t1; },
        });
      }
      // A thin gas: the rule and the first law agree.
      const P0 = r.pick([100000, 200000, 300000]), percent = r.pick([0.5, 1]), l = r.pick([1, 2, 5, 10, 20]), Tg = r.pick([280, 290, 300, 320, 350, 400]), perDeg = round((l * 1000) / Tg), rise = (P0 * percent) / 100, heat = Tg * perDeg * 1e-6 * rise;
      return maybeChoice(r, {
        question: `You press ${percent === 1 ? "1 percent" : "half a percent"} harder on ${num(l)} ${l === 1 ? "liter" : "liters"} of air at ${Tg} K and ${num(P0)} Pa, at a steady temperature. How much heat comes out? (First find the swelling per degree from the gas law.)`,
        right: { value: heat, why: `At a fixed pressure the volume goes as T, so it swells by ${num(l * 1000)}/${Tg}, about ${num(perDeg)} cm³, for each degree. The pressure rises by ${num(rise)} Pa.` },
        wrong: [
          { value: heat * 100 / percent, why: "You used the whole pressure, but only the rise counts.", mistake: "stopped-early", work: [`${Tg} × ${num(perDeg * 1e-6)} × ${num(P0)} = ${num((heat * 100) / percent)} J`] },
          { value: heat / Tg, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(perDeg * 1e-6)} × ${num(rise)} = ${num(heat / Tg)}`] },
          { value: heat * 1000, why: "You used liters as if they were cubic meters.", mistake: "units-slip", work: [`${num(l)} × ${num(rise)} = ${num(l * rise)}`] },
          { value: 0, why: "You're right that the temperature stays the same. But your work goes in, and it has to come out again as heat.", mistake: "energy-is-temperature", work: ["No warming, so no heat"] },
        ],
        typed: { unit: "J", hint: "At a fixed pressure the volume of a gas goes as T. How much is that for one degree? Then use T × swelling per degree × rise in pressure." },
        solution: [`At a fixed pressure the volume of a thin gas goes as T. One degree adds one part in ${Tg}: ${num(l * 1000)} / ${Tg} = ${num(perDeg)} cm³, or ${num(perDeg * 1e-6)} m³.`, `The pressure rises by ${num(percent)} percent of ${num(P0)} Pa, and that's ${num(rise)} Pa.`, `Heat out: ${Tg} × ${num(perDeg * 1e-6)} × ${num(rise)} = ${num(heat)} J.`],
        sense: `Your work is the same size, because the gas gives way by about ${num(percent)} percent of ${num(l * 0.001)} m³ against ${num(P0)} Pa. In a thin gas nothing stays inside.`,
        proof: () => { const V0 = l * 0.001; return area((p) => (P0 * V0) / p, P0, P0 + rise); },
      });
    },
  },
  {
    id: "battery", name: "What the chemicals in a battery give",
    spot: "You're given a voltage and how it changes with the temperature, and you're asked for the heat, for the energy of the chemicals, or for the voltage at another temperature.",
    teach: [
      "You see a friend pay 15 dollars for a meal, so you'd say that 15 dollars came out of her savings. But maybe somebody slipped her a dollar for it, or maybe she also gave the waiter one, and her savings paid 16. It's like that with a battery. You get 1.5 joules of work for each coulomb, so it looks as if the chemicals gave 1.5 joules. But the warmth of the room is a quiet partner that may chip in, or get something.",
      "How much? The tiny engine can tell you. Let a coulomb out at 300 K, and push it back when the battery is a degree colder. If the voltage is 0.0002 V lower then, you gain 0.0002 J. By Carnot this is 1/300 of the heat that came in from the room, so that heat was 0.06 J.",
      "So for each coulomb, the heat from the room is T × (change in the voltage per degree). If the voltage grows with the temperature, the room helps to pay, and the chemicals give less than the voltage says. If it falls, heat goes out into the room, and the chemicals have to give more.",
      "So the account is: chemicals = voltage − T × (change in the voltage per degree). If the voltage falls, the rate is negative, and minus times minus makes a plus.",
    ],
    plan: [
      "Write down the change in the voltage per degree with its sign, plus if it grows and minus if it falls.",
      "Heat from the room, for each coulomb = T × that rate, with T in kelvins.",
      "Chemicals = voltage − that heat.",
      "Check it with the first law: chemicals + heat from the room = work.",
      "For more than one coulomb, multiply at the end. One ampere for one second is one coulomb.",
    ],
    say: {
      ask: "How can you find the energy of a chemical reaction with a voltmeter, without burning anything?",
      points: ["Let the reaction run in a battery", "The voltage tells you the work for each coulomb", "How the voltage changes with temperature tells you the heat that goes in or out", "The work minus the heat that came in is what the chemicals gave"],
      model: "I build a battery in which the reaction runs. Its voltage tells me how much work I get for each coulomb. Then I warm it by a few degrees and see how the voltage changes. That change per degree, times the temperature, is the heat the battery takes from the room. If I subtract it from the work, I have what the chemicals themselves gave up. I didn't need a flame, and voltages can be measured very exactly.",
    },
    step: "What do the chemicals give up?",
    make: (r, level): Made | null => {
      const [kind, Es, rates] = r.pick([["A battery with zinc and copper", [1.1], [-4.5, -4]], ["A lead battery", [2.05, 2.1], [2, 2.5, 3]], ["A battery with silver and zinc", [1.55, 1.6], [-3.4, -3]], ["A rechargeable battery with nickel", [1.3, 1.35], [-4, -5]], ["A small round battery", [1.35, 1.5], [-2, 1, 2]], ["A new battery from a laboratory", [1.2, 1.8, 2.4, 3, 3.6], [-10, -8, -6, -5, 4, 5, 6, 8, 10]]] as const);
      const E = r.pick(Es), rate = round(r.pick(rates) * 1e-4, 3), T = r.pick([280, 290, 298, 300, 310, 320]), heat = round(T * rate, 4), H = E - heat, up = rate > 0, size = plain(Math.abs(rate)), moves = up ? `rises by ${size} V` : `falls by ${size} V`, signed = up ? size : `(−${size})`;
      if (level === 1) {
        const q = r.pick([1, 1, 10, 50, 100, 200, 500, 1000]), askHeat = r.chance(0.65), Q = Math.abs(heat) * q;
        if (askHeat) return maybeChoice(r, {
          question: `${kind} gives ${num(E)} V at ${T} K, and its voltage ${moves} for each degree it gets warmer. How much heat goes ${up ? "from the room into it" : "from it into the room"} while ${q === 1 ? "one coulomb passes" : `${num(q)} coulombs pass`} at that temperature?`,
          right: { value: Q, why: `For each coulomb the heat is T times the change in the voltage per degree: ${T} × ${size} = ${num(Math.abs(heat))} J.${q === 1 ? "" : ` For ${num(q)} coulombs that's ${num(Q)} J.`}` },
          wrong: [
            { value: E * q, why: "That's the work for the lamp or the motor. For the heat, you have to look at how the voltage changes.", mistake: "one-side-only", work: [q === 1 ? `${num(E)} V are ${num(E)} J for a coulomb` : `${num(E)} × ${num(q)} = ${num(E * q)} J`] },
            { value: Math.abs(rate) * q, why: "You left out the temperature.", mistake: "stopped-early", work: [q === 1 ? `${size}` : `${size} × ${num(q)} = ${num(Math.abs(rate) * q)}`] },
            { value: (T - 273) * Math.abs(rate) * q, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${T - 273} × ${size}${q === 1 ? "" : ` × ${num(q)}`} = ${num((T - 273) * Math.abs(rate) * q)} J`] },
            ...(q === 1 ? [] : [{ value: Math.abs(heat), why: `That's for one coulomb, but here ${num(q)} pass.`, mistake: "stopped-early", work: [`${T} × ${size} = ${num(Math.abs(heat))} J`] }]),
          ],
          typed: { unit: "J", hint: "Heat for each coulomb = T × change in the voltage per degree." },
          solution: [`The rule of the tiny engine, for one coulomb: heat from the room = T × (change in the voltage per degree).`, `${T} × ${size} = ${num(Math.abs(heat))} J, and it goes ${up ? "in, because the voltage rises with the temperature" : "out, because the voltage falls with the temperature"}.`, ...(q === 1 ? [] : [`${num(q)} coulombs: ${num(q)} × ${num(Math.abs(heat))} = ${num(Q)} J.`])],
          sense: `The work is ${num(E * q)} J, so the heat is ${num((100 * Math.abs(heat)) / E, 2)} percent of it.`,
          proof: () => Math.abs(tinyEngine((t) => E + rate * (t - T), T, 0, q)),
        });
        if (Math.abs(heat) < 0.075 * E) return null;
        return maybeChoice(r, {
          question: `${kind} gives ${num(E)} V at ${T} K. While one coulomb passes, ${num(Math.abs(heat))} J of heat go ${up ? "from the room into it" : "from it into the room"}, and its temperature stays the same. How much energy do its chemicals give up?`,
          right: { value: H, why: up ? `The room and the chemicals shared the work of ${num(E)} J. The room gave ${num(heat)} J, and the chemicals gave the rest.` : `The chemicals pay for two things, the work of ${num(E)} J and the ${num(-heat)} J of heat.` },
          wrong: [
            { value: E + heat, why: up ? "You added the heat. But the room paid for that part, so the chemicals pay less." : "You subtracted the heat. But it goes out, so the chemicals have to pay for it as well.", mistake: "wrong-sign", work: [`${num(E)} ${up ? "+" : "−"} ${num(Math.abs(heat))} = ${num(E + heat)} J`] },
            { value: Math.abs(heat), why: "That's only the heat. The chemicals pay for most of the work.", mistake: "one-side-only", work: [`${num(Math.abs(heat))} J`] },
            { value: E, why: "That would be right if no heat went in or out.", mistake: "one-side-only", work: [`${num(E)} V are ${num(E)} J for a coulomb`] },
          ],
          typed: { unit: "J", hint: "Write down the account. What comes into the battery, and what goes out?" },
          solution: [`At ${num(E)} V, ${num(E)} J of work go out with each coulomb.`, up ? `${num(heat)} J came in from the room.` : `${num(-heat)} J of heat go out as well.`, `So the chemicals gave ${num(E)} ${up ? "−" : "+"} ${num(Math.abs(heat))} = ${num(H, 4)} J.`],
          sense: up ? "The battery cools the room a little while it works." : "The battery warms the room a little, and it would do that even without any resistance inside.",
          proof: () => solve((x) => x + heat - E, 0, 10),
        });
      }
      if (level === 2) {
        if (Math.abs(heat) < 0.075 * E) return null;
        if (r.chance(0.6)) return maybeChoice(r, {
          question: `${kind} gives ${num(E)} V at ${T} K. As it gets warmer, its voltage ${moves} for each degree. How much energy do its chemicals give up for each coulomb?`,
          right: { value: H, why: `The voltage minus T times the change per degree: ${num(E)} − ${T} × ${signed} = ${num(E)} ${up ? "−" : "+"} ${num(Math.abs(heat))} = ${num(H, 4)} J.` },
          wrong: [
            { value: E + heat, why: up ? "You added the heat. But the room pays for that part, so the chemicals pay less." : "The voltage falls, so the rate has a minus sign. Minus times minus is plus.", mistake: "wrong-sign", work: [`${num(E)} ${up ? "+" : "−"} ${num(Math.abs(heat))} = ${num(E + heat, 4)} J`] },
            { value: E, why: `That's the work for each coulomb. But some heat goes ${up ? "in" : "out"} too, ${num(Math.abs(heat))} J.`, mistake: "one-side-only", work: [`${num(E)} V are ${num(E)} J for a coulomb`] },
            { value: E - (T - 273) * rate, why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${num(E)} − ${T - 273} × ${signed} = ${num(E - (T - 273) * rate, 4)} J`] },
            { value: Math.abs(heat), why: "That's only the heat for each coulomb.", mistake: "stopped-early", work: [`${T} × ${size} = ${num(Math.abs(heat))} J`] },
          ],
          typed: { unit: "J", hint: `Chemicals = voltage − T × (change per degree). Here the change is ${up ? "positive" : "negative"}.` },
          solution: [`Work out: ${num(E)} J for each coulomb.`, `Heat from the room: ${T} × ${signed} = ${num(heat)} J.${up ? "" : " The minus means that heat goes out."}`, `The chemicals pay for what the room doesn't: ${num(E)} − ${up ? num(heat) : `(${num(heat)})`} = ${num(H, 4)} J.`],
          sense: up ? "It's less than the voltage says, because the room helps." : "It's more than the voltage says, because the chemicals pay for the heat as well.",
          proof: () => E - tinyEngine((t) => E + rate * (t - T), T, 0, 1),
        });
        const cool = r.pick([273, 280, 285]), dT = r.pick([20, 40]), E1 = E, E2 = round(E + rate * dT, 6), mean = cool + dT / 2, perDeg = (E2 - E1) / dT, H2 = (E1 + E2) / 2 - mean * perDeg;
        return maybeChoice(r, {
          question: `You measure the voltage of a rechargeable battery at two temperatures and get ${num(E1, 5)} V at ${cool} K and ${num(E2, 5)} V at ${cool + dT} K. How much energy do its chemicals give up for each coulomb, at about ${num(mean)} K?`,
          right: { value: H2, why: `Each degree changes the voltage by ${plain(perDeg)} V. At ${num(mean)} K it's ${num((E1 + E2) / 2, 5)} V, and ${num((E1 + E2) / 2, 5)} − ${num(mean)} × ${up ? num(perDeg) : `(${plain(perDeg)})`} is about ${num(H2, 4)} J.` },
          wrong: [
            { value: (E1 + E2) / 2 + mean * perDeg, why: "You put the heat into the account with the wrong sign.", mistake: "wrong-sign", work: [`${num((E1 + E2) / 2, 5)} ${up ? "+" : "−"} ${num(Math.abs(mean * perDeg))} = ${num((E1 + E2) / 2 + mean * perDeg, 4)} J`] },
            { value: (E1 + E2) / 2, why: "That's the work for each coulomb. But some heat goes in or out too.", mistake: "one-side-only", work: [`${num((E1 + E2) / 2, 5)} V`] },
            { value: (E1 + E2) / 2 - mean * (E2 - E1), why: `${num(Math.abs(E2 - E1))} V is the change for all ${dT} degrees, but the rule needs it for one.`, mistake: "stopped-early", work: [`${num((E1 + E2) / 2, 5)} − ${num(mean)} × ${E2 > E1 ? num(E2 - E1) : `(${num(E2 - E1)})`} = ${num((E1 + E2) / 2 - mean * (E2 - E1))} J`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "J", hint: "First find the change in the voltage for one degree, with its sign. Then use voltage − T × that." },
          solution: [`The voltage changes by ${num(E2, 5)} − ${num(E1, 5)} = ${num(E2 - E1)} V in ${dT} degrees, so by ${plain(perDeg)} V for each degree.`, `Halfway, at ${num(mean)} K, it's ${num((E1 + E2) / 2, 5)} V.`, `Heat from the room: ${num(mean)} × ${up ? num(perDeg) : `(${plain(perDeg)})`} = ${num(mean * perDeg)} J.`, `Chemicals: ${num((E1 + E2) / 2, 5)} − ${up ? num(mean * perDeg) : `(${num(mean * perDeg)})`} = ${num(H2, 4)} J.`],
          sense: "You read a voltmeter twice and a thermometer twice, and now you know the energy of a chemical reaction.",
          // Another way: if the energy of the chemicals is steady, E/T changes only through it.
          proof: () => (E1 / cool - E2 / (cool + dT)) / (1 / cool - 1 / (cool + dT)),
        });
      }
      const kind3 = r.int(0, 2);
      if (kind3 === 0) {
        // The energy of the chemicals is known, and the voltage at one temperature.
        const T1 = r.pick([290, 298, 300]), dT = r.pick([10, 15, 20, 25, 30, 40, 50]), volt = r.pick([1.1, 1.2, 1.3, 1.5, 1.8, 2, 2.4]), diff = r.pick([-0.3, -0.24, -0.18, -0.15, -0.12, 0.09, 0.12, 0.15, 0.18, 0.24]), chem = round(volt - diff, 4), per = r4(Math.abs(diff) / T1), mV = 1000 * per * dT, colder = r.chance(0.4), up2 = diff > 0 !== colder;
        return maybeChoice(r, {
          question: `A battery gives ${num(volt)} V at ${T1} K. If you let its reaction run in an open glass instead, without doing any work, the amount of chemicals for one coulomb gives off ${num(chem)} J of heat. By how many millivolts does the voltage of the battery ${up2 ? "rise" : "fall"} when it gets ${dT} degrees ${colder ? "colder" : "warmer"}?`,
          right: { value: mV, why: `The chemicals give ${num(chem)} J and the work is ${num(volt)} J, so ${num(Math.abs(diff))} J ${diff > 0 ? "come from the room" : "go into the room"}. Divided by ${T1} K, that's ${plain(per)} V for each degree.` },
          wrong: [
            { value: 1000 * per, why: `That's for one degree. Here it's ${dT} degrees.`, mistake: "stopped-early", work: [`${num(Math.abs(diff))} / ${T1} = ${plain(per)} V`] },
            { value: 1000 * Math.abs(diff), why: `${num(Math.abs(diff))} J is the heat for each coulomb. It isn't a change in the voltage yet.`, mistake: "stopped-early", work: [`${num(Math.max(chem, volt))} − ${num(Math.min(chem, volt))} = ${num(Math.abs(diff))}`] },
            { value: (1000 * Math.abs(diff) * dT) / (T1 - 273), why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${num(Math.abs(diff))} / ${T1 - 273} × ${dT} = ${num((Math.abs(diff) * dT) / (T1 - 273))} V`] },
            { value: (1000 * volt * dT) / T1, why: "You made the voltage proportional to the temperature, like the pressure of a gas. That only works for the part that comes from the heat of the room.", mistake: "gas-rule", work: [`${num(volt)} × ${dT} / ${T1} = ${num((volt * dT) / T1)} V`] },
          ],
          typed: { unit: "mV", hint: "How much heat goes in or out for each coulomb? What does that tell you about the change in the voltage per degree?" },
          solution: [`In the open glass, all the energy of the chemicals comes out as heat, so they give ${num(chem)} J for each coulomb.`, `In the battery, ${num(volt)} J come out as work. So the room ${diff > 0 ? "adds" : "gets"} ${num(Math.abs(diff))} J of heat.`, `Heat = T × change per degree, so the voltage ${diff > 0 ? "rises" : "falls"} by ${num(Math.abs(diff))} / ${T1} = ${plain(per)} V for each degree it gets warmer.`, `For ${dT} degrees ${colder ? "colder" : "warmer"} it's ${dT} × ${plain(per)} = ${num(mV / 1000)} V, or ${num(mV)} mV ${up2 ? "more" : "less"}.`],
          sense: "Chemists really do this. They measure the heat in a glass, and then they know how a battery will do in the cold.",
          // Another way: the voltages at all temperatures lie on a line that begins at the energy of the chemicals at zero.
          proof: () => { const at = (t: number) => chem + ((volt - chem) * t) / T1; return 1000 * Math.abs(at(T1 + (colder ? -dT : dT)) - at(T1)); },
        });
      }
      if (kind3 === 1) {
        const amps = r.pick([0.5, 1, 2, 5, 10, 20, 50]), hours = r.pick([0.5, 1, 2, 3]), q = amps * hours * 3600, all = Math.abs(heat) * q;
        return maybeChoice(r, {
          question: `${kind} at ${T} K gives ${num(amps)} ${amps === 1 ? "ampere" : "amperes"} for ${num(hours)} ${hours === 1 ? "hour" : "hours"}. Its voltage ${moves} for each degree it gets warmer. Ignore the heat from its resistance. How many kilojoules of heat does it ${up ? "take from the room" : "give to the room"}?`,
          right: { value: all / 1000, why: `${num(q)} coulombs pass, and ${T} × ${size} = ${num(Math.abs(heat))} J of heat go with each of them.` },
          wrong: [
            { value: (E * q) / 1000, why: "That's the work. For the heat, you have to look at how the voltage changes with the temperature.", mistake: "one-side-only", work: [`${num(E)} × ${num(q)} / 1,000 = ${num((E * q) / 1000)} kJ`] },
            { value: all / 3600 / 1000, why: "You didn't turn the hours into seconds. A coulomb is one ampere for one second.", mistake: "units-slip", work: [`${num(amps)} × ${num(hours)} = ${num(amps * hours)}`, `${num(amps * hours)} × ${num(Math.abs(heat))} / 1,000 = ${num(all / 3600 / 1000)} kJ`] },
            { value: (Math.abs(rate) * q) / 1000, why: "You left out the temperature.", mistake: "stopped-early", work: [`${size} × ${num(q)} / 1,000 = ${num((Math.abs(rate) * q) / 1000)}`] },
          ],
          typed: { unit: "kJ", hint: "How many coulombs pass? And how much heat goes with each of them?" },
          solution: [`Coulombs are amperes times seconds: ${num(amps)} × ${num(hours * 3600)} = ${num(q)}.`, `The heat for each coulomb is ${T} × ${size} = ${num(Math.abs(heat))} J.`, `Together that's ${num(q)} × ${num(Math.abs(heat))} = ${num(all)} J, or ${num(all / 1000)} kJ.`, up ? "The voltage rises with the temperature, so the heat goes from the room into the battery." : "The voltage falls with the temperature, so the heat goes out into the room."],
          sense: `The work in this time is ${num((E * q) / 1000)} kJ, so the heat is ${num((100 * Math.abs(heat)) / E, 2)} percent of it.`,
          proof: () => { let J = 0; const n = 10; for (let i = 0; i < n; i++) J += Math.abs(tinyEngine((t) => E + rate * (t - T), T, 0, q / n)); return J / 1000; },
        });
      }
      const [cell, V, fall] = r.pick([["A perfect fuel cell with hydrogen and oxygen", 1.23, 8.5], ["A fuel cell with methanol", 1.21, 1.4], ["A fuel cell with zinc and air", 1.65, 5.2]] as const), Tc = r.pick([290, 298, 300, 310, 330, 350]), Vt = round(V - fall * 1e-4 * (Tc - 298), 4), out = r4(Tc * fall * 1e-4), chem = r4(Vt + out), eff = (100 * Vt) / chem;
      return maybeChoice(r, {
        question: `${cell} gives ${num(Vt, 4)} V at ${Tc} K, and its voltage falls by ${plain(fall * 1e-4)} V for each degree. What percent of the energy of its fuel becomes electric work?`,
        right: { value: eff, why: `Each coulomb gives ${num(Vt, 4)} J of work, and ${Tc} × ${plain(fall * 1e-4)}, about ${n4(out)} J, go out as heat. The fuel pays for both, ${num(chem, 4)} J.` },
        wrong: [
          { value: 100, why: `Even a perfect cell gives off heat if its voltage falls with the temperature. Here it's ${n4(out)} J for each coulomb.`, mistake: "one-side-only", work: ["All the energy becomes work: 100%"] },
          { value: 100 * (1 - 298 / 1500), why: "That's the limit for an engine that burns the fuel. A cell doesn't turn its fuel into heat first, so Carnot's limit isn't about it.", mistake: "engine-knows-all", work: ["1 − 298/1,500 = 0.801"] },
          { value: 100 - eff, why: "That's the part that goes out as heat.", mistake: "one-side-only", work: [`${n4(out)} / ${num(chem, 4)} = ${num(out / chem)}`] },
          { value: (100 * (Vt - out)) / Vt, why: "You took the heat out of the work. But the fuel paid for it on top of the work.", mistake: "wrong-sign", work: [`(${num(Vt, 4)} − ${n4(out)}) / ${num(Vt, 4)} = ${num((Vt - out) / Vt)}`] },
        ],
        typed: { unit: "%", hint: "How much do the chemicals give up for each coulomb? Then compare the work with that." },
        solution: [`The work for each coulomb is ${num(Vt, 4)} J.`, `The heat given off is ${Tc} × ${plain(fall * 1e-4)} = ${n4(out)} J.`, `The fuel pays for both, and that's ${num(chem, 4)} J.`, `${num(Vt, 4)} / ${num(chem, 4)} = ${num(eff / 100)}, so ${num(eff)} percent.`],
        sense: "No engine that burns the same fuel comes close to that. Real cells do lose some more in their resistance.",
        proof: () => { const lost = tinyEngine((t) => Vt - fall * 1e-4 * (t - Tc), Tc, 0, 1); return 100 / (1 - lost / Vt); },
      });
    },
  },
  {
    id: "open-pot", name: "What the push against the air costs",
    spot: "Something is heated at a steady pressure, in an open pot or under a loose piston, and it swells. Or the question is about H, the enthalpy, or about the two heat capacities of a gas.",
    teach: [
      "You're getting on a crowded train. To fit your bag in, you have to push people aside, and that takes some effort even though it does nothing to the bag. Anything that swells in the open has the same trouble. The air stands all around it and presses on every square meter with 100,000 N, so anything that wants more room has to push that air away.",
      "So the heat you put into an open pot pays for two things. Part of it stays inside as energy, ΔU, and part of it pays for the push, the pressure times the change in volume, P ΔV. In a locked box there's no push, so all of the heat stays inside. That's why it takes more heat to warm a gas by a degree under a loose piston than in a box.",
      "For a mole of any thin gas, the push costs the same 8.31 J for each degree. Air takes 20.8 J in the box and 29.1 J in the open. Divide the two and you get 1.4, the γ from the lesson on gases.",
      "Nearly everything gets heated in the open, so it's convenient to count the push along from the start: H = U + P V. Then the heat at a steady pressure is just the growth of H. It's only bookkeeping, with no new physics in it.",
    ],
    plan: [
      "Is the volume held, or the pressure? In a locked box there's no push.",
      "Cost of the push = pressure × change in volume. For a mole of thin gas that's 8.31 J for each degree.",
      "Heat in = growth of the energy inside + cost of the push.",
      "Tables give H, which has the push in it. To get U, subtract the push.",
      "As a check, if the thing swells, it always takes more heat at a steady pressure than in the box.",
    ],
    say: {
      ask: "Why does it take more heat to warm air under a loose piston than in a locked box?",
      points: ["The energy inside grows by the same amount in both, because it only depends on the temperature", "Under the piston the air also swells", "To swell, it has to push away the outside air, and that's work", "That work has to come in as heat as well"],
      model: "In both cases the air ends up equally warm, so its own energy has grown by the same amount. But under the loose piston it also made more room for itself, and to do that it had to push the outside air away. That push is work, and somebody has to pay for it, so more heat must come in. In the locked box nothing moves, and all the heat stays in the air.",
    },
    step: "Count the push along",
    before: { lesson: "gases", what: "the gas law, and how much energy each kind of molecule takes for a degree" },
    make: (r, level): Made | null => {
      const [gas, Cv] = r.pick([["air", 20.8], ["nitrogen", 20.8], ["oxygen", 21], ["helium", 12.5], ["argon", 12.5], ["carbon dioxide", 28.5], ["neon", 12.5]] as const), n = r.pick([0.5, 1, 2, 3, 4, 5, 10, 40]), dT = r.pick([1, 2, 5, 10, 15, 20, 30, 50]);
      const moles = n === 1 ? "one mole" : n === 0.5 ? "half a mole" : `${n} moles`, degrees = dT === 1 ? "one degree" : `${dT} degrees`;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const box = Cv * n * dT, push = R * n * dT;
          return maybeChoice(r, {
            question: `In a locked box it takes ${num(box)} J to warm ${moles} of ${gas} by ${degrees}. How much does it take under a piston that slides freely? (For each mole and degree, P V grows by 8.31 J.)`,
            right: { value: box + push, why: `The energy inside takes the same ${num(box)} J, and the push against the air costs ${num(n * dT)} × 8.31, about ${num(push)} J more.` },
            wrong: [
              { value: box, why: "That's right for the box. Under the piston the gas swells, and pushing the air away costs something too.", mistake: "held-wrong", work: [`${num(box)} J both times`] },
              { value: push, why: "That's what the push costs. The gas itself has to be warmed as well.", mistake: "one-side-only", work: [`${num(n * dT)} × 8.31 = ${num(push)} J`] },
              { value: box - push, why: "You subtracted the push. But it goes out as work, so more heat has to come in.", mistake: "wrong-sign", work: [`${num(box)} − ${num(push)} = ${num(box - push)} J`] },
            ],
            typed: { unit: "J", hint: "The energy inside grows by the same amount. What else do you have to pay for under the piston?" },
            solution: [`The energy of a thin gas depends only on the temperature, so the gas itself takes ${num(box)} J, just as in the box.`, `Under the piston it swells too. The push costs P ΔV, and that's 8.31 J for each mole and degree: ${num(n * dT)} × 8.31 = ${num(push)} J.`, `Together that's ${num(box)} + ${num(push)}, about ${num(box + push)} J.`],
            sense: `That's ${num(round((box + push) / box))} times as much as in the box, however much gas there is.`,
            // Another way: let it swell slowly against 100,000 Pa and add up the pushes, one after another.
            proof: () => { const P = 1e5, V0 = (n * R * 300) / P, V1 = (n * R * (300 + dT)) / P; return n * Cv * dT + area(() => P, V0, V1); },
          });
        }
        if (kind === 1) {
          // Under a steady pressure the energy inside a thin gas grows by C/R times the push.
          const [thing, times] = r.pick([["A balloon full of air", 2.5], ["The air in a paper bag", 2.5], ["The air under a light piston", 2.5], ["A helium balloon", 1.5], ["The helium under a light piston", 1.5], ["Carbon dioxide in a thin plastic bag", 3.4]] as const), liters = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 4, 5]), push = round(100 * liters), dU = round(times * push, 5);
          return maybeChoice(r, {
            question: `${thing} is heated in the open. The energy inside grows by ${num(dU)} J, and it swells by ${num(liters)} ${liters === 1 ? "liter" : "liters"} (${plain(liters * 0.001)} m³) against the 100,000 Pa of the air. How much heat went in?`,
            right: { value: dU + push, why: `${num(dU)} J stay inside, and the push against the air costs 100,000 × ${plain(liters * 0.001)} = ${num(push)} J.` },
            wrong: [
              { value: dU, why: "That's what stayed inside. The heat also has to pay for the push against the air.", mistake: "one-side-only", work: [`${num(dU)} J`] },
              { value: push, why: "That's what the push costs. Some of the heat stayed inside too.", mistake: "one-side-only", work: [`100,000 × ${plain(liters * 0.001)} = ${num(push)} J`] },
              { value: dU - push, why: "You subtracted the push. But the heat has to pay for it on top.", mistake: "wrong-sign", work: [`${num(dU)} − ${num(push)} = ${num(dU - push)} J`] },
              { value: dU + 100000 * liters, why: "You used liters as if they were cubic meters. A liter is only a thousandth of one.", mistake: "units-slip", work: [`100,000 × ${num(liters)} = ${num(100000 * liters)} J`, `${num(dU)} + ${num(100000 * liters)} = ${num(dU + 100000 * liters)} J`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "J", hint: "The heat pays for two things, what stays inside and the push." },
            solution: ["At a steady pressure, the heat pays for two things.", `${num(dU)} J of it stay inside.`, `The push costs the pressure times the change in volume: 100,000 × ${plain(liters * 0.001)} = ${num(push)} J.`, `Together that's ${num(dU)} + ${num(push)} = ${num(dU + push)} J.`],
            sense: "This sum is how much H, the enthalpy, has grown.",
            proof: () => { let spent = 0; const P = 1e5, before = 0 + P * 0.01, after = dU + P * (0.01 + liters * 0.001); for (let i = 0; i < 100; i++) spent += (after - before) / 100; return spent; },
          });
        }
        const open = Cv + R, amount = n * dT, Qo = round(open * amount, 4);
        return maybeChoice(r, {
          question: `Under a loose piston it takes ${num(Qo)} J to warm ${moles} of ${gas} by ${degrees}. How much of that heat goes into pushing the outside air away? (For each mole and degree, P V grows by 8.31 J.)`,
          right: { value: R * amount, why: `P is steady, so the push costs exactly the growth of P V: ${num(amount)} × 8.31 = ${num(R * amount)} J.` },
          wrong: [
            { value: Qo - R * amount, why: "That's the part that stays in the gas and makes it warmer.", mistake: "one-side-only", work: [`${num(Qo)} − ${num(R * amount)} = ${num(Qo - R * amount)} J`] },
            { value: Qo, why: "That's all the heat, but most of it stays in the gas.", mistake: "one-side-only", work: [`${num(Qo)} J`] },
            ...(amount === 1 ? [] : [{ value: R, why: `That's for one mole and one degree. Here it's ${num(amount)} times as much.`, mistake: "stopped-early", work: ["8.31 J"] }]),
            { value: 0, why: "That's right for a locked box, but here the piston moves.", mistake: "held-wrong", work: ["No work: 0 J"] },
          ],
          typed: { unit: "J", hint: "The push costs P ΔV. How much does P V grow for each mole and degree?" },
          solution: ["At a steady pressure, the push costs P times the change in V, and that's the change in P V.", "For each mole and degree, P V grows by 8.31 J.", `${n === 1 || dT === 1 ? `${num(amount)} × 8.31` : `${num(n)} × ${dT} × 8.31`} = ${num(R * amount)} J.`],
          sense: `The push takes ${num(R / open, 2)} of the heat, and that's the same for any amount of this gas.`,
          proof: () => { const P = 2e5, V0 = (n * R * 290) / P; let W = 0; for (let i = 0; i < 1000; i++) { const t = 290 + (dT * i) / 1000, v = (n * R * t) / P, w = (n * R * (t + dT / 1000)) / P; W += P * (w - v); } return V0 > 0 ? W : NaN; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          // Boiling: what of the latent heat is only the push? Volumes of the vapor of 1 kg at 1 atmosphere.
          const [name, L, dV] = r.pick([["water", 2260, 1.67], ["alcohol", 846, 0.61], ["ammonia", 1370, 1.12], ["liquid nitrogen", 199, 0.216], ["acetone", 518, 0.45], ["benzene", 394, 0.36], ["ether", 360, 0.32]] as const), m = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 5]), H = L * m, push = r4(101.3 * dV * m), inside = r.chance(0.5), ans = inside ? H - push : (100 * push) / H;
          return maybeChoice(r, {
            question: `To boil away ${num(m)} kg of ${name} in an open pot takes ${num(H)} kJ. As it turns to vapor, it swells by ${num(dV * m)} m³ against the 101,300 Pa of the air. ${inside ? "By how many kilojoules does the energy inside grow?" : "What percent of the heat goes into pushing the air away?"}`,
            right: { value: ans, why: `The push costs 101,300 × ${num(dV * m)} J, about ${n4(push)} kJ. ${inside ? `The rest of the ${num(H)} kJ stays inside.` : `Out of ${num(H)} kJ, that's ${num(ans)} percent.`}` },
            wrong: inside ? [
              { value: H, why: "That's the heat, which is the growth of H. Part of it went into the push.", mistake: "one-side-only", work: [`${num(H)} kJ`] },
              { value: push, why: "That's what the push costs. The rest stays inside.", mistake: "one-side-only", work: [`101,300 × ${num(dV * m)} = ${n4(push * 1000)} J`] },
              { value: H + push, why: "You added the push. But it was paid for out of the heat, so less stays inside.", mistake: "wrong-sign", work: [`${num(H)} + ${n4(push)} = ${num(H + push, 5)} kJ`] },
            ] : [
              { value: 100 - ans, why: "That's the part that stays inside.", mistake: "one-side-only", work: [`100 − ${num(ans)} = ${num(100 - ans)}`] },
              { value: push, why: "That's the push in kilojoules. Now compare it with all the heat.", mistake: "stopped-early", work: [`101,300 × ${num(dV * m)} = ${n4(push * 1000)} J`] },
              { value: ans * 1000, why: "You had the push in joules but the heat in kilojoules.", mistake: "units-slip", work: [`${n4(push * 1000)} / ${num(H)} = ${num((push * 1000) / H)}`, `${num((push * 1000) / H)} × 100 = ${num(ans * 1000)} percent`] },
            ],
            typed: { unit: inside ? "kJ" : "%", hint: "The push costs the pressure times the change in volume. Watch the kilojoules." },
            solution: [`The vapor has to make room for itself. That costs 101,300 × ${num(dV * m)} = ${n4(push * 1000)} J, or ${n4(push)} kJ.`, `The heat was ${num(H)} kJ.`, inside ? `So ${num(H)} − ${n4(push)}, about ${num(ans)} kJ, stay inside. That's what it took to tear the molecules away from each other.` : `${n4(push)} / ${num(H)} = ${num(ans / 100)}, so about ${num(ans)} percent.`],
            sense: "Most of the heat goes into tearing the molecules apart, and only a small part into the push.",
            // Another way: the vapor is a thin gas, and the push goes on for as long as the volume grows.
            proof: () => { const W = area(() => 101300, 0, dV * m) / 1000; return inside ? H - W : 100 * (W / H); },
          });
        }
        if (kind === 1) {
          const cv = r.pick([12.5, 20.8, 24.9, 28.5, 33.3]), cp = round(cv + R, 3), askCv = r.chance(0.5), g = cp / cv;
          return maybeChoice(r, {
            question: askCv ? `Under a loose piston, a mole of an unknown thin gas takes ${num(cp)} J for each degree. How many joules does it take in a locked box?` : `Under a loose piston, a mole of an unknown thin gas takes ${num(cp)} J for each degree. What's its γ, the heat in the open divided by the heat in the box?`,
            right: { value: askCv ? cv : g, why: `The push costs 8.31 J for each mole and degree, so in the box it takes ${num(cp)} − 8.31, about ${num(cv)} J.${askCv ? "" : ` And ${num(cp)} / ${num(cv)} is ${num(g)}.`}` },
            wrong: askCv ? [
              { value: cp + R, why: "You added the push. But there's no push in the box, so it takes less there.", mistake: "wrong-sign", work: [`${num(cp)} + 8.31 = ${num(cp + R)} J`] },
              { value: cp, why: "It's the same degree, but in the open you pay for the push as well.", mistake: "held-wrong", work: [`${num(cp)} J both times`] },
              { value: R, why: "That's only the push.", mistake: "one-side-only", work: ["8.31 J"] },
            ] : [
              { value: 1 / g, why: "You turned the fraction upside down. It takes more heat in the open, so γ is above 1.", mistake: "upside-down", work: [`${num(cv)} / ${num(cp)} = ${num(1 / g)}`] },
              { value: cp / R, why: "You divided by what the push costs. The heat in the box belongs on the bottom.", mistake: "one-side-only", work: [`${num(cp)} / 8.31 = ${num(cp / R)}`] },
              { value: (cp + R) / cp, why: "You took the open pot for the box, and then added the push once more.", mistake: "held-wrong", work: [`(${num(cp)} + 8.31) / ${num(cp)} = ${num((cp + R) / cp)}`] },
            ],
            typed: { unit: askCv ? "J" : "", hint: "How much of the heat goes into the push? The rest is what the gas takes in the box." },
            solution: ["Under the piston the heat pays for two things, the warmer gas and the push against the air.", "For each mole and degree, the push costs 8.31 J.", `So in the box it takes ${num(cp)} − 8.31 = ${num(cv)} J.`, ...(askCv ? [] : [`γ = ${num(cp)} / ${num(cv)} = ${num(g)}.`])],
            sense: cv < 13 ? "That's the number for single atoms, like helium." : cv < 21 ? "That's the number for pairs of atoms, like the ones in air." : "That's more than for pairs of atoms, so its molecules must be larger, with more ways to move.",
            proof: () => { const box = solve((x) => x + area(() => 1e5, (R * 300) / 1e5, (R * 301) / 1e5) - cp, 1, 100); return askCv ? box : cp / box; },
          });
        }
        // Heat into a gas under a piston: how warm does it get?
        const Q = 100 * r.int(3, 60), n2 = r.pick([1, 2, 3, 5]), cpT = round(Cv + R, 4), up = Q / (n2 * cpT);
        if (up < 5 || up > 200) return null;
        return maybeChoice(r, {
          question: `${capital(n2 === 1 ? "one mole" : `${n2} moles`)} of ${gas} ${n2 === 1 ? "is" : "are"} under a piston that slides freely, and ${num(Q)} J of heat go in. In a locked box a mole takes ${num(Cv)} J for each degree, and the push costs 8.31 J for each mole and degree. By how many degrees does the gas get warmer?`,
          right: { value: up, why: `Under the piston, a mole takes ${num(Cv)} + 8.31 = ${num(cpT, 4)} J for each degree. So ${num(Q)} J are enough for ${num(Q)} / ${num(n2 * cpT, 4)}, about ${num(up)} degrees.` },
          wrong: [
            { value: Q / (n2 * Cv), why: "That's right for a locked box. Under the piston, part of the heat goes into the push.", mistake: "held-wrong", work: [`${num(Q)} / ${num(n2 * Cv)} = ${num(Q / (n2 * Cv))}`] },
            { value: Q / (n2 * R), why: "You only counted the push, but the gas itself takes most of the heat.", mistake: "one-side-only", work: [`${num(Q)} / ${num(n2 * R)} = ${num(Q / (n2 * R))}`] },
            ...(n2 === 1 ? [] : [{ value: Q / cpT, why: `That's for one mole, but here there are ${n2}.`, mistake: "stopped-early", work: [`${num(Q)} / ${num(cpT, 4)} = ${num(Q / cpT)}`] }]),
            { value: Q / (n2 * (Cv - R)), why: "You subtracted the push. But the heat has to pay for it on top.", mistake: "wrong-sign", work: [`${num(Cv)} − 8.31 = ${num(Cv - R)}`, `${num(Q)} / ${num(n2 * (Cv - R), 4)} = ${num(Q / (n2 * (Cv - R)))}`] },
          ],
          typed: { unit: "degrees", hint: "How much heat does one degree cost here, including the push?" },
          solution: [`For each degree a mole takes ${num(Cv)} J for itself and 8.31 J for the push, so ${num(cpT, 4)} J together.`, `For ${n2 === 1 ? "one mole" : `${n2} moles`} that's ${num(n2 * cpT, 4)} J.`, `${num(Q)} / ${num(n2 * cpT, 4)} = ${num(up)} degrees.`],
          sense: `In a locked box the same heat would warm it by ${num(Q / (n2 * Cv))} degrees.`,
          proof: () => { let t = 300, left = Q; const P = 1e5, bit = 0.01; while (left > 0) { left -= n2 * Cv * bit + P * ((n2 * R * (t + bit)) / P - (n2 * R * t) / P); t += bit; } return t - 300; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // Mayer's way: what is a calorie worth?
        const [g1, a, b] = r.pick([["air", 4.97, 6.96], ["helium", 2.98, 4.97], ["hydrogen", 4.88, 6.87], ["nitrogen", 4.97, 6.96], ["carbon dioxide", 6.8, 8.79]] as const), [cube, T0] = r.pick([[0.0224, 273], [0.0245, 298], [0.025, 304]] as const), per = round(cube / T0, 3), P = 101300, J = r4(P * per), cal = round(b - a, 3), worth = J / cal;
        return maybeChoice(r, {
          question: `Do what Mayer did in 1842. To warm a mole of ${g1} by one degree takes ${num(a)} calories in a locked box and ${num(b)} calories under a loose piston. Under the piston it swells by ${num(per)} m³ for that degree, against 101,300 Pa. How many joules is one calorie worth?`,
          right: { value: worth, why: `The extra ${num(b)} − ${num(a)} = ${num(cal)} calories pay for the push, and that's 101,300 × ${num(per)}, about ${n4(J)} J.` },
          wrong: [
            { value: J / b, why: "You compared the push with all the heat, but only the extra heat pays for it.", mistake: "one-side-only", work: [`${n4(J)} / ${num(b)} = ${num(J / b)}`] },
            { value: J, why: `That's the push in joules. It's worth ${num(cal)} calories, not one.`, mistake: "stopped-early", work: [`101,300 × ${num(per)} = ${n4(J)} J`] },
            { value: cal / J, why: "You turned the fraction upside down. That's how many calories a joule is worth.", mistake: "upside-down", work: [`${num(cal)} / ${n4(J)} = ${num(cal / J)}`] },
            { value: J / a, why: "You divided by the heat in the box, but in the box nothing gets pushed.", mistake: "held-wrong", work: [`${n4(J)} / ${num(a)} = ${num(J / a)}`] },
          ],
          typed: { unit: "J", hint: "Which calories pay for the push? And how big is the push in joules?" },
          solution: ["The gas itself takes the same heat both times, because its energy depends only on the temperature.", `So the extra ${num(b)} − ${num(a)} = ${num(cal)} calories pay for the push.`, `The push is the pressure times the change in volume: 101,300 × ${num(per)} = ${n4(J)} J.`, `${num(cal)} calories are ${n4(J)} J, so one calorie is ${n4(J)} / ${num(cal)} = ${num(worth)} J.`],
          sense: "Joule got the same number with falling weights and a paddle, about 4.2 J. When two such different ways agree, heat has to be energy.",
          proof: () => solve((x) => b * x - a * x - area(() => P, cube, cube + per), 0, 100),
        });
      }
      if (kind === 1) {
        // What part of the heat becomes work under a loose piston?
        const [kindOf, half] = r.pick([["single atoms, such as helium", 3], ["pairs of atoms, such as air", 5], ["bent molecules, such as steam far above its boiling point", 6]] as const), W = r.pick([100, 200, 300, 500, 800, 1000, 1500]), Q = (W * (half + 2)) / 2;
        const ask = r.chance(0.5);
        return maybeChoice(r, {
          question: ask ? `A gas of ${kindOf}, has the energy ${half}/2 N k T inside. It swells at a steady pressure while you heat it, and does ${num(W)} J of work on the piston. How much heat went in?` : `A gas of ${kindOf}, has the energy ${half}/2 N k T inside. You heat it under a loose piston with ${num(Q)} J. How much work does it do on the piston?`,
          right: { value: ask ? Q : W, why: `The push is N k ΔT, and the energy inside grows by ${half}/2 of that, so the heat is ${num((half + 2) / 2)} times the work.` },
          wrong: ask ? [
            { value: W, why: "That would be right at a steady temperature. But here the gas gets warmer too, and the heat has to pay for that.", mistake: "held-wrong", work: [`${num(W)} J of work, ${num(W)} J of heat`] },
            { value: (W * half) / 2, why: "That's what stays inside. The heat has to pay for the work as well.", mistake: "one-side-only", work: [`${num(half / 2)} × ${num(W)} = ${num((W * half) / 2)} J`] },
            { value: W / (half / 2), why: "You turned the fraction upside down. The energy inside grows by more than the work.", mistake: "upside-down", work: [`${num(W)} / ${num(half / 2)} = ${num(W / (half / 2))} J`] },
          ] : [
            { value: Q, why: "Most of the heat stays in the gas and makes it warmer.", mistake: "one-side-only", work: [`${num(Q)} J`] },
            { value: Q - W, why: "That's what stays inside.", mistake: "one-side-only", work: [`${num(Q)} − ${num(W)} = ${num(Q - W)} J`] },
            { value: Q / (half / 2), why: `The heat isn't ${num(half / 2)} times the work. The work itself comes on top.`, mistake: "one-side-only", work: [`${num(Q)} / ${num(half / 2)} = ${num(Q / (half / 2))} J`] },
          ],
          typed: { unit: "J", hint: "Call the push N k ΔT. How many times that does the energy inside grow?" },
          solution: ["At a steady pressure the push costs P ΔV, and by the gas law that's N k ΔT. Let's call that one piece.", `The energy inside grows by ${half}/2 N k ΔT, so that's ${num(half / 2)} pieces.`, `Heat = ${num(half / 2)} + 1 = ${num((half + 2) / 2)} pieces.`, ask ? `One piece is ${num(W)} J, so the heat is ${num((half + 2) / 2)} × ${num(W)} = ${num(Q)} J.` : `One piece is ${num(Q)} / ${num((half + 2) / 2)} = ${num(W)} J, and that's the work.`],
          sense: `So ${num(200 / (half + 2))} percent of the heat becomes work here, whatever the pressure and the volume.`,
          proof: () => { const run = (heat: number) => { let t = 300, w = 0, q = 0; const bit = 0.02; while (q < heat) { w += R * bit; q += (half / 2) * R * bit + R * bit; t += bit; } return t > 0 ? w : NaN; }; return ask ? solve((x) => run(x) - W, W, 6 * W) : run(Q); },
        });
      }
      // A reaction that sets gas free: from H to U.
      const [reaction, dH, gasMoles] = r.pick([["Burning a mole of carbon to carbon monoxide", -110.5, 0.5], ["Making a mole of quicklime from limestone, which sets carbon dioxide free,", 178, 1], ["Dissolving a mole of zinc in acid, which sets hydrogen free,", -153, 1], ["Making two moles of ammonia out of 4 moles of nitrogen and hydrogen", -92, -2], ["Splitting a mole of liquid water into hydrogen and oxygen", 286, 1.5], ["Burning two moles of hydrogen with one mole of oxygen to steam", -484, -1]] as const), Tr = r.pick([298, 300, 400, 500]), pv = r4((gasMoles * R * Tr) / 1000), dU = dH - pv;
      if (reaction.includes("liquid water") && Tr > 340 || reaction.includes("acid") && Tr > 340) return null;
      if (Math.abs(pv) < 0.1) return null;
      const change = `${gasMoles > 0 ? "+" : "−"}${num(Math.abs(gasMoles))} mole${Math.abs(gasMoles) > 1 ? "s" : ""}`, ofPush = r.chance(0.5) || Math.abs(pv / dH) < 0.065;
      return maybeChoice(r, {
        question: ofPush
          ? `${reaction} at ${Tr} K changes the number of gas molecules by ${change}. By how many kilojoules do ΔH and ΔU differ at a steady pressure? (For a gas, P V is 8.31 J for each mole and kelvin.)`
          : `In a table you find: ${reaction.charAt(0).toLowerCase()}${reaction.slice(1)} has ΔH = ${num(dH)} kJ at ${Tr} K. The number of gas molecules changes by ${change}. What is ΔU, in kilojoules?`,
        right: { value: ofPush ? Math.abs(pv) : dU, why: `P V changes by ${num(gasMoles)} × 8.31 × ${Tr} J, about ${n4(pv)} kJ.${ofPush ? " That's the push, the only difference between the two." : ` And ΔU is ΔH minus that: ${num(dH)} ${pv > 0 ? "−" : "+"} ${n4(Math.abs(pv))}, about ${num(dU, 4)} kJ.`}` },
        wrong: ofPush ? [
          { value: Math.abs(pv) * 1000, why: "That's in joules. The question asks for kilojoules.", mistake: "units-slip", work: [`${num(Math.abs(gasMoles))} × 8.31 × ${Tr} = ${num(Math.abs(pv) * 1000)}`] },
          { value: (Math.abs(gasMoles) * R * (Tr - 273)) / 1000, why: "You used degrees Celsius, but the gas law counts from absolute zero.", mistake: "celsius", work: [`${num(Math.abs(gasMoles))} × 8.31 × ${Tr - 273} = ${num(Math.abs(gasMoles) * R * (Tr - 273))} J`] },
          { value: (1.5 * Math.abs(gasMoles) * R * Tr) / 1000, why: "That's the energy of motion of a gas like this. The push is N k T, without the 3/2.", mistake: "one-side-only", work: [`3/2 × ${num(Math.abs(gasMoles))} × 8.31 × ${Tr} = ${num(1.5 * Math.abs(gasMoles) * R * Tr)} J`] },
        ] : [
          { value: dH + pv, why: "You put the push in with the wrong sign. H is U and the push together, so U is H without the push.", mistake: "wrong-sign", work: [`${num(dH)} ${pv > 0 ? "+" : "−"} ${n4(Math.abs(pv))} = ${num(dH + pv, 4)}`] },
          { value: dH, why: "They'd only be equal if nothing had to be pushed.", mistake: "one-side-only", work: [`${num(dH)} kJ`] },
          { value: dH - pv * 1000, why: "You put the push in as joules, but ΔH is in kilojoules.", mistake: "units-slip", work: [`${num(dH)} ${pv > 0 ? "−" : "+"} ${num(Math.abs(pv) * 1000)}`] },
        ],
        typed: { unit: "kJ", hint: "H = U + P V. How much does P V change when the number of gas molecules changes?" },
        solution: ["H = U + P V, so the two differ by the change in P V.", `Solids and liquids take up hardly any room, so only the gas counts. For the gas, P V = N k T, and N changes by ${change}.`, `The change in P V is ${num(gasMoles)} × 8.31 × ${Tr} = ${num(pv * 1000)} J, or ${n4(pv)} kJ.`, ...(ofPush ? [] : [`ΔU = ΔH − that = ${num(dH)} ${pv > 0 ? "−" : "+"} ${n4(Math.abs(pv))} = ${num(dU, 4)} kJ.`])],
        sense: gasMoles > 0 ? "The new gas has to push the air away, so ΔH is larger than ΔU." : "Some gas disappears, so the outside air pushes in and does work. That makes ΔH smaller than ΔU.",
        proof: () => { const P = 1e5, v = (moles2: number) => (moles2 * R * Tr) / P, W = area(() => P, v(5), v(5 + gasMoles)) / 1000; return ofPush ? Math.abs(W) : dH - W; },
      });
    },
  },
  {
    id: "boiling-line", name: "Pressure moves the boiling point",
    spot: "Something boils or melts under a different pressure than usual, like on a mountain, in a pressure cooker, deep under water or under a blade. Or you're given a latent heat and a change in volume.",
    teach: [
      "Imagine a bubble deep in a pot of water. The air presses on the water, and the water presses on the bubble from all sides. Only the steam inside holds the bubble open, and if it pushes less hard than the air, the bubble gets crushed right away. So water boils when its steam gets as strong as the pressure outside. If you press harder on the water, it has to get hotter first.",
      "How much hotter? Run the tiny engine on a kilogram of boiling water. It takes in the latent heat L and swells by the change in volume, and the strip on the graph is as high as the pressure the steam gains per degree. Carnot does the rest: pressure per degree = L / (T × change in volume).",
      "For water at 373 K, that's 2,260,000 / (373 × 1.67), about 3,600 Pa for each degree. The air has about 100,000 Pa, so if you change the pressure by a tenth, the boiling point moves by about 3 degrees.",
      "It works for melting too. Most things swell when they melt, so pressure raises their melting point. But ice shrinks when it melts. Its change in volume is negative, so pressure lowers the melting point, though it takes 130 atmospheres to do that by one degree.",
    ],
    see: {
      demo: { plot: "vaporcurve" },
      guess: "At 1 bar water boils at 100 °C. If you turn the pressure up to 2 bar, will it boil at 200 °C, because the pressure has doubled? Then try turning it down to 0.7 bar.",
      saw: "At 2 bar it's only 120 °C, because steam gets stronger very quickly as it gets hotter. At 0.7 bar, as on a 3 km mountain, it's 90 °C.",
    },
    plan: [
      "Is it boiling or melting? Write down L, T in kelvins, and the change in volume with its sign.",
      "Pressure per degree = L / (T × change in volume).",
      "For a small change, divide: degrees = change in pressure / pressure per degree.",
      "For a large change, use the whole curve: P = P₀ × e^((L/R) (1/T₀ − 1/T)), with L for one mole.",
      "Check the direction. More pressure favors the form that takes up less room.",
    ],
    say: {
      ask: "Why do noodles take longer on a high mountain, even though the water boils there just as wildly?",
      points: ["There's less air pressing on the water up there", "So the steam bubbles can hold themselves open at a lower temperature", "The water boils before it gets to 100 °C, and after that it doesn't get any hotter", "Cooler water cooks more slowly"],
      model: "On the mountain there's less air pressing on the water. So weaker steam is enough to hold a bubble open, and the water boils at maybe 90 °C. After that it doesn't get any hotter, however big the flame is, because all the heat goes into making steam. Noodles don't care about bubbles, only about the temperature, and at 90 °C they cook more slowly.",
    },
    step: "An engine that boils",
    before: { lesson: "evaporation-and-reactions", what: "why the pressure of a vapor depends only on the temperature, and why it climbs like an exponential" },
    make: (r, level): Made | null => {
      // For 1 kg: boiling point at 1 atmosphere in K, latent heat in J, change of volume in m³.
      const [stuff, Tb, L, dV] = r.pick([["water", 373, 2.26e6, 1.67], ["alcohol", 351, 846000, 0.61], ["acetone", 329, 518000, 0.45], ["benzene", 353, 394000, 0.36], ["ether", 308, 360000, 0.32], ["liquid ammonia", 240, 1.37e6, 1.12], ["liquid nitrogen", 77, 199000, 0.216], ["liquid oxygen", 90, 213000, 0.224], ["propane", 231, 426000, 0.41]] as const);
      const per = L / (Tb * dV);
      if (level === 1) {
        if (r.chance(0.35)) {
          const [place, more] = r.pick([["on a 3,000-meter mountain", false], ["in a pressure cooker", true], ["in a town high up in the Andes", false], ["under a glass bell while the air is being pumped out", false], ["in a camp 2,000 meters up", false], ["in a closed boiler at 5 atmospheres", true], ["in a pot with a heavy valve that only lets steam out at 2 atmospheres", true], ["in an airplane cabin with less pressure than on the ground", false]] as const), what = r.pick(["Water", "A pot of soup", "Water for tea", "Water for potatoes"]);
          const right = more ? "At more than 100 °C" : "At less than 100 °C", other = more ? "At less than 100 °C" : "At more than 100 °C";
          return {
            question: `${what} is heated ${place}. At what temperature does it boil?`,
            right: { text: right, value: right, why: more ? "There's more pressure on the water, so the steam must be stronger to hold a bubble open, and that takes a higher temperature." : "There's less pressure on the water, so weaker steam is enough to hold a bubble open, and it gets that strong at a lower temperature." },
            wrong: [
              { text: "At 100 °C, as always", value: "At 100 °C, as always", why: "100 °C only goes with the air pressure at sea level. The boiling point moves with the pressure.", mistake: "boils-at-100" },
              { text: other, value: other, why: more ? "More pressure holds the bubbles back, so the water has to get hotter than usual." : "Less pressure lets the bubbles grow earlier, so the water boils before it gets to 100 °C.", mistake: "wrong-sign" },
            ],
            solution: [`Compare the pressure with the one at sea level. Here it's ${more ? "higher" : "lower"}.`, "Water boils when its steam is as strong as the pressure on it.", `So it takes ${more ? "stronger steam and a higher" : "weaker steam and a lower"} temperature.`],
            sense: more ? "In a boiler at 5 atmospheres, water gets to about 150 °C before it boils." : "On top of Everest it's about 70 °C, so tea is weak there.",
            proof: () => { const P = more ? 2e5 : 0.7e5, t = solve((x) => 101300 * Math.exp(4895 * (1 / 373.15 - 1 / x)) - P, 280, 480); return t > 373.15 ? "At more than 100 °C" : "At less than 100 °C"; },
          };
        }
        const m = r.pick([1, 1, 1, 2, 5]);
        return maybeChoice(r, {
          question: `To boil away ${num(m)} kg of ${stuff} at ${Tb} K takes ${num(L * m)} J, and the volume grows by ${num(dV * m)} m³. By how many pascals must the pressure rise to raise the boiling point by one degree?`,
          right: { value: per, why: `Pressure per degree = L / (T × change in volume) = ${num(L * m)} / (${Tb} × ${num(dV * m)}), about ${num(per)} Pa.` },
          wrong: [
            { value: L / dV, why: "You left out the temperature. It belongs on the bottom, with the volume.", mistake: "stopped-early", work: [`${num(L * m)} / ${num(dV * m)} = ${num(L / dV)}`] },
            ...(Tb > 280 ? [{ value: L / ((Tb - 273) * dV), why: "You put in degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: [`${num(L * m)} / (${Tb - 273} × ${num(dV * m)}) = ${num(L / ((Tb - 273) * dV))}`] }] : []),
            { value: (L * dV * m * m) / Tb, why: "You put the volume on top. But if it swells more, a small pressure moves the boiling point further, so the volume belongs on the bottom.", mistake: "upside-down", work: [`${num(L * m)} × ${num(dV * m)} / ${Tb} = ${num((L * dV * m * m) / Tb)}`] },
            { value: 101300 / Tb, why: "That's how the pressure of a gas in a locked box would climb. Here more and more liquid also turns into vapor, so it climbs much faster.", mistake: "gas-rule", work: [`101,300 / ${Tb} = ${num(101300 / Tb)} Pa`] },
          ],
          typed: { unit: "Pa", hint: "Pressure per degree = L / (T × change in volume)." },
          solution: [`Run the tiny engine on boiling ${stuff}: L = T × (pressure per degree) × (change in volume).`, "Turn it around: pressure per degree = L / (T × change in volume).", `${num(L * m)} / (${Tb} × ${num(dV * m)}) = ${num(per)} Pa.`],
          sense: `That's ${num(per / 1013, 2)} percent of the pressure of the air. ${m === 1 ? "The amount doesn't matter, because twice the heat goes with twice the volume." : "One kilogram would give the same, because the heat and the volume both grow with the amount."}`,
          // Another way: solve the engine's rule for the pressure step, with the strip measured between two flat lines.
          proof: () => solve((x) => tinyEngine((t) => 101300 + x * (t - Tb), Tb, 0, dV * m) - L * m, 0, 1e5),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const kPa = r.pick([2, 3, 4, 5, 6, 8, 10]), up = r.chance(0.5), pr = r4(per), t = (kPa * 1000) / pr;
          if (t > 9 || t < 0.3) return null;
          return maybeChoice(r, {
            question: `The pressure on some ${stuff} ${up ? "rises" : "falls"} by ${kPa} kPa. Under normal pressure it boils at ${Tb} K. For 1 kg the latent heat is ${num(L)} J, and the volume grows by ${num(dV)} m³. By about how many degrees does the boiling point ${up ? "rise" : "fall"}?`,
            right: { value: t, why: `One degree takes ${num(L)} / (${Tb} × ${num(dV)}), about ${n4(pr)} Pa. And ${num(kPa * 1000)} / ${n4(pr)} is about ${num(t)}.` },
            wrong: [
              { value: pr / 1000, why: "That's the pressure for one degree, in kilopascals. Now see how many times it fits into the change.", mistake: "stopped-early", work: [`${num(L)} / (${Tb} × ${num(dV)}) = ${n4(pr)} Pa`] },
              { value: pr / (kPa * 1000), why: "You turned the fraction upside down. A larger change in pressure must move the boiling point more.", mistake: "upside-down", work: [`${n4(pr)} / ${num(kPa * 1000)} = ${num(pr / (kPa * 1000))}`] },
              { value: t / 1000, why: "You used kilopascals as if they were pascals.", mistake: "units-slip", work: [`${kPa} / ${n4(pr)} = ${num(t / 1000)}`] },
              { value: (Tb * kPa) / 101.3, why: "You made the boiling point proportional to the pressure, like the temperature of a gas. It moves much less, because the vapor gets stronger so quickly.", mistake: "gas-rule", work: [`${Tb} × ${kPa} / 101.3 = ${num((Tb * kPa) / 101.3)}`] },
            ],
            typed: { unit: "degrees", hint: "First find the pressure for one degree. How many times does that fit into the change?" },
            solution: [`Pressure per degree: ${num(L)} / (${Tb} × ${num(dV)}) = ${n4(pr)} Pa.`, `The change is ${num(kPa * 1000)} Pa.`, `${num(kPa * 1000)} / ${n4(pr)} = ${num(t)} degrees.`],
            sense: `${kPa < 5 ? "The weather can change the air pressure by that much, and so can" : "The air pressure changes by that much over"} about ${num(kPa * 85, 2)} meters of height.`,
            proof: () => solve((x) => { let P = 0; for (let i = 0; i < 200; i++) P += (per * x) / 200; return P - kPa * 1000; }, 0, 50),
          });
        }
        if (kind === 1) {
          // Melting under pressure. Change of volume of 1 kg in cm³.
          const [name, Tm, Lm, cm3] = r.pick([["ice", 273, 334000, -91], ["ice", 273, 334000, -91], ["benzene", 279, 127000, 130], ["mercury", 234, 11400, 2.5], ["paraffin wax", 330, 200000, 140], ["lead", 601, 23000, 2.9]] as const), atm = r.pick([50, 100, 150, 200, 300, 500]), slope2 = r4(Lm / (Tm * Math.abs(cm3) * 1e-6)), move = (atm * 1e5) / slope2, lower = cm3 < 0;
          return maybeChoice(r, {
            question: `When 1 kg of ${name} melts at ${Tm} K, it takes in ${num(Lm)} J and its volume ${lower ? "shrinks" : "grows"} by ${num(Math.abs(cm3))} cm³ (${num(Math.abs(cm3) * 1e-6)} m³). You put it under ${atm} atmospheres more (${num(atm * 1e5)} Pa). By how many degrees does the melting point ${lower ? "fall" : "rise"}?`,
            right: { value: move, why: `One degree takes ${num(Lm)} / (${Tm} × ${num(Math.abs(cm3) * 1e-6)}), about ${n4(slope2)} Pa, and ${num(atm * 1e5)} Pa is ${num(move)} times that.` },
            wrong: [
              { value: slope2 / 1e5, why: "That's how many atmospheres it takes for one degree. Now see how many times that fits into the pressure.", mistake: "stopped-early", work: [`${num(Lm)} / (${Tm} × ${num(Math.abs(cm3) * 1e-6)}) = ${n4(slope2)} Pa`] },
              { value: 1 / move, why: "You turned the fraction upside down. More pressure must move the melting point more.", mistake: "upside-down", work: [`${n4(slope2)} / ${below(atm * 1e5)} = ${num(1 / move)}`] },
              { value: (atm * Math.abs(cm3) * 0.1) / Lm, why: "You left out the temperature.", mistake: "stopped-early", work: [`${num(atm * 1e5)} × ${num(Math.abs(cm3) * 1e-6)} / ${num(Lm)} = ${num((atm * Math.abs(cm3) * 0.1) / Lm)}`] },
            ],
            typed: { unit: "degrees", hint: "It's the same rule as for boiling, with the heat and the change in volume of melting." },
            solution: [`Pressure per degree = L / (T × change in volume): ${num(Lm)} / (${Tm} × ${num(Math.abs(cm3) * 1e-6)}) = ${n4(slope2)} Pa.`, `${atm} atmospheres are ${num(atm * 1e5)} Pa.`, `${num(atm * 1e5)} / ${below(slope2, 4)} = ${num(move)} degrees.`, lower ? "Ice shrinks when it melts, so pressure helps it melt, and the melting point falls." : `The ${name} swells when it melts, so pressure gets in the way, and the melting point rises.`],
            sense: lower ? "To move it by a few degrees, you'd have to stand a tall building on a small plate. That's why the blade of a skate can't melt the ice at −10 °C." : "Pressure hardly affects melting, because the volume changes so little. It affects boiling a lot.",
            proof: () => { const heat = (x: number) => tinyEngine((t) => 1e9 + ((atm * 1e5) / x) * (t - Tm), Tm, 0, Math.abs(cm3) * 1e-6); return solve((x) => heat(x) - Lm, 0.001, 200); },
          });
        }
        const drop = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]), perKm = 11.5, fallP = (drop / 1000) * perKm, tFall = (fallP * 1000) / 3630, name2 = r.pick(PEOPLE);
        return maybeChoice(r, {
          question: `${name2} hikes up to ${num(drop)} meters above the sea. The air pressure drops by about 11.5 kPa for each kilometer. Near 100 °C, it takes 3.63 kPa to move the boiling point of water by one degree. About how many degrees lower does water boil up there?`,
          right: { value: tFall, why: `The pressure falls by ${num(drop / 1000)} × 11.5 = ${num(fallP)} kPa, and ${num(fallP)} / 3.63 is about ${num(tFall)}.` },
          wrong: [
            { value: 0, why: "Water only boils at 100 °C under the pressure at sea level. Up there the pressure is lower.", mistake: "boils-at-100", work: ["Water always boils at 100 °C"] },
            { value: fallP, why: "That's how many kilopascals the pressure has dropped. How many degrees is that?", mistake: "stopped-early", work: [`${num(drop / 1000)} × 11.5 = ${num(fallP)} kPa`] },
            { value: fallP * 3.63, why: "You multiplied. But one degree takes 3.63 kPa, so there must be fewer degrees than kilopascals.", mistake: "upside-down", work: [`${num(fallP)} × 3.63 = ${num(fallP * 3.63)}`] },
          ],
          typed: { unit: "degrees", hint: "How much does the pressure drop? And how many kilopascals does one degree take?" },
          solution: [`The pressure falls by ${num(drop / 1000)} × 11.5 = ${num(fallP)} kPa.`, "One degree of the boiling point takes 3.63 kPa.", `${num(fallP)} / 3.63 = ${num(tFall)} degrees.`],
          sense: `So it boils at about ${num(100 - tFall)} °C. As a rule of thumb, it's one degree for every 300 meters.`,
          proof: () => { let t = 0, p = 0; while (p < fallP) { t += 0.0005; p += 0.0005 * 3.63; } return t; },
        });
      }
      // Level 3: the whole curve, for one mole.
      const kind = r.int(0, 2), [name, T0, Lm] = r.pick([["water", 373, 40700], ["water", 373, 40700], ["alcohol", 351, 38600], ["acetone", 329, 29100], ["benzene", 353, 30700]] as const), LR = r4(Lm / R);
      const climb = (T: number) => { // adds up small steps of ΔP/ΔT = L P/(R T²), starting at 1 atmosphere
        let P = 1; const n = 4000, d = (T - T0) / n; for (let i = 0; i < n; i++) { const t = T0 + (i + 0.5) * d, half = P * (1 + (LR * d) / 2 / t / t); P += (half * LR * d) / t / t; } return P; };
      if (kind === 0) {
        const step = r.pick([-60, -50, -40, -30, -25, -20, -15, 15, 20, 25, 30, 40, 50]), T = T0 + step, diff = r4(1 / T0 - 1 / T), x = r4(LR * diff), P = Math.exp(x);
        const straight = 1 + (LR * step) / (T0 * T0);
        return maybeChoice(r, {
          question: `${capital(name)} boils at ${T0} K under 1 atmosphere, and it takes ${num(Lm)} J to boil a mole. At what pressure, in atmospheres, does it boil at ${T} K? (R = 8.31 J/K, and P = P₀ × e^((L/R) (1/T₀ − 1/T)).)`,
          right: { value: P, why: `L/R is about ${n4(LR)} K, and 1/${T0} − 1/${T} is about ${n4(diff)}. That makes the exponent ${n4(x)}, and e to that power is about ${num(P)}.` },
          wrong: [
            { value: Math.exp(-x), why: "The sign in the exponent is reversed. A hotter vapor must be stronger.", mistake: "wrong-sign", work: [`e^(${n4(-x)}) = ${num(Math.exp(-x))}`] },
            { value: straight, why: "You used the slope at the start for the whole way. But the hotter the vapor is, the faster it gets stronger, so the curve bends.", mistake: "wrong-power", work: [`1 ${step > 0 ? "+" : "−"} ${n4(LR)} × ${Math.abs(step)} / ${T0}² = ${num(straight)}`] },
            { value: T / T0, why: "That's what a gas in a locked box would do. Here the amount of vapor changes too, so the pressure moves much faster.", mistake: "gas-rule", work: [`${T} / ${T0} = ${num(T / T0)}`] },
            { value: 1, why: "It can boil at other pressures too, just at other temperatures.", mistake: "boils-at-100", work: ["always 1 atmosphere"] },
          ].filter((w) => w.value > 0),
          typed: { unit: "atmospheres", hint: "First find L/R, then the difference of 1/T₀ and 1/T, then the power of e." },
          solution: [`L/R = ${num(Lm)} / 8.31 = ${n4(LR)} K.`, `1/${T0} − 1/${T} = ${n4(diff)}. ${step > 0 ? "Above" : "Below"} the usual boiling point this is ${step > 0 ? "positive" : "negative"}.`, `The exponent is ${n4(LR)} × ${step > 0 ? num(1 / T0 - 1 / T, 4) : `(${n4(diff)})`} = ${n4(x)}.`, `P = e^(${n4(x)}) = ${num(P)} atmospheres.`],
          sense: step > 0 ? `It's ${step} degrees hotter, and the pressure is ${num(P)} times as high. Vapor gets stronger very quickly as it warms.` : `It's ${-step} degrees cooler, and a pressure of ${num(P)} atmospheres is low enough for it to boil.`,
          proof: () => climb(T),
        });
      }
      if (kind === 1) {
        const P = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.5, 2, 2.5, 3, 4, 5]), ln = round(Math.log(P), 4), first = round(1 / T0, 5), shift = round(ln / LR, 5), inv = round(first - shift, 5), T = 1 / inv, C = T - 273;
        const place = P < 1 ? r.pick(P < 0.4 ? ["in a vacuum pan", "under a glass bell with a pump"] : ["high in the mountains", "in a vacuum pan", "under a glass bell with a pump"]) : r.pick(["in a pressure cooker", "in a closed boiler", "in a strong, sealed pot"]);
        const flat = T0 + (Math.log(P) * T0 * T0) / LR - 273, gas = T0 * P - 273, usual = T0 - 273;
        if (Math.abs(C) < 15) return null;
        return maybeChoice(r, {
          question: `${capital(name)} boils at ${usual} °C (${T0} K) under 1 atmosphere, and it takes ${num(Lm)} J to boil a mole. At how many degrees Celsius does it boil ${place}, where the pressure is ${num(P)} atmospheres? (1/T = 1/T₀ − (R/L) × ln P, with R = 8.31 J/K.)`,
          right: { value: C, why: `L/R is about ${n4(LR)} K and ln ${num(P)} is ${num(ln)}. So 1/T = 1/${T0} − (${num(ln)})/${n4(LR)}, and T is about ${num(T, 4)} K.` },
          wrong: [
            { value: usual, why: "That's the boiling point under 1 atmosphere. It moves with the pressure.", mistake: "boils-at-100", work: [`${usual} °C, as always`] },
            { value: T, why: "That's in kelvins. The question asks for degrees Celsius.", mistake: "stopped-early", work: [`T = ${num(T, 4)} K`] },
            { value: 1 / (1 / T0 + ln / LR) - 273, why: `The sign is reversed. ${P > 1 ? "More" : "Less"} pressure means a ${P > 1 ? "higher" : "lower"} boiling point.`, mistake: "wrong-sign", work: [`1/T = 1/${T0} + (${num(ln)}) / ${n4(LR)} = ${num(1 / T0 + ln / LR, 5)}`, `T = ${num(1 / (1 / T0 + ln / LR), 4)} K, or ${num(1 / (1 / T0 + ln / LR) - 273)} °C`] },
            { value: gas, why: "You made the boiling point proportional to the pressure, like the temperature of a gas.", mistake: "gas-rule", work: [`${T0} × ${num(P)} = ${num(T0 * P)} K, or ${num(gas)} °C`] },
            { value: flat, why: "You used the slope at the usual boiling point for the whole way, but the curve bends.", mistake: "wrong-power", work: [`${T0} + (${num(ln)}) × ${T0}² / ${n4(LR)} = ${num(flat + 273, 4)} K, or ${num(flat)} °C`] },
          ],
          typed: { unit: "°C", hint: "First find L/R and the logarithm of the pressure. Then find 1/T, turn it over to get T, and subtract 273." },
          solution: [`L/R = ${num(Lm)} / 8.31 = ${n4(LR)} K, and ln ${num(P)} = ${num(ln)}.`, `1/T = 1/${T0} − (${num(ln)}) / ${n4(LR)} = ${num(first, 5)} ${ln > 0 ? "−" : "+"} ${num(Math.abs(shift), 5)} = ${num(inv, 5)}.`, `T = 1 / ${num(inv, 5)}, about ${num(T, 4)} K.`, `That's about ${num(C)} °C.`],
          sense: P > 1 ? "That's well above the usual boiling point, but not in proportion to the pressure." : "That's lower than usual, but the pressure has to drop a lot to get there.",
          proof: () => solve((t) => climb(t) - P, 230, 480) - 273,
        });
      }
      const p1 = r.pick([1, 2]), T1 = p1 === 1 ? T0 : T0 + 20, dT = r.pick([10, 15, 20, 25, 30]), T2 = T1 + dT, factor = r4(Math.exp(LR * (1 / T1 - 1 / T2))), lnf = r4(Math.log(factor)), gap = r4(1 / T1 - 1 / T2), ratio = r4(lnf / gap), Lfound = R * ratio;
      return maybeChoice(r, {
        question: `You measure the pressure of the vapor over some ${r.pick(["unknown liquid", "new cleaning liquid", "liquid from a plant", "cooling liquid"])}. From ${T1} K to ${T2} K it grows to ${num(factor, 4)} times what it was. How many kilojoules does it take to boil a mole of the liquid? (ln of the factor = (L/R) × (1/T₁ − 1/T₂), with R = 8.31 J/K.)`,
        right: { value: Lfound / 1000, why: `ln ${num(factor, 4)} is ${n4(lnf)}, and 1/${T1} − 1/${T2} is about ${n4(gap)}. Divide the first by the second and multiply by 8.31, and you have L.` },
        wrong: [
          { value: ratio / 1000, why: "That's L/R, in thousands of kelvins. You still have to multiply by R.", mistake: "stopped-early", work: [`${n4(lnf)} / ${below(gap, 4)} = ${n4(ratio)} K`] },
          { value: (R * (factor - 1)) / gap / 1000, why: "You used the growth itself. But the pressure grows by a fraction of itself in every step, and those fractions add up to the logarithm.", mistake: "wrong-power", work: [`${num(factor, 4)} − 1 = ${num(factor - 1)} instead of ln ${num(factor, 4)}`, `8.31 × ${num(factor - 1)} / ${below(gap, 4)} = ${num((R * (factor - 1)) / gap)} J`] },
          { value: (R * dT * lnf) / 1000, why: "You used the difference of the temperatures. The rule needs the difference of 1/T.", mistake: "upside-down", work: [`8.31 × ${n4(lnf)} × ${dT} = ${num(R * dT * lnf)} J`] },
          { value: Lfound, why: "That's in joules. The question asks for kilojoules.", mistake: "units-slip", work: [`${num(Lfound)} J`] },
        ],
        typed: { unit: "kJ", hint: "Take the logarithm of the factor, divide by the difference of 1/T, and multiply by R." },
        solution: [`ln ${num(factor, 4)} = ${n4(lnf)}.`, `1/${T1} − 1/${T2} = ${n4(gap)}.`, `L/R = ${n4(lnf)} / ${below(gap, 4)} = ${n4(ratio)} K.`, `L = 8.31 × ${n4(ratio)} = ${num(Lfound)} J, or about ${num(Lfound / 1000)} kJ.`],
        sense: "Common liquids take between 25 and 45 kJ for a mole. And you've found a heat with nothing but a gauge and a thermometer.",
        proof: () => solve((kJ) => { let P = 1; const n = 2000, d = dT / n, q = (kJ * 1000) / R; for (let i = 0; i < n; i++) { const t = T1 + (i + 0.5) * d, h = P * (1 + (q * d) / 2 / t / t); P += (h * q * d) / t / t; } return P - factor; }, 1, 200),
      });
    },
  },
  {
    id: "glow", name: "Light goes as the fourth power",
    spot: "Something hot sends out light and heat, and you compare two temperatures, or you're asked for the watts or for the temperature of a star. Or the question is where the number σ comes from.",
    teach: [
      "Hold your hand near a warm radiator, and you feel a little warmth. Hold it near a glowing stove plate and you pull it back, even though the plate is only about three times as hot, counted from absolute zero. Three times the temperature doesn't give you three times the heat. It gives you 3 × 3 × 3 × 3, which is 81 times as much.",
      "Why four factors? Light in a hot box presses on the walls, and its pressure is a third of its energy per volume. If you put that into the rule of the tiny engine, you find that one percent more temperature gives four percent more light. And that's what a fourth power does, because each of the four factors T adds its own percent.",
      "So I = σ T⁴ for each square meter of a black surface. For a whole body, multiply by its surface. And don't forget what comes back. The walls of a room at 20 °C send 420 W to each square meter of you, and that's why you don't freeze, even though you send out more than that.",
      "The engine gives us the four, but not the σ. For that you need the lumps of light: σ = π² k⁴/(60 ħ³ c²). If the lumps were smaller, there would be more light.",
    ],
    see: {
      demo: { plot: "fourthpower" },
      guess: "Read off the light at 1,000 K. How much will there be at 2,000 K? Twice as much, four times, or more?",
      saw: "It goes from 57 kW to 907 kW for each square meter, 16 times as much. At 5,800 K, the surface of the Sun, it's 64,000 kW. The curve stays close to the floor for a long time, and then it shoots up.",
    },
    plan: [
      "Kelvins first. A ratio of degrees Celsius means nothing here.",
      "To compare two things, take the ratio of the temperatures and use it as a factor four times.",
      "For watts, it's σ T⁴ × surface, with σ = 5.67 × 10⁻⁸. Subtract the light that comes back from the surroundings.",
      "To get from light back to temperature, take the square root, and then the square root again.",
      "If size or distance matters, the surface goes as the square of the radius.",
    ],
    say: {
      ask: "Why does a lamp filament that's a little too cool give so much less light?",
      points: ["The light goes as the fourth power of the temperature", "Every percent off the temperature takes away about four percent of the light", "If it's ten percent cooler, only about two thirds is left", "What's left is also redder"],
      model: "The light isn't proportional to the temperature, it goes as the fourth power. If the filament is ten percent cooler, I have to multiply four factors of 0.9, and that's about 0.66. So a third of all the light and heat is gone. What our eyes see drops even more, because cooler things send out redder light, and a lot of that we can't see.",
    },
    step: "A law for everything that glows",
    before: { lesson: "brownian-motion", what: "Planck's law, and why light comes in lumps of the size ħ ω" },
    make: (r, level): Made | null => {
      const S = 5.67e-8, pow4 = (x: number) => x * x * x * x;
      /** Planck's law added up over all frequencies, for a hole of one square meter. The constants can be changed. */
      const planck = (T: number, hbar = HBAR, kB = 1.3806e-23, c = LIGHT) => { const top = (40 * kB * T) / hbar; return area((w) => (hbar * w * w * w) / (4 * Math.PI ** 2 * c * c * (Math.exp((hbar * w) / (kB * T)) - 1)), 0, top, 1200); };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [a, b, most] = r.pick([["The surface of one star", "that of another star", 6], ["A piece of coal in the fire", "a piece at the edge", 2], ["The filament of one lamp", "the filament of another lamp", 1.6], ["A stove plate", "the plate beside it", 3], ["A block of glowing steel", "a block that has been cooling for a while", 4], ["The inside of one oven", "that of another oven", 2]] as const);
          const k = r.pick([1.1, 1.2, 1.25, 1.3, 1.5, 1.6, 1.8, 2, 2.5, 3, 4, 5, 6].filter((x) => x <= most)), more = r.chance(0.65), f = round(pow4(k)), ans = more ? f : 1 / f;
          return maybeChoice(r, {
            question: more ? `${a} is ${num(k)} times as hot as ${b}, counted in kelvins. How many times as much light and heat does each square meter of it send out?` : `${a} is ${num(k)} times as hot as ${b}, counted in kelvins. If each square meter of the hotter one sends out 1 unit of light and heat, how many units does a square meter of the cooler one send out?`,
            right: { value: ans, why: `The light goes as T⁴, and ${num(k)} × ${num(k)} × ${num(k)} × ${num(k)} is about ${num(f)}.${more ? "" : ` So the cooler one sends out one part in ${num(f)}.`}` },
            wrong: [
              { value: more ? k : 1 / k, why: "You made the light proportional to the temperature. But it goes as the fourth power.", mistake: "wrong-power", work: [more ? `${num(k)} times as hot, ${num(k)} times the light` : `1 / ${num(k)} = ${num(1 / k)}`] },
              { value: more ? k * k : 1 / (k * k), why: "You used T². You still need two more factors of T.", mistake: "wrong-power", work: [more ? `${num(k)}² = ${num(k * k)}` : `1 / ${num(k)}² = ${num(1 / (k * k))}`] },
              { value: more ? 4 * k : 1 / (4 * k), why: "You multiplied by four. But a fourth power means that you use the number as a factor four times.", mistake: "wrong-power", work: [more ? `4 × ${num(k)} = ${num(4 * k)}` : `1 / (4 × ${num(k)}) = ${num(1 / (4 * k))}`] },
              { value: more ? 1 / f : f, why: "You turned the fraction upside down. The hotter one sends out more.", mistake: "upside-down", work: [more ? `1 / ${num(f)} = ${num(1 / f)}` : `${num(k)}⁴ = ${num(f)}`] },
            ],
            typed: { unit: more ? "times as much" : "units", hint: "The light goes as T × T × T × T." },
            solution: ["The light from a square meter goes as T⁴.", `${num(k)} × ${num(k)} = ${num(k * k)}, and ${num(k * k)} × ${num(k * k)} is about ${num(f)}.`, more ? `So it sends out about ${num(f)} times as much.` : `So the cooler one sends out 1 / ${num(f)} of a unit, about ${num(ans)}.`],
            sense: k < 1.4 ? "Even a small step in temperature makes a big difference." : "The fourth power is steep. That's why hot things feel so much hotter than warm ones.",
            proof: () => { const cool = 3000, x = planck(cool * k) / planck(cool); return more ? x : 1 / x; },
          });
        }
        if (kind === 1) {
          const [thing, Ts, As] = r.pick([["A black stove plate", [600, 700, 800], [0.02, 0.03, 0.05]], ["A wall in the sun", [300, 310, 320], [5, 10, 20]], ["A road on a summer day", [320, 325, 330], [1, 2, 10]], ["The bottom of a black kettle", [360, 365, 373], [0.01, 0.02, 0.03]], ["Glowing red coal", [900, 1000, 1100], [0.001, 0.005, 0.01, 0.02]], ["A roof on a winter night", [260, 265, 270], [20, 50, 100]], ["The skin of a black horse", [305, 308], [1, 2, 5]], ["The inside of a bread oven", [480, 500, 520], [0.1, 0.2, 0.5, 2]]] as const), T = r.pick(Ts), A = r.pick(As), P = S * pow4(T) * A;
          return maybeChoice(r, {
            question: `${thing} is at ${num(T)} K. How many watts does ${num(A)} m² of it send out, if it's practically black? (σ = 5.67 × 10⁻⁸ W/m² per K⁴.)`,
            right: { value: P, why: `${num(T)}⁴ is about ${num(pow4(T))}. Multiply that by σ and by ${num(A)} m², and you get about ${num(P)} W.` },
            wrong: [
              ...(A === 1 ? [] : [{ value: P / A, why: `That's for a whole square meter, but here it's ${num(A)} m².`, mistake: "one-side-only", work: [`5.67 × 10⁻⁸ × ${num(T)}⁴ = ${num(P / A)} W`] }]),
              { value: S * pow4(T - 273) * A, why: "You used degrees Celsius, but the T in this law counts from absolute zero.", mistake: "celsius", work: [`5.67 × 10⁻⁸ × ${T < 273 ? `(${num(T - 273)})` : num(T - 273)}⁴ × ${num(A)} = ${num(S * pow4(T - 273) * A)} W`] },
              { value: S * T ** 3 * A, why: "You left out one factor of T. You need four of them.", mistake: "wrong-power", work: [`5.67 × 10⁻⁸ × ${num(T)}³ × ${num(A)} = ${num(S * T ** 3 * A)}`] },
            ],
            typed: { unit: "W", hint: "I = σ T⁴ for each square meter. If you press the x² key twice, you get the fourth power." },
            solution: [`First the fourth power: ${num(T)}² = ${num(T * T)}, and the square of that is ${num(pow4(T))}.`, `Times σ: 5.67 × 10⁻⁸ × ${num(T)}⁴ is about ${num(S * pow4(T))} W for each square meter.`, `Times ${num(A)} m², that's about ${num(P)} W.`],
            sense: T < 273 ? "A clear night sky sends back much less. That's why roofs get colder than the air and turn white with frost." : T < 312 ? "You don't notice it, because everything around it sends back nearly as much." : T < 400 ? "The things around it send back a good part of that, but you can still feel the warmth with your hand close by." : "You can feel that on your skin without touching anything.",
            proof: () => planck(T) * A,
          });
        }
        // Small steps only: there the four percent for one are as good as exact.
        const p = r.pick([0.5, 1, 1.5, -0.5, -1, -1.5]), exact = 100 * (pow4(1 + p / 100) - 1), size = Math.abs(p), thing2 = r.pick(["The filament of a lamp", "A star that slowly swells and shrinks", "The heating rod of a toaster", "An oven", "The surface of a glowing horseshoe"]);
        return maybeChoice(r, {
          question: `${thing2} gets ${size} percent ${p > 0 ? "hotter" : "cooler"}, counted in kelvins. By about how many percent do its light and heat ${p > 0 ? "grow" : "fall"}?`,
          right: { value: Math.abs(exact), why: `Each of the four factors T brings its own ${size} percent, so it's about 4 × ${size} = ${4 * size} percent.` },
          wrong: [
            { value: size, why: "You made the light proportional to the temperature. But there are four factors of T.", mistake: "wrong-power", work: [`${size} percent both times`] },
            { value: 2 * size, why: "That would be right for a square.", mistake: "wrong-power", work: [`2 × ${size} = ${2 * size}`] },
            { value: size / 4, why: "You divided by the four. But the light changes by more than the temperature, not by less.", mistake: "upside-down", work: [`${size} / 4 = ${num(size / 4)}`] },
          ],
          typed: { unit: "%", hint: "T⁴ is T × T × T × T. What does each factor bring?" },
          solution: ["The light goes as T × T × T × T.", `If T ${p > 0 ? "grows" : "falls"} by ${size} percent, every factor ${p > 0 ? "grows" : "falls"} by ${size} percent.`, `Four times ${size} is ${4 * size}, so the light ${p > 0 ? "grows" : "falls"} by about ${4 * size} percent. The exact number is ${num(Math.abs(exact))}.`],
          sense: "This is how the tiny engine led us to the fourth power, with four percent of light for one of temperature.",
          proof: () => 100 * Math.abs(planck(2000 * (1 + p / 100)) / planck(2000) - 1),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const T = r.pick([500, 600, 800, 900, 1200, 1500, 2000, 2500, 2900, 4000, 5000, 6000, 8000]), I = round(S * pow4(T), 3), t4 = r4(I / S), t2 = r4(Math.sqrt(t4)), hot = r4(Math.sqrt(t2)), thing = T < 700 ? "A hot piece of iron" : T < 1300 ? "A glowing piece of iron" : T < 3000 ? "The filament of a lamp" : "The surface of a star";
          return maybeChoice(r, {
            question: `${thing} sends out ${num(I)} W from each square meter. How hot is it, if it's practically black? (σ = 5.67 × 10⁻⁸ W/m² per K⁴.)`,
            right: { value: hot, why: `T⁴ = ${num(I)} / (5.67 × 10⁻⁸), about ${n4(t4)}, and the fourth root of that is about ${n4(hot)} K.` },
            wrong: [
              { value: t2, why: "That's T², so you need to take the square root once more.", mistake: "stopped-early", work: [`√(${n4(t4)}) = ${n4(t2)}`] },
              { value: t4 / 4, why: "You divided by four. To undo a fourth power, you need the fourth root.", mistake: "wrong-power", work: [`${n4(t4)} / 4 = ${num(t4 / 4)}`] },
              { value: Math.cbrt(t4), why: "You took the third root. But the light goes as four factors of T.", mistake: "wrong-power", work: [`third root of ${n4(t4)} = ${num(Math.cbrt(t4))}`] },
              { value: hot - 273, why: "The formula already gives kelvins, so there's nothing to subtract.", mistake: "celsius", work: [`${n4(hot)} − 273 = ${n4(hot - 273)}`] },
            ],
            typed: { unit: "K", hint: "Divide by σ, then press the square root key twice." },
            solution: [`I = σ T⁴, so T⁴ = ${num(I)} / (5.67 × 10⁻⁸) = ${n4(t4)}.`, `The square root of that is T² = ${n4(t2)}.`, `And the square root once more gives T = ${n4(hot)} K.`],
            sense: T < 1300 ? "Iron starts to glow dark red at about 800 K." : T < 3000 ? "A lamp filament works at about 2,900 K. If it were much hotter, it would melt." : "The Sun's surface is at about 5,800 K.",
            proof: () => solve((t) => planck(t) - I, 100, 20000),
          });
        }
        if (kind === 1) {
          const body = r.pick([["A person", 306, 1.5, "sits undressed in a sauna that isn't heated yet"], ["A person", 304, 1.6, "stands in thin black clothes in a cool hall"], ["A pot with black sides", 370, 0.1, "stands in a kitchen"], ["A radiator painted black", 330, 1.2, "stands in a room"], ["A black dog", 303, 0.6, "lies in a hall"], ["A cup of coffee with black sides", 350, 0.03, "stands on a desk"]] as const), T0 = r.pick([280, 283, 288, 290, 293]), out = r4(S * pow4(body[1]) * body[2]), back = r4(S * pow4(T0) * body[2]), net = out - back;
          return maybeChoice(r, {
            question: `${body[0]} ${body[3]}. The surface is ${num(body[2])} m² at ${body[1]} K, and the walls around it are at ${T0} K. For heat rays, all of it is practically black. How many watts are lost by radiation, all in all? (σ = 5.67 × 10⁻⁸ W/m² per K⁴.)`,
            right: { value: net, why: `About ${n4(out)} W go out, and about ${n4(back)} W come back from the walls. The difference is what's lost.` },
            wrong: [
              { value: out, why: "That's what goes out. The walls send something back.", mistake: "one-side-only", work: [`5.67 × 10⁻⁸ × ${body[1]}⁴ × ${num(body[2])} = ${n4(out)} W`] },
              { value: S * pow4(body[1] - T0) * body[2], why: "You took the fourth power of the difference. But each side sends out its own light, which depends only on its own temperature.", mistake: "wrong-power", work: [`5.67 × 10⁻⁸ × ${body[1] - T0}⁴ × ${num(body[2])} = ${num(S * pow4(body[1] - T0) * body[2])} W`] },
              { value: back, why: "That's what comes back from the walls.", mistake: "one-side-only", work: [`5.67 × 10⁻⁸ × ${T0}⁴ × ${num(body[2])} = ${n4(back)} W`] },
              { value: out + back, why: "You added what comes back from the walls. But that makes the loss smaller.", mistake: "wrong-sign", work: [`${n4(out)} + ${n4(back)} = ${n4(out + back)} W`] },
            ],
            typed: { unit: "W", hint: "What goes out depends on the temperature of the surface, and what comes back on the temperature of the walls." },
            solution: [`What goes out is 5.67 × 10⁻⁸ × ${body[1]}⁴ × ${num(body[2])}, about ${n4(out)} W.`, `What comes back from the walls is 5.67 × 10⁻⁸ × ${T0}⁴ × ${num(body[2])}, about ${n4(back)} W.`, `The loss is the difference, about ${num(net)} W.`],
            sense: body[0] === "A person" ? "A person at rest makes about 100 W. So you'd soon feel cold there, and clothes help." : "The colder the walls, the larger the loss. You can feel that when you sit beside a cold window.",
            proof: () => (planck(body[1]) - planck(T0)) * body[2],
          });
        }
        if (kind === 2) {
          const kT = r.pick([0.5, 0.6, 0.8, 1.5, 2, 2.5, 3, 4]), kR = r.pick([0.01, 0.1, 0.5, 2, 3, 5, 10, 20, 50]), each = r4(pow4(kT)), f = each * kR * kR;
          if (Math.abs(f - 1) < 0.2 || f > 1e5 || f < 1e-3) return null;
          const word = (x: number) => (x < 1 ? `only ${num(x)} times the` : `${num(x)} times the`);
          return maybeChoice(r, {
            question: `The surface of a star has ${word(kT)} temperature of the Sun's surface, and the star has ${word(kR)} radius of the Sun. How many times as much light as the Sun does the whole star send out?`,
            right: { value: f, why: `Each square meter gives ${num(kT)}⁴ = ${n4(each)} times as much light, and there are ${num(kR)}² = ${num(kR * kR)} times as many square meters.` },
            wrong: [
              { value: each, why: "That's for each square meter. The size of the star counts too.", mistake: "one-side-only", work: [`${num(kT)}⁴ = ${n4(each)}`] },
              { value: each * kR, why: "You multiplied by the radius once, but the surface goes as its square.", mistake: "wrong-power", work: [`${n4(each)} × ${num(kR)} = ${num(round(each * kR))}`] },
              { value: each * kR ** 3, why: "You used the volume, but the light comes from the surface.", mistake: "wrong-power", work: [`${n4(each)} × ${num(kR)}³ = ${num(round(each * kR ** 3))}`] },
              { value: kT * kR * kR, why: "You used the temperature only once, but it counts with the fourth power.", mistake: "wrong-power", work: [`${num(kT)} × ${num(kR)}² = ${num(kT * kR * kR)}`] },
            ],
            typed: { unit: "times", hint: "There are two factors, the light from each square meter and the number of square meters." },
            solution: [`Each square meter gives ${num(kT)}⁴ = ${n4(each)} times the light of a square meter of the Sun.`, `The surface of a ball goes as the square of the radius, and ${num(kR)}² = ${num(kR * kR)}.`, `Together that's ${n4(each)} × ${num(kR * kR)} = ${num(round(f))} times.`],
            sense: kT < 1 && kR > 1 ? "A cool star that's larger than the Sun is usually on its way to being a red giant, or already is one." : kR <= 0.02 ? "A star like this is called a white dwarf. It's no larger than a planet." : "Some stars are more than a million times as bright as others, and this rule shows where that comes from.",
            proof: () => { const Rs = 6.96e8, L = (T: number, R0: number) => { let sum = 0; const n = 400; for (let i = 0; i < n; i++) sum += 2 * Math.PI * R0 * R0 * Math.sin(((i + 0.5) / n) * Math.PI) * (Math.PI / n); return sum * planck(T); }; return L(5772 * kT, Rs * kR) / L(5772, Rs); },
          });
        }
        // Where the number comes from: ħ, c and k.
        const which = r.pick(["ħ", "c", "k"] as const), k = r.pick([2, 3, 0.5, 1.5, 4, 0.8, 1.2]), power = { ħ: -3, c: -2, k: 4 }[which], f = k ** power, what = { ħ: "Planck's constant ħ", c: "the speed of light c", k: "Boltzmann's constant k" }[which];
        return maybeChoice(r, {
          question: `σ = π² k⁴/(60 ħ³ c²). Suppose ${what} were ${k < 1 ? `only ${num(k)} times as large` : `${num(k)} times as large`}, and nothing else had changed. How many times as much light would a hot body give off at the same temperature?`,
          right: { value: f, why: `${which} is on the ${power > 0 ? "top" : "bottom"} with the power ${Math.abs(power)}, so the light changes by a factor of ${power > 0 ? "" : "1 / "}${num(k)}${raised(Math.abs(power))}, about ${num(f)}.` },
          wrong: [
            { value: 1 / f, why: `You turned the fraction upside down. ${which} is on the ${power > 0 ? "top" : "bottom"}.`, mistake: "upside-down", work: [`${power > 0 ? "1 / " : ""}${num(k)}${raised(Math.abs(power))} = ${num(1 / f)}`] },
            { value: k ** Math.sign(power), why: `${which} comes in with the power ${Math.abs(power)}, not just once.`, mistake: "wrong-power", work: [power > 0 ? `${num(k)} times ${which}, ${num(k)} times the light` : `1 / ${num(k)} = ${num(1 / k)}`] },
            { value: 1, why: "The engine says T⁴ whatever these constants are. But the constants decide how much light there is.", mistake: "engine-knows-all", work: ["T is the same, so nothing changes"] },
          ],
          typed: { unit: "times as much", hint: `What power does ${which} have in σ, and is it on the top or on the bottom?` },
          solution: [`Look for ${which} in σ = π² k⁴/(60 ħ³ c²). It's on the ${power > 0 ? "top" : "bottom"} with the power ${Math.abs(power)}.`, `${num(k)}${raised(Math.abs(power))} = ${num(k ** Math.abs(power))}.`, power > 0 ? `So there's ${num(f)} times as much light.` : `On the bottom it works the other way around, so there's 1 / ${num(k ** Math.abs(power))} = ${num(f)} times as much light.`],
          sense: { ħ: k > 1 ? "Larger lumps cost more, and kT can pay for fewer of them, so there would be less light." : "Smaller lumps cost less, and kT can pay for more of them, so there would be more light.", c: "The slower light is, the shorter its waves are, and the more of them fit into a hot box.", k: "If k is larger, each degree is worth more energy." }[which],
          proof: () => planck(1000, which === "ħ" ? HBAR * k : HBAR, which === "k" ? 1.3806e-23 * k : 1.3806e-23, which === "c" ? LIGHT * k : LIGHT) / planck(1000),
        });
      }
      const kind = r.pick([0, 0, 1, 1, 2, 2, 3]);
      if (kind === 0) {
        // A star's surface from the light that arrives here.
        const Tsun = r.pick([3500, 4500, 5200, 5800, 6500, 8000, 10000]), ratio = r.pick([100, 150, 200, 215, 250, 300, 400]), F = round((S * pow4(Tsun)) / ratio ** 2, 3), up = r4(F * ratio * ratio), t4 = r4(up / S), t2 = r4(Math.sqrt(t4)), T = Math.sqrt(t2);
        return maybeChoice(r, {
          question: `A planet is ${ratio} times as far from the center of its star as the star's surface is. There, each square meter facing the star gets ${num(F)} W of light. How hot is the surface of the star? (σ = 5.67 × 10⁻⁸ W/m² per K⁴.)`,
          right: { value: T, why: `Each square meter of the star's surface sends out ${ratio}² times as much, about ${n4(up)} W. Divide by σ and take the fourth root, and you get about ${num(T)} K.` },
          wrong: [
            { value: Math.sqrt(Math.sqrt(F / S)), why: "You left out that the light has spread out on its way. At the star's surface it's much denser.", mistake: "one-side-only", work: [`fourth root of ${num(F)} / (5.67 × 10⁻⁸) = ${num(Math.sqrt(Math.sqrt(F / S)))} K`] },
            { value: Math.sqrt(Math.sqrt((F * ratio) / S)), why: "You multiplied by the distance only once. But the light spreads over spheres, and their area goes as the square of the distance.", mistake: "wrong-power", work: [`${num(F)} × ${ratio} = ${num(F * ratio)} W`, `fourth root of ${num(F * ratio)} / (5.67 × 10⁻⁸) = ${num(Math.sqrt(Math.sqrt((F * ratio) / S)))} K`] },
            { value: t2, why: "That's T², so you need to take the root once more.", mistake: "stopped-early", work: [`√(${n4(t4)}) = ${n4(t2)}`] },
          ],
          typed: { unit: "K", hint: "If the light has spread over that many times the area, how much must each square meter of the star send out?" },
          solution: [`On its way, the light has spread over ${ratio}² = ${num(ratio * ratio)} times the area.`, `So each square meter of the star sends out ${num(F)} × ${num(ratio * ratio)} = ${n4(up)} W.`, `T⁴ = ${n4(up)} / (5.67 × 10⁻⁸) = ${n4(t4)}.`, `Take the square root twice, which gives ${n4(t2)} and then ${num(T)} K.`],
          sense: "Nobody has ever been there, and yet you know its temperature. For the Sun, this method gives 5,770 K.",
          proof: () => solve((t) => planck(t) / ratio ** 2 - F, 500, 40000),
        });
      }
      if (kind === 1) {
        // How warm does a black ball get in sunlight?
        const [where, F] = r.pick([["at the distance of the Earth", 1361], ["at the distance of Venus", 2600], ["at the distance of Mars", 590], ["at the distance of Mercury", 9100], ["in the asteroid belt", 180], ["at the distance of Jupiter", 50]] as const), shape = r.pick([["ball", 4], ["flat plate, which faces the Sun and can send out light on both sides,", 2], ["flat plate, which faces the Sun and is insulated on its back,", 1]] as const), t4 = r4(F / shape[1] / S), t2 = r4(Math.sqrt(t4)), T = Math.sqrt(t2);
        return maybeChoice(r, {
          question: `A black ${shape[0]} floats in space ${where}, where sunlight brings ${num(F)} W to each square meter facing it. ${shape[1] === 4 ? "It turns slowly and is equally warm all over. The surface of a ball is 4 times the disk that catches the light. " : ""}What temperature does it settle at? (σ = 5.67 × 10⁻⁸ W/m² per K⁴.)`,
          right: { value: T, why: shape[1] === 1 ? `Each square meter gets ${num(F)} W and must send out just as much, so T⁴ = ${num(F)}/σ.` : `It must send out as much as it takes in, and it has ${shape[1]} times the surface to do it with. So each square meter sends out ${num(F / shape[1])} W.` },
          wrong: [
            { value: Math.sqrt(Math.sqrt((shape[1] === 1 ? F / 4 : F) / S)), why: shape[1] === 1 ? "You spread the light over four times the surface, as for a ball. But this plate only sends light out on the side facing the Sun." : `You only let it send out light from the area that catches the sunlight. But it has ${shape[1]} times that surface.`, mistake: "one-side-only", work: [`fourth root of ${num(shape[1] === 1 ? F / 4 : F)} / (5.67 × 10⁻⁸) = ${num(Math.sqrt(Math.sqrt((shape[1] === 1 ? F / 4 : F) / S)))} K`] },
            { value: t2, why: "That's T², so you need to take the root once more.", mistake: "stopped-early", work: [`√(${n4(t4)}) = ${n4(t2)}`] },
            { value: T > 273 ? r4(T) - 273 : r4(T) + 273, why: "The formula already gives kelvins.", mistake: "celsius", work: [`${n4(T)} ${T > 273 ? "−" : "+"} 273 = ${n4(T > 273 ? r4(T) - 273 : r4(T) + 273)}`] },
          ],
          typed: { unit: "K", hint: "It gets warmer until it sends out as much as it takes in. How much surface does it have for each of the two?" },
          solution: ["It warms up until it sends out as much as it takes in.", shape[1] === 1 ? `Each square meter takes in ${num(F)} W and sends out σ T⁴ on the same side.` : `For each square meter that catches light, ${shape[1]} square meters send it out. So each of them has to send out ${num(F)} / ${shape[1]} = ${num(F / shape[1])} W.`, `T⁴ = ${num(F / shape[1])} / (5.67 × 10⁻⁸) = ${n4(t4)}.`, `Take the square root twice: T = ${num(T)} K, or ${num(T - 273)} °C.`],
          sense: where.includes("Earth") && shape[1] === 4 ? "The ground on the Earth is at about 288 K. That's a bit warmer than this ball, because our air holds back some of the heat rays." : "This balance is why satellites are painted and wrapped so carefully.",
          proof: () => { let t = 50; for (let i = 0; i < 40000; i++) { const net = F - shape[1] * S * pow4(t); t += net * 2e-3 * Math.min(1, 300 / t); if (Math.abs(net) < 1e-4 * F) break; } return t; },
        });
      }
      if (kind === 2) {
        // By how much must the temperature change for a given change of the light?
        const f = r.pick([2, 3, 5, 10, 16, 20, 50, 81, 100, 0.5, 0.25, 0.1, 0.01]), T = r.pick([300, 600, 800, 1000, 1200, 2000, 2400, 2800, 3000, 4000]), T2 = T * Math.sqrt(Math.sqrt(f)), thing = T < 400 ? "A warm plate" : T < 700 ? "A hot plate" : T < 1500 ? "A glowing rod" : T < 3100 ? "The filament of a lamp" : "A star";
        if (T2 > 3600 && T < 3100) return null;
        return maybeChoice(r, {
          question: `${thing} is at ${num(T)} K. How hot must it be to send out ${f > 1 ? `${num(f)} times as much` : `only ${num(f)} times as much`} light and heat?`,
          right: { value: T2, why: `The fourth root of ${num(f)} is about ${n4(Math.sqrt(Math.sqrt(f)))}. Multiply that by ${num(T)} K, and you get about ${num(T2)} K.` },
          wrong: [
            { value: T * f, why: "You made the temperature proportional to the light. But the four factors of T share the change.", mistake: "wrong-power", work: [`${num(T)} × ${num(f)} = ${num(T * f)} K`] },
            { value: T * Math.sqrt(f), why: "You took the square root only once. The light goes as four factors of T, so you need two square roots.", mistake: "stopped-early", work: [`${num(T)} × √${num(f)} = ${num(T * Math.sqrt(f))} K`] },
            { value: (T * f) / 4, why: "You divided by four. To undo a fourth power, you need the fourth root.", mistake: "wrong-power", work: [`${num(T)} × ${num(f)} / 4 = ${num((T * f) / 4)} K`] },
            { value: T * pow4(f), why: "You took the fourth power. But here you know the light and want the temperature, so you have to go the other way.", mistake: "upside-down", work: [`${num(T)} × ${num(f)}⁴ = ${num(T * pow4(f))} K`] },
          ],
          typed: { unit: "K", hint: "Which number, used as a factor four times, gives the change in the light?" },
          solution: ["The light goes as T⁴, so the temperature goes as the fourth root of the light.", `The square root of ${num(f)} is ${n4(Math.sqrt(f))}, and the square root of that is ${n4(Math.sqrt(Math.sqrt(f)))}.`, `${num(T)} × ${n4(Math.sqrt(Math.sqrt(f)))} is about ${num(T2)} K.`],
          sense: "The temperature changes by a much smaller factor than the light. That's why the glow is such a good thermometer.",
          proof: () => { const goal = f * planck(T); return solve((t) => planck(t) - goal, T / 10, T * 10); },
        });
      }
      // The pressure of light and the tiny engine: the same argument for another filling.
      const w = r.pick([2, 3, 4, 5, 6, 9]), power = w + 1, k = r.pick([1.1, 1.2, 1.5, 2, 3]), f = k ** power;
      if (w === 3 && r.chance(0.5)) return null;
      return maybeChoice(r, {
        question: `Imagine a strange kind of radiation. Its energy per volume u depends only on the temperature, as with light, but it presses on the walls with P = u/${w}. By the rule of the tiny engine, u = T × (ΔP/ΔT) − P. How many times as large does u get when the temperature gets ${num(k)} times as high?`,
        right: { value: f, why: `Put in P = u/${w}, and you get T × Δu/ΔT = ${power} u. So one percent more T brings ${power} percent more u. That's the power ${power}, and ${num(k)}${raised(power)} is about ${num(f)}.` },
        wrong: [
          ...(w === 3 ? [] : [{ value: pow4(k), why: "That's right for light, where the pressure is a third of the energy per volume. Here it's a different fraction.", mistake: "wrong-power", work: [`${num(k)}⁴ = ${num(pow4(k))}`] }]),
          { value: k ** w, why: `You left out the −P. It adds one more u/${w}, and that makes the power ${power} instead of ${w}.`, mistake: "one-side-only", work: [`${num(k)}${raised(w)} = ${num(k ** w)}`] },
          { value: k * power, why: "You multiplied by the power. But a power tells you how many factors there are.", mistake: "wrong-power", work: [`${power} × ${num(k)} = ${num(k * power)}`] },
          { value: k, why: "You made u proportional to the temperature. The engine says that it grows faster.", mistake: "wrong-power", work: [`${num(k)} times as hot, ${num(k)} times as much`] },
        ],
        typed: { unit: "times", hint: `Put P = u/${w} into the rule and bring every u to one side. By how many percent does u grow for one percent of T?` },
        solution: [`Put in P = u/${w}: u = T × (Δu/ΔT)/${w} − u/${w}.`, `Bring the last term over: T × (Δu/ΔT)/${w} = u + u/${w} = ${power}u/${w}.`, `Multiply by ${w}: T × Δu/ΔT = ${power} u, or Δu/u = ${power} × ΔT/T.`, `One percent more T brings ${power} percent more u, so u goes as T${raised(power)}, and ${num(k)}${raised(power)} = ${num(f)}.`],
        sense: w === 3 ? "This is light itself, with its fourth power." : `For light the 3 is there because space has three directions, and that makes the power 4. ${w === 2 ? "In a flat world with two directions it would be 3." : "The argument works the same way for any other fraction."}`,
        // Another way: follow the rule itself in small steps, Δu = w (u + P) ΔT/T.
        proof: () => { let u = 1; const n = 20000, d = (k - 1) / n; for (let i = 0; i < n; i++) { const t = 1 + (i + 0.5) * d, rate = (x: number) => (w * (x + x / w)) / t, half = u + (rate(u) * d) / 2; u += rate(half) * d; } return u; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "using-thermodynamics", mistakes, ideas,
  questions: {
    // You have air in a bicycle pump and a finger on the hole. How would you measure (∂P/∂T) with a small V?
    "1n4qnjw": {
      idea: "hold-still", level: 1, options: [{ mistake: "held-wrong" }, null, { mistake: "one-side-only" }],
      solution: ["Read it piece by piece. ∂P is on top, so you watch the pressure. ∂T is on the bottom, so you change the temperature a little.", "The small V tells you to hold the volume still meanwhile.", "So the handle must not move. Lock it, warm the pump by a degree, and read how far the gauge climbs."],
      sense: "At 300 K and one atmosphere, it climbs by about 333 Pa. If the handle could slide freely, it wouldn't climb at all.",
    },
    // In a certain liquid, held in a rigid bottle, the pressure climbs by 500,000 Pa for each degree.
    z3bc5i: {
      idea: "heat-and-gauge", level: 1,
      typed: [
        { value: 1, why: "You left out the temperature. This is the work you'd gain for one degree of difference, and the heat is T times as large.", mistake: "stopped-early", work: ["500,000 × 0.000002 = 1"] },
        { value: 0.2, why: "That's the work of pushing the air away, pressure times change in volume. In a gas that would also be the heat, but not in a liquid.", mistake: "gas-rule", work: ["100,000 × 0.000002 = 0.2 J"] },
        { value: 27, why: "You used degrees Celsius. The T comes from Carnot's engine and counts from absolute zero.", mistake: "celsius", work: ["300 − 273 = 27", "27 × 500,000 × 0.000002 = 27 J"] },
        { value: 300000000, why: "You used 2 m³ in place of 2 cm³.", mistake: "units-slip", work: ["300 × 500,000 × 2 = 3 × 10⁸"] },
      ],
      solution: ["The rule of the tiny engine: heat = T × (rise in pressure per degree, volume held) × (change in volume).", "Everything is already in kelvins, pascals and cubic meters.", "300 × 500,000 = 150,000,000 Pa.", "150,000,000 × 0.000002 = 300 J."],
      sense: "Only 0.2 J of that goes into the push against the air. The rest pays for pulling the molecules a little farther apart.",
    },
    // In a real gas the molecules attract each other a little. Let such a gas rush into an empty flask.
    "10zn8qz": {
      idea: "heat-and-gauge", level: 2, options: [{ mistake: "energy-is-temperature" }, null, { mistake: "squeeze-warms" }],
      solution: ["No heat goes in, and the gas pushes against nothing, so it does no work either. The energy inside stays the same.", "But the molecules are farther apart now, and they attract each other, so it cost energy to pull them apart.", "Nothing brought in that energy, so it had to come out of their motion.", "Slower molecules mean a lower temperature, so it falls a little."],
      sense: "In a perfectly thin gas nothing pulls, so the temperature stays the same. For carbon dioxide at 20 atmospheres, it falls by a few degrees when the volume doubles.",
    },
    // You hang a weight on a rubber band and heat the band with a hair dryer.
    t8prsx: {
      idea: "rubber", level: 1, options: [null, { mistake: "like-metal" }, { mistake: "one-side-only" }],
      solution: ["Your lip told you that a band gives off heat when you stretch it.", "By the rule, heat out = T × (change in the pull per degree) × (stretch). Heat comes out, so the change in the pull per degree is positive.", "So at the same length, the hot band pulls harder, while the weight pulls just as before.", "The band wins and gets shorter until the two balance again. The weight rises."],
      sense: "A metal wire does the opposite. That's why overhead wires hang lower in summer.",
    },
    // A liter of water at 300 K swells by 0.27 cm³ for each degree. You raise the pressure by 100 atmospheres.
    yp2x76: {
      idea: "pressing", level: 1,
      typed: [
        { value: 2.7, why: "You left out the temperature.", mistake: "stopped-early", work: ["2.7 × 10⁻⁷ × 10⁷ = 2.7"] },
        { value: 72.9, why: "You used degrees Celsius. The T comes from Carnot's engine and counts from absolute zero.", mistake: "celsius", work: ["27 × 2.7 × 10⁻⁷ × 10⁷ = 72.9 J"] },
        { value: 0.0081, why: "You put the pressure in as atmospheres. One of them is 100,000 Pa.", mistake: "units-slip", work: ["300 × 2.7 × 10⁻⁷ × 100 = 0.0081"] },
      ],
      solution: ["Water at 300 K swells when you warm it, so it gives off heat when you press it.", "Heat out = T × (swelling per degree, pressure held) × (rise in pressure).", "2.7 × 10⁻⁷ × 10⁷ = 2.7, and 300 × 2.7 = 810 J."],
      sense: "It takes 4,200 J to warm the liter by one degree. So if the 810 J couldn't get out, it would get about 0.2 degrees warmer.",
    },
    // Water between 0 and 4 °C shrinks when warmed. What happens if you squeeze it suddenly at 2 °C?
    eareuj: {
      idea: "pressing", level: 2, options: [{ mistake: "squeeze-warms" }, { mistake: "energy-is-temperature" }, null],
      solution: ["Start with the rule for a slow squeeze: heat out = T × (swelling per degree) × (rise in pressure).", "This water shrinks when you warm it, so the swelling per degree is negative. Then the heat out is negative too, and that means heat goes in.", "In a sudden squeeze no heat can get in, so the water has to take it from its own warmth.", "So it cools a little."],
      sense: "It's a tiny effect, about 0.002 degrees for 10 atmospheres. What's surprising is that it goes down and not up.",
    },
    // A battery gives 1.20 V at 300 K. Its voltage falls by 0.0004 V for each degree.
    "15pv36i": {
      idea: "battery", level: 2,
      typed: [
        { value: 1.08, why: "The voltage falls, so the rate has a minus sign, and minus times minus is plus.", mistake: "wrong-sign", work: ["1.20 − 0.12 = 1.08 J"] },
        { value: 1.2, why: "That's the work for each coulomb. The battery also gives off some heat, and the chemicals pay for that too.", mistake: "one-side-only", work: ["1.20 V are 1.20 J for a coulomb"] },
        { value: 0.12, why: "That's only the heat that goes into the room.", mistake: "stopped-early", work: ["300 × 0.0004 = 0.12 J"] },
      ],
      solution: ["The work that goes out is 1.20 J for each coulomb.", "The heat from the room is T × (change in the voltage per degree) = 300 × (−0.0004) = −0.12 J. The minus means that heat goes out.", "The chemicals pay for what the room doesn't: 1.20 − (−0.12) = 1.32 J."],
      sense: "The account balances: 1.32 J come from the chemicals, and 1.20 J leave as work and 0.12 J as heat.",
    },
    // You warm two equal amounts of air by one degree, one in a rigid box, one under a sliding piston.
    "51nv7f": {
      idea: "open-pot", level: 1, options: [{ mistake: "held-wrong" }, null, { mistake: "one-side-only" }],
      solution: ["Both end up one degree warmer. The energy of thin air depends only on its temperature, so both have gained the same amount inside.", "In the box nothing moves, so no work is done and that's all it needs.", "Under the piston the air swells and pushes the outside air away. That's work, and it has to come in as heat too.", "So the one under the piston needs more, 29.1 J against 20.8 J for a mole."],
      sense: "Divide the two and you get 1.4, the γ of air.",
    },
    // To boil 1 kg of water at 373 K takes 2,260,000 J, and the volume grows by 1.67 m³.
    "1ngjcj2": {
      idea: "boiling-line", level: 2,
      typed: [
        { value: 1353, why: "You left out the temperature. It belongs on the bottom, with the volume.", mistake: "stopped-early", work: ["2,260,000 / 1.67 = 1,353,000 Pa"] },
        { value: 13.5, why: "You put in 100 degrees Celsius for T, but the rule counts from absolute zero.", mistake: "celsius", work: ["2,260,000 / (100 × 1.67) = 13,500 Pa"] },
        { value: 3630, why: "That's right in pascals, but the question asks for kilopascals.", mistake: "units-slip", work: ["2,260,000 / (373 × 1.67) = 3,630 Pa"] },
        { value: 0.272, why: "That's how the pressure of a gas in a locked box would climb. Here more and more water also turns into steam, so it climbs much faster.", mistake: "gas-rule", work: ["101.3 / 373 = 0.272 kPa"] },
      ],
      solution: ["Run the tiny engine on boiling water: L = T × (pressure per degree) × (change in volume).", "Turn it around: pressure per degree = L / (T × change in volume).", "373 × 1.67 = 623, and 2,260,000 / 623 = 3,630 Pa.", "That's 3.63 kPa."],
      sense: "It's about a thirtieth of the pressure of the air. The air loses about that much when you climb 300 meters.",
    },
    // Why does food cook faster in a pressure cooker?
    "6gxfw": {
      idea: "boiling-line", level: 1, options: [{ mistake: "pressure-brings-heat" }, null, { mistake: "one-side-only" }],
      solution: ["In an open pot the water boils at 100 °C and doesn't get any hotter, however big the flame is.", "In the closed pot the steam collects and presses on the water. A bubble can only hold itself open if its steam is as strong as that.", "So the water has to get hotter before it boils, up to about 120 °C at 2 atmospheres.", "At 120 °C the chemistry of cooking runs several times faster."],
      sense: "On a high mountain it's the other way around. The pressure is lower, so the water boils cooler and cooking takes longer.",
    },
    // A star's surface is 3 times hotter than another of the same size.
    "1xy240s": {
      idea: "glow", level: 1,
      typed: [
        { value: 3, why: "You made the light proportional to the temperature. But it goes as the fourth power.", mistake: "wrong-power", work: ["3 times as hot, 3 times the light"] },
        { value: 9, why: "You used T². You still need two more factors of T.", mistake: "wrong-power", work: ["3 × 3 = 9"] },
        { value: 12, why: "You multiplied by four. But a fourth power means that you use the number as a factor four times.", mistake: "wrong-power", work: ["4 × 3 = 12"] },
        { value: 27, why: "You left out one factor. The light goes as T × T × T × T.", mistake: "wrong-power", work: ["3 × 3 × 3 = 27"] },
      ],
      solution: ["The two stars are the same size, so only the light from each square meter counts.", "It goes as T⁴, and each of the four factors T is 3 times as large.", "3 × 3 × 3 × 3 = 81."],
      sense: "A star at 10,000 K and one at 3,300 K make a pair like this. You could see the hotter one from 9 times as far away.",
    },
    // Suppose ħ were only half as large.
    "13ouavm": {
      idea: "glow", level: 2,
      typed: [
        { value: 0.125, why: "You turned the fraction upside down. ħ is on the bottom, so a smaller ħ means more light.", mistake: "upside-down", work: ["½ × ½ × ½ = 0.125"] },
        { value: 2, why: "ħ is there with the third power, not just once.", mistake: "wrong-power", work: ["1 / 0.5 = 2"] },
        { value: 16, why: "The fourth power belongs to the temperature and to k. ħ comes in with the third.", mistake: "wrong-power", work: ["2 × 2 × 2 × 2 = 16"] },
        { value: 1, why: "The T⁴ stays as it is. But the constants decide how much light there is.", mistake: "engine-knows-all", work: ["T is the same, so nothing changes"] },
      ],
      solution: ["In σ = π² k⁴/(60 ħ³ c²), the ħ³ is on the bottom.", "If ħ is half as large, ħ³ is a half of a half of a half, which is an eighth.", "An eighth on the bottom means 8 times as much light."],
      sense: "Smaller lumps cost less, so kT could pay for more of the high frequencies, and they would light up.",
    },
    // Which of these could you NOT get from thermodynamics alone?
    "1xd1dzu": {
      idea: "glow", level: 2, options: [null, { mistake: "engine-knows-all" }, { mistake: "engine-knows-all" }],
      solution: ["Ask of each one whether it connects things you can measure, or whether it's just a number.", "The latent heat and the change in volume tell you how the boiling point moves with pressure. The tiny engine gives you that.", "The warmth on your lip tells you that hot rubber pulls harder. The engine gives you that too.", "The engine even gives you the T⁴ for light. But the σ in front is just a number, and for that you need the lumps of light."],
      sense: "It's always like this. The engine tells you how one thing goes with another, and one number is left over that you have to measure or work out from atoms.",
    },
  },
};
