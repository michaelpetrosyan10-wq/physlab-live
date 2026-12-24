import { fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "field-not-change", habit: "change", name: "Went by the field, not its change",
    thinking: "A magnet pulls on a nail all the time, and a stronger magnet pulls harder. So it is natural to go by the field itself: a strong field should give a large voltage, and a weak one a small voltage.",
    why: [
      "Suppose that a coil with a magnet lying in it gave even a tiny steady voltage. It would light a small lamp tonight, tomorrow and a hundred years from now, while nothing is used up and nobody does any work. No such lamp has ever been found.",
      "Faraday's needle says the same. It twitched when he connected the battery. Then it stood still for as long as the strong current ran, and it twitched the other way when he took the battery off.",
    ],
    fix: "Do not ask how strong the field through the loop is. Ask how much it is growing or shrinking at this moment.",
    always: "Strong is not enough. Ask what is changing, and how fast.",
  },
  {
    id: "helps-itself", habit: "direction", name: "Let the current help the change",
    thinking: "You knew that something pushes here, and you gave it the direction that goes along with what is happening. In daily life pushes often do help each other, like two people behind one car.",
    why: [
      "Follow your answer for a few seconds. If a ring pulled a falling magnet in, the magnet would get faster. Faster means more current, more current means a harder pull, and so on. You would have motion and heat out of nothing.",
      "Try it with a small motor from a broken toy. Spin the shaft with your fingers, then twist its two bare wires together and spin it again. Now a current can flow, and the shaft is clearly harder to turn. It never runs away by itself.",
    ],
    fix: "Say first what is changing: something comes nearer, grows, shrinks, or spins up. Then let the current work against just that.",
    always: "First name the change. What it causes works against it.",
  },
  {
    id: "fights-field", habit: "change", name: "Let it fight the field",
    thinking: "Lenz's rule says that the current opposes something, and what is there to be opposed seems to be the field of the magnet. While that field grows the two come to the same thing, so this way of thinking is often right.",
    why: [
      "Take the magnet away from a ring. If the current always worked against the field, the ring would now push the magnet off and help it leave. You would gain motion for nothing.",
      "What is happening is that the field in the ring gets weaker. The current works against that, so it props the field up, and the ring tugs at the magnet. Think of someone who dislikes every change: you come in and they push you out, you leave and they hold on to your sleeve.",
    ],
    fix: "Ask whether the field through the loop is growing or shrinking. Growing: the current works against it. Shrinking: the current holds it up.",
    always: "Growing field, push against it. Shrinking field, hold it up.",
  },
  {
    id: "used-up", habit: "names", name: "Thought that something gets used up",
    thinking: "A lamp needs electricity and a battery runs empty. So it seems that something goes in and stays there, and that whoever feeds the lamp must bring in more of it.",
    why: [
      "Look at a bicycle chain. The links run from the pedals to the wheel and come back, and none is used up. What goes over to the wheel is work. In a circuit the charges are the links. If any stayed in the lamp, it would be crammed full in no time.",
      "The magnet is not used up either. A bicycle dynamo can light its lamp for twenty years with the same magnet. What it takes every evening is work from your legs.",
    ],
    fix: "The charge goes around and comes back. What is handed over is energy. So ask who does the work.",
    always: "Charge goes around, energy is handed over. Look for who pays.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "You found something that really plays a part, and you answered with it alone. It is easy to stop there, because what you found is true.",
    why: [
      "Look at a closed wire frame that flies through an even field. In its front side the charges are pushed with 1 volt, say. True! But in the back side they are pushed just as hard, and around the frame the two work against each other. One side gives 1 volt, and the whole frame gives nothing.",
      "A motor is the same story. The battery pushes with 12 volts, and the spinning loop pushes back with 10. Whoever looks only at the battery expects six times the current that really flows.",
    ],
    fix: "Go once around the whole circuit, or once through the whole question, and write down everything that has a say. Then put it together.",
    always: "Go all the way around before you answer.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then put them together the other way around: multiplied where you should divide, added where you should subtract, or let two of them change places. When several letters stand side by side in a formula, it turns over easily.",
    why: [
      "Make one number huge and see what should happen. A wire that moves a thousand times as fast must give more volts, not fewer. If your way gives fewer, it is turned over.",
      "The same in a power line. The same power at a higher voltage needs less current, because each unit of charge carries more. If your current grew along with the voltage, you multiplied where you should have divided.",
    ],
    fix: "Before you trust a formula, say it in words: more of this gives more, or less, of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "units-slipped", habit: "units", name: "Lost a unit on the way",
    thinking: "Fields come in microtesla, voltages in millivolts, widths in centimeters, turns by the second or by the minute. Your digits are right, and one of these small words got lost.",
    why: [
      "A pipe 10 cm across is a tenth of a meter. Put in 10, and the formula takes it for a pipe as wide as a house is high. The water would then seem to creep along a hundred times too slowly.",
      "Something you know is a good test. The wings of an airliner collect less than one volt. If a short wire in a weak field seems to give 600 volts, a milli or a micro is missing.",
    ],
    fix: "Turn everything into meters, seconds, volts, amperes, watts and tesla before the first calculation, and into the unit that is asked for at the end.",
    always: "Meters, seconds, volts, tesla first. Then calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Take a village that needs 1 million watts at 10,000 volts. On the way you find 100. That is a current, in amperes. A loss is a power, in watts, so 100 cannot be the loss.",
      "Another sign: those 100 amperes are the same whether the line is one kilometer long or a hundred. The loss has to depend on the line. So one step must still be missing.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "wrong-voltage", habit: "names", name: "Took the wrong voltage",
    thinking: "The line carries 100,000 volts, and there is a formula V² / R for heat. Both are true. But two different voltages are called V here, and they do not belong together.",
    why: [
      "A bird sits on one wire of a 100,000 volt line, and nothing happens to it. Both its feet are on the same wire, and between them there is less than a hundredth of a volt. The 100,000 volts lie between this wire and the other one, not along the wire.",
      "Along the line there is only what it takes to push the current through: I times R. With 100 amperes and 10 ohms that is 1,000 volts. Put these into V² / R and you get 100,000 watts, just as with I² R.",
    ],
    fix: "Ask between which two points the voltage lies. For the heat in the line it must be from one end of the line to the other. The safe way is I² R.",
    always: "For the loss in a line, find the current first. Then I² R.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Mixed up evenly and squared",
    thinking: "In this lesson some things grow evenly, like the voltage with the speed, and some with the square, like the heat with the current. They turn up side by side, and you used one rule where the other one belongs.",
    why: [
      "Send twice the current through a wire. Twice as many charges go through each second, and each of them needs twice the push. Twice times twice is four times the heat. With numbers: 10 amperes through 2 ohms give 10 × 10 × 2 = 200 watts, and 20 amperes give 20 × 20 × 2 = 800.",
      "Now turn a generator twice as fast. The same flux comes and goes in half the time. That makes twice the voltage, and there is no second reason for more. So here it is only twice.",
    ],
    fix: "Before you scale, ask in how many ways the change comes in. Once: it goes evenly. Twice: it goes with the square.",
    always: "Voltage goes evenly with the speed. Heat goes with the current squared.",
  },
  {
    id: "copper-not-magnetic", habit: "everyday", name: "Magnets do nothing to copper",
    thinking: "You may have held a magnet to a copper coin or an aluminum can, and nothing happened. From there it is a short step to say that such metals and magnets have nothing to do with each other.",
    why: [
      "What you tried was a magnet at rest. Slide a strong magnet quickly over a thick plate of aluminum, and you feel it being held back, as if you drew it through honey. Stop, and the force is gone.",
      "It is not the metal that pushes but the currents in it. They need two things: a metal that conducts well, and a field that changes. Copper conducts far better than iron, so it does this better than iron.",
    ],
    fix: "Ask two questions: does it conduct, and does the field in it change? If both are true, there are currents, and they push.",
    always: "If it conducts and the field changes, it pushes back, magnetic metal or not.",
  },
  {
    id: "battery-is-all", habit: "everyday", name: "No battery, no current",
    thinking: "Switch off a lamp at home and it goes dark at once. So it seems that a current lives only as long as a battery or an outlet feeds it, and that nothing else can make one.",
    why: [
      "Look at the old kind of bicycle lamp, with a dynamo on the tire. There is a magnet, a coil and your legs, and no battery anywhere. It shines as long as you ride.",
      "And a current that is already running has something of a loaded cart. The battery was needed to get it going. When you let go of a cart, it rolls on. The energy sits in the field of the coil now, and it has to come out somewhere before the current can end.",
    ],
    fix: "A changing field drives a current just as a battery does. Look for a field that grows, shrinks or moves.",
    always: "Ask where the energy is now, not only where the battery is.",
  },
  {
    id: "lamp-decides", habit: "cause", name: "Let the lamp choose the current",
    thinking: "A lamp made for 0.2 amperes takes 0.2 amperes, every evening, for years. So the 0.2 seems to belong to the lamp, whatever feeds it.",
    why: [
      "Those 0.2 amperes are what the voltage of the battery can push through this lamp. Put the lamp on twice the voltage and more flows. The lamp never had a say of its own.",
      "After the switch has opened, the coil is in charge. Its 5 amperes cannot stop at once, and the only road left goes through the lamp. The voltage climbs to whatever it takes to push 5 amperes through it.",
    ],
    fix: "Ask who is in charge. With a battery it is the voltage, and the current follows. With a coil that has just been cut off it is the current, and the voltage follows.",
    always: "A battery sets the voltage. A coil sets the current, for a moment.",
  },
  {
    id: "moves-with-field", habit: "viewpoint", name: "Forgot who moves past whom",
    thinking: "You went by how fast the magnet, the field or the metal moves as you see it from outside. Most of the time that is enough, because one of the two stands still.",
    why: [
      "Look out of a train at another train that goes the same way at the same speed. It seems to stand still. In the same way a rotor that turns exactly as fast as the field sees a field at rest. For the rotor nothing changes, so there is no current and no push.",
      "The metal knows only how fast the field goes past it. If the field makes 50 turns a second and the rotor 49, then the field passes the rotor once a second, not 50 times.",
    ],
    fix: "Sit down on the metal in your mind and look at the magnet from there. How does it move, seen from your seat?",
    always: "Subtract the two speeds. Only the difference makes current.",
  },
  {
    id: "keeps-its-way", habit: "direction", name: "Thought the push never turns around",
    thinking: "The field stays as it is and the motion goes on. So the push should go on too, in the same sense, all the way around.",
    why: [
      "Turn a compass needle a little to the left of north and let go. It goes back to the right. Turn it to the right, and it goes back to the left. The twist always leads home, so it changes its sense as soon as the needle has passed north. A loop with a steady current is such a needle.",
      "Or slide a wire frame through a field. In the front side and in the back side the charges are both pushed to your left, say. Now walk around the frame with a finger. Along the front you go left, along the back you go right. Once the push is with you, and once against you.",
    ],
    fix: "Follow one side of the loop through a whole turn, or one finger around the whole frame. Note at each place whether the push is with you or against you.",
    always: "Half a turn later, the push points the other way around.",
  },
  {
    id: "brake-holds-still", habit: "limits", name: "Let the brake win completely",
    thinking: "The swirling currents act against the motion, and they can be strong. So it seems that they should slow the thing down until it stands still, as a brake on a bicycle does.",
    why: [
      "The pads of a bicycle brake grip the wheel even when it stands, so they can hold you on a hill. The swirls are there only while something moves. Slower motion means weaker swirls, and at rest there are none.",
      "Think of a spoon in a jar of honey. The honey slows it down and never holds it. The spoon sinks at the speed at which the honey pushes just as hard as the spoon is heavy.",
    ],
    fix: "Look for the speed at which the push of the swirls just balances what drives the motion. It goes on at that speed.",
    always: "No motion, no swirls. They can slow a thing but never hold it.",
  },
];

/** Does a real mistake happen to give the right number, as with a resistance of 1 ohm? Then nobody could tell the two apart, and a wrong way would be praised. */
const byChance = (made: Made): boolean => made.wrong.some((w) => Math.abs((w.value as number) - (made.right.value as number)) <= 0.031 * Math.abs(made.right.value as number));
/** The same problem, sometimes with choices instead of a box to type in. The right one may stand anywhere among them. */
const either = (r: Random, made: Made | null, share = 0.35): Made | null => {
  if (made?.typed && byChance(made)) return null;
  if (!made?.typed || !r.chance(share) || [made.right, ...made.wrong].some((c) => /^10[⁻⁰¹²³⁴-⁹]/.test(num(c.value as number)))) return made;
  const { typed, ...rest } = made, text = (v: Made["right"]["value"]) => (v === 1 && typed.unit === "times" ? "Just as much as usual" : `${Number.isInteger(v) || Math.abs(v as number) < 1e-3 ? plain(v as number) : num(round(v as number, 4))} ${typed.unit}`);
  const at = made.right.value as number, low = r.shuffle(made.wrong.filter((w) => (w.value as number) < at)), high = r.shuffle(made.wrong.filter((w) => (w.value as number) > at));
  const take = Math.min(3, low.length + high.length), below = r.int(Math.max(0, take - high.length), Math.min(low.length, take));
  return { ...rest, right: { ...made.right, text: text(at) }, wrong: [...low.slice(0, below), ...high.slice(0, take - below)].map((w) => ({ ...w, text: text(w.value) })) };
};
/** Small numbers with their zeros, as the lesson writes them: 0.00004 and not 4 × 10⁻⁵. */
const plain = (x: number): string => (Math.abs(x) < 1e-3 && Math.abs(x) >= 1e-6 ? String(round(x, 3)) : num(x));
/** "Twice as fast", "half as fast", "3 times as fast", and the time that goes with it. */
const by = (k: number): string => (k === 2 ? "twice" : k === 0.5 ? "half" : `${num(k)} times`);
const inTime = (k: number): string => (k === 0.5 ? "twice the time" : k === 2 ? "half the time" : k === 3 ? "a third of the time" : k === 4 ? "a quarter of the time" : `${num(1 / k)} times the time`);
/** Whole numbers with all their digits, as on the label of a machine: 5,000,000. */
const whole = (n: number): string => (Math.abs(n) >= 1e6 && Math.abs(n) < 1e11 ? Math.round(n).toLocaleString("en-US") : num(n));
/** Situations and calculations take turns. `share` says how often there is something to calculate. */
const mix = (cases: ReturnType<typeof fromCases>, sums: (r: Random, level: Level) => Made | null, share: Record<Level, number>) => (r: Random, level: Level) => (r.chance(share[level]) ? sums(r, level) : cases(r, level));

