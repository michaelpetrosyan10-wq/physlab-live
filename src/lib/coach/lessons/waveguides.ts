import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

/** As the lesson takes them: light goes 30 cm in a billionth of a second. */
const c = 3e8, EPS = 8.85e-12;
const { PI, sqrt, exp, log, sin, cos } = Math;

const mistakes: Mistake[] = [
  {
    id: "stream-of-stuff", habit: "everyday", name: "Pictured a stream in a pipe",
    thinking: "Water comes out of a tap because water runs through the pipe. So it's natural to think that electrons run to the lamp and bring the energy along, or that a wave stops, splits and flows on wherever a stream would.",
    why: [
      "In a lamp cord the electrons creep along by less than a millimeter each second. If they had to bring the energy, you'd wait for hours after flipping the switch. And in household wiring they only jiggle back and forth, so none of them ever arrives.",
      "A stream also can't do what waves do. Pour two streams of water together and you always get more water, but two waves that meet in opposite step cancel out.",
    ],
    fix: "Look at the space between the conductors, or inside the pipe. The fields there hold the energy, and it moves along with them. The metal only guides them.",
    always: "Ask what the fields do in the gap, not where the electrons go.",
  },
  {
    id: "ohms-are-copper", habit: "names", name: "Thought the printed ohms were the copper's",
    thinking: "Ohms have always told you how hard it is to push a current through something. So the ohms printed on a cable seem to belong to something in it, either the copper that holds the current back or the plastic that lets a little through.",
    why: [
      "Cut the cable in half. Each piece has only half the resistance, because its copper is half as long, but the number printed on it is still the same. So that number can't belong to the copper.",
      "Besides, anything that resists a current gets warm. A good cable takes in a wave with 50 volts for each ampere and stays cool. The energy isn't used up. It fills more and more cable and comes out again at the far end.",
    ],
    fix: "Read the number as a ratio: in a wave running along the cable, that many volts come with each ampere. An ohmmeter can't see it, because it sends a steady current.",
    always: "The printed ohms are volts for each ampere in a running wave.",
  },
  {
    id: "left-out-squares", habit: "scaling", name: "Missed a square or a root",
    thinking: "You had the right quantities, but one of them goes in as a square, or under a root, and that got lost. Or maybe a square slipped in where it doesn't belong. With prices and distances nothing is ever squared, so nothing warns you.",
    why: [
      "Energy goes as the square. Two volts drive twice the current that one volt does, and each ampere also brings twice as much energy, so you get four times the power. That's why a wave with half the voltage has only a quarter of the energy.",
      "And the rule of the pipe is the Pythagorean theorem. Walk 3 m along a wall and 4 m away from it, and you're 5 m from where you started, not 7. In the same way, it's the squares of π/a and of k that add up.",
    ],
    fix: "Write the rule down with its squares and roots before you put in numbers. Then ask whether the question is about the field or about its energy, because only the energy goes as the square.",
    always: "Energy goes as the square, and in the pipe the squares add.",
  },
  {
    id: "like-a-divider", habit: "limits", name: "Split the voltage like two resistors",
    thinking: "The cable has its ohms, and so does whatever is at its end. With resistors you've learned to compare the two directly, one over the other, or each with its share of the total. This looks just the same.",
    why: [
      "Test it with equal numbers, 50 Ω at the end of a 50 Ω cable. Sharing gives you one half. But then half the wave would turn back exactly where the end fits perfectly, and that's the one place where nothing turns back.",
      "Tie a rope to another rope of the same kind and send a bump along it. The bump doesn't notice the knot. It takes a difference to make an echo, like a thicker rope or a wall, and that's why the difference R − z₀ is on top.",
    ],
    fix: "Put the difference on top and the sum below: (R − z₀)/(R + z₀). Then equal ohms give zero, as they should.",
    always: "Difference over sum, so equal ohms give no echo.",
  },
  {
    id: "echo-sign", habit: "direction", name: "Lost track of which way up the echo is",
    thinking: "You notice how large an echo is, and a size has no sign. So it's easy to add where the two waves work against each other, or to miss that one of them comes back upside down.",
    why: [
      "Tie a rope to a door handle and send a bump along it. It comes back upside down, because the handle doesn't move and the two waves have to cancel there. Leave the end free, and the bump comes back right side up.",
      "A cable does the same thing. Where the wire and the tube touch, the voltage has to be zero, so the echo is the arriving wave turned over. Where the cable is cut open, no current can flow on, and the two voltages add up to twice as much.",
    ],
    fix: "Keep the sign of R − z₀. Fewer ohms than the cable turn the echo over, and more ohms don't. Then add the two waves with their signs.",
    always: "Fewer ohms than the cable: upside down. More ohms: right side up.",
  },
  {
    id: "half-or-whole", habit: "reading", name: "Mixed up a wave and part of a wave",
    thinking: "This lesson uses whole wavelengths, halves and quarters, and in a drawing a single hump can look like a whole wave. So it's easy to pick the wrong one.",
    why: [
      "Draw one full wave: up, back through the middle, down, and back again. It passes through zero not only at its ends but also halfway, so two neighboring zeros are half a wave apart.",
      "Now take two walls where the field has to be zero. The longest wave that can do that has a single hump between them, and that hump is half a wave. So the whole wave is twice as long as the pipe is wide.",
    ],
    fix: "Sketch one full wave and mark the piece you have. From one zero to the next is a half, and from a zero to the peak is a quarter.",
    always: "Zero to zero is half a wave. Zero to peak is a quarter.",
  },
  {
    id: "long-waves-pass", habit: "everyday", name: "Let the long waves through",
    thinking: "When the neighbors have a party, the bass comes through every wall and the high notes don't. Long, slow waves seem to get everywhere, so it makes sense to expect that in a pipe too.",
    why: [
      "With the bass, the wall itself moves along. But a metal wall doesn't move along with a radio wave. It forces the field next to it to be zero. A wave in the pipe has to get from zero at one wall to zero at the other, and a wave that's too long can't bend that quickly.",
      "Look at the door of a microwave oven. Light comes through its little holes, because light waves are thousands of times shorter than the holes are wide. The oven's own 12 cm waves stay inside.",
    ],
    fix: "Compare the wave with twice the width of the pipe. Shorter waves, the ones with a high frequency, get in, and longer ones don't.",
    always: "A pipe lets short waves and high frequencies through and stops the rest.",
  },
  {
    id: "wrong-side", habit: "picture", name: "Measured the wrong side",
    thinking: "The electric field points up, so it seems like the height is what has to fit. And since an opening has two sides, it's easy to take one for the other.",
    why: [
      "An upright field sticks straight out of the floor and the ceiling, and that's allowed at any height, because charges in the metal can hold the ends of its lines. It can be the same all the way up, so the height doesn't ask for anything.",
      "The side walls are different. There the upright field would run along the metal, so it has to be zero. On its way from one side wall to the other it has to rise and fall again, and that's where the half wave has to fit.",
    ],
    fix: "Ask which walls the field runs along, because the half waves have to fit between those two. The floor and the ceiling take over only when the pattern is turned on its side.",
    always: "Half waves fit between the walls that the field runs along.",
  },
  {
    id: "even-steps", habit: "scaling", name: "Expected even steps",
    thinking: "Twice as far means twice as much. That's how it works with a rope, a road and a bill, so you worked as if every step brought the same amount.",
    why: [
      "Take sunglasses that let a tenth of the light through, and put a second pair on top. The second pair passes a tenth of what's left, so together they pass a hundredth, not a twentieth. Every step takes its share of what's still there.",
      "A logarithm is the same thing seen from the other side. Tubes 4, 8 and 16 times as wide as their wire have the logarithms 1.39, 2.08 and 2.77, so each doubling adds the same bit, 0.69. When you go from 8 to 16 the width doubles, but the ohms grow by only a third.",
    ],
    fix: "When every step brings the same factor, multiply once for each step. When there's a logarithm in the rule, take the logarithm first.",
    always: "The same share at each step means multiply, not add.",
  },
  {
    id: "too-weak", habit: "cause", name: "Looked at strength instead of fit",
    thinking: "If something doesn't arrive, you figure it was too weak, or something on the way soaked it up. That's how it works with a voice in the fog, or a lamp behind a curtain.",
    why: [
      "Make the station ten times as strong. Then the field at the mouth of the pipe is ten times as strong, and so is the field everywhere inside. Far below the limit it still drops to 1/23 of its value after one width, so you've gained nothing in distance.",
      "And nothing soaks it up. If the walls are perfect, no heat appears anywhere in the pipe. All the energy turns around at the mouth and goes back out.",
    ],
    fix: "Ask first whether the wave fits. If it doesn't, strength won't help, and if it does, it runs whether it's weak or strong.",
    always: "First ask if it fits, and only then how strong it is.",
  },
  {
    id: "crests-or-signal", habit: "names", name: "Mixed up the crests and the signal",
    thinking: "In open space both go at the speed of light, so you've never had a reason to keep them apart. In a pipe they split up, and the crests are the part you see in the drawings.",
    why: [
      "Throw a rock the size of your fist into a pond and watch closely. The little crests go faster than the ring they belong to. They appear at its back edge, run through it and vanish at its front, and it's the ring that decides when something reaches the shore.",
      "In a pipe the crests go at c divided by the root, and the signal goes at c times the root. Since the root is less than 1, the crests are always above c and the signal is always below. If your signal comes out faster than light, you've found the crests.",
    ],
    fix: "News and energy go with the signal, at c times the root. The crests go at c divided by the root, and they don't carry anything.",
    always: "Signal below c, crests above c, and the two multiply to c².",
  },
  {
    id: "as-in-the-open", habit: "limits", name: "Worked as if in open space",
    thinking: "You learned about waves in open space, where they run at c, the distance between crests is c divided by the frequency, and both fields rise and fall together. That always worked, because there was nothing around the waves.",
    why: [
      "In a pipe the wave zigzags. If you cross a street at a slant, again and again, you get ahead more slowly than someone who walks straight on. Just above the limit, a wave goes almost straight across and hardly gets ahead at all.",
      "Its crests are slanted too, so they're farther apart along the wall. A wave that's 3 cm long in open space can measure 4 cm in the pipe. In a cable it's the filling that makes the difference, and with solid plastic inside, the wave goes at only about two thirds of c.",
    ],
    fix: "Start with c and the wavelength in open space, but don't stop there. Ask what the pipe, or the plastic, does to them.",
    always: "Inside a pipe or a filled cable, c is only where you start.",
  },
  {
    id: "metal-rule", habit: "picture", name: "Forgot the rules at the metal",
    thinking: "In the drawings the field fills the pipe, and the walls look like nothing more than a frame. So a field that runs along a wall doesn't look wrong, and neither does one that stays inside when nothing changes.",
    why: [
      "Metal is full of electrons that can move. If an electric field ran along the wall, they'd rush along it until the field was gone. So right next to good metal an electric field can only stick straight out, or be zero.",
      "A magnetic field does the opposite. It lies flat along the metal, and the current under it flows at right angles to it. And when nothing changes, all of a connected piece of metal is at one voltage, so there can't be a field in the empty space inside it.",
    ],
    fix: "Look at the walls first: electric field straight out or zero, magnetic field flat, and current at right angles to the magnetic lines.",
    always: "At the wall: E straight out or zero, B flat, current across B.",
  },
  {
    id: "part-left-out", habit: "part", name: "Left out one part",
    thinking: "One thing in the problem stands out, and you worked with that. But something quieter belongs to it too, like the trip back, the second field, the second side, the places where the field is weak, or whatever else is connected at the same point.",
    why: [
      "Shout at a cliff and count the seconds until the echo. The sound has gone there and back, so if you forget the trip back, the cliff seems twice as far away as it is.",
      "The energy in a pipe works like that too. The field is at its peak only in the middle and only for a moment, so on average you get just a quarter of the peak energy. And besides the electric field there's a magnetic one that holds just as much again.",
    ],
    fix: "Before you calculate, list everything that counts: there and back, electric and magnetic, across and up, strong places and weak ones.",
    always: "Make a list first: both ways, both fields, both sides, all places.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. It's a number from partway through, but since it took some work to get there, it felt like the answer.",
    why: [
      "Many numbers in this lesson look alike. The root √(1 − (ω₀/ω)²) might be 0.8, and then the signal goes at 0.8 of c, but the time it takes through the pipe is still one step away.",
      "The units can tell you. A limit of 5 GHz isn't a speed, and joules in each meter of pipe aren't watts yet.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but you multiplied where you should divide, or used one of them in place of another. A formula with roots and fractions is easy to turn upside down.",
    why: [
      "Ask which way the answer should go. A wider pipe lets longer waves in, so its lowest frequency has to go down. If your answer goes up with the width, the fraction is upside down.",
      "It's the same with the root √(1 − (ω₀/ω)²), which is always less than 1. Multiplying by it makes a number smaller, and dividing by it makes the number larger. You know which one a signal needs, because it has to stay below c.",
    ],
    fix: "Before you trust a formula, imagine one of the numbers much larger and see if the answer moves the right way.",
    always: "Make one number huge and see which way the answer moves.",
  },
];

/** A number below the line. With a power of ten in it, it needs brackets. */
const under = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
/** A number on the way to the answer keeps one digit more, so that the next line comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** √(1 − (limit / frequency)²): the root on which everything in a pipe hangs. */
const rootOf = (limit: number, f: number) => sqrt(1 - (limit / f) ** 2);
/** How sharply a field must bend to start at zero at one wall and reach zero at the other after so many humps. Found by walking across in small steps. */
const bendAcross = (wide: number, humps = 1): number => solve((K) => {
  const h = wide / 500;
  let y = 0, s = 1;
  for (let i = 0; i < 500; i++) { s -= (K * K * y * h) / 2; y += s * h; s -= (K * K * y * h) / 2; }
  return y;
}, ((humps - 0.4) * PI) / wide, ((humps + 0.4) * PI) / wide);
/** The angle of the zigzag: a row of mirror images, `a` apart, each half a wave behind its neighbor. */
const zigzag = (wave: number, a: number) => solve((t) => a * sin(t) - wave / 2, 0, PI / 2);
/** How fast a bump goes, from the steepness of the curve ω against k. All in units where c = 1 and the limit is `limit`. */
const bumpSpeed = (limit: number, f: number) => { const k = solve((x) => x * x + limit * limit - f * f, 0, f); return slope((x) => Math.hypot(x, limit), k, 1e-4 * k); };
/** The voltage of the echo: tried out until volts and amperes at the end suit the resistor. */
const echoOf = (V: number, z: number, R: number) => solve((W) => V + W - (R * (V - W)) / z, -V, V);

const ideas: Idea[] = [
  {
    id: "fields-carry", name: "The fields carry it, the metal guides", concept: true,
    spot: "The question asks how energy or news gets along a line, what the ohms on a cable mean, or where the fields and currents are in a pipe.",
    teach: [
      "Speak into one end of a long metal tube, and a friend at the other end hears you. What went through it? Not the metal, and not your breath either. The air in the tube passed along a pattern of pressure, and the metal only kept it together.",
      "A cable does the same with fields. Electric lines run from the wire to the tube, magnetic lines go around the wire, and there's energy everywhere between them. As the pattern moves along, its energy goes with it at close to the speed of light, while the electrons in the metal hardly move. In a wave like that, volts and amperes always come in one fixed ratio, and that's the number of ohms printed on the cable.",
      "A pipe has no inner wire, so everything is decided at the walls, and three rules are enough. An electric field sticks straight out of metal, or is zero there. A magnetic field lies flat along the metal. And the current in the wall flows at right angles to the magnetic field next to it.",
      "If nothing changes in time, all the metal of a pipe is at one voltage, and there's no field inside. It takes two separate conductors to carry a steady voltage.",
    ],
    see: {
      demo: { plot: "cableflow" },
      guess: "This cable has a wire with a radius of 1 mm inside a tube with a radius of 5 mm. The curves show how strongly the energy flows at each distance from the center, and how much of the power is inside that distance. How much of it do you expect inside the copper wire?",
      saw: "None at all. The flow starts at the surface of the wire and is strongest right there, in the empty space. Half of the power passes within 2.2 mm of the center, and all of it goes between the wire and the tube.",
    },
    plan: [
      "Find where the fields are, between the two conductors or in the empty space inside the pipe.",
      "Go to the walls: E straight out or zero, B flat, and the current across B.",
      "Ask if anything changes in time. A steady voltage needs two separate conductors.",
      "Read printed ohms as volts for each ampere in a running wave.",
    ],
    say: {
      ask: "A friend says, \"The electrons in our wires only jiggle back and forth. So how can the power station send me anything?\"",
      points: ["The electrons aren't what arrives", "There are fields in the space around and between the wires", "The fields hold energy, and it moves along with them", "The wires only guide the fields"],
      model: "You're right about the electrons. None of them comes from the power station. But there's an electric field between the two wires and a magnetic one around them. These fields hold energy, and they run along the wires at close to the speed of light. The wires only show them where to go, and at your lamp the energy leaves the fields and turns into light and heat.",
    },
    step: "Two wires",
    before: { lesson: "maxwells-equations", what: "how the two fields keep each other going and travel through space together" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, far] = r.pick([["a doorbell", 12], ["a garden lamp", 30], ["a street lamp", 200], ["a water pump", 80], ["a heater", 8]] as const);
          return {
            question: `You flip the switch for ${thing}, ${far} m of cable away. Electrons in the wire drift along by less than a millimeter each second. So why does it start right away?`,
            right: ["The fields that push the electrons get there at nearly light speed", "There are electrons everywhere in the wire already. Only the fields have to travel, and they bring the energy too. That takes them less than a millionth of a second."],
            wrong: [
              ["The electrons at the switch race to it and bring the energy", `At less than a millimeter each second they'd need hours for ${far} m, and with alternating current they turn around before they get anywhere.`, "stream-of-stuff"],
              ["The slow drift is only an average, and the fastest electrons arrive at once", "Electrons do dash around at great speed, but in every direction. After a tiny distance they bump into something and start over, so none of them gets through.", "stream-of-stuff"],
            ],
            solution: ["Ask what has to arrive. It isn't electrons, because the wire is full of them from end to end.", "What has to arrive is the electric field that pushes them, and the energy that comes with it.", "Fields run along a cable at close to the speed of light, so you can't notice any delay."],
            sense: `Light goes ${far} m in ${num((far / c) * 1e9)} billionths of a second.`,
            because: "If a garden hose is already full, water comes out of the far end as soon as you open the tap, though it isn't the water that just went in. In the wire, too, it's the push that travels and not the stuff.",
          };
        },
        (r) => {
          const z = r.pick([50, 75, 93]), s = r.pick([5, 10, 20]), times = r.pick([2, 4, 5, 10]), l = s * times;
          return {
            question: `A store sells the same ${z} Ω cable on two rolls, one with ${s} m and one with ${l} m. How many ohms are printed on the longer one?`,
            right: [`${z} Ω`, "It's the ratio of volts to amperes in a wave that runs along the cable, and that ratio is the same everywhere on it."],
            wrong: [
              [`${num(z * times)} Ω`, "You let the ohms grow with the length, as the resistance of the copper does. But the printed number has nothing to do with the copper.", "ohms-are-copper", [`${times} times as long`, `${times} × ${z} = ${num(z * times)} Ω`]],
              [`${num(z / times)} Ω`, "You divided the ohms up over the length. But they aren't something that a roll has a certain amount of.", "ohms-are-copper", [`${z} / ${times} = ${num(z / times)} Ω`]],
            ],
            solution: ["The printed ohms tell you how many volts come with each ampere in a running wave.", "A wave in the middle of the cable can't know how long the roll is, so the length can't matter.", `It's ${z} Ω on both.`],
            sense: "That's why it can be printed on the plastic over and over, all along the cable.",
            because: "The ratio is √(L₀/C₀), the root of two numbers that both belong to one meter. A longer roll has more meters, but they're all the same.",
          };
        },
        (r) => {
          const [source, volts] = r.pick([["a car battery", 12], ["a small battery", 9], ["a solar panel", 18], ["a phone charger", 5]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} has an empty copper pipe and wants to light a lamp at the far end with the steady ${volts} V from ${source}. Can the inside of the pipe carry the energy, as it does with radar waves?`,
            right: ["No, there's no steady voltage inside a single conductor", "All the metal of the pipe is at one voltage. A steady voltage needs two conductors that don't touch, and a pipe is only one."],
            wrong: [
              ["Yes, the empty inside takes the place of the second conductor", "The inside can hold a field only if it changes, and quickly enough. A steady voltage needs charge on two pieces of metal.", "metal-rule"],
              ["Yes, as long as the source is strong enough", "More volts don't help. Whatever voltage you give the pipe, all of it is at that voltage, so there's no difference left inside.", "too-weak"],
            ],
            solution: ["A battery has two poles, plus and minus, and each one needs its own conductor.", "The pipe is all one piece of metal. When nothing changes, all of it is at one voltage.", "So there's no field inside and no energy flows through it. An inner wire would fix that."],
            sense: "That's why a television cable has a wire in the middle. It can also carry a steady supply up to the antenna.",
            because: "A pipe has a lowest frequency for its waves, and a steady voltage has the frequency zero. That's below the limit of any pipe, no matter how wide.",
          };
        },
        (r) => {
          const line = r.pick(["The picture for a television comes down a round cable from the antenna", "A computer is connected to the office network by a cable with pairs of wires", "A power line with two bare wires feeds a farmhouse", "A microphone is connected to its amplifier by a round cable"]);
          return {
            question: `${line}. Where does the energy travel?`,
            right: ["In the space between the conductors, with the fields", "That's where the electric and magnetic fields are, and the energy is in them."],
            wrong: [
              ["Inside the copper, with the electrons", "There's hardly any field inside good copper, so there's hardly any energy there to move along. The electrons only creep or jiggle.", "stream-of-stuff"],
              ["In a thin layer of copper at the surface, where the current runs", "When the changes are fast, the current does run in a thin skin. But the energy that goes in there only turns into heat. The energy that arrives came along outside the metal.", "stream-of-stuff"],
            ],
            solution: ["Energy is where the fields are: ½ ε₀ E² + ½ ε₀ c² B² in every cubic meter.", "Between two conductors with a voltage and a current, there's both an E and a B.", "Inside good metal there's almost none, so the energy runs through the space between the conductors."],
            sense: "The metal is there to guide the wave, the way a tube guides your voice.",
            because: "Fill that space with plastic instead of air and the wave slows down, though nothing about the copper has changed. So that must be where the wave is.",
          };
        },
      ],
      2: [
        (r) => {
          const len = r.pick([10, 20, 40]), z = r.pick([50, 75]), copper = len * 0.05;
          return {
            question: `At the far end of a ${len} m roll of ${z} Ω cable, someone lets the wire touch the tube. An ohmmeter at the near end now shows ${num(copper)} Ω. Is the cable faulty?`,
            right: [`No, the meter sees only the copper in the cable`, `The ${z} Ω is the ratio of volts to amperes in a running wave. The meter sends a steady current out and back, and to that current the cable is just two long pieces of metal.`],
            wrong: [
              [`Yes, a good cable would show ${z} Ω`, `The meter can't see the ${z} Ω. It would show it only for the instant before the first echo is back.`, "ohms-are-copper"],
              [`No, it takes ${num((len * z) / copper)} m of cable to reach ${z} Ω`, `With that much cable, the copper happens to have ${z} Ω. But the printed number is the same for one meter as for a thousand.`, "ohms-are-copper", [`${num(copper)} Ω for ${len} m`, `${z} / ${num(copper)} × ${len} = ${num((len * z) / copper)} m`]],
            ],
            solution: ["Think about what the meter does. It sends a small steady current and compares it with the voltage.", `The steady current goes through ${len} m of copper out and ${len} m back, and that's where the ${num(copper)} Ω comes from.`, `The ${z} Ω belongs to a wave on its way, as volts for each ampere. A meter that uses a steady current never sees it.`],
            sense: "Copper this thick has a few hundredths of an ohm for each meter there and back, so the reading is about right.",
            because: "If the far end is open, the same meter shows no connection at all. A property of the cable itself wouldn't change with what somebody does at its end.",
          };
        },
        (r) => {
          const V = r.pick([5, 9, 12, 24]), z = r.pick([50, 75]), end = r.pick(["open", "connected to a lamp", "short-circuited"]);
          return {
            question: `A ${V} V battery is connected to a very long ${z} Ω cable. The far end is ${end}. What does the battery notice at first, before any echo is back?`,
            right: [`The same ${num((V / z) * 1000)} mA as with a ${z} Ω resistor, whatever is at the end`, "The front of the wave doesn't know about the end yet. While it's traveling, each ampere comes with that many volts."],
            wrong: [
              ["No current, until the wave has found out if the circuit is closed at the far end", "The current doesn't have to get through to the end. It charges the first piece of cable, then the next, and so on.", "stream-of-stuff"],
              ["A huge current, since copper has hardly any ohms", "It isn't the copper that limits the current. It's how much new cable has to be charged each second.", "ohms-are-copper"],
            ],
            solution: ["When you connect it, a front starts running along the cable. Behind it the cable is charged, and ahead of it nothing has happened yet.", `As long as the front is running, volts and amperes are tied together: V/I = ${z} Ω.`, `So ${V} / ${z} = ${num(V / z)} A flows, which is ${num((V / z) * 1000)} mA. Only the echo from the end can change that.`],
            sense: "This doesn't heat anything up. The energy goes into the fields of more and more cable.",
            because: "News can't travel faster than light. If the battery felt right away what's at the far end, you could use that to send messages faster than light.",
          };
        },
        {
          question: "You want to look into a pipe while a wave is running, through a narrow slot that you saw into its wall. The pipe is wide and low, and carries the simplest pattern. Where does a slot do the least harm?",
          right: ["Down the middle of the wide side, along the pipe", "There B points across the pipe, so the current flows along it. The slot runs parallel to the current and doesn't cut any of it."],
          wrong: [
            ["Across the wide side, from one side wall to the other", "In the middle of the wide side the current flows along the pipe. This slot cuts right through it, and the wave leaks out.", "metal-rule"],
            ["Along the side wall, halfway up", "At the side walls B points along the pipe, so the current flows straight up and down. A slot along the pipe cuts it.", "metal-rule"],
          ],
          solution: ["A slot does harm when it interrupts a current, so first find the currents.", "They flow at right angles to the B next to them. In the middle of the wide side B points across, so the current runs along the pipe.", "At the side walls B points along the pipe, so the current runs up and down.", "Only the slot along the middle of the wide side stays parallel to the current."],
          sense: "Turn this around and you have an antenna. The flat radar antennas on ships have slots that cut the current on purpose, to let the waves out.",
          because: "The pattern is the same to the left and to the right of the middle line, so no current has a reason to cross that line. A slot on it doesn't interrupt anything.",
        },
        {
          question: "You push a short wire into a pipe through a hole, to pick up as much of the wave as possible. The pipe is wide and low, and carries the simplest pattern. How should the wire stand?",
          right: ["Upright, in the middle of the wide side", "A wire picks up the field that runs along it. The field points from floor to ceiling, and it's strongest in the middle."],
          wrong: [
            ["Upright, close to a side wall", "Close to the side walls the electric field is nearly zero, because it would run along the metal there. The wire would pick up almost nothing.", "metal-rule"],
            ["Lying across the pipe, from one side wall toward the other", "The field points up, so none of it runs along this wire, and nothing pushes the electrons toward either end.", "metal-rule"],
          ],
          solution: ["Electrons in a wire can only be pushed along it, so the wire has to point the same way as the electric field.", "In this pattern the field runs from floor to ceiling, so the wire stands upright.", "From wall to wall the field is half a sine, zero at the side walls and largest in the middle. So that's where the wire goes."],
          sense: "That's also how you get a wave into the pipe. A wire that's good at picking up waves is good at sending them.",
          because: "Look at it the other way. A wire picks up nothing right next to a side wall, because no field runs along good metal. The place farthest from both side walls is the middle.",
        },
        (r) => {
          const [what, who] = r.pick([["an amplifier on a mast", "a radio amateur"], ["a satellite receiver on the roof", "a school"], ["the receiver in front of a satellite dish", "a family"]] as const);
          return {
            question: `One line has to do two jobs for ${who}: carry a steady 12 V supply up to ${what}, and bring signals of a few billion swings per second back down. Should it be a cable with an inner wire, or a hollow pipe?`,
            right: ["Only the cable, because a pipe can't carry a steady voltage", "Two separate conductors carry everything, starting with a steady current. A pipe has a lowest frequency."],
            wrong: [
              ["Only the pipe, because in the cable the inner wire is in the way", "At these frequencies the thin wire does cost some energy. But without it there's no second conductor, and nothing to hold the 12 V.", "metal-rule"],
              ["Either one, since both of them are good metal", "It isn't about how good the metal is. A steady voltage needs one conductor for plus and another one for minus.", "metal-rule"],
            ],
            solution: ["Take the two jobs one at a time. The fast signals run in both, if the pipe is wide enough.", "The steady 12 V needs two conductors that don't touch.", "The cable has them, the wire and the tube. The pipe is only one, and below its limit nothing runs. So it has to be the cable."],
            sense: "This is how most satellite dishes on houses work, with the supply going up and the signal coming down in one cable.",
            because: "Think of the field lines of a steady voltage. They have to start on one conductor and end on another. In a hollow pipe, a line that starts on the wall would have to end on the same metal, at the same voltage.",
          };
        },
      ],
      3: [
        {
          question: "In a cable the current goes out along the wire and comes back along the tube. But a pipe is a single conductor. How can there be currents in its walls, with no other conductor to bring them back?",
          right: ["They flow back half a wave farther on, through the side walls", "Between floor and ceiling, where there's no metal, a changing electric field closes the circuit. The pattern of plus and minus on floor and ceiling moves along with the wave, and the currents carry the charge from one patch to the next."],
          wrong: [
            ["They flow back along the outside of the pipe", "The current stays in a thin skin on the inside. Good metal doesn't let anything through, and that's why the pipe doesn't leak.", "stream-of-stuff"],
            ["Electrons jump back through the empty space, from ceiling to floor", "Nothing jumps across. The changing field between floor and ceiling does the job that a current would do.", "stream-of-stuff"],
          ],
          solution: ["The electric lines end on charges. There's a patch of plus on the ceiling here, say, and a patch of minus half a wave farther on.", "As the pattern moves along, the charges have to move too. So currents flow between the patches, and some of them go down the side walls.", "There's no metal in the middle between ceiling and floor. But the electric field there is changing, and that counts as a current, as it does in a capacitor.", "Together these make closed loops, so there's no need for a second conductor."],
          sense: "One of these loops is only half a wave long, a few centimeters. In a cable with a steady current it's as long as the cable.",
          because: "Look at it from the side of B. Its lines form flat closed loops in the pipe, and something has to pass through the middle of each loop. That something is the changing upright field.",
        },
        (r) => {
          const side = r.pick(["to the right", "to the left"]), other = side === "to the right" ? "left" : "right", same = side === "to the right" ? "right" : "left";
          return {
            question: `A strong wave runs ${side} through a pipe. Next to it is a second pipe, connected by two small holes a quarter of a wavelength apart. You want to measure only the weak echo that comes back. Where does the detector go?`,
            right: [`At the ${other} end of the second pipe`, `The echo runs to the ${other}, and in the second pipe its two samples add up in that direction. The samples of the strong wave cancel there.`],
            wrong: [
              [`At the ${same} end of the second pipe`, `There the two samples of the strong wave are in step and add up. You'd be measuring the strong wave, not the echo.`, "stream-of-stuff"],
              ["In the middle, between the two holes", "Between the holes you have samples of both waves, and nothing has canceled yet. That only happens once you're past both holes.", "stream-of-stuff"],
            ],
            solution: [`In its own direction, both paths of the strong wave are a quarter wavelength long. So it shows up at the ${same} end.`, "Going backward, the part that uses the second hole goes a quarter there and a quarter back. That's half a wave more, so the two parts cancel.", `For the echo everything is reversed. Its samples add up at the ${other} end and cancel at the ${same} end.`, `So a detector at the ${other} end hears the echo alone.`],
            sense: "Radar crews watch the echo this way while the transmitter is running. If it suddenly grows, something in the pipe is broken.",
            because: "Imagine there's no echo at all. Then a good echo meter has to read zero, and the only end where the strong wave leaves nothing is the one it's moving away from.",
          };
        },
        {
          question: "A joint has four arms: the left and right ends of a straight pipe, an arm on its side, and an arm on top. The top arm takes in only the difference between what comes from the left and the right, and the side arm only what they have in common. Two equally strong waves arrive from left and right, exactly in step. Where do they go?",
          right: ["All of it into the side arm, since they're in step", "The two are alike, so there's no difference between them. Everything they have is in common."],
          wrong: [
            ["Half into the side arm and half into the top arm", "Water would split up like that. But a wave goes where its pattern fits, and with two equal waves there's no difference left for the top arm.", "stream-of-stuff"],
            ["Straight ahead, each one out the opposite end", "In a plain pipe they would. But at this joint each one also splits, and the parts that would go straight on cancel, because the two are in step.", "stream-of-stuff"],
          ],
          solution: ["Don't think of water splitting up. Ask in which arm the two waves help each other.", "The top arm takes left minus right. The two are equal and in step, so that's zero.", "The side arm takes what they have in common, and there they add up.", "The energy has to go somewhere, and the side arm is the only way out."],
          sense: "Turn one of the two upside down, and it all comes out the top instead. That's how radar sets compare two signals.",
          because: "Run it backward, like a movie. A wave that comes in through the side arm splits into two equal ones in step, one to the left and one to the right. Played backward, those two come in and leave through the side arm.",
        },
        {
          question: "In open space, both fields of a light wave are at right angles to its direction. Why can't a wave like that run in a hollow pipe, even though it runs well in a cable with an inner wire?",
          right: ["The magnetic lines would have nothing to go around", "Lines that lie across the pipe have to be closed loops, and something must pass through each loop, either a current or a changing electric field along the pipe. The hollow pipe has no wire, and a field along the pipe is exactly what this wave doesn't have."],
          wrong: [
            ["The inner wire makes the cable a better conductor", "It isn't about how good the metal is. A silver pipe can't carry a wave like that either.", "stream-of-stuff"],
            ["Electric fields can't point across a pipe", "They can. From floor to ceiling the field sticks straight out of the metal, and that's allowed. The trouble is with the magnetic lines.", "metal-rule"],
          ],
          solution: ["Magnetic lines never end. If they lie entirely across the pipe, they have to close there, in loops.", "The fourth law says what a loop of B needs: a current through it, or a changing electric field through it.", "In the cable, the inner wire goes through all the loops. In the hollow pipe there's no wire.", "That leaves a changing E along the pipe. But then E isn't entirely across the pipe anymore."],
          sense: "So the pipe has to make do with patterns where one of the two fields has a part along it. Each of them has a lowest frequency.",
          because: "Try it at frequency zero. A wave with both fields across would work there too, as it does in a cable. But then you could have a steady voltage inside a single hollow conductor, and we know you can't.",
        },
        (r) => {
          const where = r.pick(["the electric field in the middle of the pipe is just at its peak", "the electric field in the middle of the pipe has just reached its highest value"]);
          return {
            question: `In the simplest pattern the magnetic field has a part along the pipe, and it's strongest at the side walls. At one place, ${where}. What is this part of B doing there at that moment?`,
            right: ["Passing through zero, because it's changing fastest now", "The slope of E from wall to wall is steepest at that moment, so this part of B changes fastest. And a swinging field changes fastest as it goes through zero."],
            wrong: [
              ["It's at its peak too, because E and B swing together", "That's true of the part across the pipe, as in open space. The part along the pipe comes from the other slope and is a quarter of a cycle off.", "as-in-the-open"],
              ["It's always zero, because the electric field is zero at the walls", "E is zero at the wall, but its slope is steepest there, and it's the slope that makes B change.", "metal-rule"],
            ],
            solution: ["The law of induction says that where E has a slope, B changes, and the steeper the slope, the faster it changes.", "From wall to wall E is half a sine. It's zero at the walls, but that's also where it's steepest.", "When E is at its peak, that slope is as steep as it gets, so this part of B is changing fastest right now.", "Anything that swings changes fastest as it passes through zero. So B along the pipe is zero at this moment."],
            sense: "It's like a pendulum, which is fastest at the lowest point, right where its displacement is zero.",
            because: "Energy flows where E and B are at right angles and in step. If the part along the pipe were in step with E, it would send energy into the side walls, and perfect walls don't take any.",
          };
        },
        (r) => {
          const [m, n] = r.pick([[1, 0], [0, 1], [2, 0]] as const);
          return {
            question: `Some patterns have an electric field that points partly along the pipe. Someone suggests a pattern like that with ${m} half wave${m === 1 ? "" : "s"} from side to side and ${n} from floor to ceiling. What's wrong with it?`,
            right: ["That field has to be zero at all four walls, and it isn't", `The field along the pipe is parallel to all four walls, so it needs at least one half wave each way. With ${n === 0 ? "none from floor to ceiling, it wouldn't be zero at the floor" : "none from side to side, it wouldn't be zero at the side walls"}.`],
            wrong: [
              ["Nothing, half waves in one direction are enough", "That's enough when the field sticks straight out of two of the walls. A field along the pipe doesn't stick out of any of them.", "metal-rule"],
              ["It works only with a very strong transmitter", "Strength doesn't change what the metal allows. The field has to be zero there, weak or strong.", "too-weak"],
            ],
            solution: ["Right next to good metal, no electric field can run along the wall.", "A field that points along the pipe runs along all four walls. So it has to be zero at both sides, at the floor and at the ceiling.", "Getting from zero to zero takes at least one half wave, and we need that in both directions.", `With ${m} and ${n}, one direction has none. The first pattern in this family has one half wave each way.`],
            sense: "So this family has a higher limit than the simplest pattern, which needs only one half wave across.",
            because: "With no half wave in one direction, the field is the same all the way from one wall to the opposite one. Then it's either zero everywhere, or it runs along those walls at full strength.",
          };
        },
      ],
    }),
  },
  {
    id: "cable-numbers", name: "A cable's own speed and ohms",
    spot: "You know a cable's two widths, its filling, or what each meter of it has as a coil and as a capacitor. You want to know how fast a wave runs, how long it takes, or how many volts come with each ampere.",
    teach: [
      "Charge a cable in your mind. Say each meter of it holds 100 picocoulombs for every volt, and a front runs along it at 200 million meters a second. Put 1 volt on it. Every second, 200 million more meters have to be charged, and that takes 0.02 coulombs. So 0.02 amperes flow in for 1 volt, which is 50 volts for each ampere, or 50 Ω. The resistance of the copper never came into it. The current just keeps charging the next piece of cable.",
      "And what decides on the 200 million? Each meter has to be charged, and the current in its coil has to build up. The more it holds as a capacitor, C₀, and the more it resists a change as a coil, L₀, the longer a meter takes: v = 1/√(L₀ C₀). The ohms come out as √(L₀/C₀).",
      "Now make the tube narrower. The charges are closer together, so C₀ goes up. There's less room for magnetic lines, so L₀ goes down by the same factor. The product stays the same, and so does the speed. But the ratio drops, and the ohms drop with it: 60 × ln(b/a).",
      "Plastic between them changes only C₀. If it raises C₀ by a factor of 2.25, both the speed and the ohms drop by the root of that, 1.5.",
    ],
    plan: [
      "Decide what you need. The speed takes the product L₀ C₀, and the ohms take the ratio L₀/C₀.",
      "For a round cable, divide the widths, take the natural logarithm, and multiply by 60.",
      "If it's filled, divide the speed and the ohms by the root of the factor.",
      "If something comes back, it has covered the distance twice.",
      "Check that it's never faster than c, and mostly between 30 and 300 Ω.",
    ],
    say: {
      ask: "Why does a television cable say 75 Ω, when hardly any of the energy is lost in it?",
      points: ["Ohms are volts for each ampere", "A wave in the cable has a fixed ratio of the two", "The current goes into charging the next piece of cable", "The energy is stored in the fields and comes out at the end"],
      model: "Ohms only tell you how many volts go with each ampere. When a wave runs along the cable, it has to charge every new piece, and that takes a certain current for a certain voltage. For this cable it's 75 volts for each ampere. That doesn't use up the energy. It fills the fields in the cable and arrives at the other end.",
    },
    step: "Volts for each ampere",
    before: { lesson: "ac-circuits", what: "the endless ladder of coils and capacitors, which acts like a plain resistor" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const wire = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), times = r.pick([2, 2.5, 3, 3.5, 4, 5, 6, 8]), tube = round(wire * times), ln = round(log(times)), z = 60 * ln;
          return {
            question: `An empty cable has a wire ${wire} mm thick in a tube that is ${num(tube)} mm wide inside. That's ${times} times as wide, and the natural logarithm of ${times} is ${ln}. What is its characteristic impedance?`,
            right: { value: z, why: `It's 60 Ω times the logarithm: 60 × ${ln} = ${num(z)} Ω.` },
            wrong: [
              { value: 60 * times, why: "You used the ratio of the widths itself. The fields get weaker as 1/r, and adding that up gives the logarithm.", mistake: "even-steps", work: [`60 × ${times} = ${num(60 * times)} Ω`] },
              { value: 60 / ln, why: "You divided by the logarithm. But a wider tube holds less charge for each volt, so it needs more volts for each ampere, not fewer.", mistake: "upside-down", work: [`60 / ${ln} = ${num(60 / ln)} Ω`] },
              { value: 377 * ln, why: "377 Ω is √(μ₀/ε₀). You still have to divide by 2π, and 377 / 6.283 = 60.", mistake: "part-left-out", work: [`377 × ${ln} = ${num(377 * ln)} Ω`] },
            ],
            typed: { unit: "Ω", hint: "It's 60 times the natural logarithm of the ratio of the widths." },
            solution: [`What counts is how many times wider the tube is: ${num(tube)} / ${wire} = ${times}.`, `Its natural logarithm is ${ln}.`, `So z₀ = 60 × ${ln} = ${num(z)} Ω.`],
            sense: "Real cables are mostly between 30 and 100 Ω. To reach 377 Ω, the tube would have to be more than 500 times as wide as the wire.",
            proof: () => (376.7 / (2 * PI)) * area((x) => 1 / x, wire / 2, tube / 2),
          };
        }
        if (kind === 2) {
          const z = r.pick([50, 60, 75, 93, 300]), V = r.pick([1.5, 3, 4.5, 6, 9, 12, 15]), I = (V / z) * 1000;
          return {
            question: `A pulse of ${V} V runs along ${an(z)} Ω cable. How large is the current in the pulse?`,
            right: { value: I, why: `In a running wave ${z} volts come with each ampere, so it's ${V} / ${z} = ${num(V / z)} A.` },
            wrong: [
              { value: V * z, why: `You multiplied. But the more ohms a cable has, the less current goes with each volt.`, mistake: "upside-down", work: [`${V} × ${z} = ${num(V * z)}`] },
              { value: I / 2, why: `You let half of the volts drop somewhere else, as with two resistors in series. But the whole ${V} V is between the wire and the tube.`, mistake: "like-a-divider", work: [`${V} / (${z} + ${z}) = ${num(V / z / 2)} A`] },
              { value: V / z, why: "That's the number in amperes. The question wants thousandths of an ampere.", mistake: "stopped-early", work: [`${V} / ${z} = ${num(V / z)}`] },
            ],
            typed: { unit: "mA", hint: "Divide the volts by the volts for each ampere. Then turn amperes into thousandths." },
            solution: [`${z} Ω means ${z} volts for each ampere, everywhere in a running wave.`, `With ${V} V, that's ${V} / ${z} = ${num(V / z)} A.`, `In thousandths of an ampere: ${num(I)} mA.`],
            sense: "It doesn't matter how long the cable is or what's at its end, because the pulse hasn't been there yet.",
            proof: () => solve((i) => z * (i / 1000) - V, 0, 1e5),
          };
        }
        const [L, C] = r.pick([[0.25, 100], [0.375, 66.7], [0.3, 53.3], [0.2, 80], [0.3, 83.3], [0.24, 96], [0.32, 50], [0.18, 72], [0.4, 40], [0.35, 90], [0.28, 110], [0.22, 88]] as const);
        const LC = L * C * 1e-18, v = 1 / sqrt(LC) / 1e6;
        return {
          question: `Each meter of a cable has an inductance of ${L} µH and a capacitance of ${C} pF. How fast does a wave run along it?`,
          right: { value: v, why: `L₀ C₀ = ${num(LC)}, its root is ${num(sqrt(LC))}, and 1 divided by that is ${num(v * 1e6)} m/s.` },
          wrong: [
            { value: 300, why: "That's light in empty space. This cable has a filling, and it shows up in C₀.", mistake: "as-in-the-open", work: ["Waves run at c, so 300 million m/s"] },
            { value: sqrt((L * 1e-6) / (C * 1e-12)), why: "You took the ratio instead of the product. That gives you the ohms of the cable, not its speed.", mistake: "upside-down", work: [`√(L₀/C₀) = ${num(sqrt((L * 1e-6) / (C * 1e-12)))}`] },
          ],
          typed: { unit: "million m/s", hint: "Use 1/√(L₀ C₀). A µH is 10⁻⁶ H, and a pF is 10⁻¹² F." },
          solution: [`The product: ${L} × 10⁻⁶ × ${C} × 10⁻¹² = ${num(LC)}.`, `Its root is ${num(sqrt(LC))} seconds for each meter.`, `v = 1 divided by that: ${num(v * 1e6)} m/s, or ${num(v)} million m/s.`],
          sense: `That's ${num(v / 300, 2)} of the speed of light. It should never come out above 1.`,
          proof: () => solve((x) => LC * (x * 1e6) ** 2 - 1, 1, 2000),
        };
      }
      const [fill, k, s] = r.pick([["light plastic foam", 1.44, 1.2], ["firm plastic foam", 1.69, 1.3], ["solid plastic", 2.25, 1.5]] as const);
      if (level === 2) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const z = r.pick([50, 60, 75, 93, 100, 120, 150]), v = r.pick([2, 2.1, 2.3, 2.5]) * 1e8, L = round((z / v) * 1e6), C = round(1e12 / (z * v)), value = sqrt((L * 1e-6) / (C * 1e-12)), speed = 1 / sqrt(L * C * 1e-18) / 1e6;
          return {
            question: `Each meter of a cable has ${L} µH and ${C} pF. You want to put a resistor at its end so that no wave comes back. How many ohms does it need?`,
            right: { value, why: `It has to match the cable: √(L₀/C₀) = √(${num(L * 1e-6)} / ${under(C * 1e-12)}) = ${num(value)} Ω.` },
            wrong: [
              { value: speed, why: "You put the product under the root. That gives the speed, here in millions of meters per second.", mistake: "upside-down", work: [`1/√(L₀ C₀) = ${num(speed)} million m/s`] },
              { value: value ** 2, why: "You left out the root. L₀ divided by C₀ is the square of the ohms.", mistake: "left-out-squares", work: [`L₀/C₀ = ${num(value ** 2)}`] },
              { value: value * 2, why: "You added the cable and the resistor, like two resistors in series. But at the end, the resistor alone gets all the volts of the wave.", mistake: "like-a-divider", work: [`2 × ${num(value)} = ${num(value * 2)} Ω`] },
            ],
            typed: { unit: "Ω", hint: "Which resistor absorbs the wave? One that asks for as many volts for each ampere as the cable does." },
            solution: ["The resistor should want the same volts for each ampere that the wave brings. Then there's nothing left over to turn back.", `The wave has z₀ = √(L₀/C₀). With ${L} µH and ${C} pF the ratio is ${num(L * 1e-6)} / ${under(C * 1e-12)} = ${num(value ** 2)}.`, `Its root is ${num(value)} Ω.`],
            sense: "The question doesn't mention the length of the cable, and it doesn't matter.",
            // In a running wave the coil part and the capacitor part of each meter hold equally much energy.
            proof: () => solve((V) => (C * 1e-12 * V * V) / 2 - (L * 1e-6) / 2, 0, 5000),
          };
        }
        if (kind === 2) {
          const times = r.pick([2.5, 3, 3.5, 4, 5, 6, 8]), ln = round(log(times)), empty = 60 * ln, z = empty / s;
          return {
            question: `The tube of a cable is ${times} times as wide as its wire, and the natural logarithm of ${times} is ${ln}. The space between is filled with ${fill}, which raises the capacitance by a factor of ${k}. What is the characteristic impedance?`,
            right: { value: z, why: `Empty, it would be 60 × ${ln} = ${num(empty)} Ω. The filling divides that by √${k} = ${s}, which leaves ${num(z)} Ω.` },
            wrong: [
              { value: empty, why: "That's the empty cable. With the filling, each volt holds more charge, so more amperes go with it.", mistake: "as-in-the-open", work: [`60 × ${ln} = ${num(empty)} Ω`] },
              { value: empty / k, why: `You divided by ${k} itself. C₀ is under a root, so only √${k} = ${s} counts.`, mistake: "left-out-squares", work: [`${num(empty)} / ${k} = ${num(empty / k)} Ω`] },
              { value: empty * s, why: "You multiplied. But more charge for each volt means more current for each volt, and so fewer ohms.", mistake: "upside-down", work: [`${num(empty)} × ${s} = ${num(empty * s)} Ω`] },
            ],
            typed: { unit: "Ω", hint: `Start with the empty cable. Then the filling: √${k} = ${s}.` },
            solution: [`Empty: z₀ = 60 × ${ln} = ${num(empty)} Ω.`, `The filling makes C₀ ${k} times as large. L₀ stays the same, because plastic does nothing to the magnetic field.`, `z₀ = √(L₀/C₀), so it drops by a factor of √${k} = ${s}.`, `${num(empty)} / ${s} = ${num(z)} Ω.`],
            sense: `The wave slows down by the same factor, ${s}, because both come from the same change in C₀.`,
            // Charge one meter with 1 C, add up the field from wire to tube for the voltage, and the flux of 1 A the same way.
            proof: () => { const flux = area((x) => (4 * PI * 1e-7) / (2 * PI * x), 1, times), volts = area((x) => 1 / (2 * PI * 8.854e-12 * k * x), 1, times); return sqrt(flux * volts); },
          };
        }
        const len = r.pick([20, 30, 45, 60, 90, 100, 120, 150, 200, 300]), t = (len * s) / 0.3;
        return {
          question: `A cable ${len} m long is filled with ${fill}, which raises its capacitance by a factor of ${k}. How long does a pulse take from one end to the other?`,
          right: { value: t, why: `The filling slows it down by √${k} = ${s}. So it takes ${len} × ${s} / (3 × 10⁸) seconds, or ${num(t)} ns.` },
          wrong: [
            { value: len / 0.3, why: "That's the time in an empty cable. In plastic the wave is slower.", mistake: "as-in-the-open", work: [`${len} / 0.3 = ${num(len / 0.3)} ns`] },
            { value: (len * k) / 0.3, why: `You used ${k} itself. In 1/√(L₀ C₀) the capacitance is under a root, so the wave is slower only by a factor of ${s}.`, mistake: "left-out-squares", work: [`${num(len / 0.3)} × ${k} = ${num((len * k) / 0.3)} ns`] },
            { value: len / 0.3 / s, why: "That makes the pulse faster than light. A filling can only slow it down.", mistake: "upside-down", work: [`${num(len / 0.3)} / ${s} = ${num(len / 0.3 / s)} ns`] },
          ],
          typed: { unit: "ns", hint: `The speed is c/√${k} = c/${s}. In 1 ns, light goes 0.3 m in open space.` },
          solution: [`With C₀ ${k} times as large, the speed 1/√(L₀ C₀) drops by a factor of √${k} = ${s}.`, `v = 3 × 10⁸ / ${s} = ${num(c / s)} m/s, or ${mid(0.3 / s)} m in each billionth of a second.`, `The pulse needs ${len} / ${mid(0.3 / s)} = ${num(t)} ns.`],
          sense: "You weren't told how thick the cable is, and you don't need it. The logarithm cancels out of the speed.",
          proof: () => { const v = solve((x) => k * x * x - 0.09, 0.01, 0.3); let at = 0, time = 0; while (at < len) { at += v * 0.05; time += 0.05; } return time; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const d = r.pick([15, 20, 24, 30, 36, 40, 45, 60, 75, 90, 120, 150]), t = (2 * d * s) / 0.3, open = r.chance(0.5), who = r.pick(PEOPLE);
        const say = (cut: boolean, m: number) => `${cut ? "A cut" : "A short circuit"}, ${num(m)} m away`;
        return {
          question: `A buried cable is damaged somewhere. It's filled with ${fill}, so waves run at c/${s} in it. ${who} sends in a short pulse, and after ${num(t)} ns an echo comes back, ${open ? "right side up" : "upside down"}. What happened to the cable, and where?`,
          right: { text: say(open, d), value: say(open, d), why: `${open ? "An echo that's right side up comes from an open end" : "An upside-down echo comes from a short circuit"}, and the pulse went there and back in ${num(t)} ns, at ${mid(0.3 / s)} m per ns.` },
          wrong: [
            { text: say(open, 2 * d), value: say(open, 2 * d), why: "That's the whole trip, there and back. The damage is half as far away.", mistake: "part-left-out", work: [`${num(t)} × ${mid(0.3 / s)} = ${num(2 * d)} m`] },
            { text: say(!open, d), value: say(!open, d), why: `The distance is right. But ${open ? "at a short circuit the voltage has to be zero, so that echo would be upside down" : "at a cut the current has to be zero and the voltage doubles, so that echo would be right side up"}.`, mistake: "echo-sign" },
            { text: say(open, d * s), value: say(open, d * s), why: "You used the speed of light in open space. The pulse is slower in the filled cable, so it didn't get that far.", mistake: "as-in-the-open", work: [`${num(t)} × 0.3 / 2 = ${num(d * s)} m`] },
          ],
          solution: [
            open ? "First, what happened? Right side up means that R is larger than z₀. So the cable is cut, and R is infinite." : "First, what happened? Upside down means that R is smaller than z₀. So the wire and the tube are touching, and R is zero.",
            `Now the distance. In a billionth of a second the pulse goes 0.3 / ${s} = ${mid(0.3 / s)} m.`,
            `In ${num(t)} ns it goes ${num(t)} × ${mid(0.3 / s)} = ${num(2 * d)} m.`,
            `That's there and back, so the damage is ${num(d)} m away.`,
          ],
          sense: "Repair crews really do this, so they know where to dig before they pick up a shovel.",
          proof: () => {
            const cut = echoOf(1, 50, open ? 1e9 : 0) > 0, v = solve((x) => k * x * x - 0.09, 0.01, 0.3);
            let far = 0, time = 0;
            while (2 * time < t - 1e-9) { time += t / 2000; far += (v * t) / 2000; }
            return say(cut, Math.round(far * 10) / 10);
          },
        };
      }
      if (kind === 2) {
        const z = r.pick([50, 60, 75, 93]), wire = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), power = round((z * s) / 60, 3), ratio = exp(power), tube = wire * ratio;
        return {
          question: `You're building ${an(z)} Ω cable around a wire ${wire} mm thick. It's filled with ${fill}, which raises the capacitance by a factor of ${k}. How wide does the tube have to be inside? (The number whose natural logarithm is x is e to the power x, with e = 2.718.)`,
          right: { value: tube, why: `The empty cable would need ${z} × ${s} = ${num(z * s)} Ω, so the logarithm is ${num(z * s)} / 60 = ${num(power)}. That means a tube ${num(ratio)} times as wide as the wire.` },
          wrong: [
            { value: wire * exp(z / 60), why: `You left out the filling. This tube would give you ${z} Ω only if it were empty.`, mistake: "as-in-the-open", work: [`${z} / 60 = ${num(z / 60)}`, `e to that power, times ${wire}: ${num(wire * exp(z / 60))} mm`] },
            { value: wire * exp((z * k) / 60), why: `You used ${k} instead of its root. The ohms drop only by a factor of √${k} = ${s}.`, mistake: "left-out-squares", work: [`${z} × ${k} / 60 = ${num((z * k) / 60)}`, `e to that power, times ${wire}: ${num(wire * exp((z * k) / 60))} mm`] },
            { value: wire * power, why: `${num(power)} is the logarithm of the ratio, not the ratio itself.`, mistake: "even-steps", work: [`${wire} × ${num(power)} = ${num(wire * power)} mm`] },
            { value: wire / ratio, why: "The tube has to be wider than the wire inside it.", mistake: "upside-down" },
          ],
          typed: { unit: "mm", hint: `Undo the filling first: how many ohms would the same cable have if it were empty? Then use 60 × ln(b/a).` },
          solution: [`The filling divides the ohms by √${k} = ${s}. So the empty cable has to have ${z} × ${s} = ${num(z * s)} Ω.`, `60 × ln(b/a) = ${num(z * s)}, so ln(b/a) = ${num(z * s)} / 60 = ${num(power)}.`, `The ratio of the widths is e to the power ${num(power)}, which is ${num(ratio)}.`, `The tube is ${num(ratio)} × ${wire} = ${num(tube)} mm wide.`],
          sense: "For comparison, the usual television cable has 75 Ω, with a wire 1 mm thick, foam, and a tube a little less than 5 mm wide.",
          proof: () => solve((b) => (376.73 / (2 * PI * s)) * area((x) => 1 / x, wire, b, 600) - z, wire * 1.01, wire * 60),
        };
      }
      const z = r.pick([50, 75, 93]), len = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 3, 5]), C = ((len * s) / (z * c)) * 1e12;
      return {
        question: `Nothing is connected to the far end of a cable, so a signal that changes slowly sees the cable as one capacitor. How large is this capacitor for a ${num(len)} m piece of ${z} Ω cable, filled so that waves run at c/${s}?`,
        right: { value: C, why: `z₀ v = 1/C₀, so C₀ = 1/(${z} × ${mid(c / s)}) = ${mid(C / len)} pF for each meter, times ${num(len)} m.` },
        wrong: [
          { value: C / s, why: "You used c for the speed. In the filled cable the wave is slower, because each meter holds more charge for each volt.", mistake: "as-in-the-open", work: [`1/(${z} × 3 × 10⁸) = ${mid(1e12 / (z * c))} pF for each meter`, `${mid(1e12 / (z * c))} × ${num(len)} = ${num(C / s)} pF`] },
          { value: C / len, why: "That's what one meter has. You still have to multiply by the length.", mistake: "stopped-early", work: [`1/(${z} × ${mid(c / s)}) = ${num(C / len)} pF`] },
          { value: ((z * s) / c) * len * 1e12, why: "You divided z₀ by v. Then the capacitance cancels, and you're left with the inductance of each meter, L₀.", mistake: "upside-down", work: [`${z} / (${mid(c / s)}) = ${num((z * s) / c)} for each meter`] },
        ],
        typed: { unit: "pF", hint: "You know √(L₀/C₀) and 1/√(L₀ C₀). What do you get if you multiply the two?" },
        solution: ["We know two things, z₀ = √(L₀/C₀) and v = 1/√(L₀ C₀).", "If we multiply them, L₀ cancels, and z₀ v = 1/C₀.", `v = 3 × 10⁸ / ${s} = ${mid(c / s)} m/s, so C₀ = 1/(${z} × ${mid(c / s)}) = ${mid(C / len)} pF for each meter.`, `For ${num(len)} m, that's ${num(C)} pF.`],
        sense: "This is why connecting a measuring instrument can disturb a small circuit. Its cable adds this much capacitance.",
        // Fill it: a front with 1 V drives 1/z amperes for as long as it runs through the piece.
        proof: () => { const time = (len * s) / c, steps = 1000; let q = 0; for (let i = 0; i < steps; i++) q += (1 / z) * (time / steps); return q * 1e12; },
      };
    },
  },
  {
    id: "echo", name: "What comes back from the end",
    spot: "A wave reaches the end of a cable, a joint between two cables, or a resistor. You want to know how much comes back, how much goes in, or what to put there.",
    teach: [
      "You walk downstairs in the dark, sure that there's one more step, and hit the floor. The jolt comes from a habit that suddenly doesn't fit. A wave has a habit too. On a 50 Ω cable it brings 50 volts with each ampere, and the end may ask for something else.",
      "Say 10 V arrive on that cable, so the current is 0.2 A. At the end is a resistor of 150 Ω. For 0.2 A it wants 30 V, and there are only 10, so a second wave has to start back and help. Let's try 5 V. The volts add up: 10 + 5 = 15. But its current runs the other way, 0.1 A, which leaves 0.2 − 0.1 = 0.1 A. And 15 V for 0.1 A is exactly 150 Ω, so it fits.",
      "That's what (R − z₀)/(R + z₀) finds in one step: 100/200 = ½, so half of the voltage comes back. Now look at the power. 10 V times 0.2 A is 2 watts arriving, and 5 V times 0.1 A is 0.5 watts going back, a quarter. The resistor takes 15 V times 0.1 A = 1.5 watts, the other three quarters.",
      "If the end has fewer ohms than the cable, there are too many volts for the current. Then the echo has to take some away, so it comes back upside down.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "The cable has 75 Ω. Put 25 Ω at its end, and then 225 Ω. One is a third of 75, and the other is three times as much. Which one sends more energy back? And will the swing at the end look the same?",
      saw: "Both send back 25%. With 25 Ω the voltage swings least at the end, because the echo comes back upside down. With 225 Ω it swings most there. At 75 Ω the curve is flat, because nothing comes back.",
    },
    plan: [
      "Write down the ohms of the cable, z₀, and what the wave finds at the end, R.",
      "Divide the difference R − z₀ by the sum R + z₀. That's the echo's share of the voltage, with its sign.",
      "For energy or power, square it. The rest, up to 1, goes into the end.",
      "Test it on the easy ends. Equal ohms send nothing back, and a cut or a short circuit sends everything back.",
    ],
    say: {
      ask: "Why can't you just plug a 75 Ω cable into a 50 Ω one, when both are good cables?",
      points: ["In each cable, volts and amperes come in a fixed ratio", "At the joint the two ratios don't agree", "A wave has to run back to make up the difference", "So part of the energy doesn't get through, and the echo can disturb the signal"],
      model: "In the first cable 75 volts go with each ampere, and in the second only 50. At the joint, one voltage and one current have to suit both cables. The arriving wave can't do that by itself, so a second wave starts back and makes up the difference. It takes part of the energy with it, and the echo may run back and forth in the cable and blur the signal.",
    },
    step: "How strong is the echo?",
    before: { lesson: "ac-circuits", what: "volts, amperes and ohms when things change quickly" },
    make: (r, level): Made | null => {
      const z = r.pick([50, 75, 93, 100]);
      if (level === 1) {
        const R = r.pick([0, 10, 25, 30, 100, 150, 200, 225, 300, 450, 600].filter((x) => x !== z)), V = r.pick([2, 4, 5, 6, 8, 10, 12]), W = (V * (R - z)) / (R + z), over = R < z, whole = R === 0;
        const v = (x: number) => ({ text: `${num(x)} V`, value: x });
        return {
          question: `A pulse of +${V} V runs along ${an(z)} Ω cable. At the far end ${whole ? "the wire and the tube touch, so the pulse finds 0 Ω" : `there is a resistor of ${R} Ω`}. What is the voltage of the echo?`,
          right: { ...v(W), why: `The share is (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}, and ${V} V times that is ${num(W)} V.` },
          wrong: [
            { ...v(-W), why: over ? "The size is right. But the end has fewer ohms than the cable, so the echo comes back upside down." : "The size is right. But the end has more ohms than the cable, so the echo comes back right side up.", mistake: "echo-sign", work: [`(${Math.max(R, z)} − ${Math.min(R, z)})/(${R} + ${z}) × ${V} = ${num(Math.abs(W))}`] },
            { ...v((V * R) / (R + z)), why: `You split the ${V} V between ${z} Ω and ${R} Ω, like two resistors in series. For equal ohms that would give half, but then nothing comes back at all.`, mistake: "like-a-divider", work: [`${V} × ${R}/(${R} + ${z}) = ${num((V * R) / (R + z))} V`] },
            { ...v(V + W), why: "That's the voltage at the end, both waves together. The question is about the one that runs back.", mistake: "stopped-early", work: [`${V} ${over ? "−" : "+"} ${mid(Math.abs(W))} = ${num(V + W)} V`] },
            { ...v((V * z) / (R + z)), why: "You gave the cable its share of the voltage, like one of two resistors in series. But an echo comes only from the difference in ohms.", mistake: "like-a-divider", work: [`${V} × ${z}/(${R} + ${z}) = ${num((V * z) / (R + z))} V`] },
            { ...v(0), why: "A stream would run off through the short circuit. But with no volts there, no energy can go in, so all of it comes back.", mistake: "stream-of-stuff" },
          ].filter((w) => w.value !== 0 || whole),
          solution: [`Compare the end with the cable, difference over sum: (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}.`, `That's the share of the voltage that comes back${over ? ", and the minus sign means that it's upside down" : ""}.`, `${V} × ${over ? `(${mid((R - z) / (R + z))})` : mid((R - z) / (R + z))} = ${num(W)} V.`],
          sense: whole ? "At the end the two voltages add up to zero, as they must where the conductors touch." : `The voltage at the end is ${mid(V + W)} V across ${R} Ω, which makes ${num((V + W) / R)} A. The currents of the two waves, ${mid(V / z)} ${over ? "+" : "−"} ${mid(Math.abs(W / z))}, give the same.`,
          proof: () => echoOf(V, z, R),
        };
      }
      if (level === 2) {
        const [what, R] = r.pick([["a resistor of 150 Ω", 150], ["a resistor of 200 Ω", 200], ["a resistor of 30 Ω", 30], ["a flat antenna lead of 300 Ω", 300], ["a flat antenna lead of 240 Ω", 240], ["a loop antenna of 120 Ω", 120], ["an antenna of 36 Ω", 36], ["a resistor of 400 Ω", 400], ["a heater of 20 Ω", 20]] as const), share = Math.abs(R - z) / (R + z), back = share * share * 100;
        if (share < 0.15) return null;
        const into = r.chance(0.5), P = r.pick([2, 5, 10, 20, 40, 50, 80, 100, 200]);
        if (r.chance(0.35)) {
          const V = r.pick([4, 5, 6, 8, 9, 10, 12, 15]), W = (V * (R - z)) / (R + z), end = V + W;
          return {
            question: `A pulse of ${V} V runs along ${an(z)} Ω cable and meets ${what}, which sends nothing back later. How large does the voltage at the joint get?`,
            right: { value: end, why: `The echo has ${mid(W)} V, because its share is ${mid((R - z) / (R + z))}. At the joint both are there: ${V} ${W < 0 ? "−" : "+"} ${mid(Math.abs(W))} = ${num(end)} V.` },
            wrong: [
              { value: V - W, why: "You gave the echo the wrong sign.", mistake: "echo-sign", work: [`${V} ${W < 0 ? "+" : "−"} ${mid(Math.abs(W))} = ${num(V - W)} V`] },
              { value: V, why: "That's the arriving wave alone. The echo starts right here, so it counts too.", mistake: "part-left-out" },
              { value: (V * R) / (R + z), why: `You split the ${V} V like two resistors in series. For equal ohms that would leave half, but a wave that fits keeps all its volts.`, mistake: "like-a-divider", work: [`${V} × ${R}/(${R} + ${z}) = ${num((V * R) / (R + z))} V`] },
              { value: Math.abs(W), why: "That's the echo alone. The arriving wave is at the joint as well.", mistake: "stopped-early", work: [`${V} × ${mid(share)} = ${num(Math.abs(W))} V`] },
            ],
            typed: { unit: "V", hint: "Find the echo first, with its sign. Then add the two waves." },
            solution: [`Difference over sum: (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}.`, `The echo has ${V} V times that: ${mid(W)} V.`, `At the joint both waves are there and add up: ${V} ${W < 0 ? "−" : "+"} ${mid(Math.abs(W))} = ${num(end)} V.`],
            sense: `The end takes ${mid(end)} / ${R} = ${num(end / R)} A. ${W < 0 ? `The arriving wave brings ${mid(V / z)} A, and the echo is upside down and going backward, which adds ${mid(-W / z)} A` : `The arriving wave brings ${mid(V / z)} A, and the echo takes ${mid(W / z)} A of that back`}, so it all fits.`,
            proof: () => V + echoOf(V, z, R),
          };
        }
        return {
          question: `${capital(an(z))} Ω cable brings ${P} W to ${what}, which sends nothing back later. ${into ? "How many watts go in there?" : "How many watts turn back at the joint?"}`,
          right: { value: into ? P * (1 - back / 100) : (P * back) / 100, why: `The echo has ${mid(share)} of the voltage, so it has ${mid(share)}² = ${mid(back / 100)} of the power${into ? `, and the rest goes in: ${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W` : `: ${num((P * back) / 100)} W`}.` },
          wrong: [
            into ? { value: P * (1 - share), why: "You took away the echo's share of the voltage. Power goes as the square, so much less turns back.", mistake: "left-out-squares", work: [`${num(P)} × (1 − ${mid(share)}) = ${num(P * (1 - share))} W`] }
              : { value: P * share, why: "That's the share of the voltage. The echo has fewer amperes too, so its power goes as the square.", mistake: "left-out-squares", work: [`${num(P)} × ${mid(share)} = ${num(P * share)} W`] },
            { value: into ? (P * back) / 100 : P * (1 - back / 100), why: into ? "That's the part that turns back. The rest goes in." : "That's the part that goes in. The question is about the part that turns back.", mistake: "stopped-early", work: [`${mid(share)}² = ${mid(back / 100)}`, into ? `${num(P)} × ${mid(back / 100)} = ${num((P * back) / 100)} W` : `${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W`] },
            { value: (P * R) / (R + z), why: "You split the power like two resistors in series. For equal ohms you'd get half, but then all of it goes in.", mistake: "like-a-divider", work: [`${num(P)} × ${R}/(${R} + ${z}) = ${num((P * R) / (R + z))} W`] },
          ],
          typed: { unit: "W", hint: "First find the echo's share of the voltage. The power goes as the square of that." },
          solution: [`Difference over sum: ${num(Math.abs(R - z))}/${R + z} = ${mid(share)}. That's how much of the voltage comes back.`, `Power is volts times amperes, and the echo has this share of both: ${mid(share)}² = ${mid(back / 100)}.`, `So ${num(P)} × ${mid(back / 100)} = ${into ? mid((P * back) / 100) : num((P * back) / 100)} W turns back.`, ...(into ? [`The rest goes in: ${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W.`] : [])],
          sense: `Even though ${R} Ω and ${z} Ω are far from equal, ${back < 50 ? "most of the power still gets through" : "a good part of the power still gets through"}.`,
          // Follow volts and amperes instead of the square: P = V²/z arrives, and at the end volts times amperes go in.
          proof: () => { const V = sqrt(P * z), W = echoOf(V, z, R), takes = (V + W) * (V / z - W / z); return into ? takes : P - takes; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5]), low = r.pick([2, 3, 4, 5, 6, 8]), high = low * ratio, most = r.chance(0.5), R = most ? z * ratio : z / ratio;
        return {
          question: `A steady wave runs along ${an(z)} Ω cable into an unknown resistor. You slide a voltmeter along the cable, and the swing goes up and down between ${num(low)} V and ${num(high)} V. At the resistor it's ${most ? "largest" : "smallest"}. How many ohms does the resistor have?`,
          right: { value: R, why: `At the resistor the two voltages ${most ? "add up" : "work against each other"}, so V/I there is z₀ ${most ? "times" : "divided by"} ${ratio}, or ${num(R)} Ω.` },
          wrong: [
            { value: most ? z / ratio : z * ratio, why: `The factor is right, but look at the swing at the resistor. ${most ? "If it's largest there, the resistor has more ohms than the cable." : "If it's smallest there, the resistor has fewer ohms than the cable."}`, mistake: "echo-sign", work: [`${num(high)} / ${num(low)} = ${ratio}`, `${most ? `${z} / ${ratio}` : `${z} × ${ratio}`} = ${num(most ? z / ratio : z * ratio)} Ω`] },
            { value: most ? z * ratio * ratio : z / ratio / ratio, why: "You squared the ratio. But where the volts are largest the amperes are smallest, and dividing one by the other gives you the ratio once, not twice.", mistake: "left-out-squares", work: [`${ratio}² = ${num(ratio * ratio)}`, `${z} ${most ? "×" : "/"} ${num(ratio * ratio)} = ${num(most ? z * ratio * ratio : z / ratio / ratio)} Ω`] },
            { value: z, why: "That resistor would absorb the wave, and the swing would be the same everywhere. It goes up and down, so there's an echo.", mistake: "part-left-out" },
          ],
          typed: { unit: "Ω", hint: `The largest swing is V + W, and the smallest is V − W. Find W/V first.` },
          solution: [
            `The largest swing is V + W = ${num(high)}, and the smallest is V − W = ${num(low)}. So V = ${num((high + low) / 2)} and W = ${num((high - low) / 2)}, and the echo has ${num((ratio - 1) / (ratio + 1))} of the voltage.`,
            most ? "At the resistor the swing is largest, so the echo adds there. It comes back right side up, which means that R is larger than z₀." : "At the resistor the swing is smallest, so the echo takes away there. It comes back upside down, which means that R is smaller than z₀.",
            `At the resistor the voltage is ${num(most ? high : low)} V and the current is ${num(most ? low : high)}/${z} A, because where the volts ${most ? "add, the amperes subtract" : "subtract, the amperes add"}.`,
            `R = ${num(most ? high : low)} × ${z} / ${num(most ? low : high)} = ${num(R)} Ω.`,
          ],
          sense: "Engineers test antennas this way. Many instruments show the ratio of the largest to the smallest swing directly.",
          proof: () => { const W = (high - low) / (high + low), sign = most ? 1 : -1; return solve((x) => (x - z) / (x + z) - sign * W, 0.01, 20000); },
        };
      }
      const [z1, z2] = r.pick([[50, 75], [50, 93], [50, 100], [50, 300], [60, 75], [60, 240], [60, 300], [75, 93], [75, 100], [75, 150], [75, 300], [75, 240], [100, 300], [100, 150], [93, 300], [93, 150], [100, 240]] as const);
      if (kind === 2) {
        const up = r.chance(0.5), across = (z1 * z2) / (z2 - z1), row = z2 - z1;
        const extra = up ? across : row, from = up ? z1 : z2, to = up ? z2 : z1;
        return {
          question: `${capital(an(from))} Ω cable leads into ${an(to)} Ω cable. You don't want anything to come back into the first one, and you're allowed one resistor at the joint, ${up ? "from wire to tube, in parallel with the second cable" : "in the inner wire, in series with the second cable"}. How many ohms does it need?`,
          right: { value: extra, why: up ? `In parallel with ${to} Ω, it has to make ${from} Ω: 1/${from} − 1/${to} = 1/${num(extra)}.` : `In series with ${to} Ω, it has to make ${from} Ω: ${from} − ${to} = ${extra} Ω.` },
          wrong: [
            { value: from, why: `You let the resistor do it alone. But the second cable is still there, and to the wave it's ${to} Ω ${up ? "in parallel with" : "in series with"} the resistor.`, mistake: "part-left-out", work: [`z₀ = ${from} Ω, so R = ${from} Ω`] },
            { value: up ? row : across, why: up ? "You worked as if they were in series. From wire to tube, the resistor and the cable are in parallel, and each takes its own current." : "You worked as if they were in parallel. In the inner wire, the same current goes through both, one after the other.", mistake: "upside-down", work: [up ? `${to} − ${from} = ${num(row)} Ω` : `1/${to} − 1/${from} = 1/${num(across)}`] },
            { value: z1 + z2, why: "The wave should find the same ohms as in its own cable, and with this resistor it doesn't.", mistake: "like-a-divider", work: [`${z1} + ${z2} = ${z1 + z2} Ω`] },
          ],
          typed: { unit: "Ω", hint: `As long as nothing comes back from its far end, the second cable acts like a resistor of ${to} Ω. Together they have to make ${from} Ω.` },
          solution: [
            `No echo means that the wave finds ${from} Ω at the joint, the same as in its own cable.`,
            `To the wave, the second cable is ${to} Ω, as long as nothing comes back from its far end.`,
            ...(up ? [`The resistor is in parallel with it, so the currents add: 1/${from} = 1/${to} + 1/R.`, `1/R = 1/${from} − 1/${to} = ${mid(1 / from - 1 / to)}, so R = ${num(extra)} Ω.`] : [`The resistor is in series with it, so the ohms add: ${from} = ${to} + R.`, `R = ${from} − ${to} = ${extra} Ω.`]),
          ],
          sense: "It costs some power, which turns into heat in the resistor. And it only works from this side. A wave coming the other way still finds a mismatch.",
          // Try resistors until no echo is left.
          proof: () => solve((R) => echoOf(1, from, up ? 1 / (1 / R + 1 / to) : R + to), 0.5, 5000),
        };
      }
      const share = ((z2 - z1) / (z2 + z1)) ** 2, twice = (1 - share) ** 2 * 100;
      return {
        question: `Somebody has put a piece of ${z2} Ω cable into a line of ${z1} Ω cable. A short pulse has to get past two joints, one going in and one coming out. What percent of its energy goes straight through both? Leave out what bounces back and forth inside.`,
        right: { value: twice, why: `At each joint ${num(share * 100)}% turns back and ${num((1 - share) * 100)}% goes on. The second joint passes the same share of whatever gets through the first.` },
        wrong: [
          { value: (1 - Math.sqrt(share)) ** 2 * 100, why: "You used the share of the voltage. Energy goes as the square of that.", mistake: "left-out-squares", work: [`${z2 - z1}/${z1 + z2} = ${mid(Math.sqrt(share))}`, `(1 − ${mid(Math.sqrt(share))})² = ${num((1 - Math.sqrt(share)) ** 2)}`] },
          { value: (1 - share) * 100, why: "That's after the first joint. At the second one the ohms change again, and once more a part turns back.", mistake: "part-left-out", work: [`1 − ${num(share)} = ${num(1 - share)}`] },
          { value: share * 100, why: "That's what turns back at one joint. The question asks what gets through both.", mistake: "stopped-early", work: [`(${z2 - z1}/${z1 + z2})² = ${num(share)}`] },
          { value: (z1 / z2) ** 2 * 100, why: `You divided one number of ohms by the other. For equal cables that gives 1, as it should, but for unequal ones you need difference over sum.`, mistake: "like-a-divider", work: [`${z1}/${z2} = ${mid(z1 / z2)}`, `${mid(z1 / z2)}² = ${num((z1 / z2) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "First find the share of the energy that turns back at one joint. It's the same at the second joint, though the echo there is flipped." },
        solution: [`Voltage that turns back at the first joint: (${z2} − ${z1})/(${z2} + ${z1}) = ${mid(Math.sqrt(share))} of what arrives.`, `Energy: ${mid(Math.sqrt(share))}² = ${mid(share)}. So ${mid(1 - share)} goes on.`, `At the second joint the difference has the opposite sign, but its square is the same. Again ${mid(1 - share)} of what arrives goes on.`, `${mid(1 - share)} × ${mid(1 - share)} = ${num(twice / 100)}, or ${num(twice)}%.`],
        sense: twice > 80 ? "So the wrong piece of cable doesn't stop a signal. The late echoes are more of a problem, like a faint second picture on an old television." : "More than a fifth of the energy doesn't get straight through, and the late echoes disturb the signal as well.",
        // Follow the volts through both joints: what goes on is V + W, and power is V²/z.
        proof: () => { const one = 1 + echoOf(1, z1, z2), two = one + echoOf(one, z2, z1); return two * two * 100; },
      };
    },
  },
  {
    id: "fits-across", name: "What fits across the pipe",
    spot: "A pipe, a duct or a tunnel has a certain width, and you want to know which waves or frequencies get through it, or how many patterns can run.",
    teach: [
      "Tie a rope to two posts 3 m apart and shake it. The knots can't move, so the simplest thing the rope can do is make one hump from post to post. One hump is half a wave, so the whole wave is 6 m long, twice the distance between the posts. A longer wave isn't possible, because it wouldn't be zero at both knots.",
      "The side walls of a pipe do the same thing to an upright electric field. It has to be zero at both of them. So the longest wave that gets in is λ = 2a, and the lowest frequency is c/(2a). For a pipe 3 cm wide that's 6 cm, or 5 billion swings each second, 5 GHz.",
      "A shorter wave bends more than it needs to just to get across, and what's left over goes into running along the pipe. A longer wave has nothing left over.",
      "Two humps from wall to wall fit too, at twice the frequency, and so do humps between floor and ceiling. With m humps across and n humps up, the bends add as squares: f = (c/2) √((m/a)² + (n/b)²). Each pattern has its own limit, and it can run at any frequency above that.",
    ],
    see: {
      demo: { plot: "guide" },
      guess: "The pipe is 3 cm wide, and nothing runs below 5 GHz. Before you move the slider, where do you think the curves will start if you make the pipe 6 cm wide? What about 1.5 cm?",
      saw: "At 6 cm they start at 2.5 GHz, and at 1.5 cm they start at 10 GHz. Twice the width means half the frequency, because a wide pipe has room for longer waves.",
    },
    plan: [
      "Which walls does the field run along? The half waves have to fit between those.",
      "The longest wave is twice the width. The lowest frequency is c divided by that.",
      "For other patterns use f = (c/2) √((m/a)² + (n/b)²), once for each pair of numbers.",
      "A pattern runs if your frequency is above its limit.",
      "Check the direction: a wider pipe should let longer waves in.",
    ],
    say: {
      ask: "An old walkie-talkie works at 27 MHz, and a phone at 900 MHz. Someone climbs down into a steel-lined elevator shaft, 2 m wide. Why does the walkie-talkie go silent first?",
      points: ["The metal walls force the field to be zero there", "At least half a wave has to fit from wall to wall", "A low frequency means long waves", "A wave that's too long can't run in the shaft, but a short one can"],
      model: "The steel walls turn the shaft into a pipe. The electric field has to be zero at the walls, so at least half a wave has to fit across. In a shaft 2 m wide, no wave longer than 4 m can run. A low frequency means a long wave, and at 27 MHz it's 11 m, so it fades out near the opening. The phone's waves are 33 cm long, so they fit easily and run down the shaft.",
    },
    step: "There is a limit",
    before: { lesson: "modes", what: "which patterns fit on a string and on a drum" },
    make: (r, level): Made | null => {
      const [thing, a, unit] = r.pick([
        ...[1.6, 2, 2.3, 2.5, 3, 3.5, 4, 5, 6, 7.2, 8.6, 11, 16.5].map((w) => ["metal pipe for radar waves", w, "cm"] as const),
        ...[20, 25, 30, 40, 50, 60, 80].map((w) => ["sheet-metal ventilation duct", w, "cm"] as const),
        ...[1.2, 1.5, 2, 2.5].map((w) => ["steel-lined elevator shaft", w, "m"] as const),
        ...[4, 5, 6, 8, 10, 12].map((w) => ["steel-lined tunnel", w, "m"] as const),
      ]);
      const meters = unit === "cm" ? a / 100 : a, big = c / (2 * meters) < 1e9, F = big ? "MHz" : "GHz", scale = big ? 1e6 : 1e9, limit = c / (2 * meters) / scale;
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) return {
          question: `${capital(an(thing))} is ${a} ${unit} wide. What's the longest wave, measured in open space, that can still run in it?`,
          right: { value: 2 * a, why: `Half a wave has to fit from wall to wall, so the whole wave can be 2 × ${a} = ${num(2 * a)} ${unit} long.` },
          wrong: [
            { value: a, why: "You fitted a whole wave between the walls. One hump is enough, and that's only half a wave.", mistake: "half-or-whole", work: [`λ = a = ${a} ${unit}`] },
            { value: a / 2, why: "You halved the width. But it's the wave that gets halved, because half of it fits across the width.", mistake: "upside-down", work: [`${a} / 2 = ${num(a / 2)} ${unit}`] },
            { value: 4 * a, why: "From one zero to the next is half a wave, not a quarter.", mistake: "half-or-whole", work: [`4 × ${a} = ${num(4 * a)} ${unit}`] },
          ],
          typed: { unit, hint: "The field is zero at both side walls. How much of a wave is there between two zeros?" },
          solution: ["The field has to be zero at both side walls. The simplest shape that does this is one hump.", `One hump is half a wave, so λ/2 = ${a} ${unit}, and λ = ${num(2 * a)} ${unit}.`],
          sense: "Every shorter wave gets in as well, and its zigzag is flatter.",
          proof: () => (2 * PI) / bendAcross(a),
        };
        if (kind === 2) return {
          question: `${capital(an(thing))} is ${a} ${unit} wide. What's the lowest frequency that can run through it? Take c = 3 × 10⁸ m/s.`,
          right: { value: limit, why: `The longest wave is ${num(2 * a)} ${unit}, and ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)} swings per second.` },
          wrong: [
            { value: 2 * limit, why: `You used ${a} ${unit} as the wavelength. But only half a wave has to fit, so waves twice as long still get in.`, mistake: "half-or-whole", work: [`${num(c)} / ${num(meters)} = ${num(2 * limit * scale)}`] },
            { value: limit / 2, why: "You doubled twice. The longest wave is just twice the width.", mistake: "half-or-whole", work: [`${num(c)} / ${num(4 * meters)} = ${num((limit / 2) * scale)}`] },
            { value: (c * 2 * meters) / scale, why: "You multiplied. Then a wide tunnel would stop everything except the highest frequencies, and it's the other way around.", mistake: "upside-down", work: [`${num(c)} × ${num(2 * meters)} = ${num(c * 2 * meters)}`] },
          ],
          typed: { unit: F, hint: `First find the longest wave, twice the width. Then ask how many of those fit into the distance light goes in a second.` },
          solution: [`Half a wave has to fit across, so the longest wave is 2 × ${a} = ${num(2 * a)} ${unit}${unit === "cm" ? `, or ${num(2 * meters)} m` : ""}.`, `Light goes ${num(c)} m in a second, and that's ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)} of those waves.`, `So nothing below ${num(limit)} ${F} gets through.`],
          sense: big ? "FM radio is near 100 MHz, phones are between 700 and 3,500 MHz, and AM radio is near 1 MHz." : "A microwave oven works at 2.45 GHz, and ship radar at 9.4 GHz.",
          proof: () => (c * bendAcross(meters)) / (2 * PI) / scale,
        };
        const [who, f] = r.pick([["A radio amateur", 0.144], ["A phone company", 0.8], ["A phone company", 1.8], ["A weather station", 5.6], ["A satellite company", 12], ["A ship's radar crew", 9.4], ["A road radar crew", 24], ["An air traffic control crew", 2.8], ["A lab", 35], ["A lab", 6], ["A lab", 15], ["A microwave oven maker", 2.45], ["A Wi-Fi router maker", 5.2], ["A radio telescope crew", 1.42], ["An antenna tester", 10], ["An antenna tester", 7.5], ["An antenna tester", 18], ["A car radar maker", 77], ["A phone company", 3.5], ["A phone company", 26]] as const), wide = 15 / f;
        return {
          question: `${who} works at ${num(f)} GHz and wants to send these waves through a metal pipe. How wide does it have to be at least? Light goes 30 cm in a billionth of a second.`,
          right: { value: wide, why: `The wave is 30 / ${num(f)} = ${num(30 / f)} cm long, and half of it has to fit across.` },
          wrong: [
            { value: 30 / f, why: "That's the whole wave. Half of it is enough to be zero at both walls.", mistake: "half-or-whole", work: [`30 / ${num(f)} = ${num(30 / f)} cm`] },
            { value: 60 / f, why: "You doubled where you should halve. The longest wave is twice the width, so the width is half the wave.", mistake: "upside-down", work: [`2 × ${mid(30 / f)} = ${num(60 / f)} cm`] },
            { value: 7.5 / f, why: "From zero to zero is half a wave. A quarter only gets you from zero to the peak.", mistake: "half-or-whole", work: [`${mid(30 / f)} / 4 = ${num(7.5 / f)} cm`] },
          ],
          typed: { unit: "cm", hint: "How long is the wave? And how much of it has to fit from wall to wall?" },
          solution: [`In a billionth of a second ${num(f)} waves go out, and they're spread over the 30 cm that light goes in that time. So each one is 30 / ${num(f)} = ${mid(30 / f)} cm long.`, `Half a wave has to fit from side wall to side wall: ${mid(30 / f)} / 2 = ${num(wide)} cm.`],
          sense: "Real pipes are made a third to a half wider, because a signal hardly gets ahead right at the limit.",
          proof: () => solve((w) => (c * bendAcross(w / 100)) / (2 * PI) - f * 1e9, wide / 3, wide * 3),
        };
      }
      const small = r.pick([1.6, 2, 2.3, 2.5, 3, 3.5, 4, 5, 6, 7.2, 8]);
      if (level === 2) {
        if (r.chance(0.5)) {
          const lo = round(limit * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), hi = round(limit * r.pick([1.2, 1.3, 1.5, 1.6, 1.8]), 2), who = r.pick(PEOPLE);
          const text = (x: string) => ({ text: x, value: x });
          return {
            question: `${who} holds two transmitters, one for ${num(lo)} ${F} and one for ${num(hi)} ${F}, at the mouth of a long ${thing}, ${a} ${unit} wide. Which wave gets through to the far end?`,
            right: { ...text(`Only the ${num(hi)} ${F} one`), why: `The limit is ${num(limit)} ${F}. ${num(hi)} is above it and ${num(lo)} is below.` },
            wrong: [
              { ...text(`Only the ${num(lo)} ${F} one`), why: `That's the longer wave, ${num(c / (lo * scale) / (unit === "cm" ? 0.01 : 1))} ${unit}. Half of it doesn't fit into ${a} ${unit}.`, mistake: "long-waves-pass" },
              { ...text("Neither of them"), why: `You wanted a whole wave to fit into ${a} ${unit}. Half a wave is enough, so the limit is ${num(limit)} ${F} and not ${num(2 * limit)}.`, mistake: "half-or-whole", work: [`${num(c)} / ${num(meters)} = ${num(2 * limit * scale)}`, `Both are below ${num(2 * limit)} ${F}`] },
              { ...text("Both, if the transmitters are strong enough"), why: "Below the limit the field drops by the same factor for each width it goes in, however strong it is at the mouth.", mistake: "too-weak" },
            ],
            solution: [`The longest wave that runs is twice the width, ${num(2 * a)} ${unit}.`, `Its frequency is ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)}, which is ${num(limit)} ${F}.`, `${num(lo)} ${F} is below that, so this wave just fades near the mouth. ${num(hi)} ${F} is above it, so it runs.`],
            sense: `You can compare lengths too. The waves are ${num(c / (lo * scale) / (unit === "cm" ? 0.01 : 1))} ${unit} and ${num(c / (hi * scale) / (unit === "cm" ? 0.01 : 1))} ${unit} long, and only waves shorter than ${num(2 * a)} ${unit} get in.`,
            // Walk across from one wall with the bend of each wave: does the field come back to zero before the other wall?
            proof: () => {
              const fits = (f: number) => { const K = (2 * PI * f * scale) / c, h = meters / 4000; let y = 0, s = 1; for (let i = 0; i < 4000; i++) { s -= K * K * y * h; y += s * h; if (y < 0) return true; } return false; };
              return fits(hi) && !fits(lo) ? `Only the ${num(hi)} ${F} one` : "wrong";
            },
          };
        }
        const b = round(small * r.pick([0.3, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8]), 2), first = 15 / small, full = 30 / small, side = 15 / b, next = Math.min(full, side), byHeight = side < full, even = Math.abs(side - full) < 0.06 * full;
        return {
          question: `A pipe is ${small} cm wide and ${num(b)} cm high. Up to what frequency can only one pattern run in it? Light goes 30 cm in a billionth of a second.`,
          right: { value: next, why: even ? `A full sine across and half a sine from floor to ceiling come in close together, and the first of them is at ${num(next)} GHz.` : `The next pattern is ${byHeight ? "half a sine from floor to ceiling" : "a full sine across"}, which comes in at ${num(next)} GHz.` },
          wrong: [
            { value: first, why: "That's where the first pattern starts. The question asks where the second one joins it.", mistake: "stopped-early", work: [`30 / (2 × ${small}) = ${num(first)} GHz`] },
            ...(even ? [] : [{ value: byHeight ? full : side, why: byHeight ? "That's where the full sine across comes in. But this pipe is higher than half its width, so the pattern turned on its side gets in earlier." : "That's the pattern turned on its side. This pipe is low, so the full sine across gets in earlier.", mistake: byHeight ? "part-left-out" : "wrong-side", work: [byHeight ? `30 / ${small} = ${num(full)} GHz` : `30 / (2 × ${num(b)}) = ${num(side)} GHz`] }]),
            { value: 30 / b, why: "You fitted a whole wave into the height. That's already the second pattern in this direction.", mistake: "half-or-whole", work: [`30 / ${num(b)} = ${num(30 / b)} GHz`] },
          ],
          typed: { unit: "GHz", hint: "Two patterns could come next, a full sine across, m = 2, or half a sine up, n = 1. Which one has the lower limit?" },
          solution: [`The first pattern has one hump across: 30 / (2 × ${small}) = ${num(first)} GHz.`, `Two humps across take twice that: 30 / ${small} = ${num(full)} GHz.`, `One hump from floor to ceiling takes 30 / (2 × ${num(b)}) = ${num(side)} GHz.`, `${even ? "Here the two are close together" : "The lower of the two decides"}, so only one pattern runs from ${num(first)} up to ${num(next)} GHz.`],
          sense: byHeight && !even ? "In a higher pipe, the second pattern would come in even closer to the first. That's why most pipes are twice as wide as they are high." : "A pipe twice as wide as it is high has the widest range for one pattern and the most room for power.",
          proof: () => { let f = first * 1.001; const across = (30 * bendAcross(small, 2)) / (2 * PI), up = (30 * bendAcross(b)) / (2 * PI); while (f < across && f < up) f += first / 2000; return f; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const b = round(small * r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 1]), 2), [m, n] = r.pick([[1, 1], [1, 1], [2, 1], [1, 2]] as const), f = 15 * Math.hypot(m / small, n / b);
        const say = (k: number) => (k === 1 ? "one hump" : "two humps");
        return {
          question: `A pipe is ${small} cm wide and ${num(b)} cm high. Above what frequency does the pattern run that has ${say(m)} from side to side and ${say(n)} from floor to ceiling? Light goes 30 cm in a billionth of a second.`,
          right: { value: f, why: `The two bends add as squares: 15 × √((${m}/${small})² + (${n}/${num(b)})²) = ${num(f)} GHz.` },
          wrong: [
            { value: 15 * (m / small + n / b), why: "You added the two limits. But the bends add as squares, like the sides of a right triangle.", mistake: "left-out-squares", work: [`15 × ${m}/${small} + 15 × ${n}/${num(b)} = ${mid((15 * m) / small)} + ${mid((15 * n) / b)} = ${num(15 * (m / small + n / b))} GHz`] },
            { value: (15 * m) / small, why: "That would be right if the field were the same from floor to ceiling. This pattern has to bend that way too.", mistake: "part-left-out", work: [`15 × ${m}/${small} = ${num((15 * m) / small)} GHz`] },
            { value: (15 * n) / b, why: "That's only the bend from floor to ceiling. The one from side to side is missing.", mistake: "part-left-out", work: [`15 × ${n}/${num(b)} = ${num((15 * n) / b)} GHz`] },
            { value: 30 * Math.hypot(m / small, n / b), why: "You counted a whole wave for each hump. One hump is half a wave.", mistake: "half-or-whole", work: [`30 × √((${m}/${small})² + (${n}/${num(b)})²) = ${num(30 * Math.hypot(m / small, n / b))} GHz`] },
          ],
          typed: { unit: "GHz", hint: "Use f = (c/2) √((m/a)² + (n/b)²). In cm and GHz, c/2 is 15." },
          solution: [`In cm and GHz, c/2 is 15.`, `From side to side: 15 × ${m}/${small} = ${mid((15 * m) / small)} GHz. From floor to ceiling: 15 × ${n}/${num(b)} = ${mid((15 * n) / b)} GHz.`, `These two are at right angles to each other, so they add as squares: √(${mid((15 * m) / small)}² + ${mid((15 * n) / b)}²) = ${num(f)} GHz.`],
          sense: "It's above each of the two and below their sum, as the long side of a right triangle has to be.",
          proof: () => (30 / (2 * PI)) * Math.hypot(bendAcross(small, m), bendAcross(b, n)),
        };
      }
      if (kind === 2) {
        const b = round(small * r.pick([0.4, 0.45, 0.5, 0.6, 0.75, 1]), 2), f = round((15 / small) * r.pick([1.7, 1.9, 2.2, 2.4, 2.6, 2.8]), 2), at = (m: number, n: number) => 15 * Math.hypot(m / small, n / b);
        const list = Array.from({ length: 25 }, (_, i) => [i % 5, Math.floor(i / 5)] as const).filter(([m, n]) => m + n > 0).map(([m, n]) => ({ m, n, f: at(m, n) })).toSorted((x, y) => x.f - y.f), runs = list.filter((p) => p.f < f), plain = list.filter((p) => 15 * (p.m / small + p.n / b) < f).length;
        if (list.some((p) => Math.abs(p.f / f - 1) < 0.02) || runs.length < 2 || runs.length > 6) return null;
        return {
          question: `You send ${num(f)} GHz into a pipe ${small} cm wide and ${num(b)} cm high. Count only the first family, where the electric field is entirely across the pipe. How many patterns (m, n) can run at once? Light goes 30 cm in a billionth of a second.`,
          right: { value: runs.length, why: `These have their limits below ${num(f)} GHz: ${runs.map((p) => `(${p.m}, ${p.n}) at ${num(p.f)}`).join(", ")}.` },
          wrong: [
            { value: runs.length + 1, why: "You counted (0, 0) as well. But a field that's the same everywhere isn't zero at the walls it runs along.", mistake: "metal-rule", work: ["(0, 0) would have the limit 0"] },
            { value: runs.filter((p) => p.n === 0).length, why: "You counted only the patterns with humps from side to side. A pattern turned on its side fits between floor and ceiling too.", mistake: "part-left-out", work: [runs.filter((p) => p.n === 0).map((p) => `(${p.m}, 0)`).join(", ")] },
            ...(plain < runs.length ? [{ value: plain, why: "For the mixed patterns you added the two bends without squaring. As squares they come to less, so more patterns get in.", mistake: "left-out-squares", work: ["m/a + n/b instead of the root of the squares"] }] : []),
            { value: runs.filter((p) => p.m && p.n).length, why: "You asked for humps in both directions. That's the rule for the second family. In the first one, one of the two numbers can be 0.", mistake: "metal-rule", work: ["m and n both at least 1"] },
          ].filter((w) => w.value > 0),
          typed: { unit: "patterns", hint: "Work out (c/2) √((m/a)² + (n/b)²) for (1, 0), (2, 0), (0, 1), (1, 1) and so on. In cm and GHz, c/2 is 15." },
          solution: [`The limit of each pattern is 15 × √((m/${small})² + (n/${num(b)})²) GHz.`, `In order: ${list.slice(0, runs.length + 1).map((p) => `(${p.m}, ${p.n}) ${num(p.f)}`).join(", ")} GHz.`, `The first ${runs.length} are below ${num(f)} GHz, and the next one is too high.`],
          sense: "So this frequency would be a poor choice for sending signals. Each pattern runs at its own speed, so the signal would get smeared out.",
          // Count the corners of a grid that lie inside a circle, with the bends found by walking across.
          proof: () => { const most = (2 * PI * f) / 30, X = [1, 2, 3, 4].map((m) => bendAcross(small, m)), Y = [1, 2, 3, 4].map((n) => bendAcross(b, n)); let count = 0; for (const x of [0, ...X]) for (const y of [0, ...Y]) if (x + y > 0 && x * x + y * y < most * most) count++; return count; },
        };
      }
      const [fill, k, s] = r.pick([["foam", 1.44, 1.2], ["a light plastic", 1.96, 1.4], ["solid plastic", 2.25, 1.5], ["quartz", 3.8, 1.95], ["a ceramic", 9, 3]] as const), empty = 15 / small, f0 = empty / s;
      return {
        question: `A pipe ${small} cm wide is filled with ${fill}, in which light goes at c/${num(s)}. What's the lowest frequency that can run through it now? Light goes 30 cm in a billionth of a second in open space.`,
        right: { value: f0, why: `The longest wave that fits is still ${num(2 * small)} cm. But in this filling, only ${num(30 / s)} / ${num(2 * small)} = ${num(f0)} billion of those pass each second.` },
        wrong: [
          { value: empty, why: "That's the empty pipe. In the filling, the same frequency has a shorter wave, so lower frequencies fit.", mistake: "as-in-the-open", work: [`30 / ${num(2 * small)} = ${num(empty)} GHz`] },
          { value: empty * s, why: "You raised the limit. But a slower wave is shorter at the same frequency, and shorter waves get in more easily.", mistake: "upside-down", work: [`${num(empty)} × ${num(s)} = ${num(empty * s)} GHz`] },
          { value: 30 / s / small, why: "You fitted a whole wave between the walls. Half a wave is enough.", mistake: "half-or-whole", work: [`${num(30 / s)} / ${small} = ${num(30 / s / small)} GHz`] },
          { value: empty / k, why: `You divided by the square of ${num(s)}. The wave is slower by a factor of ${num(s)}, only once.`, mistake: "left-out-squares", work: [`${num(empty)} / ${k} = ${num(empty / k)} GHz`] },
        ],
        typed: { unit: "GHz", hint: "The walls still ask for half a wave across. How fast do waves go in the filling?" },
        solution: [`The walls haven't changed. Half a wave has to fit into ${small} cm, so the longest wave in there is ${num(2 * small)} cm.`, `Waves go more slowly in the filling, 30 / ${num(s)} = ${num(30 / s)} cm in a billionth of a second.`, `So the lowest frequency is ${num(30 / s)} / ${num(2 * small)} = ${num(f0)} GHz.`],
        sense: `The filled pipe has the same limit as an empty one ${num(small * s)} cm wide. That's how you can make a pipe small enough for a tight space.`,
        proof: () => ((30 / s) * bendAcross(small)) / (2 * PI),
      };
    },
  },
  {
    id: "fades", name: "Fading below the limit",
    spot: "A wave is too long for the pipe, hole or tunnel it meets. You want to know how much of it is left farther in, or how deep the opening has to be.",
    teach: [
      "Stretch a long strip of rubber between two rails 10 cm apart, and glue both edges down. Then press a finger into one end. The dent reaches only a little way along the strip, about as far as the strip is wide, because the rails hold it down everywhere. The side walls hold down a field below its limit in the same way.",
      "How does it fade? Imagine the pipe cut into equal pieces. The second piece is exactly like the first, except that it starts with less. So it has to do the same thing to what it gets, and the same share is lost again, and again in the third. Equal pieces mean equal factors. Far below the limit the factor is 23 for each width a.",
      "So after two widths the field has dropped by a factor of 23 × 23 = 529, and after three by 12,167. The energy goes as the square, so it drops much faster still.",
      "Closer to the limit the field swings faster, which helps it keep itself going. Then e^(−q z), with q = √((π/a)² − (ω/c)²), drops more slowly. At the limit q is zero, and the field doesn't fade anymore. If the walls are perfect, no energy is used up anywhere. It goes back out through the mouth.",
    ],
    see: {
      demo: { plot: "guidewave" },
      guess: "The pipe is 3 cm wide, so its limit is 5 GHz. At 4 GHz the field drops to 37% in 1.6 cm. Will it reach in farther if you go up to 4.75 GHz, or not as far? And how far does it get at 2 GHz?",
      saw: "At 4.75 GHz it reaches nearly twice as far, 3.1 cm, and at 2 GHz only 1.0 cm. Even lower frequencies would hardly change anything. Far below the limit only the width matters, and 3 cm divided by π is just under 1 cm.",
    },
    plan: [
      "Make sure the wave is below the limit, which means longer than twice the width.",
      "Find the factor for one step. Far below the limit it's 23 for each width, and otherwise it's e^(−q z).",
      "Multiply once for each step. Never add.",
      "Field or energy? For energy, square the result.",
    ],
    say: {
      ask: "The door of a microwave oven is full of little holes. Why can you see the food when the microwaves can't get out?",
      points: ["Each hole is a short, narrow pipe", "Light waves are much smaller than the hole, so they fit", "The oven's waves are 12 cm long, far below the limit of the hole", "The field drops by a large factor within the thickness of the sheet"],
      model: "Each hole is a tiny pipe. Light waves are thousands of times shorter than the hole is wide, so they get through. The oven's waves are 12 cm long, and half of one would have to fit into a hole a millimeter or two wide, so they can't run in it. Their field reaches in only a little and gets many times weaker with every hole width. What doesn't get through turns back into the oven.",
    },
    step: "The i goes, and the wave fades",
    before: { lesson: "transients", what: "how something dies away by the same factor in equal steps" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [part, F] = r.pick([["half", 2], ["a third", 3], ["a quarter", 4], ["a fifth", 5], ["a tenth", 10]] as const), n = r.pick([2, 3, 4, 5]), piece = r.pick([1, 2, 5]), E0 = r.pick([200, 400, 500, 800, 1000, 2000, 3000, 6000]), left = E0 / F ** n;
        if (left < 0.05) return null;
        return {
          question: `A wave is too long for a pipe. At the mouth its field is ${num(E0)} volts per meter, and ${piece} cm farther in, only ${part} of it is left. How strong is it ${piece * n} cm from the mouth?`,
          right: { value: left, why: `${piece * n} cm is ${n} of those pieces, and each leaves ${part} of what comes in: ${num(E0)} / ${num(F ** n)} = ${num(left)}.` },
          wrong: [
            { value: E0 / (F * n), why: `You multiplied ${F} by the number of pieces. But every piece takes its share of what's still there.`, mistake: "even-steps", work: [`${n} × ${F} = ${n * F}`, `${num(E0)} / ${n * F} = ${num(E0 / (F * n))}`] },
            { value: E0 / F, why: `That's what is left after the first ${piece} cm.`, mistake: "stopped-early", work: [`${num(E0)} / ${F} = ${num(E0 / F)}`] },
            { value: E0 / F ** (2 * n), why: "You squared at the end. That's right for the energy, but the question is about the field.", mistake: "left-out-squares", work: [`${F} to the power ${2 * n} instead of ${n}`] },
          ],
          typed: { unit: "V/m", hint: `How many pieces of ${piece} cm is that? Each one leaves ${part}.` },
          solution: [`${piece * n} cm is ${n} pieces of ${piece} cm.`, `Each piece is just like the one before, so each leaves ${part}: ${num(E0)}, ${Array.from({ length: n }, (_, i) => num(E0 / F ** (i + 1))).join(", ")}.`, `So ${num(left)} V/m are left.`],
          sense: "It never gets to exactly zero, and it never goes negative. If you took away equal amounts, it would do both.",
          proof: () => { const q = solve((x) => exp(-x) - 1 / F, 0, 5); let E = E0; for (let i = 0; i < 4000 * n; i++) E *= 1 - q / 4000; return E; },
        };
      }
      if (level === 2) {
        const [thing, wide, what] = r.pick([["A thick metal grid in the window of a lab oven has square holes 1.5 mm wide", 1.5, "the oven's 12 cm waves"], ["A thick metal grid in front of a food heater has square holes 2 mm wide", 2, "the heater's 12 cm waves"], ["The wall of a shielded lab has square air holes 5 mm wide", 5, "a phone's 30 cm waves"], ["The steel wall of a scanner room has square air holes 8 mm wide", 8, "radio waves 5 m long"], ["A glass fiber leaves a shielded box through a square metal tube 4 mm wide", 4, "the 12 cm waves outside"], ["The air grille of a steel cabinet is a block of metal with square holes 10 mm wide", 10, "radio waves 3 m long"], ["The metal case of a receiver has square air holes 3 mm wide", 3, "a transmitter's 20 cm waves"], ["The thick metal lid of a test box has square holes 6 mm wide", 6, "a pager's 75 cm waves"]] as const), energy = r.chance(0.5), n = r.pick(energy ? [1, 2, 3] : [2, 3]), deep = wide * n, tube = thing.includes("tube"), long = tube ? "long" : "deep";
        /** What a slice of 1/4000 of a width takes away, so that a whole width leaves a 23rd. */
        const slice = solve((x) => 1 / 23 - (1 - x) ** 4000, 0, 0.01);
        if (r.chance(0.5)) {
          const weak = energy ? 23 ** (2 * n) : 23 ** n;
          return {
            question: `${thing}${tube ? "." : ""} ${tube ? "The tube is" : "and"} ${n === 1 ? `just as ${long}` : `${num(deep)} mm ${long}`}. By what factor has ${energy ? "the energy density" : "the field"} of ${what} dropped at the far end of ${tube ? "the tube" : "a hole"}? Far below the limit, the field drops by a factor of 23 for each width.`,
            right: { value: weak, why: `${num(deep)} mm is ${n} width${n === 1 ? "" : "s"}, so the field drops by a factor of ${num(23 ** n)}${energy ? `, and the energy by the square of that, ${num(weak)}` : ""}.` },
            wrong: [
              { value: energy ? 23 ** n : 23 ** (2 * n), why: energy ? "That's for the field. The energy goes as the square of that." : "You squared it. That's for the energy, but the question is about the field.", mistake: "left-out-squares", work: [energy ? `23 to the power ${n} = ${num(23 ** n)}` : `23 to the power ${2 * n} = ${num(23 ** (2 * n))}`] },
              { value: 23 * n * (energy ? 2 : 1), why: `You added the steps up. But each width divides by 23 again.`, mistake: "even-steps", work: [energy ? `${n} × 23 × 2 = ${46 * n}` : `${n} × 23 = ${23 * n}`] },
              { value: 23 * deep, why: "The 23 goes with one width of the hole, not with one millimeter. You left out how wide the hole is.", mistake: "part-left-out", work: [`23 × ${num(deep)} = ${num(23 * deep)}`] },
            ],
            typed: { unit: "times", hint: `How many widths ${long} is it? Remember that ${energy ? "energy goes as the square of the field" : "each width divides by 23 again"}.` },
            solution: [`Each opening is a tiny pipe, far too narrow for ${what}, so the field in it only fades.`, `The ${tube ? "length" : "depth"} is ${num(deep)} / ${wide} = ${n} width${n === 1 ? "" : "s"}. The field drops by a factor of 23 for each${n === 1 ? "" : `: ${Array(n).fill("23").join(" × ")} = ${num(23 ** n)}`}.`, energy ? `The energy goes as the square: ${num(23 ** n)}² = ${num(weak)}.` : `So the field has dropped by a factor of ${num(weak)} at the far end.`],
            sense: "Light gets through these holes easily, because its waves are thousands of times shorter than the holes are wide.",
            proof: () => { let E = 1; for (let i = 0; i < 4000 * n; i++) E *= 1 - slice; return energy ? 1 / (E * E) : 1 / E; },
          };
        }
        const goal = round(23 ** (energy ? 2 * n : n), 2);
        return {
          question: `${thing}. How ${long} ${tube ? "does the tube" : "do the holes"} have to be to make ${energy ? "the energy" : "the field"} of ${what} about ${num(goal)} times weaker at the far end? Far below the limit, the field drops by a factor of 23 for each width.`,
          right: { value: deep, why: `${energy ? `The energy drops by a factor of 23² = 529 for each width` : "The field drops by a factor of 23 for each width"}, so you need ${n} width${n === 1 ? "" : "s"}: ${n} × ${wide} = ${num(deep)} mm.` },
          wrong: [
            { value: (wide * goal) / (energy ? 529 : 23), why: "You let it drop by the same amount in every width. It drops by the same factor, so a few widths are enough.", mistake: "even-steps", work: [`${num(goal)} / ${energy ? 529 : 23} × ${wide} = ${num((wide * goal) / (energy ? 529 : 23))} mm`] },
            { value: energy ? 2 * deep : deep / 2, why: energy ? `You used 23 for each width. That's for the field, and the energy drops by the square of that, 529.` : "You used 529 for each width. That's for the energy, and the field drops only by a factor of 23.", mistake: "left-out-squares", work: [`${num(energy ? 2 * n : n / 2)} × ${wide} = ${num(energy ? 2 * deep : deep / 2)} mm`] },
            { value: n, why: `That's the number of widths. Each one is ${wide} mm.`, mistake: "stopped-early", work: [`${n} width${n === 1 ? "" : "s"}`] },
          ],
          typed: { unit: "mm", hint: energy ? "If the field drops by a factor of 23 in one width, by what factor does the energy drop?" : "23 × 23 = 529 and 23 × 23 × 23 = 12,167." },
          solution: [`Each opening is a narrow pipe, far below its limit for ${what}. The field drops by a factor of 23 for each width.`, energy ? `The energy goes as the square, so it drops by a factor of 23 × 23 = 529 for each width.${n > 1 ? " Two widths give 529 × 529 = 279,841." : ""}${n > 2 ? " A third one gives another factor of 529." : ""}` : `One width gives 23, two give 529, and three give 12,167.`, `For a factor of ${num(goal)} you need ${n} width${n === 1 ? "" : "s"}: ${n} × ${wide} = ${num(deep)} mm.`],
          sense: "So a metal honeycomb lets air in and keeps radio waves out. Rooms for sensitive measurements get their fresh air that way.",
          proof: () => { let E = 1, z = 0; while ((energy ? E * E : E) > 1 / goal) { E *= 1 - slice; z += wide / 4000; } return z; },
        };
      }
      const a = r.pick([2, 2.3, 3, 4, 5, 6, 8]), limit = 15 / a, [part, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.7, 0.714], [0.9, 0.436], [0.5, 0.866], [0.85, 0.527]] as const), f = round(limit * part), q = (PI / a) * sqrt(1 - (f / limit) ** 2);
      const kind = r.int(1, 2);
      if (kind === 1) {
        const z = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), weak = exp(q * z);
        if (weak > 5000 || weak < 1.5) return null;
        return {
          question: `A pipe ${a} cm wide has its limit at ${mid(limit)} GHz. You send ${num(f)} GHz at it. By what factor has the field dropped ${z} cm from the mouth? (e = 2.718)`,
          right: { value: weak, why: `Here ω/ω₀ is ${mid(f / limit)}, so q = (π/a) √(1 − ${mid(f / limit)}²) = ${mid(q)} for each cm, and e to the power ${mid(q * z)} is ${num(weak)}.` },
          wrong: [
            { value: exp((PI * z) / a), why: "That's the rule for far below the limit. This frequency isn't far below it, so the field reaches in farther.", mistake: "part-left-out", work: [`q = π/a = ${mid(PI / a)}`, `e to the power ${mid((PI * z) / a)} = ${num(exp((PI * z) / a))}`] },
            { value: exp((PI * z * sqrt(1 - f / limit)) / a), why: "Both terms under the root are squares, but you used the ratio of the frequencies without squaring it.", mistake: "left-out-squares", work: [`q = π/${a} × √(1 − ${mid(f / limit)}) = ${mid((PI / a) * sqrt(1 - f / limit))}`, `e to the power ${mid((PI * z * sqrt(1 - f / limit)) / a)} = ${num(exp((PI * z * sqrt(1 - f / limit)) / a))}`] },
            { value: 1 + q * z, why: "You let it drop evenly. Equal pieces bring equal factors, and that takes a power of e.", mistake: "even-steps", work: [`1 + ${mid(q * z)} = ${num(1 + q * z)}`] },
            { value: q * z, why: "That's the exponent, not the factor yet.", mistake: "stopped-early", work: [`${mid(q)} × ${z} = ${num(q * z)}`] },
          ],
          typed: { unit: "times", hint: "q² = (π/a)² − (ω/c)². If you take π/a out of the root, √(1 − (f/f₀)²) is left." },
          solution: [`Below the limit the field drops as e^(−q z), with q² = (π/a)² − ω²/c².`, `Take π/a out of the root: q = (π/a) √(1 − (f/f₀)²), and f/f₀ = ${num(f)} / ${mid(limit)} = ${mid(f / limit)}.`, `The root is ${mid(sqrt(1 - (f / limit) ** 2))}, and π/${a} = ${mid(PI / a)}, so q = ${mid(q)} for each cm.`, `After ${z} cm: q z = ${mid(q)} × ${z} = ${mid(q * z)}, and e to that power is ${num(weak)}.`],
          sense: `Far below the limit it would be a factor of ${num(exp((PI * z) / a))}. Closer to the limit, a pipe is a poorer barrier.`,
          proof: () => { const K = bendAcross(a), kk = (2 * PI * f) / 30, qq = solve((x) => x * x + kk * kk - K * K, 0, K), steps = 20000; let E = 1; for (let i = 0; i < steps; i++) E *= 1 - (qq * z) / steps; return 1 / E; },
        };
      }
      const goal = r.pick([10, 100, 1000]), ln = { 10: 2.303, 100: 4.605, 1000: 6.908 }[goal]!, z = ln / q;
      return {
        question: `A box needs an air pipe ${a} cm wide, with its limit at ${mid(limit)} GHz. A transmitter outside works at ${num(f)} GHz. How long does the pipe have to be to make the field ${num(goal)} times weaker at its inner end? (The natural logarithm of ${num(goal)} is ${ln}.)`,
        right: { value: z, why: `q = ${mid(q)} for each cm, and q z has to be ${ln}, so z = ${ln} / ${mid(q)} = ${num(z)} cm.` },
        wrong: [
          { value: (ln * a) / PI, why: "You used q = π/a, but that's only for far below the limit. Here the field reaches in farther, so this pipe would be too short.", mistake: "part-left-out", work: [`q = π/${a} = ${mid(PI / a)}`, `${ln} / ${mid(PI / a)} = ${num((ln * a) / PI)} cm`] },
          { value: (ln * a) / PI / sqrt(1 - f / limit), why: "Both terms under the root are squares, but you used the ratio of the frequencies without squaring it.", mistake: "left-out-squares", work: [`q = π/${a} × √(1 − ${mid(f / limit)}) = ${mid((PI / a) * sqrt(1 - f / limit))}`, `${ln} / ${mid((PI / a) * sqrt(1 - f / limit))} = ${num((ln * a) / PI / sqrt(1 - f / limit))} cm`] },
          { value: goal / q, why: `You divided ${num(goal)} itself by q. The field drops by factors, so it's the logarithm that counts the steps.`, mistake: "even-steps", work: [`${num(goal)} / ${mid(q)} = ${num(goal / q)} cm`] },
          { value: ln * q, why: "You multiplied by q. But the faster the field drops, the shorter the pipe can be.", mistake: "upside-down", work: [`${ln} × ${mid(q)} = ${num(ln * q)}`] },
        ],
        typed: { unit: "cm", hint: "First find q = (π/a) √(1 − (f/f₀)²). Then e^(q z) has to be the factor you want." },
        solution: [`f/f₀ = ${num(f)} / ${mid(limit)} = ${mid(f / limit)}, so the root √(1 − (f/f₀)²) is ${mid(sqrt(1 - (f / limit) ** 2))}.`, `q = π/${a} × ${mid(sqrt(1 - (f / limit) ** 2))} = ${mid(q)} for each cm.`, `e^(q z) has to be ${num(goal)}, so q z = ${ln}.`, `z = ${ln} / ${mid(q)} = ${num(z)} cm.`],
        sense: `The pipe is ${a} cm wide and ${num(z)} cm long. ${root < 0.5 ? "This close to the limit, it takes a long pipe to keep a field out." : "A short piece of pipe is enough, and air still flows through it freely."}`,
        proof: () => { const K = bendAcross(a), kk = (2 * PI * f) / 30, qq = solve((x) => x * x + kk * kk - K * K, 0, K), h = 1 / (qq * 5000); let E = 1, at = 0; while (E > 1 / goal) { E *= 1 - qq * h + (qq * h) ** 2 / 2; at += h; } return at; },
      };
    },
  },
  {
    id: "two-speeds", name: "Zigzag: the crests and the signal",
    spot: "Something runs through a pipe above its limit, and you want to know how fast the crests or a signal go, what angle the zigzag has, or when a pulse arrives.",
    teach: [
      "Walk a dog along a path. You go straight ahead, and the dog runs from one edge to the other and back, always at full speed. For every 5 m the dog runs, the two of you get 4 m ahead, so you walk at 4/5 of the dog's speed. In the pipe light is the dog, always moving at c, and the signal is you, moving at c cos θ.",
      "Now lay a ruler on the table so that it crosses the edge at a slant, and push it slowly at right angles to itself. Watch the point where it crosses the edge. It moves faster than the ruler does. The slanted crests touch the wall in the same way, and that point goes at c/cos θ. No object moves at this speed, only a crossing point.",
      "It's the same cosine, once multiplied and once divided. So the two speeds always multiply to c², and when one is below c the other has to be above it.",
      "How steep is the zigzag? sin θ is the limit divided by the frequency. Just above the limit the wave goes almost straight across, and the signal crawls. Far above the limit it goes almost straight ahead, and both speeds are close to c.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "This curve belongs to a particle with a mass, and a pipe has exactly the same one, with the limit in place of the mass. At momentum 1 the ripples go at 1.41 times the speed of light and the lump at 0.71. What will the two do when you lower the momentum to 0.2, close to the bottom of the curve?",
      saw: "The ripples race along at 5.10 times the speed of light, and the lump crawls at 0.20. Multiply any pair you find and you get 1, apart from rounding. The lump is the signal, and the bottom of the curve is the limit of the pipe.",
    },
    plan: [
      "Find the limit c/(2a), and divide it by the frequency. That's sin θ.",
      "Find the root √(1 − sin² θ), which is cos θ.",
      "Signal and energy go at c times the root, and crests at c divided by the root.",
      "For a time, divide the length by the speed of the signal.",
      "Check that the signal is slower than c.",
    ],
    say: {
      ask: "In a pipe the crests go faster than light. Why can't I use that to get a message to you sooner?",
      points: ["A steady wave carries no news", "A message is a change, a bump in the wave", "The bump moves at c times the root, less than c", "The crests are only where slanted waves cross the wall"],
      model: "A wave that goes on evenly tells you nothing, because you already know what comes next. To say something, I have to change it, by making a bump in it. The bump travels with the energy, and the energy zigzags at the speed of light, so it gets ahead more slowly than c. The fast crests run through the bump and vanish at its front, so nothing arrives early.",
    },
    step: "Two speeds",
    before: { lesson: "beats", what: "why a lump of waves moves at a different speed than its ripples" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const s = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
        const kind = r.int(1, 3);
        if (kind === 1) return {
          question: `In a pipe a signal goes at ${s} of the speed of light. How fast do the crests of this wave go, as a multiple of c?`,
          right: { value: 1 / s, why: `The two speeds multiply to c², so the crests go at 1 / ${s} = ${num(1 / s)} c.` },
          wrong: [
            { value: s, why: "That's the signal again. In a pipe the crests have their own speed, above c.", mistake: "crests-or-signal" },
            { value: 2 - s, why: "You put the crests as far above c as the signal is below it. But the two don't add up to 2, they multiply to 1.", mistake: "even-steps", work: [`1 − ${s} = ${num(1 - s)}`, `1 + ${num(1 - s)} = ${num(2 - s)}`] },
            { value: 1, why: "The crests go at c only in open space.", mistake: "as-in-the-open" },
          ],
          typed: { unit: "c", hint: "One speed is c times a root, the other is c divided by the same root." },
          solution: [`The signal goes at c times the root, so the root is ${s}.`, `The crests go at c divided by it: 1 / ${s} = ${num(1 / s)} c.`],
          sense: "It's above 1, as it should be. Nothing is carried along at this speed.",
          // The crest goes on by 1. How far must the point on the wall go, so that its own way at the slant is 1?
          proof: () => { const t = solve((x) => s - cos(x), 0, PI / 2); return solve((z) => z * cos(t) - 1, 0, 50); },
        };
        if (kind === 2) {
          const v = round(1 / s);
          return {
            question: `Someone measures how far apart the crests in a pipe are, multiplies by the frequency, and gets ${v} times the speed of light. How fast does the energy move, as a fraction of c?`,
            right: { value: 1 / v, why: `Energy goes with the signal, and the two speeds multiply to c²: 1 / ${v} = ${num(1 / v)}.` },
            wrong: [
              { value: v, why: "Crest distance times frequency is the speed of the crests, and they don't carry energy.", mistake: "crests-or-signal", work: [`${v} c`] },
              { value: 1, why: "All of the light does go at c, but on a zigzag. Along the pipe the energy gets ahead more slowly.", mistake: "as-in-the-open" },
              ...(v < 1.9 ? [{ value: 2 - v, why: "You put the energy as far below c as the crests are above it. But the two speeds multiply to c².", mistake: "even-steps", work: [`1 − ${num(v - 1)} = ${num(2 - v)}`] }] : [{ value: 1 / (v * v), why: "You divided twice. That compares the energy with the crests. The question compares it with c, so you divide once.", mistake: "left-out-squares", work: [`1 / ${v}² = ${num(1 / (v * v))}`] }]),
            ],
            typed: { unit: "c", hint: "Whose speed did they measure? And what do you get when you multiply the two speeds?" },
            solution: ["Crest distance times frequency gives the speed of the crests, c divided by the root.", "The energy goes with the signal, at c times the root.", `So the root is 1 / ${v} = ${num(1 / v)}, and the energy moves at ${num(1 / v)} c.`],
            sense: "It's below 1. If energy came out faster than light, there would be a mistake.",
            proof: () => cos(solve((x) => 1 / cos(x) - v, 0, 1.55)),
          };
        }
        const [ahead, side, way] = r.pick([[4, 3, 5], [12, 5, 13], [3, 4, 5], [5, 12, 13], [15, 8, 17], [8, 15, 17], [24, 7, 25], [7, 24, 25], [21, 20, 29], [20, 21, 29]] as const), signal = r.chance(0.5);
        return {
          question: `In a pipe the light zigzags, and for every ${way} m it goes, it gets ${ahead} m ahead along the pipe and ${side} m across it. How fast ${signal ? "does a signal get ahead" : "do the crests run along the wall"}, as a multiple of c?`,
          right: { value: signal ? ahead / way : way / ahead, why: signal ? `The light goes ${way} m at c and gets ${ahead} m ahead: ${ahead}/${way} = ${num(ahead / way)}.` : `The cosine is ${ahead}/${way}, and along the wall the crests go at c divided by that: ${way}/${ahead} = ${num(way / ahead)}.` },
          wrong: [
            { value: signal ? way / ahead : ahead / way, why: signal ? "That's the speed of the crests along the wall. A signal can't be faster than light." : "That's how fast the light itself gets ahead, and a signal with it. The slanted crests move along the wall faster than c.", mistake: "crests-or-signal", work: [signal ? `${way}/${ahead} = ${num(way / ahead)}` : `${ahead}/${way} = ${num(ahead / way)}`] },
            { value: side / way, why: "You used the distance across the pipe. It's the distance along the pipe that counts.", mistake: "upside-down", work: [`${side}/${way} = ${num(side / way)}`] },
            { value: 1, why: "The light goes at c, but not straight ahead.", mistake: "as-in-the-open" },
          ],
          typed: { unit: "c", hint: signal ? "How far ahead does the light get while it covers its slanted path?" : "The crests are at right angles to the slanted path. Does the point where they touch the wall go faster or slower than the crest?" },
          solution: signal ? [`While the light covers ${way} m of its slanted path, it gets ${ahead} m ahead.`, `It moves at c along the path, so it gets ahead at ${ahead}/${way} = ${num(ahead / way)} of c.`] : [`For this slant, cos θ = ${ahead}/${way}.`, "A crest moves at c, at right angles to itself. The point where it touches the wall has to go farther in the same time.", `So it goes at c divided by the cosine: ${way}/${ahead} = ${num(way / ahead)} c.`],
          sense: signal ? "The steeper the zigzag, the more slowly a signal gets ahead." : `And a signal goes at ${num(ahead / way)} c. The two multiply to 1.`,
          proof: () => { const th = Math.atan2(side, ahead); return signal ? cos(th) : solve((z) => z * cos(th) - 1, 0, 100); },
        };
      }
      const a = r.pick([1.6, 2, 2.3, 2.5, 3, 4, 5, 7.2]), limit = 15 / a, over = r.pick([1.05, 1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 5 / 3, 1.8, 2, 2.6]), f = round(limit * over), sine = limit / f, root = rootOf(limit, f);
      if (level === 2) {
        const kind = r.int(1, 3);
        const start = [`The limit of the pipe: 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `The limit divided by the frequency: ${mid(limit)} / ${num(f)} = ${mid(sine)}.`], root1 = `The root: √(1 − ${mid(sine)}²) = ${mid(root)}.`;
        if (kind === 1) return {
          question: `You send ${num(f)} GHz through a pipe ${a} cm wide. How fast does a signal go through it, as a fraction of the speed of light? Light goes 30 cm in a billionth of a second.`,
          right: { value: root, why: `The limit is ${mid(limit)} GHz, and √(1 − (${mid(limit)}/${num(f)})²) = ${num(root)}.` },
          wrong: [
            { value: 1 / root, why: "You divided by the root. That's the speed of the crests.", mistake: "crests-or-signal", work: [`1 / ${mid(root)} = ${num(1 / root)}`] },
            { value: 1 - sine, why: "You left out the squares and the root. The three sides of the zigzag make a right triangle.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${num(1 - sine)}`] },
            { value: sine, why: "That's the limit divided by the frequency, which is the sine of the zigzag angle. The signal needs the cosine.", mistake: "stopped-early", work: [`${mid(limit)} / ${num(f)} = ${num(sine)}`] },
          ],
          typed: { unit: "c", hint: "First find the limit, 30 cm divided by twice the width. Then find the root." },
          solution: [...start, root1, "The signal goes at c times the root."],
          sense: over < 1.15 ? "This close to the limit the signal crawls. Engineers stay well away from it." : over < 1.6 ? "It's below 1, and clearly slower than in open space, because the zigzag is still steep." : "It's only a little slower than in open space, as you'd expect this far above the limit.",
          proof: () => bumpSpeed(limit, f),
        };
        if (kind === 2) return {
          question: `Waves of ${num(f)} GHz run through a pipe ${a} cm wide. What angle does their zigzag make with the pipe, in degrees? Light goes 30 cm in a billionth of a second.`,
          right: { value: (Math.asin(sine) * 180) / PI, why: `The wave is ${num(30 / f)} cm long in open space, and sin θ = λ/(2a) = ${mid(30 / f)} / ${num(2 * a)} = ${mid(sine)}.` },
          wrong: [
            { value: 90 - (Math.asin(sine) * 180) / PI, why: "That's the angle with the direction straight across. The question asks for the angle with the pipe.", mistake: "upside-down", work: [`the cosine instead of the sine: ${num(90 - (Math.asin(sine) * 180) / PI)}°`] },
            ...(2 * sine < 1 ? [{ value: (Math.asin(2 * sine) * 180) / PI, why: "You used λ/a. But neighboring images are opposite to each other, so the paths have to differ by only half a wave.", mistake: "half-or-whole", work: [`sin θ = ${mid(30 / f)} / ${a} = ${mid(2 * sine)}`, `θ = ${num((Math.asin(2 * sine) * 180) / PI)}°`] }] : [{ value: (Math.asin(sine / 2) * 180) / PI, why: "You used a quarter of a wave for the extra distance. Neighbors with opposite signs need half a wave.", mistake: "half-or-whole", work: [`sin θ = ${mid(30 / f)} / ${num(4 * a)} = ${mid(sine / 2)}`, `θ = ${num((Math.asin(sine / 2) * 180) / PI)}°`] }]),
            { value: sine * 90, why: "You let the angle grow evenly with the wavelength. The sine does that, but the angle doesn't.", mistake: "even-steps", work: [`${mid(sine)} × 90 = ${num(sine * 90)}`] },
          ],
          typed: { unit: "°", hint: "Use sin θ = λ/(2a), with the wavelength in open space." },
          solution: [`In open space the wave is 30 / ${num(f)} = ${mid(30 / f)} cm long.`, "Each wall acts like a mirror, and neighboring images are opposite to each other. They help each other where their paths differ by half a wave: a sin θ = λ/2.", `sin θ = ${mid(30 / f)} / ${num(2 * a)} = ${mid(sine)}, and the angle with this sine is ${num((Math.asin(sine) * 180) / PI)}°.`],
          sense: `The signal goes at cos θ = ${num(root)} of c. At the limit the angle would be 90°, straight across.`,
          proof: () => (zigzag(30 / f, a) * 180) / PI,
        };
        const L = r.pick([6, 10, 12, 15, 20, 25, 30, 40, 50]), t = L / 0.3 / root;
        return {
          question: `You send a short pulse of ${num(f)} GHz waves through ${L} m of pipe, ${a} cm wide. After how many billionths of a second does it reach the other end? Light goes 30 cm in each.`,
          right: { value: t, why: `The pulse goes at ${mid(root)} of c, so it needs ${mid(L / 0.3)} / ${mid(root)} = ${num(t)} ns.` },
          wrong: [
            { value: (L / 0.3) * root, why: "You let the pulse go with the crests. Then it would arrive before light in open space.", mistake: "crests-or-signal", work: [`${mid(L / 0.3)} × ${mid(root)} = ${num((L / 0.3) * root)} ns`] },
            { value: L / 0.3, why: "That's the time in open space. In the pipe the pulse zigzags, so it takes longer.", mistake: "as-in-the-open", work: [`${L} / 0.3 = ${num(L / 0.3)} ns`] },
            { value: L / 0.3 / (1 - sine), why: "You left out the squares and the root.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)}`, `${mid(L / 0.3)} / ${mid(1 - sine)} = ${num(L / 0.3 / (1 - sine))} ns`] },
          ],
          typed: { unit: "ns", hint: "Find the limit first. How fast does a pulse go in this pipe?" },
          solution: [...start, root1, `The pulse goes ${mid(root)} × 0.3 = ${mid(root * 0.3)} m in each ns, so it needs ${L} / ${mid(root * 0.3)} = ${num(t)} ns.`],
          sense: `Light in open space would need ${num(L / 0.3)} ns. The pulse is later, as it has to be.`,
          // Follow the light on its zigzag, from wall to wall.
          proof: () => { const th = zigzag(30 / f, a), leg = a / 100 / sin(th), legs = L / (a / 100 / Math.tan(th)); return (legs * leg) / 0.3; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const s = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95]), g = limit / sqrt(1 - s * s);
        return {
          question: `A pipe is ${a} cm wide. At what frequency does a signal go through it at ${s} of the speed of light? Light goes 30 cm in a billionth of a second.`,
          right: { value: g, why: `The root has to be ${s}, so the limit over the frequency is √(1 − ${s}²) = ${mid(sqrt(1 - s * s))}, and ${mid(limit)} / ${mid(sqrt(1 - s * s))} = ${num(g)} GHz.` },
          wrong: [
            { value: limit / s, why: `You used ${s} for the limit divided by the frequency. That's the sine of the zigzag angle, and the signal goes with the cosine.`, mistake: "upside-down", work: [`${mid(limit)} / ${s} = ${num(limit / s)} GHz`] },
            { value: limit / (1 - s), why: "You left out the squares. In a right triangle, it's the squares of the two short sides that add up.", mistake: "left-out-squares", work: [`1 − ${s} = ${num(1 - s)}`, `${mid(limit)} / ${num(1 - s)} = ${num(limit / (1 - s))} GHz`] },
            { value: limit * sqrt(1 - s * s), why: "This is below the limit, where nothing runs at all.", mistake: "upside-down", work: [`${mid(limit)} × ${mid(sqrt(1 - s * s))} = ${num(limit * sqrt(1 - s * s))} GHz`] },
            { value: limit, why: "That's the limit itself, where a signal doesn't get ahead at all.", mistake: "stopped-early" },
          ],
          typed: { unit: "GHz", hint: `cos θ is ${s}. What's sin θ? And how does sin θ depend on the frequency?` },
          solution: [`The limit is 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `The signal goes at c cos θ, so cos θ = ${s}.`, `sin θ = √(1 − ${s}²) = ${mid(sqrt(1 - s * s))}, and sin θ is the limit divided by the frequency.`, `So the frequency is ${mid(limit)} / ${mid(sqrt(1 - s * s))} = ${num(g)} GHz.`],
          sense: `It's above the limit, as it has to be. ${s < 0.55 ? "But only by a little, and that's why the signal is so slow." : "The faster you want the signal to be, the farther above you have to go."}`,
          proof: () => solve((x) => bumpSpeed(limit, x) - s, limit * 1.001, limit * 12),
        };
      }
      const L = r.pick([10, 15, 20, 30, 40, 50, 60]), open = L / 0.3;
      if (kind === 2) {
        const late = open / root - open;
        return {
          question: `You send the same pulse two ways at once, through ${L} m of open air and through ${L} m of pipe ${a} cm wide, at ${num(f)} GHz. How many billionths of a second later does the one in the pipe arrive? Light goes 30 cm in each.`,
          right: { value: late, why: `In the open air it needs ${mid(open)} ns, and in the pipe ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns. The difference is ${num(late)} ns.` },
          wrong: [
            { value: open / root, why: "That's the whole time through the pipe. The question asks how much later it is than the other one.", mistake: "stopped-early", work: [`${mid(open)} / ${mid(root)} = ${num(open / root)} ns`] },
            { value: open * (1 - root), why: "You took a fraction of the time, as if the pulse in the pipe saved that much. It goes slower, so you have to divide the time by the root.", mistake: "upside-down", work: [`${mid(open)} × (1 − ${mid(root)}) = ${num(open * (1 - root))} ns`] },
            { value: open / (1 - sine) - open, why: "You left out the squares and the root.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)}`, `${mid(open)} / ${mid(1 - sine)} − ${mid(open)} = ${num(open / (1 - sine) - open)} ns`] },
          ],
          typed: { unit: "ns", hint: "Find two times, one at c and one at c times the root. Then take the difference." },
          solution: [`The limit is 30 / (2 × ${a}) = ${mid(limit)} GHz, and ${mid(limit)} / ${num(f)} = ${mid(sine)}.`, `The root is √(1 − ${mid(sine)}²) = ${mid(root)}, so the pulse goes at ${mid(root)} c.`, `In the open air: ${L} / 0.3 = ${mid(open)} ns. In the pipe: ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns.`, `The difference is ${mid(open / root)} − ${mid(open)} = ${num(late)} ns.`],
          sense: "The crests in the pipe outrun light, and yet the pulse comes in second.",
          proof: () => { const th = zigzag(30 / f, a); let way = 0, ahead = 0; const leg = a / sin(th), on = a / Math.tan(th), n = (L * 100) / on; way += n * leg; ahead += n * on; return (way - ahead) / 30; },
        };
      }
      const f2 = round(f * r.pick([1.05, 1.1, 1.2, 1.3])), root2 = rootOf(limit, f2), gap = open / root - open / root2;
      // The gap must be a good part of the whole time, or rounding on the way would spoil a right answer.
      if (f2 > 2 * limit || gap < 1 || gap < 0.06 * open) return null;
      return {
        question: `Two pulses start together through ${L} m of pipe ${a} cm wide, one at ${num(f)} GHz and one at ${num(f2)} GHz. How many billionths of a second apart do they arrive? Light goes 30 cm in each.`,
        right: { value: gap, why: `They go at ${mid(root)} and ${mid(root2)} of c, so they need ${mid(open / root)} and ${mid(open / root2)} ns.` },
        wrong: [
          { value: open * (root2 - root), why: "You let them go at the speed of the crests. Then the lower frequency would be the faster one, but for the pulses it's the slower one.", mistake: "crests-or-signal", work: [`${mid(open)} × ${mid(root2)} − ${mid(open)} × ${mid(root)} = ${num(open * (root2 - root))} ns`] },
          { value: open / root, why: "That's the time of the slower pulse alone.", mistake: "stopped-early", work: [`${mid(open)} / ${mid(root)} = ${num(open / root)} ns`] },
          { value: open / (1 - sine) - open / (1 - limit / f2), why: "You left out the squares and the root for both speeds.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)} and 1 − ${mid(limit / f2)} = ${mid(1 - limit / f2)}`, `${mid(open)} / ${mid(1 - sine)} − ${mid(open)} / ${mid(1 - limit / f2)} = ${num(open / (1 - sine) - open / (1 - limit / f2))} ns`] },
        ],
        typed: { unit: "ns", hint: "Find the root for each of the two. Each time is the time in open space divided by its root." },
        solution: [`Limit: 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `Roots: √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)} and √(1 − (${mid(limit)}/${num(f2)})²) = ${mid(root2)}.`, `In open space both would need ${L} / 0.3 = ${mid(open)} ns.`, `In the pipe: ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns and ${mid(open)} / ${mid(root2)} = ${mid(open / root2)} ns.`, `They arrive ${mid(open / root)} − ${mid(open / root2)} = ${num(gap)} ns apart.`],
        sense: "The higher frequency comes first. A short pulse is made of many frequencies, so a long pipe smears it out.",
        proof: () => open / bumpSpeed(limit, f) - open / bumpSpeed(limit, f2),
      };
    },
  },
  {
    id: "pipe-ruler", name: "From crest to crest in the pipe",
    spot: "A probe finds zeros along a pipe, or you have to place holes, plates or boxes at the right distance, and you need the wavelength inside the pipe.",
    teach: [
      "Take a striped cloth with its stripes 3 cm apart. That's the distance if you measure straight across them. Now lay a ruler on it at a slant, and the stripes are farther apart along the ruler. The closer the ruler comes to running along the stripes, the longer it takes to get to the next one. In a pipe the crests are slanted like that, and the pipe is the ruler. So the distance g along the pipe is always longer than λ, the wavelength in open space.",
      "If you count stripes per centimeter instead of centimeters per stripe, you get the Pythagorean theorem. In the direction the light is going there are 1/λ of them in each centimeter. Along the pipe there are 1/g, and across it 1/(2a), since half a wave fits into the width a. Those are the three sides of a right triangle: 1/λ² = 1/(2a)² + 1/g².",
      "All distances along the pipe go by g and not by λ. Two zeros of a standing wave are half of g apart. The plate behind an antenna wire is a quarter of g away, and so are the two holes of a directional coupler from each other.",
    ],
    see: {
      demo: { plot: "coupler" },
      guess: "Two pipes are connected by two holes 1 cm apart. The curve shows how much runs backward in the second pipe for each wavelength inside the pipes. Where will it touch zero? And what if you put the holes 1.5 cm apart?",
      saw: "At 4 cm, and with the holes 1.5 cm apart, at 6 cm. The distance between the holes has to be a quarter of the wavelength in the pipe. (With 1.5 cm the curve comes down once more at the left edge, at 2 cm. There the holes are three quarters of a wave apart, and that cancels too.) If you used the wavelength in open space, the holes would end up in the wrong places.",
    },
    plan: [
      "Turn what you measured into g. Zero to zero is half of g.",
      "Write 1/λ² = 1/(2a)² + 1/g², and put in the two that you know.",
      "Work out the squares first, then the root, and turn the fraction over at the very end.",
      "Check that λ is the shortest of the three, shorter than g and shorter than 2a.",
    ],
    say: {
      ask: "Why are the crests farther apart in a pipe than they are outside, when the radio waves have the same frequency?",
      points: ["Inside, the wave goes at a slant from wall to wall", "Its crests are at a slant to the pipe", "Along the pipe, a slanted pattern looks stretched", "The same number of crests passes each second, but they go faster"],
      model: "In the pipe the wave bounces from wall to wall, so its crests are slanted. If you measure straight across them, they're as far apart as they are outside. But I measure along the pipe, which cuts them at a slant, so I find them farther apart. That fits with their speed, too. Just as many crests pass each second, and they go faster than light.",
    },
    step: "From the ruler to the open wave",
    before: { lesson: "modes", what: "standing waves, and why their zeros are half a wave apart" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const n = r.int(2, 6), g = r.pick([1.8, 2.4, 3, 3.2, 4, 4.4, 5, 6, 7.2, 8]), span = round(((n - 1) * g) / 2, 4);
          return {
            question: `A pipe is closed at its far end by a metal plate. ${n === 2 ? `A probe finds two neighboring zeros ${num(span)} cm apart` : `A probe finds ${n} zeros in a row, and the first and the last are ${num(span)} cm apart`}. How far apart are the crests of the running wave in this pipe?`,
            right: { value: g, why: `Two neighboring zeros are ${num(g / 2)} cm apart, and that's half a wave.` },
            wrong: [
              { value: g / 2, why: "That's the distance between two neighboring zeros. A whole wave has one more zero in the middle.", mistake: "half-or-whole", work: [n === 2 ? `${num(span)} cm from zero to zero` : `${num(span)} / ${n - 1} = ${num(g / 2)} cm`] },
              { value: 2 * g, why: "From zero to zero is half a wave, not a quarter.", mistake: "half-or-whole", work: [`4 × ${num(g / 2)} = ${num(2 * g)} cm`] },
              ...(n > 2 ? [{ value: span, why: "That's the distance from the first zero to the last. It isn't one whole wave.", mistake: "stopped-early" }] : []),
            ],
            typed: { unit: "cm", hint: n === 2 ? "How many zeros does one whole wave have, counting both ends?" : `${n} zeros have ${n - 1} spaces between them.` },
            solution: [n === 2 ? `Two neighboring zeros are ${num(span)} cm apart.` : `${n} zeros have ${n - 1} spaces between them, so each is ${num(span)} / ${n - 1} = ${num(g / 2)} cm.`, `That's half a wave, so the crests are 2 × ${num(g / 2)} = ${num(g)} cm apart.`],
            sense: "That's the wavelength in the pipe. In open space the same wave would be shorter.",
            proof: () => { const at = (z: number) => sin((2 * PI * z) / g); let first = 0, last = 0, count = 0; for (let i = 0; count < n; i++) { const z = 0.01 + i * 0.001; if (at(z) * at(z + 0.001) <= 0) { count++; if (count === 1) first = z; last = z; } } return ((last - first) / (n - 1)) * 2; },
          };
        }
        const g = r.pick([1.6, 2, 2.4, 2.8, 3, 3.6, 4, 4.4, 4.8, 5.2, 6, 7, 8, 10, 12]), plate = kind === 2;
        return {
          question: plate ? `In a pipe the crests are ${num(g)} cm apart. A short antenna wire in it sends waves both ways. How far behind the wire does a metal plate have to be, at the least, so that the wave it sends back helps the one going forward as much as possible?` : `Two pipes lie side by side, connected by two small holes. In them, the crests are ${num(g)} cm apart. How far apart do the holes have to be, at the least, so that nothing runs backward in the second pipe?`,
          right: { value: g / 4, why: plate ? "A quarter there and a quarter back makes half a wave, and the plate turns the wave upside down, which amounts to another half." : "The part that uses the second hole goes a quarter farther there and a quarter back, half a wave in all. So the two parts cancel." },
          wrong: [
            { value: g / 2, why: plate ? "There and back would be a whole wave. But the plate also turns the wave upside down, so it would cancel the one going forward." : "There and back would be a whole wave, so the two parts would add up instead of canceling.", mistake: "part-left-out", work: [`${num(g)} / 2 = ${num(g / 2)} cm`] },
            { value: g, why: plate ? "There and back would be two whole waves. But the plate also turns the wave upside down, so it would cancel the one going forward." : "There and back would be two whole waves, so the two parts would add up.", mistake: "half-or-whole" },
            { value: g / 8, why: plate ? "There and back would be only a quarter of a wave. The flip at the plate brings that to three quarters, and you need a whole one." : "There and back would be only a quarter of a wave, and that isn't enough to cancel.", mistake: "half-or-whole", work: [`${num(g)} / 8 = ${num(g / 8)} cm`] },
          ],
          typed: { unit: "cm", hint: plate ? "The wave goes to the plate and back, and the plate turns it upside down." : "Follow the part that goes to the second hole, through it, and back to the first." },
          solution: plate ? ["When the wave from the plate passes the wire again, it should be a whole wave late.", "The plate turns it upside down, which amounts to half a wave.", `The trip there and back has to add the other half, so one way is a quarter: ${num(g)} / 4 = ${num(g / 4)} cm.`] : ["Going backward, the two parts have to be half a wave apart to cancel.", "The second one goes to the farther hole and back again, so it covers the distance between the holes twice.", `Twice the distance is ${num(g)} / 2, so the distance is ${num(g)} / 4 = ${num(g / 4)} cm.`],
          sense: "Three quarters would work too, because that adds a whole wave to the trip there and back. And it's the wavelength in the pipe that counts, not the one in open space.",
          // Move the plate, or the hole, away step by step until the two waves agree, or cancel.
          proof: () => { const add = (d: number) => 1 + (plate ? -1 : 1) * cos((4 * PI * d) / g); let d = 0, best = 0; while (d < 0.4 * g) { if (plate ? add(d) > add(best) : add(d) < add(best)) best = d; d += g / 4000; } return best; },
        };
      }
      const a = r.pick([1.6, 2, 2.3, 2.5, 3, 3.5, 4, 5, 6, 7.2]), over = r.pick([1.15, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 5 / 3, 1.8, 1.9]), limit = 15 / a;
      if (level === 2) {
        if (r.chance(0.55)) {
          const g = round((30 / (limit * over)) / rootOf(1, over), 2), half = round(g / 2, 3), sum = 1 / (4 * a * a) + 1 / (g * g), wave = 1 / sqrt(sum), wantF = r.chance(0.5), out = (w: number) => (wantF ? 30 / w : w), u = wantF ? "GHz" : "cm";
          const tail = (w: number) => (wantF ? [`30 / ${mid(w)} = ${num(30 / w)} GHz`] : []), fromSum = (x: number) => [`λ = 1/√${mid(x)} = ${wantF ? mid(1 / sqrt(x)) : num(1 / sqrt(x))} cm`, ...tail(1 / sqrt(x))];
          return {
            question: `In a pipe ${a} cm wide with a closed end, the zeros are ${num(half)} cm apart. ${wantF ? "What's the frequency of the waves? Light goes 30 cm in a billionth of a second." : "How long would these waves be in open space?"}`,
            right: { value: out(wave), why: `The crests in the pipe are ${num(g)} cm apart, and 1/λ² = 1/${num(2 * a)}² + 1/${num(g)}² = ${mid(sum)}. So λ = ${wantF ? mid(wave) : num(wave)} cm${wantF ? `, and 30 / ${mid(wave)} = ${num(30 / wave)} GHz` : ""}.` },
            wrong: [
              { value: out(1 / sqrt(1 / (4 * a * a) + 4 / (g * g))), why: "You used the distance between the zeros as the whole wave. It's only half of it.", mistake: "half-or-whole", work: [`1/${num(2 * a)}² + 1/${num(half)}² = ${mid(1 / (4 * a * a) + 4 / (g * g))}`, ...fromSum(1 / (4 * a * a) + 4 / (g * g))] },
              { value: out(g), why: "That's the wave in the pipe. In open space it's shorter.", mistake: "as-in-the-open", work: [`2 × ${num(half)} = ${num(g)} cm`, ...tail(g)] },
              { value: out(1 / (1 / (2 * a) + 1 / g)), why: "You added without the squares, but the three lengths belong to a right triangle.", mistake: "left-out-squares", work: [`1/${num(2 * a)} + 1/${num(g)} = ${mid(1 / (2 * a) + 1 / g)}`, `λ = 1/${mid(1 / (2 * a) + 1 / g)} = ${wantF ? mid(1 / (1 / (2 * a) + 1 / g)) : num(1 / (1 / (2 * a) + 1 / g))} cm`, ...tail(1 / (1 / (2 * a) + 1 / g))] },
              { value: out(1 / sqrt(1 / (a * a) + 1 / (g * g))), why: "You fitted a whole wave into the width. Only half a wave fits across, so you need 2a there.", mistake: "half-or-whole", work: [`1/${a}² + 1/${num(g)}² = ${mid(1 / (a * a) + 1 / (g * g))}`, ...fromSum(1 / (a * a) + 1 / (g * g))] },
            ],
            typed: { unit: u, hint: `The crests are twice as far apart as the zeros. Then use 1/λ² = 1/(2a)² + 1/g².` },
            solution: [`Zero to zero is half a wave, so g = 2 × ${num(half)} = ${num(g)} cm. And 2a = ${num(2 * a)} cm.`, `1/λ² = 1/${num(2 * a)}² + 1/${num(g)}² = ${mid(1 / (4 * a * a))} + ${mid(1 / (g * g))} = ${mid(sum)}.`, `λ = 1/√${mid(sum)} = ${wantF ? mid(wave) : num(wave)} cm.`, ...(wantF ? [`In a billionth of a second ${`30 / ${mid(wave)} = ${num(30 / wave)}`} of these waves pass, so the frequency is ${num(30 / wave)} GHz.`] : [])],
            sense: `The wave in open space is shorter than the ${num(g)} cm in the pipe and shorter than twice the width, as it has to be.`,
            // Try wavelengths until the zigzag gives the crest distance that was measured.
            proof: () => out(solve((w) => w / cos(zigzag(w, a)) - g, a * 0.05, 2 * a * 0.9999)),
          };
        }
      }
      const f = round(limit * over), wave = 30 / f, sum = 1 / (wave * wave) - 1 / (4 * a * a), g = 1 / sqrt(sum), plainly = 1 / wave - 1 / (2 * a), added = 1 / (wave * wave) + 1 / (4 * a * a);
      const way = [`In open space the wave is 30 / ${num(f)} = ${num(wave, 4)} cm long, and 2a is ${num(2 * a)} cm.`, `1/g² = 1/λ² − 1/(2a)² = ${num(1 / (wave * wave), 4)} − ${num(1 / (4 * a * a), 4)} = ${num(sum, 4)}.`, `g = 1/√${num(sum, 4)} = ${mid(g)} cm.`];
      if (level === 2) return {
        question: `Waves of ${num(f)} GHz run through a pipe ${a} cm wide. How far apart are the crests in the pipe? Light goes 30 cm in a billionth of a second.`,
        right: { value: g, why: `In open space they're ${mid(wave)} cm long, and 1/g² = 1/λ² − 1/(2a)² = ${mid(sum)}. So g = ${num(g)} cm.` },
        wrong: [
          { value: wave, why: "That's the wave in open space. In the pipe the crests are slanted, so they're farther apart along the wall.", mistake: "as-in-the-open", work: [`30 / ${num(f)} = ${num(wave)} cm`] },
          { value: wave * rootOf(limit, f), why: "You made the wave shorter. But the crests go faster in the pipe, so they have to be farther apart.", mistake: "upside-down", work: [`${mid(wave)} × ${mid(rootOf(limit, f))} = ${num(wave * rootOf(limit, f))} cm`] },
          { value: 1 / (1 / wave - 1 / (2 * a)), why: "You left out the squares. The three lengths belong to a right triangle.", mistake: "left-out-squares", work: [`1/${mid(wave)} − 1/${num(2 * a)} = ${mid(plainly)}`, `1/${mid(plainly)} = ${num(1 / plainly)} cm`] },
          { value: 1 / sqrt(1 / (wave * wave) + 1 / (4 * a * a)), why: "You added the term for the width. But λ is alone on its side of the rule, so you have to subtract that term.", mistake: "upside-down", work: [`1/${mid(wave)}² + 1/${num(2 * a)}² = ${mid(added)}`, `1/√${mid(added)} = ${num(1 / sqrt(added))} cm`] },
        ],
        typed: { unit: "cm", hint: "First find the wave in open space. Then solve 1/λ² = 1/(2a)² + 1/g² for g." },
        solution: way,
        sense: `The crests are ${num(g / wave)} times as far apart as in open space, and they also go ${num(g / wave)} times as fast as light.`,
        proof: () => wave / cos(zigzag(wave, a)),
      };
      const kind = r.int(1, 3);
      if (kind === 1) return {
        question: `You're building a directional coupler for ${num(f)} GHz from two pipes ${a} cm wide, connected by two small holes. How far apart do the holes have to be, at the least, so that nothing runs backward in the second pipe? Light goes 30 cm in a billionth of a second.`,
        right: { value: g / 4, why: `In the pipe the crests are ${num(g)} cm apart, and the distance between the holes has to be a quarter of that.` },
        wrong: [
          { value: wave / 4, why: "You used a quarter of the wave in open space. Between the holes the wave is in the pipe, where it's longer.", mistake: "as-in-the-open", work: [`30 / ${num(f)} = ${mid(wave)} cm`, `${mid(wave)} / 4 = ${num(wave / 4)} cm`] },
          { value: g / 2, why: "Going backward, the second part covers the distance twice. Half a wave each way would make a whole one, and the parts would add up.", mistake: "part-left-out", work: [`${mid(g)} / 2 = ${num(g / 2)} cm`] },
          { value: g, why: "That's the distance between crests in the pipe. The holes need a quarter of it.", mistake: "stopped-early", work: [`g = ${num(g)} cm`] },
        ],
        typed: { unit: "cm", hint: "The distance goes by the wave in the pipe, not the one in open space, so find g first." },
        solution: [...way, "Going backward, the part that uses the second hole covers the distance twice. It has to be half a wave late to cancel the other one.", `So the distance is a quarter of g: ${mid(g)} / 4 = ${num(g / 4)} cm.`],
        sense: "If you change the frequency, g changes. So a coupler like this is perfect at only one frequency, and good a little to either side.",
        proof: () => { const real = wave / cos(zigzag(wave, a)); let d = 0; while (cos((2 * PI * d) / real) > 0) d += real / 20000; return d; },
      };
      if (kind === 2) return {
        question: `You close off a pipe ${a} cm wide with two metal plates, to make a box in which ${num(f)} GHz rings in the simplest pattern, with a single hump along its length. How long does the box have to be? Light goes 30 cm in a billionth of a second.`,
        right: { value: g / 2, why: `One hump along the length is half a wave, measured in the pipe: ${mid(g)} / 2 = ${num(g / 2)} cm.` },
        wrong: [
          { value: wave / 2, why: "You used half of the wave in open space. In the pipe the same wave is longer.", mistake: "as-in-the-open", work: [`${mid(wave)} / 2 = ${num(wave / 2)} cm`] },
          { value: g, why: "A whole wave has two humps. One hump is only half of it.", mistake: "half-or-whole", work: [`g = ${num(g)} cm`] },
          { value: g / 4, why: "A quarter goes from zero to the peak. But the field has to be zero at both plates.", mistake: "half-or-whole", work: [`${mid(g)} / 4 = ${num(g / 4)} cm`] },
        ],
        typed: { unit: "cm", hint: "The field has to be zero at both plates. And it's the wave in the pipe that counts." },
        solution: [...way, "At both plates the upright field has to be zero, because it runs along them. One hump between them is half a wave.", `So the box is ${mid(g)} / 2 = ${num(g / 2)} cm long.`],
        sense: "This is a cavity, as in the last lesson. A pipe closed at both ends rings at the frequencies that fit into its length.",
        proof: () => { const kk = (2 * PI) / wave, K = bendAcross(a), along = solve((x) => x * x + K * K - kk * kk, 0, kk); return solve((L) => bendAcross(L) - along, PI / along * 3, PI / along / 3); },
      };
      const half = round(g / 2, 3), g2 = 2 * half, wide = 1 / sqrt(1 / (wave * wave) - 1 / (g2 * g2)) / 2, less = 1 / wave - 1 / g2, more = 1 / (wave * wave) + 1 / (g2 * g2);
      return {
        question: `You can't get at the opening of a pipe to measure its width. But you send in waves of ${num(f)} GHz, and a probe finds their zeros ${num(half)} cm apart. How wide is the pipe inside? Light goes 30 cm in a billionth of a second.`,
        right: { value: wide, why: `1/(2a)² = 1/λ² − 1/g² = 1/${mid(wave)}² − 1/${num(g2)}² = ${mid(1 / (4 * wide * wide))}, which gives 2a = ${mid(2 * wide)} cm.` },
        wrong: [
          { value: 2 * wide, why: "That's 2a, the longest wave that fits. The width is half of it.", mistake: "stopped-early", work: [`1/√${mid(1 / (4 * wide * wide))} = ${num(2 * wide)} cm`] },
          { value: 1 / sqrt(more) / 2, why: "You added the two. But λ is alone on its side of the rule, so you have to subtract the other term.", mistake: "upside-down", work: [`1/${mid(wave)}² + 1/${num(g2)}² = ${mid(more)}`, `1/√${mid(more)} = ${mid(1 / sqrt(more))} cm, and half of it is ${num(1 / sqrt(more) / 2)} cm`] },
          { value: wave / 2, why: "With this width the wave would be right at the limit, and the crests would be infinitely far apart.", mistake: "as-in-the-open", work: [`${mid(wave)} / 2 = ${num(wave / 2)} cm`] },
          { value: 1 / less / 2, why: "You left out the squares. The three lengths belong to a right triangle.", mistake: "left-out-squares", work: [`1/${mid(wave)} − 1/${num(g2)} = ${mid(less)}`, `1/${mid(less)} = ${mid(1 / less)} cm, and half of it is ${num(1 / less / 2)} cm`] },
        ],
        typed: { unit: "cm", hint: "You know λ and g. Solve 1/λ² = 1/(2a)² + 1/g² for 2a." },
        solution: [`In open space the wave is 30 / ${num(f)} = ${num(wave, 4)} cm long. In the pipe it's g = 2 × ${num(half)} = ${num(g2)} cm.`, `1/(2a)² = 1/λ² − 1/g² = ${num(1 / (wave * wave), 4)} − ${num(1 / (g2 * g2), 4)} = ${num(1 / (4 * wide * wide), 4)}.`, `So 2a = 1/√${num(1 / (4 * wide * wide), 4)} = ${mid(2 * wide)} cm, and a = ${num(wide)} cm.`],
        sense: `The limit of this pipe is ${num(15 / wide)} GHz, below the ${num(f)} GHz that run in it, as it has to be.`,
        proof: () => solve((w) => g2 - wave / cos(zigzag(wave, w)), (wave / 2) * 1.0001, wave * 20),
      };
    },
  },
  {
    id: "power", name: "How much power gets through",
    spot: "You know the field in a pipe, its size and the frequency, and you want the power. Or you know the power and want the field.",
    teach: [
      "A conveyor belt carries sand, 5 kg on every meter, and it runs at 2 meters a second. So 10 kg fall off its end each second, which is what's on one meter times the meters each second. A pipe delivers energy in the same way. All you need is the joules in one meter of pipe and how fast they move along.",
      "How many joules are in one meter? Where the electric field is E₀, it holds ½ ε₀ E₀² in each cubic meter. But it's that strong only in the middle and only for a moment. From wall to wall, the square of half a sine goes 0, ½, 1, ½, 0, so on average it's ½. Averaging over time gives another half, and that leaves ⅛ ε₀ E₀² for the electric field. The magnetic field holds just as much, which makes ¼ ε₀ E₀². Multiply by width and height, and you have the joules in one meter.",
      "And the belt runs at the speed of the signal, c times the root. Near the limit it hardly moves, so the pipe is full of energy and delivers almost nothing.",
      "If you double the field, there's four times the energy in each meter. The belt runs as before, so the power is four times as large.",
    ],
    see: {
      demo: { plot: "guide" },
      guess: "Say you send waves through this pipe, 3 cm wide, always with the same field. Then the power goes just like the speed of the signal. At what frequency does the pipe deliver only half of what it delivers far above its limit?",
      saw: "Where the signal curve passes 0.5, at about 5.8 GHz. That's only a little above the limit of 5 GHz. At 10 GHz it's already at 0.87 of its best. The curve for the crests doesn't matter here, because they carry no energy.",
    },
    plan: [
      "Joules in each cubic meter, both fields together: ¼ ε₀ E₀².",
      "Multiply by width and height, in meters, to get the joules in one meter of pipe.",
      "For the speed, find the limit, then the root, then c times the root.",
      "Multiply the two. If you want the field, work backward and take the root at the end.",
    ],
    say: {
      ask: "Two pipes are equally full of energy, but one delivers ten times as much power as the other. How can that be?",
      points: ["Power is the energy in each meter times the speed at which it moves", "The energy moves at the speed of the signal", "Close to the limit that speed is small", "So the frequency of one of them must be just above the limit"],
      model: "It isn't only how much energy is in the pipe that counts, but also how fast it moves along, just as with a belt that carries sand. The energy moves at the speed of the signal, c times the root. In the pipe that delivers so little, the waves are just above the limit, so they bounce almost straight from wall to wall and hardly get ahead. The energy is there, but it doesn't arrive.",
    },
    step: "Energy on the move",
    before: { lesson: "maxwells-equations", what: "the energy in electric and magnetic fields" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const s = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]);
        if (r.chance(0.4)) {
          const P = r.pick([2, 5, 8, 20, 40, 50, 120, 250]), up = r.pick([2, 3, 4, 5, 10, 0.5]), who = r.pick(PEOPLE);
          return {
            question: `A pipe delivers ${P} kW. ${who} ${up > 1 ? `raises the field in it to ${up} times its old value` : "lowers the field in it to half its old value"}, at the same frequency. How much power does it deliver then?`,
            right: { value: P * up * up, why: `The energy in each meter goes as the square of the field, and it moves as fast as before: ${up}² × ${P} = ${num(P * up * up)} kW.` },
            wrong: [
              { value: P * up, why: "You let the power change in step with the field. But the energy of a field goes as its square.", mistake: "left-out-squares", work: [`${up} × ${P} = ${num(P * up)} kW`] },
              ...(up > 2 ? [{ value: P * up * 2, why: `You doubled where you should square. A field ${up} times as strong has ${up} × ${up} times the energy.`, mistake: "left-out-squares", work: [`2 × ${up} × ${P} = ${num(P * up * 2)} kW`] }] : []),
              { value: P, why: "The speed is still the same, but the energy in each meter isn't.", mistake: "part-left-out" },
            ],
            typed: { unit: "kW", hint: "Power is the energy in each meter times its speed. Which of the two changes, and how?" },
            solution: [`The energy in each cubic meter is ¼ ε₀ E₀². With ${up} times the field, that's ${num(up * up)} times as much.`, "The speed of the signal depends on the frequency and the width, and neither has changed.", `So the power is ${num(up * up)} × ${P} = ${num(P * up * up)} kW.`],
            sense: "A wire does the same thing. Twice the volts drive twice the amperes, and that's four times the watts.",
            proof: () => { const dens = (E: number) => area((x) => (E * sin(PI * x)) ** 2, 0, 1, 200); return (P * dens(up)) / dens(1); },
          };
        }
        const w = r.pick([0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 4, 5, 6, 8]), back = r.chance(0.4), P = w * 1e-6 * s * c;
        return {
          question: back ? `A pipe delivers ${num(P)} W, and a signal goes through it at ${s} of the speed of light. How many millionths of a joule are in each meter of the pipe? Take c = 3 × 10⁸ m/s.` : `On average each meter of a pipe holds ${many(w, "millionth")} of a joule, and a signal goes through it at ${s} of the speed of light. How much power does the pipe deliver? Take c = 3 × 10⁸ m/s.`,
          right: { value: back ? w : P, why: back ? `Each second the energy from ${num(s * c)} meters of pipe arrives, and that's ${num(P)} joules.` : `Each second the energy from ${num(s * c)} meters of pipe arrives, with ${num(w * 1e-6)} joules in each meter.` },
          wrong: [
            { value: back ? w * s : P / s, why: "You let the energy move at c. But it zigzags, so along the pipe it gets ahead only as fast as a signal.", mistake: "as-in-the-open", work: [back ? `${num(P)} / (3 × 10⁸) = ${num(w * s * 1e-6)} J` : `${num(w * 1e-6)} × 3 × 10⁸ = ${num(P / s)} W`] },
            { value: back ? w * s * s : P / s / s, why: "You used the speed of the crests. They carry no energy.", mistake: "crests-or-signal", work: [`1 / ${s} = ${mid(1 / s)}, so ${mid(1 / s)} × 3 × 10⁸ = ${mid(c / s)} m/s`, back ? `${num(P)} / ${under(c / s)} = ${num(w * s * s * 1e-6)} J` : `${num(w * 1e-6)} × ${mid(c / s)} = ${num(P / s / s)} W`] },
            { value: back ? 2 * w : P / 2, why: back ? "You doubled it for the second field. But the power already comes from both fields together." : "You counted only one of the two fields. But the energy given here is all of it, electric and magnetic.", mistake: "part-left-out", work: [back ? `2 × ${num(w)} = ${num(2 * w)}` : `${num(P)} / 2 = ${num(P / 2)} W`] },
          ],
          typed: { unit: back ? "millionths of a joule" : "W", hint: "How many meters of pipe empty out each second? And how much energy is in one of them?" },
          solution: [`The energy moves with the signal, at ${s} × 3 × 10⁸ = ${num(s * c)} m/s.`, back ? `${num(P)} joules arrive each second, and they were spread over ${num(s * c)} meters: ${num(P)} / ${under(s * c)} = ${num(w * 1e-6)} J in each.` : `So each second the energy from ${num(s * c)} meters arrives: ${num(w * 1e-6)} × ${num(s * c)} = ${num(P)} W.`],
          sense: "There's very little energy in a meter, and still a lot of power, because it moves so fast.",
          // Let one second go by in small steps, and add up what each piece of the pipe brings.
          proof: () => { const brought = (on: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += on * 1e-6 * ((s * c) / 1000); return sum; }; return back ? solve((on) => brought(on) - P, 0, 100) : brought(w); },
        };
      }
      const [a, b] = r.pick([[2.3, 1], [2.3, 1.1], [3, 1.5], [3.5, 1.6], [4, 2], [4.8, 2.2], [5, 2.5], [7.2, 3.4], [8.6, 4.3], [11, 5.5]] as const), limit = 15 / a, over = r.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 5 / 3, 1.8]), f = round(limit * over), root = rootOf(limit, f), open = (a / 100) * (b / 100);
      const full = (E: number, x = root) => 0.25 * EPS * E * E * open * x * c;
      /** Another way: at each spot the flow is ε₀ c² E B, with only the part of B across the pipe. Added up from wall to wall and over one swing. */
      const flow = (E: number, freq: number) => { const k = (2 * PI * cos(zigzag(30 / freq, a))) / (0.3 / freq), w = 2 * PI * freq * 1e9; return area((x) => area((t) => EPS * c * c * E * sin((PI * x) / a) * cos(t) * ((k * E) / w) * sin((PI * x) / a) * cos(t), 0, 2 * PI, 24) / (2 * PI), 0, a, 60) * (b / 100) * 0.01; };
      const speed = `For the speed, the limit is 30 / (2 × ${a}) = ${mid(limit)} GHz and the root is √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)}, so it's ${mid(root)} × 3 × 10⁸ = ${mid(root * c)} m/s.`;
      if (level === 2) {
        const E = r.pick([5e4, 1e5, 1.5e5, 2e5, 3e5, 4e5, 5e5, 8e5, 1e6]), P = full(E), big = P > 2e3, u = big ? 1000 : 1, unit = big ? "kW" : "W", one = 0.25 * EPS * E * E;
        return {
          question: `A pipe ${a} cm wide and ${b} cm high carries waves of ${num(f)} GHz in the simplest pattern. The field swings up to ${num(E)} volts per meter. How much power runs through it? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: P / u, why: `¼ ε₀ E₀² = ${mid(one)} J in each cubic meter, so there's ${mid(one * open)} J in each meter of pipe, moving at ${mid(root)} c. That makes ${num(P / u)} ${unit}.` },
          wrong: [
            { value: P / root / u, why: "You let the energy move at c. In the pipe it gets ahead only as fast as a signal.", mistake: "as-in-the-open", work: [`${mid(one * open)} × 3 × 10⁸ = ${num(P / root)} W`] },
            { value: P / root / root / u, why: "You divided by the root. That's the speed of the crests, and they carry nothing.", mistake: "crests-or-signal", work: [`3 × 10⁸ / ${mid(root)} = ${mid(c / root)} m/s`, `${mid(one * open)} × ${mid(c / root)} = ${num(P / root / root)} W`] },
            { value: P / 2 / u, why: "You counted only the electric field. The magnetic one holds just as much again.", mistake: "part-left-out", work: [`⅛ ε₀ E₀² = ${num(one / 2)} J in each cubic meter`] },
            { value: (2 * P) / u, why: "You used ½ ε₀ E₀², as if the field were always at its peak, everywhere in the pipe.", mistake: "part-left-out", work: [`½ ε₀ E₀² = ${num(2 * one)} J in each cubic meter`] },
          ],
          typed: { unit, hint: "Multiply ¼ ε₀ E₀² by the area of the opening in square meters and by the speed of a signal in this pipe." },
          solution: [`In each cubic meter there's ¼ × 8.85 × 10⁻¹² × ${mid(E * E)} = ${mid(one)} J. That's both fields, on average.`, `The opening is ${num(a / 100)} × ${num(b / 100)} = ${mid(open)} m², so one meter of pipe holds ${mid(one * open)} J.`, speed, `Power: ${mid(one * open)} × ${mid(root * c)} = ${num(P)} W${big ? `, or ${num(P / 1000)} kW` : ""}.`],
          sense: P > 1e5 ? "That's the size of a radar pulse. A pulse lasts only about a millionth of a second, so the average is far smaller." : P > 2e4 ? "That's more than everything electric in a house uses together, through a pipe you could cover with your hand." : P > 2e3 ? "That's more than an electric kettle takes, through a pipe you could cover with your hand." : "That's less than an electric kettle takes. The field is far below what the air can stand.",
          proof: () => flow(E, f) / u,
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const P = r.pick([1, 2, 5, 10, 20, 50, 100, 200, 500]) * 1e3, E = sqrt(P / full(1)), v = root * c, dens = P / v / open;
        if (E > 2.5e6) return null;
        return {
          question: `${num(P / 1000)} kW at ${num(f)} GHz runs through a pipe ${a} cm wide and ${b} cm high, in the simplest pattern. How high does the field swing, in thousands of volts per meter? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: E / 1000, why: `One meter of pipe holds ${num(P)} / (${mid(v)}) = ${mid(P / v)} J, which is ${mid(dens)} J in each cubic meter, and that's ¼ ε₀ E₀². So E₀ is ${num(E / 1000)} thousand volts per meter.` },
          wrong: [
            { value: (E * sqrt(root)) / 1000, why: "You let the energy move at c. It gets ahead more slowly, so there has to be more of it in the pipe, and the field is stronger.", mistake: "as-in-the-open", work: [`${num(P)} / (3 × 10⁸) = ${num(P / c)} J in each meter`] },
            { value: (E * sqrt(2)) / 1000, why: "You gave all of the energy to the electric field. Half of it is magnetic.", mistake: "part-left-out", work: [`⅛ ε₀ E₀² = ${mid(dens)}`, `E₀ = ${num(E * sqrt(2))} V/m`] },
            { value: E / sqrt(2) / 1000, why: "You used ½ ε₀ E₀². But the field is at its peak only in the middle and only for a moment.", mistake: "part-left-out", work: [`½ ε₀ E₀² = ${mid(dens)}`, `E₀ = ${num(E / sqrt(2))} V/m`] },
            { value: (E * root) / 1000, why: "You used the speed of the crests. They carry nothing.", mistake: "crests-or-signal", work: [`3 × 10⁸ / ${mid(root)} = ${mid(c / root)} m/s`] },
          ],
          typed: { unit: "thousand V/m", hint: "Work backward. Power divided by speed gives the joules in one meter. Then find the joules in a cubic meter, and use a root to get the field." },
          solution: [speed, `One meter of pipe holds ${num(P)} / (${mid(v)}) = ${mid(P / v)} J.`, `The opening is ${num(a / 100)} × ${num(b / 100)} = ${mid(open)} m², so a cubic meter holds ${mid(P / v)} / ${open < 1e-3 ? `(${mid(open)})` : mid(open)} = ${mid(dens)} J.`, `¼ ε₀ E₀² = ${mid(dens)}, so E₀² = 4 × ${mid(dens)} / (8.85 × 10⁻¹²) = ${mid(E * E)}.`, `The root of it is E₀ = ${num(E)} V/m, or ${num(E / 1000)} thousand.`],
          sense: `Air starts to spark at about 3 million volts per meter, so there's ${E < 8e5 ? "plenty of room left" : "still some room left"}.`,
          proof: () => solve((x) => flow(x * 1000, f) - P, 0, 3000),
        };
      }
      if (kind === 2) {
        const safe = r.pick([1.5, 2, 3]), E = 3e6 / safe, P = full(E);
        return {
          question: `Air sparks at about 3 million volts per meter. To be safe, the field in an air-filled pipe ${a} cm wide and ${b} cm high should stay at ${safe === 1.5 ? "two thirds" : safe === 2 ? "half" : "a third"} of that. How many kilowatts can the pipe deliver at ${num(f)} GHz? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: P / 1000, why: `With E₀ = ${num(E)} V/m, each meter of pipe holds ${mid(P / root / c)} J, moving at ${mid(root)} c. That makes ${num(P / 1000)} kW.` },
          wrong: [
            { value: (P * safe) / 1000, why: `You worked with the full field and then divided the power by ${safe}. But the power goes as the square of the field.`, mistake: "left-out-squares", work: [`${mid(full(3e6) / 1000)} / ${safe} = ${num((P * safe) / 1000)} kW`] },
            { value: P / root / 1000, why: "You let the energy move at c. It moves with the signal.", mistake: "as-in-the-open", work: [`${mid(P / root / c)} × 3 × 10⁸ = ${num(P / root)} W`] },
            { value: (P * safe * safe) / 1000, why: "That's the power at which the air just starts to spark. The field should stay below that.", mistake: "stopped-early", work: ["E₀ = 3 × 10⁶ V/m"] },
          ],
          typed: { unit: "kW", hint: `First find the field you're allowed to have. Then use ¼ ε₀ E₀² times the opening times the speed of a signal.` },
          solution: [`The field can go up to 3 × 10⁶ / ${safe} = ${num(E)} V/m.`, `¼ ε₀ E₀² = ${mid(0.25 * EPS * E * E)} J in each cubic meter. Times the opening of ${mid(open)} m², that's ${mid(P / root / c)} J in each meter of pipe.`, speed, `Power: ${mid(P / root / c)} × ${mid(root * c)} = ${num(P)} W, or ${num(P / 1000)} kW.`],
          sense: "To get more power through, people fill the pipe with a gas that doesn't spark as easily, or pump the air out.",
          proof: () => flow(E, f) / 1000,
        };
      }
      const f2 = round(limit * r.pick([1.02, 1.04, 1.05, 1.08])), root2 = rootOf(limit, f2), ratio = sqrt(root / root2);
      if (over < 1.3) return null;
      return {
        question: `A pipe ${a} cm wide delivers a certain power at ${num(f)} GHz. Now you want the same power at ${num(f2)} GHz, close to its limit. How many times as strong does the field have to be? Light goes 30 cm in a billionth of a second.`,
        right: { value: ratio, why: `The energy moves ${mid(root / root2)} times more slowly, so there has to be ${mid(root / root2)} times as much in the pipe, and the field needs only the root of that.` },
        wrong: [
          { value: root / root2, why: "That's how much more energy there has to be in the pipe. Energy goes as the square of the field, so take the root.", mistake: "left-out-squares", work: [`${mid(root)} / ${mid(root2)} = ${num(root / root2)}`] },
          { value: 1 / ratio, why: "You turned it around. The energy moves more slowly near the limit, so you need more of it, not less.", mistake: "upside-down", work: [`√(${mid(root2)} / ${mid(root)}) = ${num(1 / ratio)}`] },
          { value: f / f2, why: "You compared the frequencies. What counts is how fast the energy moves at each of them, and that changes much more near the limit.", mistake: "part-left-out", work: [`${num(f)} / ${num(f2)} = ${num(f / f2)}`] },
        ],
        typed: { unit: "times", hint: "Power is the energy in each meter times its speed. Find the two speeds first." },
        solution: [`The limit is 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `At ${num(f)} GHz the energy moves at √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)} of c.`, `At ${num(f2)} GHz it moves only at √(1 − (${mid(limit)}/${num(f2)})²) = ${mid(root2)} of c.`, `For the same power, each meter needs ${mid(root)} / ${mid(root2)} = ${mid(root / root2)} times as much energy.`, `Energy goes as the square of the field, so the field has to be √${mid(root / root2)} = ${num(ratio)} times as strong.`],
        sense: "That's one more reason to stay away from the limit. The air would spark at a much lower power.",
        proof: () => solve((x) => flow(x, f2) - flow(1, f), 0.1, 30),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "waveguides", mistakes, ideas,
  questions: {
    // How does energy get from the power station to your lamp?
    "1lb2qaj": {
      idea: "fields-carry", level: 1, options: [{ mistake: "stream-of-stuff", work: ["Water comes through a pipe,", "so energy comes with the electrons through the wire."] }, { mistake: "stream-of-stuff", work: ["The energy must run through the metal,", "so the metal passes it on as heat."] }, null],
      solution: ["Ask what really travels from there to here. It isn't the electrons, because in household wiring they only swing back and forth, over a few thousandths of a millimeter at most.", "Between the two wires there's an electric field, and around them a magnetic one. There's energy wherever there's a field.", "The fields run along the wires at close to the speed of light, and their energy goes with them.", "The energy that goes into the metal turns into heat, and that part never reaches you."],
      sense: "If a power station is 100 km away, you feel a switch there in less than a thousandth of a second. Nothing made of matter could do that.",
    },
    // A cable without filling has a tube 3.5 times as wide as its inner wire.
    fj14cb: {
      idea: "cable-numbers", level: 1,
      typed: [
        { value: 210, why: "You took 60 times the ratio 3.5. But the fields get weaker as 1/r, and adding that up gives the logarithm of the ratio.", mistake: "even-steps", work: ["60 × 3.5 = 210 Ω"] },
        { value: 48, why: "You divided by the logarithm. But a wider tube needs more volts for each ampere, not fewer.", mistake: "upside-down", work: ["60 / 1.25 = 48 Ω"] },
        { value: 471, why: "377 Ω is √(μ₀/ε₀). You still have to divide it by 2π, and that makes the 60.", mistake: "part-left-out", work: ["377 × 1.25 = 471 Ω"] },
        { value: 1.25, why: "That's the logarithm. You still have to multiply it by 60 Ω.", mistake: "stopped-early", work: ["ln 3.5 = 1.25"] },
      ],
      solution: ["For an empty cable z₀ = √(L₀/C₀) = 377/(2π) × ln(b/a), and 377 / 6.283 = 60.", "The tube is 3.5 times as wide as the wire, and ln 3.5 = 1.25.", "So z₀ = 60 × 1.25 = 75 Ω."],
      sense: "That's the usual value for television cables. Real cables mostly stay between 30 and 100 Ω, because the logarithm grows so slowly.",
    },
    // Old flat aerial leads are made for 300 Ω. Someone joins one straight to a 75 Ω cable.
    w503ky: {
      idea: "echo", level: 2,
      typed: [
        { value: 60, why: "That's the share of the voltage. The energy goes as its square.", mistake: "left-out-squares", work: ["225/375 = 0.6"] },
        { value: 64, why: "That's what gets through. The question is about what turns back.", mistake: "stopped-early", work: ["0.6 × 0.6 = 0.36", "1 − 0.36 = 0.64"] },
        { value: 80, why: "You split it like two resistors in series. For equal ohms that would give 50%, but then nothing turns back.", mistake: "like-a-divider", work: ["300/(300 + 75) = 0.8"] },
        { value: 25, why: "You divided one number of ohms by the other. For equal ones that gives 100%, and yet nothing would turn back there.", mistake: "like-a-divider", work: ["75/300 = 0.25"] },
      ],
      solution: ["To a wave in the cable, the lead looks like a resistor of 300 Ω.", "The echo's share of the voltage is (R − z₀)/(R + z₀): (300 − 75)/(300 + 75) = 225/375 = 0.6.", "Its current has the same share, and energy goes as volts times amperes: 0.6 × 0.6 = 0.36.", "So 36% of the energy turns back."],
      sense: "Nearly two thirds still gets through. So you did get a picture without the little transformer, only fainter, and often with a ghost from the echo.",
    },
    // “75 Ω” is printed on a television cable.
    "1b9x30e": {
      idea: "fields-carry", level: 2, options: [null, { mistake: "ohms-are-copper", work: ["Ohms tell you how hard it is to push a current through.", "So the metal must have 75 of them."] }, { mistake: "ohms-are-copper", work: ["The meter reads no connection, so it isn't the copper.", "Then the plastic must let a little through."] }],
      solution: ["The meter sends a steady current. With the far end open there's no complete circuit, so it reads no connection.", "You can't see the 75 Ω that way. It describes a wave on its way along the cable, where 75 volts come with each ampere.", "This ratio comes from the inductance and the capacitance of each meter, √(L₀/C₀).", "It's the same for one meter of cable as for a kilometer."],
      sense: "A resistance would double with the length and heat up. This number doesn't do either.",
    },
    // A pipe passes only waves shorter than twice its width. What is the longest wave for a pipe 5 cm wide?
    z030p9: {
      idea: "fits-across", level: 1,
      typed: [
        { value: 5, why: "You fitted a whole wave between the walls. Half a wave is enough to be zero at both.", mistake: "half-or-whole", work: ["λ = a = 5 cm"] },
        { value: 2.5, why: "You halved the width. But it's the wave that gets halved, and half of it is 5 cm.", mistake: "upside-down", work: ["5 / 2 = 2.5 cm"] },
        { value: 20, why: "From one zero to the next is half a wave, not a quarter.", mistake: "half-or-whole", work: ["4 × 5 = 20 cm"] },
      ],
      solution: ["The electric field has to be zero at both side walls.", "The simplest shape that does this is one hump, and one hump is half a wave.", "Half a wave is 5 cm, so the whole wave is 2 × 5 = 10 cm."],
      sense: "A 10 cm wave has a frequency of 3 GHz. The 12 cm waves of a microwave oven wouldn't get in.",
    },
    // Far below its limit, a pipe weakens the field 23 times for each width you go in.
    "10b4c33": {
      idea: "fades", level: 1,
      typed: [
        { value: 46, why: "You added. But the second width does the same to what's left as the first one did to the whole, so it divides by 23 once more.", mistake: "even-steps", work: ["2 × 23 = 46"] },
        { value: 23, why: "That's after the first width.", mistake: "stopped-early", work: ["One width: a factor of 23"] },
        { value: 279841, why: "You squared once too often. That's how much weaker the energy is.", mistake: "left-out-squares", work: ["23 × 23 = 529", "529 × 529 = 279,841"] },
      ],
      solution: ["After the first width the field has dropped by a factor of 23.", "The second width is just like the first one, so it makes what's left 23 times weaker again.", "Together that's a factor of 23 × 23 = 529."],
      sense: "With 46, the field would drop to 1/23 in the first width and only to 1/46 in the second. Then the second piece of the same pipe would do much less than the first.",
    },
    // Your car radio fades in a tunnel, but light comes in from the far end.
    "18gjsqn": {
      idea: "fits-across", level: 2, options: [{ mistake: "too-weak", work: ["Something in the tunnel must soak up the waves,", "and the damp air is what's different there."] }, null, { mistake: "too-weak", work: ["Light gets through and radio doesn't,", "so light must be the stronger one."] }],
      solution: ["The walls of a tunnel are full of steel and wet rock, and that makes it a pipe for radio waves.", "Only waves shorter than twice the width can run in it: about 20 m for a tunnel 10 m wide.", "AM waves are hundreds of meters long, so they fade near the mouth, however strong the station is.", "Light waves are shorter than a thousandth of a millimeter. For them the tunnel is enormous."],
      sense: "FM waves are about 3 m long, so they fit, and they really do get in farther. That wouldn't make sense if it were about damp air or strength.",
    },
    // At a certain frequency the signal in a pipe goes at 0.8 of the speed of light.
    "1guyebo": {
      idea: "two-speeds", level: 1,
      typed: [
        { value: 0.8, why: "That's the signal again. The crests have their own speed, and in a pipe it's above c.", mistake: "crests-or-signal", work: ["Signal and crests both at 0.8 c"] },
        { value: 1.2, why: "You put them as far above c as the signal is below it. But the two multiply to c², they don't add up to 2c.", mistake: "even-steps", work: ["1 + (1 − 0.8) = 1.2"] },
        { value: 1, why: "The crests go at c only in open space.", mistake: "as-in-the-open" },
        { value: 0.6, why: "That's ω₀/ω, the sine of the zigzag angle. The crests go at 1 divided by the root 0.8.", mistake: "stopped-early", work: ["√(1 − 0.8²) = 0.6"] },
      ],
      solution: ["The signal goes at c times the root, so here the root is 0.8.", "The crests go at c divided by the same root: 1 / 0.8 = 1.25.", "So they go at 1.25 times the speed of light."],
      sense: "1.25 × 0.8 = 1. If one of them is above c, the other has to be below it.",
    },
    // The crests run at 1.25 c. A friend wants to send a message on them.
    rlygf7: {
      idea: "two-speeds", level: 2, options: [{ mistake: "crests-or-signal", work: ["The crests outrun light in there,", "so anything riding on them does too."] }, { mistake: "as-in-the-open", work: ["Nothing goes faster than light,", "so the crests can't either."] }, null],
      solution: ["The crests really do go at 1.25 c. You can measure how far apart they are and multiply by the frequency.", "But a wave that goes on evenly tells nobody anything. A message takes a change, like a bump.", "The bump moves with the energy, at c times the root: 0.8 c.", "So the message arrives later than light in open space would, not earlier."],
      sense: "The spot of a flashlight that sweeps across a faraway wall can outrun light too. But nobody at the wall can use it to send anything to a neighbor.",
    },
    // Waves of 4 cm run in a pipe that is 4 cm wide. What angle do the zigzag waves make with the pipe?
    df7u: {
      idea: "two-speeds", level: 2,
      typed: [
        { value: 90, why: "You used λ/a, which is 1 here. But neighboring images send out opposite waves, so their paths have to differ by only half a wave.", mistake: "half-or-whole", work: ["sin θ = 4/4 = 1", "θ = 90°"] },
        { value: 60, why: "That's the angle with the direction straight across, the one whose cosine is 0.5.", mistake: "upside-down", work: ["cos θ = 0.5, θ = 60°"] },
        { value: 45, why: "The angle doesn't grow evenly with the wavelength. Only its sine does.", mistake: "even-steps", work: ["0.5 × 90 = 45°"] },
        { value: 0.5, why: "That's the sine of the angle. There's one step left: which angle has that sine?", mistake: "stopped-early", work: ["4 / 8 = 0.5"] },
      ],
      solution: ["The walls act like mirrors, so the pipe looks like a row of wires 4 cm apart, each one opposite to its neighbors.", "They help each other in the direction where their paths differ by half a wave: a sin θ = λ/2.", "sin θ = λ/(2a) = 4/8 = 0.5.", "The angle whose sine is 0.5 is 30°."],
      sense: "The longest wave for this pipe is 8 cm, at 90°. A wave half that long goes down the pipe at a much smaller angle.",
    },
    // A pipe 5 cm wide and 2.5 cm high has its limit at 3 GHz. You send 5 GHz through it.
    "1263y8i": {
      idea: "power", level: 3,
      typed: [
        { value: 830, why: "You let the energy move at c. In the pipe it gets ahead only as fast as a signal, at 0.8 c.", mistake: "as-in-the-open", work: ["0.002766 × 3 × 10⁸ = 830,000 W"] },
        { value: 1037, why: "You divided by the root. That's the speed of the crests, and they carry no energy.", mistake: "crests-or-signal", work: ["3 × 10⁸ / 0.8 = 3.75 × 10⁸ m/s", "0.002766 × 3.75 × 10⁸ = 1,037,000 W"] },
        { value: 332, why: "You counted only the electric field. The magnetic one holds just as much again.", mistake: "part-left-out", work: ["⅛ ε₀ E₀² = 1.106 J in each cubic meter", "1.106 × 0.00125 × 2.4 × 10⁸ = 332,000 W"] },
        { value: 1328, why: "You used ½ ε₀ E₀². But the field is at its peak only in the middle and only for a moment.", mistake: "part-left-out", work: ["½ ε₀ E₀² = 4.425 J in each cubic meter", "4.425 × 0.00125 × 2.4 × 10⁸ = 1,328,000 W"] },
      ],
      solution: ["Both fields together have ¼ ε₀ E₀² = ¼ × 8.85 × 10⁻¹² × 10¹² = 2.2125 J in each cubic meter, on average.", "The opening is 0.05 × 0.025 = 0.00125 m², so there's 2.2125 × 0.00125 = 0.002766 J in each meter of pipe.", "The root is √(1 − (3/5)²) = √0.64 = 0.8, so the energy moves at 0.8 × 3 × 10⁸ = 2.4 × 10⁸ m/s.", "Power is the energy in each meter times the meters each second: 0.002766 × 2.4 × 10⁸ = 664,000 W, or 664 kW."],
      sense: "Radar pulses have this much power, but each one lasts only about a millionth of a second. So the average is more like an electric kettle.",
    },
    // In a pipe 3 cm wide with a closed end, the zeros are 4 cm apart.
    pk7bdl: {
      idea: "pipe-ruler", level: 2,
      typed: [
        { value: 8, why: "That's the wave in the pipe. In open space it's shorter.", mistake: "as-in-the-open", work: ["2 × 4 = 8 cm"] },
        { value: 3.33, why: "You used the 4 cm as the whole wave. Zero to zero is only half of it.", mistake: "half-or-whole", work: ["1/6² + 1/4² = 0.0903", "1/√0.0903 = 3.33 cm"] },
        { value: 2.81, why: "You used the width a instead of 2a. Only half a wave fits across the pipe.", mistake: "half-or-whole", work: ["1/3² + 1/8² = 0.1267", "1/√0.1267 = 2.81 cm"] },
        { value: 10, why: "You added the squares of the lengths themselves. The rule has 1 over each of them.", mistake: "upside-down", work: ["√(6² + 8²) = 10 cm"] },
      ],
      solution: ["Two neighboring zeros are half a wave apart, so in the pipe the wave is g = 2 × 4 = 8 cm. And 2a = 6 cm.", "1/λ² = 1/(2a)² + 1/g² = 1/36 + 1/64 = 0.0434.", "λ = 1/√0.0434 = 4.8 cm."],
      sense: "It's shorter than 8 cm and shorter than 6 cm, as it has to be. A wave longer than 6 cm couldn't run in this pipe at all.",
    },
    // A pipe is 5 cm wide and 2.5 cm high. Its first limit is at 3 GHz.
    "112h94e": {
      idea: "fits-across", level: 2,
      typed: [
        { value: 3, why: "That's where the first pattern starts. The question asks where another one joins it.", mistake: "stopped-early", work: ["30 / 10 = 3 GHz"] },
        { value: 12, why: "You fitted a whole wave into the height. Half a wave from floor to ceiling is enough.", mistake: "half-or-whole", work: ["30 / 2.5 = 12 GHz"] },
        { value: 6.71, why: "That's the pattern with one hump each way. The full sine across and the pattern on its side come in before it.", mistake: "part-left-out", work: ["15 × √((1/5)² + (1/2.5)²) = 6.71 GHz"] },
        { value: 4.5, why: "Limits don't come in even steps. The next pattern has two humps across, or one hump over the height, and both need twice the frequency.", mistake: "even-steps", work: ["3 + 1.5 = 4.5"] },
      ],
      solution: ["Two patterns could come next. For a full sine across, m = 2, a whole wave has to fit into 5 cm.", "Light goes 30 cm in a billionth of a second, so waves of 5 cm have a frequency of 30 / 5 = 6 GHz.", "For half a sine from floor to ceiling, n = 1, half a wave has to fit into 2.5 cm. That's a 5 cm wave again, so 6 GHz.", "So between 3 and 6 GHz only one pattern can run."],
      sense: "It's no accident that both come in at the same place. The pipe is exactly twice as wide as it is high, and people build them that way on purpose.",
    },
  },
};
