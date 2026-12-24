import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

/** As the lesson takes them: light goes 30 cm in a billionth of a second. */
const c = 3e8, EPS = 8.85e-12;
const { PI, sqrt, exp, log, sin, cos } = Math;

const mistakes: Mistake[] = [
  {
    id: "stream-of-stuff", habit: "everyday", name: "Thought of a stream in a pipe",
    thinking: "Water comes out of a tap because water runs through the pipe. So it is natural to think that electrons run to the lamp and bring the energy with them, or that a wave stops, splits and flows on where a stream would.",
    why: [
      "In a lamp cord the electrons creep along by less than a millimeter each second. If they had to bring the energy, you would wait for hours after pressing the switch. In the mains they only jiggle back and forth, and not one of them ever arrives.",
      "A stream also cannot do what waves do. Pour two streams of water together and you always get more water. Two waves that meet in opposite step make nothing at all.",
    ],
    fix: "Look at the space between the conductors, or inside the pipe. The fields there hold the energy, and when they move on, it moves on with them. The metal only guides them.",
    always: "Ask what the fields do in the gap, not where the electrons run.",
  },
  {
    id: "ohms-are-copper", habit: "names", name: "Took the printed ohms for copper",
    thinking: "Ohms have always told how hard it is to push a current through something. So the ohms printed on a cable seem to belong to something in it: to the copper that holds the current back, or to the plastic that lets a little through.",
    why: [
      "Cut the cable in half. The copper of one piece resists only half as much, because the way is half as long. But on both pieces you still read the same number of ohms. So that number cannot belong to the copper.",
      "And what resists gets warm. A good cable takes in a wave with 50 volts for each ampere and stays cool. The energy is not used up. It fills more and more cable, and at the far end it comes out again.",
    ],
    fix: "Read the number as a ratio: in a wave that runs along the cable, so many volts come with each ampere. An ohmmeter sends a steady current and cannot see it.",
    always: "The printed ohms are volts for each ampere in a running wave.",
  },
  {
    id: "left-out-squares", habit: "scaling", name: "Got a square or a root wrong",
    thinking: "You had the right quantities. But one of them enters with its square, or under a root, and that got lost on the way, or a square slipped in where none belongs. With prices and distances nothing is ever squared, so nothing warns you.",
    why: [
      "Energy goes with the square. Two volts drive twice the current of one volt, and each ampere also brings twice as much. That is four times the power, not twice. So a wave with half the voltage has a quarter of the energy.",
      "The rule of the pipe is Pythagoras. Walk 3 m along a wall and 4 m away from it, and you are 5 m from where you began, not 7. In the same way it is the squares of π/a and of k that add up.",
    ],
    fix: "Write the rule down with its squares and roots before you put numbers in. And ask each time: is it about the field, or about its energy? Only the energy goes with the square.",
    always: "Energy goes with the square, and in the pipe the squares add.",
  },
  {
    id: "like-a-divider", habit: "limits", name: "Shared the voltage like two resistors",
    thinking: "The cable has its ohms, and the thing at its end has ohms too. Resistors you have learned to compare directly: one over the other, or each with its share of the sum. Here it looks just the same.",
    why: [
      "Test it with equal numbers: 50 Ω at the end of a 50 Ω cable. Sharing says one half. But then half the wave would turn back just where the end fits perfectly, and there nothing turns back at all.",
      "Tie a rope to another rope of the same kind and send a hump along. It does not notice the knot. Only a difference makes an echo: a thicker rope, or a wall. That is why the difference R − z₀ stands on top.",
    ],
    fix: "Put the difference on top and the sum below: (R − z₀)/(R + z₀). Equal ohms then give zero, as they must.",
    always: "Difference over sum. Equal ohms must give no echo.",
  },
  {
    id: "echo-sign", habit: "direction", name: "Lost which way up the echo is",
    thinking: "How large an echo is catches the eye, and a size has no sign. So it is easy to add where the two waves work against each other, or to overlook that one of them comes back upside down.",
    why: [
      "Tie a rope to a door handle and send a hump along it. It comes back hanging down, because the handle does not move, and the two waves have to cancel there. Leave the end free, and a hump comes back as a hump.",
      "In a cable it is the same. Where wire and tube touch, the voltage must be zero, so the echo is the arriving wave turned over. Where the cable is cut open, no current can go on, and the two voltages add up to twice as much.",
    ],
    fix: "Keep the sign of R − z₀. Fewer ohms than the cable turn the echo over, more ohms do not. Then add the two waves with their signs.",
    always: "Fewer ohms than the cable: upside down. More ohms: the same way up.",
  },
  {
    id: "half-or-whole", habit: "reading", name: "Mixed up a wave and a part of it",
    thinking: "A whole wavelength, a half and a quarter of it all turn up in this lesson, and in a picture a single hump looks like a whole wave. So the wrong one slips in easily.",
    why: [
      "Draw one full wave: up, back through the middle, down, and back again. Between its beginning and its end it passes zero once more, right in the middle. So two neighboring zeros are half a wave apart.",
      "Now take two walls where the field must be zero. The longest wave that manages this has one single hump between them. That hump is half a wave. The whole wave is twice as long as the pipe is wide.",
    ],
    fix: "Sketch one full wave and mark the piece you have. From zero to the next zero is a half, from zero to the top is a quarter.",
    always: "Zero to zero is half a wave. Zero to top is a quarter.",
  },
  {
    id: "long-waves-pass", habit: "everyday", name: "Let the long waves through",
    thinking: "The bass of a party comes through every wall, and the high notes stay behind. Long, slow waves seem to get everywhere, so it is sensible to expect them in the pipe as well.",
    why: [
      "With the bass, the wall itself swings along. A metal wall does not swing along with a radio wave. It forces the field beside it to be zero. A wave in the pipe must get from zero at one wall to zero at the other, and a wave that is too long cannot bend that quickly.",
      "Look at the door of a microwave oven. Through its little holes comes light, whose waves are thousands of times shorter than the holes. The 12 cm waves of the oven stay inside.",
    ],
    fix: "Compare the wave with twice the width of the pipe. Shorter waves, those of high frequency, get in. Longer ones do not.",
    always: "A pipe passes short waves and high frequencies, and stops the rest.",
  },
  {
    id: "wrong-side", habit: "picture", name: "Measured the wrong side",
    thinking: "The electric field points up, so the height seems to be what has to fit. And an opening has two sides, so one of them easily takes the place of the other.",
    why: [
      "An upright field stands on the floor and on the ceiling, and that is allowed at any height, because charges in the metal can end it. So from floor to ceiling it may be the same everywhere. The height asks for nothing.",
      "At the side walls it is different. There the upright field would run along the metal, so it has to be zero. It must rise and fall again on its way from one side wall to the other, and that is where the half wave has to fit.",
    ],
    fix: "Ask which walls the field runs along. Between those two walls the half waves have to fit. Only for the pattern turned on its side do floor and ceiling take over.",
    always: "Half waves fit between the walls that the field runs along.",
  },
  {
    id: "even-steps", habit: "scaling", name: "Expected even steps",
    thinking: "Twice as far, twice as much. That is how it goes with a rope, a road and a bill. So you worked as if every step brought the same amount.",
    why: [
      "Take dark glasses that let a tenth of the light through, and put a second pair on top. It lets through a tenth of what is left. Together that is a hundredth, not a twentieth. Every step takes its share of what is still there.",
      "A logarithm is the same thing seen from the other end. Tubes 4, 8 and 16 times as wide as their wire have the logarithms 1.39, 2.08 and 2.77. Each doubling adds the same bit, 0.69. From 8 to 16 the width doubles, and the ohms grow by only a third.",
    ],
    fix: "When every step brings the same factor, multiply once for each step. When a logarithm stands in the rule, take the logarithm first.",
    always: "The same share at each step means multiply, not add.",
  },
  {
    id: "too-weak", habit: "cause", name: "Looked at strength, not at fit",
    thinking: "When something does not arrive, it was too weak, or something on the way has swallowed it. That is how it goes with a voice in the fog and with a lamp behind a curtain.",
    why: [
      "Make the station ten times as strong. Then the field at the mouth of the pipe is ten times as strong, and so is the field everywhere inside. Far below the limit it is still down to a 23rd after one width, whatever it was at the mouth. The share has not changed at all.",
      "And nothing swallows it. In a pipe with perfect walls no heat appears anywhere. All of the energy turns around at the mouth and goes back out.",
    ],
    fix: "Ask first whether the wave fits. If it does not, strength is no help. If it does, it runs, weak or strong.",
    always: "First ask whether it fits, and only then how strong it is.",
  },
  {
    id: "crests-or-signal", habit: "names", name: "Mixed up the crests and the signal",
    thinking: "In the open both go at the speed of light, so there was never a reason to keep them apart. In a pipe they part company, and the crests are what one sees in the pictures.",
    why: [
      "Throw a stone as big as your fist into a pond and watch closely. The little crests are faster than the ring they belong to. They come up at its back edge, run through it, and vanish at its front. What reaches the shore, and when, is decided by the ring.",
      "In a pipe the crests go at c divided by the root and the signal at c times the root. The root is less than 1, so one of the two is always above c and the other below. A signal that comes out faster than light must be the crests.",
    ],
    fix: "News and energy go with the signal, at c times the root. The crests go at c divided by the root, and they carry nothing.",
    always: "Signal below c, crests above c, and the two multiply to c².",
  },
  {
    id: "as-in-the-open", habit: "limits", name: "Reckoned as if in the open",
    thinking: "What you know about waves, you learned in the open: they run at c, crest to crest is c divided by the frequency, and both fields rise and fall together. It was always right, because nothing was around them.",
    why: [
      "In a pipe the wave zigzags. Cross a wide street at a slant, again and again, and you get ahead more slowly than someone who walks straight on. Just above the limit a wave runs nearly straight across and hardly gets ahead at all.",
      "Its crests stand at a slant too, so along the wall they are farther apart. A wave of 3 cm in the open can measure 4 cm in the pipe. In a cable it is the filling that changes things: with plastic inside, the wave runs at only about two thirds of c.",
    ],
    fix: "Take c and the wavelength in the open as raw material only. Then ask what the pipe, or the plastic, makes of them.",
    always: "Inside a pipe or a filled cable, c is only where you begin.",
  },
  {
    id: "metal-rule", habit: "picture", name: "Forgot the rules at the metal",
    thinking: "In pictures the field fills the pipe, and the walls look like a mere frame around it. So nothing seems wrong with a field that runs along a wall, or with one that stays inside when nothing changes.",
    why: [
      "Metal is full of electrons that can move. If an electric field ran along the wall, they would rush along it until the field was gone. So beside good metal an electric field can only stand upright, or be zero.",
      "A magnetic field does the opposite. It lies flat along the metal, and the current under it flows at a right angle to it. And when nothing changes, all metal that hangs together is at one voltage. Then no field can stand in the hollow inside it.",
    ],
    fix: "Look at the walls first: electric field upright or zero, magnetic field flat, current at a right angle to the magnetic lines.",
    always: "At the wall: E upright or zero, B flat, current across B.",
  },
  {
    id: "part-left-out", habit: "part", name: "Left out one part",
    thinking: "One thing in the problem stands out, and you worked with that. Something quieter belongs to it as well: the way back, the second field, the second side, the places where the field is weak, or what else is joined at the same point.",
    why: [
      "Shout at a cliff and count the seconds until the echo. The sound has gone there and back. Forget the way back, and the cliff seems twice as far away as it is.",
      "With the energy in a pipe it is the same kind of slip. The field is at its top only in the middle, and only for a moment, so on average just a quarter of the top value counts. And beside the electric field there is a magnetic one that holds just as much again.",
    ],
    fix: "Before you calculate, list what belongs to it: there and back, electric and magnetic, across and up, strong places and weak ones.",
    always: "Make the list first: both ways, both fields, both sides, all places.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. It is a number from the middle of the way, and as it took some work to get there, it felt like the answer.",
    why: [
      "Many numbers in this lesson look alike. The root √(1 − (ω₀/ω)²) may be 0.8. The signal then goes at 0.8 of c, and the time it takes through the pipe needs one more step. None of the three can stand in for another.",
      "The units will tell you. A limit of 5 GHz is not a speed, and joules in each meter of pipe are not yet watts.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then multiplied where you should divide, or took one of them for the other. A formula with roots and fractions turns over quickly.",
    why: [
      "Ask which way it has to go. A wider pipe lets longer waves in, so its lowest frequency must go down. If your answer goes up with the width, the division is turned over.",
      "It is the same with the root √(1 − (ω₀/ω)²), which is always less than 1. Multiply by it and the result gets smaller. Divide by it and the result gets larger. You know which one a signal needs, for it must stay below c.",
    ],
    fix: "Before you trust a formula, make one number much larger in your mind and see whether the answer moves the right way.",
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
    spot: "The question asks how energy or news gets along a line, what the ohms on a cable mean, or where fields and currents are in a pipe.",
    teach: [
      "Speak into one end of a long tin tube, and a friend at the other end hears you. What went through it? Not the tin, and not a puff of your breath either. The air in the tube passed on a pattern of pressure. The tin only kept it together.",
      "A cable does the same with fields. Electric lines run from the wire to the tube, magnetic ones run around the wire, and there is energy in every cubic centimeter between them. When the pattern moves on, its energy moves on with it, at nearly the speed of light. The electrons in the metal hardly stir. In such a wave volts and amperes always come in one fixed ratio, and that ratio is the number of ohms printed on the cable.",
      "A pipe has no inner wire, so everything is decided at the walls. Three rules are enough. An electric field stands upright on metal, or is zero there. A magnetic field lies flat along the metal. The current in the wall flows at a right angle to the magnetic field beside it.",
      "And if nothing changes in time, all the metal of a pipe is at one voltage, and the hollow stays empty. Only two separate conductors can carry a steady voltage.",
    ],
    see: {
      demo: { plot: "cableflow" },
      guess: "This cable has a wire of 1 mm radius inside a tube of 5 mm. The curves show how strongly the energy flows at each distance from the middle, and how much of the power has passed so far. How much of it do you expect inside the copper wire?",
      saw: "Nothing at all. The flow begins at the surface of the wire and is strongest right there, in the empty space. Half of the power passes within 2.2 mm of the middle, and all of it between wire and tube.",
    },
    plan: [
      "Find the place of the fields: between the two conductors, or in the hollow of the pipe.",
      "Go to the walls: E upright or zero, B flat, and the current across B.",
      "Ask whether something changes in time. A steady voltage needs two separate conductors.",
      "Read printed ohms as volts for each ampere in a running wave.",
    ],
    say: {
      ask: "A friend says: \"The electrons in our wires only jiggle back and forth. So how can the power station send me anything?\"",
      points: ["The electrons are not what arrives", "There are fields in the space around and between the wires", "The fields hold energy, and it moves on as they move on", "The wires only guide the fields"],
      model: "You are right about the electrons. None of them comes from the power station. But between the two wires there is an electric field, and around them a magnetic one. These fields hold energy, and they run along the wires at nearly the speed of light. The wires show them the way, and at your lamp the energy leaves the fields and turns into light and heat.",
    },
    step: "Two wires",
    before: { lesson: "maxwells-equations", what: "how the two fields keep each other going and run through space together" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, far] = r.pick([["a doorbell", 12], ["a garden lamp", 30], ["a street lamp", 200], ["a water pump", 80], ["a heater", 8]] as const);
          return {
            question: `You press the switch of ${thing}, ${far} m of cable away. Electrons in the wire drift along by less than a millimeter each second. Why does it start at once?`,
            right: ["The fields that push the electrons run there at nearly light speed", "Electrons are everywhere in the wire already. Nothing has to travel but the fields, which also bring the energy, and they need less than a millionth of a second."],
            wrong: [
              ["The electrons at the switch race to it and bring the energy", `At less than a millimeter each second they would need hours for ${far} m, and in the mains they turn around before they get anywhere.`, "stream-of-stuff"],
              ["The slow drift is only an average, and the fastest electrons arrive at once", "They do dash about at great speed, but in every direction. After a tiny distance they bump into something and start anew. None of them gets through.", "stream-of-stuff"],
            ],
            solution: ["Ask what must arrive. Not electrons, for the wire is full of them from end to end.", "What must arrive is the electric field that pushes them, and with it the energy.", "Fields run along a cable at nearly the speed of light, so there is no delay you could notice."],
            sense: `Light goes ${far} m in ${num((far / c) * 1e9)} billionths of a second.`,
            because: "Fill a garden hose with water first, and water comes out at the far end as soon as you open the tap, though it is not the water that just came in. In the wire it is the push that travels, not the stuff.",
          };
        },
        (r) => {
          const z = r.pick([50, 75, 93]), s = r.pick([5, 10, 20]), times = r.pick([2, 4, 5, 10]), l = s * times;
          return {
            question: `A shop sells the same ${z} Ω cable on two rolls, one of ${s} m and one of ${l} m. How many ohms are printed on the longer one?`,
            right: [`${z} Ω`, "It is the ratio of volts to amperes in a wave that runs along it. That ratio is the same at every place of the cable."],
            wrong: [
              [`${num(z * times)} Ω`, "You let the ohms grow with the length, as the resistance of the copper does. The printed number has nothing to do with the copper.", "ohms-are-copper", [`${times} times as long`, `${times} × ${z} = ${num(z * times)} Ω`]],
              [`${num(z / times)} Ω`, "You shared the ohms out over the length. They are not something that a roll has a certain amount of.", "ohms-are-copper", [`${z} / ${times} = ${num(z / times)} Ω`]],
            ],
            solution: ["The printed ohms say how many volts come with each ampere in a running wave.", "A wave in the middle of the cable does not know how long the roll is. So the length cannot matter.", `It is ${z} Ω on both.`],
            sense: "That is why shops can print it on the plastic, once for every meter.",
            because: "The ratio is √(L₀/C₀), the root of two numbers that both belong to one meter. A longer roll has more meters, but each of them is the same.",
          };
        },
        (r) => {
          const [source, volts] = r.pick([["a car battery", 12], ["a flat battery", 9], ["a solar panel", 18], ["a phone charger", 5]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} has a hollow copper pipe with nothing in it and wants to light a lamp at the far end with the steady ${volts} V of ${source}. Can the hollow of the pipe carry the energy, as it does with radar waves?`,
            right: ["No, for no steady voltage can stand inside a single conductor", "All metal of the pipe is at one voltage. A steady voltage needs two conductors that do not touch, and a pipe is only one."],
            wrong: [
              ["Yes, the empty inside takes the place of the second conductor", "The inside can hold a field only while it changes, and changes quickly enough. Steady charge needs metal to sit on.", "metal-rule"],
              ["Yes, if the source is strong enough", "More volts do not help. Whatever voltage you give the pipe, all of it has the same, and there is no difference left inside.", "too-weak"],
            ],
            solution: ["A battery needs two poles, one for plus and one for minus, and between them a voltage.", "The metal of the pipe hangs together. When nothing changes, all of it is at one voltage.", "So there is no field in the hollow and no energy flows through it. An inner wire would cure that."],
            sense: "That is why a television cable has a wire in its middle. The box can send a steady supply up to the aerial through it.",
            because: "The pipe has a lowest frequency for its waves, and a steady voltage has the frequency zero. That is below the limit of every pipe, however wide.",
          };
        },
        (r) => {
          const line = r.pick(["The picture for a television comes down a round cable from the aerial", "A computer is joined to the office network by a cable with pairs of wires", "A power line with two bare wires feeds a farmhouse", "A microphone is joined to its amplifier by a round cable"]);
          return {
            question: `${line}. Through what does the energy travel?`,
            right: ["The space between the conductors, with the fields", "There the electric and the magnetic field are, and the energy sits in them."],
            wrong: [
              ["The inside of the copper, with the electrons", "There is hardly any field inside good copper, so there is hardly any energy that could move on. The electrons creep.", "stream-of-stuff"],
              ["A thin layer of copper at the surface, where the current runs", "The current does run in a skin when the changes are fast. But what is lost there only turns into heat. The energy that arrives came along outside the metal.", "stream-of-stuff"],
            ],
            solution: ["Energy sits where the fields are: ½ ε₀ E² + ½ ε₀ c² B² in every cubic meter.", "Between two conductors with a voltage and a current there is both an E and a B.", "Inside good metal there is next to none. So the energy runs through the space between them."],
            sense: "The metal is there as a guide, like the banks of a canal for a ripple.",
            because: "Fill that space with plastic instead of air, and the wave gets slower, though nothing about the copper has changed. So the wave must be in there.",
          };
        },
      ],
      2: [
        (r) => {
          const len = r.pick([10, 20, 40]), z = r.pick([50, 75]), copper = len * 0.05;
          return {
            question: `At the far end of a ${len} m roll of ${z} Ω cable someone lets the wire touch the tube. An ohmmeter at the near end now shows ${num(copper)} Ω. Is the cable faulty?`,
            right: [`No, the meter sees only the copper of the cable`, `The ${z} Ω are the ratio of volts to amperes in a running wave. A meter sends a steady current out and back. To that the cable is only two long pieces of metal.`],
            wrong: [
              [`Yes, a good cable would show ${z} Ω`, `The meter cannot see the ${z} Ω. It would show them only for the instant until the first echo is back.`, "ohms-are-copper"],
              [`No, for ${z} Ω is only reached with ${num((len * z) / copper)} m of cable`, `That much cable has ${z} Ω of copper by accident. The printed number is the same for one meter as for a thousand.`, "ohms-are-copper", [`${num(copper)} Ω for ${len} m`, `${z} / ${num(copper)} × ${len} = ${num((len * z) / copper)} m`]],
            ],
            solution: ["Ask what the meter does. It sends a small steady current and compares it with the voltage.", `A steady current finds ${len} m of copper out and ${len} m back. That is where the ${num(copper)} Ω come from.`, `The ${z} Ω belong to a wave that is on its way: so many volts for each ampere. A meter for steady current never sees it.`],
            sense: "Copper as thick as this has a few hundredths of an ohm for each meter there and back, so the reading is about right.",
            because: "With the far end open the same meter shows no connection at all. A property of the cable itself would not change with what somebody does at its end.",
          };
        },
        (r) => {
          const V = r.pick([5, 9, 12, 24]), z = r.pick([50, 75]), end = r.pick(["open", "joined to a lamp", "a short circuit"]);
          return {
            question: `A battery of ${V} V is switched onto a very long ${z} Ω cable. The far end is ${end}. What does the battery notice in the first moments, before any echo is back?`,
            right: [`The same as with a ${z} Ω resistor: ${num((V / z) * 1000)} mA flow, whatever is at the end`, "The front of the wave does not know the end yet. While it runs, each ampere comes with that many volts."],
            wrong: [
              ["No current, until the wave has found out how the circuit closes at the far end", "The current does not have to get through to the end. It charges the first piece of cable, then the next, and so on.", "stream-of-stuff"],
              ["A huge current, since copper has hardly any ohms", "What limits the current is not the copper. It is how much new cable must be charged in each second.", "ohms-are-copper"],
            ],
            solution: ["Switch on, and a front runs along the cable. Behind it the cable is charged, ahead of it nothing has happened yet.", `As long as the front runs, volts and amperes are tied together: V/I = ${z} Ω.`, `So ${V} / ${z} = ${num(V / z)} A flow, which is ${num((V / z) * 1000)} mA. Only the echo from the end can change that.`],
            sense: "Nothing gets warm by it. The energy goes into the fields of more and more cable.",
            because: "News travels no faster than light. If the battery felt at once what is at the far end, you could send messages that arrive before they are sent off.",
          };
        },
        {
          question: "You want to look into a pipe while the wave runs, through a narrow slot that you saw into its wall. The pipe is wide and low, and carries the simplest pattern. Where does a slot do the least harm?",
          right: ["Down the middle of the wide side, along the pipe", "There B lies across the pipe, so the current flows along it. The slot runs beside the current and cuts nothing."],
          wrong: [
            ["Across the wide side, from one side wall to the other", "In the middle of the wide side the current flows along the pipe. This slot cuts right through it, and the wave leaks out.", "metal-rule"],
            ["Along the side wall, halfway up", "In the side walls B lies along the pipe, so the current flows straight up and down. A slot along the pipe cuts it.", "metal-rule"],
          ],
          solution: ["A slot does harm when it cuts a current. So first find the currents.", "They flow at a right angle to the B beside them. In the middle of the wide side B lies across, so the current runs along the pipe.", "In the side walls B lies along the pipe, so the current runs up and down.", "Only the slot along the middle of the wide side runs beside the current all the way."],
          sense: "Turn it around and you have an aerial. Slots that do cut the current are used on purpose to let waves out, in the flat aerials of ships' radars.",
          because: "The pattern is the same on the left and on the right of the middle line. So no current can want to cross that line, and a slot on it takes nothing away.",
        },
        {
          question: "A short wire, stuck into a pipe through a hole, is to catch as much of the wave as possible. The pipe is wide and low, and carries the simplest pattern. How should it stand?",
          right: ["Upright, in the middle of the wide side", "A wire catches the field that runs along it. The field points from floor to ceiling, and in the middle it is strongest."],
          wrong: [
            ["Upright, close to a side wall", "Close to the side walls the electric field is nearly zero, since it would run along the metal there. The wire would catch next to nothing.", "metal-rule"],
            ["Lying across the pipe, from one side wall toward the other", "The field stands upright, so along this wire there is none. It does not push the electrons in it to either end.", "metal-rule"],
          ],
          solution: ["Electrons in a wire can only be pushed along it. So the wire must point the way the electric field points.", "In this pattern the field runs from floor to ceiling, so the wire stands upright.", "From wall to wall the field is half a sine: zero at the side walls, largest in the middle. So put the wire there."],
          sense: "It is how the wave gets into the pipe as well. A wire that catches well also sends well.",
          because: "Try the opposite: the places where the wire catches nothing are easy to name, for beside good metal no field runs along it. Farthest away from both side walls is the middle.",
        },
        (r) => {
          const [what, who] = r.pick([["an amplifier on a mast", "a radio amateur"], ["a weather satellite receiver on the roof", "a school"], ["the receiver in the focus of a satellite dish", "a family"]] as const);
          return {
            question: `One line is to carry two things for ${who}: a steady 12 V supply up to ${what}, and signals of a few billion swings per second down again. Will a cable with an inner wire do, or a hollow pipe?`,
            right: ["Only the cable, for the pipe cannot carry a steady voltage", "Two separate conductors carry everything, from steady current upward. A pipe has a lowest frequency."],
            wrong: [
              ["Only the pipe, for in the cable the inner wire is in the way", "At these frequencies the thin wire does cost a little. But without it there is no second conductor, and the 12 V have nowhere to stand.", "metal-rule"],
              ["Both will do, for both are good metal", "The metal is not the question. Steady voltage needs one conductor for plus and another one for minus.", "metal-rule"],
            ],
            solution: ["Take the two tasks one by one. The fast signals run in both, if the pipe is wide enough.", "The steady 12 V need two conductors that do not touch.", "The cable has them, wire and tube. The pipe has only one, and below its limit nothing runs. So it must be the cable."],
            sense: "This is how most satellite dishes on houses are fed: supply up and signal down, in one cable.",
            because: "Think of the field lines of a steady voltage. They must begin on one conductor and end on another. In a hollow pipe a line that starts on the wall would have to end on the same wall, at the same voltage.",
          };
        },
      ],
      3: [
        {
          question: "In a cable the current goes out in the wire and back in the tube. A pipe is a single conductor. How can there be currents in its walls, with no other conductor to bring them back?",
          right: ["They flow back half a wave farther on, by way of the side walls", "Between floor and ceiling, where there is no metal, a changing electric field closes the gap. The pattern of plus and minus on floor and ceiling runs along with the wave, and the currents carry the charge from one patch to the next."],
          wrong: [
            ["They flow back on the outside of the pipe", "The current stays in a thin skin on the inside. Good metal lets nothing through, and that is why the pipe does not leak.", "stream-of-stuff"],
            ["Electrons jump back through the hollow, from ceiling to floor", "The hollow is empty, and nothing jumps. The changing field between floor and ceiling does there what a current would do.", "stream-of-stuff"],
          ],
          solution: ["The electric lines end on charges: here a patch of plus on the ceiling, half a wave farther on a patch of minus.", "As the pattern moves along, the charges must be moved too. So currents flow between the patches, partly over the side walls.", "From ceiling to floor there is no metal in the middle. There the electric field changes, and that counts as a current, as it does in a capacitor.", "Together it makes closed loops. No second conductor is needed."],
          sense: "Such a loop is only half a wave long, a few centimeters. In a cable for steady current it is as long as the cable.",
          because: "Look at it from the side of B: its lines form flat closed loops in the pipe, and through the middle of each loop something must pass. That something is the changing upright field.",
        },
        (r) => {
          const side = r.pick(["to the right", "to the left"]), other = side === "to the right" ? "left" : "right", same = side === "to the right" ? "right" : "left";
          return {
            question: `A strong wave runs ${side} through a pipe. Beside it lies a second pipe, joined by two small holes a quarter of a wavelength apart. You want to measure only the weak echo that comes back. Where does the detector go?`,
            right: [`At the ${other} end of the second pipe`, `The echo runs to the ${other}, and in the second pipe its two bits add up in that direction. The bits of the strong wave cancel there.`],
            wrong: [
              [`At the ${same} end of the second pipe`, `There the two bits of the strong wave are in step and add up. You would measure the strong wave, not the echo.`, "stream-of-stuff"],
              ["In the middle, between the two holes", "Between the holes bits of both waves are around, and nothing has canceled yet. The trick needs both holes to be behind you.", "stream-of-stuff"],
            ],
            solution: [`In its own direction the two ways are equally long, a quarter each. So the strong wave shows up at the ${same} end.`, "Backward, the bit through the second hole has gone a quarter there and a quarter back. That is half a wave more, so the two cancel.", `For the echo everything is turned around. Its bits add up at the ${other} end and cancel at the ${same} end.`, `So a detector at the ${other} end hears the echo alone.`],
            sense: "Radar crews watch the echo in this way while the transmitter is running. If it suddenly grows, something in the pipe is broken.",
            because: "Imagine that there is no echo at all. Then a good echo meter must read zero, and the only end at which the strong wave leaves nothing is the one it is running away from.",
          };
        },
        {
          question: "A joint has four arms: a straight pipe with a left and a right end, one arm on its side, and one arm on its top. The top arm takes in only the difference of what comes from left and right, and the side arm only what they have in common. Two equally strong waves arrive from left and right, exactly in step. Where do they go?",
          right: ["All into the side arm, since they are in step", "The two are alike, so their difference is nothing. What they have in common is everything."],
          wrong: [
            ["Half into the side arm and half into the top arm", "Water would divide like that. A wave goes where its pattern fits, and equal minus equal leaves nothing for the top arm.", "stream-of-stuff"],
            ["Straight on, each one out at the opposite end", "In a plain pipe they would. At this joint each one also splits, and the bits that would go on cancel, because the two are in step.", "stream-of-stuff"],
          ],
          solution: ["Do not think of water that divides. Ask in which arm the two waves help each other.", "The top arm takes left minus right. The two are equal and in step, so that is zero.", "The side arm takes what is common to both, and there they add up.", "The energy has to go somewhere, and only the side arm is open to it."],
          sense: "Turn one of the two upside down, and all of it comes out at the top instead. Radar sets compare two signals in this way.",
          because: "Let the film run backward. A wave that enters by the side arm splits into two equal ones in step, one to the left and one to the right. Backward, the two come in and leave by the side arm.",
        },
        {
          question: "In open space both fields of a light wave stand fully across its direction. Why can no such wave run in a hollow pipe, though it runs well in a cable with an inner wire?",
          right: ["The magnetic lines would have nothing to go around", "Lines that lie across the pipe are closed loops, and something must pass through each loop: a wire with a current, or a changing electric field along the pipe. The hollow pipe has no wire, and a field along the pipe is just what such a wave must not have."],
          wrong: [
            ["The inner wire makes the cable a better conductor", "Good or bad metal is not the point. A silver pipe does not carry such a wave either.", "stream-of-stuff"],
            ["Electric fields cannot stand across a pipe", "They can: from floor to ceiling the field stands upright on the metal, and that is allowed. The trouble is with the magnetic lines.", "metal-rule"],
          ],
          solution: ["Magnetic lines never end. If they lie fully across the pipe, they must close there, in loops.", "The fourth law says what a loop of B needs: a current through it, or an electric field through it that changes.", "In the cable the inner wire goes through all loops. In the hollow pipe there is no wire.", "What is left is a changing E along the pipe. But then E is no longer fully across."],
          sense: "So the pipe has to make do with patterns in which one of the two fields has a part along it. Each of them has a lowest frequency.",
          because: "Try it with frequency zero. A wave with both fields across would work there too, as in a cable. But then a steady voltage could stand in a hollow piece of metal, and we know that it cannot.",
        },
        (r) => {
          const where = r.pick(["the electric field in the middle of the pipe is just at its largest", "the electric field in the middle of the pipe has just reached its top value"]);
          return {
            question: `In the simplest pattern the magnetic field has a part along the pipe, and it is strongest at the side walls. At one place ${where}. What is this part of B doing there at that moment?`,
            right: ["It is just passing through zero, for it changes fastest now", "There the slope of E from wall to wall is steepest, so this part of B changes fastest. What changes fastest is on its way through zero."],
            wrong: [
              ["It is at its largest too, for E and B swing together", "So it is with the part across the pipe, as in open space. The part along the pipe comes from another slope and is a quarter of a cycle off.", "as-in-the-open"],
              ["It is always zero, for the electric field is zero at the walls", "The value of E at the wall is zero, but its slope is steepest there. And it is the slope that makes B change.", "metal-rule"],
            ],
            solution: ["The law of induction: where E has a slope, B changes, and the steeper the slope, the faster.", "From wall to wall E is half a sine. At the walls it is zero, but there it is steepest.", "When E is at its top, that slope is at its largest, so this part of B changes fastest just now.", "A swing changes fastest when it passes through zero. So B along the pipe is zero at this moment."],
            sense: "It is like a pendulum. It is fastest at the lowest point, where its swing out is zero.",
            because: "Energy needs E and B across at the same moment to move on. A part along the pipe that was in step would send energy into the side walls, and perfect walls take none.",
          };
        },
        (r) => {
          const [m, n] = r.pick([[1, 0], [0, 1], [2, 0]] as const);
          return {
            question: `Some patterns have an electric field that points partly along the pipe. Someone proposes such a pattern with ${m} half wave${m === 1 ? "" : "s"} from side to side and ${n} from floor to ceiling. What is wrong with it?`,
            right: ["That field must be zero at all four walls, but it is not", `The field along the pipe runs beside all four walls, so it needs at least one half wave each way. With ${n === 0 ? "none from floor to ceiling, it would not be zero at the floor" : "none from side to side, it would not be zero at the side walls"}.`],
            wrong: [
              ["Nothing, for one direction with half waves is enough", "It is enough when the field stands upright on two of the walls. A field along the pipe stands upright on none of them.", "metal-rule"],
              ["It works only with a very strong transmitter", "Strength does not change what the metal allows. The field must be zero there, weak or strong.", "too-weak"],
            ],
            solution: ["Beside good metal no electric field can run along the wall.", "A field that points along the pipe runs along all four walls. So it must be zero at both sides, at the floor and at the ceiling.", "From zero to zero takes at least one half wave. It is needed in both directions.", `With ${m} and ${n} one direction has none. The first pattern of this family has one half wave each way.`],
            sense: "So this family has a higher limit than the simplest pattern, which needs only one half wave across.",
            because: "Suppose the field is the same all the way from one wall to the opposite one, since no half wave is there. Then it is either zero everywhere, or it runs along that wall with full strength.",
          };
        },
      ],
    }),
  },
  {
    id: "cable-numbers", name: "A cable's own speed and ohms",
    spot: "A cable is described by its two widths, its filling, or what each meter of it has as a coil and as a capacitor. Asked is how fast a wave runs, how long it takes, or how many volts come with each ampere.",
    teach: [
      "Charge a cable in your mind. Say each meter of it holds 100 picocoulombs for every volt, and a front runs along it at 200 million meters a second. Put 1 volt on it. In one second 200 million meters would have to be charged, and that takes 0.02 coulombs. So 0.02 amperes flow in, for 1 volt. That is 50 volts for each ampere, 50 Ω, and no resistance of copper came into it. What takes the current is always the next piece of cable.",
      "And who decides on the 200 million? Each meter must be charged, and its coil must get its current. The more it holds as a capacitor, C₀, and the more it resists a change as a coil, L₀, the longer a meter takes: v = 1/√(L₀ C₀). In the same way the ohms come out as √(L₀/C₀).",
      "Now bring the tube closer to the wire. The charges attract each other more closely, so C₀ grows. The space for magnetic lines shrinks, so L₀ falls, by the same factor. The product stays, and so does the speed. The ratio falls, and so do the ohms: 60 × ln(b/a).",
      "Plastic between them changes only C₀. Let it grow 2.25 times, and both the speed and the ohms fall by the root of that, 1.5.",
    ],
    plan: [
      "Decide what is asked. The speed needs the product L₀ C₀, the ohms need the ratio L₀/C₀.",
      "For a round cable: divide the widths, take the natural logarithm, then 60 times that.",
      "If it is filled, divide the speed and the ohms by the root of the factor.",
      "If something comes back, it has gone the way twice.",
      "Check: never faster than c, and mostly between 30 and 300 Ω.",
    ],
    say: {
      ask: "Why does a cable for a television say 75 Ω, though hardly any of the energy is lost in it?",
      points: ["Ohms are volts for each ampere", "A wave in the cable has a fixed ratio of the two", "The current goes into charging the next piece of cable", "The energy is stored in the fields and comes out at the end"],
      model: "Ohms only say how many volts go with each ampere. When a wave runs along the cable, it has to charge every new piece of it, and that takes a certain current for a certain voltage. For this cable it is 75 volts for each ampere. The energy is not lost by that. It fills the fields in the cable and arrives at the other end.",
    },
    step: "Volts for each ampere",
    before: { lesson: "ac-circuits", what: "the endless ladder of coils and capacitors, which looks like a plain resistor" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const wire = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), times = r.pick([2, 2.5, 3, 3.5, 4, 5, 6, 8]), tube = round(wire * times), ln = round(log(times)), z = 60 * ln;
          return {
            question: `An empty cable has a wire ${wire} mm thick in a tube that is ${num(tube)} mm wide inside. That is ${times} times as wide, and the natural logarithm of ${times} is ${ln}. What is its characteristic impedance?`,
            right: { value: z, why: `It is 60 Ω times the logarithm: 60 × ${ln} = ${num(z)} Ω.` },
            wrong: [
              { value: 60 * times, why: "You took the widths themselves. The fields fall off as 1/r, and adding that up gives the logarithm.", mistake: "even-steps", work: [`60 × ${times} = ${num(60 * times)} Ω`] },
              { value: 60 / ln, why: "You divided by the logarithm. That goes the wrong way: a wider tube holds less charge for each volt, so it needs more volts for each ampere.", mistake: "upside-down", work: [`60 / ${ln} = ${num(60 / ln)} Ω`] },
              { value: 377 * ln, why: "377 Ω is √(μ₀/ε₀). The way around the wire, 2π, still has to be divided out, and 377 / 6.283 = 60.", mistake: "part-left-out", work: [`377 × ${ln} = ${num(377 * ln)} Ω`] },
            ],
            typed: { unit: "Ω", hint: "60 times the natural logarithm of the ratio of the widths." },
            solution: [`What counts is how many times wider the tube is: ${num(tube)} / ${wire} = ${times}.`, `Its natural logarithm is ${ln}.`, `So z₀ = 60 × ${ln} = ${num(z)} Ω.`],
            sense: "Real cables lie between about 30 and 100 Ω. To reach 377 Ω, the tube would have to be more than 500 times as wide as the wire.",
            proof: () => (376.7 / (2 * PI)) * area((x) => 1 / x, wire / 2, tube / 2),
          };
        }
        if (kind === 2) {
          const z = r.pick([50, 60, 75, 93, 300]), V = r.pick([1.5, 3, 4.5, 6, 9, 12, 15]), I = (V / z) * 1000;
          return {
            question: `A pulse of ${V} V runs along ${an(z)} Ω cable. How large is the current in the pulse?`,
            right: { value: I, why: `In a running wave ${z} volts come with each ampere, so ${V} / ${z} = ${num(V / z)} A.` },
            wrong: [
              { value: V * z, why: `You multiplied. But the more ohms a cable has, the less current goes with a volt.`, mistake: "upside-down", work: [`${V} × ${z} = ${num(V * z)}`] },
              { value: I / 2, why: `You let half of the volts drop somewhere else, as with two resistors in a row. The whole ${V} V stand between wire and tube.`, mistake: "like-a-divider", work: [`${V} / (${z} + ${z}) = ${num(V / z / 2)} A`] },
              { value: V / z, why: "That is the number in amperes. The box asks for thousandths of an ampere.", mistake: "stopped-early", work: [`${V} / ${z} = ${num(V / z)}`] },
            ],
            typed: { unit: "mA", hint: "Volts divided by the volts for each ampere. Then turn amperes into thousandths." },
            solution: [`${z} Ω means ${z} volts for each ampere, at every place of a running wave.`, `With ${V} V that is ${V} / ${z} = ${num(V / z)} A.`, `In thousandths of an ampere: ${num(I)} mA.`],
            sense: "It does not matter how long the cable is, or what is joined to its end. The pulse has not been there yet.",
            proof: () => solve((i) => z * (i / 1000) - V, 0, 1e5),
          };
        }
        const [L, C] = r.pick([[0.25, 100], [0.375, 66.7], [0.3, 53.3], [0.2, 80], [0.3, 83.3], [0.24, 96], [0.32, 50], [0.18, 72], [0.4, 40], [0.35, 90], [0.28, 110], [0.22, 88]] as const);
        const LC = L * C * 1e-18, v = 1 / sqrt(LC) / 1e6;
        return {
          question: `Each meter of a cable is a coil of ${L} µH and a capacitor of ${C} pF. How fast does a wave run along it?`,
          right: { value: v, why: `L₀ C₀ = ${num(LC)}, its root is ${num(sqrt(LC))}, and 1 divided by that is ${num(v * 1e6)} m/s.` },
          wrong: [
            { value: 300, why: "That is light in empty space. This cable has a filling, and it shows in its C₀.", mistake: "as-in-the-open", work: ["Waves run at c, so 300 million m/s"] },
            { value: sqrt((L * 1e-6) / (C * 1e-12)), why: "You took the ratio instead of the product. That gives the ohms of the cable, not its speed.", mistake: "upside-down", work: [`√(L₀/C₀) = ${num(sqrt((L * 1e-6) / (C * 1e-12)))}`] },
          ],
          typed: { unit: "million m/s", hint: "1/√(L₀ C₀). A µH is 10⁻⁶ H, and a pF is 10⁻¹² F." },
          solution: [`The product: ${L} × 10⁻⁶ × ${C} × 10⁻¹² = ${num(LC)}.`, `Its root is ${num(sqrt(LC))} seconds for each meter.`, `v = 1 divided by that: ${num(v * 1e6)} m/s, or ${num(v)} million m/s.`],
          sense: `That is ${num(v / 300, 2)} of the speed of light. It must never come out above 1.`,
          proof: () => solve((x) => LC * (x * 1e6) ** 2 - 1, 1, 2000),
        };
      }
      const [fill, k, s] = r.pick([["light plastic foam", 1.44, 1.2], ["firm plastic foam", 1.69, 1.3], ["solid plastic", 2.25, 1.5]] as const);
      if (level === 2) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const z = r.pick([50, 60, 75, 93, 100, 120, 150]), v = r.pick([2, 2.1, 2.3, 2.5]) * 1e8, L = round((z / v) * 1e6), C = round(1e12 / (z * v)), value = sqrt((L * 1e-6) / (C * 1e-12)), speed = 1 / sqrt(L * C * 1e-18) / 1e6;
          return {
            question: `Each meter of a cable has ${L} µH and ${C} pF. A resistor is to be put at its end so that no wave comes back. How many ohms must it have?`,
            right: { value, why: `It must fit the cable: √(L₀/C₀) = √(${num(L * 1e-6)} / ${under(C * 1e-12)}) = ${num(value)} Ω.` },
            wrong: [
              { value: speed, why: "You took the product under the root. That gives the speed, here in millions of meters per second.", mistake: "upside-down", work: [`1/√(L₀ C₀) = ${num(speed)} million m/s`] },
              { value: value ** 2, why: "You left out the root. L₀ divided by C₀ is the square of the ohms.", mistake: "left-out-squares", work: [`L₀/C₀ = ${num(value ** 2)}`] },
              { value: value * 2, why: "You let the cable and the resistor add up, like two resistors in a row. At the end all the volts of the wave stand over the resistor alone.", mistake: "like-a-divider", work: [`2 × ${num(value)} = ${num(value * 2)} Ω`] },
            ],
            typed: { unit: "Ω", hint: "Which resistor swallows the wave? One that asks for just as many volts for each ampere as the cable." },
            solution: ["The resistor must want the same volts for each ampere as the wave brings. Then nothing is left over that could turn back.", `The wave has z₀ = √(L₀/C₀). With ${L} µH and ${C} pF the ratio is ${num(L * 1e-6)} / ${under(C * 1e-12)} = ${num(value ** 2)}.`, `The root of it is ${num(value)} Ω.`],
            sense: "The length of the cable is not even mentioned, and it does not matter.",
            // In a running wave the coil part and the capacitor part of each meter hold equally much energy.
            proof: () => solve((V) => (C * 1e-12 * V * V) / 2 - (L * 1e-6) / 2, 0, 5000),
          };
        }
        if (kind === 2) {
          const times = r.pick([2.5, 3, 3.5, 4, 5, 6, 8]), ln = round(log(times)), empty = 60 * ln, z = empty / s;
          return {
            question: `The tube of a cable is ${times} times as wide as its wire, and the natural logarithm of ${times} is ${ln}. The space between is filled with ${fill}, which raises the capacitance ${k} times. What is the characteristic impedance?`,
            right: { value: z, why: `Empty it would be 60 × ${ln} = ${num(empty)} Ω. The filling divides that by √${k} = ${s}, which leaves ${num(z)} Ω.` },
            wrong: [
              { value: empty, why: "That is the empty cable. The filling lets each volt hold more charge, so more amperes go with it.", mistake: "as-in-the-open", work: [`60 × ${ln} = ${num(empty)} Ω`] },
              { value: empty / k, why: `You divided by ${k} itself. C₀ stands under a root, so only √${k} = ${s} counts.`, mistake: "left-out-squares", work: [`${num(empty)} / ${k} = ${num(empty / k)} Ω`] },
              { value: empty * s, why: "You multiplied. But more charge for each volt means more current for each volt, and so fewer ohms.", mistake: "upside-down", work: [`${num(empty)} × ${s} = ${num(empty * s)} Ω`] },
            ],
            typed: { unit: "Ω", hint: `First the empty cable. Then the filling: √${k} = ${s}.` },
            solution: [`Empty: z₀ = 60 × ${ln} = ${num(empty)} Ω.`, `The filling makes C₀ ${k} times as large. L₀ stays, for plastic does not mind a magnetic field.`, `z₀ = √(L₀/C₀), so it falls by √${k} = ${s}.`, `${num(empty)} / ${s} = ${num(z)} Ω.`],
            sense: `The wave is slower by the same factor, ${s}. Both come from the same change of C₀.`,
            // Charge one meter with 1 C, add up the field from wire to tube for the voltage, and the flux of 1 A the same way.
            proof: () => { const flux = area((x) => (4 * PI * 1e-7) / (2 * PI * x), 1, times), volts = area((x) => 1 / (2 * PI * 8.854e-12 * k * x), 1, times); return sqrt(flux * volts); },
          };
        }
        const len = r.pick([20, 30, 45, 60, 90, 100, 120, 150, 200, 300]), t = (len * s) / 0.3;
        return {
          question: `A cable ${len} m long is filled with ${fill}, which raises its capacitance ${k} times. How long does a pulse take from one end to the other?`,
          right: { value: t, why: `The filling slows it by √${k} = ${s}. So it takes ${len} × ${s} / (3 × 10⁸) seconds, ${num(t)} ns.` },
          wrong: [
            { value: len / 0.3, why: "That is the time in an empty cable. In plastic the wave is slower.", mistake: "as-in-the-open", work: [`${len} / 0.3 = ${num(len / 0.3)} ns`] },
            { value: (len * k) / 0.3, why: `You used ${k} itself. In 1/√(L₀ C₀) the capacitance stands under a root, so the wave is slower by only ${s}.`, mistake: "left-out-squares", work: [`${num(len / 0.3)} × ${k} = ${num((len * k) / 0.3)} ns`] },
            { value: len / 0.3 / s, why: "You made the pulse faster than light. A filling can only slow it down.", mistake: "upside-down", work: [`${num(len / 0.3)} / ${s} = ${num(len / 0.3 / s)} ns`] },
          ],
          typed: { unit: "ns", hint: `The speed is c/√${k} = c/${s}. In 1 ns light goes 0.3 m in the open.` },
          solution: [`With C₀ ${k} times as large, the speed 1/√(L₀ C₀) falls by √${k} = ${s}.`, `v = 3 × 10⁸ / ${s} = ${num(c / s)} m/s, or ${mid(0.3 / s)} m in each billionth of a second.`, `The pulse needs ${len} / ${mid(0.3 / s)} = ${num(t)} ns.`],
          sense: "How thick the cable is was not told, and it is not needed. The logarithm drops out of the speed.",
          proof: () => { const v = solve((x) => k * x * x - 0.09, 0.01, 0.3); let at = 0, time = 0; while (at < len) { at += v * 0.05; time += 0.05; } return time; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const d = r.pick([15, 20, 24, 30, 36, 40, 45, 60, 75, 90, 120, 150]), t = (2 * d * s) / 0.3, open = r.chance(0.5), who = r.pick(PEOPLE);
        const say = (cut: boolean, m: number) => `${cut ? "Cut open" : "Wire and tube touch"}, ${num(m)} m away`;
        return {
          question: `A buried cable, filled with ${fill} so that waves run at c/${s} in it, is damaged somewhere. ${who} sends a short pulse in. After ${num(t)} ns an echo is back, ${open ? "the same way up as the pulse" : "upside down"}. What has happened, and where?`,
          right: { text: say(open, d), value: say(open, d), why: `${open ? "An echo the same way up comes from an open end" : "An echo upside down comes from a short circuit"}, and the pulse went there and back in ${num(t)} ns, at ${mid(0.3 / s)} m for each ns.` },
          wrong: [
            { text: say(open, 2 * d), value: say(open, 2 * d), why: "That is the whole way of the pulse, there and back. The damage is at half of it.", mistake: "part-left-out", work: [`${num(t)} × ${mid(0.3 / s)} = ${num(2 * d)} m`] },
            { text: say(!open, d), value: say(!open, d), why: `The place is right. But ${open ? "where wire and tube touch the voltage must be zero, so that echo would be upside down" : "at a cut the current must be zero and the voltage doubles, so that echo would be the same way up"}.`, mistake: "echo-sign" },
            { text: say(open, d * s), value: say(open, d * s), why: "You used the speed of light in the open. In the filled cable the pulse is slower, so it did not get that far.", mistake: "as-in-the-open", work: [`${num(t)} × 0.3 / 2 = ${num(d * s)} m`] },
          ],
          solution: [
            open ? "First the kind of damage. The same way up means R larger than z₀: here the cable is cut, and R is endless." : "First the kind of damage. Upside down means R smaller than z₀: here wire and tube touch, and R is zero.",
            `Now the place. In a billionth of a second the pulse goes 0.3 / ${s} = ${mid(0.3 / s)} m.`,
            `In ${num(t)} ns it goes ${num(t)} × ${mid(0.3 / s)} = ${num(2 * d)} m.`,
            `That is there and back. So the damage is ${num(d)} m away.`,
          ],
          sense: "Repair crews really work like this. They know where to dig before they lift a spade.",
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
          question: `You build ${an(z)} Ω cable around a wire ${wire} mm thick. Between wire and tube comes ${fill}, which raises the capacitance ${k} times. How wide must the tube be inside? (A number whose natural logarithm is x is e to the power x, with e = 2.718.)`,
          right: { value: tube, why: `The empty cable must have ${z} × ${s} = ${num(z * s)} Ω, so the logarithm is ${num(z * s)} / 60 = ${num(power)}. That belongs to a tube ${num(ratio)} times as wide as the wire.` },
          wrong: [
            { value: wire * exp(z / 60), why: `You forgot what the filling does. This tube would have ${z} Ω only when empty.`, mistake: "as-in-the-open", work: [`${z} / 60 = ${num(z / 60)}`, `e to that power, times ${wire}: ${num(wire * exp(z / 60))} mm`] },
            { value: wire * exp((z * k) / 60), why: `You used ${k} instead of its root. The ohms fall only by √${k} = ${s}.`, mistake: "left-out-squares", work: [`${z} × ${k} / 60 = ${num((z * k) / 60)}`, `e to that power, times ${wire}: ${num(wire * exp((z * k) / 60))} mm`] },
            { value: wire * power, why: `${num(power)} is the logarithm of the ratio, not the ratio.`, mistake: "even-steps", work: [`${wire} × ${num(power)} = ${num(wire * power)} mm`] },
            { value: wire / ratio, why: "The tube must be wider than the wire that lies in it.", mistake: "upside-down" },
          ],
          typed: { unit: "mm", hint: `Undo the filling first: how many ohms would the same cable have when empty? Then 60 × ln(b/a).` },
          solution: [`The filling divides the ohms by √${k} = ${s}. So the empty cable must have ${z} × ${s} = ${num(z * s)} Ω.`, `60 × ln(b/a) = ${num(z * s)}, so ln(b/a) = ${num(z * s)} / 60 = ${num(power)}.`, `The ratio of the widths is e to the power ${num(power)}, which is ${num(ratio)}.`, `The tube is ${num(ratio)} × ${wire} = ${num(tube)} mm wide.`],
          sense: "For comparison: the usual television cable has 75 Ω, a wire 1 mm thick, foam, and a tube a little less than 5 mm wide.",
          proof: () => solve((b) => (376.73 / (2 * PI * s)) * area((x) => 1 / x, wire, b, 600) - z, wire * 1.01, wire * 60),
        };
      }
      const z = r.pick([50, 75, 93]), len = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 3, 5]), C = ((len * s) / (z * c)) * 1e12;
      return {
        question: `Nothing is joined to the far end of a cable. Then a signal that changes slowly sees it as one capacitor. How large is this capacitor for a ${num(len)} m piece of ${z} Ω cable, filled so that waves run at c/${s}?`,
        right: { value: C, why: `z₀ v = 1/C₀, so C₀ = 1/(${z} × ${mid(c / s)}) = ${mid(C / len)} pF for each meter, times ${num(len)} m.` },
        wrong: [
          { value: C / s, why: "You took c for the speed. In the filled cable the wave is slower, and each meter holds more charge for a volt.", mistake: "as-in-the-open", work: [`1/(${z} × 3 × 10⁸) = ${mid(1e12 / (z * c))} pF for each meter`, `${mid(1e12 / (z * c))} × ${num(len)} = ${num(C / s)} pF`] },
          { value: C / len, why: "That is what one meter has. It still has to be taken times the length.", mistake: "stopped-early", work: [`1/(${z} × ${mid(c / s)}) = ${num(C / len)} pF`] },
          { value: ((z * s) / c) * len * 1e12, why: "You divided z₀ by v. In that the capacitance drops out, and what is left is the coil in each meter, L₀.", mistake: "upside-down", work: [`${z} / (${mid(c / s)}) = ${num((z * s) / c)} for each meter`] },
        ],
        typed: { unit: "pF", hint: "You know √(L₀/C₀) and 1/√(L₀ C₀). What do you get when you multiply the two?" },
        solution: ["Two things are known: z₀ = √(L₀/C₀) and v = 1/√(L₀ C₀).", "Multiply them. L₀ cancels, and z₀ v = 1/C₀.", `v = 3 × 10⁸ / ${s} = ${mid(c / s)} m/s, so C₀ = 1/(${z} × ${mid(c / s)}) = ${mid(C / len)} pF for each meter.`, `For ${num(len)} m that is ${num(C)} pF.`],
        sense: "This is why the lead of a measuring instrument can disturb a small circuit: it hangs this capacitor onto it.",
        // Fill it: a front with 1 V drives 1/z amperes for as long as it runs through the piece.
        proof: () => { const time = (len * s) / c, steps = 1000; let q = 0; for (let i = 0; i < steps; i++) q += (1 / z) * (time / steps); return q * 1e12; },
      };
    },
  },
  {
    id: "echo", name: "What comes back from the end",
    spot: "A wave reaches the end of a cable, a joint between two cables, or a resistor. Asked is how much comes back, how much goes in, or what should be put there.",
    teach: [
      "You go downstairs in the dark, sure that there is one more step, and meet the floor. The jolt comes from a habit that suddenly does not fit. A wave has a habit too: on a 50 Ω cable it brings 50 volts with each ampere. The end may ask for something else.",
      "Say 10 V arrive on such a cable, so 0.2 A. At the end sits a resistor of 150 Ω. For 0.2 A it wants 30 V, and there are only 10. So the wave cannot go in as it is. A second wave has to start back and help. Let it have 5 V. The volts add up: 10 + 5 = 15. Its current runs the other way, 0.1 A, so 0.2 − 0.1 = 0.1 A are left. And 15 V for 0.1 A is just 150 Ω. It fits.",
      "That is what (R − z₀)/(R + z₀) finds in one step: 100/200 = ½, half of the voltage comes back. Now look at the power. 10 V times 0.2 A are 2 watts arriving. 5 V times 0.1 A are 0.5 watts going back, a quarter. And the resistor takes 15 V times 0.1 A = 1.5 watts, the other three quarters.",
      "With fewer ohms than the cable has, there are too many volts for the current. Then the echo has to take some away, and it comes back upside down.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "The cable has 75 Ω. Put 25 Ω at its end, and after that 225 Ω. One is a third of 75, the other is three times as much. Which one sends more energy back? And does the swing at the end look the same?",
      saw: "Both send back 25%. For 25 Ω the voltage swings least at the end, because the echo comes back upside down. For 225 Ω it swings most there. At 75 Ω the curve is flat, for nothing comes back.",
    },
    plan: [
      "Write down the ohms of the cable, z₀, and what the wave finds at the end, R.",
      "Divide the difference R − z₀ by the sum R + z₀. That is the echo's share of the voltage, with its sign.",
      "For energy or power, square it. The rest, up to 1, goes into the end.",
      "Test with the easy ends: equal ohms give nothing back, cut open or short-circuited gives everything back.",
    ],
    say: {
      ask: "Why can you not just plug a 75 Ω cable into a 50 Ω one, though both are good cables?",
      points: ["In each cable volts and amperes come in a fixed ratio", "At the joint the two ratios do not agree", "A wave has to run back to make up the difference", "Then part of the energy does not get through, and the echo can disturb the signal"],
      model: "In the first cable 75 volts go with each ampere, in the second only 50. At the joint one voltage and one current must suit both of them. The arriving wave alone cannot do that, so a second wave starts back and makes up the difference. A part of the energy goes home with it, and the echo may run around in the cable and blur the signal.",
    },
    step: "How strong is the echo?",
    before: { lesson: "ac-circuits", what: "volts, amperes and ohms when things change quickly" },
    make: (r, level): Made | null => {
      const z = r.pick([50, 75, 93, 100]);
      if (level === 1) {
        const R = r.pick([0, 10, 25, 30, 100, 150, 200, 225, 300, 450, 600].filter((x) => x !== z)), V = r.pick([2, 4, 5, 6, 8, 10, 12]), W = (V * (R - z)) / (R + z), over = R < z, whole = R === 0;
        const v = (x: number) => ({ text: `${num(x)} V`, value: x });
        return {
          question: `A pulse of +${V} V runs along ${an(z)} Ω cable. At the far end ${whole ? "wire and tube touch, so there it finds 0 Ω" : `there is a resistor of ${R} Ω`}. What voltage does the echo have?`,
          right: { ...v(W), why: `The share is (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}, and that times ${V} V is ${num(W)} V.` },
          wrong: [
            { ...v(-W), why: over ? "The size is right. But with fewer ohms than the cable has, the echo comes back upside down." : "The size is right. But with more ohms than the cable has, the echo comes back the same way up.", mistake: "echo-sign", work: [`(${Math.max(R, z)} − ${Math.min(R, z)})/(${R} + ${z}) × ${V} = ${num(Math.abs(W))}`] },
            { ...v((V * R) / (R + z)), why: `You shared the ${V} V between ${z} Ω and ${R} Ω, as if they stood in a row. With equal ohms that would give a half, but then nothing comes back at all.`, mistake: "like-a-divider", work: [`${V} × ${R}/(${R} + ${z}) = ${num((V * R) / (R + z))} V`] },
            { ...v(V + W), why: "That is what stands over the end, both waves together. The question is about the one that runs back.", mistake: "stopped-early", work: [`${V} ${over ? "−" : "+"} ${mid(Math.abs(W))} = ${num(V + W)} V`] },
            { ...v((V * z) / (R + z)), why: "You gave the cable its share of the voltage, as in a row of resistors. An echo comes only from the difference of the ohms.", mistake: "like-a-divider", work: [`${V} × ${z}/(${R} + ${z}) = ${num((V * z) / (R + z))} V`] },
            { ...v(0), why: "A stream would run off through the short circuit. But where there are no volts, no energy can go in either. So all of it comes back.", mistake: "stream-of-stuff" },
          ].filter((w) => w.value !== 0 || whole),
          solution: [`Compare the end with the cable: difference over sum, (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}.`, `This is the share of the voltage that comes back${over ? ", and the minus sign says that it is upside down" : ""}.`, `${V} × ${over ? `(${mid((R - z) / (R + z))})` : mid((R - z) / (R + z))} = ${num(W)} V.`],
          sense: whole ? "At the end the two add up to zero, as they must where the conductors touch." : `At the end there are ${mid(V + W)} V over ${R} Ω. That makes ${num((V + W) / R)} A, and ${mid(V / z)} ${over ? "+" : "−"} ${mid(Math.abs(W / z))}, the currents of the two waves, gives the same.`,
          proof: () => echoOf(V, z, R),
        };
      }
      if (level === 2) {
        const [what, R] = r.pick([["a resistor of 150 Ω", 150], ["a resistor of 200 Ω", 200], ["a resistor of 30 Ω", 30], ["a flat aerial lead of 300 Ω", 300], ["a flat aerial lead of 240 Ω", 240], ["a loop aerial of 120 Ω", 120], ["an aerial of 36 Ω", 36], ["a resistor of 400 Ω", 400], ["a heater of 20 Ω", 20]] as const), share = Math.abs(R - z) / (R + z), back = share * share * 100;
        if (share < 0.15) return null;
        const into = r.chance(0.5), P = r.pick([2, 5, 10, 20, 40, 50, 80, 100, 200]);
        if (r.chance(0.35)) {
          const V = r.pick([4, 5, 6, 8, 9, 10, 12, 15]), W = (V * (R - z)) / (R + z), end = V + W;
          return {
            question: `A pulse of ${V} V comes along ${an(z)} Ω cable and meets ${what}, from which nothing comes back later. How large does the voltage at the joint become?`,
            right: { value: end, why: `The echo has ${mid(W)} V, since the share is ${mid((R - z) / (R + z))}. At the joint both are there: ${V} ${W < 0 ? "−" : "+"} ${mid(Math.abs(W))} = ${num(end)} V.` },
            wrong: [
              { value: V - W, why: "You put the echo in with the wrong sign.", mistake: "echo-sign", work: [`${V} ${W < 0 ? "+" : "−"} ${mid(Math.abs(W))} = ${num(V - W)} V`] },
              { value: V, why: "That is the arriving wave alone. The echo starts just here and belongs to it.", mistake: "part-left-out" },
              { value: (V * R) / (R + z), why: `You shared the ${V} V like two resistors in a row. With equal ohms that would leave half, but a wave that fits goes on with all its volts.`, mistake: "like-a-divider", work: [`${V} × ${R}/(${R} + ${z}) = ${num((V * R) / (R + z))} V`] },
              { value: Math.abs(W), why: "That is the echo alone. At the joint the arriving wave is there as well.", mistake: "stopped-early", work: [`${V} × ${mid(share)} = ${num(Math.abs(W))} V`] },
            ],
            typed: { unit: "V", hint: "Find the echo first, with its sign. Then add the two waves." },
            solution: [`Difference over sum: (${R} − ${z})/(${R} + ${z}) = ${mid((R - z) / (R + z))}.`, `The echo has ${V} V times this: ${mid(W)} V.`, `At the joint both waves are there and add up: ${V} ${W < 0 ? "−" : "+"} ${mid(Math.abs(W))} = ${num(end)} V.`],
            sense: `The end takes ${mid(end)} / ${R} = ${num(end / R)} A. ${W < 0 ? `The arriving wave brings ${mid(V / z)} A, and the echo, upside down and running backward, adds ${mid(-W / z)} A` : `The arriving wave brings ${mid(V / z)} A, and the echo takes ${mid(W / z)} A of it back`}. It fits.`,
            proof: () => V + echoOf(V, z, R),
          };
        }
        return {
          question: `${capital(an(z))} Ω cable brings ${P} W to ${what}, from which nothing comes back later. ${into ? "How many watts go in there?" : "How many watts turn back at the joint?"}`,
          right: { value: into ? P * (1 - back / 100) : (P * back) / 100, why: `The echo has ${mid(share)} of the voltage, so ${mid(share)}² = ${mid(back / 100)} of the power${into ? `, and the rest goes in: ${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W` : `: ${num((P * back) / 100)} W`}.` },
          wrong: [
            into ? { value: P * (1 - share), why: "You took away the echo's share of the voltage. Power goes with the square, so far less turns back.", mistake: "left-out-squares", work: [`${num(P)} × (1 − ${mid(share)}) = ${num(P * (1 - share))} W`] }
              : { value: P * share, why: "That share is for the voltage. With the volts the amperes shrink as well, so the power goes with the square.", mistake: "left-out-squares", work: [`${num(P)} × ${mid(share)} = ${num(P * share)} W`] },
            { value: into ? (P * back) / 100 : P * (1 - back / 100), why: into ? "That is the part that turns back. The rest goes in." : "That is the part that goes in. The question is about the part that turns back.", mistake: "stopped-early", work: [`${mid(share)}² = ${mid(back / 100)}`, into ? `${num(P)} × ${mid(back / 100)} = ${num((P * back) / 100)} W` : `${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W`] },
            { value: (P * R) / (R + z), why: "You shared the power like two resistors in a row. With equal ohms you would get a half, but then everything goes in.", mistake: "like-a-divider", work: [`${num(P)} × ${R}/(${R} + ${z}) = ${num((P * R) / (R + z))} W`] },
          ],
          typed: { unit: "W", hint: "First the echo's share of the voltage. Then the power, which goes with the square." },
          solution: [`Difference over sum: ${num(Math.abs(R - z))}/${R + z} = ${mid(share)}. So much of the voltage comes back.`, `Power is volts times amperes, and both have this share: ${mid(share)}² = ${mid(back / 100)}.`, `Back go ${num(P)} × ${mid(back / 100)} = ${into ? mid((P * back) / 100) : num((P * back) / 100)} W.`, ...(into ? [`The rest goes in: ${num(P)} − ${mid((P * back) / 100)} = ${num(P * (1 - back / 100))} W.`] : [])],
          sense: `Even though ${R} Ω and ${z} Ω are far from equal, ${back < 50 ? "most of the power still gets through" : "a good part of the power still gets through"}.`,
          // Follow volts and amperes instead of the square: P = V²/z arrives, and at the end volts times amperes go in.
          proof: () => { const V = sqrt(P * z), W = echoOf(V, z, R), takes = (V + W) * (V / z - W / z); return into ? takes : P - takes; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5]), low = r.pick([2, 3, 4, 5, 6, 8]), high = low * ratio, most = r.chance(0.5), R = most ? z * ratio : z / ratio;
        return {
          question: `A steady wave runs along ${an(z)} Ω cable into an unknown resistor. You slide a voltmeter along: the swing goes up and down between ${num(low)} V and ${num(high)} V, and at the resistor it is ${most ? "largest" : "smallest"}. How many ohms does the resistor have?`,
          right: { value: R, why: `At the resistor the two waves ${most ? "add up" : "work against each other"}, so there V/I is z₀ ${most ? "times" : "divided by"} ${ratio}: ${num(R)} Ω.` },
          wrong: [
            { value: most ? z / ratio : z * ratio, why: `The factor is right, but the swing at the resistor tells which way. ${most ? "Largest there means more ohms than the cable." : "Smallest there means fewer ohms than the cable."}`, mistake: "echo-sign", work: [`${num(high)} / ${num(low)} = ${ratio}`, `${most ? `${z} / ${ratio}` : `${z} × ${ratio}`} = ${num(most ? z / ratio : z * ratio)} Ω`] },
            { value: most ? z * ratio * ratio : z / ratio / ratio, why: "You squared the ratio. At one place the volts are largest and the amperes smallest, and one divided by the other makes the ratio once, not twice.", mistake: "left-out-squares", work: [`${ratio}² = ${num(ratio * ratio)}`, `${z} ${most ? "×" : "/"} ${num(ratio * ratio)} = ${num(most ? z * ratio * ratio : z / ratio / ratio)} Ω`] },
            { value: z, why: "That would swallow the wave, and the swing would be the same everywhere. It goes up and down, so there is an echo.", mistake: "part-left-out" },
          ],
          typed: { unit: "Ω", hint: `The largest swing is V + W, the smallest V − W. Find W/V first.` },
          solution: [
            `Largest swing: V + W = ${num(high)}. Smallest: V − W = ${num(low)}. So V = ${num((high + low) / 2)} and W = ${num((high - low) / 2)}, and the echo has ${num((ratio - 1) / (ratio + 1))} of the voltage.`,
            most ? "At the resistor the swing is largest, so there the echo adds. It comes back the same way up, and R is larger than z₀." : "At the resistor the swing is smallest, so there the echo takes away. It comes back upside down, and R is smaller than z₀.",
            `At the resistor the voltage is ${num(most ? high : low)} V and the current ${num(most ? low : high)}/${z} A, for where the volts ${most ? "add, the amperes take away" : "take away, the amperes add"}.`,
            `R = ${num(most ? high : low)} × ${z} / ${num(most ? low : high)} = ${num(R)} Ω.`,
          ],
          sense: "Engineers measure aerials in this way. Many instruments show the ratio of the largest to the smallest swing directly.",
          proof: () => { const W = (high - low) / (high + low), sign = most ? 1 : -1; return solve((x) => (x - z) / (x + z) - sign * W, 0.01, 20000); },
        };
      }
      const [z1, z2] = r.pick([[50, 75], [50, 93], [50, 100], [50, 300], [60, 75], [60, 240], [60, 300], [75, 93], [75, 100], [75, 150], [75, 300], [75, 240], [100, 300], [100, 150], [93, 300], [93, 150], [100, 240]] as const);
      if (kind === 2) {
        const up = r.chance(0.5), across = (z1 * z2) / (z2 - z1), row = z2 - z1;
        const extra = up ? across : row, from = up ? z1 : z2, to = up ? z2 : z1;
        return {
          question: `${capital(an(from))} Ω cable leads into ${an(to)} Ω cable. You want nothing to come back into the first one, and you may put one resistor at the joint, ${up ? "from wire to tube, beside the second cable" : "in the inner wire, in front of the second cable"}. How many ohms must it have?`,
          right: { value: extra, why: up ? `Side by side with ${to} Ω it must make ${from} Ω: 1/${from} − 1/${to} = 1/${num(extra)}.` : `In a row with ${to} Ω it must make ${from} Ω: ${from} − ${to} = ${extra} Ω.` },
          wrong: [
            { value: from, why: `You let the resistor do it alone. The second cable is still there, and to the wave it is ${to} Ω ${up ? "beside" : "behind"} the resistor.`, mistake: "part-left-out", work: [`z₀ = ${from} Ω, so R = ${from} Ω`] },
            { value: up ? row : across, why: up ? "You added them as if they stood in a row. From wire to tube the resistor and the cable stand side by side, and each takes its own current." : "You worked as if they stood side by side. In the inner wire the same current runs through both, one after the other.", mistake: "upside-down", work: [up ? `${to} − ${from} = ${num(row)} Ω` : `1/${to} − 1/${from} = 1/${num(across)}`] },
            { value: z1 + z2, why: "The wave has to find the same ohms as in its own cable, and with this resistor it would find something else.", mistake: "like-a-divider", work: [`${z1} + ${z2} = ${z1 + z2} Ω`] },
          ],
          typed: { unit: "Ω", hint: `As long as nothing comes back from its far end, the second cable acts like a resistor of ${to} Ω. Together they must make ${from} Ω.` },
          solution: [
            `No echo means that the wave finds ${from} Ω at the joint, as many as its own cable has.`,
            `The second cable is ${to} Ω for it, as long as nothing comes back from its far end.`,
            ...(up ? [`The resistor stands beside it, and side by side the currents add: 1/${from} = 1/${to} + 1/R.`, `1/R = 1/${from} − 1/${to} = ${mid(1 / from - 1 / to)}, so R = ${num(extra)} Ω.`] : [`The resistor stands in a row with it, and in a row the ohms add: ${from} = ${to} + R.`, `R = ${from} − ${to} = ${extra} Ω.`]),
          ],
          sense: "It costs some power, which ends up in the resistor as heat. And it works only from this side: a wave that comes the other way still finds a misfit.",
          // Try resistors until no echo is left.
          proof: () => solve((R) => echoOf(1, from, up ? 1 / (1 / R + 1 / to) : R + to), 0.5, 5000),
        };
      }
      const share = ((z2 - z1) / (z2 + z1)) ** 2, twice = (1 - share) ** 2 * 100;
      return {
        question: `A short pulse has to pass a piece of ${z2} Ω cable that somebody has put into a line of ${z1} Ω cable. So it meets two joints, one going in and one coming out. What percent of its energy gets through both on the straight way? Leave out what turns back and forth inside.`,
        right: { value: twice, why: `At each joint ${num(share * 100)}% turns back and ${num((1 - share) * 100)}% goes on. Of what gets through the first joint, the second lets the same share through.` },
        wrong: [
          { value: (1 - Math.sqrt(share)) ** 2 * 100, why: "You used the share of the voltage. Energy goes with the square of it.", mistake: "left-out-squares", work: [`${z2 - z1}/${z1 + z2} = ${mid(Math.sqrt(share))}`, `(1 − ${mid(Math.sqrt(share))})² = ${num((1 - Math.sqrt(share)) ** 2)}`] },
          { value: (1 - share) * 100, why: "That is after the first joint. At the second one the ohms change again, and once more a part turns back.", mistake: "part-left-out", work: [`1 − ${num(share)} = ${num(1 - share)}`] },
          { value: share * 100, why: "That is what turns back at one joint. Asked is what gets through both.", mistake: "stopped-early", work: [`(${z2 - z1}/${z1 + z2})² = ${num(share)}`] },
          { value: (z1 / z2) ** 2 * 100, why: `You divided the two numbers of ohms. For equal cables that gives 1, as it should. But for unequal ones the share goes by difference and sum.`, mistake: "like-a-divider", work: [`${z1}/${z2} = ${mid(z1 / z2)}`, `${mid(z1 / z2)}² = ${num((z1 / z2) ** 2)}`] },
        ],
        typed: { unit: "%", hint: "First the energy that turns back at one joint. It is the same at the second joint, though the echo there is turned over." },
        solution: [`Voltage that turns back at the first joint: (${z2} − ${z1})/(${z2} + ${z1}) = ${mid(Math.sqrt(share))} of what comes.`, `Energy: ${mid(Math.sqrt(share))}² = ${mid(share)}. So ${mid(1 - share)} goes on.`, `At the second joint the difference has the other sign, and its square is the same. Again ${mid(1 - share)} of what arrives goes on.`, `${mid(1 - share)} × ${mid(1 - share)} = ${num(twice / 100)}, or ${num(twice)}%.`],
        sense: twice > 80 ? "So a wrong piece of cable does not stop a signal. What disturbs more are the echoes that arrive late, like a pale second picture on an old television." : "More than a fifth of the energy is lost here, and the echoes that arrive late disturb as well.",
        // Follow the volts through both joints: what goes on is V + W, and power is V²/z.
        proof: () => { const one = 1 + echoOf(1, z1, z2), two = one + echoOf(one, z2, z1); return two * two * 100; },
      };
    },
  },
  {
    id: "fits-across", name: "What fits across the pipe",
    spot: "A pipe, a duct or a tunnel has a certain width, and you want to know which waves or frequencies get through it, or how many patterns can run.",
    teach: [
      "Tie a rope to two posts 3 m apart and shake it. The knots cannot move, so the simplest thing the rope can do is one hump from post to post. One hump is half a wave. The whole wave belonging to it is 6 m long, twice the distance of the posts. Longer waves are not possible: they would not be zero at both knots.",
      "The side walls of a pipe do the same to an upright electric field. It must be zero at both. So the longest wave that gets in is λ = 2a, and the lowest frequency is c/(2a). For a pipe 3 cm wide that is 6 cm, or 5 billion swings each second, 5 GHz.",
      "A shorter wave bends more than is needed to get across. What is left over goes into running along the pipe. A longer wave has nothing left over.",
      "Two humps from wall to wall fit too, at twice the frequency. Or humps between floor and ceiling. With m humps across and n humps up, the bends add as squares: f = (c/2) √((m/a)² + (n/b)²). Each pattern has its own limit, and above it that pattern can run.",
    ],
    see: {
      demo: { plot: "guide" },
      guess: "The pipe is 3 cm wide, and below 5 GHz nothing runs. Before you move the slider: where will the curves begin if you make the pipe 6 cm wide? And 1.5 cm?",
      saw: "At 6 cm they begin at 2.5 GHz, at 1.5 cm at 10 GHz. Twice the width, half the frequency. The wide pipe lets in more waves, the longer ones.",
    },
    plan: [
      "Which walls does the field run along? Between those the half waves must fit.",
      "Longest wave: twice the width. Lowest frequency: c divided by that.",
      "For other patterns use f = (c/2) √((m/a)² + (n/b)²), once for each pair of numbers.",
      "Compare: a pattern runs if your frequency is above its limit.",
      "Check the direction: a wider pipe must let in longer waves.",
    ],
    say: {
      ask: "An old walkie-talkie works at 27 MHz, a phone at 900 MHz. Someone climbs down into an elevator shaft lined with steel, 2 m wide. Why does the walkie-talkie go silent first?",
      points: ["The metal walls force the field to be zero there", "At least half a wave must fit from wall to wall", "Low frequency means long waves", "Too long a wave cannot run in the shaft, a short one can"],
      model: "The steel walls make the shaft a pipe. At the walls the electric field has to be zero, so at least half a wave must fit across. In a shaft 2 m wide no wave longer than 4 m can run. A low frequency means a long wave: at 27 MHz it is 11 m, so it only fades near the opening. The waves of the phone are 33 cm long. They fit easily and run down the shaft.",
    },
    step: "There is a limit",
    before: { lesson: "modes", what: "which patterns fit on a string and on a drum" },
    make: (r, level): Made | null => {
      const [thing, a, unit] = r.pick([
        ...[1.6, 2, 2.3, 2.5, 3, 3.5, 4, 5, 6, 7.2, 8.6, 11, 16.5].map((w) => ["metal pipe for radar waves", w, "cm"] as const),
        ...[20, 25, 30, 40, 50, 60, 80].map((w) => ["ventilation duct of sheet metal", w, "cm"] as const),
        ...[1.2, 1.5, 2, 2.5].map((w) => ["elevator shaft lined with steel", w, "m"] as const),
        ...[4, 5, 6, 8, 10, 12].map((w) => ["tunnel with a lining full of steel", w, "m"] as const),
      ]);
      const meters = unit === "cm" ? a / 100 : a, big = c / (2 * meters) < 1e9, F = big ? "MHz" : "GHz", scale = big ? 1e6 : 1e9, limit = c / (2 * meters) / scale;
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) return {
          question: `${capital(an(thing))} is ${a} ${unit} wide. What is the longest wave, measured in the open, that can still run in it?`,
          right: { value: 2 * a, why: `Half a wave has to fit from wall to wall. So the whole wave may be 2 × ${a} = ${num(2 * a)} ${unit} long.` },
          wrong: [
            { value: a, why: "You fitted the whole wave between the walls. One hump is enough, and that is only half a wave.", mistake: "half-or-whole", work: [`λ = a = ${a} ${unit}`] },
            { value: a / 2, why: "You halved the width. But it is the wave that is halved: half of it fits into the width.", mistake: "upside-down", work: [`${a} / 2 = ${num(a / 2)} ${unit}`] },
            { value: 4 * a, why: "From one zero to the next is half a wave, not a quarter.", mistake: "half-or-whole", work: [`4 × ${a} = ${num(4 * a)} ${unit}`] },
          ],
          typed: { unit, hint: "The field is zero at both side walls. How much of a wave lies between two zeros?" },
          solution: ["The field must be zero at both side walls. The simplest shape that does this is one hump.", `One hump is half a wave, so λ/2 = ${a} ${unit}, and λ = ${num(2 * a)} ${unit}.`],
          sense: "Every shorter wave gets in as well. It runs on a flatter zigzag.",
          proof: () => (2 * PI) / bendAcross(a),
        };
        if (kind === 2) return {
          question: `${capital(an(thing))} is ${a} ${unit} wide. What is the lowest frequency that can run through it? Take c = 3 × 10⁸ m/s.`,
          right: { value: limit, why: `The longest wave is ${num(2 * a)} ${unit}, and ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)} swings per second.` },
          wrong: [
            { value: 2 * limit, why: `You used ${a} ${unit} as the wavelength. Only half a wave has to fit, so waves twice as long still get in.`, mistake: "half-or-whole", work: [`${num(c)} / ${num(meters)} = ${num(2 * limit * scale)}`] },
            { value: limit / 2, why: "You doubled twice. The longest wave is twice the width, and that is all.", mistake: "half-or-whole", work: [`${num(c)} / ${num(4 * meters)} = ${num((limit / 2) * scale)}`] },
            { value: (c * 2 * meters) / scale, why: "You multiplied. Then a wide tunnel would stop everything but the highest frequencies, and it is the other way around.", mistake: "upside-down", work: [`${num(c)} × ${num(2 * meters)} = ${num(c * 2 * meters)}`] },
          ],
          typed: { unit: F, hint: `First the longest wave, twice the width. Then ask how many such waves fit into the way light goes in a second.` },
          solution: [`Half a wave must fit across, so the longest wave is 2 × ${a} = ${num(2 * a)} ${unit}${unit === "cm" ? `, or ${num(2 * meters)} m` : ""}.`, `Light goes ${num(c)} m in a second, and that is ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)} such waves.`, `So nothing below ${num(limit)} ${F} runs through.`],
          sense: big ? "FM radio lies near 100 MHz, phones between 700 and 3,500 MHz, AM radio near 1 MHz." : "The oven in the kitchen works at 2.45 GHz, ships' radar at 9.4 GHz.",
          proof: () => (c * bendAcross(meters)) / (2 * PI) / scale,
        };
        const [who, f] = r.pick([["A radio amateur", 0.144], ["A phone company", 0.8], ["A phone company", 1.8], ["A weather station", 5.6], ["A satellite company", 12], ["A ship's radar crew", 9.4], ["A road radar crew", 24], ["An air traffic crew", 2.8], ["A laboratory", 35], ["A laboratory", 6], ["A laboratory", 15], ["A kitchen oven maker", 2.45], ["A maker of wireless routers", 5.2], ["A radio telescope crew", 1.42], ["An aerial tester", 10], ["An aerial tester", 7.5], ["An aerial tester", 18], ["A car radar maker", 77], ["A phone company", 3.5], ["A phone company", 26]] as const), wide = 15 / f;
        return {
          question: `${who} works at ${num(f)} GHz and wants to send these waves through a metal pipe. How wide must it be at least? In a billionth of a second light goes 30 cm.`,
          right: { value: wide, why: `The wave is 30 / ${num(f)} = ${num(30 / f)} cm long, and half of it must fit across.` },
          wrong: [
            { value: 30 / f, why: "That is the whole wave. Half of it is enough to be zero at both walls.", mistake: "half-or-whole", work: [`30 / ${num(f)} = ${num(30 / f)} cm`] },
            { value: 60 / f, why: "You doubled where you should halve. Twice the width is the longest wave, so the width is half the wave.", mistake: "upside-down", work: [`2 × ${mid(30 / f)} = ${num(60 / f)} cm`] },
            { value: 7.5 / f, why: "From zero to zero is half a wave. A quarter only goes from zero to the top.", mistake: "half-or-whole", work: [`${mid(30 / f)} / 4 = ${num(7.5 / f)} cm`] },
          ],
          typed: { unit: "cm", hint: "How long is the wave? And which part of it has to fit from wall to wall?" },
          solution: [`In a billionth of a second ${num(f)} waves set out, and they share the 30 cm that light goes in it: each is 30 / ${num(f)} = ${mid(30 / f)} cm long.`, `Half a wave has to fit from side wall to side wall: ${mid(30 / f)} / 2 = ${num(wide)} cm.`],
          sense: "Real pipes are made a third to a half wider, because just at the limit a signal hardly gets ahead.",
          proof: () => solve((w) => (c * bendAcross(w / 100)) / (2 * PI) - f * 1e9, wide / 3, wide * 3),
        };
      }
      const small = r.pick([1.6, 2, 2.3, 2.5, 3, 3.5, 4, 5, 6, 7.2, 8]);
      if (level === 2) {
        if (r.chance(0.5)) {
          const lo = round(limit * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), hi = round(limit * r.pick([1.2, 1.3, 1.5, 1.6, 1.8]), 2), who = r.pick(PEOPLE);
          const text = (x: string) => ({ text: x, value: x });
          return {
            question: `${who} holds two transmitters, one for ${num(lo)} ${F} and one for ${num(hi)} ${F}, at the mouth of a long ${thing}, ${a} ${unit} wide. Which wave runs through to the far end?`,
            right: { ...text(`Only the one of ${num(hi)} ${F}`), why: `The limit is ${num(limit)} ${F}. ${num(hi)} lies above it and ${num(lo)} below.` },
            wrong: [
              { ...text(`Only the one of ${num(lo)} ${F}`), why: `That is the longer wave, ${num(c / (lo * scale) / (unit === "cm" ? 0.01 : 1))} ${unit}. Half of it does not fit into ${a} ${unit}.`, mistake: "long-waves-pass" },
              { ...text("Neither of them"), why: `You asked for a whole wave to fit into ${a} ${unit}. Half a wave is enough, so the limit is ${num(limit)} ${F} and not ${num(2 * limit)}.`, mistake: "half-or-whole", work: [`${num(c)} / ${num(meters)} = ${num(2 * limit * scale)}`, `Both lie below ${num(2 * limit)} ${F}`] },
              { ...text("Both, if the transmitters are strong enough"), why: "Below the limit the field falls by the same share with each piece of the way, however strong it is at the mouth.", mistake: "too-weak" },
            ],
            solution: [`The longest wave that runs is twice the width, ${num(2 * a)} ${unit}.`, `Its frequency is ${num(c)} / ${num(2 * meters)} = ${num(limit * scale)}, which is ${num(limit)} ${F}.`, `${num(lo)} ${F} is below that, so this wave only fades near the mouth. ${num(hi)} ${F} is above, and it runs.`],
            sense: `In lengths: the waves are ${num(c / (lo * scale) / (unit === "cm" ? 0.01 : 1))} ${unit} and ${num(c / (hi * scale) / (unit === "cm" ? 0.01 : 1))} ${unit} long, and only what is shorter than ${num(2 * a)} ${unit} gets in.`,
            // Walk across from one wall with the bend of each wave: does the field come back to zero before the other wall?
            proof: () => {
              const fits = (f: number) => { const K = (2 * PI * f * scale) / c, h = meters / 4000; let y = 0, s = 1; for (let i = 0; i < 4000; i++) { s -= K * K * y * h; y += s * h; if (y < 0) return true; } return false; };
              return fits(hi) && !fits(lo) ? `Only the one of ${num(hi)} ${F}` : "wrong";
            },
          };
        }
        const b = round(small * r.pick([0.3, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8]), 2), first = 15 / small, full = 30 / small, side = 15 / b, next = Math.min(full, side), byHeight = side < full, even = Math.abs(side - full) < 0.06 * full;
        return {
          question: `A pipe is ${small} cm wide and ${num(b)} cm high. Up to which frequency can only a single pattern run in it? In a billionth of a second light goes 30 cm.`,
          right: { value: next, why: even ? `A full sine across and half a sine from floor to ceiling come in close together, the first of them at ${num(next)} GHz.` : `The next pattern is ${byHeight ? "half a sine from floor to ceiling" : "a full sine across"}, and it comes in at ${num(next)} GHz.` },
          wrong: [
            { value: first, why: "That is where the first pattern begins. Asked is where the second one joins it.", mistake: "stopped-early", work: [`30 / (2 × ${small}) = ${num(first)} GHz`] },
            ...(even ? [] : [{ value: byHeight ? full : side, why: byHeight ? "The full sine across comes in there. But in this pipe the height is more than half the width, and the pattern turned on its side gets in earlier." : "That is the pattern turned on its side. This pipe is low, so the full sine across gets in earlier.", mistake: byHeight ? "part-left-out" : "wrong-side", work: [byHeight ? `30 / ${small} = ${num(full)} GHz` : `30 / (2 × ${num(b)}) = ${num(side)} GHz`] }]),
            { value: 30 / b, why: "You fitted a whole wave into the height. That is already the second pattern in this direction.", mistake: "half-or-whole", work: [`30 / ${num(b)} = ${num(30 / b)} GHz`] },
          ],
          typed: { unit: "GHz", hint: "Two patterns can come next: a full sine across, m = 2, or half a sine up, n = 1. Which one needs less?" },
          solution: [`First pattern, one hump across: 30 / (2 × ${small}) = ${num(first)} GHz.`, `Two humps across need twice that: 30 / ${small} = ${num(full)} GHz.`, `One hump from floor to ceiling: 30 / (2 × ${num(b)}) = ${num(side)} GHz.`, `${even ? "Here the two lie close together" : "The lower of the two decides"}: only one pattern runs from ${num(first)} up to ${num(next)} GHz.`],
          sense: byHeight && !even ? "A higher pipe would leave still less room between the first pattern and the second. That is why most pipes are twice as wide as high." : "A pipe twice as wide as high leaves the widest range for one pattern, with the most room for power.",
          proof: () => { let f = first * 1.001; const across = (30 * bendAcross(small, 2)) / (2 * PI), up = (30 * bendAcross(b)) / (2 * PI); while (f < across && f < up) f += first / 2000; return f; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const b = round(small * r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 1]), 2), [m, n] = r.pick([[1, 1], [1, 1], [2, 1], [1, 2]] as const), f = 15 * Math.hypot(m / small, n / b);
        const say = (k: number) => (k === 1 ? "one hump" : "two humps");
        return {
          question: `A pipe is ${small} cm wide and ${num(b)} cm high. Above what frequency does the pattern run that has ${say(m)} from side to side and ${say(n)} from floor to ceiling? In a billionth of a second light goes 30 cm.`,
          right: { value: f, why: `The two bends add as squares: 15 × √((${m}/${small})² + (${n}/${num(b)})²) = ${num(f)} GHz.` },
          wrong: [
            { value: 15 * (m / small + n / b), why: "You added the two limits. The bends add as squares, like the sides of a right triangle.", mistake: "left-out-squares", work: [`15 × ${m}/${small} + 15 × ${n}/${num(b)} = ${mid((15 * m) / small)} + ${mid((15 * n) / b)} = ${num(15 * (m / small + n / b))} GHz`] },
            { value: (15 * m) / small, why: "That would do if the field were the same from floor to ceiling. This pattern must also bend that way.", mistake: "part-left-out", work: [`15 × ${m}/${small} = ${num((15 * m) / small)} GHz`] },
            { value: (15 * n) / b, why: "That is only the bend from floor to ceiling. The one from side to side is missing.", mistake: "part-left-out", work: [`15 × ${n}/${num(b)} = ${num((15 * n) / b)} GHz`] },
            { value: 30 * Math.hypot(m / small, n / b), why: "You took a whole wave for each hump. One hump is half a wave.", mistake: "half-or-whole", work: [`30 × √((${m}/${small})² + (${n}/${num(b)})²) = ${num(30 * Math.hypot(m / small, n / b))} GHz`] },
          ],
          typed: { unit: "GHz", hint: "f = (c/2) √((m/a)² + (n/b)²), and c/2 is 15 when you use cm and GHz." },
          solution: [`With cm and GHz, c/2 is 15.`, `From side to side: 15 × ${m}/${small} = ${mid((15 * m) / small)} GHz. From floor to ceiling: 15 × ${n}/${num(b)} = ${mid((15 * n) / b)} GHz.`, `These two are at a right angle to each other, so they add as squares: √(${mid((15 * m) / small)}² + ${mid((15 * n) / b)}²) = ${num(f)} GHz.`],
          sense: "It is above each of the two and below their sum, as the long side of a right triangle must be.",
          proof: () => (30 / (2 * PI)) * Math.hypot(bendAcross(small, m), bendAcross(b, n)),
        };
      }
      if (kind === 2) {
        const b = round(small * r.pick([0.4, 0.45, 0.5, 0.6, 0.75, 1]), 2), f = round((15 / small) * r.pick([1.7, 1.9, 2.2, 2.4, 2.6, 2.8]), 2), at = (m: number, n: number) => 15 * Math.hypot(m / small, n / b);
        const list = Array.from({ length: 25 }, (_, i) => [i % 5, Math.floor(i / 5)] as const).filter(([m, n]) => m + n > 0).map(([m, n]) => ({ m, n, f: at(m, n) })).toSorted((x, y) => x.f - y.f), runs = list.filter((p) => p.f < f), plain = list.filter((p) => 15 * (p.m / small + p.n / b) < f).length;
        if (list.some((p) => Math.abs(p.f / f - 1) < 0.02) || runs.length < 2 || runs.length > 6) return null;
        return {
          question: `You send ${num(f)} GHz into a pipe ${small} cm wide and ${num(b)} cm high. Count only the first family, where the electric field lies fully across the pipe. How many patterns (m, n) can run at once? In a billionth of a second light goes 30 cm.`,
          right: { value: runs.length, why: `These have their limit below ${num(f)} GHz: ${runs.map((p) => `(${p.m}, ${p.n}) at ${num(p.f)}`).join(", ")}.` },
          wrong: [
            { value: runs.length + 1, why: "You counted (0, 0) as well. A field that is the same everywhere is not zero at the walls it runs along.", mistake: "metal-rule", work: ["(0, 0) would have the limit 0"] },
            { value: runs.filter((p) => p.n === 0).length, why: "You counted only the patterns with humps from side to side. Turned on its side, a pattern fits between floor and ceiling too.", mistake: "part-left-out", work: [runs.filter((p) => p.n === 0).map((p) => `(${p.m}, 0)`).join(", ")] },
            ...(plain < runs.length ? [{ value: plain, why: "You added the two bends plainly for the mixed patterns. As squares they make less, so more patterns get in.", mistake: "left-out-squares", work: ["m/a + n/b instead of the root of the squares"] }] : []),
            { value: runs.filter((p) => p.m && p.n).length, why: "You asked for humps in both directions. That holds for the second family. In the first one of the two numbers may be 0.", mistake: "metal-rule", work: ["m and n both at least 1"] },
          ].filter((w) => w.value > 0),
          typed: { unit: "patterns", hint: "Work out (c/2) √((m/a)² + (n/b)²) for (1, 0), (2, 0), (0, 1), (1, 1) and so on. With cm and GHz, c/2 is 15." },
          solution: [`The limit of each pattern is 15 × √((m/${small})² + (n/${num(b)})²) GHz.`, `In order: ${list.slice(0, runs.length + 1).map((p) => `(${p.m}, ${p.n}) ${num(p.f)}`).join(", ")} GHz.`, `Below ${num(f)} GHz lie the first ${runs.length}. The next one is too high.`],
          sense: "So this frequency would be a poor choice for sending signals. Each pattern runs at its own speed, and they would blur each other.",
          // Count the corners of a grid that lie inside a circle, with the bends found by walking across.
          proof: () => { const most = (2 * PI * f) / 30, X = [1, 2, 3, 4].map((m) => bendAcross(small, m)), Y = [1, 2, 3, 4].map((n) => bendAcross(b, n)); let count = 0; for (const x of [0, ...X]) for (const y of [0, ...Y]) if (x + y > 0 && x * x + y * y < most * most) count++; return count; },
        };
      }
      const [fill, k, s] = r.pick([["Teflon foam", 1.44, 1.2], ["a light plastic", 1.96, 1.4], ["solid plastic", 2.25, 1.5], ["quartz", 3.8, 1.95], ["a ceramic", 9, 3]] as const), empty = 15 / small, f0 = empty / s;
      return {
        question: `A pipe ${small} cm wide is filled with ${fill}, in which light waves run at c/${num(s)}. What is the lowest frequency that can run through it now? In a billionth of a second light goes 30 cm in the open.`,
        right: { value: f0, why: `The longest wave that fits is still ${num(2 * small)} cm, but in this filling waves of that length pass only ${num(30 / s)} / ${num(2 * small)} = ${num(f0)} billion times a second.` },
        wrong: [
          { value: empty, why: "That is the empty pipe. In the filling the same frequency has a shorter wave, so lower frequencies fit.", mistake: "as-in-the-open", work: [`30 / ${num(2 * small)} = ${num(empty)} GHz`] },
          { value: empty * s, why: "You raised the limit. But a slower wave is shorter at the same frequency, and shorter waves get in more easily.", mistake: "upside-down", work: [`${num(empty)} × ${num(s)} = ${num(empty * s)} GHz`] },
          { value: 30 / s / small, why: "You fitted a whole wave between the walls. Half a wave is enough.", mistake: "half-or-whole", work: [`${num(30 / s)} / ${small} = ${num(30 / s / small)} GHz`] },
          { value: empty / k, why: `You divided by the square of ${num(s)}. The wave is slower by ${num(s)}, once.`, mistake: "left-out-squares", work: [`${num(empty)} / ${k} = ${num(empty / k)} GHz`] },
        ],
        typed: { unit: "GHz", hint: "The walls still ask for half a wave across. How fast do waves run in the filling?" },
        solution: [`The walls have not changed. Half a wave must fit into ${small} cm, so the longest wave in there is ${num(2 * small)} cm.`, `In the filling waves run slower: 30 / ${num(s)} = ${num(30 / s)} cm in a billionth of a second.`, `So the lowest frequency is ${num(30 / s)} / ${num(2 * small)} = ${num(f0)} GHz.`],
        sense: `The filled pipe does what an empty one ${num(small * s)} cm wide would do. That is how pipes are made small enough to fit into tight places.`,
        proof: () => ((30 / s) * bendAcross(small)) / (2 * PI),
      };
    },
  },
  {
    id: "fades", name: "Fading below the limit",
    spot: "A wave is too long for the pipe, a hole or a tunnel, and you are asked how much of it is left farther in, or how deep the opening must be.",
    teach: [
      "Stretch a long strip of rubber between two rails, 10 cm apart, and glue both edges down. Press a finger into one end. The dent reaches only a little way along the strip, about as far as the strip is wide. The rails hold it down everywhere. A field below its limit is held down by the side walls in just the same way.",
      "How does it fade? Cut the pipe in your mind into equal pieces. The second piece looks exactly like the first one, only that it begins with less. So it must do the same to what it gets: the same share is lost again, and again in the third. Equal pieces, equal factors. Far below the limit the factor is 23 for each width a.",
      "So after two widths the field is 23 × 23 = 529 times weaker, after three 12,167 times. Energy goes with the square and falls much faster still.",
      "Nearer to the limit the field swings more quickly, and that helps it to hold itself up. Then e^(−q z) with q = √((π/a)² − (ω/c)²) falls more slowly. At the limit q is zero, and the field does not fade any more. Nowhere is energy eaten up. It goes back out through the mouth.",
    ],
    see: {
      demo: { plot: "guidewave" },
      guess: "The pipe is 3 cm wide, so its limit is 5 GHz. At 4 GHz the field falls to 37% in 1.6 cm. Will it reach in farther if you go up to 4.75 GHz, or less far? And how far does it get at 2 GHz?",
      saw: "At 4.75 GHz it reaches nearly twice as far, 3.1 cm. At 2 GHz it gets only 1.0 cm. Still lower frequencies would change hardly anything: far below the limit the width alone decides, and 3 cm divided by π is just under 1 cm.",
    },
    plan: [
      "Make sure that the wave is below the limit: longer than twice the width.",
      "Find the factor for one step: 23 for each width far below the limit, otherwise e^(−q z).",
      "Multiply once for each step. Never add.",
      "Field or energy? For energy square the result.",
    ],
    say: {
      ask: "The door of a microwave oven is full of little holes. Why can you see the food, but the microwaves do not come out?",
      points: ["Each hole is a short, narrow pipe", "Light waves are much smaller than the hole, so they fit", "The oven's waves are 12 cm long and far below the limit of the hole", "The field fades by a large factor within the thickness of the sheet"],
      model: "Each hole is a tiny pipe. Light waves are thousands of times smaller than the hole, so they pass. The waves of the oven are 12 cm long, and half of one would have to fit into a hole of a millimeter or two. So they cannot run in it. Their field only reaches in a little way and gets many times weaker with every hole width. What does not get through turns back into the oven.",
    },
    step: "The i goes, and the wave fades",
    before: { lesson: "transients", what: "how something dies away by the same factor in equal steps" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [part, F] = r.pick([["half", 2], ["a third", 3], ["a quarter", 4], ["a fifth", 5], ["a tenth", 10]] as const), n = r.pick([2, 3, 4, 5]), piece = r.pick([1, 2, 5]), E0 = r.pick([200, 400, 500, 800, 1000, 2000, 3000, 6000]), left = E0 / F ** n;
        if (left < 0.05) return null;
        return {
          question: `A wave is too long for a pipe. At the mouth its field is ${num(E0)} volts per meter, and ${piece} cm farther in only ${part} of it is left. How strong is it ${piece * n} cm from the mouth?`,
          right: { value: left, why: `${piece * n} cm are ${n} such pieces, and each leaves ${part} of what comes: ${num(E0)} / ${num(F ** n)} = ${num(left)}.` },
          wrong: [
            { value: E0 / (F * n), why: `You multiplied the ${F} by the number of pieces. But every piece takes its share of what is still there.`, mistake: "even-steps", work: [`${n} × ${F} = ${n * F}`, `${num(E0)} / ${n * F} = ${num(E0 / (F * n))}`] },
            { value: E0 / F, why: `That is what is left after the first ${piece} cm.`, mistake: "stopped-early", work: [`${num(E0)} / ${F} = ${num(E0 / F)}`] },
            { value: E0 / F ** (2 * n), why: "You squared at the end. That is right for the energy, but here the field itself is asked for.", mistake: "left-out-squares", work: [`${F} to the power ${2 * n} instead of ${n}`] },
          ],
          typed: { unit: "V/m", hint: `How many pieces of ${piece} cm is that? Each one leaves ${part}.` },
          solution: [`${piece * n} cm are ${n} pieces of ${piece} cm.`, `Each piece looks like the one before, so each leaves ${part}: ${num(E0)}, ${Array.from({ length: n }, (_, i) => num(E0 / F ** (i + 1))).join(", ")}.`, `So ${num(left)} V/m are left.`],
          sense: "It never becomes exactly zero, and it never becomes negative. With equal amounts taken away it would do both.",
          proof: () => { const q = solve((x) => exp(-x) - 1 / F, 0, 5); let E = E0; for (let i = 0; i < 4000 * n; i++) E *= 1 - q / 4000; return E; },
        };
      }
      if (level === 2) {
        const [thing, wide, what] = r.pick([["A thick metal grid in the window of a laboratory oven has square holes 1.5 mm wide", 1.5, "the 12 cm waves of the oven"], ["A thick metal grid in front of a food heater has square holes 2 mm wide", 2, "its 12 cm waves"], ["The wall of a shielded laboratory has square air holes 5 mm wide", 5, "the 30 cm waves of a phone"], ["The steel wall of a scanner room has square air holes 8 mm wide", 8, "radio waves 5 m long"], ["A glass fiber leaves a shielded box through a square metal tube 4 mm wide", 4, "the 12 cm waves outside"], ["The air grille of a steel cabinet is a block of metal with square holes 10 mm wide", 10, "radio waves 3 m long"], ["The metal case of a receiver has square air holes 3 mm wide", 3, "the 20 cm waves of a transmitter"], ["The thick metal lid of a test box has square holes 6 mm wide", 6, "the 75 cm waves of a pager"]] as const), energy = r.chance(0.5), n = r.pick(energy ? [1, 2, 3] : [2, 3]), deep = wide * n, tube = thing.includes("tube"), long = tube ? "long" : "deep";
        /** What a slice of 1/4000 of a width takes away, so that a whole width leaves a 23rd. */
        const slice = solve((x) => 1 / 23 - (1 - x) ** 4000, 0, 0.01);
        if (r.chance(0.5)) {
          const weak = energy ? 23 ** (2 * n) : 23 ** n;
          return {
            question: `${thing}${tube ? "." : ","} ${tube ? "The tube is" : "and"} ${n === 1 ? `just as ${long}` : `${num(deep)} mm ${long}`}. How many times weaker ${energy ? "is the energy density" : "is the field"} of ${what} at the far end of ${tube ? "the tube" : "a hole"}? Far below the limit the field falls 23 times for each width.`,
            right: { value: weak, why: `${num(deep)} mm are ${n} width${n === 1 ? "" : "s"}, so the field falls ${num(23 ** n)} times${energy ? `, and the energy by the square of that, ${num(weak)}` : ""}.` },
            wrong: [
              { value: energy ? 23 ** n : 23 ** (2 * n), why: energy ? "That is for the field. Energy goes with the square of it." : "You squared it. That is for the energy, and here the field is asked for.", mistake: "left-out-squares", work: [energy ? `23 to the power ${n} = ${num(23 ** n)}` : `23 to the power ${2 * n} = ${num(23 ** (2 * n))}`] },
              { value: 23 * n * (energy ? 2 : 1), why: `You added the steps up. Each width divides again by 23.`, mistake: "even-steps", work: [energy ? `${n} × 23 × 2 = ${46 * n}` : `${n} × 23 = ${23 * n}`] },
              { value: 23 * deep, why: "The 23 belongs to one width of the hole, not to one millimeter. You left out how wide the hole is.", mistake: "part-left-out", work: [`23 × ${num(deep)} = ${num(23 * deep)}`] },
            ],
            typed: { unit: "times", hint: `How many widths ${long} is it? And ${energy ? "energy goes with the square of the field" : "each width multiplies"}.` },
            solution: [`Each opening is a tiny pipe, far too narrow for ${what}. So the field only fades in it.`, `The ${tube ? "length" : "depth"} is ${num(deep)} / ${wide} = ${n} width${n === 1 ? "" : "s"}. The field falls by 23 for each${n === 1 ? "" : `: ${Array(n).fill("23").join(" × ")} = ${num(23 ** n)}`}.`, energy ? `Energy goes with the square: ${num(23 ** n)}² = ${num(weak)}.` : `So the field is ${num(weak)} times weaker at the far end.`],
            sense: "Light gets through such holes easily, for its waves are thousands of times shorter than the hole is wide.",
            proof: () => { let E = 1; for (let i = 0; i < 4000 * n; i++) E *= 1 - slice; return energy ? 1 / (E * E) : 1 / E; },
          };
        }
        const goal = round(23 ** (energy ? 2 * n : n), 2);
        return {
          question: `${thing}. How ${long} must ${tube ? "the tube" : "the holes"} be, so that ${what} come out with ${energy ? "their energy" : "their field"} about ${num(goal)} times weaker? Far below the limit the field falls 23 times for each width.`,
          right: { value: deep, why: `${energy ? `The energy falls 23² = 529 times for each width` : "The field falls 23 times for each width"}, so ${n} width${n === 1 ? " is" : "s are"} needed: ${n} × ${wide} = ${num(deep)} mm.` },
          wrong: [
            { value: (wide * goal) / (energy ? 529 : 23), why: "You let it fall by the same amount in every width. It falls by the same factor, so a few widths are enough.", mistake: "even-steps", work: [`${num(goal)} / ${energy ? 529 : 23} × ${wide} = ${num((wide * goal) / (energy ? 529 : 23))} mm`] },
            { value: energy ? 2 * deep : deep / 2, why: energy ? `You used 23 for each width. That is for the field, and the energy falls by its square, 529.` : "You used 529 for each width. That is for the energy, and the field falls only 23 times.", mistake: "left-out-squares", work: [`${num(energy ? 2 * n : n / 2)} × ${wide} = ${num(energy ? 2 * deep : deep / 2)} mm`] },
            { value: n, why: `That is the number of widths. Each is ${wide} mm.`, mistake: "stopped-early", work: [`${n} width${n === 1 ? "" : "s"}`] },
          ],
          typed: { unit: "mm", hint: energy ? "By what factor does the energy fall in one width, when the field falls 23 times?" : "23 × 23 = 529 and 23 × 23 × 23 = 12,167." },
          solution: [`Each opening is a narrow pipe, far below its limit for ${what}. The field falls 23 times for each width.`, energy ? `Energy goes with the square, so it falls 23 × 23 = 529 times for each width.${n > 1 ? " Two widths make 529 × 529 = 279,841." : ""}${n > 2 ? " A third one makes 529 times that." : ""}` : `One width gives 23, two give 529, three give 12,167.`, `For ${num(goal)} times you need ${n} width${n === 1 ? "" : "s"}: ${n} × ${wide} = ${num(deep)} mm.`],
          sense: "So a honeycomb of metal lets air in and keeps radio waves out. Rooms for sensitive measurements are aired in this way.",
          proof: () => { let E = 1, z = 0; while ((energy ? E * E : E) > 1 / goal) { E *= 1 - slice; z += wide / 4000; } return z; },
        };
      }
      const a = r.pick([2, 2.3, 3, 4, 5, 6, 8]), limit = 15 / a, [part, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.7, 0.714], [0.9, 0.436], [0.5, 0.866], [0.85, 0.527]] as const), f = round(limit * part), q = (PI / a) * sqrt(1 - (f / limit) ** 2);
      const kind = r.int(1, 2);
      if (kind === 1) {
        const z = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), weak = exp(q * z);
        if (weak > 5000 || weak < 1.5) return null;
        return {
          question: `A pipe ${a} cm wide has its limit at ${mid(limit)} GHz. You send ${num(f)} GHz against it. How many times weaker is the field ${z} cm from the mouth? (e = 2.718)`,
          right: { value: weak, why: `Here ω/ω₀ is ${mid(f / limit)}, so q = (π/a) √(1 − ${mid(f / limit)}²) = ${mid(q)} for each cm, and e to the power ${mid(q * z)} is ${num(weak)}.` },
          wrong: [
            { value: exp((PI * z) / a), why: "That is the rule for far below the limit. This frequency is not far below, and its own swinging helps the field to reach in farther.", mistake: "part-left-out", work: [`q = π/a = ${mid(PI / a)}`, `e to the power ${mid((PI * z) / a)} = ${num(exp((PI * z) / a))}`] },
            { value: exp((PI * z * sqrt(1 - f / limit)) / a), why: "Under the root both parts are squares. You took the ratio of the frequencies plainly.", mistake: "left-out-squares", work: [`q = π/${a} × √(1 − ${mid(f / limit)}) = ${mid((PI / a) * sqrt(1 - f / limit))}`, `e to the power ${mid((PI * z * sqrt(1 - f / limit)) / a)} = ${num(exp((PI * z * sqrt(1 - f / limit)) / a))}`] },
            { value: 1 + q * z, why: "You let it fall evenly. Equal pieces bring equal factors, and that needs a power of e.", mistake: "even-steps", work: [`1 + ${mid(q * z)} = ${num(1 + q * z)}`] },
            { value: q * z, why: "That is the power of e, not yet the factor.", mistake: "stopped-early", work: [`${mid(q)} × ${z} = ${num(q * z)}`] },
          ],
          typed: { unit: "times", hint: "q² = (π/a)² − (ω/c)². Take π/a out, and what is left is √(1 − (f/f₀)²)." },
          solution: [`Below the limit the field falls as e^(−q z), with q² = (π/a)² − ω²/c².`, `Take π/a out of the root: q = (π/a) √(1 − (f/f₀)²), and f/f₀ = ${num(f)} / ${mid(limit)} = ${mid(f / limit)}.`, `The root is ${mid(sqrt(1 - (f / limit) ** 2))}, and π/${a} = ${mid(PI / a)}, so q = ${mid(q)} for each cm.`, `After ${z} cm: q z = ${mid(q)} × ${z} = ${mid(q * z)}, and e to that power is ${num(weak)}.`],
          sense: `Far below the limit it would be ${num(exp((PI * z) / a))} times. Nearer to the limit a pipe is a poorer barrier.`,
          proof: () => { const K = bendAcross(a), kk = (2 * PI * f) / 30, qq = solve((x) => x * x + kk * kk - K * K, 0, K), steps = 20000; let E = 1; for (let i = 0; i < steps; i++) E *= 1 - (qq * z) / steps; return 1 / E; },
        };
      }
      const goal = r.pick([10, 100, 1000]), ln = { 10: 2.303, 100: 4.605, 1000: 6.908 }[goal]!, z = ln / q;
      return {
        question: `A box is to get an air pipe ${a} cm wide, with its limit at ${mid(limit)} GHz. A transmitter outside works at ${num(f)} GHz. How long must the pipe be, so that the field at its inner end is ${num(goal)} times weaker? (The natural logarithm of ${num(goal)} is ${ln}.)`,
        right: { value: z, why: `q = ${mid(q)} for each cm, and q z must be ${ln}, so z = ${ln} / ${mid(q)} = ${num(z)} cm.` },
        wrong: [
          { value: (ln * a) / PI, why: "You used q = π/a. That holds far below the limit. Here the field reaches in farther, and this pipe would be too short.", mistake: "part-left-out", work: [`q = π/${a} = ${mid(PI / a)}`, `${ln} / ${mid(PI / a)} = ${num((ln * a) / PI)} cm`] },
          { value: (ln * a) / PI / sqrt(1 - f / limit), why: "Under the root both frequencies stand as squares. You took their ratio plainly.", mistake: "left-out-squares", work: [`q = π/${a} × √(1 − ${mid(f / limit)}) = ${mid((PI / a) * sqrt(1 - f / limit))}`, `${ln} / ${mid((PI / a) * sqrt(1 - f / limit))} = ${num((ln * a) / PI / sqrt(1 - f / limit))} cm`] },
          { value: goal / q, why: `You divided ${num(goal)} itself by q. The field falls by factors, so it is the logarithm that counts the steps.`, mistake: "even-steps", work: [`${num(goal)} / ${mid(q)} = ${num(goal / q)} cm`] },
          { value: ln * q, why: "You multiplied by q. The faster the field falls, the shorter the pipe may be.", mistake: "upside-down", work: [`${ln} × ${mid(q)} = ${num(ln * q)}`] },
        ],
        typed: { unit: "cm", hint: "First q = (π/a) √(1 − (f/f₀)²). Then e^(q z) must be the factor you want." },
        solution: [`f/f₀ = ${num(f)} / ${mid(limit)} = ${mid(f / limit)}, so the root √(1 − (f/f₀)²) is ${mid(sqrt(1 - (f / limit) ** 2))}.`, `q = π/${a} × ${mid(sqrt(1 - (f / limit) ** 2))} = ${mid(q)} for each cm.`, `e^(q z) must be ${num(goal)}, so q z = ${ln}.`, `z = ${ln} / ${mid(q)} = ${num(z)} cm.`],
        sense: `The pipe is ${a} cm wide and ${num(z)} cm long. ${root < 0.5 ? "So near to the limit a pipe must be long to keep a field out." : "A short piece of pipe is enough, though air streams through it freely."}`,
        proof: () => { const K = bendAcross(a), kk = (2 * PI * f) / 30, qq = solve((x) => x * x + kk * kk - K * K, 0, K), h = 1 / (qq * 5000); let E = 1, at = 0; while (E > 1 / goal) { E *= 1 - qq * h + (qq * h) ** 2 / 2; at += h; } return at; },
      };
    },
  },
  {
    id: "two-speeds", name: "Zigzag: the crests and the signal",
    spot: "Something runs through a pipe above its limit, and you are asked how fast the crests or a signal go, at what angle the wave zigzags, or when a pulse arrives.",
    teach: [
      "Walk a dog along a path. You go straight on, and the dog runs from one edge to the other and back, always at full speed. For every 5 m the dog runs, the two of you get ahead by 4 m. So you walk at 4/5 of the dog's speed. In the pipe light is the dog, always at c, and the signal is what gets ahead: c cos θ.",
      "Now lay a ruler on the table so that it crosses the edge at a slant, and push it slowly sideways, at a right angle to itself. Watch the point where it crosses the edge. It runs along faster than the ruler moves. That is how the slanting crests touch the wall: c/cos θ. No thing moves at this speed, only a crossing point.",
      "The same cosine, once multiplied and once divided. So the two speeds always multiply to c², and one is above c whenever the other is below.",
      "How steep is the zigzag? sin θ is the limit divided by the frequency. Just above the limit the wave runs almost straight across, and the signal crawls. Far above, it runs almost straight ahead, and both speeds are nearly c.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "This curve belongs to a particle with a mass, and a pipe has exactly the same one, with the limit in the place of the mass. At momentum 1 the ripples go at 1.41 and the lump at 0.71 times light speed. What will the two do when you move the momentum down to 0.2, close to the bottom of the curve?",
      saw: "The ripples race at 5.10 times light speed, and the lump crawls at 0.20. Multiply any pair you find, and apart from the rounding you get 1. The lump is the signal, and the bottom of the curve is the limit of the pipe.",
    },
    plan: [
      "Find the limit c/(2a), and divide it by the frequency. That is sin θ.",
      "Find the root √(1 − sin² θ), which is cos θ.",
      "Signal and energy: c times the root. Crests: c divided by the root.",
      "For a time, divide the length by the speed of the signal.",
      "Check: the signal must stay below c.",
    ],
    say: {
      ask: "In a pipe the crests run faster than light. Why can I not use that to get a message to you sooner?",
      points: ["A steady wave tells nothing", "A message is a change, a bump in the wave", "The bump moves at c times the root, less than c", "The crests are only the crossing point of slanting waves with the wall"],
      model: "A wave that goes on evenly tells you nothing, for you know in advance what comes next. To say something you have to change it, and make a bump. The bump travels with the energy, and the energy zigzags at the speed of light, so it gets ahead more slowly than c. The fast crests run through the bump and vanish at its front. Nothing arrives early.",
    },
    step: "Two speeds",
    before: { lesson: "beats", what: "why a lump of waves moves at another speed than its ripples" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const s = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
        const kind = r.int(1, 3);
        if (kind === 1) return {
          question: `In a pipe a signal goes at ${s} of the speed of light. How fast do the crests of this wave go, as a multiple of c?`,
          right: { value: 1 / s, why: `The two speeds multiply to c², so the crests go at 1 / ${s} = ${num(1 / s)} c.` },
          wrong: [
            { value: s, why: "That is the signal again. In a pipe the crests have a speed of their own, above c.", mistake: "crests-or-signal" },
            { value: 2 - s, why: "You put the crests as far above c as the signal is below it. The two do not add up to 2, they multiply to 1.", mistake: "even-steps", work: [`1 − ${s} = ${num(1 - s)}`, `1 + ${num(1 - s)} = ${num(2 - s)}`] },
            { value: 1, why: "Only in the open do the crests go at c.", mistake: "as-in-the-open" },
          ],
          typed: { unit: "c", hint: "One speed is c times a root, the other is c divided by the same root." },
          solution: [`The signal goes at c times the root, so the root is ${s}.`, `The crests go at c divided by it: 1 / ${s} = ${num(1 / s)} c.`],
          sense: "Above 1, as it must be. Nothing is carried along at this speed.",
          // The crest goes on by 1. How far must the point on the wall go, so that its own way at the slant is 1?
          proof: () => { const t = solve((x) => s - cos(x), 0, PI / 2); return solve((z) => z * cos(t) - 1, 0, 50); },
        };
        if (kind === 2) {
          const v = round(1 / s);
          return {
            question: `Someone measures how far apart the crests in a pipe are, multiplies by the frequency, and finds ${v} times the speed of light. How fast does the energy move, as a share of c?`,
            right: { value: 1 / v, why: `Energy goes with the signal, and the two speeds multiply to c²: 1 / ${v} = ${num(1 / v)}.` },
            wrong: [
              { value: v, why: "Crest distance times frequency is the speed of the crests. They carry no energy.", mistake: "crests-or-signal", work: [`${v} c`] },
              { value: 1, why: "All of the light does run at c, but on a zigzag. Along the pipe the energy gets ahead more slowly.", mistake: "as-in-the-open" },
              ...(v < 1.9 ? [{ value: 2 - v, why: "You put it as far below c as the crests are above it. But the two speeds multiply to c².", mistake: "even-steps", work: [`1 − ${num(v - 1)} = ${num(2 - v)}`] }] : [{ value: 1 / (v * v), why: "You divided twice. That is how the energy compares with the crests. The question compares it with c, and for that you divide once.", mistake: "left-out-squares", work: [`1 / ${v}² = ${num(1 / (v * v))}`] }]),
            ],
            typed: { unit: "c", hint: "Whose speed did they measure? And what do the two speeds make when you multiply them?" },
            solution: ["Crest distance times frequency gives the speed of the crests, c divided by the root.", "The energy goes with the signal, at c times the root.", `So the root is 1 / ${v} = ${num(1 / v)}, and the energy moves at ${num(1 / v)} c.`],
            sense: "Below 1. An energy that outran light would be a sign of a mistake.",
            proof: () => cos(solve((x) => 1 / cos(x) - v, 0, 1.55)),
          };
        }
        const [ahead, side, way] = r.pick([[4, 3, 5], [12, 5, 13], [3, 4, 5], [5, 12, 13], [15, 8, 17], [8, 15, 17], [24, 7, 25], [7, 24, 25], [21, 20, 29], [20, 21, 29]] as const), signal = r.chance(0.5);
        return {
          question: `In a pipe the light zigzags so that ${way} m of its way bring it ${ahead} m ahead along the pipe and ${side} m across it. How fast ${signal ? "does a signal get ahead" : "do the crests run along the wall"}, as a multiple of c?`,
          right: { value: signal ? ahead / way : way / ahead, why: signal ? `The light goes ${way} m at c and gets ahead by ${ahead}: ${ahead}/${way} = ${num(ahead / way)}.` : `The cosine is ${ahead}/${way}, and along the wall the crests go at c divided by it: ${way}/${ahead} = ${num(way / ahead)}.` },
          wrong: [
            { value: signal ? way / ahead : ahead / way, why: signal ? "That is the speed of the crests along the wall. A signal cannot be faster than light." : "That is how fast the light itself gets ahead, and with it a signal. The slanting crests sweep along faster than c.", mistake: "crests-or-signal", work: [signal ? `${way}/${ahead} = ${num(way / ahead)}` : `${ahead}/${way} = ${num(ahead / way)}`] },
            { value: side / way, why: "You took the way across the pipe. It is the way along the pipe that counts.", mistake: "upside-down", work: [`${side}/${way} = ${num(side / way)}`] },
            { value: 1, why: "The light runs at c, but not straight ahead.", mistake: "as-in-the-open" },
          ],
          typed: { unit: "c", hint: signal ? "How far ahead does the light get while it goes its slanting way?" : "The crests stand at a right angle to the slanting way. Does the point where they touch the wall run faster or slower than the crest?" },
          solution: signal ? [`While the light goes ${way} m on its slanting way, it gets ahead by ${ahead} m.`, `It moves at c on its way, so ahead it goes at ${ahead}/${way} = ${num(ahead / way)} of c.`] : [`The slant has cos θ = ${ahead}/${way}.`, "A crest moves at c, at a right angle to itself. The point where it touches the wall must go farther in the same time.", `It runs at c divided by the cosine: ${way}/${ahead} = ${num(way / ahead)} c.`],
          sense: signal ? "The steeper the zigzag, the slower a signal gets ahead." : `And a signal goes at ${num(ahead / way)} c. The two multiply to 1.`,
          proof: () => { const th = Math.atan2(side, ahead); return signal ? cos(th) : solve((z) => z * cos(th) - 1, 0, 100); },
        };
      }
      const a = r.pick([1.6, 2, 2.3, 2.5, 3, 4, 5, 7.2]), limit = 15 / a, over = r.pick([1.05, 1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 5 / 3, 1.8, 2, 2.6]), f = round(limit * over), sine = limit / f, root = rootOf(limit, f);
      if (level === 2) {
        const kind = r.int(1, 3);
        const start = [`The limit of the pipe: 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `The limit divided by the frequency: ${mid(limit)} / ${num(f)} = ${mid(sine)}.`], root1 = `The root: √(1 − ${mid(sine)}²) = ${mid(root)}.`;
        if (kind === 1) return {
          question: `You send ${num(f)} GHz through a pipe ${a} cm wide. At what share of the speed of light does a signal go through it? In a billionth of a second light goes 30 cm.`,
          right: { value: root, why: `The limit is ${mid(limit)} GHz, and √(1 − (${mid(limit)}/${num(f)})²) = ${num(root)}.` },
          wrong: [
            { value: 1 / root, why: "You divided by the root. That is the speed of the crests.", mistake: "crests-or-signal", work: [`1 / ${mid(root)} = ${num(1 / root)}`] },
            { value: 1 - sine, why: "You left out the squares and the root. The three sides of the zigzag belong to a right triangle.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${num(1 - sine)}`] },
            { value: sine, why: "That is the limit divided by the frequency, the sine of the zigzag angle. The signal needs the cosine.", mistake: "stopped-early", work: [`${mid(limit)} / ${num(f)} = ${num(sine)}`] },
          ],
          typed: { unit: "c", hint: "First the limit, 30 cm divided by twice the width. Then the root." },
          solution: [...start, root1, "The signal goes at c times the root."],
          sense: over < 1.15 ? "So close to the limit the signal crawls. Engineers stay well away from it." : over < 1.6 ? "Below 1, and clearly slower than in the open: the zigzag is still steep." : "Only a little slower than in the open, as it should be so far above the limit.",
          proof: () => bumpSpeed(limit, f),
        };
        if (kind === 2) return {
          question: `Waves of ${num(f)} GHz run through a pipe ${a} cm wide. What angle does their zigzag make with the pipe, in degrees? In a billionth of a second light goes 30 cm.`,
          right: { value: (Math.asin(sine) * 180) / PI, why: `The wave is ${num(30 / f)} cm long in the open, and sin θ = λ/(2a) = ${mid(30 / f)} / ${num(2 * a)} = ${mid(sine)}.` },
          wrong: [
            { value: 90 - (Math.asin(sine) * 180) / PI, why: "That is the angle with the direction straight across. The question asks for the one with the pipe.", mistake: "upside-down", work: [`the cosine instead of the sine: ${num(90 - (Math.asin(sine) * 180) / PI)}°`] },
            ...(2 * sine < 1 ? [{ value: (Math.asin(2 * sine) * 180) / PI, why: "You took λ/a. Neighboring images need only half a wave of extra way, because they are opposite.", mistake: "half-or-whole", work: [`sin θ = ${mid(30 / f)} / ${a} = ${mid(2 * sine)}`, `θ = ${num((Math.asin(2 * sine) * 180) / PI)}°`] }] : [{ value: (Math.asin(sine / 2) * 180) / PI, why: "You took a quarter of a wave for the extra way. Opposite neighbors need half a wave.", mistake: "half-or-whole", work: [`sin θ = ${mid(30 / f)} / ${num(4 * a)} = ${mid(sine / 2)}`, `θ = ${num((Math.asin(sine / 2) * 180) / PI)}°`] }]),
            { value: sine * 90, why: "You let the angle grow evenly with the wavelength. The sine does, but not the angle.", mistake: "even-steps", work: [`${mid(sine)} × 90 = ${num(sine * 90)}`] },
          ],
          typed: { unit: "°", hint: "sin θ = λ/(2a), with the wavelength in the open." },
          solution: [`In the open the wave is 30 / ${num(f)} = ${mid(30 / f)} cm long.`, "Each wall acts as a mirror, and the images are opposite to each other. They help one another where the way differs by half a wave: a sin θ = λ/2.", `sin θ = ${mid(30 / f)} / ${num(2 * a)} = ${mid(sine)}, and the angle with this sine is ${num((Math.asin(sine) * 180) / PI)}°.`],
          sense: `The signal goes at cos θ = ${num(root)} of c. At the limit the angle would be 90°, straight across.`,
          proof: () => (zigzag(30 / f, a) * 180) / PI,
        };
        const L = r.pick([6, 10, 12, 15, 20, 25, 30, 40, 50]), t = L / 0.3 / root;
        return {
          question: `A short pulse of ${num(f)} GHz waves is sent through ${L} m of pipe, ${a} cm wide. After how many billionths of a second is it at the other end? Light goes 30 cm in each.`,
          right: { value: t, why: `The pulse goes at ${mid(root)} of c, so it needs ${mid(L / 0.3)} / ${mid(root)} = ${num(t)} ns.` },
          wrong: [
            { value: (L / 0.3) * root, why: "You let the pulse go with the crests. Then it would arrive before light in the open.", mistake: "crests-or-signal", work: [`${mid(L / 0.3)} × ${mid(root)} = ${num((L / 0.3) * root)} ns`] },
            { value: L / 0.3, why: "That is the time in the open. In the pipe the pulse zigzags and needs longer.", mistake: "as-in-the-open", work: [`${L} / 0.3 = ${num(L / 0.3)} ns`] },
            { value: L / 0.3 / (1 - sine), why: "You left out the squares and the root.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)}`, `${mid(L / 0.3)} / ${mid(1 - sine)} = ${num(L / 0.3 / (1 - sine))} ns`] },
          ],
          typed: { unit: "ns", hint: "How fast does a pulse go in this pipe? Find the limit first." },
          solution: [...start, root1, `The pulse goes at ${mid(root)} × 0.3 = ${mid(root * 0.3)} m in each ns, so it needs ${L} / ${mid(root * 0.3)} = ${num(t)} ns.`],
          sense: `Light in the open would need ${num(L / 0.3)} ns. The pulse is later, as it has to be.`,
          // Follow the light on its zigzag, from wall to wall.
          proof: () => { const th = zigzag(30 / f, a), leg = a / 100 / sin(th), legs = L / (a / 100 / Math.tan(th)); return (legs * leg) / 0.3; },
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const s = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95]), g = limit / sqrt(1 - s * s);
        return {
          question: `A pipe is ${a} cm wide. At what frequency does a signal go through it at ${s} of the speed of light? In a billionth of a second light goes 30 cm.`,
          right: { value: g, why: `The root must be ${s}, so the limit over the frequency is √(1 − ${s}²) = ${mid(sqrt(1 - s * s))}, and ${mid(limit)} / ${mid(sqrt(1 - s * s))} = ${num(g)} GHz.` },
          wrong: [
            { value: limit / s, why: `You took ${s} for the limit divided by the frequency. That is the sine of the zigzag angle, and the signal has the cosine.`, mistake: "upside-down", work: [`${mid(limit)} / ${s} = ${num(limit / s)} GHz`] },
            { value: limit / (1 - s), why: "You left out the squares. In a right triangle the squares of the two short sides add up.", mistake: "left-out-squares", work: [`1 − ${s} = ${num(1 - s)}`, `${mid(limit)} / ${num(1 - s)} = ${num(limit / (1 - s))} GHz`] },
            { value: limit * sqrt(1 - s * s), why: "This lies below the limit, and there nothing runs at all.", mistake: "upside-down", work: [`${mid(limit)} × ${mid(sqrt(1 - s * s))} = ${num(limit * sqrt(1 - s * s))} GHz`] },
            { value: limit, why: "That is the limit itself. There the signal stands still.", mistake: "stopped-early" },
          ],
          typed: { unit: "GHz", hint: `cos θ is ${s}. What is sin θ? And what is sin θ in terms of the frequency?` },
          solution: [`The limit is 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `The signal goes at c cos θ, so cos θ = ${s}.`, `sin θ = √(1 − ${s}²) = ${mid(sqrt(1 - s * s))}, and sin θ is the limit divided by the frequency.`, `So the frequency is ${mid(limit)} / ${mid(sqrt(1 - s * s))} = ${num(g)} GHz.`],
          sense: `Above the limit, as it must be. ${s < 0.55 ? "But only a little, for such a slow signal." : "And the faster the signal is to be, the farther above."}`,
          proof: () => solve((x) => bumpSpeed(limit, x) - s, limit * 1.001, limit * 12),
        };
      }
      const L = r.pick([10, 15, 20, 30, 40, 50, 60]), open = L / 0.3;
      if (kind === 2) {
        const late = open / root - open;
        return {
          question: `The same pulse is sent two ways at once: ${L} m through the open air, and ${L} m through a pipe ${a} cm wide, at ${num(f)} GHz. How many billionths of a second later does the one in the pipe arrive? Light goes 30 cm in each.`,
          right: { value: late, why: `In the open it needs ${mid(open)} ns, in the pipe ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns. The difference is ${num(late)} ns.` },
          wrong: [
            { value: open / root, why: "That is the whole time through the pipe. The question asks how much later it is than the other.", mistake: "stopped-early", work: [`${mid(open)} / ${mid(root)} = ${num(open / root)} ns`] },
            { value: open * (1 - root), why: "You took a share of the time as if the pulse in the pipe were early by it. It goes slower, so the time must be divided by the root.", mistake: "upside-down", work: [`${mid(open)} × (1 − ${mid(root)}) = ${num(open * (1 - root))} ns`] },
            { value: open / (1 - sine) - open, why: "You left out the squares and the root.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)}`, `${mid(open)} / ${mid(1 - sine)} − ${mid(open)} = ${num(open / (1 - sine) - open)} ns`] },
          ],
          typed: { unit: "ns", hint: "Two times: one at c, one at c times the root. Then the difference." },
          solution: [`Limit 30 / (2 × ${a}) = ${mid(limit)} GHz, and ${mid(limit)} / ${num(f)} = ${mid(sine)}.`, `Root √(1 − ${mid(sine)}²) = ${mid(root)}. So the pulse goes at ${mid(root)} c.`, `In the open: ${L} / 0.3 = ${mid(open)} ns. In the pipe: ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns.`, `The difference is ${mid(open / root)} − ${mid(open)} = ${num(late)} ns.`],
          sense: "The crests in the pipe outrun light, and still the pulse comes in second.",
          proof: () => { const th = zigzag(30 / f, a); let way = 0, ahead = 0; const leg = a / sin(th), on = a / Math.tan(th), n = (L * 100) / on; way += n * leg; ahead += n * on; return (way - ahead) / 30; },
        };
      }
      const f2 = round(f * r.pick([1.05, 1.1, 1.2, 1.3])), root2 = rootOf(limit, f2), gap = open / root - open / root2;
      // The gap must be a good part of the whole time, or rounding on the way would spoil a right answer.
      if (f2 > 2 * limit || gap < 1 || gap < 0.06 * open) return null;
      return {
        question: `Two pulses start together through ${L} m of pipe ${a} cm wide, one on ${num(f)} GHz and one on ${num(f2)} GHz. How many billionths of a second apart do they arrive? Light goes 30 cm in each.`,
        right: { value: gap, why: `They go at ${mid(root)} and ${mid(root2)} of c, so they need ${mid(open / root)} and ${mid(open / root2)} ns.` },
        wrong: [
          { value: open * (root2 - root), why: "You let them run at the speed of the crests. There the lower frequency is the faster one, and for the pulses it is the slower one.", mistake: "crests-or-signal", work: [`${mid(open)} × ${mid(root2)} − ${mid(open)} × ${mid(root)} = ${num(open * (root2 - root))} ns`] },
          { value: open / root, why: "That is the time of the slower pulse alone.", mistake: "stopped-early", work: [`${mid(open)} / ${mid(root)} = ${num(open / root)} ns`] },
          { value: open / (1 - sine) - open / (1 - limit / f2), why: "You left out the squares and the root in both speeds.", mistake: "left-out-squares", work: [`1 − ${mid(sine)} = ${mid(1 - sine)} and 1 − ${mid(limit / f2)} = ${mid(1 - limit / f2)}`, `${mid(open)} / ${mid(1 - sine)} − ${mid(open)} / ${mid(1 - limit / f2)} = ${num(open / (1 - sine) - open / (1 - limit / f2))} ns`] },
        ],
        typed: { unit: "ns", hint: "Find the root for each of the two. The times are the time in the open, divided by the root." },
        solution: [`Limit: 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `Roots: √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)} and √(1 − (${mid(limit)}/${num(f2)})²) = ${mid(root2)}.`, `In the open both would need ${L} / 0.3 = ${mid(open)} ns.`, `In the pipe: ${mid(open)} / ${mid(root)} = ${mid(open / root)} ns and ${mid(open)} / ${mid(root2)} = ${mid(open / root2)} ns.`, `They arrive ${mid(open / root)} − ${mid(open / root2)} = ${num(gap)} ns apart.`],
        sense: "The higher frequency comes first. A short pulse is made of many frequencies, so in a long pipe it is smeared out.",
        proof: () => open / bumpSpeed(limit, f) - open / bumpSpeed(limit, f2),
      };
    },
  },
  {
    id: "pipe-ruler", name: "From crest to crest in the pipe",
    spot: "A probe finds zeros along a pipe, or holes, plates and boxes must be placed at the right distance, and you need the wavelength inside the pipe.",
    teach: [
      "Take a striped cloth with its stripes 3 cm apart. Measured straight across the stripes, one follows the other after 3 cm. Now lay a ruler over it at a slant. Along the ruler the stripes are farther apart. The more nearly the ruler runs along the stripes, the longer it takes to the next one. In a pipe the crests stand at a slant too, and the pipe is the ruler. So the distance g along the pipe is always longer than λ, the one in the open.",
      "Count stripes for each centimeter instead of centimeters for each stripe, and it becomes Pythagoras. Along the crests' own way there are 1/λ in each centimeter. Along the pipe there are 1/g, and across it 1/(2a), since half a wave fits into the width a. These are the three sides of a right triangle: 1/λ² = 1/(2a)² + 1/g².",
      "All distances along the pipe go by g and not by λ. Between two zeros of a standing wave lies half of g. The plate behind an aerial wire stands a quarter of g away, and so do the two holes of a one-way coupler from each other.",
    ],
    see: {
      demo: { plot: "coupler" },
      guess: "Two holes 1 cm apart join two pipes. The curve shows how much runs back in the second pipe for each wavelength inside the pipes. Where will it touch zero? And where, if you put the holes 1.5 cm apart?",
      saw: "At 4 cm, and with 1.5 cm at 6 cm. The holes must be a quarter of the wavelength in the pipe apart. (With 1.5 cm the curve comes down once more at the left edge, at 2 cm. There the holes are three quarters of a wave apart, and that cancels as well.) Take the wavelength in the open instead, and the holes would sit in the wrong places.",
    },
    plan: [
      "Turn what is measured into g: zero to zero is half of g.",
      "Write 1/λ² = 1/(2a)² + 1/g², and put in the two that you know.",
      "Work out the squares first, then the root, and turn the fraction over at the very end.",
      "Check: λ is the shortest of the three, shorter than g and shorter than 2a.",
    ],
    say: {
      ask: "Why are the crests farther apart in a pipe than the same radio waves are outside, though the frequency is the same?",
      points: ["Inside, the wave runs on a slant from wall to wall", "Its crests stand at a slant to the pipe", "Along the pipe a slanting pattern looks stretched", "The same number of crests passes each second, but they run faster"],
      model: "In the pipe the wave bounces from wall to wall, so its crests stand at a slant. Between two crests, measured straight across them, there is still the same distance as outside. But I measure along the pipe, and that cuts the crests at a slant, so I find them farther apart. It fits with their speed. Just as many pass each second, and they run faster than light.",
    },
    step: "From the ruler to the open wave",
    before: { lesson: "modes", what: "standing waves, and why their zeros lie half a wave apart" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const n = r.int(2, 6), g = r.pick([1.8, 2.4, 3, 3.2, 4, 4.4, 5, 6, 7.2, 8]), span = round(((n - 1) * g) / 2, 4);
          return {
            question: `A pipe is closed at its far end by a metal plate. ${n === 2 ? `A probe finds two neighboring zeros ${num(span)} cm apart` : `A probe finds ${n} zeros one after the other, and from the first to the last it is ${num(span)} cm`}. How far is it from crest to crest in this pipe?`,
            right: { value: g, why: `Between two neighboring zeros lie ${num(g / 2)} cm, and that is half a wave.` },
            wrong: [
              { value: g / 2, why: "That is the distance of two neighboring zeros. A whole wave has one more zero in its middle.", mistake: "half-or-whole", work: [n === 2 ? `${num(span)} cm from zero to zero` : `${num(span)} / ${n - 1} = ${num(g / 2)} cm`] },
              { value: 2 * g, why: "From zero to zero is half a wave, not a quarter.", mistake: "half-or-whole", work: [`4 × ${num(g / 2)} = ${num(2 * g)} cm`] },
              ...(n > 2 ? [{ value: span, why: "That is the whole way over all the zeros. It holds more than one wave or less than one.", mistake: "stopped-early" }] : []),
            ],
            typed: { unit: "cm", hint: n === 2 ? "How many zeros does one whole wave have, from its beginning to its end?" : `${n} zeros have ${n - 1} spaces between them.` },
            solution: [n === 2 ? `Two neighboring zeros are ${num(span)} cm apart.` : `${n} zeros have ${n - 1} spaces between them, so each is ${num(span)} / ${n - 1} = ${num(g / 2)} cm.`, `Such a space is half a wave. So from crest to crest it is 2 × ${num(g / 2)} = ${num(g)} cm.`],
            sense: "It is the wavelength in the pipe. In the open the same wave would be shorter.",
            proof: () => { const at = (z: number) => sin((2 * PI * z) / g); let first = 0, last = 0, count = 0; for (let i = 0; count < n; i++) { const z = 0.01 + i * 0.001; if (at(z) * at(z + 0.001) <= 0) { count++; if (count === 1) first = z; last = z; } } return ((last - first) / (n - 1)) * 2; },
          };
        }
        const g = r.pick([1.6, 2, 2.4, 2.8, 3, 3.6, 4, 4.4, 4.8, 5.2, 6, 7, 8, 10, 12]), plate = kind === 2;
        return {
          question: plate ? `In a pipe it is ${num(g)} cm from crest to crest. A short aerial wire in it sends waves both ways. How far behind the wire must a metal plate stand at least, so that what comes back from it is just right to help the wave going forward?` : `Two pipes lie side by side, joined by two small holes. From crest to crest it is ${num(g)} cm in them. How far apart must the holes be at least, so that in the second pipe nothing runs backward?`,
          right: { value: g / 4, why: plate ? "A quarter there and a quarter back is half a wave, and the plate turns the wave over, which is as good as another half." : "The bit through the second hole goes a quarter farther there and a quarter back, half a wave in all. So the two bits cancel." },
          wrong: [
            { value: g / 2, why: plate ? "There and back would be a whole wave. But the plate also turns the wave over, so it would come back just wrong." : "There and back would be a whole wave, and the two bits would add up instead of canceling.", mistake: "part-left-out", work: [`${num(g)} / 2 = ${num(g / 2)} cm`] },
            { value: g, why: plate ? "There and back would be two whole waves. With the turning over at the plate it would come back just wrong." : "There and back would be two whole waves, and the two bits would add up.", mistake: "half-or-whole" },
            { value: g / 8, why: plate ? "There and back would be only a quarter of a wave. With the turning over at the plate that makes three quarters, and a whole one is needed." : "There and back would be only a quarter of a wave, and that is not enough to cancel.", mistake: "half-or-whole", work: [`${num(g)} / 8 = ${num(g / 8)} cm`] },
          ],
          typed: { unit: "cm", hint: plate ? "The wave goes to the plate and back, and the plate turns it upside down." : "Follow the bit that goes to the second hole, through it, and back to the first." },
          solution: plate ? ["The wave that runs back must be a whole wave late when it passes the wire again.", "The plate turns it upside down. That is as good as half a wave.", `The way there and back must bring the other half, so one way is a quarter: ${num(g)} / 4 = ${num(g / 4)} cm.`] : ["Backward, the two bits must be half a wave apart to cancel.", "The second one goes to the farther hole and back again, so it goes the distance of the holes twice.", `Twice the distance is ${num(g)} / 2, so the distance is ${num(g)} / 4 = ${num(g / 4)} cm.`],
          sense: "Three quarters would do it too, for that adds a whole wave to the way there and back. And it is the wavelength in the pipe that counts, not the one in the open.",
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
            question: `In a pipe ${a} cm wide with a closed end, the zeros are ${num(half)} cm apart. ${wantF ? "What is the frequency of the waves? In a billionth of a second light goes 30 cm." : "How long would these waves be in the open?"}`,
            right: { value: out(wave), why: `From crest to crest it is ${num(g)} cm in the pipe, and 1/λ² = 1/${num(2 * a)}² + 1/${num(g)}² = ${mid(sum)}. So λ = ${wantF ? mid(wave) : num(wave)} cm${wantF ? `, and 30 / ${mid(wave)} = ${num(30 / wave)} GHz` : ""}.` },
            wrong: [
              { value: out(1 / sqrt(1 / (4 * a * a) + 4 / (g * g))), why: "You took the distance of the zeros for the whole wave. It is only half of it.", mistake: "half-or-whole", work: [`1/${num(2 * a)}² + 1/${num(half)}² = ${mid(1 / (4 * a * a) + 4 / (g * g))}`, ...fromSum(1 / (4 * a * a) + 4 / (g * g))] },
              { value: out(g), why: "That is the wave in the pipe. In the open it is shorter.", mistake: "as-in-the-open", work: [`2 × ${num(half)} = ${num(g)} cm`, ...tail(g)] },
              { value: out(1 / (1 / (2 * a) + 1 / g)), why: "You added without the squares. The three belong to a right triangle.", mistake: "left-out-squares", work: [`1/${num(2 * a)} + 1/${num(g)} = ${mid(1 / (2 * a) + 1 / g)}`, `λ = 1/${mid(1 / (2 * a) + 1 / g)} = ${wantF ? mid(1 / (1 / (2 * a) + 1 / g)) : num(1 / (1 / (2 * a) + 1 / g))} cm`, ...tail(1 / (1 / (2 * a) + 1 / g))] },
              { value: out(1 / sqrt(1 / (a * a) + 1 / (g * g))), why: "You took a whole wave for the width. Only half a wave fits across, so 2a belongs there.", mistake: "half-or-whole", work: [`1/${a}² + 1/${num(g)}² = ${mid(1 / (a * a) + 1 / (g * g))}`, ...fromSum(1 / (a * a) + 1 / (g * g))] },
            ],
            typed: { unit: u, hint: `From crest to crest is twice the distance of the zeros. Then 1/λ² = 1/(2a)² + 1/g².` },
            solution: [`Zero to zero is half a wave, so g = 2 × ${num(half)} = ${num(g)} cm. And 2a = ${num(2 * a)} cm.`, `1/λ² = 1/${num(2 * a)}² + 1/${num(g)}² = ${mid(1 / (4 * a * a))} + ${mid(1 / (g * g))} = ${mid(sum)}.`, `λ = 1/√${mid(sum)} = ${wantF ? mid(wave) : num(wave)} cm.`, ...(wantF ? [`In a billionth of a second ${`30 / ${mid(wave)} = ${num(30 / wave)}`} such waves pass, so it is ${num(30 / wave)} GHz.`] : [])],
            sense: `The wave in the open is shorter than the ${num(g)} cm in the pipe and shorter than twice the width, as it must be.`,
            // Try wavelengths until the zigzag gives the crest distance that was measured.
            proof: () => out(solve((w) => w / cos(zigzag(w, a)) - g, a * 0.05, 2 * a * 0.9999)),
          };
        }
      }
      const f = round(limit * over), wave = 30 / f, sum = 1 / (wave * wave) - 1 / (4 * a * a), g = 1 / sqrt(sum), plainly = 1 / wave - 1 / (2 * a), added = 1 / (wave * wave) + 1 / (4 * a * a);
      const way = [`In the open the wave is 30 / ${num(f)} = ${num(wave, 4)} cm long, and 2a is ${num(2 * a)} cm.`, `1/g² = 1/λ² − 1/(2a)² = ${num(1 / (wave * wave), 4)} − ${num(1 / (4 * a * a), 4)} = ${num(sum, 4)}.`, `g = 1/√${num(sum, 4)} = ${mid(g)} cm.`];
      if (level === 2) return {
        question: `Waves of ${num(f)} GHz run through a pipe ${a} cm wide. How far is it from crest to crest in the pipe? In a billionth of a second light goes 30 cm.`,
        right: { value: g, why: `In the open they are ${mid(wave)} cm long, and 1/g² = 1/λ² − 1/(2a)² = ${mid(sum)}. So g = ${num(g)} cm.` },
        wrong: [
          { value: wave, why: "That is the wave in the open. In the pipe the crests stand at a slant and are farther apart along the wall.", mistake: "as-in-the-open", work: [`30 / ${num(f)} = ${num(wave)} cm`] },
          { value: wave * rootOf(limit, f), why: "You made the wave shorter. The crests run faster in the pipe, so they must be farther apart.", mistake: "upside-down", work: [`${mid(wave)} × ${mid(rootOf(limit, f))} = ${num(wave * rootOf(limit, f))} cm`] },
          { value: 1 / (1 / wave - 1 / (2 * a)), why: "You left out the squares.", mistake: "left-out-squares", work: [`1/${mid(wave)} − 1/${num(2 * a)} = ${mid(plainly)}`, `1/${mid(plainly)} = ${num(1 / plainly)} cm`] },
          { value: 1 / sqrt(1 / (wave * wave) + 1 / (4 * a * a)), why: "You added the piece for the width. The wave in the open stands alone on its side of the rule, so that piece has to be taken away.", mistake: "upside-down", work: [`1/${mid(wave)}² + 1/${num(2 * a)}² = ${mid(added)}`, `1/√${mid(added)} = ${num(1 / sqrt(added))} cm`] },
        ],
        typed: { unit: "cm", hint: "First the wave in the open. Then 1/λ² = 1/(2a)² + 1/g², solved for g." },
        solution: way,
        sense: `The crests are ${num(g / wave)} times as far apart as in the open, and they also run ${num(g / wave)} times as fast as light.`,
        proof: () => wave / cos(zigzag(wave, a)),
      };
      const kind = r.int(1, 3);
      if (kind === 1) return {
        question: `You build a one-way coupler for ${num(f)} GHz from two pipes ${a} cm wide, joined by two small holes. How far apart must the holes be at least, so that nothing runs backward in the second pipe? In a billionth of a second light goes 30 cm.`,
        right: { value: g / 4, why: `In the pipe it is ${num(g)} cm from crest to crest, and the holes must be a quarter of that apart.` },
        wrong: [
          { value: wave / 4, why: "You took a quarter of the wave in the open. Between the holes the wave runs in the pipe, and there it is longer.", mistake: "as-in-the-open", work: [`30 / ${num(f)} = ${mid(wave)} cm`, `${mid(wave)} / 4 = ${num(wave / 4)} cm`] },
          { value: g / 2, why: "Backward the second bit goes the distance twice. Half a wave each way would make a whole one, and the bits would add up.", mistake: "part-left-out", work: [`${mid(g)} / 2 = ${num(g / 2)} cm`] },
          { value: g, why: "That is from crest to crest in the pipe. The holes need a quarter of it.", mistake: "stopped-early", work: [`g = ${num(g)} cm`] },
        ],
        typed: { unit: "cm", hint: "The distance goes by the wave in the pipe, not by the one in the open. Find g first." },
        solution: [...way, "Backward, the bit through the second hole goes the distance twice. It must be half a wave late to cancel the other.", `So the distance is a quarter of g: ${mid(g)} / 4 = ${num(g / 4)} cm.`],
        sense: "Change the frequency, and g changes. So such a coupler is perfect at one frequency only, and good a little to both sides.",
        proof: () => { const real = wave / cos(zigzag(wave, a)); let d = 0; while (cos((2 * PI * d) / real) > 0) d += real / 20000; return d; },
      };
      if (kind === 2) return {
        question: `You close a pipe ${a} cm wide with two metal plates, to make a box in which ${num(f)} GHz rings in the simplest pattern, with one single hump along its length. How long must the box be? In a billionth of a second light goes 30 cm.`,
        right: { value: g / 2, why: `One hump along the length is half a wave, measured in the pipe: ${mid(g)} / 2 = ${num(g / 2)} cm.` },
        wrong: [
          { value: wave / 2, why: "You took half of the wave in the open. In the pipe the same wave is longer.", mistake: "as-in-the-open", work: [`${mid(wave)} / 2 = ${num(wave / 2)} cm`] },
          { value: g, why: "A whole wave has two humps. One hump is only half of it.", mistake: "half-or-whole", work: [`g = ${num(g)} cm`] },
          { value: g / 4, why: "A quarter goes from zero to the top. The field must be zero at both plates.", mistake: "half-or-whole", work: [`${mid(g)} / 4 = ${num(g / 4)} cm`] },
        ],
        typed: { unit: "cm", hint: "The field must be zero at both plates. And what counts is the wave as it is in the pipe." },
        solution: [...way, "At both plates the upright field must be zero, for it runs along them. One hump between them is half a wave.", `So the box is ${mid(g)} / 2 = ${num(g / 2)} cm long.`],
        sense: "This is a cavity, as in the last lesson. A pipe with both ends closed rings at the notes that fit into its length.",
        proof: () => { const kk = (2 * PI) / wave, K = bendAcross(a), along = solve((x) => x * x + K * K - kk * kk, 0, kk); return solve((L) => bendAcross(L) - along, PI / along * 3, PI / along / 3); },
      };
      const half = round(g / 2, 3), g2 = 2 * half, wide = 1 / sqrt(1 / (wave * wave) - 1 / (g2 * g2)) / 2, less = 1 / wave - 1 / g2, more = 1 / (wave * wave) + 1 / (g2 * g2);
      return {
        question: `You cannot get at the opening of a pipe to measure its width. But a probe finds the zeros of a ${num(f)} GHz wave ${num(half)} cm apart in it. How wide is the pipe inside? In a billionth of a second light goes 30 cm.`,
        right: { value: wide, why: `1/(2a)² = 1/λ² − 1/g² = 1/${mid(wave)}² − 1/${num(g2)}² = ${mid(1 / (4 * wide * wide))}, which gives 2a = ${mid(2 * wide)} cm.` },
        wrong: [
          { value: 2 * wide, why: "That is 2a, the longest wave that fits. The width is half of it.", mistake: "stopped-early", work: [`1/√${mid(1 / (4 * wide * wide))} = ${num(2 * wide)} cm`] },
          { value: 1 / sqrt(more) / 2, why: "You added the two. The wave in the open stands alone on its side of the rule, so the other has to be taken away from it.", mistake: "upside-down", work: [`1/${mid(wave)}² + 1/${num(g2)}² = ${mid(more)}`, `1/√${mid(more)} = ${mid(1 / sqrt(more))} cm, and half of it is ${num(1 / sqrt(more) / 2)} cm`] },
          { value: wave / 2, why: "With this width the wave would be just at the limit, and the crests endlessly far apart.", mistake: "as-in-the-open", work: [`${mid(wave)} / 2 = ${num(wave / 2)} cm`] },
          { value: 1 / less / 2, why: "You left out the squares. The three lengths belong to a right triangle.", mistake: "left-out-squares", work: [`1/${mid(wave)} − 1/${num(g2)} = ${mid(less)}`, `1/${mid(less)} = ${mid(1 / less)} cm, and half of it is ${num(1 / less / 2)} cm`] },
        ],
        typed: { unit: "cm", hint: "You know λ and g. Solve 1/λ² = 1/(2a)² + 1/g² for 2a." },
        solution: [`In the open the wave is 30 / ${num(f)} = ${num(wave, 4)} cm long. In the pipe it is g = 2 × ${num(half)} = ${num(g2)} cm.`, `1/(2a)² = 1/λ² − 1/g² = ${num(1 / (wave * wave), 4)} − ${num(1 / (g2 * g2), 4)} = ${num(1 / (4 * wide * wide), 4)}.`, `So 2a = 1/√${num(1 / (4 * wide * wide), 4)} = ${mid(2 * wide)} cm, and a = ${num(wide)} cm.`],
        sense: `The limit of this pipe is ${num(15 / wide)} GHz, below the ${num(f)} GHz that run in it, as it must be.`,
        proof: () => solve((w) => g2 - wave / cos(zigzag(wave, w)), (wave / 2) * 1.0001, wave * 20),
      };
    },
  },
  {
    id: "power", name: "How much power gets through",
    spot: "You know the field in a pipe, its size and the frequency, and you are asked for the power, or the power is known and the field is asked for.",
    teach: [
      "A conveyor belt carries sand, 5 kg on every meter, and it runs at 2 meters a second. So 10 kg fall off its end each second: what lies on one meter, times the meters each second. A pipe delivers energy in the same way. All you need is the joules on one meter of pipe and the speed at which they move on.",
      "How many joules lie on one meter? Where the field is E₀ there would be ½ ε₀ E₀² in each cubic meter. But it is that strong only in the middle and only for a moment. Look at the square of half a sine at the wall, at a quarter of the way, in the middle, and so on: 0, ½, 1, ½, 0. That is ½ on average. In time it is another half. So ⅛ ε₀ E₀² is left for the electric field. The magnetic field holds just as much, and that makes ¼ ε₀ E₀². Times width and height, and you have the joules on one meter.",
      "And the belt runs at the speed of the signal, c times the root. Near the limit it hardly moves. Then the pipe is full of energy and delivers next to nothing.",
      "Double the field, and there is four times the energy on each meter. The belt runs as before, so the power is four times as large.",
    ],
    see: {
      demo: { plot: "guide" },
      guess: "Send waves with always the same field through this pipe, 3 cm wide. Then the power goes just like the speed of the signal. At what frequency does the pipe deliver only half of what it delivers far above its limit?",
      saw: "Where the signal curve passes 0.5, at about 5.8 GHz. That is only a little above the limit of 5 GHz. At 10 GHz it is already at 0.87 of its best. The crests are of no use here, for they carry no energy.",
    },
    plan: [
      "Joules in each cubic meter, both fields together: ¼ ε₀ E₀².",
      "Times width times height, in meters: joules on one meter of pipe.",
      "The speed: find the limit, then the root, then c times the root.",
      "Multiply the two. If the field is asked for, go the same way backward and take the root at the end.",
    ],
    say: {
      ask: "Two pipes are equally full of energy, but one delivers ten times as much power as the other. How can that be?",
      points: ["Power is energy on each meter times the speed at which it moves", "The energy moves at the speed of the signal", "Close to the limit that speed is small", "So the frequency of one of them must be just above the limit"],
      model: "What counts is not only how much energy is in the pipe, but how fast it moves on, just as with a belt that carries sand. The energy moves at the speed of the signal, c times the root. In the pipe that delivers little, the waves are just above the limit. They bounce nearly straight from wall to wall and hardly get ahead. The energy is there, but it does not arrive.",
    },
    step: "Energy on the move",
    before: { lesson: "maxwells-equations", what: "the energy that sits in electric and magnetic fields" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const s = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]);
        if (r.chance(0.4)) {
          const P = r.pick([2, 5, 8, 20, 40, 50, 120, 250]), up = r.pick([2, 3, 4, 5, 10, 0.5]), who = r.pick(PEOPLE);
          return {
            question: `A pipe delivers ${P} kW. ${who} ${up > 1 ? `raises the field in it to ${up} times as much` : "lowers the field in it to half as much"}, at the same frequency. How much power does it deliver then?`,
            right: { value: P * up * up, why: `The energy on each meter goes with the square of the field, and it moves on as fast as before: ${up}² × ${P} = ${num(P * up * up)} kW.` },
            wrong: [
              { value: P * up, why: "You let the power go along with the field. But the energy of a field goes with its square.", mistake: "left-out-squares", work: [`${up} × ${P} = ${num(P * up)} kW`] },
              ...(up > 2 ? [{ value: P * up * 2, why: `You doubled where you should square. ${up} times the field makes ${up} × ${up} times the energy.`, mistake: "left-out-squares", work: [`2 × ${up} × ${P} = ${num(P * up * 2)} kW`] }] : []),
              { value: P, why: "The speed has stayed, but the energy on each meter has not.", mistake: "part-left-out" },
            ],
            typed: { unit: "kW", hint: "Power is energy on each meter times speed. Which of the two changes, and how?" },
            solution: [`The energy in each cubic meter is ¼ ε₀ E₀². With ${up} times the field that is ${num(up * up)} times as much.`, "The speed of the signal depends on the frequency and the width. Neither has changed.", `So the power is ${num(up * up)} × ${P} = ${num(P * up * up)} kW.`],
            sense: "Think of a wire: twice the volts drive twice the amperes, and that is four times the watts.",
            proof: () => { const dens = (E: number) => area((x) => (E * sin(PI * x)) ** 2, 0, 1, 200); return (P * dens(up)) / dens(1); },
          };
        }
        const w = r.pick([0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 4, 5, 6, 8]), back = r.chance(0.4), P = w * 1e-6 * s * c;
        return {
          question: back ? `A pipe delivers ${num(P)} W, and a signal goes through it at ${s} of the speed of light. How many millionths of a joule are there in each meter of the pipe? Take c = 3 × 10⁸ m/s.` : `On average each meter of a pipe holds ${many(w, "millionth")} of a joule, and a signal goes through it at ${s} of the speed of light. How much power does it deliver? Take c = 3 × 10⁸ m/s.`,
          right: { value: back ? w : P, why: back ? `Each second ${num(s * c)} meters of it go by and bring ${num(P)} joules.` : `Each second ${num(s * c)} meters of it go by, each with ${num(w * 1e-6)} joules.` },
          wrong: [
            { value: back ? w * s : P / s, why: "You let the energy move at c. It zigzags, so along the pipe it gets ahead only as fast as a signal.", mistake: "as-in-the-open", work: [back ? `${num(P)} / (3 × 10⁸) = ${num(w * s * 1e-6)} J` : `${num(w * 1e-6)} × 3 × 10⁸ = ${num(P / s)} W`] },
            { value: back ? w * s * s : P / s / s, why: "You took the speed of the crests. They carry no energy.", mistake: "crests-or-signal", work: [`1 / ${s} = ${mid(1 / s)}, so ${mid(1 / s)} × 3 × 10⁸ = ${mid(c / s)} m/s`, back ? `${num(P)} / ${under(c / s)} = ${num(w * s * s * 1e-6)} J` : `${num(w * 1e-6)} × ${mid(c / s)} = ${num(P / s / s)} W`] },
            { value: back ? 2 * w : P / 2, why: back ? "You doubled it for the second field. But the power is brought by both fields together already." : "You counted only one of the two fields. The energy given here is all of it, electric and magnetic.", mistake: "part-left-out", work: [back ? `2 × ${num(w)} = ${num(2 * w)}` : `${num(P)} / 2 = ${num(P / 2)} W`] },
          ],
          typed: { unit: back ? "millionths of a joule" : "W", hint: "How many meters of pipe go by each second? What lies on one of them?" },
          solution: [`The energy moves on with the signal, at ${s} × 3 × 10⁸ = ${num(s * c)} m/s.`, back ? `${num(P)} joules arrive each second, and they lay on ${num(s * c)} meters: ${num(P)} / ${under(s * c)} = ${num(w * 1e-6)} J on each.` : `So in each second the energy of ${num(s * c)} meters arrives: ${num(w * 1e-6)} × ${num(s * c)} = ${num(P)} W.`],
          sense: "So little energy on a meter, and still so much power. It moves on very quickly.",
          // Let one second go by in small steps, and add up what each piece of the pipe brings.
          proof: () => { const brought = (on: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += on * 1e-6 * ((s * c) / 1000); return sum; }; return back ? solve((on) => brought(on) - P, 0, 100) : brought(w); },
        };
      }
      const [a, b] = r.pick([[2.3, 1], [2.3, 1.1], [3, 1.5], [3.5, 1.6], [4, 2], [4.8, 2.2], [5, 2.5], [7.2, 3.4], [8.6, 4.3], [11, 5.5]] as const), limit = 15 / a, over = r.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 5 / 3, 1.8]), f = round(limit * over), root = rootOf(limit, f), open = (a / 100) * (b / 100);
      const full = (E: number, x = root) => 0.25 * EPS * E * E * open * x * c;
      /** Another way: at each spot the flow is ε₀ c² E B, with only the part of B across the pipe. Added up from wall to wall and over one swing. */
      const flow = (E: number, freq: number) => { const k = (2 * PI * cos(zigzag(30 / freq, a))) / (0.3 / freq), w = 2 * PI * freq * 1e9; return area((x) => area((t) => EPS * c * c * E * sin((PI * x) / a) * cos(t) * ((k * E) / w) * sin((PI * x) / a) * cos(t), 0, 2 * PI, 24) / (2 * PI), 0, a, 60) * (b / 100) * 0.01; };
      const speed = `Speed: the limit is 30 / (2 × ${a}) = ${mid(limit)} GHz, the root √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)}, so ${mid(root)} × 3 × 10⁸ = ${mid(root * c)} m/s.`;
      if (level === 2) {
        const E = r.pick([5e4, 1e5, 1.5e5, 2e5, 3e5, 4e5, 5e5, 8e5, 1e6]), P = full(E), big = P > 2e3, u = big ? 1000 : 1, unit = big ? "kW" : "W", one = 0.25 * EPS * E * E;
        return {
          question: `A pipe ${a} cm wide and ${b} cm high carries waves of ${num(f)} GHz in the simplest pattern. The field swings up to ${num(E)} volts per meter. How much power runs through it? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: P / u, why: `¼ ε₀ E₀² = ${mid(one)} J in each cubic meter, ${mid(one * open)} J on each meter of pipe, moving at ${mid(root)} c. That makes ${num(P / u)} ${unit}.` },
          wrong: [
            { value: P / root / u, why: "You let the energy move at c. In the pipe it gets ahead only as fast as a signal.", mistake: "as-in-the-open", work: [`${mid(one * open)} × 3 × 10⁸ = ${num(P / root)} W`] },
            { value: P / root / root / u, why: "You divided by the root. That is the speed of the crests, and they carry nothing.", mistake: "crests-or-signal", work: [`3 × 10⁸ / ${mid(root)} = ${mid(c / root)} m/s`, `${mid(one * open)} × ${mid(c / root)} = ${num(P / root / root)} W`] },
            { value: P / 2 / u, why: "You counted only the electric field. The magnetic one holds just as much again.", mistake: "part-left-out", work: [`⅛ ε₀ E₀² = ${num(one / 2)} J in each cubic meter`] },
            { value: (2 * P) / u, why: "You used ½ ε₀ E₀², as if the field were at its top everywhere and always.", mistake: "part-left-out", work: [`½ ε₀ E₀² = ${num(2 * one)} J in each cubic meter`] },
          ],
          typed: { unit, hint: "¼ ε₀ E₀², times the opening in square meters, times the speed of a signal in this pipe." },
          solution: [`In each cubic meter: ¼ × 8.85 × 10⁻¹² × ${mid(E * E)} = ${mid(one)} J. That is both fields, on average.`, `The opening is ${num(a / 100)} × ${num(b / 100)} = ${mid(open)} m², so one meter of pipe holds ${mid(one * open)} J.`, speed, `Power: ${mid(one * open)} × ${mid(root * c)} = ${num(P)} W${big ? `, or ${num(P / 1000)} kW` : ""}.`],
          sense: P > 1e5 ? "That is the size of a radar pulse. It lasts only about a millionth of a second, so the average is far smaller." : P > 2e4 ? "More than everything electric in a house uses together, through a pipe you could close with your hand." : P > 2e3 ? "More than an electric kettle takes, through a pipe you could close with your hand." : "Less than an electric kettle takes. The field is far below what the air can stand.",
          proof: () => flow(E, f) / u,
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const P = r.pick([1, 2, 5, 10, 20, 50, 100, 200, 500]) * 1e3, E = sqrt(P / full(1)), v = root * c, dens = P / v / open;
        if (E > 2.5e6) return null;
        return {
          question: `${num(P / 1000)} kW at ${num(f)} GHz run through a pipe ${a} cm wide and ${b} cm high, in the simplest pattern. Up to how many thousand volts per meter does the field swing? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: E / 1000, why: `One meter of pipe holds ${num(P)} / (${mid(v)}) = ${mid(P / v)} J, a cubic meter ${mid(dens)} J, and that is ¼ ε₀ E₀². So E₀ is ${num(E / 1000)} thousand volts per meter.` },
          wrong: [
            { value: (E * sqrt(root)) / 1000, why: "You let the energy move at c. It gets ahead more slowly, so more of it must be in the pipe, and the field is stronger.", mistake: "as-in-the-open", work: [`${num(P)} / (3 × 10⁸) = ${num(P / c)} J on each meter`] },
            { value: (E * sqrt(2)) / 1000, why: "You left all of the energy to the electric field. Half of it is magnetic.", mistake: "part-left-out", work: [`⅛ ε₀ E₀² = ${mid(dens)}`, `E₀ = ${num(E * sqrt(2))} V/m`] },
            { value: E / sqrt(2) / 1000, why: "You used ½ ε₀ E₀². The field has its top value only in the middle and only for a moment.", mistake: "part-left-out", work: [`½ ε₀ E₀² = ${mid(dens)}`, `E₀ = ${num(E / sqrt(2))} V/m`] },
            { value: (E * root) / 1000, why: "You used the speed of the crests. They carry nothing.", mistake: "crests-or-signal", work: [`3 × 10⁸ / ${mid(root)} = ${mid(c / root)} m/s`] },
          ],
          typed: { unit: "thousand V/m", hint: "Go backward: joules on one meter are power divided by speed. Then joules in a cubic meter. Then the field, with a root." },
          solution: [speed, `On one meter of pipe there are ${num(P)} / (${mid(v)}) = ${mid(P / v)} J.`, `The opening is ${num(a / 100)} × ${num(b / 100)} = ${mid(open)} m², so a cubic meter holds ${mid(P / v)} / ${open < 1e-3 ? `(${mid(open)})` : mid(open)} = ${mid(dens)} J.`, `¼ ε₀ E₀² = ${mid(dens)}, so E₀² = 4 × ${mid(dens)} / (8.85 × 10⁻¹²) = ${mid(E * E)}.`, `The root of it is E₀ = ${num(E)} V/m, or ${num(E / 1000)} thousand.`],
          sense: `Air begins to spark at about 3 million volts per meter, so there is ${E < 8e5 ? "plenty of room" : "still some room"}.`,
          proof: () => solve((x) => flow(x * 1000, f) - P, 0, 3000),
        };
      }
      if (kind === 2) {
        const safe = r.pick([1.5, 2, 3]), E = 3e6 / safe, P = full(E);
        return {
          question: `Air sparks at about 3 million volts per meter. To be safe, the field in an air-filled pipe ${a} cm wide and ${b} cm high is to stay at ${safe === 1.5 ? "two thirds" : safe === 2 ? "half" : "a third"} of that. How many thousand watts can it deliver at ${num(f)} GHz? Take ε₀ = 8.85 × 10⁻¹² and c = 3 × 10⁸ m/s.`,
          right: { value: P / 1000, why: `With E₀ = ${num(E)} V/m each meter of pipe holds ${mid(P / root / c)} J, and they move at ${mid(root)} c. That makes ${num(P / 1000)} kW.` },
          wrong: [
            { value: (P * safe) / 1000, why: `You worked with the full field and then divided the power by ${safe}. The power goes with the square of the field.`, mistake: "left-out-squares", work: [`${mid(full(3e6) / 1000)} / ${safe} = ${num((P * safe) / 1000)} kW`] },
            { value: P / root / 1000, why: "You let the energy move at c. It moves with the signal.", mistake: "as-in-the-open", work: [`${mid(P / root / c)} × 3 × 10⁸ = ${num(P / root)} W`] },
            { value: (P * safe * safe) / 1000, why: "That is the power at which the air just sparks. The field is to stay below that.", mistake: "stopped-early", work: ["E₀ = 3 × 10⁶ V/m"] },
          ],
          typed: { unit: "kW", hint: `First the field you may have. Then ¼ ε₀ E₀² times the opening times the speed of a signal.` },
          solution: [`The field may go up to 3 × 10⁶ / ${safe} = ${num(E)} V/m.`, `¼ ε₀ E₀² = ${mid(0.25 * EPS * E * E)} J in each cubic meter. Times the opening of ${mid(open)} m² that is ${mid(P / root / c)} J on each meter.`, speed, `Power: ${mid(P / root / c)} × ${mid(root * c)} = ${num(P)} W, or ${num(P / 1000)} kW.`],
          sense: "For more power people fill the pipe with a gas that sparks less easily, or pump it empty.",
          proof: () => flow(E, f) / 1000,
        };
      }
      const f2 = round(limit * r.pick([1.02, 1.04, 1.05, 1.08])), root2 = rootOf(limit, f2), ratio = sqrt(root / root2);
      if (over < 1.3) return null;
      return {
        question: `A pipe ${a} cm wide delivers a certain power at ${num(f)} GHz. Now it is to deliver the same power at ${num(f2)} GHz, close to its limit. How many times as strong must the field be? In a billionth of a second light goes 30 cm.`,
        right: { value: ratio, why: `The energy moves ${mid(root / root2)} times more slowly, so ${mid(root / root2)} times as much must be in the pipe, and the field needs only the root of that.` },
        wrong: [
          { value: root / root2, why: "That is how much more energy must be in the pipe. Energy goes with the square of the field, so take the root.", mistake: "left-out-squares", work: [`${mid(root)} / ${mid(root2)} = ${num(root / root2)}`] },
          { value: 1 / ratio, why: "You turned it around. The energy moves more slowly near the limit, so more of it is needed, not less.", mistake: "upside-down", work: [`√(${mid(root2)} / ${mid(root)}) = ${num(1 / ratio)}`] },
          { value: f / f2, why: "You compared the frequencies. What counts is how fast the energy moves at each of them, and that changes much more near the limit.", mistake: "part-left-out", work: [`${num(f)} / ${num(f2)} = ${num(f / f2)}`] },
        ],
        typed: { unit: "times", hint: "Power is energy on each meter times speed. Find the two speeds first." },
        solution: [`The limit is 30 / (2 × ${a}) = ${mid(limit)} GHz.`, `At ${num(f)} GHz the energy moves at √(1 − (${mid(limit)}/${num(f)})²) = ${mid(root)} of c.`, `At ${num(f2)} GHz it moves only at √(1 − (${mid(limit)}/${num(f2)})²) = ${mid(root2)} of c.`, `For the same power ${mid(root)} / ${mid(root2)} = ${mid(root / root2)} times as much energy must lie on each meter.`, `Energy goes with the square of the field, so the field must be √${mid(root / root2)} = ${num(ratio)} times as strong.`],
        sense: "That is one more reason to stay away from the limit: the air would spark at a much smaller power.",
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
      solution: ["Ask what really travels from there to here. Not the electrons: in our mains they only swing back and forth, over a few thousandths of a millimeter at most.", "Between the two wires there is an electric field, and around them a magnetic one. Every bit of space with a field in it holds energy.", "The fields run along the wires at nearly the speed of light, and their energy goes with them.", "What stays in the metal turns into heat. That is the part that never reaches you."],
      sense: "A power station can be 100 km away, and a switch there is felt here in less than a thousandth of a second. Nothing made of matter could do that.",
    },
    // A cable without filling has a tube 3.5 times as wide as its inner wire.
    fj14cb: {
      idea: "cable-numbers", level: 1,
      typed: [
        { value: 210, why: "You took 60 times the ratio 3.5. The fields fall off as 1/r, and adding that up gives the logarithm of the ratio.", mistake: "even-steps", work: ["60 × 3.5 = 210 Ω"] },
        { value: 48, why: "You divided by the logarithm. A wider tube needs more volts for each ampere, not fewer.", mistake: "upside-down", work: ["60 / 1.25 = 48 Ω"] },
        { value: 471, why: "377 Ω is √(μ₀/ε₀). It still has to be divided by 2π, and that makes the 60.", mistake: "part-left-out", work: ["377 × 1.25 = 471 Ω"] },
        { value: 1.25, why: "That is the logarithm. Multiply it by 60 Ω.", mistake: "stopped-early", work: ["ln 3.5 = 1.25"] },
      ],
      solution: ["For an empty cable z₀ = √(L₀/C₀) = 377/(2π) × ln(b/a), and 377 / 6.283 = 60.", "The tube is 3.5 times as wide as the wire, and ln 3.5 = 1.25.", "So z₀ = 60 × 1.25 = 75 Ω."],
      sense: "Television cables have 75 Ω. Between the two extremes, a very narrow and a very wide tube, real cables stay between about 30 and 100 Ω.",
    },
    // Old flat aerial leads are made for 300 Ω. Someone joins one straight to a 75 Ω cable.
    y2yhd3: {
      idea: "echo", level: 2,
      typed: [
        { value: 60, why: "That is the share of the voltage. The energy goes with its square.", mistake: "left-out-squares", work: ["225/375 = 0.6"] },
        { value: 64, why: "That is what gets through. The question is about what turns back.", mistake: "stopped-early", work: ["0.6 × 0.6 = 0.36", "1 − 0.36 = 0.64"] },
        { value: 80, why: "You shared like two resistors in a row. With equal ohms that would give 50%, but then nothing turns back.", mistake: "like-a-divider", work: ["300/(300 + 75) = 0.8"] },
        { value: 25, why: "You divided one number of ohms by the other. For equal ones that gives 100%, and yet nothing would turn back there.", mistake: "like-a-divider", work: ["75/300 = 0.25"] },
      ],
      solution: ["To the wave in the cable, the lead looks like a resistor of 300 Ω.", "The echo has the share (R − z₀)/(R + z₀) of the voltage: (300 − 75)/(300 + 75) = 225/375 = 0.6.", "Its current has the same share, and energy goes with volts times amperes: 0.6 × 0.6 = 0.36.", "So 36% of the energy turns back."],
      sense: "Nearly two thirds still get through. So the picture was there without the little transformer, only paler, and often with a shadow from the echo.",
    },
    // “75 Ω” is printed on a television cable.
    "1b9x30e": {
      idea: "fields-carry", level: 2, options: [null, { mistake: "ohms-are-copper", work: ["Ohms tell how hard it is to push a current through.", "So the metal must have 75 of them."] }, { mistake: "ohms-are-copper", work: ["The meter reads no connection, so it is not the copper.", "Then the plastic must let a little through."] }],
      solution: ["The meter sends a steady current. With the far end open there is no way around, so it reads no connection.", "The 75 Ω cannot be seen in that way. They say something about a wave on its way: with each ampere come 75 volts.", "This ratio comes from what each meter has as a coil and as a capacitor, √(L₀/C₀).", "It is the same for one meter of cable and for a kilometer."],
      sense: "A resistance would double with the length and heat up. This number does neither.",
    },
    // A pipe passes only waves shorter than twice its width. What is the longest wave for a pipe 5 cm wide?
    jee1g: {
      idea: "fits-across", level: 1,
      typed: [
        { value: 5, why: "You fitted the whole wave between the walls. Half a wave is enough to be zero at both.", mistake: "half-or-whole", work: ["λ = a = 5 cm"] },
        { value: 2.5, why: "You halved the width. It is the wave that is halved: half of it is 5 cm.", mistake: "upside-down", work: ["5 / 2 = 2.5 cm"] },
        { value: 20, why: "From one zero to the next is half a wave, not a quarter.", mistake: "half-or-whole", work: ["4 × 5 = 20 cm"] },
      ],
      solution: ["The electric field must be zero at both side walls.", "The simplest shape that does it is one hump, and one hump is half a wave.", "Half a wave is 5 cm, so the whole wave is 2 × 5 = 10 cm."],
      sense: "10 cm belong to 3 GHz. The 12 cm waves of a microwave oven would not get in.",
    },
    // Far below its limit, a pipe weakens the field 23 times for each width you go in.
    ebw46s: {
      idea: "fades", level: 1,
      typed: [
        { value: 46, why: "You added. But the second width does the same to what is left as the first one did to the whole: it divides by 23 once more.", mistake: "even-steps", work: ["2 × 23 = 46"] },
        { value: 23, why: "That is after the first width.", mistake: "stopped-early", work: ["One width: 23 times"] },
        { value: 279841, why: "You squared once too often. That is how much weaker the energy is.", mistake: "left-out-squares", work: ["23 × 23 = 529", "529 × 529 = 279,841"] },
      ],
      solution: ["After the first width the field is 23 times weaker.", "The second width looks just like the first one. It makes what arrives there 23 times weaker again.", "Together: 23 × 23 = 529 times."],
      sense: "With 46 the field would have dropped to 1/23 in the first width and only to 1/46 in the second. Then the second piece of the same pipe would do much less than the first.",
    },
    // Your car radio fades in a tunnel, but light comes in from the far end.
    "18gjsqn": {
      idea: "fits-across", level: 2, options: [{ mistake: "too-weak", work: ["Something in the tunnel must swallow the waves,", "and the damp air is what is different there."] }, null, { mistake: "too-weak", work: ["Light gets through and radio does not,", "so light must be the stronger one."] }],
      solution: ["The walls of a tunnel, full of steel and wet rock, make it a pipe for radio waves.", "Only waves shorter than twice the width can run in it: about 20 m for a tunnel 10 m wide.", "AM waves are hundreds of meters long. They fade near the mouth, however strong the station is.", "Light waves are shorter than a thousandth of a millimeter. For them the tunnel is endlessly wide."],
      sense: "FM waves are 3 m long and fit, and they really do get in farther. That speaks for the fit and against damp air or strength.",
    },
    // At a certain frequency the signal in a pipe goes at 0.8 of the speed of light.
    "18zaep1": {
      idea: "two-speeds", level: 1,
      typed: [
        { value: 0.8, why: "That is the signal again. The crests have their own speed, and in a pipe it is above c.", mistake: "crests-or-signal", work: ["Signal and crests both at 0.8 c"] },
        { value: 1.2, why: "You put them as far above c as the signal is below it. The two multiply to c², they do not add up to 2 c.", mistake: "even-steps", work: ["1 + (1 − 0.8) = 1.2"] },
        { value: 1, why: "Only in the open do the crests run at c.", mistake: "as-in-the-open" },
        { value: 0.6, why: "That is ω₀/ω, the sine of the zigzag angle. The crests go at 1 divided by the root 0.8.", mistake: "stopped-early", work: ["√(1 − 0.8²) = 0.6"] },
      ],
      solution: ["The signal goes at c times the root, so here the root is 0.8.", "The crests go at c divided by the same root: 1 / 0.8 = 1.25.", "So they run at 1.25 times the speed of light."],
      sense: "1.25 × 0.8 = 1. One is above c and the other below, always.",
    },
    // The crests run at 1.25 c. A friend wants to send a message on them.
    rlygf7: {
      idea: "two-speeds", level: 2, options: [{ mistake: "crests-or-signal", work: ["The crests outrun light in there,", "so what rides on them does too."] }, { mistake: "as-in-the-open", work: ["Nothing runs faster than light,", "so the crests cannot either."] }, null],
      solution: ["The crests do run at 1.25 c. You can measure their distance and multiply by the frequency.", "But a wave that goes on evenly tells nobody anything. A message needs a change, such as a bump.", "The bump moves with the energy, at c times the root: 0.8 c.", "So the message arrives later than light in the open would, not earlier."],
      sense: "The spot of a lamp that sweeps over a far wall can also outrun light. Nobody on the wall can send anything with it to a neighbor.",
    },
    // Waves of 4 cm run in a pipe that is 4 cm wide. What angle do the zigzag waves make with the pipe?
    "15pvrvm": {
      idea: "two-speeds", level: 2,
      typed: [
        { value: 90, why: "You took λ/a, which is 1 here. Neighboring images send opposite waves, so half a wave of extra way is enough.", mistake: "half-or-whole", work: ["sin θ = 4/4 = 1", "θ = 90°"] },
        { value: 60, why: "That is the angle with the direction straight across, the one whose cosine is 0.5.", mistake: "upside-down", work: ["cos θ = 0.5, θ = 60°"] },
        { value: 45, why: "The angle does not grow evenly with the wavelength. Only its sine does.", mistake: "even-steps", work: ["0.5 × 90 = 45°"] },
        { value: 0.5, why: "That is the sine of the angle. One step is left: which angle has it?", mistake: "stopped-early", work: ["4 / 8 = 0.5"] },
      ],
      solution: ["The walls act as mirrors, so the pipe looks like a row of wires 4 cm apart, each opposite to its neighbors.", "They help one another in the direction where the way differs by half a wave: a sin θ = λ/2.", "sin θ = λ/(2a) = 4/8 = 0.5.", "The angle with the sine 0.5 is 30°."],
      sense: "The longest wave for this pipe is 8 cm, at 90°. At half of that the wave runs much more nearly along the pipe.",
    },
    // A pipe 5 cm wide and 2.5 cm high has its limit at 3 GHz. You send 5 GHz through it.
    "1263y8i": {
      idea: "power", level: 3,
      typed: [
        { value: 830, why: "You let the energy move at c. In the pipe it gets ahead only as fast as a signal, at 0.8 c.", mistake: "as-in-the-open", work: ["0.002766 × 3 × 10⁸ = 830,000 W"] },
        { value: 1037, why: "You divided by the root. That is the speed of the crests, and they carry no energy.", mistake: "crests-or-signal", work: ["3 × 10⁸ / 0.8 = 3.75 × 10⁸ m/s", "0.002766 × 3.75 × 10⁸ = 1,037,000 W"] },
        { value: 332, why: "You counted only the electric field. The magnetic one holds just as much again.", mistake: "part-left-out", work: ["⅛ ε₀ E₀² = 1.106 J in each cubic meter", "1.106 × 0.00125 × 2.4 × 10⁸ = 332,000 W"] },
        { value: 1328, why: "You used ½ ε₀ E₀². The field is at its top only in the middle and only for a moment.", mistake: "part-left-out", work: ["½ ε₀ E₀² = 4.425 J in each cubic meter", "4.425 × 0.00125 × 2.4 × 10⁸ = 1,328,000 W"] },
      ],
      solution: ["Both fields together hold on average ¼ ε₀ E₀² = ¼ × 8.85 × 10⁻¹² × 10¹² = 2.2125 J in each cubic meter.", "The opening is 0.05 × 0.025 = 0.00125 m², so there are 2.2125 × 0.00125 = 0.002766 J on each meter of pipe.", "The root is √(1 − (3/5)²) = √0.64 = 0.8, so the energy moves on at 0.8 × 3 × 10⁸ = 2.4 × 10⁸ m/s.", "Power is energy on each meter times meters each second: 0.002766 × 2.4 × 10⁸ = 664,000 W, or 664 kW."],
      sense: "Radar pulses have such a power, but for only about a millionth of a second each. So the average is more like that of an electric kettle.",
    },
    // In a pipe 3 cm wide with a closed end, the zeros are 4 cm apart.
    pk7bdl: {
      idea: "pipe-ruler", level: 2,
      typed: [
        { value: 8, why: "That is the wave in the pipe. In the open it is shorter.", mistake: "as-in-the-open", work: ["2 × 4 = 8 cm"] },
        { value: 3.33, why: "You took the 4 cm for the whole wave. From zero to zero is only half of it.", mistake: "half-or-whole", work: ["1/6² + 1/4² = 0.0903", "1/√0.0903 = 3.33 cm"] },
        { value: 2.81, why: "You put the width a in the place of 2a. Only half a wave fits across the pipe.", mistake: "half-or-whole", work: ["1/3² + 1/8² = 0.1267", "1/√0.1267 = 2.81 cm"] },
        { value: 10, why: "You added the squares of the lengths themselves. In the rule stands 1 over each of them.", mistake: "upside-down", work: ["√(6² + 8²) = 10 cm"] },
      ],
      solution: ["Two neighboring zeros are half a wave apart, so in the pipe the wave is g = 2 × 4 = 8 cm. And 2a = 6 cm.", "1/λ² = 1/(2a)² + 1/g² = 1/36 + 1/64 = 0.0434.", "λ = 1/√0.0434 = 4.8 cm."],
      sense: "It is shorter than 8 cm and shorter than 6 cm, as it must be. A wave longer than 6 cm could not run in this pipe at all.",
    },
    // A pipe is 5 cm wide and 2.5 cm high. Its first limit is at 3 GHz.
    "112h94e": {
      idea: "fits-across", level: 2,
      typed: [
        { value: 3, why: "That is where the first pattern begins. Asked is where another one joins it.", mistake: "stopped-early", work: ["30 / 10 = 3 GHz"] },
        { value: 12, why: "You fitted a whole wave into the height. Half a wave from floor to ceiling is enough.", mistake: "half-or-whole", work: ["30 / 2.5 = 12 GHz"] },
        { value: 6.71, why: "That is the pattern with one hump each way. The full sine across and the one turned on its side come in before it.", mistake: "part-left-out", work: ["15 × √((1/5)² + (1/2.5)²) = 6.71 GHz"] },
        { value: 4.5, why: "Limits do not come in even steps. The next pattern has two humps, or one hump over half the way, and both need twice the frequency.", mistake: "even-steps", work: ["3 + 1.5 = 4.5"] },
      ],
      solution: ["Two patterns can come next. A full sine across, m = 2: a whole wave must fit into 5 cm.", "In a billionth of a second light goes 30 cm, so waves of 5 cm have 30 / 5 = 6 GHz.", "Or half a sine from floor to ceiling, n = 1: half a wave must fit into 2.5 cm. That is again a wave of 5 cm, 6 GHz.", "So between 3 and 6 GHz only one pattern can run."],
      sense: "That both come in at the same place is no accident. The pipe is just twice as wide as it is high, and people build them so on purpose.",
    },
  },
};