const ideas: Idea[] = [
  {
    id: "motor", name: "What keeps a motor turning", concept: true,
    spot: "A loop with a current sits in a magnetic field, a motor starts, runs or gets stuck, or one machine is used forward and backward.",
    teach: [
      "Take a compass and a bar magnet. Hold the magnet so that the needle swings toward it. Just before the needle arrives, turn the magnet end for end, and the needle has to swing on for another half turn. Do it again, and again. If you keep the beat, the needle spins. That is a motor, and your hand is its switch.",
      "In a real motor the needle is a loop of wire, because a loop with a current is a magnet too. Turn its current around, and its two poles change places. The split ring on the shaft does this by itself, always just as the loop arrives. So it keeps the beat at any speed.",
      "Now the other half of the story. The wires of the spinning loop move through a field, so a voltage appears in them, against the battery. Take a battery of 12 volts and a loop that makes 10 volts of its own. Only 2 volts are left to push the current through the wire. In the first moment, while it stands, there are all 12, and the current is six times as large. That is why a motor is greedy when it starts, and why it burns when it is stuck.",
    ],
    see: {
      demo: { plot: "generator" },
      guess: "Think of this coil as the coil of a motor that runs on 12 volts. While it spins, it makes this voltage against the battery. How many turns a second does it take until the peak has grown to 12 volts? Guess, then try.",
      saw: "At 40 turns a second the peak is 12 volts. Then nothing is left over to drive a current. So on a 12 volt battery this motor could not spin much faster than that, and with work to do it runs slower.",
    },
    plan: [
      "Ask where the loop wants to go: to the place where its axis lies along the field.",
      "Ask what happens to its current just then. Turned around, it goes on. Not turned around, it comes to rest there.",
      "If it spins, remember that it is a generator at the same time, with a voltage against the supply.",
      "Current = (voltage of the supply − its own voltage) / resistance. While it stands, its own voltage is zero.",
    ],
    say: {
      ask: "Why do the lights in an old house dim for a moment each time the refrigerator starts?",
      points: ["A motor that spins makes a voltage against the supply", "In the first moment it stands still, so this voltage is missing", "Then only the resistance of the wire holds the current back, and the current is very large", "The large current uses up a part of the voltage in the wires of the house"],
      model: "While the motor of the refrigerator runs, its own coils work as a generator and push against the supply, so only a modest current flows. In the first moment it stands still and nothing pushes back. Then a very large current flows, and the wires of the house lose some voltage on it. The lamps get less than usual and shine weaker, until the motor is up to speed.",
    },
    step: "First, the motor",
    before: { lesson: "magnets-and-coils", what: "why a loop with a current is a small magnet that a field turns" },
    make: mix(fromCases({
      1: [
        (r) => {
          const [thing, place] = r.pick([["A flat coil hangs on a thin thread", "between the poles of a large magnet"], ["A square loop of wire can turn freely on a pin", "in an even magnetic field"], ["A small coil floats on a cork in a bowl of water", "halfway between two large magnets that face each other"]] as const);
          return {
            question: `${thing} ${place}. A battery keeps a steady current in it. Where does it come to rest?`,
            right: ["With its axis along the field", "There the pushes on its sides no longer turn it. On either side of this place they turn it back."],
            wrong: [["Nowhere, it goes on turning as long as the current flows", "The twist turns around when the coil has passed the lined-up place. For a motor somebody has to turn the current around each time.", "keeps-its-way"], ["Outside the field, because the field pushes it away", "One side is pushed one way, and the other side the opposite way. Both together turn the coil, but they do not carry it off.", "one-part-only"]],
            solution: ["A loop with a current is a small magnet. Its axis is the needle.", "A field turns every needle until it lies along the field.", "If it swings past, the twist pulls it back. So after a few swings it rests there."],
            sense: "A compass does just the same in the field of the Earth.",
            because: "At this place the energy of the loop in the field is lowest. To turn it away in either direction you would have to do work.",
          };
        },
        (r) => {
          const what = r.pick(["toy car", "electric toothbrush", "hand-held fan", "toy boat"]);
          return {
            question: `The motor in ${an(what)} runs on a battery, and a split metal ring sits on its shaft. What is the split in the ring for?`,
            right: ["It turns the current in the loop around every half turn", "Each time the loop has lined up with the field, its current is turned around, and it is pushed on for another half turn."],
            wrong: [["It keeps the current in the loop always going the same way around", "Then the loop would line up with the field and stay there.", "keeps-its-way"], ["It lets the current get onto the turning shaft, and that is all", "It does that too. But two whole rings would do as much, and with them the loop would only swing and stop.", "one-part-only"]],
            solution: ["With a steady current the loop turns until its axis lies along the field, and stops.", "To go on, it must be pushed away from this place. For that its current has to be turned around.", "The two halves of the ring change contacts each half turn, just at the right moment."],
            sense: "Two such changes in every turn: a motor with 50 turns a second does it 100 times a second.",
            because: "Follow one side of the loop. On its way up it needs a push upward, and on its way down a push downward. In a steady field only a turned-around current can do both.",
          };
        },
        (r) => {
          const k = r.pick(["twice", "three times", "half"] as const), more = k !== "half";
          return {
            question: `In a meter a small coil with a pointer sits in the field of a magnet, held back by a soft spring. The current in the coil becomes ${k} as large. What does the pointer do?`,
            right: [`It moves to a place ${more ? "farther out" : "nearer to zero"} and stays there`, "The field twists harder or less hard, and the pointer stops where the spring twists back just as hard."],
            wrong: [["It begins to spin, because a field turns a coil around and around", "The twist only leads toward the lined-up place, and here the spring stops it before that.", "keeps-its-way"], ["It stays where it is, because the spring is the same as before", "The spring is the same, that is true. But the twist of the field is not, and the pointer stops where the two are equal.", "one-part-only"]],
            solution: ["Two things twist the coil: the field with its current, and the spring against it.", `The current is ${k} as large, so the field twists ${k} as hard.`, `The spring twists harder the farther it is wound. So the pointer goes ${more ? "farther out" : "back toward zero"} until both are equal again.`],
            sense: "In a real meter the poles are curved, so that the twist is the same at every angle. Then the scale has even steps.",
            because: "Without a spring any current, however small, would turn the coil all the way to the lined-up place, and the meter could only say yes or no.",
          };
        },
        (r) => {
          const what = r.pick(["the motor of an old toy car", "a small motor from a broken printer", "the motor of a hand-held fan"]), who = r.pick(PEOPLE);
          return {
            question: `${who} takes ${what}, joins its two wires to a tiny lamp, and spins the shaft quickly by hand. There is no battery. What happens?`,
            right: ["The lamp lights up", "The wires in it now move through the field of its magnet, and that drives a current. The motor has become a generator."],
            wrong: [["Nothing, because there is no battery", "A battery is one way to drive a current. Wires that move through a magnetic field are another.", "battery-is-all"], ["Nothing, because a motor is made to take electricity, not to give it", "That is how it is mostly used. But the same loop in the same field works in both directions.", "one-part-only"]],
            solution: ["In the motor there are loops of wire in a magnetic field.", "Turn the shaft, and the charges in the wires are carried through the field. The field pushes them along the wire.", "With the lamp joined on there is a way around, so a current flows."],
            sense: "The energy for the light comes from the hand, and the shaft gets a little harder to turn.",
            because: "Many electric cars do it all day. When they brake, the wheels turn the motor, and the motor fills the battery.",
          };
        },
      ],
      2: [
        (r) => {
          const what = r.pick(["The bit of a drill gets stuck in a wall", "The dough in a kitchen mixer is so stiff that the hook stops", "A stick gets caught in a fan, and the blades stop", "A stone blocks the wheel of a toy car"]);
          return {
            question: `${what}, but the motor stays switched on. Soon it gets hot and smells burnt. Why?`,
            right: ["It no longer makes a voltage against the supply, so a much larger current flows", "Only a spinning motor pushes back. A stuck one is just a piece of wire on the supply."],
            wrong: [["The current piles up in the motor because it cannot get on", "Nothing piles up. As much charge leaves the motor as goes in. There is just much more of it each second.", "used-up"], ["The same current as before now makes heat instead of motion", "The energy does become heat, that is true. But the current is not the same. It has grown many times over.", "one-part-only"]],
            solution: ["While it spins, the motor works as a generator too, with a voltage against the supply.", "Stuck, its wires do not move through the field any more, and this voltage is gone.", "Now the whole supply pushes current through the thin wire. The heat goes with the square of the current, and the wire burns."],
            sense: "Switch it off at once when it gets stuck, and it survives.",
            because: "A fuse often goes at this moment, and a fuse goes only when the current gets larger.",
          };
        },
        (r) => {
          const split = r.chance(0.5), who = r.pick(["A bicycle dynamo", "A small hand generator", "A generator in a school laboratory"]);
          return split ? {
            question: `${who} brings its current out through a split ring, whose two halves change contacts every half turn. What comes out?`,
            right: ["A current that always goes the same way, but in bumps", "In the loop it goes back and forth. The ring turns it around just when it would change its way."],
            wrong: [["A current that goes back and forth", "In the loop itself it does. But each time it is about to turn around, the halves of the ring change contacts.", "one-part-only"], ["A perfectly even current, as from a battery", "Twice in each turn the sides of the loop move along the field, and then the voltage drops to zero for a moment.", "keeps-its-way"]],
            solution: ["Each side of the loop moves up through the field, and half a turn later down. So in the loop the voltage goes back and forth.", "The split ring changes the contacts at just the moment when the voltage passes through zero.", "So outside the current always goes the same way. In between it drops to zero, twice in each turn."],
            sense: "With many loops at different angles the bumps fill each other's gaps.",
            because: "Run the machine as a motor: a steady battery outside and a current that changes its way inside. Backward it is the same: back and forth inside, one way outside.",
          } : {
            question: `${who} brings its current out through two whole rings on the shaft, one for each end of the loop. What comes out?`,
            right: ["A current that goes back and forth", "Each side of the loop moves up through the field and then down, so the push on its charges turns around every half turn."],
            wrong: [["A current that always goes the same way, because the shaft always turns the same way", "The shaft does. But each side of the loop goes up on one half of the turn and down on the other.", "keeps-its-way"], ["None, because the field of the magnet does not change", "The field is steady, that is true. But the loop turns in it, so the field through the loop changes all the time.", "one-part-only"]],
            solution: ["Follow one side of the loop. For half a turn it moves up through the field, and then it moves down.", "The push on the charges goes with the motion, so it turns around every half turn.", "A whole ring always joins the same end of the loop to the same wire. So the current outside goes back and forth too."],
            sense: "The outlets in your walls give this kind of current, turned around about a hundred times a second.",
            because: "After a full turn everything is as at the start, also the flux through the loop. So it must fall as much as it rises, and the voltage must go both ways.",
          };
        },
        (r) => {
          const what = r.pick(["a toy motor", "a small motor from an old tape player", "the motor of a model train"]);
          return {
            question: `You turn the shaft of ${what} with your fingers. First its two wires hang free. Then you twist their bare ends together. What do you feel?`,
            right: ["It gets harder to turn with the wires joined", "Now the current has a way around. It flows, and the field pushes back on it."],
            wrong: [["No difference, because there is no battery", "Your fingers take the place of the battery. The moving wires have a voltage in both cases, and with the ends joined a current flows.", "battery-is-all"], ["It gets easier, because the current helps to turn it", "Then it would soon turn by itself, and faster and faster. The current works against what makes it.", "helps-itself"]],
            solution: ["The wires inside move through the field, so there is a voltage in both cases.", "With free ends no current can go around. No current, no push.", "Joined, there is a way around. The current flows, and by Lenz's rule it works against your turning."],
            sense: "Try it. With a motor from a toy the difference is easy to feel.",
            because: "The current warms the wire. That energy has to come from somewhere, and only your fingers do any work here.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["A home-made motor with a single loop", "A very simple toy motor with only one loop", "A model of a motor with one flat coil"]);
          return {
            question: `${what} runs well. But sometimes it does not start when you switch it on, and then you have to give it a nudge. In which position did it stop?`,
            right: ["With its axis along the field", "There the pushes only stretch the loop. They have no twist, so nothing gets it going."],
            wrong: [["With its axis across the field, because its two sides are pushed opposite ways", "Opposite pushes on two different sides are just what turns a loop. In this position the twist is largest.", "one-part-only"], ["In no special position, for the push is the same all around", "The twist changes with the angle. It is largest with the axis across the field, and zero with the axis along it.", "keeps-its-way"]],
            solution: ["The field turns the loop toward the place where its axis lies along the field.", "The nearer it comes, the smaller the twist. At the place itself it is zero.", "A running motor is carried past this point by its own motion. One that has stopped just there has nothing to start it."],
            sense: "So real motors have several loops at different angles. One of them always has a good twist.",
            because: "Think of pushing on a door straight toward its hinge. However hard you push, it does not turn.",
          };
        },
        (r) => {
          const what = r.pick(["An electric car", "An electric bicycle with a motor in the wheel", "An electric train"]);
          return {
            question: `${what} rolls down a long hill. The wheels turn the motor so fast that its own voltage gets higher than the voltage of the supply. What happens now?`,
            right: ["The current turns around, energy flows back, and the ride is braked", "The higher voltage wins. The motor now pushes current into the supply, and it takes the energy from the motion."],
            wrong: [["The motor pushes even harder, and it all goes faster and faster", "Then it would gain motion and electricity at once, from nothing.", "helps-itself"], ["The motor takes no more current, and otherwise it makes no difference", "The current through zero is right for one moment, when both voltages are equal. Beyond that it flows the other way, and pushes the other way.", "one-part-only"]],
            solution: ["The current is (supply − own voltage) / resistance.", "When its own voltage is the larger one, this is below zero: the current runs the other way.", "With the current the push turns around too. So the motor holds the wheels back, and what the hill gives flows into the supply."],
            sense: "Nothing had to be switched over. The same machine passes from motor to generator by speed alone.",
            because: "Count the energy. The battery is being charged, and only the falling weight can pay for that. So the motor has to take something from the motion.",
          };
        },
        (r) => {
          const wound = r.chance(0.5), what = r.pick(["A small motor", "The motor of a toy", "An old motor from a workshop"]);
          return wound ? {
            question: `${what} has a split ring, and instead of a magnet it has a second coil that makes the field. The same current goes through both. You feed it with a current that goes back and forth 50 times a second. What does it do?`,
            right: ["It runs, always the same way around", "Whenever the current turns around, the field turns around at the same moment. The push stays the same way."],
            wrong: [["It shakes back and forth, because the current keeps turning around", "That would be so with a permanent magnet. Here the field turns around together with the current.", "one-part-only"], ["Nothing, because current and field are both zero on average", "Each of them is. But the push goes with the two multiplied, moment by moment. Both are plus together or minus together, and minus times minus is plus.", "one-part-only"]],
            solution: ["The push on a wire depends on the current in it and on the field.", "Here both come from the same current. When it turns around, both turn around.", "Two times around is as before. So the push has the same sense in both halves of the cycle, and the split ring does its usual work."],
            sense: "Drills and vacuum cleaners have motors like this one. They run on direct current as well.",
            because: "Swap the two wires of this motor at a battery. It still turns the same way. A back and forth current only swaps them 100 times a second.",
          } : {
            question: `${what} has a split ring and a permanent magnet. It runs well on a battery. Now you feed it with a current that goes back and forth 50 times a second. What does it do?`,
            right: ["It hums and shakes, but does not get going", "The field of the magnet stays, and the current turns around 100 times a second. So the push does as well, long before the motor has made a turn."],
            wrong: [["It runs as on the battery, because the split ring sorts the current out", "The ring turns the current around once in each half turn of the shaft. It knows nothing of the 50 cycles outside.", "one-part-only"], ["It runs, only more slowly, because each push still moves it on a little", "The pushes do not all go the same way around. Each one takes back what the one before it gave.", "keeps-its-way"]],
            solution: ["The direction in which such a motor turns depends on the direction of the current.", "Here that direction changes 100 times a second.", "So it is pushed one way and the other in turn, for a hundredth of a second each. It shakes in place."],
            sense: "A toy motor on such a supply hums, and it can get too hot.",
            because: "Swap the battery wires by hand once a minute and it runs a minute one way, a minute the other. Do it faster and faster, and it never gets up to speed.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `Two equal toy motors are joined by two wires, with no battery. ${who} spins the shaft of the first one by hand, and the second one spins too. Now a friend holds the second shaft still. What does ${who} feel?`,
            right: ["The first shaft gets harder to turn", "The second motor no longer makes a voltage against the first. So the current grows, and with it the push against the hand."],
            wrong: [["The first shaft gets easier to turn, because the second motor takes nothing any more", "It does no work any more, but its wire is still there, and more current flows through it than before. All of it turns into heat, and the hand has to pay.", "used-up"], ["No difference, because the wires between them are the same", "The wires are. But a spinning motor makes a voltage of its own, and one that is held does not.", "one-part-only"]],
            solution: ["The first motor works as a generator, and the second one as a motor.", "While the second one spins, it makes a voltage against the first, and only little current flows.", "Held still, it makes none. The current grows, and the push against the turning hand grows with it."],
            sense: "It is the same thing that lets a stuck drill burn out, seen from the power station.",
            because: "Think of the extreme case. If the second motor had no friction at all, it would spin just as fast as the first, the two voltages would cancel, and no current and no push would be left.",
          };
        },
      ],
    }), (r, level) => {
      const [what, supplies] = r.pick([["electric scooter", [24, 36, 48]], ["model airplane", [6, 9, 12]], ["garden pump", [12, 24]], ["hand drill", [9, 12, 18]], ["robot arm", [6, 9, 12, 24]], ["fan in a car", [12]], ["toy train", [9, 12, 18]]] as const);
      const V = r.pick<number>(supplies), R = r.pick([0.5, 1, 1.5, 2, 3, 4]), own = round(V * r.pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9]), 3), I = (V - own) / R;
      if (I < 0.2 || V / R > 40) return null;
      /** What the battery gives is what drives the shaft and what heats the wire. The current for which that comes out. */
      const balance = (back: number) => solve((i) => V * i - back * i - i * i * R, 1e-3, 1e3);
      if (level < 3) return either(r, {
        question: `The motor of ${an(what)} runs on ${V} volts. Its wire has a resistance of ${num(R)} ${R === 1 ? "ohm" : "ohms"}. While it spins, it makes ${num(own)} volts of its own against the supply. What current flows?`,
        right: { value: I, why: `Only ${V} − ${num(own)} = ${num(V - own)} V are left to push the current through ${num(R)} Ω. That gives ${num(I)} A.` },
        wrong: [
          { value: V / R, why: "That is the current of a motor that is stuck. While it spins, its own voltage works against the supply.", mistake: "one-part-only", work: [`${V} / ${num(R)} = ${num(V / R)} A`] },
          { value: (V + own) / R, why: "You let the two voltages help each other. The motor's own voltage works against the supply.", mistake: "helps-itself", work: [`${V} + ${num(own)} = ${num(V + own)} V`, `${num(V + own)} / ${num(R)} = ${num((V + own) / R)} A`] },
          { value: own / R, why: "You used only the motor's own voltage. What drives the current is what the supply has more than that.", mistake: "one-part-only", work: [`${num(own)} / ${num(R)} = ${num(own / R)} A`] },
          { value: V - own, why: `${num(V - own)} volts are left over. Now find the current that they push through the wire.`, mistake: "stopped-early", work: [`${V} − ${num(own)} = ${num(V - own)}`] },
        ],
        typed: { unit: "A", hint: "Two voltages work against each other. What is left of the supply? Then divide by the resistance." },
        solution: [`The supply pushes with ${V} V, and the spinning motor pushes back with ${num(own)} V.`, `What is left is ${V} − ${num(own)} = ${num(V - own)} V.`, `Through ${num(R)} Ω that drives ${num(V - own)} / ${num(R)} = ${num(I)} A.`],
        sense: `If the motor gets stuck, its own voltage is gone, and ${num(V / R)} A flow. That is ${by(V / R / I)} as much.`,
        proof: () => balance(own),
      });
      const fast = r.pick([1200, 1500, 2000, 2400, 3000]), share = r.pick([0.5, 0.6, 0.75, 0.8]), slow = fast * share, back = own * share, now = (V - back) / R;
      if (Math.abs(now - I) < 0.2 * now) return null;
      return either(r, {
        question: `The motor of ${an(what)} runs on ${V} volts, and its wire has ${num(R)} ${R === 1 ? "ohm" : "ohms"}. At ${num(fast)} turns a minute it makes ${num(own)} volts of its own against the supply. Now it has to work harder and slows down to ${num(slow)} turns a minute. What current flows then?`,
        right: { value: now, why: `Its own voltage goes with the speed: ${num(own)} × ${num(slow)} / ${num(fast)} = ${num(back)} V. That leaves ${num(V - back)} V, and ${num(V - back)} / ${num(R)} = ${num(now)} A.` },
        wrong: [
          { value: I, why: "That was the current at the higher speed. Slower wires make less voltage, so less of the supply is held back.", mistake: "one-part-only", work: [`(${V} − ${num(own)}) / ${num(R)} = ${num(I)} A`] },
          { value: I * share, why: "You let the current go with the speed. It is the motor's own voltage that goes with the speed, and the current grows when that gets smaller.", mistake: "upside-down", work: [`${num(I)} × ${num(slow)} / ${num(fast)} = ${num(I * share)} A`] },
          { value: V / R, why: "That is the current of a motor that stands still. This one still turns and still pushes back.", mistake: "one-part-only", work: [`${V} / ${num(R)} = ${num(V / R)} A`] },
          { value: back / R, why: "You used only the motor's own voltage. What drives the current is what the supply has more than that.", mistake: "one-part-only", work: [`${num(back)} / ${num(R)} = ${num(back / R)} A`] },
        ],
        typed: { unit: "A", hint: "First find the voltage that the motor makes at the lower speed. It goes evenly with the speed." },
        solution: [`Its own voltage comes from wires that move through the field, so it goes evenly with the speed.`, `At ${num(slow)} turns a minute it is ${num(own)} × ${num(slow)} / ${num(fast)} = ${num(back)} V.`, `Of the supply ${V} − ${num(back)} = ${num(V - back)} V are left.`, `They drive ${num(V - back)} / ${num(R)} = ${num(now)} A through the wire.`],
        sense: `Before, it took ${num(I)} A. A motor that works harder turns slower and takes more current, all by itself.`,
        proof: () => balance(back),
      });
    }, { 1: 0, 2: 0.4, 3: 0.4 }),
  },
  {
    id: "moving-wire", name: "A wire that cuts through a field",
    spot: "A wire, a wing, an axle or flowing water moves across a magnetic field, and a voltage is asked for or given.",
    teach: [
      "Picture people standing in a long train car, and a rule that says: whoever is carried forward gets pushed to the left. As the car rolls, everybody drifts toward the left wall, and it gets crowded there. The charges in a wire are such passengers. You carry them forward, the field pushes them along the wire, and one end gets crowded with charge. That is the voltage.",
      "Three things make it larger. Carry the charges faster, and each one is pushed harder. Use a stronger field, and each one is pushed harder too. Take a longer wire, and the push goes on over a longer way. Twice of any one gives twice the voltage. With 1 m of wire at 1 m/s in 1 tesla you get 1 volt. So voltage = v B L.",
      "Then walk around the whole circuit. If the way back is carried along through the same field, its charges are pushed to the same side, and that works against the current. Only the difference between the parts can drive anything.",
    ],
    plan: [
      "Turn everything into meters, meters per second, tesla and volts.",
      "Check the directions. Only the part of the field at right angles to both the wire and the motion counts.",
      "Use voltage = v B L, or solve it for what is asked.",
      "If there is a circuit, go all the way around. Where two parts push against each other, subtract.",
    ],
    say: {
      ask: "An airliner has more than half a volt between its wing tips. Why can the airline not run the cabin lights with it for free?",
      points: ["The charges in the wings are pushed along the wing", "The wires to the lamps fly along through the same field", "The charges in them are pushed to the same side, just as hard", "Around the whole circuit the pushes cancel"],
      model: "There is a voltage between the tips, but a lamp needs a circuit, there and back. The wires in the cabin fly through the same field as the wings, so the charges in them are pushed toward the same tip, just as hard. Around the whole circuit one push works against the other, and nothing is left to drive a current.",
    },
    step: "Now move the wire yourself",
    before: { lesson: "magnetostatics", what: "the push q v B on a moving charge, and which way it points" },
    make: (r, level): Made | null => {
      /** The other way to see it: the area that a wire sweeps over in each second, times the field. */
      const sweeps = (B: number, L: number, v: number) => slope((t) => B * L * v * t, 3);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [what, ends, speeds, lengths] = r.pick([["The steel axle of a train", "its two ends", [20, 25, 30, 40, 50, 60, 80], [1.4, 1.5, 1.6, 2]], ["The metal bumper of a truck", "its left and right end", [10, 15, 20, 25], [2, 2.4, 2.5]], ["The metal rod across the back of a trailer", "its two ends", [10, 15, 20, 25], [1.5, 1.6, 2, 2.5]]] as const);
          const v = r.pick<number>(speeds), B = r.pick([40, 45, 50, 55]), L = r.pick<number>(lengths), V = v * B * L * 1e-3;
          return either(r, {
            question: `${what} is ${plain(L)} m long and moves along at ${v} m/s. The part of the Earth's field that points straight down is ${B} microtesla. What voltage is there between ${ends}, in millivolts?`,
            right: { value: V, why: `v B L = ${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V, which is ${plain(V)} mV.` },
            wrong: [
              { value: v * B * 1e-3, why: "The length is missing. The charges are pushed all along the rod, and a longer rod collects more.", mistake: "one-part-only", work: [`${v} × ${plain(B * 1e-6)} = ${plain(v * B * 1e-6)}`] },
              { value: (v * B * 1e-3) / L, why: "You divided by the length. But a longer rod gives more voltage, not less.", mistake: "upside-down", work: [`${v} × ${plain(B * 1e-6)} / ${plain(L)} = ${plain((v * B * 1e-6) / L)} V`] },
              { value: V / 1000, why: "That is the voltage in volts. The question asks for thousandths of a volt.", mistake: "units-slipped", work: [`${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V`] },
              { value: V * 1000, why: "The microtesla went in as if they were thousandths of a tesla. A microtesla is a millionth.", mistake: "units-slipped", work: [`${v} × ${B} × ${plain(L)} = ${num(V * 1000)}`] },
            ],
            typed: { unit: "mV", hint: "A microtesla is a millionth of a tesla. Voltage = v B L, and 1 V is 1,000 mV." },
            solution: ["The rod, its motion and this part of the field are all at right angles, so voltage = v B L.", `In tesla the field is ${B} millionths, ${plain(B * 1e-6)} T.`, `${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V. That is ${plain(V)} mV.`],
            sense: "The field of the Earth is weak, so it is only some thousandths of a volt. Nobody notices it on a trip.",
            proof: () => sweeps(B * 1e-6, L, v) * 1000,
          });
        }
        const B = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), cm = r.pick([5, 8, 10, 15, 20, 25, 30, 40]), v = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), L = cm / 100, V = v * B * L;
        const how = r.pick(["A student pulls a straight wire", "A machine pushes a copper rod", "A small motor moves a brass bar"]);
        if (V < 0.005) return null;
        if (kind === 1) return either(r, {
          question: `${how}, ${cm} cm long, straight across a magnetic field of ${num(B)} tesla at ${num(v)} m/s. The three directions are at right angles. What voltage appears between its ends?`,
          right: { value: V, why: `v B L = ${num(v)} × ${num(B)} × ${plain(L)} = ${plain(V)} V.` },
          wrong: [
            { value: v * B, why: "The length is missing. The charges are pushed all along the wire, and the push adds up over its length.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} = ${num(v * B)}`] },
            { value: v * B * cm, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${num(v)} × ${num(B)} × ${cm} = ${num(v * B * cm)}`] },
            { value: (v * B) / L, why: "You divided by the length. But a longer wire gives more voltage, not less.", mistake: "upside-down", work: [`${num(v)} × ${num(B)} / ${plain(L)} = ${num((v * B) / L)}`] },
            { value: B * L, why: "The speed is missing. A wire at rest gives nothing at all, however strong the field is.", mistake: "field-not-change", work: [`${num(B)} × ${plain(L)} = ${num(B * L)}`] },
          ],
          typed: { unit: "V", hint: "Voltage = v B L, with the length in meters." },
          solution: [`The length in meters: ${cm} cm = ${plain(L)} m.`, `Each unit of charge is pushed with v B = ${num(v)} × ${num(B)} = ${num(v * B)} along the wire.`, `Over the whole length that adds up to ${num(v * B)} × ${plain(L)} = ${plain(V)} V.`],
          sense: "A wire of 1 m at 1 m/s in 1 tesla gives 1 V. This one is shorter, and its field is weaker.",
          proof: () => sweeps(B, L, v),
        });
        const speed = kind === 2, given = speed ? v : B, other = speed ? B : v, unit = speed ? "m/s" : "T";
        return either(r, {
          question: `${how}, ${cm} cm long, straight across a magnetic field${speed ? ` of ${num(B)} tesla` : ` at ${num(v)} m/s`}. Between its ends you measure ${plain(V)} V. ${speed ? "How fast does it move?" : "How strong is the field?"}`,
          right: { value: given, why: `From V = v B L follows ${speed ? "v = V / (B L)" : "B = V / (v L)"} = ${plain(V)} / (${num(other)} × ${plain(L)}) = ${num(given)} ${unit}.` },
          wrong: [
            { value: V / other, why: "The length is missing. Put V, B, L and v side by side and see that all four are used.", mistake: "one-part-only", work: [`${plain(V)} / ${num(other)} = ${num(V / other)}`] },
            { value: V / (other * cm), why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(other)} × ${cm}) = ${num(V / (other * cm))}`] },
            { value: V * other * L, why: `You multiplied. But with a ${speed ? "stronger field" : "faster wire"} the same voltage needs less ${speed ? "speed" : "field"}, not more.`, mistake: "upside-down", work: [`${plain(V)} × ${num(other)} × ${plain(L)} = ${plain(V * other * L)}`] },
            { value: (other * L) / V, why: "The fraction is upside down. More volts must mean more, not less.", mistake: "upside-down", work: [`${num(other)} × ${plain(L)} / ${plain(V)} = ${num((other * L) / V)}`] },
          ],
          typed: { unit, hint: `Voltage = v B L. Solve it for ${speed ? "v" : "B"}, with the length in meters.` },
          solution: [`The length in meters: ${cm} cm = ${plain(L)} m.`, `V = v B L, so ${speed ? "v = V / (B L)" : "B = V / (v L)"}.`, `${num(other)} × ${plain(L)} = ${num(other * L)}, and ${plain(V)} / ${num(other * L)} = ${num(given)} ${unit}.`],
          sense: `Put it back in: ${num(v)} × ${num(B)} × ${plain(L)} = ${plain(V)} V.`,
          proof: () => solve((q) => (speed ? sweeps(B, L, q) : sweeps(q, L, v)) - V, 1e-4, 1e3),
        });
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [what, sizes, fields, speeds] = r.pick([
            ["drinking water flows through a pipe", [5, 10, 15, 20, 30], [0.01, 0.02, 0.03, 0.05], [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]],
            ["waste water flows through a channel", [40, 50, 60, 80], [0.005, 0.01, 0.02], [0.4, 0.6, 0.8, 1, 1.5]],
            ["milk flows through a tube", [2, 3, 4, 5], [0.05, 0.1, 0.2], [0.5, 1, 1.5, 2, 3]],
            ["blood flows through a large artery", [0.4, 0.5, 0.8], [0.1, 0.2, 0.3], [0.2, 0.3, 0.4, 0.5]],
          ] as const);
          const cm = r.pick<number>(sizes), B = r.pick<number>(fields), v = r.pick<number>(speeds), L = cm / 100, V = v * B * L, mV = round(V * 1000, 4), wide = r.chance(0.3);
          return either(r, {
            question: `${capital(what)}${wide ? ` at ${num(v)} m/s` : ` ${num(cm)} cm wide`}, straight across a field of ${num(B)} tesla. Two contacts on opposite sides read ${many(mV, "millivolt")}. ${wide ? `How wide is the ${what.split(" ").at(-1)}, in centimeters?` : "How fast is the flow?"}`,
            right: wide ? { value: cm, why: `L = V / (v B) = ${plain(V)} / (${num(v)} × ${num(B)}) = ${plain(L)} m, which is ${num(cm)} cm.` } : { value: v, why: `v = V / (B L) = ${plain(V)} / (${num(B)} × ${plain(L)}) = ${num(v)} m/s.` },
            wrong: wide ? [
              { value: L, why: "That is the width in meters. The question asks for centimeters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(v)} × ${num(B)}) = ${plain(L)} m`] },
              { value: cm * 1000, why: "The millivolts went in as if they were volts.", mistake: "units-slipped", work: [`${num(mV)} / (${num(v)} × ${num(B)}) = ${num(mV / (v * B))} m`] },
              { value: (V / B) * 100, why: "The speed is missing. A faster flow gives more voltage at the same width.", mistake: "one-part-only", work: [`${plain(V)} / ${num(B)} = ${num(V / B)}`, `${num(V / B)} m = ${num((V / B) * 100)} cm`] },
            ] : [
              { value: v / 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(B)} × ${num(cm)}) = ${num(v / 100)}`] },
              { value: v * 1000, why: "The millivolts went in as if they were volts.", mistake: "units-slipped", work: [`${num(mV)} / (${num(B)} × ${plain(L)}) = ${num(v * 1000)}`] },
              { value: V / B, why: "The width is missing. The push adds up all the way from one contact to the other.", mistake: "one-part-only", work: [`${plain(V)} / ${num(B)} = ${num(V / B)}`] },
              { value: (B * L) / V, why: "The fraction is upside down. More millivolts must mean a faster flow.", mistake: "upside-down", work: [`${num(B)} × ${plain(L)} / ${plain(V)} = ${num((B * L) / V)}`] },
            ],
            typed: { unit: wide ? "cm" : "m/s", hint: `Voltage = v B L, with L from one contact to the other. Solve for ${wide ? "L" : "v"}, in volts and meters.` },
            solution: ["The liquid carries dissolved charges across the field, and they are pushed toward the two sides. So voltage = v B L.", wide ? `In volts: ${num(mV)} mV = ${plain(V)} V.` : `In volts and meters: ${num(mV)} mV = ${plain(V)} V, and ${num(cm)} cm = ${plain(L)} m.`, wide ? `L = ${plain(V)} / (${num(v)} × ${num(B)}) = ${plain(L)} m, and that is ${num(cm)} cm.` : `v = ${plain(V)} / (${num(B)} × ${plain(L)}) = ${num(v)} m/s.`],
            sense: wide ? `Put it back in: ${num(v)} × ${num(B)} × ${plain(L)} = ${plain(V)} V.` : `${v < 1 ? "That is slower than a person walks" : v < 2 ? "That is about as fast as a person walks" : "That is about as fast as a person jogs"}, and such a flow is quite usual.`,
            proof: () => solve((q) => sweeps(B, wide ? q / 100 : L, wide ? v : q) - V, 1e-4, 1e3),
          });
        }
        const B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), cm = r.pick([10, 15, 20, 25, 30, 40]), v = r.pick([1, 2, 3, 4, 5, 6]), R = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 2]), L = cm / 100, V = v * B * L, I = V / R;
        const what = r.pick(["A copper rod", "A straight wire", "An aluminum bar"]);
        return either(r, {
          question: `${what} of ${cm} cm is moved at ${v} m/s straight across a field of ${num(B)} tesla. Its ends are joined by a wire that stays outside the field, at rest. The whole circuit has a resistance of ${num(R)} ohms. What current flows?`,
          right: { value: I, why: `The voltage is v B L = ${v} × ${num(B)} × ${plain(L)} = ${plain(V)} V, and through ${num(R)} Ω that drives ${plain(V)} / ${num(R)} = ${plain(I)} A.` },
          wrong: [
            { value: V, why: `${plain(V)} is the voltage. One step is left: divide it by the resistance.`, mistake: "stopped-early", work: [`${v} × ${num(B)} × ${plain(L)} = ${plain(V)}`] },
            { value: I * 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${v} × ${num(B)} × ${cm} = ${num(V * 100)}`, `${num(V * 100)} / ${num(R)} = ${num(I * 100)} A`] },
            { value: V * R, why: "You multiplied by the resistance. But more resistance lets less current through.", mistake: "upside-down", work: [`${plain(V)} × ${num(R)} = ${num(V * R)}`] },
            { value: (v * B) / R, why: "The length is missing. The push adds up all along the moving part.", mistake: "one-part-only", work: [`${v} × ${num(B)} / ${num(R)} = ${num((v * B) / R)}`] },
          ],
          typed: { unit: "A", hint: "First the voltage v B L of the moving part, then current = voltage / resistance." },
          solution: ["Go around the circuit. Only the moving part cuts through the field, and the wire outside adds nothing.", `Its voltage is v B L = ${v} × ${num(B)} × ${plain(L)} = ${plain(V)} V.`, `Current = voltage / resistance = ${plain(V)} / ${num(R)} = ${plain(I)} A.`],
          sense: `Stop the ${what.split(" ").at(-1)}, and the current stops with it. The energy comes from whoever moves it.`,
          proof: () => { const push = (i: number) => i * L * B; return solve((i) => push(i) * v - i * i * R, 1e-3, 1e4); },
        });
      }
      if (r.chance(0.35)) {
        const B = r.pick([42, 45, 48, 50, 55, 60]), dip = r.pick([30, 35, 40, 45, 50, 60, 65, 70]), v = r.pick([200, 220, 240, 250, 260]), L = r.pick([30, 35, 48, 60, 64, 80]), down = B * Math.sin((dip * Math.PI) / 180), V = v * down * 1e-6 * L, full = v * B * 1e-6 * L, cos = full * Math.cos((dip * Math.PI) / 180);
        return either(r, {
          question: `${capital(an(`${L} m wide airliner`))} flies level at ${v} m/s. Where it is, the Earth's field is ${B} microtesla strong and dips ${dip}° below the level. What voltage is there between the wing tips?`,
          right: { value: V, why: `Only the part that points down counts: ${B} × sin ${dip}° = ${num(down)} µT. Then v B L = ${v} × ${plain(down * 1e-6)} × ${L} = ${plain(V)} V.` },
          wrong: [
            { value: full, why: "You used the whole field. Its level part does not push the charges along the wing, so only the part that points down counts.", mistake: "one-part-only", work: [`${v} × ${plain(B * 1e-6)} × ${L} = ${num(full)} V`] },
            { value: cos, why: "Sine and cosine changed places, and so you got the level part of the field. Test it: at a dip of 90° the field points straight down, and then all of it must count.", mistake: "upside-down", work: [`${B} × cos ${dip}° = ${num((cos / full) * B)} µT`, `${v} × ${plain((cos / full) * B * 1e-6)} × ${L} = ${num(cos)} V`] },
            { value: v * down * 1e-6, why: "The width of the wings is missing.", mistake: "one-part-only", work: [`${v} × ${plain(down * 1e-6)} = ${plain(v * down * 1e-6)}`] },
          ],
          typed: { unit: "V", hint: "Make a triangle of the field: how much of it points straight down? Only that part counts here." },
          solution: ["The wing and the motion are both level. A push along the wing needs a field at right angles to both, so straight up or down.", `Of the ${B} microtesla the part that points down is ${B} × sin ${dip}° = ${num(down)} microtesla.`, `V = v B L = ${v} × ${plain(down * 1e-6)} × ${L} = ${plain(V)} V.`],
          sense: `It must be less than ${num(full)} V, which it would be if the whole field pointed straight down.`,
          // The push v × B along the wing, worked out from the parts of both arrows. The airplane flies north, the wing points east.
          proof: () => { const B3 = [0, B * Math.cos((dip * Math.PI) / 180), -B * Math.sin((dip * Math.PI) / 180)], v3 = [0, v, 0]; return Math.abs(v3[1] * B3[2] - v3[2] * B3[1]) * 1e-6 * L; },
        });
      }
      const cm = r.pick([10, 20, 25, 30, 40, 50]), L = cm / 100;
      if (r.chance(0.5)) {
        const v = r.pick([1, 2, 3, 4, 5]), front = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), back = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), V = v * L * Math.abs(front - back);
        if (V < 0.02 || Math.abs(front - back) < 0.05) return null;
        const one = v * L * front, two = v * L * back, [big, small] = one > two ? [one, two] : [two, one];
        return either(r, {
          question: `A square frame of wire with sides of ${cm} cm slides along a table at ${v} m/s. A field points straight down through the table. At the front side of the frame it is ${num(front)} tesla strong, and at the back side ${num(back)} tesla. How large is the voltage around the frame at this moment?`,
          right: { value: V, why: `The front side gives ${num(one)} V and the back side ${num(two)} V, and around the frame they work against each other: ${num(big)} − ${num(small)} = ${plain(V)} V.` },
          wrong: [
            { value: one + two, why: "In both sides the charges are pushed the same way across the table. But around the frame one of these pushes is with you and the other against you.", mistake: "keeps-its-way", work: [`${num(one)} + ${num(two)} = ${num(one + two)} V`] },
            { value: one, why: "That is the front side alone. The back side cuts through the field too.", mistake: "one-part-only", work: [`${v} × ${num(front)} × ${plain(L)} = ${num(one)} V`] },
            { value: two, why: "That is the back side alone. The front side cuts through the field too.", mistake: "one-part-only", work: [`${v} × ${num(back)} × ${plain(L)} = ${num(two)} V`] },
          ],
          typed: { unit: "V", hint: "Work out v B L for the front and for the back. Then go around the frame with a finger: do the two help each other?" },
          solution: [`Front side: v B L = ${v} × ${num(front)} × ${plain(L)} = ${num(one)} V.`, `Back side: ${v} × ${num(back)} × ${plain(L)} = ${num(two)} V. The other two sides lie along the motion, and their charges are only pushed across the wire.`, "In both sides the push points the same way across the table. Around the frame that means once with you and once against you.", `So subtract: ${num(big)} − ${num(small)} = ${plain(V)} V.`],
          sense: "In an even field front and back would be equal, and nothing would be left.",
          // The flux rule: the field grows evenly from the back to the front, and the frame moves on a little.
          proof: () => { const B = (x: number) => back + ((front - back) * x) / L, flux = (s: number) => { let sum = 0; for (let i = 0; i < 200; i++) sum += B(s + ((i + 0.5) * L) / 200) * L * (L / 200); return sum; }; return Math.abs(slope((t) => flux(v * t), 0)); },
        });
      }
      const B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8]), fast = r.pick([3, 4, 5, 6, 8]), slow = r.pick([1, 2, 3, 4, 5]), against = r.chance(0.35), V = B * L * (against ? fast + slow : fast - slow);
      if (fast <= slow) return null;
      const one = B * L * fast, two = B * L * slow;
      return either(r, {
        question: `Two metal bars lie across two rails ${cm} cm apart, so that bars and rails make a closed loop. A field of ${num(B)} tesla goes straight through it. One bar slides along at ${fast} m/s, and the other ${against ? "the opposite way" : "the same way"} at ${slow} m/s. How large is the voltage around the loop?`,
        right: { value: V, why: `The bars give ${num(one)} V and ${num(two)} V. They move ${against ? "opposite ways, so around the loop both push in the same sense" : "the same way, so around the loop they push against each other"}: ${plain(V)} V.` },
        wrong: [
          { value: against ? one - two : one + two, why: against ? "Opposite motion gives opposite pushes across the rails. But going around the loop you pass the second bar the other way, so the two help each other." : "Both bars push the same way across the rails. Going around the loop, one push is with you and one against you.", mistake: "keeps-its-way", work: [`${num(one)} ${against ? "−" : "+"} ${num(two)} = ${num(against ? one - two : one + two)} V`] },
          { value: one, why: "That is the faster bar alone. The other one moves too.", mistake: "one-part-only", work: [`${fast} × ${num(B)} × ${plain(L)} = ${num(one)} V`] },
          { value: two, why: "That is the slower bar alone. The other one moves too.", mistake: "one-part-only", work: [`${slow} × ${num(B)} × ${plain(L)} = ${num(two)} V`] },
        ],
        typed: { unit: "V", hint: "Does the loop grow or shrink, and by how many meters of length each second?" },
        solution: [`One bar gives v B L = ${fast} × ${num(B)} × ${plain(L)} = ${num(one)} V, and the other ${slow} × ${num(B)} × ${plain(L)} = ${num(two)} V.`, against ? "They move opposite ways, so the pushes across the rails are opposite. Go around the loop, and you cross at one bar in one direction and at the other in the opposite one. So both pushes are with you, or both against you." : "They move the same way, so both push the same way across the rails. Go around the loop, and one push is with you and the other against you.", `So ${against ? "add them" : "subtract"}: ${num(one)} ${against ? "+" : "−"} ${num(two)} = ${plain(V)} V.`],
        sense: against ? "The loop gets longer or shorter at both ends at once, so the field through it changes faster than with one bar alone." : "If both had the same speed, the loop would keep its size, and there would be no voltage at all.",
        proof: () => Math.abs(slope((t) => B * L * (9 + fast * t + (against ? slow : -slow) * t), 0)),
      });
    },
  },
  {
    id: "flux-rate", name: "Voltage is the rate of change of the flux",
    spot: "A field through a loop or coil grows, shrinks or turns within some time, or a generator or a magnet moves faster than before.",
    teach: [
      "Think of a hall and the people in it. Whether it is full or empty does not tell you how quickly it is filling or emptying. The flux is the number of people inside. The voltage is by how many that number grows or shrinks in each second. A packed hall in which nobody comes or goes gives zero.",
      "With numbers: a loop of 0.1 square meters in a field of 0.5 tesla holds a flux of 0.5 × 0.1 = 0.05. Let the field die away within half a second, and 0.05 / 0.5 = 0.1 volt appears. Let it die away within a hundredth of a second, and it is 5 volts. The same people leave, but in much less time.",
      "A coil of 200 turns is a row of 200 halls that all fill and empty in step. The voltages add up, so you get 200 times as much. And a generator that turns twice as fast makes the same change in half the time. So it gives twice the voltage, though its magnet has not become any stronger.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "At 1.5 m/s the highest voltage is 0.086 V, and the two peaks are 20 thousandths of a second apart. Now let the magnet go twice as fast. What happens to the height of the peaks, and what to the time between them?",
      saw: "At 3 m/s the peak is 0.172 V, twice as high, and the peaks are only 10 thousandths of a second apart. The same flux comes and goes in half the time. Twice as high and half as wide: the area under each peak stays the same.",
    },
    plan: [
      "Find the flux before and after: field times area, with its sign.",
      "Take the change, and multiply it by the number of turns.",
      "Divide by the time in seconds. That is the voltage.",
      "If only the speed changes, scale: twice as fast means half the time, so twice the voltage.",
    ],
    say: {
      ask: "Two people pull the same magnet out of the same coil, one slowly and one with a jerk. What is the same, and what is different?",
      points: ["The flux at the start and at the end is the same, so the whole change is the same", "The quick one makes the change in less time", "So the voltage is higher, and it lasts for a shorter time", "Voltage times time is the same for both"],
      model: "The coil loses the same flux both times. With the jerk this happens in a much shorter time, so the voltage is much higher, but it is also over sooner. If you multiply the voltage by the time it lasts, you get the same for both.",
    },
    step: "But what if nothing moves?",
    before: { lesson: "flux-and-circulation", what: "what flux is: the part of a field that goes straight through, times the area" },
    make: (r, level): Made | null => {
      const magnet = r.pick(["an electromagnet", "a strong iron magnet", "a laboratory magnet"]);
      if (level === 1) {
        if (r.chance(0.45)) {
          const n1 = r.pick([10, 12, 15, 20, 25, 30, 40]), n2 = r.pick([5, 8, 10, 15, 20, 30, 40, 50, 60, 75]), V1 = r.pick([2, 3, 4, 5, 6, 8, 9, 12]), V2 = (V1 * n2) / n1, what = r.pick(["A bicycle dynamo", "A small wind generator", "A hand-cranked generator", "A generator in a water wheel"]);
          if (n1 === n2 || V2 > 60) return null;
          return either(r, {
            question: `${what}, with nothing connected to it, gives ${V1} V at ${n1} turns a second. How many volts does it give at ${n2} turns a second?`,
            right: { value: V2, why: `The voltage goes evenly with the speed: ${V1} × ${n2} / ${n1} = ${num(V2)} V.` },
            wrong: [
              { value: (V1 * n1) / n2, why: `The fraction is upside down. ${n2 > n1 ? "Faster" : "Slower"} turning must give ${n2 > n1 ? "more" : "less"}.`, mistake: "upside-down", work: [`${V1} × ${n1} / ${n2} = ${num((V1 * n1) / n2)} V`] },
              { value: V1, why: "The magnet and the coil are the same, that is true. But the flux now changes at another rate.", mistake: "field-not-change", work: [`The same magnet, the same ${V1} V`] },
              { value: V1 * (n2 / n1) ** 2, why: "You squared the speed. The voltage goes evenly with it. Only the power in a lamp would go with the square.", mistake: "wrong-power", work: [`${V1} × (${n2} / ${n1})² = ${num(V1 * (n2 / n1) ** 2)} V`] },
            ],
            typed: { unit: "V", hint: "The flux rises and falls by the same amount as before. In how much time?" },
            solution: ["In each turn the flux through the coil rises and falls by the same amount, at any speed.", `At ${n2} turns a second this takes ${num(n1 / n2)} times as long as at ${n1}.`, `So the voltage is ${num(n2 / n1)} times as large: ${V1} × ${n2} / ${n1} = ${num(V2)} V.`],
            sense: `Each turn a second is worth ${num(V1 / n1)} V.`,
            // A sine wave for the flux, with its size chosen to fit the first case. The steepest slope is the voltage.
            proof: () => { const steep = (n: number) => slope((t) => Math.sin(2 * Math.PI * n * t), 0, 1e-7); return (V1 / steep(n1)) * steep(n2); },
          });
        }
        const A = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2]), t = r.pick([0.05, 0.1, 0.2, 0.25, 0.5, 2, 4]), flux = B * A, V = flux / t, grows = r.chance(0.5), time = r.chance(0.3);
        if (V < 0.004) return null;
        const story = grows ? `rises evenly from zero to ${num(B)} tesla` : `falls evenly from ${num(B)} tesla to zero`;
        return either(r, {
          question: `A single loop of wire with an area of ${plain(A)} m² lies in the field of ${magnet}. The field goes straight through the loop and ${story}${time ? `, and all this time the loop gives ${num(V)} V. How many seconds does it take?` : ` in ${num(t)} seconds. What voltage does the loop give in this time?`}`,
          right: time ? { value: t, why: `The flux changes by ${num(B)} × ${plain(A)} = ${plain(flux)}. At ${num(V)} each second that takes ${plain(flux)} / ${num(V)} = ${num(t)} s.` } : { value: V, why: `The flux changes by ${num(B)} × ${plain(A)} = ${plain(flux)} in ${num(t)} s, so ${plain(flux)} / ${num(t)} = ${num(V)} V.` },
          wrong: time ? [
            { value: V / flux, why: "The fraction is upside down. A higher voltage means that it goes faster, so in less time.", mistake: "upside-down", work: [`${num(V)} / ${plain(flux)} = ${num(V / flux)}`] },
            { value: B / V, why: "The area is missing. The flux is the field times the area of the loop.", mistake: "one-part-only", work: [`${num(B)} / ${num(V)} = ${num(B / V)}`] },
            { value: flux, why: `${plain(flux)} is the change of the flux. Now ask how long it takes at ${num(V)} V.`, mistake: "stopped-early", work: [`${num(B)} × ${plain(A)} = ${plain(flux)}`] },
          ] : [
            { value: flux, why: `${plain(flux)} is how much the flux changes. The voltage is how much it changes in each second.`, mistake: "stopped-early", work: [`${num(B)} × ${plain(A)} = ${plain(flux)}`] },
            { value: flux * t, why: "You multiplied by the time. But a slower change must give less voltage, not more.", mistake: "upside-down", work: [`${num(B)} × ${plain(A)} × ${num(t)} = ${num(flux * t)}`] },
            { value: B / t, why: "The area is missing. A large loop catches more of the field than a small one.", mistake: "one-part-only", work: [`${num(B)} / ${num(t)} = ${num(B / t)}`] },
          ],
          typed: { unit: time ? "s" : "V", hint: `Flux = field × area. The voltage is the change of the flux in each second.` },
          solution: [`${grows ? "At the end" : "At the start"} the flux is ${num(B)} × ${plain(A)} = ${plain(flux)} tesla-square meters. ${grows ? "At the start" : "At the end"} it is zero.`, `So it changes by ${plain(flux)}.`, time ? `The voltage says how much of this goes in each second: ${num(V)}. So it takes ${plain(flux)} / ${num(V)} = ${num(t)} s.` : `This happens in ${num(t)} s, so in each second it would be ${plain(flux)} / ${num(t)} = ${num(V)}. That is the voltage, ${num(V)} V.`],
          sense: time ? `Check: ${plain(flux)} in ${num(t)} s is ${plain(flux)} / ${num(t)} = ${num(V)} V again.` : "If the same change took ten times as long, there would be a tenth of the voltage.",
          proof: () => { const v = (T: number) => { let most = 0; for (let i = 1; i < 10; i++) most += slope((s) => (B * A * s) / T, (i * T) / 10) / 9; return most; }; return time ? solve((T) => v(T) - V, 1e-4, 100) : v(t); },
        });
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const v1 = r.pick([0.5, 1, 1.5, 2]), k = r.pick([2, 3, 4, 0.5]), v2 = v1 * k, h = r.pick([10, 15, 20, 30, 40, 60]), w = r.pick([12, 16, 20, 24, 30]), high = r.chance(0.5), now = high ? h * k : w / k, was = high ? h : w;
          return either(r, {
            question: `A small magnet flies through a coil at ${num(v1)} m/s. The highest voltage is ${h} millivolts, and its two peaks are ${w} thousandths of a second apart. Then the magnet flies through at ${num(v2)} m/s. ${high ? "How high is the highest voltage now, in millivolts?" : "How far apart are the peaks now, in thousandths of a second?"}`,
            right: { value: now, why: `The magnet is ${by(k)} as fast, so everything happens in ${inTime(k)}. ${high ? `The same flux changes at ${by(k)} the rate: ${h} × ${num(k)} = ${num(now)} mV.` : `${w} / ${num(k)} = ${num(now)} thousandths of a second.`}` },
            wrong: [
              { value: was / (high ? k : 1 / k), why: high ? "A faster magnet changes the flux at a higher rate, so more speed gives more voltage, not less." : "A faster magnet needs less time for the same way, not more.", mistake: "upside-down", work: [`${was} ${high === k > 1 ? "/" : "×"} ${num(k > 1 ? k : 1 / k)} = ${num(was / (high ? k : 1 / k))}`] },
              { value: was, why: high ? "The magnet is as strong as before, that is true. But what counts is how fast its field in the coil changes." : "The peaks belong to two places on the way of the magnet, and it gets from one to the other at another speed now.", mistake: high ? "field-not-change" : "one-part-only", work: [`The same magnet: ${was}`] },
              { value: high ? h * k * k : w / (k * k), why: "You used the change of speed twice. It comes in only once here.", mistake: "wrong-power", work: [`${was} ${high === k > 1 ? "×" : "/"} ${num(k > 1 ? k * k : 1 / (k * k))} = ${num(high ? h * k * k : w / (k * k))}`] },
            ],
            typed: { unit: high ? "mV" : "ms", hint: `The flux comes and goes by the same amount. What changes is the time this takes.${high ? "" : " 1 ms is a thousandth of a second."}` },
            solution: ["The magnet is the same, so the flux through the coil rises to the same height and falls back.", `At ${num(v2)} m/s instead of ${num(v1)} m/s everything happens in ${inTime(k)}.`, high ? `The same change in ${inTime(k)} is ${by(k)} the rate, so ${h} × ${num(k)} = ${num(now)} mV.` : `The peaks were ${w} thousandths of a second apart. Now it is ${w} / ${num(k)} = ${num(now)}.`],
            sense: `Height times width stays the same: ${h} × ${w} = ${num(h * w)}, and now ${num(h * k)} × ${num(w / k)} = ${num(h * w)}.`,
            // Fly a real little magnet through: the flux goes with (1 + x²) to the power −3/2, and the voltage is its slope.
            proof: () => {
              const pass = (v: number) => { let top = 0, at = 0; for (let i = 0; i < 40000; i++) { const t = -4 + i / 10000, now2 = slope((s) => (1 + (v * s) ** 2) ** -1.5, t, 1e-5); if (now2 > top) [top, at] = [now2, t]; } return { top, gap: -2 * at }; };
              const [a, b] = [pass(v1), pass(v2)];
              return high ? (h * b.top) / a.top : (w * b.gap) / a.gap;
            },
          });
        }
        const N = r.pick([20, 50, 80, 100, 150, 200, 300, 400, 500]), cm2 = r.pick([5, 8, 10, 20, 25, 40, 50]), from = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.2]), to = r.pick([0, 0, 0.1, 0.2, 0.3, 0.4, 0.5]), t = r.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.2]), A = cm2 * 1e-4, dB = from - to, V = (N * A * dB) / t;
        if (dB < 0.1 || V < 0.05 || V > 100) return null;
        return either(r, {
          question: `A coil of ${N} turns, each with an area of ${cm2} square centimeters, sits in the field of ${magnet}. The field goes straight through it. Within ${num(t)} seconds it drops evenly from ${num(from)} tesla to ${to === 0 ? "zero" : `${num(to)} tesla`}. What voltage does the coil give in this time?`,
          right: { value: V, why: `In each turn the flux changes by ${num(dB)} × ${plain(A)} = ${plain(dB * A)}. In ${num(t)} s that makes ${num((dB * A) / t)} V, and ${N} turns give ${num(V)} V.` },
          wrong: [
            { value: V / N, why: "That is the voltage of a single turn. All the turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${num(dB)} × ${plain(A)} / ${num(t)} = ${num(V / N)} V`] },
            { value: V * t, why: `That is the change of the flux in all turns together. It still has to be divided by the ${num(t)} seconds.`, mistake: "stopped-early", work: [`${N} × ${num(dB)} × ${plain(A)} = ${num(V * t)}`] },
            { value: V * 100, why: "You took 100 square centimeters for a square meter. There are 10,000 in one, 100 along each side.", mistake: "units-slipped", work: [`${cm2} / 100 = ${num(cm2 / 100)} m²`, `${N} × ${num(dB)} × ${num(cm2 / 100)} / ${num(t)} = ${num(V * 100)} V`] },
            ...(to ? [{ value: (N * A * from) / t, why: `The field does not go away completely. It changes only by ${num(from)} − ${num(to)} = ${num(dB)} tesla.`, mistake: "field-not-change", work: [`${N} × ${num(from)} × ${plain(A)} / ${num(t)} = ${num((N * A * from) / t)} V`] }] : []),
          ],
          typed: { unit: "V", hint: "A square centimeter is a ten-thousandth of a square meter. How much does the flux of one turn change, and how much is that in each second?" },
          solution: [`Each turn has ${cm2} cm² = ${plain(A)} m².`, `The field changes by ${to === 0 ? num(from) : `${num(from)} − ${num(to)} = ${num(dB)}`} tesla, so the flux of one turn changes by ${num(dB)} × ${plain(A)} = ${plain(dB * A)}.`, `In ${num(t)} s that is ${plain(dB * A)} / ${num(t)} = ${num((dB * A) / t)} V for one turn.`, `All ${N} turns are in a row: ${N} × ${num((dB * A) / t)} = ${num(V)} V.`],
          sense: "Many turns and a quick change: that is how a small coil gets to a voltage you can use.",
          // Turn after turn, and in each one step after step.
          proof: () => { let sum = 0; for (let turn = 0; turn < N; turn++) sum += (A * from - A * to) / 50 / (t / 50); return sum; },
        });
      }
      if (r.chance(0.5)) {
        const N = r.pick([100, 200, 300, 400, 500, 1000]), r1 = r.pick([5, 8, 10, 12, 15, 20]), B = r.pick([42, 45, 48, 50, 55, 60]), t = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), A = Math.PI * (r1 / 100) ** 2, flux = N * A * B * 1e-6, V = (2 * flux) / t * 1000, who = r.pick(PEOPLE);
        return either(r, {
          question: `${who} holds a coil of ${N} turns with a radius of ${r1} cm so that the Earth's field, ${B} microtesla, goes straight through it. Then ${who} turns the coil over, back to front, within ${num(t)} seconds. How large is the voltage on average, in millivolts?`,
          right: { value: V, why: `The flux goes from +${plain(flux)} to −${plain(flux)}, a change of ${plain(2 * flux)}. In ${num(t)} s that is ${plain(V / 1000)} V, or ${num(V)} mV.` },
          wrong: [
            { value: V / 2, why: "That is only the way down to zero. Turned over, the field goes through the coil from the other side, so the flux goes on down to minus the same amount.", mistake: "one-part-only", work: [`${plain(flux)} / ${num(t)} = ${plain(V / 2000)} V`] },
            { value: 0, why: "The field is as strong at the end as at the start. But it goes through the coil the other way around, and so the flux has changed its sign.", mistake: "field-not-change", work: ["The same field before and after, so no change"] },
            { value: V / N, why: "That is one turn alone. All the turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${plain((2 * flux) / N)} / ${num(t)} = ${plain(V / N / 1000)} V`] },
            { value: V / 1000, why: "That is in volts. The question asks for thousandths of a volt.", mistake: "units-slipped", work: [`${plain(2 * flux)} / ${num(t)} = ${plain(V / 1000)} V`] },
          ],
          typed: { unit: "mV", hint: "Give the flux a sign: plus when the field goes in at the front, minus when it goes in at the back." },
          solution: [`One turn has the area π r² = π × ${num(r1 / 100)}² = ${plain(A)} m².`, `At the start the flux through all turns is ${N} × ${plain(A)} × ${plain(B * 1e-6)} = ${plain(flux)}.`, `Turned over, the same field goes through from the other side. The flux is −${plain(flux)}.`, `So it changes by ${plain(2 * flux)}, and in ${num(t)} s that is ${plain(V / 1000)} V on average, or ${num(V)} mV.`],
          sense: "With such a coil and a meter people have measured the field of the Earth.",
          // Turn the coil in small steps, add up the voltage of all steps, and take the average.
          proof: () => { const steps = 1000, f = (i: number) => N * A * B * 1e-6 * Math.cos((Math.PI * i) / steps); let sum = 0; for (let i = 0; i < steps; i++) sum += (f(i) - f(i + 1)) / (t / steps); return (sum / steps) * 1000; },
        });
      }
      const N = r.pick([50, 100, 200, 250, 400]), cm2 = r.pick([5, 10, 20, 25, 40]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1]), R = r.pick([2, 4, 5, 8, 10, 20]), t = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), flux = N * cm2 * 1e-4 * B, Q = (flux / R) * 1000, V = flux / t, I = V / R;
      return either(r, {
        question: `A coil of ${N} turns with ${cm2} cm² each sits between the poles of a magnet, in a field of ${num(B)} tesla. Coil and meter form a circuit of ${R} ohms. You pull the coil out, far away from the magnet, in ${num(t)} seconds. How much charge goes around the circuit, in thousandths of a coulomb?`,
        right: { value: Q, why: `On average ${num(V)} V drive ${plain(I)} A for ${num(t)} s, and ${plain(I)} × ${num(t)} = ${plain(Q / 1000)} C. The time cancels: it is the change of the flux, divided by the resistance.` },
        wrong: [
          { value: I * 1000, why: "That is the average current, in thousandths of an ampere. The charge is the current times the time that it flows.", mistake: "stopped-early", work: [`${plain(flux)} / ${num(t)} / ${R} = ${plain(I)} A`] },
          { value: flux * 1000, why: "That is the change of the flux. The resistance has a say in how much charge it moves.", mistake: "one-part-only", work: [`${N} × ${plain(cm2 * 1e-4)} × ${num(B)} = ${plain(flux)}`] },
          { value: Q / N, why: "That is what a single turn would give. All the turns push together.", mistake: "one-part-only", work: [`${plain(flux / N)} / ${R} = ${plain(Q / N / 1000)} C`] },
          { value: flux * R * 1000, why: "You multiplied by the resistance. More resistance must let less charge through.", mistake: "upside-down", work: [`${plain(flux)} × ${R} = ${num(flux * R)}`] },
        ],
        typed: { unit: "mC", hint: "Take it step by step: average voltage, average current, and then current times time. 1 mC is a thousandth of a coulomb." },
        solution: [`The flux through all turns is ${N} × ${plain(cm2 * 1e-4)} × ${num(B)} = ${plain(flux)} at the start, and zero at the end.`, `Average voltage: ${plain(flux)} / ${num(t)} = ${num(V)} V. Average current: ${num(V)} / ${R} = ${plain(I)} A.`, `Charge = current × time = ${plain(I)} × ${num(t)} = ${plain(Q / 1000)} C, which is ${num(Q)} mC.`, `Look at what happened to the time: it was divided by once and multiplied by once. So the charge is ${plain(flux)} / ${R}, however fast you pull.`],
        sense: "Quick means a strong current for a short time, and slow a weak current for a long time. The charge is the same.",
        // Pull unevenly, slowly at first and then faster, and add up the charge step by step.
        proof: () => { const steps = 2000, f = (i: number) => flux * (1 - (i / steps) ** 3); let q = 0; for (let i = 0; i < steps; i++) { const dt = t / steps, volts = (f(i) - f(i + 1)) / dt; q += (volts / R) * dt; } return q * 1000; },
      });
    },
  },
  {
    id: "only-change", name: "Only a change makes a voltage", concept: true,
    spot: "A magnet, a coil or a current is there, and you have to decide whether a second coil or a ring notices anything at all, and when.",
    teach: [
      "You know the lamps over some doors that go on by themselves. Their sensor does not see whether somebody is there. Stand quite still in front of it, and after a while the lamp goes out. Wave your hand, and it is on again. A loop of wire is such a sensor. It has no opinion about how strong the field in it is. It answers only when the field through it changes.",
      "So 1 tesla at rest gives 0 volts, and 0.001 tesla that comes and goes gives something. For the loop it makes no difference how the change comes about: the magnet moves, the loop moves, or the current in another coil goes up and down.",
      "The last case is the deep one. Nothing moves there, and a magnetic field does not push charges at rest. What pushes them is an electric field, and the changing magnetic field makes it. It runs in circles around the place where the change is, without beginning or end, and it takes the charges along, all the way around.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "A coil turns 10 times a second in an even field. At time zero the flux through it is as large as it can be. How large is the voltage at that very moment?",
      saw: "It is zero. The flux is just turning around there, so for a moment it does not change. The voltage has its peak of 1.26 V a quarter of a turn later, when the flux itself goes through zero. That is where it changes fastest.",
    },
    plan: [
      "Name the loop, and ask what goes through it: field times area.",
      "Ask whether that number is changing at this moment. The field may change, the area, or the tilt.",
      "No change means no voltage, however strong the field is.",
      "If it changes, the speed of the change gives the size, and growing or shrinking gives the direction.",
    ],
    say: {
      ask: "Faraday had strong magnets lying beside his wires for years and saw nothing. What was he missing?",
      points: ["A magnet at rest gives no current, however strong it is", "What counts is a change of the field through the loop", "The change can come from motion or from switching a current", "If a magnet at rest could drive a current, it would give energy for nothing"],
      model: "He looked for a steady current from a steady magnet, and there is none. A loop answers only while the field through it is changing. His needle twitched just when he switched the current in the other coil on or off, or when he moved a magnet. It has to be so, for otherwise a magnet lying there could light a lamp for ever.",
    },
    step: "But what if nothing moves?",
    before: { lesson: "magnetostatics", what: "what a magnetic field does to a charge, and that it does nothing to a charge at rest" },
    make: fromCases({
      1: [
        (r) => {
          const [ride, speed] = r.pick([["in a train", "200 km/h"], ["in a car", "100 km/h"], ["in an elevator that goes up", "5 m/s"], ["on a bicycle", "20 km/h"]] as const);
          return {
            question: `You tape a strong magnet inside a coil and join a small lamp to the coil. Then you carry the whole thing along ${ride} at a steady ${speed}. What does the lamp do?`,
            right: ["It stays dark", "The magnet does not move past the coil. The field through the coil stays as it is, and so there is no voltage."],
            wrong: [["It lights up, because the magnet is moving", "It moves, but the coil moves along with it. From the coil you would see a magnet at rest.", "moves-with-field"], ["It glows a little, because the magnet is strong", "A strong field that stays the same gives nothing at all. Otherwise you would have light for ever, for free.", "field-not-change"]],
            solution: ["What counts is the field of this magnet through the coil.", "Both ride along together, so nothing about that field changes.", "No change, no voltage, no light."],
            sense: "In a bicycle dynamo the two are not taped together. The magnet turns, and the coil stands still. So it gives light.",
            because: "Nobody does any work on the lamp here. A steady ride needs none, so there would be nothing to pay for the light.",
          };
        },
        (r) => {
          const t = r.pick(["a minute", "ten seconds", "an hour"]), V = r.pick([6, 12, 24]);
          return {
            question: `Two separate coils are wound on one iron ring. The first is connected to a ${V} volt battery and left alone. What does a sensitive meter on the second coil show ${t} later?`,
            right: ["Nothing", "The current in the first coil is steady by now. The iron is full of field, but the field does not change."],
            wrong: [[`A steady voltage, though less than ${V} volts`, "The field in the iron is strong and steady. A steady field gives no voltage, not even a small one.", "field-not-change"], ["Nothing, but only because no wire joins the two coils", "Nothing is right, for another reason. When you connect the battery there is a voltage in the second coil for a moment, without any wire between them.", "battery-is-all"]],
            solution: ["The second coil gives a voltage only while the field in the iron changes.", "That was so in the first moment, while the current in the first coil was growing.", "Now the current is steady, the field is steady, and the meter shows zero."],
            sense: "This is just what puzzled Faraday, until he looked at the moment of switching.",
            because: "If it did show something, you could draw energy from the second coil for ever, while the battery notices nothing of it.",
          };
        },
        () => ({
          question: "Two coils sit on one iron ring. You connect the first one to a battery, wait a while, and disconnect it again. When does the needle at the second coil move?",
          right: ["When you connect it and when you disconnect it, in opposite directions", "Once the field in the iron grows and once it shrinks. In between it stays the same."],
          wrong: [["Only when you connect it, because afterwards there is no battery any more", "When the battery goes, the field goes too. That is a change just as well, and it gives a twitch the other way.", "battery-is-all"], ["All the time, as long as the battery is connected", "While it stays connected the field is strong, but it does not change.", "field-not-change"]],
          solution: ["Connecting: the current grows, the field grows, the needle twitches.", "Waiting: the current is steady, the field is steady, the needle is at zero.", "Disconnecting: the field shrinks, and the needle twitches the other way."],
          sense: "Two twitches with nothing in between. This is what Faraday saw in 1831.",
          because: "At the end the flux is back where it began. So what it gained at the start it must have lost at the end, and the two twitches must have opposite signs.",
        }),
        (r) => {
          const mV = r.pick([2, 3, 5, 8, 12]), v = r.pick([1, 2, 3]);
          return {
            question: `A coil lies on the table. You push a magnet toward it at ${v} m/s, and at a certain distance a meter shows ${mV} millivolts. Now you leave the magnet on the table and push the coil toward it at ${v} m/s. What does the meter show at the same distance?`,
            right: [`${mV} millivolts, just as before`, "What counts is how fast the two come nearer to each other. The field through the coil grows in the same way."],
            wrong: [["Nothing, because the magnet is at rest now", "At rest seen from the table. Seen from the coil, the magnet comes nearer just as before.", "moves-with-field"], [`${mV} millivolts, but in the other direction`, "The direction depends on whether the field through the coil grows or shrinks. It grows in both cases.", "moves-with-field"]],
            solution: ["The voltage depends on how fast the field through the coil changes.", `In both cases magnet and coil come nearer to each other at ${v} m/s.`, "So the field through the coil grows at the same rate, and the voltage is the same."],
            sense: "Einstein began his first paper on relativity with just this case.",
            because: "Do both in a train that rolls at a steady speed. Whether coil or magnet is at rest then depends on who is asked, and the meter cannot depend on that.",
          };
        },
        (r) => {
          const [strong, weak] = r.pick([["A huge magnet that lies still", "a tiny magnet that you wave to and fro"], ["A strong steady current in a neighboring coil", "a weak current that goes up and down"], ["The strongest magnet of the laboratory, at rest", "a small magnet that spins"]] as const);
          return {
            question: `${strong}, or ${weak}: which of them makes a voltage in a coil nearby?`,
            right: ["Only the second one", "It is weak, but its field through the coil keeps changing. The strong one stays the same."],
            wrong: [["The first one, because it is so much stronger", "Strength alone does nothing. The coil answers only to a change.", "field-not-change"], ["Both, and the first one gives more", "A field that stays the same gives nothing at all, however strong it is.", "field-not-change"]],
            solution: ["The voltage in a coil is the rate at which its flux changes.", "The first field is strong, but its rate of change is zero.", "The second field is weak, but it does change. Something small beats nothing."],
            sense: "That is why a tiny magnet on a wheel is enough to count the turns for a speedometer.",
            because: "Put the coil down and watch from its place. In the first case every moment looks like the one before, so nothing could tell a current when to start.",
          };
        },
      ],
      2: [
        (r) => {
          const what = r.pick(["A small magnet falls through a coil", "A magnet on a toy train rolls through a coil", "You shoot a small magnet straight through a coil"]);
          return {
            question: `${what}. What is the voltage at the moment when the magnet is exactly in the middle of the coil?`,
            right: ["Zero", "Here the field through the coil is largest. It has stopped growing and has not begun to shrink."],
            wrong: [["The largest of all, because the field is strongest there", "The field is strongest there, but for a moment it does not change. The peaks come before and after.", "field-not-change"], ["Not zero, because the magnet is still moving", "It is moving, that is true. But around the middle this hardly changes the field through the coil.", "one-part-only"]],
            solution: ["As the magnet comes in, the field through the coil grows: a voltage one way.", "As it goes out, the field shrinks: a voltage the other way.", "In between the voltage must pass through zero. That is where the field is at its top, in the middle."],
            sense: "Someone who climbs over a hill is at the highest point for a moment, going neither up nor down.",
            because: "The way out is the mirror image of the way in, only with the sign turned around. The middle belongs to both, so the voltage there equals minus itself, and that is only true of zero.",
          };
        },
        (r) => {
          const what = r.pick(["slides sideways across the table", "falls flat, without tilting", "turns around its own axis, like a wheel"]);
          return {
            question: `A copper ring lies flat in a field that points straight down and is equally strong everywhere. The ring ${what}, and stays inside the field all the time. Is there a current in it?`,
            right: ["No", "The field through the ring stays the same all the time: the same strength, the same area, the same tilt."],
            wrong: [["Yes, because the metal moves through the field", "Its charges may be pushed. But around the ring the pushes cancel, because what one side gives, the other side takes back.", "one-part-only"], ["Yes, if the field is strong enough", "Strength does not help. Through this ring always goes the same amount of field.", "field-not-change"]],
            solution: ["Ask for the flux through the ring: field times area.", "The field is the same everywhere, the ring keeps its shape, and it does not tilt.", "So the flux does not change, and there is no voltage around the ring."],
            sense: "At the edge of the field it is another matter. There the front would already be outside, and a current would flow.",
            because: "In an even field one place is as good as another. The ring has no way of noticing that it has moved.",
          };
        },
        (r) => {
          const [act, text] = r.pick([["Slide it to another place, still flat and still inside the field", "The flux stays the same, because field, area and tilt stay the same."], ["Turn it like a record on a turntable, still flat and inside the field", "Seen from the field nothing has changed: the same strength, area and tilt."]] as const);
          return {
            question: "A wire ring lies flat in an even field that points straight down through it. Which of these makes no voltage in the ring?",
            right: [act, text],
            wrong: [["Squeeze it flat until its two sides nearly touch", "The field stays, but the area gets smaller. So less field goes through the ring.", "one-part-only"], ["Tip it up until it stands on its edge", "The field stays, but standing on its edge the ring lets no field through any more.", "one-part-only"], ["Pull it out of the field to the side", "The field itself does not change. But less and less of it goes through the ring.", "one-part-only"]],
            solution: ["The voltage comes from a change of the flux. The flux is the field through the ring times its area.", "It changes when the field changes, or the area, or the tilt, or when the ring leaves the field.", "Sliding or turning it flat inside an even field changes none of these."],
            sense: "The field can be quite steady and there is still a voltage, if the ring changes.",
            because: "Count the field lines through the ring in your mind before and after. Only in this case the number stays the same.",
          };
        },
        (r) => {
          const when = r.chance(0.5);
          return {
            question: `The current in one coil goes back and forth steadily, like the current from an outlet. A second coil sits on the same iron core. At which moment is the voltage in the second coil ${when ? "zero" : "largest"}?`,
            right: when ? ["When the current in the first coil is at its top", "There it has stopped growing and has not begun to fall, so for a moment the field does not change."] : ["When the current in the first coil goes through zero", "There it changes fastest: it has just stopped flowing one way and begins to flow the other."],
            wrong: when ? [["When the current in the first coil goes through zero", "The field is zero there, but it changes faster than at any other moment.", "field-not-change"], ["Never, because the current keeps changing all the time", "It changes nearly all the time. But at its top and at its bottom it turns around, and just there it stands still for a moment.", "one-part-only"]] : [["When the current in the first coil is at its top", "The field is strongest there, but for a moment it does not change.", "field-not-change"], ["It is the same at every moment", "The current changes quickly in the middle of its swing and slowly near its ends. So the voltage goes up and down too.", "one-part-only"]],
            solution: ["The voltage in the second coil goes with the rate at which the field changes, and the field goes with the current.", "Draw the wave of the current. At its tops the curve is level, and where it crosses zero it is steepest.", when ? "Level means no change. So the voltage is zero at the tops." : "Steepest means the fastest change. So the voltage is largest at the crossings."],
            sense: "So the two waves are out of step by a quarter of a cycle.",
            because: "Think of a swing. At the turning points it stands still for a moment, and at the bottom it is fastest. Place and speed are out of step in just the same way.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["The current in one coil is switched on", "The current in a large coil is turned up", "A large electromagnet is switched off"]);
          return {
            question: `${what}, and in a second coil, which does not move, the charges are set going. Charges at rest are not pushed by a magnetic field. So what pushes them?`,
            right: ["An electric field that runs in circles, made by the changing magnetic field", "It is the only thing that pushes a charge at rest. And it is there with or without a wire."],
            wrong: [["The magnetic field after all, if it is strong enough", "The push is q v B. With v = 0 it is zero, however large B may be.", "field-not-change"], ["Charges that come over from the first coil through the iron", "No charge comes across. The wires are insulated, and the second coil has more than enough charges of its own.", "battery-is-all"]],
            solution: ["The force on a charge is q (E + v × B).", "The charges in the second coil are at rest, so the part with v is zero. Only E is left.", "No charges have been piled up anywhere to make this E. It comes from the changing B, and it runs around it in circles."],
            sense: "Wherever a magnetic field changes, such an electric field runs around it, also in empty space.",
            because: "Take the wire away and put a single free electron there. It gets going too. So it is not the wire that does it, but something in space that pushes a charge at rest, and that is what we call an electric field.",
          };
        },
        (r) => {
          const rate = r.pick([2, 3, 5]);
          return {
            question: `The current in a coil grows quite evenly, by ${rate} amperes every second, for a whole minute. A second coil sits beside it. What does a voltmeter on the second coil show during this minute?`,
            right: ["A steady voltage", "The field grows by the same amount in every second. An even change gives an even voltage."],
            wrong: [["A voltage that grows along with the current", "The current and the field do grow. But what counts is by how much in each second, and that stays the same.", "field-not-change"], ["Nothing, because this works only with a current that goes back and forth", "Back and forth is one way to change, and a handy one, since it can go on for ever. Growing is a change too.", "one-part-only"]],
            solution: ["The voltage in the second coil goes with the rate at which the field through it changes.", "The field goes with the current, and that grows by the same amount in every second.", "So the rate is always the same, and the voltage stays steady for the whole minute."],
            sense: `It cannot go on for long. After a minute the current is ${rate * 60} amperes larger, and soon no supply can keep that up.`,
            because: "Compare with a car that gains the same speed every second. Its speed grows all the time, but the seat pushes your back with the same force all the while.",
          };
        },
        (r) => {
          const gap = r.pick(["has a thin saw cut in it", "has a small gap in it", "has been cut open at one place"]);
          return {
            question: `An aluminum ring ${gap}. The field through the ring grows quickly. What is there in the ring?`,
            right: ["A voltage between the two sides of the gap, but no current around the ring", "The circling electric field pushes the charges as in any ring. But they cannot get across the gap."],
            wrong: [["Neither voltage nor current, because the ring is open", "No current is right. But the pushing starts with the field, not with the ring, and it goes on just the same.", "one-part-only"], ["The same current as in a closed ring, because the change is the same", "The voltage is the same. But a current also needs a way around.", "one-part-only"]],
            solution: ["The changing field makes an electric field that runs around, whether the ring is closed or not.", "It pushes charges toward one side of the gap, until the crowd there pushes back just as hard.", "Then nothing moves any more. The whole voltage lies across the gap."],
            sense: "Join a small lamp across the gap, and it can light up.",
            because: "The second coil of a transformer is such an open ring as long as nothing is plugged in. It has its full voltage, and no current flows.",
          };
        },
        (r) => {
          const far = r.pick([5, 10, 20]);
          return {
            question: `A very long iron rod carries a changing magnetic field, and practically all of it stays inside the iron. A wire loop goes around the rod at a distance of ${far} cm, where there is no magnetic field to speak of. Is there a voltage in the loop?`,
            right: ["Yes, because the changing field goes through the loop", "It does not have to touch the wire. What counts is all the field that the loop encloses."],
            wrong: [["No, because there is no magnetic field at the wire", "You went by the field at the wire. The circling electric field reaches much farther out than the magnetic field that makes it.", "field-not-change"], ["Yes, but only if the loop lies close to the iron", "Farther out the electric field is weaker, that is true. But the way around is longer in the same measure, and the voltage comes out the same.", "one-part-only"]],
            solution: ["The voltage around a loop is the rate of change of the flux through it.", "All the field in the iron goes through the loop, whether the loop is tight or wide.", "So the voltage is there, and it does not even depend on the size of the loop."],
            sense: "A transformer works this way. The field stays in the iron, and the wire sits outside.",
            because: "Fill the space between rod and loop with many small loops side by side. None of them has any flux in it, so they add nothing, and the wide loop must have the same voltage as a tight one.",
          };
        },
        (r) => {
          const start = r.int(0, 3), up = r.pick([2, 3]), big = r.pick([5, 6, 7]), a = start + up, b = a + big, down = r.pick([3, 4]);
          const at = [start, a, b, b, b - down], zero = r.chance(0.5), second = zero ? 3 : 2, name = (n: number) => `From the ${["first to the second", "second to the third", "third to the fourth", "fourth to the fifth"][n - 1]} reading`;
          return {
            question: `The flux through a loop is read off once a second: ${at.join(", ")} (in thousandths of a tesla-square meter). In between it changes evenly. When is the voltage ${zero ? "zero" : "largest"}?`,
            right: [name(second), zero ? `Here the flux stays at ${b}. It is as large as it gets, but it does not change.` : `Here the flux changes by ${big}, more than between any other two readings.`],
            wrong: zero ? [[name(1), `Here the flux is small, but it grows by ${up}. So there is a voltage.`, "field-not-change"], [name(4), `Here the flux shrinks by ${down}. That is a change too, and it makes a voltage the other way around.`, "field-not-change"]]
              : [[name(3), "Here the flux is largest, but it does not change at all. So the voltage is zero.", "field-not-change"], [name(4), `Here the flux is still large, but it changes only by ${down}.`, "field-not-change"]],
            solution: ["The voltage is the change of the flux in each second. So take the differences, not the numbers themselves.", `The changes are ${at.slice(1).map((v, i) => num(v - at[i])).join(", ")}.`, `${name(second)} the change is ${zero ? 0 : big}. That is what was asked for.`],
            sense: "The flux itself can be large while the voltage is zero, and small while the voltage is large.",
            because: "Draw the five numbers as points and join them with lines. The voltage is how steep the line is: steepest in the second piece, level in the third, and downhill in the fourth.",
          };
        },
      ],
    }),
  },
  {
    id: "lenz", name: "Always against the change", concept: true,
    spot: "You are asked which way an induced current pushes, what a magnet does near moving metal, or why a generator is hard to turn.",
    teach: [
      "Try to walk quickly through water up to your chest. It holds you back, and more so the faster you go. Stand still, and it does nothing. Now stand in a river: it tries to take you along. Water does not mind where you are. It minds only that you and it move at different speeds. Metal does the same to magnets.",
      "Every metal ring, plate or pipe behaves so. Bring a magnet nearer, and a current starts up that pushes it away. Take it away, and the current pulls it back. If the field in the ring grows, the ring's own field points against it. If it shrinks, the ring's own field props it up.",
      "It has to be like this, because somebody must pay. A current makes heat or light. If it helped the motion along, you would get that heat for nothing, and more motion as well. So you always have to push against something, and the work you do in this way is just the energy that comes out.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A magnet flies through a coil. When it comes in, the current in the coil pushes it back. What does the current do when the magnet goes out again: does it push it on its way, or hold it back? Look at the sign of the voltage.",
      saw: "On the way out the voltage has the other sign, so the current runs the other way around. Coming in, the coil pushed the magnet away. Going out, it pulls the magnet back. Both times this is against the motion.",
    },
    plan: [
      "Say in one word what is changing: nearer, farther, growing, shrinking, faster.",
      "The current works against just that. Something that comes is pushed away, something that leaves is held.",
      "Check who pays. Someone must do work for the heat or the light.",
      "Ask what happens at rest: no change, so no current and no push.",
    ],
    say: {
      ask: "Why must an induced current always work against what causes it? Could a clever arrangement not make it help?",
      points: ["If it helped, the change would get faster", "A faster change would make more current, which would help even more", "You would get motion and heat without paying for them", "So Lenz's rule is the conservation of energy"],
      model: "Suppose the current helped. Then a magnet that I push a little toward a ring would be pulled in, get faster, make more current and be pulled still harder. The ring would get hot and the magnet fast, and nobody would have paid for it. Energy cannot come from nothing, so the current has to work against the change, whatever the arrangement.",
    },
    step: "Which way? Lenz's rule",
    before: { lesson: "conservation-of-energy", what: "why nobody gets work out of nothing" },
    make: fromCases({
      1: [
        (r) => {
          const pole = r.pick(["north", "south"]), comes = r.chance(0.5), ring = r.pick(["A copper ring", "An aluminum ring", "A closed ring of thick copper wire"]);
          return {
            question: `${ring} hangs on two long threads. You ${comes ? `push the ${pole} pole of a strong magnet quickly toward it` : `hold the ${pole} pole of a strong magnet close to it and then pull the magnet quickly away`}. What does the ring do at first?`,
            right: comes ? ["It moves away from the magnet", "The magnet comes nearer, and the current in the ring works against that. So the two push each other apart."] : ["It follows the magnet a little", "The magnet leaves, and the current in the ring works against that. So the two pull on each other."],
            wrong: [comes ? ["It moves toward the magnet", "Then the current would help the two to meet, and you would gain motion for nothing.", "helps-itself"] : ["It moves away from the magnet", "The current does not fight the magnet. It fights the change, and here the change is that the magnet leaves.", "fights-field"], ["It does not move, because the metal is not magnetic", "At rest nothing would happen. But the field in the ring changes quickly, and so a current starts, which makes the ring a magnet for a moment.", "copper-not-magnetic"]],
            solution: [`What changes? The magnet ${comes ? "comes nearer, and the field in the ring grows" : "goes away, and the field in the ring shrinks"}.`, "A current starts in the ring, and by Lenz's rule it works against this change.", comes ? "Against coming nearer means pushing apart. The ring swings away." : "Against going away means holding together. The ring swings after the magnet."],
            sense: `With the ${pole === "north" ? "south" : "north"} pole it is the same. The rule asks only for the change, not for the pole.`,
            because: comes ? "The hand that pushes the magnet must feel something in its way, for it pays for the heat in the ring. So the two push each other apart, and the ring gives way." : "The hand that pulls the magnet away must feel something holding it, for it pays for the heat in the ring. So the ring is pulled along.",
          };
        },
        (r) => {
          const [what, act] = r.pick([["a hand-cranked radio", "you switch on the loudspeaker"], ["an exercise bike that drives a generator", "someone switches on ten lamps"], ["a hand-cranked charger", "you plug in a phone"], ["a small generator with a crank", "you connect a lamp"]] as const);
          return {
            question: `You turn ${what} at a steady speed, and nothing is connected yet. Then ${act}. What do you feel?`,
            right: ["It gets harder to turn", "Now a current flows in the coils, and it works against the turning that makes it."],
            wrong: [["It gets easier to turn, because the current helps", "Then you could let go, and it would run by itself and give electricity too.", "helps-itself"], ["No difference, because it was turning before as well", "It was turning, and there was a voltage. But without a way around no current flowed, and so nothing pushed back.", "one-part-only"]],
            solution: ["While nothing is connected there is a voltage, but no current can go around.", "Once something is connected, a current flows through the coils in the magnetic field.", "By Lenz's rule the field pushes on this current against the turning. You feel that as resistance."],
            sense: "All the energy that comes out goes in through your muscles.",
            because: "Something now takes energy at every moment. There is nobody here but you to give it, and you give it by pushing harder over the same way.",
          };
        },
        (r) => {
          const other = r.pick(["plastic", "glass", "cardboard"]);
          return {
            question: `Two pipes of the same length stand side by side, one of thick copper and one of ${other}. You drop equal strong magnets into both at the same moment. Which one comes out first?`,
            right: [`The one in the ${other} pipe`, `Nothing holds it back there. In the copper, currents start up around the falling magnet and work against the fall.`],
            wrong: [[`Both together, because neither copper nor ${other} is magnetic`, "Both are not magnetic, that is true. But copper conducts, and a moving magnet makes currents in it.", "copper-not-magnetic"], ["The one in the copper pipe, because the currents draw it down", "Then it would fall faster than free fall, and the pipe would get warm besides. Nobody would pay for that.", "helps-itself"]],
            solution: [`In the ${other} no current can flow, so the magnet falls freely.`, "In the copper the field changes wherever the magnet passes, and currents run around the pipe.", "They work against the change, and that is the fall. So this magnet comes out later, often by seconds."],
            sense: "Drop a piece of iron that is no magnet into the copper pipe, and it falls just as fast as in the other one.",
            because: "The copper pipe gets a little warm. This energy is missing from the motion of the magnet, so it must be slower.",
          };
        },
        (r) => {
          const [what, out, part] = r.pick([["A wind-up flashlight", "light", "lamp"], ["A flashlight that you shake", "light", "lamp"], ["A radio with a crank", "sound", "loudspeaker"], ["A bell on a door that rings when you turn a small crank", "sound", "bell"]] as const);
          return {
            question: `${what} has a magnet and a coil inside. Where does the energy of its ${out} come from?`,
            right: ["From the work of your hand", "The current holds the moving part back, and you push against that. This work comes out again."],
            wrong: [["From the magnet, which gets a little weaker each time", "The magnet is as strong afterwards as before. It pushes, but it does not run down.", "used-up"], [`From the electrons in the wire, which are used up in the ${part}`, "No electrons are used up. The same ones go around again and again.", "used-up"]],
            solution: ["When a current flows, it works against the motion that makes it.", "So your hand has to push against something. Force times way is work.", `This work goes into the current, and from there into ${out} and heat.`],
            sense: "It works as long as you do, and it never has to be plugged in.",
            because: "With the crank at rest no energy comes out, although the magnet and the electrons are all still there. Only the work is missing.",
          };
        },
      ],
      2: [
        (r) => {
          const up = r.chance(0.5), grows = r.chance(0.5), field = up ? "up" : "down", other = up ? "down" : "up";
          return {
            question: `The field of a magnet goes ${field} through a copper ring that lies on the table. Now this field gets ${grows ? "stronger" : "weaker"}. A current starts in the ring and makes a field of its own. Which way does that point, inside the ring?`,
            right: grows ? [`${capital(other)}, against the field of the magnet`, "The field is growing, and the ring works against the growing."] : [`${capital(field)}, the same way as the field of the magnet`, "The field is getting weaker, and the ring works against that. It adds to the field."],
            wrong: [grows ? [`${capital(field)}, the same way as the field of the magnet`, "That would make the field grow even faster, which would drive more current, and so on without end.", "helps-itself"] : [`${capital(other)}, against the field of the magnet`, "That would make the field shrink even faster. The ring does not fight the field, only its change.", "fights-field"], ["Neither, because without a battery the ring has no current", "The changing field drives the current. It takes the place of the battery.", "battery-is-all"]],
            solution: [`What changes? The field ${field} through the ring gets ${grows ? "stronger" : "weaker"}.`, `The current works against the change, so it tries to keep the field from ${grows ? "growing" : "shrinking"}.`, grows ? `For that its own field has to point ${other}, against the field of the magnet.` : `For that its own field has to point ${field}, along with the field of the magnet.`],
            sense: "The same ring in the same field can do both. It all depends on whether the field is growing or shrinking.",
            because: `Think of the ring as having no resistance at all. Then the total field through it would not change by any amount. ${grows ? "What the magnet adds, the ring would have to take away." : "What the magnet takes away, the ring would have to add."}`,
          };
        },
        (r) => {
          const metal = r.pick(["copper", "aluminum"]);
          return {
            question: `Two plates of ${metal} swing like pendulums between the poles of a strong magnet. One is solid. The other is cut into a comb with long narrow teeth. Which one is braked more?`,
            right: ["The solid one", "In it the currents have room for wide circles. In the comb each tooth allows only small ones."],
            wrong: [["Neither, because the metal is not magnetic", "That matters only for a magnet at rest. Here the metal moves through the field, and currents start in it.", "copper-not-magnetic"], ["The comb, because it is lighter and so easier to stop", "It is lighter, that is true. But the cuts stop most of the current, and with it nearly the whole push.", "one-part-only"]],
            solution: ["The plate moves into the field and out of it, so the field in the metal changes.", "Currents start and run around in circles, and they work against the motion.", "The cuts stand in the way of the wide circles. Small circles enclose little flux, and little current flows."],
            sense: "For the same reason the iron core of a transformer is made of thin sheets.",
            because: "The braked motion turns into heat. After some swings the solid plate is clearly the warmer of the two.",
          };
        },
        () => ({
          question: "A strong magnet sinks through a copper pipe at a steady speed. How large is the push of the currents on it, compared with its weight?",
          right: ["Just as large", "The speed does not change, so the two forces on it cancel."],
          wrong: [["Larger, otherwise it would fall freely", "If it were larger, the magnet would get slower and slower. That would weaken the currents, until the push was no longer larger.", "brake-holds-still"], ["Smaller, because the magnet still moves downward", "Then it would get faster and faster. Moving down steadily needs no force left over.", "one-part-only"]],
          solution: ["Two forces act on the magnet: its weight down and the push of the currents up.", "At a steady speed nothing about its motion changes, so the total is zero.", "The push is just as large as the weight. This is how the magnet finds its speed: it gets faster until the push is large enough."],
          sense: "A parachute does the same with air.",
          because: "Put the pipe on a scale. While the magnet sinks steadily, the scale shows the weight of the pipe and of the magnet together.",
        }),
        (r) => {
          const what = r.pick(["A train", "A roller coaster car", "A tram"]);
          return {
            question: `${what} brakes with strong magnets that pass close to a metal rail and make swirling currents in it. Why does it still need ordinary brakes as well?`,
            right: ["The slower it gets, the weaker the swirls, and at rest they are gone", "So they can slow it down but not stop it completely, and on a slope they cannot hold it."],
            wrong: [["The swirls would stop it too suddenly and hold it too tightly", "It is the other way around. Close to standstill they hardly push at all.", "brake-holds-still"], ["The magnets are used up by braking and need a rest", "The magnets stay as they are. The energy of the ride goes into heat in the rail.", "used-up"]],
            solution: ["The swirls come from the field that changes in the rail as the magnets pass.", "At a low speed it changes slowly, so the currents and their push are small.", "At rest nothing changes, and there is no push at all. For the last bit, and for standing on a slope, something has to rub."],
            sense: "At high speed such brakes are hard to beat. Nothing touches, nothing wears out, and they work on a wet rail as well.",
            because: "A brake that could hold a train at rest on a slope would need a current that flows without any change. In a metal with resistance such a current dies out at once.",
          };
        },
        (r) => {
          const where = r.pick(["transformer", "large electric motor", "generator"]);
          return {
            question: `The iron core of a ${where} is not one solid block. It is made of many thin sheets with an insulating layer between them. What is that good for?`,
            right: ["It keeps the swirling currents small, so that less energy turns into heat", "The changing field drives currents around in the iron too. The layers cut their way."],
            wrong: [["It lets more field into the iron, because the layers draw it in", "The layers do nothing for the field. They even take a little room away from the iron.", "one-part-only"], ["It keeps the current of the coil from being used up in the iron", "The coil is insulated from the iron anyway. What gets lost is energy, and the sheets keep that loss small.", "used-up"]],
            solution: ["The field in the core changes all the time, and iron conducts.", "In a solid block wide swirls of current would run around the changing field and heat it.", "An insulating layer between thin sheets stops the wide swirls. In each sheet there is only room for small ones."],
            sense: "Without the sheets such a core could get hot enough to burn the insulation of the wires.",
            because: "In the pot on an induction stove you want just this heat. So its bottom is made in one solid piece.",
          };
        },
      ],
      3: [
        (r) => {
          const plate = r.pick(["plate", "dish", "block"]);
          return {
            question: `A small strong magnet floats at rest above a very cold ${plate} of a superconductor. Above a ${plate} of copper it would only come down more slowly. What makes the difference?`,
            right: ["In copper the currents die away, and in the superconductor they go on by themselves", "Without resistance a current needs nothing to keep it going. So the push is there even with the magnet at rest."],
            wrong: [["The superconductor is magnetic, and copper is not", "It is no magnet before the magnet comes near. In both of them the push comes from currents.", "copper-not-magnetic"], ["The copper is too thin or the magnet too weak, and otherwise it would float too", "At rest nothing changes, so the currents in the copper die out within a moment. More copper only makes it sink more slowly.", "brake-holds-still"]],
            solution: ["In both cases currents start up as the magnet comes near, and they push it away.", "In copper they lose their energy to resistance. To keep them going the field must keep changing, so the magnet must keep sinking.", "In the superconductor there is no resistance. Once started, the currents stay, and so does the push."],
            sense: "Floating at rest costs nothing: force without motion is no work.",
            because: "Follow the energy. Over copper there is heat all the time, and only the sinking magnet can pay for it. Over the superconductor there is no heat, so nothing has to be paid.",
          };
        },
        (r) => {
          const what = r.pick(["A test train with strong magnets", "A sled with strong magnets", "A test vehicle that carries strong magnets"]);
          return {
            question: `${what} rides over a wide sheet of aluminum, faster and faster. What do the swirling currents in the sheet do to it?`,
            right: ["The drag climbs to a top and then falls, while the lift keeps growing", "At high speed the swirls have no time to die away. They keep the field out of the metal, and that lifts more than it brakes."],
            wrong: [["The drag grows evenly with the speed, and there is no lift", "At low speed it does grow nearly evenly. But when the swirls no longer have time to die away, things change.", "one-part-only"], ["Both drag and lift disappear at high speed, because the swirls have no time to form", "They form at once. What they have no time for is dying away.", "one-part-only"]],
            solution: ["Slow: the swirls die away quickly, and their energy becomes heat. Someone has to pay for this heat, and that is the drag.", "Fast: before they have died away the magnet is farther on. The field hardly gets into the metal any more.", "Then the sheet acts nearly like a superconductor. It pushes the magnet up, and little is lost to heat."],
            sense: "In the graph of the lesson you can see both curves. With 3 mm of copper the drag is at its top at about 11 m/s.",
            because: "Look at the two extremes. At rest there is neither drag nor lift. With no resistance at all there would be full lift and no drag. So on the way from one to the other the drag has to rise and then fall.",
          };
        },
        () => ({
          question: "An aluminum ring lies around an iron bar on top of a coil with alternating current, and it jumps up when the current is switched on. Now you cool the ring in liquid nitrogen and try again. What happens?",
          right: ["It jumps higher", "Cold metal has less resistance. So more current flows, and it lags more behind the voltage."],
          wrong: [["It jumps just as high, because the voltage in the ring is the same", "The voltage is the same. But the ring now lets much more current flow, and it is the current that pushes.", "one-part-only"], ["It stays down, because the cold ring sticks to the iron like a magnet", "Aluminum is no magnet, cold or warm. The ring is pushed by its current alone.", "copper-not-magnetic"]],
          solution: ["The changing field makes a voltage around the ring, and that depends only on the field.", "The current is what this voltage can drive. With less resistance it is larger.", "With less resistance the ring's own inductance also counts for more, so the current lags farther behind. Then it is opposed to the coil's current for a larger part of each cycle."],
          sense: "In lecture halls such a cold ring often hits the ceiling.",
          because: "Go to the end of that road. A ring without any resistance would keep all changes out of itself, and that would give the largest push of all.",
        }),
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} wants to stop a small wind turbine for repairs and joins its two output wires directly to each other. The wind goes on blowing. What does the turbine do?`,
            right: ["It goes on turning, but only very slowly", "Now a large current can flow, and it works against the turning. But it needs some turning to exist."],
            wrong: [["It stands perfectly still, held by its own current", "At standstill there would be no current, and so nothing to hold it. It creeps on at the speed at which the push just balances the wind.", "brake-holds-still"], ["It spins faster, because no lamp takes its electricity any more", "Without any connection that would be so. But two joined wires are the best way around of all, and the current is larger than ever.", "one-part-only"]],
            solution: ["The voltage grows with the speed. The current is that voltage divided by the resistance.", "Joined wires have hardly any resistance, so even slow turning makes a large current.", "This current holds the turbine back. It ends up at the low speed at which the push of the current equals the push of the wind."],
            sense: "So a real turbine also gets a mechanical brake before anybody climbs up.",
            because: "The wind still does a little work on the blades. It has to go somewhere, and the only place is heat in the wires, which needs a current and therefore some turning.",
          };
        },
        (r) => {
          const m = r.pick([20, 25, 30, 40, 50]), cm = r.pick([80, 100, 120, 150, 200]), h = cm / 100, v = r.pick([10, 15, 20, 25]);
          return {
            question: `A magnet of ${m} g sinks at a steady ${v} cm/s through a copper pipe ${num(h)} m long. What becomes of the energy of its height, ${num((m / 1000) * g * h)} joules?`,
            right: ["It becomes heat in the wall of the pipe", "The magnet does not get faster. So everything that gravity gives goes into the currents, and they heat the copper."],
            wrong: [["It becomes energy of motion of the magnet", `It moves, but at ${v} cm/s it has only about ${num(0.5 * (m / 1000) * (v / 100) ** 2, 2)} joules of that, and it gains no more on the way.`, "one-part-only"], ["It stays in the magnet, which gets a little stronger", "The magnet is the same before and after. Nothing is stored in it, and nothing is taken out of it.", "used-up"]],
            solution: [`On the way down gravity does the work m g h = ${num(m / 1000)} × 9.8 × ${num(h)} = ${num((m / 1000) * g * h)} J.`, "The speed is steady, so the energy of motion does not grow.", "So all of it must go into the currents. They run through a metal with resistance, and there it turns into heat."],
            sense: `It is not much. Spread over a heavy copper pipe, ${num((m / 1000) * g * h)} joules would not warm your hand.`,
            because: "Drop the magnet into a plastic pipe. There it comes out fast, with all of this energy still in its motion. In the copper pipe it comes out slowly, so the energy must have stayed behind in the pipe.",
          };
        },
      ],
    }),
  },
  {
    id: "coil-goes-on", name: "A coil keeps its current going",
    spot: "A switch opens or closes, and there is a coil, an electromagnet or a motor in the circuit. What happens in the first moment?",
    teach: [
      "In some old houses the pipes bang when you shut a tap quickly. The water in the long pipe was moving, and it cannot stop at once. It pushes against whatever is in its way, and for a moment the pressure is far higher than the waterworks ever makes it. The current in a coil is like that water.",
      "Now with numbers. A battery of 12 volts feeds a coil with 3 amperes and beside it a lamp of 60 ohms, which takes 12 / 60 = 0.2 amperes. Open the switch. The 3 amperes of the coil go on, and only the lamp is left as a way around. To push 3 amperes through 60 ohms takes 3 × 60 = 180 volts. The coil makes them, out of the field that is dying away. The lamp flashes and may burn out.",
      "Switching on is the same story the other way around. In the first moment there is still no current in the coil, and it takes a while to grow. So the lamp shines at once, and the coil comes later.",
    ],
    see: {
      demo: { plot: "inductor" },
      guess: "A coil of 30 mH with 10 ohms is switched on at time zero. How large is its current in the very first moment? And if you make the inductance twice as large, does the current end up lower, or does it only come later?",
      saw: "It starts at zero, whatever you set. With 60 mH it still climbs to the same final value, but it needs twice as long: 6.0 instead of 3.0 thousandths of a second to get to 63 percent. A coil does not forbid a current. It only hates sudden changes.",
    },
    plan: [
      "Find the current in the coil just before the switch is moved.",
      "Just after, the coil still has the same current. Write it down first.",
      "Look for the ways that are still open. The coil's current must take one of them.",
      "The voltage there is that current times the resistance, whatever the battery had.",
    ],
    say: {
      ask: "Why can switching off a coil make a far higher voltage than the battery that fed it?",
      points: ["The current in a coil cannot stop at once", "When the switch opens, it must find another way", "If this way has a large resistance, a large voltage is needed to push the current through", "The coil makes this voltage from the energy of its field"],
      model: "The battery only got the current going. When the switch opens, the coil keeps that current going for a moment, through whatever is left as a way around. If that way has a hundred times the resistance of the coil, it takes a hundred times the voltage. The coil makes it, and the energy comes from its field, which is dying away.",
    },
    step: "A coil acts on itself",
    make: (r, level): Made | null => {
      const what = r.pick(["An electromagnet", "The coil of a lifting magnet", "A large coil", "A laboratory magnet"]);
      /** Lets a coil charge up from a battery in small steps, until its current is steady, and reads the current. */
      const charged = (V: number, R: number) => { let i = 0; for (let n = 0; n < 4000; n++) i += ((V - i * R) / R) * 0.01; return i; };
      if (level === 1) {
        const I = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), lamp = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), off = r.chance(0.6);
        const start = `${what} takes ${num(I)} amperes, and a lamp beside it on the same battery takes ${num(lamp)} amperes.`;
        if (off) return either(r, {
          question: `${start} You open the switch between the battery and both of them. How much current flows through the lamp in the first moment after that?`,
          right: { value: I, why: `The coil keeps its ${num(I)} amperes going, and the lamp is the only way around that is left.` },
          wrong: [
            { value: lamp, why: "That is what the battery drove through the lamp. Now the coil drives, and it keeps up its own current.", mistake: "lamp-decides", work: [`The lamp is made for ${num(lamp)} A.`] },
            { value: 0, why: "The battery is gone. But the field of the coil is still there, and while it dies away it keeps the current going.", mistake: "battery-is-all", work: ["Switch open, no current"] },
            { value: I + lamp, why: "That is what the battery had to give before, for both together. Now there is one single loop, with one current.", mistake: "one-part-only", work: [`${num(I)} + ${num(lamp)} = ${num(I + lamp)} A`] },
          ],
          typed: { unit: "A", hint: "Which current cannot stop at once? And which way is left for it?" },
          solution: ["Just before: the coil has its current, and the lamp has its own.", `Just after: the current in the coil cannot jump, so it is still ${num(I)} A.`, `Coil and lamp now form one loop. So these ${num(I)} A go through the lamp.`],
          sense: `That is ${num(I / lamp)} times what the lamp is made for. It flashes, and it may burn out.`,
          proof: () => { let i = I; const dt = 1e-9; for (let n = 0; n < 100; n++) i -= i * 50 * dt; return i; },
        }, 0.5);
        return either(r, {
          question: `${start} That is when both have been on for a while. What does the battery give in the very first moment after you close the switch?`,
          right: { value: lamp, why: "The current in the coil starts from zero. So in the first moment only the lamp takes any." },
          wrong: [
            { value: I + lamp, why: "That is what it gives later. In the first moment the coil still holds its current back.", mistake: "one-part-only", work: [`${num(I)} + ${num(lamp)} = ${num(I + lamp)} A`] },
            { value: I, why: "It is the other way around. The lamp comes on at once, and the current in the coil has to grow first.", mistake: "upside-down", work: ["The strong coil first, then the lamp"] },
            { value: 0, why: "The coil holds back its own current, that is true. But the lamp does not wait for the coil.", mistake: "one-part-only", work: ["The coil lets nothing through yet."] },
          ],
          typed: { unit: "A", hint: "Which of the two currents can start at once, and which one has to grow?" },
          solution: ["Before you close the switch there is no current in the coil.", "The current in a coil cannot jump, so just after closing it is still zero.", `The lamp has no such delay. It takes its ${num(lamp)} A at once, and that is all the battery has to give.`],
          sense: `A moment later the current of the coil has grown, and the battery gives ${num(I + lamp)} A.`,
          proof: () => { let i = 0; const dt = 1e-7; for (let n = 0; n < 10; n++) i += (I - i) * dt; return lamp + i; },
        }, 0.5);
      }
      const V = r.pick([6, 9, 12, 24, 36, 48]), Rc = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8]), I = V / Rc, Rl = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), usual = V / Rl, U = I * Rl;
      if (I < 1 || I > 20 || U > 1500 || !Number.isInteger(round(I * 100, 6))) return null;
      const both = `${what} with ${num(Rc)} ${Rc === 1 ? "ohm" : "ohms"} and a lamp with ${Rl} ohms lie side by side on a ${V} volt battery.`;
      if (level === 2) {
        const power = r.chance(0.4), k = I / usual;
        if (power) return either(r, {
          question: `${both} You open the switch between the battery and both of them. How many times its usual power does the lamp get in the first moment?`,
          right: { value: k * k, why: `Its current goes from ${num(usual)} A to ${num(I)} A, ${num(k)} times as much. The power goes with the square: ${num(k)}² = ${num(k * k)}.` },
          wrong: [
            { value: k, why: "That is the factor for the current. The power goes with the square of it, since the voltage across the lamp grows just as much.", mistake: "wrong-power", work: [`${num(I)} / ${num(usual)} = ${num(k)}`] },
            { value: 1, why: "The lamp does not choose its current. The coil keeps its own current going, and that is much larger.", mistake: "lamp-decides", work: ["The same lamp, the same power"] },
            { value: I * U, why: "That is the power in watts. The question asks how many times the usual power it is.", mistake: "stopped-early", work: [`${num(I)}² × ${Rl} = ${num(I * U)} W`] },
            { value: I, why: `${num(I)} A is the current in the coil. Compare it with the usual current of the lamp, and then square.`, mistake: "stopped-early", work: [`${V} / ${num(Rc)} = ${num(I)} A`] },
          ],
          typed: { unit: "times", hint: "First the two currents: the lamp's own, and the coil's. The power in a resistance is I² R." },
          solution: [`Before: the coil takes ${V} / ${num(Rc)} = ${num(I)} A, and the lamp ${V} / ${Rl} = ${num(usual)} A.`, `Just after opening, the coil's ${num(I)} A must go through the lamp.`, `That is ${num(I)} / ${num(usual)} = ${num(k)} times its usual current.`, `The power is I² R, and R is the same. So the power is ${num(k)}² = ${num(k * k)} times as large.`],
          sense: "It lasts only a moment, but a thin lamp wire can melt in it. A real lamp gets hotter meanwhile, its resistance grows, and with the current fixed by the coil that makes the factor even larger.",
          proof: () => (charged(V, Rc) ** 2 * Rl) / (V * charged(V, Rl)),
        });
        return either(r, {
          question: `${both} You open the switch between the battery and both of them. How large is the voltage across the lamp in the first moment?`,
          right: { value: U, why: `The coil had ${V} / ${num(Rc)} = ${num(I)} A and keeps them going, through the lamp now. That takes ${num(I)} × ${Rl} = ${num(U)} V.` },
          wrong: [
            { value: V, why: "That is the voltage of the battery, and it is cut off. Now the coil sets the current, and the voltage follows.", mistake: "lamp-decides", work: [`The lamp has its ${V} V, as before.`] },
            { value: I, why: `${num(I)} is the current, in amperes. Now find the voltage that pushes it through the lamp.`, mistake: "stopped-early", work: [`${V} / ${num(Rc)} = ${num(I)}`] },
            { value: V * Rl, why: "You multiplied the voltage of the battery by the resistance of the lamp. First find the current in the coil, and multiply that.", mistake: "upside-down", work: [`${V} × ${Rl} = ${num(V * Rl)}`] },
            { value: 0, why: "Without the battery nothing would drive a current, you thought. But the field of the coil is dying away, and that makes a voltage.", mistake: "battery-is-all", work: ["Battery off, voltage zero"] },
            { value: (V * Rc) / Rl, why: "The two resistances changed places. The coil's own resistance gives the current, and the lamp's gives the voltage.", mistake: "upside-down", work: [`${V} / ${Rl} × ${num(Rc)} = ${num((V * Rc) / Rl)} V`] },
          ],
          typed: { unit: "V", hint: "How much current did the coil have? It is still there, and must go through the lamp." },
          solution: [`Before: the current in the coil is ${V} / ${num(Rc)} = ${num(I)} A.`, "Just after opening it is still the same, and the lamp is the only way around.", `To push ${num(I)} A through ${Rl} ohms takes ${num(I)} × ${Rl} = ${num(U)} V. The coil makes this voltage.`],
          sense: `That is ${num(U / V)} times the voltage of the battery. For this reason switches of large magnets are built with care.`,
          proof: () => { let i = charged(V, Rc), heat = 0; const dt = 1e-8, first = i; for (let n = 0; n < 100; n++) { heat += i * i * Rl * dt; i -= i * (Rl + Rc) * dt; } return heat / (100 * dt) / first; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const most = r.pick([30, 40, 50, 60, 80, 100, 120, 150, 200]), R = most / I, waste = (V * V) / R;
        if (most < 2 * V) return null;
        return either(r, {
          question: `${what} takes ${many(I, "ampere")} from a ${V} volt battery. When it is switched off, the voltage must not go above ${most} volts. So a resistor is put beside the coil, to stay there all the time. It is made as large as is allowed. How much power does it waste while the magnet is on?`,
          right: { value: waste, why: `It may have ${most} / ${num(I)} = ${num(R)} Ω at most. While the battery is on it has ${V} V, so it takes ${V}² / ${num(R)} = ${num(waste)} W.` },
          wrong: [
            { value: I * I * R, why: "That is its power in the first moment after switching off. While the magnet is on, the resistor has only the voltage of the battery.", mistake: "one-part-only", work: [`${num(I)}² × ${num(R)} = ${num(I * I * R)} W`] },
            { value: R, why: `${num(R)} is the resistance, in ohms. Now find the power that it takes from the battery.`, mistake: "stopped-early", work: [`${most} / ${num(I)} = ${num(R)}`] },
            { value: V * I, why: "That is the power of the coil. The resistor beside it takes its own share, and that depends on its own resistance.", mistake: "one-part-only", work: [`${V} × ${num(I)} = ${num(V * I)} W`] },
          ],
          typed: { unit: "W", hint: "First moment after switching off: the coil's current goes through the resistor. That gives R. Then: the resistor at the battery." },
          solution: [`Just after switching off, all ${num(I)} A of the coil go through the resistor. The voltage is ${num(I)} × R, and it may be ${most} V.`, `So R is ${most} / ${num(I)} = ${num(R)} Ω at most.`, `While the magnet is on, this resistor lies at the battery with its ${V} V. It takes ${V} / ${num(R)} = ${num(V / R)} A.`, `Power = voltage × current = ${V} × ${num(V / R)} = ${num(waste)} W.`],
          sense: `The magnet itself takes ${num(V * I)} W, so this is ${num((100 * waste) / (V * I))} percent more. A smaller resistor would be safer still, and waste more.`,
          proof: () => { const R2 = solve((q) => charged(V, Rc) * q - most, 0.1, 1e4); return V * charged(V, R2); },
        });
      }
      if (kind === 1) {
        const all = I * (Rl + Rc);
        if (Rc / Rl < 0.08) return null;
        return either(r, {
          question: `${both} You open the switch between the battery and both of them. In the first moment the coil has to push its current through the lamp and also through its own wire. How large is the voltage that its dying field makes?`,
          right: { value: all, why: `The current is still ${V} / ${num(Rc)} = ${num(I)} A, and the whole loop has ${Rl} + ${num(Rc)} = ${num(Rl + Rc)} Ω. That takes ${num(all)} V.` },
          wrong: [
            { value: U, why: "That is what the lamp needs. The current also has to get through the wire of the coil itself.", mistake: "one-part-only", work: [`${num(I)} × ${Rl} = ${num(U)} V`] },
            { value: V, why: "That is the voltage of the battery. It no longer has a say in this loop.", mistake: "lamp-decides", work: [`${V} V, as before`] },
            { value: usual * (Rl + Rc), why: "You used the current that the lamp had before. The current in the loop now is that of the coil.", mistake: "lamp-decides", work: [`${V} / ${Rl} = ${num(usual)} A`, `${num(usual)} × ${num(Rl + Rc)} = ${num(usual * (Rl + Rc))} V`] },
          ],
          typed: { unit: "V", hint: "One loop, one current. What is the whole resistance around it?" },
          solution: [`Before: ${V} / ${num(Rc)} = ${num(I)} A in the coil. Just after opening this is still so.`, `The loop now consists of the lamp and the coil's own wire: ${Rl} + ${num(Rc)} = ${num(Rl + Rc)} ohms.`, `The field has to make ${num(I)} × ${num(Rl + Rc)} = ${num(all)} V.`],
          sense: `${num(U)} V of it are across the lamp, and ${num(all - U)} V go into the coil's own wire. That last part is just what the battery gave before.`,
          // The power that the current turns into heat in both places, divided by the current.
          proof: () => { const i = charged(V, Rc); return (i * i * Rl + i * i * Rc) / i; },
        });
      }
      const share = r.pick([[2, "half"], [3, "a third"], [4, "a quarter"], [5, "a fifth"], [10, "a tenth"]] as const), now = I / share[0], k = now / usual;
      if (k < 1.5) return null;
      return either(r, {
        question: `${both} You open the switch between the battery and both of them. A short time later the current has fallen to ${share[1]} of what the coil had. How many times its usual power does the lamp get then?`,
        right: { value: k * k, why: `The current is ${num(I)} / ${share[0]} = ${num(now)} A, which is ${num(k)} times the usual ${num(usual)} A. So the power is ${num(k)}² = ${num(k * k)} times as large.` },
        wrong: [
          { value: k, why: "That is the factor for the current. The power goes with its square.", mistake: "wrong-power", work: [`${num(now)} / ${num(usual)} = ${num(k)}`] },
          { value: (I / usual) ** 2 / share[0], why: `The current has fallen to ${share[1]}. The power goes with the square, so it has fallen by more than that.`, mistake: "wrong-power", work: [`(${num(I)} / ${num(usual)})² / ${share[0]} = ${num((I / usual) ** 2 / share[0])}`] },
          { value: (I / usual) ** 2, why: `That was so in the very first moment. Since then the current has fallen to ${share[1]}.`, mistake: "one-part-only", work: [`(${num(I)} / ${num(usual)})² = ${num((I / usual) ** 2)}`] },
          { value: 1 / share[0], why: "You began with the lamp's own current. But it was the coil's current that went through it.", mistake: "lamp-decides", work: [`1 / ${share[0]} = ${num(1 / share[0])}`] },
        ],
        typed: { unit: "times", hint: "Find the current of the coil before, then now. Compare with the usual current of the lamp, and remember I² R." },
        solution: [`The coil had ${V} / ${num(Rc)} = ${num(I)} A. Now ${num(I)} / ${share[0]} = ${num(now)} A are left, and they go through the lamp.`, `Usually the lamp has ${V} / ${Rl} = ${num(usual)} A.`, `${num(now)} / ${num(usual)} = ${num(k)} times the current.`, `The power is I² R, so it is ${num(k)}² = ${num(k * k)} times as large.`],
        sense: "Even now, with much of the current gone, the lamp still shines brighter than it ever did on the battery.",
        proof: () => { let i = charged(V, Rc); const end = i / share[0]; while (i > end) i -= i * 1e-5; return (i * i * Rl) / (V * charged(V, Rl)); },
      });
    },
  },
  {
    id: "turning-field", name: "Pulled along by a turning field",
    spot: "A field turns, or a magnet turns under a metal disc, and something of metal follows it. How fast does it go, and why not just as fast?",
    teach: [
      "A raft drifts down a river and drags a heavy rope over the bottom. If the raft went just as fast as the water, no water would flow past it, and nothing would push it. So the rope would slow it down. When it is a little slower than the river, water flows past and pushes. It settles at the speed at which this push is just enough for the rope.",
      "In an induction motor the turning field is the river and the rotor is the raft. Say the field turns 50 times a second, which is 3,000 turns a minute, and the rotor makes 2,900. Then the field runs past the rotor by 100 turns a minute. This small difference is what changes the field in its copper bars, drives currents in them and pulls it along.",
      "Give the motor more work, and it falls behind a little more. The field runs past it faster, the currents grow, and the pull grows. It finds the right speed all by itself.",
    ],
    see: {
      demo: { plot: "eddydrag" },
      guess: "Read the speed in this graph as the difference: how much faster the magnet runs than the metal. How strong is the drag that takes the metal along when the difference is zero? And does it keep growing as the metal falls farther behind?",
      saw: "With no difference there is no pull at all, so the metal can never quite catch up. For small differences the pull grows evenly. But with 3 mm of copper it is strongest at a difference of 11.3 m/s, and beyond that it gets weaker. A motor that is loaded too heavily falls so far behind that it stalls.",
    },
    plan: [
      "Write down how fast the field turns, and how fast the metal turns, both in the same unit.",
      "Take the difference. That is how fast the field runs past the metal.",
      "Only this difference makes the voltage, the current and the pull.",
      "In percent, compare the difference with the speed of the field.",
    ],
    say: {
      ask: "Why can an induction motor never turn quite as fast as its field?",
      points: ["The pull comes from currents in the rotor", "The currents come from the field changing in the rotor", "At the same speed the rotor would see a field at rest", "Then there would be no current, no pull, and it would fall behind again"],
      model: "The rotor has no wires from outside. Its currents come only from the field running past it. If it turned just as fast as the field, then seen from the rotor the field would stand still. Nothing would change, so there would be no current and no pull, and any friction would slow it down. So it always runs a little behind.",
    },
    step: "A field that turns",
    make: (r, level): Made | null => {
      const what = r.pick(["fan", "water pump", "table saw", "conveyor belt", "washing machine", "air compressor", "grain mill"]), f = r.pick([50, 60, 50, 60, 25, 30]);
      /** Turns the field and the metal in small steps, and counts how often the field passes one place on the metal in a minute. */
      const passes = (field: number, metal: number) => { let angle = 0, count = 0; for (let i = 0; i < 60_000; i++) { angle += (field - metal) / 1000; if (angle >= 1) { angle -= 1; count++; } } return count + angle; };
      if (level === 1) {
        if (r.chance(0.5)) {
          // A typed answer counts within 3 percent. So these are small motors, which fall far behind: the speed of the field itself must not count as right.
          const s = r.pick([7, 8, 10, 12, 15]), slow = f * (1 - s / 100), perMinute = r.chance(0.5), k = perMinute ? 60 : 1, unit = perMinute ? "turns a minute" : "turns a second", small = r.pick(["small fan", "small water pump", "fan heater", "kitchen fan", "projector fan", "coffee mill"]);
          return {
            question: `In the motor of ${an(small)} the field turns ${f} times a second. Under its load the rotor turns ${s} percent slower than the field. How many ${unit} does the rotor make?`,
            right: { value: slow * k, why: `${s} percent of ${f} is ${num((f * s) / 100)}. So it makes ${f} − ${num((f * s) / 100)} = ${num(slow)} turns a second${perMinute ? `, and that is ${num(slow * 60)} a minute` : ""}.` },
            wrong: [
              { value: f * k, why: "That is how fast the field turns. The rotor falls behind it.", mistake: "moves-with-field", work: [`The field makes ${num(f * k)} ${unit}, and it takes the rotor along.`] },
              { value: perMinute ? slow : f * 60 * (1 - s / 100), why: perMinute ? "That is right for one second. A minute has 60 of them." : "That is for a minute. The question asks for a second.", mistake: "units-slipped", work: [perMinute ? `${f} − ${num((f * s) / 100)} = ${num(slow)}` : `${num(slow)} × 60 = ${num(slow * 60)}`] },
              { value: ((f * s) / 100) * k, why: "That is how far it falls behind. The rotor itself makes the rest.", mistake: "stopped-early", work: [`${num(f * k)} × ${s} / 100 = ${num(((f * s) / 100) * k)}`] },
            ],
            typed: { unit, hint: `How many turns are ${s} percent of the field's? The rotor makes that many fewer.` },
            solution: [`The field makes ${num(f * k)} ${unit}.`, `${s} percent of that is ${num(((f * s) / 100) * k)}. So far the rotor falls behind.`, `It makes ${num(f * k)} − ${num(((f * s) / 100) * k)} = ${num(slow * k)} ${unit}.`],
            sense: "It must be less than the field. At the same speed there would be no current in the rotor and no pull. Small motors like this one fall far behind, large ones only by a few percent.",
            proof: () => solve((n) => passes(f, n) / 60 - (f * s) / 100, 0, f - 1e-6) * k,
          };
        }
        const way = r.int(0, 1), behind = r.pick(way ? [0.5, 0.8, 1.2, 1.5, 2, 2.5, 3] : [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), n = f - behind;
        return {
          question: way ? `The field in the motor of ${an(what)} turns ${f} times a second, and the rotor ${num(n)} times. How often does the field run past the rotor in one second?` : `A magnet turns ${f} times a second under a copper disc, and the disc is dragged along at ${num(n)} turns a second. How many turns a second does the magnet make, seen from the disc?`,
          right: { value: behind, why: `Only the difference counts: ${f} − ${num(n)} = ${num(behind)}.` },
          wrong: [
            { value: f, why: "That is how fast it turns, seen by you. The metal turns along with it nearly as fast.", mistake: "moves-with-field", work: [`The ${way ? "field" : "magnet"} turns ${f} times a second.`] },
            { value: f + n, why: "You added the two. They turn the same way, so the metal nearly keeps up.", mistake: "moves-with-field", work: [`${f} + ${num(n)} = ${num(f + n)}`] },
            { value: n, why: "That is how fast the metal turns, seen by you. The question is how fast the other one runs past it.", mistake: "moves-with-field", work: [`The ${way ? "rotor" : "disc"} turns ${num(n)} times a second.`] },
          ],
          typed: { unit: way ? "times" : "turns a second", hint: `Sit down on the ${way ? "rotor" : "disc"} in your mind. How does the ${way ? "field" : "magnet"} move, seen from there?` },
          solution: ["Both turn the same way.", `In one second the ${way ? "field" : "magnet"} makes ${f} turns and the ${way ? "rotor" : "disc"} ${num(n)}.`, `So the ${way ? "field" : "magnet"} gets ahead by ${f} − ${num(n)} = ${many(behind, "turn")} in each second.`],
          sense: "This small difference is all that the currents in the metal live on.",
          proof: () => passes(f, n) / 60,
        };
      }
      if (level === 2) {
        const field = f * 60, s = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), n = field * (1 - s / 100), percent = r.chance(0.5);
        if (!Number.isInteger(n) || (!percent && field - n === 60)) return null;
        return {
          question: `The field in the motor of ${an(what)} turns ${f} times a second. A counter on the shaft shows ${num(n)} turns a minute. ${percent ? "By how many percent does the rotor fall behind the field?" : "How often does the field run past a copper bar of the rotor in one second?"}`,
          right: percent ? { value: s, why: `The field makes ${f} × 60 = ${num(field)} turns a minute. ${num(field)} − ${num(n)} = ${num(field - n)}, and that is ${num(s)} percent of ${num(field)}.` } : { value: (field - n) / 60, why: `The field makes ${num(field)} turns a minute, so it gains ${num(field - n)} a minute. That is ${num((field - n) / 60)} a second.` },
          wrong: percent ? [
            { value: 100 - s, why: "That is the speed of the rotor in percent of the field's. The question asks how much is missing.", mistake: "stopped-early", work: [`${num(n)} / ${num(field)} = ${num(1 - s / 100)}`] },
            { value: field - n, why: `${num(field - n)} is the number of turns that are missing each minute. Compare them with the ${num(field)} turns of the field.`, mistake: "stopped-early", work: [`${num(field)} − ${num(n)} = ${num(field - n)}`] },
            { value: (f * s) / 100, why: "That is the difference in turns a second. Compare it with the turns of the field in a second.", mistake: "stopped-early", work: [`${f} − ${num(n / 60)} = ${num((f * s) / 100)}`] },
            { value: ((n - f) / f) * 100, why: "You compared turns a minute with turns a second. Bring both to the same unit first.", mistake: "units-slipped", work: [`(${num(n)} − ${f}) / ${f} = ${num((n - f) / f)}`] },
          ] : [
            { value: f, why: "So often it would pass a bar at rest. But the rotor runs along with the field, and nearly as fast.", mistake: "moves-with-field", work: [`${f} times a second`] },
            { value: s / 100, why: "That is the share by which the rotor falls behind. The question asks for the number of passes in a second.", mistake: "stopped-early", work: [`${num(field - n)} / ${num(field)} = ${num(s / 100)}`] },
            { value: field - n, why: "That is how often in a minute. The question asks for one second.", mistake: "units-slipped", work: [`${num(field)} − ${num(n)} = ${num(field - n)}`] },
            { value: n / 60, why: "That is how often the rotor itself turns in a second. Now compare it with the field.", mistake: "stopped-early", work: [`${num(n)} / 60 = ${num(n / 60)}`] },
          ],
          typed: { unit: percent ? "%" : "times", hint: "Bring both to the same unit first. Then take the difference." },
          solution: percent ? [`In a minute the field makes ${f} × 60 = ${num(field)} turns.`, `The rotor makes ${num(n)}, so it falls behind by ${num(field - n)}.`, `${num(field - n)} / ${num(field)} = ${num(s / 100)}, which is ${num(s)} percent.`] : [`In a minute the field makes ${f} × 60 = ${num(field)} turns, and the rotor ${num(n)}.`, `So in a minute the field runs past each bar ${num(field)} − ${num(n)} = ${many(field - n, "time")}.`, `In one second that is ${num(field - n)} / 60 = ${many((field - n) / 60, "time")}.`],
          sense: percent ? "A few percent is usual for such a motor under load." : `So the current in the bars swings slowly, about ${many((field - n) / 60, "time")} a second, though the supply swings much faster.`,
          proof: () => (percent ? (passes(f, n / 60) / 60 / f) * 100 : passes(f, n / 60) / 60),
        };
      }
      const field = f * 60, kind = r.int(0, 2);
      if (kind === 0) {
        const s1 = r.pick([1, 1.5, 2, 2.5]), k = r.pick([1.5, 2, 3]), n1 = field * (1 - s1 / 100), n2 = field * (1 - (s1 * k) / 100), lost1 = field - n1;
        if (!Number.isInteger(n1) || !Number.isInteger(n2)) return null;
        const more = k === 1.5 ? "one and a half times" : k === 2 ? "twice" : "three times";
        return {
          question: `The field in the motor of ${an(what)} turns ${num(field)} times a minute. With its usual load the rotor makes ${num(n1)} turns a minute. Now it has to pull ${more} as hard. For small differences the pull goes evenly with how far the rotor falls behind. By how many turns a minute does the rotor fall behind the field now?`,
          right: { value: lost1 * k, why: `Before it fell behind by ${num(field)} − ${num(n1)} = ${num(lost1)} turns a minute. For ${by(k)} the pull it needs ${by(k)} as much: ${num(lost1 * k)}.` },
          wrong: [
            { value: lost1, why: "That is so with the usual load. A harder pull needs larger currents, and those need a larger difference.", mistake: "one-part-only", work: [`${num(field)} − ${num(n1)} = ${num(lost1)}`] },
            { value: lost1 / k, why: "It is the other way around. The harder it has to pull, the more it falls behind.", mistake: "upside-down", work: [`${num(lost1)} / ${num(k)} = ${num(lost1 / k)}`] },
            { value: lost1 * k * k, why: "You used the factor twice. The pull goes evenly with the difference, not with its square.", mistake: "wrong-power", work: [`${num(lost1)} × ${num(k)} × ${num(k)} = ${num(lost1 * k * k)}`] },
            { value: n2, why: "That is how fast the rotor turns now. The question asks by how much it falls behind.", mistake: "stopped-early", work: [`${num(field)} − ${num(lost1 * k)} = ${num(n2)}`] },
          ],
          typed: { unit: "turns a minute", hint: "By how much did it fall behind before? The pull goes evenly with that." },
          solution: [`With the usual load it falls behind by ${num(field)} − ${num(n1)} = ${num(lost1)} turns a minute.`, "This difference drives the currents in the rotor, and they make the pull.", `For ${by(k)} the pull the difference must be ${by(k)} as large: ${num(lost1)} × ${num(k)} = ${num(lost1 * k)}.`, `So the rotor now makes ${num(field)} − ${num(lost1 * k)} = ${num(n2)} turns a minute.`],
          sense: `${capital(more)} the work, and the speed has dropped from ${num(n1)} to ${num(n2)}. You hardly notice it, and that is what makes this motor so useful.`,
          // Let the rotor find its speed by itself: it gets faster or slower until pull and load are equal.
          proof: () => { const pull = (n: number) => (field - n) / lost1; let n = field; for (let i = 0; i < 20000; i++) n += (pull(n) - k) * lost1 * 0.01; return field - n; },
        };
      }
      if (kind === 1) {
        const V0 = r.pick([20, 40, 50, 60, 80, 100]), s = r.pick([2, 2.5, 3, 4, 5]), n = field * (1 - s / 100), V = (V0 * s) / 100;
        if (!Number.isInteger(n)) return null;
        return {
          question: `The field in a large motor turns ${num(field)} times a minute. While the rotor is held still, the field makes ${V0} V in its winding. What voltage does it make there when the rotor runs at ${num(n)} turns a minute?`,
          right: { value: V, why: `The field runs past the rotor only ${num(field - n)} times a minute instead of ${num(field)}. So the voltage is ${V0} × ${num(field - n)} / ${num(field)} = ${num(V)} V.` },
          wrong: [
            { value: V0, why: "The field is as strong as before. But seen from the running rotor it changes much more slowly.", mistake: "field-not-change", work: [`The same field, the same ${V0} V`] },
            { value: (V0 * n) / field, why: "You went by how fast the rotor turns. What counts is how fast the field runs past it, and that is the rest.", mistake: "moves-with-field", work: [`${V0} × ${num(n)} / ${num(field)} = ${num((V0 * n) / field)} V`] },
            { value: V0 * (1 + n / field), why: "You added the two speeds. Rotor and field turn the same way, so only their difference counts.", mistake: "moves-with-field", work: [`${V0} × (${num(field)} + ${num(n)}) / ${num(field)} = ${num(V0 * (1 + n / field))} V`] },
          ],
          typed: { unit: "V", hint: "The voltage goes with how fast the field changes in the rotor. How often does the field run past it now?" },
          solution: [`Held still, the rotor sees the field go by ${num(field)} times a minute, and that makes ${V0} V.`, `Running, it sees the field go by only ${num(field)} − ${num(n)} = ${num(field - n)} times a minute.`, `The voltage goes evenly with that: ${V0} × ${num(field - n)} / ${num(field)} = ${num(V)} V.`],
          sense: "In the first moment after switching on, the rotor stands still and gets the full voltage. So this kind of motor takes a large current at the start as well.",
          proof: () => { const steep = (turns: number) => slope((t) => Math.sin(2 * Math.PI * turns * t), 0, 1e-6); return (V0 * steep((field - n) / 60)) / steep(field / 60); },
        };
      }
      // Large enough that the speed of the field itself does not count as right.
      const swing = r.pick([2, 2.5, 3, 4, 4.5, 5, 6, 7.5, 8, 9]), over = r.chance(0.3), n = (over ? f + swing : f - swing) * 60;
      if (swing / f < 0.07 || swing / f > 0.2) return null;
      return {
        question: `The field of a machine turns ${f} times a second. A probe shows that the current in the bars of its rotor swings to and fro ${num(swing)} ${swing === 1 ? "time" : "times"} a second, once each time the field runs past. ${over ? "The rotor is not pulling a load. A wind wheel drives it, so that it runs ahead of the field" : `The machine is driving ${an(what)}`}. How many turns a minute does the rotor make?`,
        right: { value: n, why: `The field runs past ${many(swing, "time")} a second, so the rotor makes ${f} ${over ? "+" : "−"} ${num(swing)} = ${num(n / 60)} turns a second. Times 60 that is ${num(n)}.` },
        wrong: [
          { value: f * 60, why: "That is the speed of the field. A rotor just as fast would see a field at rest, and no current would swing in its bars.", mistake: "moves-with-field", work: [`${f} × 60 = ${num(f * 60)}`] },
          { value: swing * 60, why: "That is how fast the field runs past the rotor. The rotor itself is nearly as fast as the field.", mistake: "moves-with-field", work: [`${num(swing)} × 60 = ${num(swing * 60)}`] },
          { value: n / 60, why: "That is for one second. The question asks for a minute.", mistake: "units-slipped", work: [`${f} ${over ? "+" : "−"} ${num(swing)} = ${num(n / 60)}`] },
          { value: (over ? f - swing : f + swing) * 60, why: over ? "That would be a motor under load, which falls behind. This one is driven ahead of the field." : "A motor that has to work falls behind the field. It cannot run ahead of it.", mistake: over ? "one-part-only" : "helps-itself", work: [`(${f} ${over ? "−" : "+"} ${num(swing)}) × 60 = ${num((over ? f - swing : f + swing) * 60)}`] },
        ],
        typed: { unit: "turns a minute", hint: "How much faster or slower than the field is the rotor, in turns a second? Which of the two is it here?" },
        solution: ["The current in a bar swings once each time the field runs past it.", `So field and rotor differ by ${num(swing)} ${swing === 1 ? "turn" : "turns"} a second.`, over ? `The wind drives the rotor ahead of the field, so it makes ${f} + ${num(swing)} = ${num(n / 60)} turns a second.` : `A motor with a load falls behind, so it makes ${f} − ${num(swing)} = ${num(n / 60)} turns a second.`, `In a minute that is ${num(n / 60)} × 60 = ${num(n)} turns.`],
        sense: over ? "Ahead of the field the currents hold the rotor back, and the machine gives power to the supply. Many wind turbines work like this." : "Such a probe tells the speed of a motor without touching the shaft.",
        proof: () => solve((q) => passes(Math.max(f, q), Math.min(f, q)) / 60 - swing, over ? f : f - 10, over ? f + 10 : f) * 60,
      };
    },
  },
  {
    id: "power-line", name: "High voltage, small loss",
    spot: "Power goes to a house or a town through a line that has a resistance. The current, the loss or the best voltage is asked for.",
    teach: [
      "Somebody has to carry 1,000 dollars across town. In one dollar bills that is a bulging bag, and in hundred dollar bills it fits into a pocket. The value is the same. The carrier suffers from the number of bills. In a power line the coulombs are the bills, and the volts are printed on them. With 100,000 volts each coulomb brings 100,000 joules, so few of them have to make the trip each second.",
      "And the line suffers from the number of coulombs in each second, which is the current. It even suffers twice. More current means that more charges go through, and also that each of them has to be pushed harder to get through. So the heat goes with the square of the current: I² R.",
      "Ten times the voltage, a tenth of the current, a hundredth of the loss. That is the whole reason for the tall towers.",
    ],
    plan: [
      "Find the current first: power that arrives / voltage at that end.",
      "Loss in the line = I² R, with the current in amperes and the resistance of the whole line.",
      "Never put the voltage of the line into V² / R. Along the line there is only I R.",
      "Compare the loss with the power that arrives. A good line loses a few percent.",
    ],
    say: {
      ask: "If high voltage is so dangerous, why do we not send electricity to the towns at the 230 or 120 volts that we need at home?",
      points: ["The same power at a low voltage needs a huge current", "The heat in the line goes with the square of the current", "At a low voltage nearly everything would be lost on the way", "Transformers bring the voltage down again near the houses"],
      model: "Power is voltage times current. At 230 volts a town would need tens of thousands of amperes, and the heat in the line grows with the square of that. Nearly all of it would turn into heat on the way. With a thousand times the voltage the current is a thousandth, and the loss a millionth. Near the houses a transformer brings the voltage down again.",
    },
    step: "Sending it far away",
    before: { lesson: "work", what: "power, the work that is done in each second" },
    make: (r, level): Made | null => {
      const [who, powers, volts, ohms] = r.pick([
        ["A farm", [2e4, 3e4, 4e4, 5e4, 6e4], [400, 1000, 2000], [0.1, 0.2, 0.25, 0.4, 0.5]],
        ["A village", [2e5, 4e5, 5e5, 8e5, 1e6, 1.2e6], [5000, 1e4, 2e4], [1, 2, 2.5, 4, 5, 8]],
        ["A factory", [1e6, 2e6, 3e6, 5e6], [1e4, 2e4, 25000], [0.5, 1, 1.5, 2, 3]],
        ["A town", [1e7, 2e7, 3e7, 5e7, 8e7], [1e5, 110000, 2e5, 220000], [2, 4, 5, 8, 10, 12]],
      ] as const);
      const P = r.pick<number>(powers), V = r.pick<number>(volts), R = r.pick<number>(ohms), I = P / V, loss = I * I * R, ohm = `${num(R)} ${R === 1 ? "ohm" : "ohms"}`;
      const watts = (p: number): string => (p >= 1e6 ? `${num(p / 1e6)} million watts` : `${num(p)} watts`);
      /** Walks along the line in a hundred pieces, and adds up what each one takes from the power on its way. */
      const lost = (current: number) => { let gone = 0, volt = 0; for (let i = 0; i < 100; i++) { volt += (current * R) / 100; gone += current * ((current * R) / 100); } return volt > 0 ? gone : 0; };
      if (level === 1) {
        if (I < 5 || I > 900) return null;
        const kind = r.int(0, 2);
        if (kind === 0) return either(r, {
          question: `${who} takes ${watts(P)}, delivered at ${num(V)} volts. How large is the current in the line?`,
          right: { value: I, why: `Power is voltage times current, so I = ${whole(P)} / ${num(V)} = ${num(I)} A.` },
          wrong: [
            { value: V / P, why: "The fraction is upside down. More power must mean more current.", mistake: "upside-down", work: [`${num(V)} / ${whole(P)} = ${num(V / P)}`] },
            { value: P * V, why: "You multiplied. But at a higher voltage each unit of charge brings more, so fewer are needed.", mistake: "upside-down", work: [`${whole(P)} × ${num(V)} = ${whole(P * V)}`] },
            { value: P / V / 1000, why: "Somewhere a thousand got lost. Use plain watts and volts, and amperes come out.", mistake: "units-slipped", work: [`${num(P / 1000)} / ${num(V)} = ${num(P / V / 1000)}`] },
          ],
          typed: { unit: "A", hint: "Power = voltage × current. Solve it for the current." },
          solution: [`One volt is one joule for each coulomb. So here each coulomb brings ${num(V)} joules.`, `${whole(P)} joules are needed in each second.`, `That takes ${whole(P)} / ${num(V)} = ${num(I)} coulombs in each second, which is ${num(I)} A.`],
          sense: `At ten times the voltage it would be only ${num(I / 10)} A.`,
          proof: () => solve((i) => i * V - P, 1e-3, 1e5),
        });
        if (kind === 1) return either(r, {
          question: `A line with a resistance of ${ohm} carries a current of ${num(I)} amperes. How much power does the line itself turn into heat, in watts?`,
          right: { value: loss, why: `I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W.` },
          wrong: [
            { value: I * R, why: "That is the voltage along the line, in volts. Times the current once more, and you have the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
            { value: I * R * R, why: "The square belongs to the current, not to the resistance.", mistake: "upside-down", work: [`${num(I)} × ${num(R)}² = ${num(I * R * R)}`] },
            { value: 2 * I * R, why: `Squaring means multiplying by itself, ${num(I)} × ${num(I)}. You doubled it instead.`, mistake: "wrong-power", work: [`2 × ${num(I)} × ${num(R)} = ${num(2 * I * R)}`] },
          ],
          typed: { unit: "W", hint: "The heat in a resistance is I² R." },
          solution: [`To push ${num(I)} A through ${num(R)} Ω, it takes ${num(I)} × ${num(R)} = ${many(I * R, "volt")} along the line.`, `Power = voltage × current = ${num(I * R)} × ${num(I)} = ${whole(loss)} W. That is just I² R.`],
          sense: loss > 5000 ? `That is as much as ${num(Math.round(loss / 2000), 2)} electric kettles, spread over the whole line.` : "Spread over a long line, nobody would feel that it is warm.",
          proof: () => lost(I),
        });
        const k = r.pick([2, 3, 4, 5, 10, 20]), W = r.pick(P < 1e5 ? [1, 2, 3, 4, 5, 8] : P < 3e6 ? [20, 40, 50, 80, 100, 200] : [200, 400, 500, 800, 900]);
        return either(r, {
          question: `A line loses ${num(W)} kilowatts as heat on the way to ${who.toLowerCase()}. Now the same power is delivered at ${k} times the voltage. How much does the line lose then, in kilowatts?`,
          right: { value: W / (k * k), why: `The current is 1/${k} of what it was, and the heat goes with its square: ${num(W)} / ${k * k} = ${num(W / (k * k))} kW.` },
          wrong: [
            { value: W / k, why: "That is what happens to the current. The heat goes with the square of the current.", mistake: "wrong-power", work: [`${num(W)} / ${k} = ${num(W / k)}`] },
            { value: W * k * k, why: "That would be so if the current went up with the voltage. For the same power it goes down.", mistake: "wrong-voltage", work: [`V² / R: ${num(W)} × ${k * k} = ${num(W * k * k)}`] },
            { value: W, why: "The power that is delivered is the same, that is true. But it needs less current now.", mistake: "one-part-only", work: ["The same power, the same loss"] },
          ],
          typed: { unit: "kW", hint: "The same power at a higher voltage: what happens to the current? And the heat goes with its square." },
          solution: [`Power = voltage × current. With ${k} times the voltage the same power needs only 1/${k} of the current.`, `The heat in the line is I² R, so it falls to 1/${k} × 1/${k} = 1/${k * k}.`, `${num(W)} / ${k * k} = ${num(W / (k * k))} kW.`],
          sense: "It is the same line and the same power, and only the voltage is different.",
          proof: () => W * (lost(I / k) / lost(I)),
        });
      }
      const share = loss / P;
      if (level === 2) {
        if (share < 0.002 || share > 0.35 || I < 5) return null;
        const percent = r.chance(0.4), big = loss >= 1e5, unit = percent ? "%" : big ? "kW" : loss >= 2000 ? "kW" : "W", scale = percent ? 100 / P : unit === "kW" ? 1e-3 : 1, drop = I * R;
        return either(r, {
          question: `${who} takes ${watts(P)}, delivered at ${num(V)} volts. The line that brings it has a resistance of ${ohm}. ${percent ? "How large is the loss in the line, in percent of the power that arrives?" : `How much power is lost in the line, in ${unit === "kW" ? "kilowatts" : "watts"}?`}`,
          right: { value: loss * scale, why: `The current is ${whole(P)} / ${num(V)} = ${num(I)} A. The line takes ${num(I)}² × ${num(R)} = ${whole(loss)} W${percent ? `, which is ${num(share * 100)} percent` : unit === "kW" ? `, or ${num(loss / 1000)} kW` : ""}.` },
          wrong: [
            { value: ((V * V) / R) * scale, why: `The ${num(V)} V lie between the two wires, not along the line. Along the line there are only ${num(I)} × ${num(R)} = ${num(drop)} V.`, mistake: "wrong-voltage", work: [`${num(V)}² / ${num(R)} = ${whole((V * V) / R)} W`] },
            { value: I * R * scale, why: "That is the voltage along the line. Times the current once more gives the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(drop)}`] },
            percent ? { value: loss / 1000, why: "That is the loss in kilowatts. The question asks for percent of the power that arrives.", mistake: "stopped-early", work: [`${num(I)}² × ${num(R)} = ${whole(loss)} W`] }
              : { value: I, why: `${num(I)} is the current, in amperes. Now find what it does in the line.`, mistake: "stopped-early", work: [`${whole(P)} / ${num(V)} = ${num(I)}`] },
            { value: P * scale * (percent ? R / 100 : 1), why: "You left out the current. The loss depends on it, and that depends on the voltage.", mistake: "one-part-only" },
          ].slice(0, 3),
          typed: { unit, hint: "First the current: power / voltage. Then the heat in the line: I² R." },
          solution: [`The current first: ${whole(P)} / ${num(V)} = ${num(I)} A.`, `This current goes through the whole line, and the line has ${num(R)} Ω.`, `Loss = I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W${unit === "kW" ? `, which is ${num(loss / 1000)} kW` : ""}.`, ...(percent ? [`Compared with what arrives: ${whole(loss)} / ${whole(P)} = ${num(share)}, so ${num(share * 100)} percent.`] : [])],
          sense: percent ? `At half the voltage it would be four times as much, ${num(share * 400)} percent.` : `That is ${num(share * 100)} percent of what arrives. ${share > 0.08 ? "A higher voltage would be worth it here." : share < 0.01 ? "Hardly anything. This line could carry much more." : "A good line loses a few percent."}`,
          proof: () => lost(solve((i) => i * V - P, 1e-3, 1e5)) * scale,
        });
      }
      const kind = r.pick([0, 1, 1, 1, 2, 2, 2]);
      if (kind === 0) {
        const p = r.pick([1, 2, 4, 5]), need = Math.sqrt((P * R * 100) / p);
        if (need < 300) return null;
        return {
          question: `${who} needs ${watts(P)}. The line to it has a resistance of ${ohm}, and at most ${p} percent of this power may be lost on the way. How many volts must there be at least where the line arrives?`,
          right: { value: need, why: `The loss may be ${whole((P * p) / 100)} W, so the current at most √(${whole((P * p) / 100)} / ${num(R)}) = ${num(Math.sqrt((P * p) / 100 / R))} A. Then V = ${whole(P)} / ${num(Math.sqrt((P * p) / 100 / R))} = ${num(need)} V.` },
          wrong: [
            { value: Math.sqrt(((P * p) / 100) * R), why: "That is the voltage along the line, from one end to the other. What is asked is the voltage between the two wires where they arrive.", mistake: "wrong-voltage", work: [`√(${whole((P * p) / 100)} × ${num(R)}) = ${num(Math.sqrt(((P * p) / 100) * R))} V`] },
            { value: Math.sqrt((P * p) / 100 / R), why: "That is the largest current that is allowed, in amperes. The voltage is the power divided by it.", mistake: "stopped-early", work: [`√(${whole((P * p) / 100)} / ${num(R)}) = ${num(Math.sqrt((P * p) / 100 / R))}`] },
            { value: P / ((P * p) / 100 / R), why: "You forgot to take the root. The loss divided by the resistance is the square of the current.", mistake: "wrong-power", work: [`${whole((P * p) / 100)} / ${num(R)} = ${num((P * p) / 100 / R)}`, `${whole(P)} / ${num((P * p) / 100 / R)} = ${num((100 * R) / p)} V`] },
          ],
          typed: { unit: "V", hint: "How many watts may be lost? What is the largest current with that loss? And which voltage brings the power with this current?" },
          solution: [`${p} percent of ${watts(P)} is ${whole((P * p) / 100)} W. So much may be lost.`, `The loss is I² R, so I² is ${whole((P * p) / 100)} / ${num(R)} = ${num((P * p) / 100 / R)} at most, and I = ${num(Math.sqrt((P * p) / 100 / R))} A.`, `To bring ${watts(P)} with this current you need V = P / I = ${whole(P)} / ${num(Math.sqrt((P * p) / 100 / R))} = ${num(need)} V.`],
          sense: "With twice this voltage only a quarter of that would be lost.",
          proof: () => solve((v) => lost(P / v) - (P * p) / 100, 10, 1e7),
        };
      }
      if (kind === 1) {
        const step = r.pick([5, 10, 20, 25, 50]), low = V / step, small = r.pick([50, 100, 200]);
        if (low < 200 || low > 25000 || share > 0.2 || share < 0.001 || I < 2) return null;
        const inKW = loss >= 1000, k = inKW ? 1000 : 1;
        return {
          question: `A generator gives ${num(low)} volts. A transformer with ${small} turns on the side of the generator and ${num(small * step)} turns on the side of the line raises the voltage. The line has a resistance of ${ohm} and has to carry ${watts(P)}. How much is lost in it, in ${inKW ? "kilowatts" : "watts"}?`,
          right: { value: loss / k, why: `The line gets ${num(low)} × ${step} = ${num(V)} V, so the current is ${whole(P)} / ${num(V)} = ${num(I)} A. The loss is ${num(I)}² × ${num(R)} = ${whole(loss)} W.` },
          wrong: [
            { value: (loss * step * step) / k, why: "You used the voltage of the generator. The line gets the voltage after the transformer, and so a much smaller current.", mistake: "one-part-only", work: [`${whole(P)} / ${num(low)} = ${num(P / low)} A`, `${num(P / low)}² × ${num(R)} = ${whole(loss * step * step)} W`] },
            { value: (V * V) / R / k, why: "Those volts lie between the two wires, not along the line. Find the current first.", mistake: "wrong-voltage", work: [`${num(V)}² / ${num(R)} = ${whole((V * V) / R)} W`] },
            { value: (loss * step ** 4) / k, why: "The turns went in upside down. The side with more turns has more volts.", mistake: "upside-down", work: [`${num(low)} / ${step} = ${num(low / step)} V`, `${whole(P)} / ${num(low / step)} = ${whole((P * step) / low)} A`, `${whole((P * step) / low)}² × ${num(R)} = ${whole(loss * step ** 4)} W`] },
            { value: (I * R) / k, why: "That is the voltage along the line. Times the current once more gives the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
          ],
          typed: { unit: inKW ? "kW" : "W", hint: "Each turn gets the same voltage. So first find the volts on the line, then the current, then I² R." },
          solution: [`Each turn has the same voltage, so ${step} times the turns give ${step} times the volts: ${num(low)} × ${step} = ${num(V)} V.`, `The current in the line is ${whole(P)} / ${num(V)} = ${num(I)} A.`, `Loss = I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W${inKW ? `, which is ${num(loss / 1000)} kW` : ""}.`],
          sense: `Without the transformer the current would be ${step} times as large, and the loss ${num(step * step)} times.`,
          proof: () => { let v = 0; for (let i = 0; i < small * step; i++) v += low / small; return lost(solve((i) => i * v - P, 1e-3, 1e6)) / k; },
        };
      }
      const V0 = V, sent = r.pick([0.4, 0.5, 0.6, 0.8, 1]) * P, cur = sent / V0, arrives = sent - cur * cur * R, part = arrives / sent;
      if (part > 0.93 || part < 0.4 || cur < 5) return null;
      const big = sent >= 1e6, k = big ? 1e6 : 1000, unit = big ? "MW" : "kW";
      return {
        question: `A power station feeds ${watts(sent)} into a line at ${num(V0)} volts. The line has a resistance of ${ohm}. How much power arrives at the far end, in ${big ? "millions of watts (MW)" : "kilowatts"}?`,
        right: { value: arrives / k, why: `The current is ${whole(sent)} / ${num(V0)} = ${num(cur)} A, the line takes ${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W, and ${num(arrives / k)} ${unit} are left.` },
        wrong: [
          { value: (cur * cur * R) / k, why: "That is what is lost. The question asks for what arrives.", mistake: "stopped-early", work: [`${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W`] },
          { value: sent / k, why: "That is what goes in at the start. The line keeps a part of it.", mistake: "one-part-only", work: [`All ${num(sent / k)} ${unit} arrive`] },
          { value: (sent + cur * cur * R) / k, why: "You added the loss. The line takes something away, it does not add to it.", mistake: "upside-down", work: [`${num(sent / k)} + ${num((cur * cur * R) / k)} = ${num((sent + cur * cur * R) / k)}`] },
        ],
        typed: { unit, hint: "The current is the same all along the line. Find it at the start. Then take the loss away." },
        solution: [`At the start: ${whole(sent)} / ${num(V0)} = ${num(cur)} A. The current is the same all along the line.`, `The line turns ${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W into heat.`, `What arrives is ${num(sent / k)} − ${num((cur * cur * R) / k)} = ${num(arrives / k)} ${unit}.`],
        sense: `Check it with volts. Along the line ${num(cur)} × ${num(R)} = ${num(cur * R)} V are lost, so ${num(V0 - cur * R)} V arrive. Times ${num(cur)} A that is ${num(arrives / k)} ${unit} again.`,
        proof: () => { let v = V0; for (let i = 0; i < 1000; i++) v -= (cur * R) / 1000; return (v * cur) / k; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "induction", mistakes, ideas,
  questions: {
    // The contacts of a simple motor get stuck, so that the current is never turned around.
    "1l5q94m": {
      idea: "motor", level: 1, options: [{ mistake: "keeps-its-way", work: ["The current still flows, so the push goes on around, only less well."] }, null, { mistake: "one-part-only", work: ["The switch is broken, so the motor is dead."] }],
      solution: ["A loop with a current is a small magnet. The field turns it until its axis lies along the field.", "So at first it does turn: it gets its first push as always.", "It swings past the lined-up place. There the twist changes its sense and pulls it back, because nobody has turned the current around.", "It swings to and fro a few times, and the rubbing brings it to rest, lined up with the field."],
      sense: "A compass needle that you nudge does just the same.",
    },
    // Water in a pipe 10 cm across, 0.02 tesla, 3 millivolts. How fast does it flow?
    "14vyh3e": {
      idea: "moving-wire", level: 2,
      typed: [
        { value: 1500, why: "The 3 millivolts went in as 3 volts. A millivolt is a thousandth of a volt.", mistake: "units-slipped", work: ["3 / (0.02 × 0.1) = 1,500"] },
        { value: 0.015, why: "The 10 centimeters went in as 10 meters. The formula wants meters, so 0.1.", mistake: "units-slipped", work: ["0.003 / (0.02 × 10) = 0.015"] },
        { value: 15, why: "The width of the pipe is not 0.01 m. 10 centimeters are a tenth of a meter.", mistake: "units-slipped", work: ["0.003 / (0.02 × 0.01) = 15"] },
        { value: 0.15, why: "The width of the pipe is missing. The push adds up all the way across, over 0.1 m.", mistake: "one-part-only", work: ["0.003 / 0.02 = 0.15"] },
        { value: 0.667, why: "The fraction is upside down. More millivolts must mean a faster flow.", mistake: "upside-down", work: ["0.02 × 0.1 / 0.003 = 0.667"] },
      ],
      solution: ["The water carries dissolved charges across the field, and they are pushed toward the two sides of the pipe. That is a wire that moves, only liquid.", "So voltage = v B L, with L from one button to the other: 10 cm = 0.1 m. And 3 millivolts are 0.003 V.", "Solve for the speed: v = V / (B L).", "0.02 × 0.1 = 0.002, and 0.003 / 0.002 = 1.5 m/s."],
      sense: "That is a quick walk, quite usual for water in a pipe.",
    },
    // A generator gives 6 V at 20 turns a second. How many volts at 50?
    d4ns72: {
      idea: "flux-rate", level: 1,
      typed: [
        { value: 2.4, why: "The fraction is upside down. Faster turning must give more volts, not fewer.", mistake: "upside-down", work: ["6 × 20 / 50 = 2.4 V"] },
        { value: 37.5, why: "You squared the change of speed. The voltage goes evenly with the speed.", mistake: "wrong-power", work: ["6 × 2.5² = 37.5 V"] },
        { value: 6, why: "The magnet is the same, that is true. But the flux now changes more quickly, and that is what counts.", mistake: "field-not-change", work: ["The same magnet, the same 6 V"] },
      ],
      solution: ["In each turn the flux through the coil rises and falls by the same amount, at any speed.", "At 50 turns a second instead of 20 this happens 50 / 20 = 2.5 times as fast.", "The voltage is the rate of change, so it is 2.5 times as large: 6 × 2.5 = 15 V."],
      sense: "Each turn a second is worth 0.3 V here. 50 × 0.3 = 15.",
    },
    // A magnet lies still inside a coil of wire.
    "1lhgg5g": {
      idea: "only-change", level: 1, options: [{ mistake: "field-not-change", work: ["Strong magnet, large voltage"] }, { mistake: "field-not-change", work: ["The field is there all the time, so there must be a little voltage all the time."] }, null],
      solution: ["The voltage in a coil is how fast the flux through it changes.", "The magnet lies still, and so does the coil. So the flux may be large, but it stays the same.", "The rate of change is zero, and so is the voltage."],
      sense: "If there were even a tiny voltage, a magnet in a coil would light a lamp for ever without anybody paying for it.",
    },
    // The electromagnet takes 5 amperes, and the small lamp beside it 0.2. You open the switch.
    "7iwdlg": {
      idea: "coil-goes-on", level: 1, options: [null, { mistake: "battery-is-all", work: ["Battery off, current off"] }, { mistake: "lamp-decides", work: ["The lamp takes 0.2 A, as always, until the coil is empty."] }],
      solution: ["Just before: the coil has 5 A, and the lamp has 0.2 A.", "The current in a coil cannot stop at once. Just after, it is still 5 A.", "The battery is cut off. The only way around that is left leads through the lamp.", "So 5 A go through a lamp made for 0.2 A, 25 times as much. It flashes, and then the field of the coil has died away and it goes dark."],
      sense: "The heat goes with the square of the current: for a moment about 25 × 25 = 625 times the usual, if the lamp survives it.",
    },
    // Turning a generator is harder when lamps are connected to it. Why?
    "1nhsj77": {
      idea: "lenz", level: 1, options: [null, { mistake: "used-up", work: ["The lamps use up charge, so more must be brought in."] }, { mistake: "used-up", work: ["The lamps feed on the magnet."] }],
      solution: ["Without lamps the coil has a voltage, but no current can go around, and so nothing pushes back.", "With lamps a current flows. The field of the magnet pushes on this current.", "By Lenz's rule the push is against what makes the current, and that is the turning.", "So you have to push harder. The extra work of your arm is just the energy of the light and the heat."],
      sense: "It could not be otherwise. The lamps give off energy all the time, and you are the only one who can supply it.",
    },
    // Drop a small, strong magnet down a long, thick-walled copper pipe.
    lj21wt: {
      idea: "lenz", level: 2, options: [{ mistake: "copper-not-magnetic", work: ["A magnet does not stick to copper, so the copper does nothing."] }, null, { mistake: "brake-holds-still", work: ["The swirls push up, so they slow it down more and more, to nothing."] }],
      solution: ["The magnet falls, so the field in the wall of the pipe changes wherever it passes.", "Copper conducts well. The changing field drives currents around in the wall.", "By Lenz's rule they work against the change, so against the fall. The faster the magnet, the stronger the push.", "It gets faster only until the push is as large as its weight. From then on nothing is left over, and it sinks at a steady speed."],
      sense: "It cannot stop, for then the push would be gone. And it cannot race, for then the push would be larger than the weight.",
    },
    // The field in an induction motor turns 50 times a second. How fast does the loaded rotor turn?
    zqr4zr: {
      idea: "turning-field", level: 2, options: [{ mistake: "moves-with-field", work: ["The field turns 50 times a second and takes the rotor along with it."] }, { mistake: "helps-itself", work: ["The field pushes and pushes, so the rotor gets ahead."] }, null],
      solution: ["The rotor has no wires from outside. Its currents come only from a field that changes in it.", "If it turned exactly 50 times a second, the field would stand still, seen from the rotor. No change, no current, no pull.", "So the field must run past it. The rotor turns a little slower, and the difference gives just the pull that the load needs."],
      sense: "On the label of such a motor you find 2,900 turns a minute, for example, and not 3,000.",
    },
    // A village takes 1 million watts at 10,000 volts. The line has 2 ohms. The loss in kilowatts?
    v3k0ba: {
      idea: "power-line", level: 2,
      typed: [
        { value: 50000, why: "You put the 10,000 volts into V² / R. But they lie between the two wires, not along the line. Along the line there are only 100 × 2 = 200 V.", mistake: "wrong-voltage", work: ["10,000² / 2 = 50,000,000 W"] },
        { value: 100, why: "100 is the current, in amperes. Now find the heat it makes in the line: I² R.", mistake: "stopped-early", work: ["1,000,000 / 10,000 = 100"] },
        { value: 0.2, why: "The square is missing. 100 × 2 = 200 is the voltage along the line. Times the current once more gives the power.", mistake: "stopped-early", work: ["100 × 2 = 200"] },
        { value: 20000, why: "That is the loss in watts. The question asks for kilowatts.", mistake: "units-slipped", work: ["100² × 2 = 20,000 W"] },
        { value: 40, why: "You squared the resistance as well. In I² R only the current is squared.", mistake: "upside-down", work: ["100² × 2² = 40,000 W"] },
      ],
      solution: ["What heats the line is the current, so find it first. Power = voltage × current, so I = 1,000,000 / 10,000 = 100 A.", "This current goes through the whole line, and the line has 2 ohms.", "The heat is I² R = 100 × 100 × 2 = 20,000 watts.", "A kilowatt is 1,000 watts, so that is 20 kW."],
      sense: "20 of 1,000 kilowatts are 2 percent. That is what a good line loses.",
    },
  },
};
