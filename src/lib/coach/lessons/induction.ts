import { fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "field-not-change", habit: "change", name: "Went by the field, not its change",
    thinking: "A magnet pulls on a nail the whole time, and a stronger magnet pulls harder. So it's natural to go by the field itself, and to expect a large voltage from a strong field and a small one from a weak field.",
    why: [
      "Suppose a coil with a magnet lying in it gave even a tiny steady voltage. It would light a small lamp tonight, tomorrow and a hundred years from now, with nothing used up and nobody doing any work. No one has ever found a lamp like that.",
      "Faraday's needle says the same thing. It twitched when he connected the battery, stayed still for as long as the strong current ran, and twitched the other way when he disconnected it.",
    ],
    fix: "Don't ask how strong the field through the loop is. Ask how fast it's growing or shrinking right now.",
    always: "Strong isn't enough. Ask what's changing, and how fast.",
  },
  {
    id: "helps-itself", habit: "direction", name: "Let the current help the change",
    thinking: "You knew that something pushes here, and you had it push along with what's already happening. In daily life pushes often do help each other, like two people pushing the same car.",
    why: [
      "Follow your answer for a few seconds. If a ring pulled a falling magnet in, the magnet would speed up. That would make more current, more current would pull harder, and so on. You'd get motion and heat out of nothing.",
      "Try it with a small motor from a broken toy. Spin the shaft with your fingers, then twist its two bare wires together and spin it again. Now a current can flow, and the shaft is clearly harder to turn. It never takes off by itself.",
    ],
    fix: "First say what's changing: something is coming closer, growing, shrinking or speeding up. Then have the current work against exactly that.",
    always: "Name the change first. The current it causes works against it.",
  },
  {
    id: "fights-field", habit: "change", name: "Had it fight the field",
    thinking: "Lenz's rule says the current opposes something, and the magnet's field looks like the thing to oppose. While that field is growing, opposing the field and opposing the change come to the same thing, so this idea often gives the right answer.",
    why: [
      "Pull the magnet away from a ring. If the current always fought the field, the ring would now push the magnet off and help it leave, and you'd gain motion for nothing.",
      "What's really happening is that the field in the ring is getting weaker. The current works against that, so it props the field up and the ring tugs at the magnet. Think of someone who hates every change. When you arrive they push you out the door, and when you leave they hang on to your sleeve.",
    ],
    fix: "Ask whether the field through the loop is growing or shrinking. If it's growing, the current works against it. If it's shrinking, the current props it up.",
    always: "If the field grows, push against it. If it shrinks, prop it up.",
  },
  {
    id: "used-up", habit: "names", name: "Thought something gets used up",
    thinking: "A lamp needs electricity, and a battery runs down. So it seems that something goes into the lamp and stays there, and that whoever feeds the lamp has to keep bringing more of it.",
    why: [
      "Look at a bicycle chain. The links run from the pedals to the wheel and come back again, and none of them get used up. What the chain delivers is work. In a circuit the charges are the links, and if any of them stayed in the lamp, it would be jammed full in no time.",
      "The magnet doesn't get used up either. A bicycle dynamo can light its lamp for twenty years with the same magnet. What it takes every evening is work from your legs.",
    ],
    fix: "The charge goes around and comes back. What gets handed over is energy, so ask who's doing the work.",
    always: "Charge goes around, energy gets handed over. Find out who pays.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "You found something that really does play a part, and you answered with that alone. It's easy to stop there, because what you found is true.",
    why: [
      "Picture a closed wire frame flying through a uniform field. In its front side the charges get pushed with, say, 1 volt. That's true, but in the back side they're pushed just as hard, and around the frame the two work against each other. One side gives 1 volt, and the whole frame gives nothing.",
      "A motor is the same story. The battery pushes with 12 volts, and the spinning loop pushes back with 10. If you look only at the battery, you expect six times the current that really flows.",
    ],
    fix: "Go once around the whole circuit, or once through the whole question, and write down everything that matters. Then put it together.",
    always: "Go all the way around before you answer.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but they went together the wrong way around. Maybe you multiplied where you should divide, added where you should subtract, or let two of them trade places. With several letters side by side in a formula, that happens easily.",
    why: [
      "Make one number huge and see what should happen. A wire that moves a thousand times as fast has to give more volts, not fewer. If your way gives fewer, it's upside down.",
      "A power line works the same way. The same power at a higher voltage needs less current, because each unit of charge carries more energy. If your current went up along with the voltage, you multiplied where you should have divided.",
    ],
    fix: "Before you trust a formula, say it in words. If there's more of this, do I get more of that, or less?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "units-slipped", habit: "units", name: "Lost a unit along the way",
    thinking: "Fields come in microtesla, voltages in millivolts, widths in centimeters, and turns by the second or by the minute. Your digits are right, but one of those little words got lost.",
    why: [
      "A pipe 10 cm across is a tenth of a meter wide. If you put in 10, the formula thinks the pipe is as wide as a house is tall, and the water seems to creep along a hundred times too slowly.",
      "Something you already know makes a good test. The wings of an airliner collect less than one volt. So if a short wire in a weak field seems to give 600 volts, a milli or a micro has gone missing.",
    ],
    fix: "Turn everything into meters, seconds, volts, amperes, watts and tesla before you calculate anything. Switch to the unit the question asks for at the very end.",
    always: "Meters, seconds, volts and tesla first. Then calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it's a number from the middle of the problem, and it feels like the answer because it took some work to get there.",
    why: [
      "Take a village that needs 1 million watts at 10,000 volts. Along the way you find 100, which is a current in amperes. A loss is a power in watts, so 100 can't be the loss.",
      "Here's another sign. That current is 100 amperes whether the line is one kilometer long or a hundred, but the loss has to depend on the line. So there must be one more step.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "wrong-voltage", habit: "names", name: "Took the wrong voltage",
    thinking: "The line carries 100,000 volts, and there's a formula V² / R for heat. Both of those are true. But V stands for a different voltage in each, and it's easy to miss that when the letter is the same.",
    why: [
      "A bird can sit on one wire of a 100,000 volt line without any harm. Both its feet are on the same wire, with less than a hundredth of a volt between them. The 100,000 volts are between this wire and the other one, not along the wire.",
      "Along the line there's only what it takes to push the current through, which is I times R. With 100 amperes and 10 ohms that's 1,000 volts. Put that into V² / R and you get 100,000 watts, the same as with I² R.",
    ],
    fix: "Ask which two points the voltage is measured between. For the heat in the line, it has to be from one end of the line to the other. The safe way is I² R.",
    always: "For the loss in a line, find the current first. Then use I² R.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Mixed up proportional and squared",
    thinking: "Some things in this lesson are just proportional, like voltage and speed. Others go as the square, like heat and current. They show up side by side, and you used one rule where the other belongs.",
    why: [
      "Send twice the current through a wire. Twice as many charges go through each second, and each of them needs twice the push, so you get two times two, or four times the heat. In numbers, 10 amperes through 2 ohms give 10 × 10 × 2 = 200 watts, and 20 amperes give 20 × 20 × 2 = 800.",
      "Now turn a generator twice as fast. The same flux comes and goes in half the time, which makes twice the voltage. There's no second reason for more, so here it's only twice.",
    ],
    fix: "Before you scale, ask how many times the change comes in. If it comes in once, the result is proportional. If it comes in twice, it goes as the square.",
    always: "Voltage goes with the speed. Heat goes with the current squared.",
  },
  {
    id: "copper-not-magnetic", habit: "everyday", name: "Thought magnets do nothing to copper",
    thinking: "You may have held a magnet to a copper coin or an aluminum can and seen nothing happen. From there it's a short step to thinking that metals like these have nothing to do with magnets.",
    why: [
      "What you tried was a magnet at rest. Slide a strong magnet quickly over a thick aluminum plate, and you feel it being held back, as if you were dragging it through honey. Stop, and the force is gone.",
      "It isn't the metal that pushes, it's the currents in it. They need a metal that conducts well and a field that changes. Copper conducts far better than iron, so it does this better than iron.",
    ],
    fix: "Ask two questions. Does it conduct, and is the field in it changing? If both answers are yes, there are currents, and they push.",
    always: "If it conducts and the field changes, it pushes back, magnetic or not.",
  },
  {
    id: "battery-is-all", habit: "everyday", name: "No battery, no current",
    thinking: "Switch off a lamp at home and it goes dark at once. So it seems a current lasts only as long as a battery or an outlet feeds it, and that nothing else can make one.",
    why: [
      "Think of the old kind of bicycle lamp, with a dynamo on the tire. There's a magnet, a coil and your legs, and no battery anywhere, but it shines as long as you ride.",
      "And a current that's already running is a bit like a loaded cart. You needed the battery to get it going, but when you let go of a cart, it keeps rolling. The energy is in the coil's field now, and it has to come out somewhere before the current can end.",
    ],
    fix: "A changing field drives a current just as a battery does. Look for a field that's growing, shrinking or moving.",
    always: "Ask where the energy is now, not just where the battery is.",
  },
  {
    id: "lamp-decides", habit: "cause", name: "Let the lamp choose the current",
    thinking: "A lamp made for 0.2 amperes takes 0.2 amperes, every evening, for years. So the 0.2 seems to belong to the lamp, no matter what feeds it.",
    why: [
      "Those 0.2 amperes are just what the battery's voltage can push through this lamp. Give the lamp twice the voltage and more flows. The lamp never decided anything.",
      "Once the switch opens, the coil is in charge. Its 5 amperes can't stop at once, and the only path left goes through the lamp. So the voltage climbs to whatever it takes to push 5 amperes through it.",
    ],
    fix: "Ask what's in charge. A battery sets the voltage, and the current follows. A coil that has just been cut off sets the current, and the voltage follows.",
    always: "A battery sets the voltage. For a moment, a coil sets the current.",
  },
  {
    id: "moves-with-field", habit: "viewpoint", name: "Forgot what's moving past what",
    thinking: "You went by how fast the magnet, the field or the metal moves as you see it from outside. Most of the time that's enough, because one of the two is standing still.",
    why: [
      "Look out of a train at another train going the same way at the same speed, and it seems to stand still. In the same way, a rotor that turns exactly as fast as the field sees a field at rest. Nothing changes for that rotor, so there's no current and no push.",
      "All the metal notices is how fast the field moves past it. If the field makes 50 turns a second and the rotor makes 49, the field passes the rotor once a second, not 50 times.",
    ],
    fix: "Imagine you're sitting on the metal and looking at the magnet from there. How does it move, seen from your seat?",
    always: "Subtract the two speeds. Only the difference makes a current.",
  },
  {
    id: "keeps-its-way", habit: "direction", name: "Thought the push never reverses",
    thinking: "The field stays as it is and the motion goes on. So it seems the push should go on too, in the same direction all the way around.",
    why: [
      "Turn a compass needle a little to the left of north and let go, and it swings back to the right. Turn it to the right, and it swings back to the left. The twist always leads back to north, so it reverses as soon as the needle has passed north. A loop with a steady current is just such a needle.",
      "Or slide a wire frame through a field. In the front side and in the back side, the charges are both pushed to your left, say. Now trace the frame with your finger. Along the front you go left, and along the back you go right, so the push is with you once and against you once.",
    ],
    fix: "Follow one side of the loop through a whole turn, or trace the whole frame with your finger. At each place, note whether the push is with you or against you.",
    always: "Half a turn later, the push is the other way around.",
  },
  {
    id: "brake-holds-still", habit: "limits", name: "Let the brake win completely",
    thinking: "Eddy currents act against the motion, and they can be strong. So it seems they should slow the thing down until it stands still, like the brake on a bicycle.",
    why: [
      "The pads of a bicycle brake grip the wheel even when it's standing still, so they can hold you on a hill. Eddy currents are only there while something is moving. The slower it goes, the weaker they get, and at rest there are none.",
      "Think of a spoon sinking in a jar of honey. The honey slows it down but never holds it. The spoon sinks at the speed where the honey pushes up just as hard as the spoon's weight pulls down.",
    ],
    fix: "Look for the speed where the push of the eddy currents balances whatever drives the motion. From then on it keeps that speed.",
    always: "No motion, no eddy currents. They can slow a thing down but never hold it.",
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
    spot: "A loop with a current sits in a magnetic field, a motor starts, runs or jams, or one machine is run forward and backward.",
    teach: [
      "Take a compass and a bar magnet, and hold the magnet so the needle swings toward it. Just as the needle gets there, turn the magnet end for end, and the needle has to swing on for another half turn. Do it again and again. If you keep the beat, the needle spins. That's a motor, and your hand is its switch.",
      "In a real motor the needle is a loop of wire, because a loop with a current is a magnet too. Reverse its current, and its two poles trade places. The split ring on the shaft does this automatically, always just as the loop arrives, so it keeps the beat at any speed.",
      "Now for the other half of the story. The wires of the spinning loop move through a field, so they get a voltage of their own, and it works against the battery. Say the battery has 12 volts and the loop makes 10. Only 2 volts are left to push current through the wire. But at the very start the loop isn't moving yet, so all 12 volts push, and the current is six times as large. That's why a motor draws so much when it starts, and why it can burn out when it jams.",
    ],
    see: {
      demo: { plot: "generator" },
      guess: "Think of this coil as the coil of a motor that runs on 12 volts. While it spins, it makes this voltage against the battery. How many turns a second does it take for the peak to reach 12 volts? Guess, then try.",
      saw: "At 40 turns a second the peak is 12 volts, and nothing is left over to drive a current. So on a 12 volt battery this motor couldn't spin much faster than that, and when it has work to do it runs slower.",
    },
    plan: [
      "Ask where the loop wants to go. It turns until its axis lies along the field.",
      "Ask what happens to its current just then. If the current reverses, the loop keeps going. If not, it comes to rest there.",
      "If it's spinning, remember that it's also a generator, with a voltage that works against the supply.",
      "Current = (voltage of the supply − its own voltage) / resistance. When it isn't turning, its own voltage is zero.",
    ],
    say: {
      ask: "Why do the lights in an old house dim for a moment every time the refrigerator starts?",
      points: ["A spinning motor makes a voltage that works against the supply", "At the very start it isn't turning, so that voltage is missing", "Only the resistance of the wire limits the current then, so the current is very large", "The large current uses up part of the voltage in the wires of the house"],
      model: "While the refrigerator's motor is running, its coils also work as a generator and push against the supply, so only a modest current flows. At the very start the motor isn't turning yet, and nothing pushes back. So a very large current flows, and some of the voltage gets lost in the wires of the house. The lamps get less than usual, and they're dimmer until the motor is up to speed.",
    },
    step: "First, the motor",
    before: { lesson: "magnets-and-coils", what: "why a loop with a current is a small magnet that a field turns" },
    make: mix(fromCases({
      1: [
        (r) => {
          const [thing, place] = r.pick([["A flat coil hangs on a thin thread", "between the poles of a large magnet"], ["A square loop of wire can turn freely on a pin", "in a uniform magnetic field"], ["A small coil floats on a cork in a bowl of water", "halfway between two large magnets facing each other"]] as const);
          return {
            question: `${thing} ${place}. A battery keeps a steady current flowing in it. Where does it come to rest?`,
            right: ["With its axis along the field", "There the pushes on its sides no longer twist it. If it's a little off to either side, they twist it back."],
            wrong: [["Nowhere, it keeps turning as long as the current flows", "The twist reverses once the coil has passed the lined-up position. In a motor, something has to reverse the current each time.", "keeps-its-way"], ["Outside the field, because the field pushes it away", "One side gets pushed one way and the opposite side the other way. Together those pushes turn the coil, but they don't carry it off.", "one-part-only"]],
            solution: ["A loop with a current is a small magnet, and its axis is the needle.", "A field turns any such needle until it lies along the field.", "If it swings past, the twist pulls it back. So after a few swings it rests there."],
            sense: "A compass does the same thing in the Earth's field.",
            because: "This is where the loop has the least energy in the field. To turn it away in either direction, you'd have to do work.",
          };
        },
        (r) => {
          const what = r.pick(["toy car", "electric toothbrush", "hand-held fan", "toy boat"]);
          return {
            question: `The motor in ${an(what)} runs on a battery, and it has a split metal ring on its shaft. What is the split in the ring for?`,
            right: ["It reverses the current in the loop every half turn", "Each time the loop lines up with the field, its current gets reversed, so it's pushed on for another half turn."],
            wrong: [["It keeps the current going the same way around the loop", "Then the loop would line up with the field and stay there.", "keeps-its-way"], ["It only lets the current get onto the turning shaft", "It does that too. But two whole rings would do that just as well, and with them the loop would only swing and stop.", "one-part-only"]],
            solution: ["With a steady current the loop turns until its axis lies along the field, and then it stops.", "To keep going, it has to be pushed away from that position, and for that its current has to be reversed.", "The two halves of the ring trade contacts every half turn, at just the right moment."],
            sense: "That's two reversals in every turn, so a motor making 50 turns a second does it 100 times a second.",
            because: "Follow one side of the loop. On its way up it needs an upward push, and on its way down a downward one. In a steady field, only reversing the current can do both.",
          };
        },
        (r) => {
          const k = r.pick(["twice", "three times", "half"] as const), more = k !== "half";
          return {
            question: `In a meter, a small coil with a pointer sits in the field of a magnet, held back by a soft spring. The current in the coil becomes ${k} as large. What does the pointer do?`,
            right: [`It moves to a position ${more ? "farther out" : "closer to zero"} and stays there`, "The twist from the field changes with the current, and the pointer stops where the spring twists back just as hard."],
            wrong: [["It starts to spin, because a field turns a coil around and around", "The twist only leads toward the lined-up position, and here the spring stops the coil before it gets there.", "keeps-its-way"], ["It stays where it is, because the spring is the same as before", "It's true that the spring is the same. But the twist from the field isn't, and the pointer stops where the two are equal.", "one-part-only"]],
            solution: ["Two things twist the coil: the field, because of the current, and the spring, which works against it.", `The current is ${k} as large, so the field twists ${k} as hard.`, `The farther you wind the spring, the harder it twists back. So the pointer goes ${more ? "farther out" : "back toward zero"} until the two are equal again.`],
            sense: "In a real meter the poles are curved so that the twist is the same at every angle. That gives the scale even steps.",
            because: "Without a spring, any current at all would turn the coil all the way to the lined-up position, and the meter could only say yes or no.",
          };
        },
        (r) => {
          const what = r.pick(["the motor of an old toy car", "a small motor from a broken printer", "the motor of a hand-held fan"]), who = r.pick(PEOPLE);
          return {
            question: `${who} takes ${what}, connects its two wires to a tiny lamp, and spins the shaft quickly by hand. There's no battery. What happens?`,
            right: ["The lamp lights up", "The wires inside are now moving through the magnet's field, and that drives a current. The motor has become a generator."],
            wrong: [["Nothing, because there is no battery", "A battery is one way to drive a current. Moving wires through a magnetic field is another.", "battery-is-all"], ["Nothing, because a motor takes electricity and doesn't give it", "That's how we usually use it. But the same loop in the same field works in both directions.", "one-part-only"]],
            solution: ["Inside the motor there are loops of wire in a magnetic field.", "When you turn the shaft, you carry the charges in the wires through the field, and the field pushes them along the wire.", "The lamp completes the circuit, so a current flows."],
            sense: "The energy for the light comes from the hand, and the shaft gets a little harder to turn.",
            because: "Electric cars do this every day. When they brake, the wheels turn the motor, and the motor charges the battery.",
          };
        },
      ],
      2: [
        (r) => {
          const what = r.pick(["A drill bit gets stuck in a wall", "The dough in a kitchen mixer is so stiff that the hook stops", "A stick gets caught in a fan, and the blades stop", "A stone blocks the wheel of a toy car"]);
          return {
            question: `${what}, but the motor stays switched on. Soon it gets hot and smells burnt. Why?`,
            right: ["Its own voltage is gone, so far more current flows", "Only a spinning motor pushes back. A jammed one is just a piece of wire connected to the supply."],
            wrong: [["The current piles up inside the motor because it can't get through", "Nothing piles up. As much charge leaves the motor as goes in. There's just a lot more of it every second.", "used-up"], ["The same current as before now makes heat instead of motion", "It's true that the energy becomes heat. But the current isn't the same. It's many times larger now.", "one-part-only"]],
            solution: ["While it spins, the motor is also a generator, with a voltage that works against the supply.", "When it's jammed, its wires don't move through the field anymore, and that voltage is gone.", "Now the full supply voltage drives current through the thin wire. The heat goes as the square of the current, so the wire burns."],
            sense: "If you switch it off as soon as it jams, it survives.",
            because: "This is often when a fuse blows, and a fuse blows only when the current gets too large.",
          };
        },
        (r) => {
          const split = r.chance(0.5), who = r.pick(["A bicycle dynamo", "A small hand generator", "A generator in a school lab"]);
          return split ? {
            question: `${who} sends its current out through a split ring, whose two halves trade contacts every half turn. What comes out?`,
            right: ["A bumpy current that always goes the same way", "In the loop it goes back and forth. The ring switches the contacts at the moment it would reverse."],
            wrong: [["A current that goes back and forth", "In the loop itself it does. But each time it's about to reverse, the halves of the ring trade contacts.", "one-part-only"], ["A perfectly steady current, as from a battery", "Twice in every turn the sides of the loop move along the field, and for a moment the voltage drops to zero.", "keeps-its-way"]],
            solution: ["Each side of the loop moves up through the field, and half a turn later it moves down. So in the loop the voltage goes back and forth.", "The split ring switches the contacts at the moment when the voltage passes through zero.", "So outside, the current always goes the same way. Twice in every turn it drops to zero in between."],
            sense: "With many loops at different angles, the bumps fill in each other's gaps.",
            because: "Think of the machine as a motor. There a steady battery outside gives a current inside that keeps reversing. Run it backward and you get the same pairing: back and forth inside, one way outside.",
          } : {
            question: `${who} sends its current out through two whole rings on the shaft, one for each end of the loop. What comes out?`,
            right: ["A current that goes back and forth", "Each side of the loop moves up through the field and then down, so the push on its charges reverses every half turn."],
            wrong: [["A current that always goes the same way, because the shaft does", "The shaft does. But each side of the loop goes up during one half of the turn and down during the other.", "keeps-its-way"], ["None, because the magnet's field doesn't change", "It's true that the field is steady. But the loop turns in it, so the field through the loop keeps changing.", "one-part-only"]],
            solution: ["Follow one side of the loop. For half a turn it moves up through the field, and then it moves down.", "The push on the charges depends on the motion, so it reverses every half turn.", "A whole ring always connects the same end of the loop to the same wire, so the current outside goes back and forth too."],
            sense: "That's the kind of current you get from the outlets in your walls. It reverses about a hundred times a second.",
            because: "After a full turn everything is back where it started, including the flux through the loop. So the flux has to fall as much as it rises, and the voltage has to go both ways.",
          };
        },
        (r) => {
          const what = r.pick(["a toy motor", "a small motor from an old tape player", "the motor of a model train"]);
          return {
            question: `You turn the shaft of ${what} with your fingers. First its two wires hang loose. Then you twist their bare ends together. What do you feel?`,
            right: ["It gets harder to turn once the wires are joined", "Now the circuit is closed, so a current flows, and the field pushes back on it."],
            wrong: [["No difference, because there's no battery", "Your fingers take the place of the battery. The moving wires have a voltage either way, and once the ends are joined, a current flows.", "battery-is-all"], ["It gets easier, because the current helps to turn it", "Then it would soon turn by itself, faster and faster. The current works against what makes it.", "helps-itself"]],
            solution: ["The wires inside move through the field, so there's a voltage in both cases.", "With loose ends no current can go around, and without a current there's no push.", "With the ends joined the current flows, and by Lenz's rule it works against your turning."],
            sense: "Try it. With a toy motor it's easy to feel the difference.",
            because: "The current warms the wire. That energy has to come from somewhere, and your fingers are the only thing doing any work here.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["A homemade motor with a single loop", "A very simple toy motor with only one loop", "A model of a motor with one flat coil"]);
          return {
            question: `${what} runs well. But sometimes it won't start when you switch it on, and you have to give it a nudge. In what position did it stop?`,
            right: ["With its axis along the field", "There the pushes only stretch the loop. They don't twist it, so nothing gets it going."],
            wrong: [["With its axis across the field, because its two sides are pushed opposite ways", "Opposite pushes on two different sides are exactly what turns a loop. In this position the twist is as strong as it gets.", "one-part-only"], ["In no special position, because the push is the same all the way around", "The twist changes with the angle. It's strongest with the axis across the field, and zero with the axis along it.", "keeps-its-way"]],
            solution: ["The field turns the loop until its axis lies along the field.", "The closer it gets, the weaker the twist, and once it's lined up the twist is zero.", "A running motor coasts past this point. One that happened to stop right there has nothing to start it."],
            sense: "That's why real motors have several loops at different angles. There's always one that gets a good twist.",
            because: "It's like pushing on the edge of a door straight toward its hinges. However hard you push, it doesn't turn.",
          };
        },
        (r) => {
          const what = r.pick(["An electric car", "An electric bicycle with a motor in the wheel", "An electric train"]);
          return {
            question: `${what} rolls down a long hill. The wheels turn the motor so fast that its own voltage rises above the voltage of the supply. What happens now?`,
            right: ["The current reverses, energy flows back, and the motor brakes", "The higher voltage wins. The motor now pushes current into the supply, and it takes that energy from the motion."],
            wrong: [["The motor pushes even harder, and it all goes faster and faster", "Then it would gain motion and electricity at the same time, out of nothing.", "helps-itself"], ["The motor takes no more current, and nothing else changes", "The current is zero for just one moment, when the two voltages are equal. Beyond that it flows the other way, and so the push reverses too.", "one-part-only"]],
            solution: ["The current is (supply − own voltage) / resistance.", "When its own voltage is the larger one, that's less than zero, which means the current runs the other way.", "When the current reverses, so does the push. The motor holds the wheels back, and the energy from the hill flows into the supply."],
            sense: "Nobody had to flip a switch. Speed alone turns the motor into a generator.",
            because: "Follow the energy. The battery is being charged, and only the trip downhill can pay for that. So the motor has to take something from the motion.",
          };
        },
        (r) => {
          const wound = r.chance(0.5), what = r.pick(["A small motor", "The motor of a toy", "An old workshop motor"]);
          return wound ? {
            question: `${what} has a split ring, and instead of a magnet it has a second coil that makes the field. The same current goes through both. You feed it alternating current that goes through 50 cycles a second. What does it do?`,
            right: ["It runs, always turning the same way", "Whenever the current reverses, the field reverses at the same moment, so the push stays the same."],
            wrong: [["It shakes back and forth, because the current keeps reversing", "It would with a permanent magnet. Here the field reverses together with the current.", "one-part-only"], ["Nothing, because current and field are both zero on average", "Each of them is. But the push depends on the two multiplied together, moment by moment. They're plus together or minus together, and minus times minus is plus.", "one-part-only"]],
            solution: ["The push on a wire depends on the current in it and on the field.", "Here both come from the same current, so when it reverses, both reverse.", "Two reversals cancel. So the push is the same in both halves of the cycle, and the split ring does its usual job."],
            sense: "Drills and vacuum cleaners often have motors like this. They run on direct current as well.",
            because: "Connect this motor to a battery and swap its two wires, and it still turns the same way. Alternating current just swaps them for you, 100 times a second.",
          } : {
            question: `${what} has a split ring and a permanent magnet. It runs well on a battery. Now you feed it alternating current that goes through 50 cycles a second. What does it do?`,
            right: ["It hums and shakes, but doesn't get going", "The magnet's field stays the same, and the current reverses 100 times a second. So the push reverses too, long before the motor has made a turn."],
            wrong: [["It runs as on the battery, because the split ring sorts the current out", "The ring reverses the current once in each half turn of the shaft. It knows nothing about the 50 cycles outside.", "one-part-only"], ["It runs, only more slowly, because each push still moves it on a little", "The pushes don't all go the same way around. Each one takes back what the one before it gave.", "keeps-its-way"]],
            solution: ["The direction this kind of motor turns depends on the direction of the current.", "Here that direction changes 100 times a second.", "So it gets pushed one way and then the other, for a hundredth of a second each, and it just shakes in place."],
            sense: "A toy motor hums on a supply like this, and it can overheat.",
            because: "If you swapped the battery wires once a minute, the motor would run one way for a minute and then the other way for a minute. Swap them faster and faster, and it never gets up to speed.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `Two identical toy motors are connected by two wires, with no battery. ${who} spins the shaft of the first one by hand, and the second one spins too. Now a friend holds the second shaft still. What does ${who} feel?`,
            right: ["The first shaft gets harder to turn", "The second motor no longer makes a voltage against the first. So the current grows, and the push against the hand grows with it."],
            wrong: [["The first shaft gets easier to turn, because the second motor takes nothing now", "It does no work now, but its wire is still there, with more current in it than before. All of that turns into heat, and the hand has to pay for it.", "used-up"], ["No difference, because the wires between them are the same", "The wires are. But a spinning motor makes a voltage of its own, and one that's held still doesn't.", "one-part-only"]],
            solution: ["The first motor works as a generator, and the second one as a motor.", "While the second one spins, it makes a voltage against the first, so only a little current flows.", "When it's held still, it makes none. The current grows, and so does the push against the hand that turns."],
            sense: "It's the same thing that burns out a jammed drill, seen from the power station.",
            because: "Think of the extreme case. If the second motor had no friction at all, it would spin just as fast as the first. The two voltages would cancel, leaving no current and no push.",
          };
        },
      ],
    }), (r, level) => {
      const [what, supplies] = r.pick([["electric scooter", [24, 36, 48]], ["model airplane", [6, 9, 12]], ["garden pump", [12, 24]], ["hand drill", [9, 12, 18]], ["robot arm", [6, 9, 12, 24]], ["car fan", [12]], ["toy train", [9, 12, 18]]] as const);
      const V = r.pick<number>(supplies), R = r.pick([0.5, 1, 1.5, 2, 3, 4]), own = round(V * r.pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9]), 3), I = (V - own) / R;
      if (I < 0.2 || V / R > 40) return null;
      /** What the battery gives is what drives the shaft and what heats the wire. The current for which that comes out. */
      const balance = (back: number) => solve((i) => V * i - back * i - i * i * R, 1e-3, 1e3);
      if (level < 3) return either(r, {
        question: `The motor of ${an(what)} runs on ${V} volts, and its wire has a resistance of ${num(R)} ${R === 1 ? "ohm" : "ohms"}. While it spins, it makes ${num(own)} volts of its own against the supply. How large is the current?`,
        right: { value: I, why: `That leaves only ${V} − ${num(own)} = ${num(V - own)} V to push the current through ${num(R)} Ω, which gives ${num(I)} A.` },
        wrong: [
          { value: V / R, why: "That's the current when the motor is jammed. While it spins, its own voltage works against the supply.", mistake: "one-part-only", work: [`${V} / ${num(R)} = ${num(V / R)} A`] },
          { value: (V + own) / R, why: "You had the two voltages help each other. The motor's own voltage works against the supply.", mistake: "helps-itself", work: [`${V} + ${num(own)} = ${num(V + own)} V`, `${num(V + own)} / ${num(R)} = ${num((V + own) / R)} A`] },
          { value: own / R, why: "You used only the motor's own voltage. What drives the current is the supply's voltage minus the motor's own.", mistake: "one-part-only", work: [`${num(own)} / ${num(R)} = ${num(own / R)} A`] },
          { value: V - own, why: `${num(V - own)} volts are left over. Now find the current they push through the wire.`, mistake: "stopped-early", work: [`${V} − ${num(own)} = ${num(V - own)}`] },
        ],
        typed: { unit: "A", hint: "Two voltages work against each other. How much of the supply is left? Then divide by the resistance." },
        solution: [`The supply pushes with ${V} V, and the spinning motor pushes back with ${num(own)} V.`, `That leaves ${V} − ${num(own)} = ${num(V - own)} V.`, `Through ${num(R)} Ω that drives ${num(V - own)} / ${num(R)} = ${num(I)} A.`],
        sense: `If the motor jams, its own voltage is gone and ${num(V / R)} A flows. That's ${by(V / R / I)} as much.`,
        proof: () => balance(own),
      });
      const fast = r.pick([1200, 1500, 2000, 2400, 3000]), share = r.pick([0.5, 0.6, 0.75, 0.8]), slow = fast * share, back = own * share, now = (V - back) / R;
      if (Math.abs(now - I) < 0.2 * now) return null;
      return either(r, {
        question: `The motor of ${an(what)} runs on ${V} volts, and its wire has a resistance of ${num(R)} ${R === 1 ? "ohm" : "ohms"}. At ${num(fast)} turns a minute it makes ${num(own)} volts of its own against the supply. Now it has to work harder and slows down to ${num(slow)} turns a minute. How large is the current then?`,
        right: { value: now, why: `Its own voltage is proportional to the speed: ${num(own)} × ${num(slow)} / ${num(fast)} = ${num(back)} V. That leaves ${num(V - back)} V, and ${num(V - back)} / ${num(R)} = ${num(now)} A.` },
        wrong: [
          { value: I, why: "That was the current at the higher speed. When the wires move more slowly, the motor makes less voltage and cancels less of the supply.", mistake: "one-part-only", work: [`(${V} − ${num(own)}) / ${num(R)} = ${num(I)} A`] },
          { value: I * share, why: "You scaled the current with the speed. It's the motor's own voltage that scales with the speed, and when that drops, the current grows.", mistake: "upside-down", work: [`${num(I)} × ${num(slow)} / ${num(fast)} = ${num(I * share)} A`] },
          { value: V / R, why: "That's the current when the motor isn't turning. This one still turns, so it still pushes back.", mistake: "one-part-only", work: [`${V} / ${num(R)} = ${num(V / R)} A`] },
          { value: back / R, why: "You used only the motor's own voltage. What drives the current is the supply's voltage minus the motor's own.", mistake: "one-part-only", work: [`${num(back)} / ${num(R)} = ${num(back / R)} A`] },
        ],
        typed: { unit: "A", hint: "First find the voltage the motor makes at the lower speed. It's proportional to the speed." },
        solution: ["Its own voltage comes from wires moving through the field, so it's proportional to the speed.", `At ${num(slow)} turns a minute it is ${num(own)} × ${num(slow)} / ${num(fast)} = ${num(back)} V.`, `That leaves ${V} − ${num(back)} = ${num(V - back)} V of the supply.`, `That drives ${num(V - back)} / ${num(R)} = ${num(now)} A through the wire.`],
        sense: `Before, it took ${num(I)} A. A motor that works harder turns more slowly and draws more current, all by itself.`,
        proof: () => balance(back),
      });
    }, { 1: 0, 2: 0.4, 3: 0.4 }),
  },
  {
    id: "moving-wire", name: "A wire that cuts through a field",
    spot: "A wire, a wing, an axle or flowing water moves across a magnetic field, and you're given a voltage or asked for one.",
    teach: [
      "Picture people standing in a long train car, with a rule that anyone who's carried forward gets pushed to the left. As the car rolls, everybody drifts toward the left wall and it gets crowded there. The charges in a wire are passengers like that. You carry them forward, the field pushes them along the wire, and charge crowds together at one end. That's where the voltage comes from.",
      "Three things make it larger. If you carry the charges faster or use a stronger field, each one gets pushed harder. If you use a longer wire, the push acts over a longer distance. Double any one of them and you double the voltage. With 1 m of wire at 1 m/s in 1 tesla you get 1 volt, so voltage = v B L.",
      "Then go around the whole circuit. If the return wire is carried through the same field, its charges get pushed toward the same side, and that works against the current. Only the difference between the parts can drive anything.",
    ],
    plan: [
      "Turn everything into meters, meters per second, tesla and volts.",
      "Check the directions. Only the part of the field at right angles to both the wire and the motion counts.",
      "Use voltage = v B L, or solve it for what the question asks.",
      "If there's a circuit, go all the way around. Where two parts push against each other, subtract.",
    ],
    say: {
      ask: "An airliner has more than half a volt between its wing tips. Why can't the airline run the cabin lights on it for free?",
      points: ["The charges in the wings get pushed along the wing", "The wires to the lamps are flying through the same field", "The charges in them get pushed toward the same side, just as hard", "Around the whole circuit the pushes cancel"],
      model: "There is a voltage between the tips, but a lamp needs a complete circuit. The wires in the cabin fly through the same field as the wings, so their charges get pushed toward the same tip, just as hard. Around the whole circuit one push works against the other, and nothing is left to drive a current.",
    },
    step: "Now move the wire yourself",
    before: { lesson: "magnetostatics", what: "the push q v B on a moving charge, and which way it points" },
    make: (r, level): Made | null => {
      /** The other way to see it: the area that a wire sweeps over in each second, times the field. */
      const sweeps = (B: number, L: number, v: number) => slope((t) => B * L * v * t, 3);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [what, ends, speeds, lengths] = r.pick([["The steel axle of a train", "its two ends", [20, 25, 30, 40, 50, 60, 80], [1.4, 1.5, 1.6, 2]], ["The metal bumper of a truck", "its left and right ends", [10, 15, 20, 25], [2, 2.4, 2.5]], ["The metal rod across the back of a trailer", "its two ends", [10, 15, 20, 25], [1.5, 1.6, 2, 2.5]]] as const);
          const v = r.pick<number>(speeds), B = r.pick([40, 45, 50, 55]), L = r.pick<number>(lengths), V = v * B * L * 1e-3;
          return either(r, {
            question: `${what} is ${plain(L)} m long and moves along at ${v} m/s. The part of the Earth's field that points straight down is ${B} microtesla. What's the voltage between ${ends}, in millivolts?`,
            right: { value: V, why: `v B L = ${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V, which is ${plain(V)} mV.` },
            wrong: [
              { value: v * B * 1e-3, why: "You left out the length. The charges get pushed all along the rod, and a longer rod collects more.", mistake: "one-part-only", work: [`${v} × ${plain(B * 1e-6)} = ${plain(v * B * 1e-6)}`] },
              { value: (v * B * 1e-3) / L, why: "You divided by the length. But a longer rod gives more voltage, not less.", mistake: "upside-down", work: [`${v} × ${plain(B * 1e-6)} / ${plain(L)} = ${plain((v * B * 1e-6) / L)} V`] },
              { value: V / 1000, why: "That's the voltage in volts. The question asks for thousandths of a volt.", mistake: "units-slipped", work: [`${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V`] },
              { value: V * 1000, why: "You treated the microtesla as thousandths of a tesla. A microtesla is a millionth.", mistake: "units-slipped", work: [`${v} × ${B} × ${plain(L)} = ${num(V * 1000)}`] },
            ],
            typed: { unit: "mV", hint: "A microtesla is a millionth of a tesla. Voltage = v B L, and 1 V is 1,000 mV." },
            solution: ["The rod, its motion and this part of the field are all at right angles, so voltage = v B L.", `In tesla the field is ${B} millionths, or ${plain(B * 1e-6)} T.`, `${v} × ${plain(B * 1e-6)} × ${plain(L)} = ${plain(V / 1000)} V, which is ${plain(V)} mV.`],
            sense: "The Earth's field is weak, so you only get a few thousandths of a volt. Nobody on board would notice.",
            proof: () => sweeps(B * 1e-6, L, v) * 1000,
          });
        }
        const B = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), cm = r.pick([5, 8, 10, 15, 20, 25, 30, 40]), v = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), L = cm / 100, V = v * B * L;
        const how = r.pick(["A student pulls a straight wire", "A machine pushes a copper rod", "A small motor moves a brass bar"]);
        if (V < 0.005) return null;
        if (kind === 1) return either(r, {
          question: `${how}, ${cm} cm long, straight across a magnetic field of ${num(B)} tesla at ${num(v)} m/s. The length, the motion and the field are all at right angles. What voltage appears between its ends?`,
          right: { value: V, why: `v B L = ${num(v)} × ${num(B)} × ${plain(L)} = ${plain(V)} V.` },
          wrong: [
            { value: v * B, why: "You left out the length. The charges get pushed all along the wire, and the push adds up over its length.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} = ${num(v * B)}`] },
            { value: v * B * cm, why: "You put in centimeters. The formula needs meters.", mistake: "units-slipped", work: [`${num(v)} × ${num(B)} × ${cm} = ${num(v * B * cm)}`] },
            { value: (v * B) / L, why: "You divided by the length. But a longer wire gives more voltage, not less.", mistake: "upside-down", work: [`${num(v)} × ${num(B)} / ${plain(L)} = ${num((v * B) / L)}`] },
            { value: B * L, why: "You left out the speed. A wire at rest gives nothing at all, however strong the field is.", mistake: "field-not-change", work: [`${num(B)} × ${plain(L)} = ${num(B * L)}`] },
          ],
          typed: { unit: "V", hint: "Voltage = v B L, with the length in meters." },
          solution: [`First the length in meters: ${cm} cm = ${plain(L)} m.`, `The push on each coulomb along the wire is v B = ${num(v)} × ${num(B)} = ${num(v * B)} N.`, `Over the whole length that adds up to ${num(v * B)} × ${plain(L)} = ${plain(V)} V.`],
          sense: "Compare it with a wire of 1 m at 1 m/s in 1 tesla, which gives exactly 1 V.",
          proof: () => sweeps(B, L, v),
        });
        const speed = kind === 2, given = speed ? v : B, other = speed ? B : v, unit = speed ? "m/s" : "T";
        return either(r, {
          question: `${how}, ${cm} cm long, straight across a magnetic field${speed ? ` of ${num(B)} tesla` : ` at ${num(v)} m/s`}. You measure ${plain(V)} V between its ends. ${speed ? "How fast is it moving?" : "How strong is the field?"}`,
          right: { value: given, why: `Solve V = v B L for ${speed ? "v" : "B"}: ${speed ? "v = V / (B L)" : "B = V / (v L)"} = ${plain(V)} / (${num(other)} × ${plain(L)}) = ${num(given)} ${unit}.` },
          wrong: [
            { value: V / other, why: "You left out the length. Write down V, B, L and v and check that you've used all four.", mistake: "one-part-only", work: [`${plain(V)} / ${num(other)} = ${num(V / other)}`] },
            { value: V / (other * cm), why: "You put in centimeters. The formula needs meters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(other)} × ${cm}) = ${num(V / (other * cm))}`] },
            { value: V * other * L, why: `You multiplied. But with a ${speed ? "stronger field" : "faster wire"} you need less ${speed ? "speed" : "field"} for the same voltage, not more.`, mistake: "upside-down", work: [`${plain(V)} × ${num(other)} × ${plain(L)} = ${plain(V * other * L)}`] },
            { value: (other * L) / V, why: `Your fraction is upside down. More volts has to mean more ${speed ? "speed" : "field"}, not less.`, mistake: "upside-down", work: [`${num(other)} × ${plain(L)} / ${plain(V)} = ${num((other * L) / V)}`] },
          ],
          typed: { unit, hint: `Voltage = v B L. Solve it for ${speed ? "v" : "B"}, with the length in meters.` },
          solution: [`First the length in meters: ${cm} cm = ${plain(L)} m.`, `V = v B L, so ${speed ? "v = V / (B L)" : "B = V / (v L)"}.`, `${num(other)} × ${plain(L)} = ${num(other * L)}, and ${plain(V)} / ${num(other * L)} = ${num(given)} ${unit}.`],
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
              { value: L, why: "That's the width in meters. The question asks for centimeters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(v)} × ${num(B)}) = ${plain(L)} m`] },
              { value: cm * 1000, why: "You put in the millivolts as if they were volts.", mistake: "units-slipped", work: [`${num(mV)} / (${num(v)} × ${num(B)}) = ${num(mV / (v * B))} m`] },
              { value: (V / B) * 100, why: "You left out the speed. A faster flow gives more voltage at the same width.", mistake: "one-part-only", work: [`${plain(V)} / ${num(B)} = ${num(V / B)}`, `${num(V / B)} m = ${num((V / B) * 100)} cm`] },
            ] : [
              { value: v / 100, why: "You put in centimeters. The formula needs meters.", mistake: "units-slipped", work: [`${plain(V)} / (${num(B)} × ${num(cm)}) = ${num(v / 100)}`] },
              { value: v * 1000, why: "You put in the millivolts as if they were volts.", mistake: "units-slipped", work: [`${num(mV)} / (${num(B)} × ${plain(L)}) = ${num(v * 1000)}`] },
              { value: V / B, why: "You left out the width. The push adds up all the way from one contact to the other.", mistake: "one-part-only", work: [`${plain(V)} / ${num(B)} = ${num(V / B)}`] },
              { value: (B * L) / V, why: "Your fraction is upside down. More millivolts has to mean a faster flow.", mistake: "upside-down", work: [`${num(B)} × ${plain(L)} / ${plain(V)} = ${num((B * L) / V)}`] },
            ],
            typed: { unit: wide ? "cm" : "m/s", hint: `Voltage = v B L, with L from one contact to the other. Solve for ${wide ? "L" : "v"}, in volts and meters.` },
            solution: ["The liquid carries dissolved charges across the field, and they get pushed toward the two sides. So voltage = v B L.", wide ? `In volts: ${num(mV)} mV = ${plain(V)} V.` : `In volts and meters: ${num(mV)} mV = ${plain(V)} V, and ${num(cm)} cm = ${plain(L)} m.`, wide ? `L = ${plain(V)} / (${num(v)} × ${num(B)}) = ${plain(L)} m, which is ${num(cm)} cm.` : `v = ${plain(V)} / (${num(B)} × ${plain(L)}) = ${num(v)} m/s.`],
            sense: wide ? `Put it back in: ${num(v)} × ${num(B)} × ${plain(L)} = ${plain(V)} V.` : `${v < 1 ? "That's slower than walking speed" : v < 2 ? "That's about walking speed" : "That's about jogging speed"}, which is quite normal for a flow like this.`,
            proof: () => solve((q) => sweeps(B, wide ? q / 100 : L, wide ? v : q) - V, 1e-4, 1e3),
          });
        }
        const B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), cm = r.pick([10, 15, 20, 25, 30, 40]), v = r.pick([1, 2, 3, 4, 5, 6]), R = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 2]), L = cm / 100, V = v * B * L, I = V / R;
        const what = r.pick(["A copper rod", "A straight wire", "An aluminum bar"]);
        return either(r, {
          question: `${what} ${cm} cm long moves at ${v} m/s straight across a field of ${num(B)} tesla. Its ends are connected by a wire that sits still outside the field. The whole circuit has a resistance of ${num(R)} ohms. How large is the current?`,
          right: { value: I, why: `The voltage is v B L = ${v} × ${num(B)} × ${plain(L)} = ${plain(V)} V, and through ${num(R)} Ω that drives ${plain(V)} / ${num(R)} = ${plain(I)} A.` },
          wrong: [
            { value: V, why: `${plain(V)} is the voltage. There's one step left: divide it by the resistance.`, mistake: "stopped-early", work: [`${v} × ${num(B)} × ${plain(L)} = ${plain(V)}`] },
            { value: I * 100, why: "You put in centimeters. The formula needs meters.", mistake: "units-slipped", work: [`${v} × ${num(B)} × ${cm} = ${num(V * 100)}`, `${num(V * 100)} / ${num(R)} = ${num(I * 100)} A`] },
            { value: V * R, why: "You multiplied by the resistance. But more resistance lets less current through.", mistake: "upside-down", work: [`${plain(V)} × ${num(R)} = ${num(V * R)}`] },
            { value: (v * B) / R, why: "You left out the length. The push adds up all along the moving part.", mistake: "one-part-only", work: [`${v} × ${num(B)} / ${num(R)} = ${num((v * B) / R)}`] },
          ],
          typed: { unit: "A", hint: "First find the voltage v B L of the moving part. Then current = voltage / resistance." },
          solution: ["Go around the circuit. Only the moving part cuts through the field, and the wire outside adds nothing.", `Its voltage is v B L = ${v} × ${num(B)} × ${plain(L)} = ${plain(V)} V.`, `Current = voltage / resistance = ${plain(V)} / ${num(R)} = ${plain(I)} A.`],
          sense: `Stop the ${what.split(" ").at(-1)}, and the current stops with it. The energy comes from whoever is moving it.`,
          proof: () => { const push = (i: number) => i * L * B; return solve((i) => push(i) * v - i * i * R, 1e-3, 1e4); },
        });
      }
      if (r.chance(0.35)) {
        const B = r.pick([42, 45, 48, 50, 55, 60]), dip = r.pick([30, 35, 40, 45, 50, 60, 65, 70]), v = r.pick([200, 220, 240, 250, 260]), L = r.pick([30, 35, 48, 60, 64, 80]), down = B * Math.sin((dip * Math.PI) / 180), V = v * down * 1e-6 * L, full = v * B * 1e-6 * L, cos = full * Math.cos((dip * Math.PI) / 180);
        return either(r, {
          question: `${capital(an(`${L} m wide airliner`))} flies level at ${v} m/s. At that place the Earth's field is ${B} microtesla and dips ${dip}° below horizontal. What's the voltage between the wing tips?`,
          right: { value: V, why: `Only the part that points down counts, and that's ${B} × sin ${dip}° = ${num(down)} µT. Then v B L = ${v} × ${plain(down * 1e-6)} × ${L} = ${plain(V)} V.` },
          wrong: [
            { value: full, why: "You used the whole field. Its horizontal part doesn't push the charges along the wing, so only the part that points down counts.", mistake: "one-part-only", work: [`${v} × ${plain(B * 1e-6)} × ${L} = ${num(full)} V`] },
            { value: cos, why: "You swapped sine and cosine, so you got the horizontal part of the field. Here's a test: at a dip of 90° the field points straight down, and then all of it has to count.", mistake: "upside-down", work: [`${B} × cos ${dip}° = ${num((cos / full) * B)} µT`, `${v} × ${plain((cos / full) * B * 1e-6)} × ${L} = ${num(cos)} V`] },
            { value: v * down * 1e-6, why: "You left out the width of the wings.", mistake: "one-part-only", work: [`${v} × ${plain(down * 1e-6)} = ${plain(v * down * 1e-6)}`] },
          ],
          typed: { unit: "V", hint: "Split the field up with a triangle. How much of it points straight down? Only that part counts here." },
          solution: ["The wing and the flight are both horizontal. A push along the wing needs a field at right angles to both, so it has to be the vertical part.", `Of the ${B} microtesla, the part that points down is ${B} × sin ${dip}° = ${num(down)} microtesla.`, `V = v B L = ${v} × ${plain(down * 1e-6)} × ${L} = ${plain(V)} V.`],
          sense: `If the whole field pointed straight down you'd get ${num(full)} V, so the answer has to be less than that.`,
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
          question: `A square wire frame with sides of ${cm} cm slides along a table at ${v} m/s. A field points straight down through the table. It's ${num(front)} tesla at the front side of the frame and ${num(back)} tesla at the back side. How large is the voltage around the frame at this moment?`,
          right: { value: V, why: `The front side gives ${num(one)} V and the back side ${num(two)} V. Around the frame they work against each other: ${num(big)} − ${num(small)} = ${plain(V)} V.` },
          wrong: [
            { value: one + two, why: "In both sides the charges get pushed the same way across the table. But as you go around the frame, one of those pushes is with you and the other is against you.", mistake: "keeps-its-way", work: [`${num(one)} + ${num(two)} = ${num(one + two)} V`] },
            { value: one, why: "That's the front side alone. The back side cuts through the field too.", mistake: "one-part-only", work: [`${v} × ${num(front)} × ${plain(L)} = ${num(one)} V`] },
            { value: two, why: "That's the back side alone. The front side cuts through the field too.", mistake: "one-part-only", work: [`${v} × ${num(back)} × ${plain(L)} = ${num(two)} V`] },
          ],
          typed: { unit: "V", hint: "Work out v B L for the front and for the back. Then trace the frame with your finger. Do the two help each other?" },
          solution: [`Front side: v B L = ${v} × ${num(front)} × ${plain(L)} = ${num(one)} V.`, `Back side: ${v} × ${num(back)} × ${plain(L)} = ${num(two)} V. The other two sides lie along the motion, so their charges only get pushed across the wire.`, "Both pushes point the same way across the table. So as you go around the frame, one is with you and one is against you.", `So subtract: ${num(big)} − ${num(small)} = ${plain(V)} V.`],
          sense: "In a uniform field the front and back would be equal, and nothing would be left.",
          // The flux rule: the field grows evenly from the back to the front, and the frame moves on a little.
          proof: () => { const B = (x: number) => back + ((front - back) * x) / L, flux = (s: number) => { let sum = 0; for (let i = 0; i < 200; i++) sum += B(s + ((i + 0.5) * L) / 200) * L * (L / 200); return sum; }; return Math.abs(slope((t) => flux(v * t), 0)); },
        });
      }
      const B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8]), fast = r.pick([3, 4, 5, 6, 8]), slow = r.pick([1, 2, 3, 4, 5]), against = r.chance(0.35), V = B * L * (against ? fast + slow : fast - slow);
      if (fast <= slow) return null;
      const one = B * L * fast, two = B * L * slow;
      return either(r, {
        question: `Two metal bars lie across two rails ${cm} cm apart, so the bars and rails make a closed loop. A field of ${num(B)} tesla goes straight through it. One bar slides along at ${fast} m/s, and the other slides ${against ? "the opposite way" : "the same way"} at ${slow} m/s. How large is the voltage around the loop?`,
        right: { value: V, why: `The bars give ${num(one)} V and ${num(two)} V. They move ${against ? "opposite ways, so around the loop their pushes help each other" : "the same way, so around the loop they push against each other"}: ${plain(V)} V.` },
        wrong: [
          { value: against ? one - two : one + two, why: against ? "Opposite motion does give opposite pushes across the rails. But as you go around the loop you also pass the second bar the other way, so the two help each other." : "Both bars push the same way across the rails. But as you go around the loop, one push is with you and one is against you.", mistake: "keeps-its-way", work: [`${num(one)} ${against ? "−" : "+"} ${num(two)} = ${num(against ? one - two : one + two)} V`] },
          { value: one, why: "That's the faster bar alone. The other one is moving too.", mistake: "one-part-only", work: [`${fast} × ${num(B)} × ${plain(L)} = ${num(one)} V`] },
          { value: two, why: "That's the slower bar alone. The other one is moving too.", mistake: "one-part-only", work: [`${slow} × ${num(B)} × ${plain(L)} = ${num(two)} V`] },
        ],
        typed: { unit: "V", hint: "Does the loop get longer or shorter, and by how many meters each second?" },
        solution: [`One bar gives v B L = ${fast} × ${num(B)} × ${plain(L)} = ${num(one)} V, and the other gives ${slow} × ${num(B)} × ${plain(L)} = ${num(two)} V.`, against ? "They move opposite ways, so their pushes across the rails are opposite. But as you go around the loop, you also cross the two bars in opposite directions. So either both pushes are with you or both are against you." : "They move the same way, so both push the same way across the rails. As you go around the loop, one push is with you and the other is against you.", `So ${against ? "add them" : "subtract"}: ${num(one)} ${against ? "+" : "−"} ${num(two)} = ${plain(V)} V.`],
        sense: against ? "The loop gets longer or shorter at both ends at once, so the field through it changes faster than with one bar alone." : "If both had the same speed, the loop would stay the same size, and there'd be no voltage at all.",
        proof: () => Math.abs(slope((t) => B * L * (9 + fast * t + (against ? slow : -slow) * t), 0)),
      });
    },
  },
  {
    id: "flux-rate", name: "Voltage is the rate of change of the flux",
    spot: "The field through a loop or coil grows, shrinks or turns in a certain time, or a generator or a magnet moves faster than before.",
    teach: [
      "Think of a concert hall and the people in it. How full it is doesn't tell you how quickly it's filling or emptying. The flux is the number of people inside, and the voltage is how much that number changes each second. A packed hall where nobody comes or goes gives zero.",
      "Now with numbers. A loop of 0.1 square meters in a field of 0.5 tesla has a flux of 0.5 × 0.1 = 0.05. If the field dies away in half a second, you get 0.05 / 0.5 = 0.1 volt. If it dies away in a hundredth of a second, you get 5 volts. The same number of people leave, but in much less time.",
      "A coil of 200 turns is like 200 halls in a row that all fill and empty together. The voltages add up, so you get 200 times as much. And a generator that turns twice as fast makes the same change in half the time, so it gives twice the voltage, even though its magnet isn't any stronger.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "At 1.5 m/s the highest voltage is 0.086 V, and the two peaks are 20 thousandths of a second apart. Now make the magnet go twice as fast. What happens to the height of the peaks, and to the time between them?",
      saw: "At 3 m/s the peak is 0.172 V, twice as high, and the peaks are only 10 thousandths of a second apart. The same flux comes and goes in half the time. The pulses are twice as high and half as wide, so the area under each one stays the same.",
    },
    plan: [
      "Find the flux before and after. It's field times area, with its sign.",
      "Take the change, and multiply it by the number of turns.",
      "Divide by the time in seconds. That's the voltage.",
      "If only the speed changes, just scale it. Twice as fast means half the time, so twice the voltage.",
    ],
    say: {
      ask: "Two people pull the same magnet out of the same coil, one slowly and one with a jerk. What's the same, and what's different?",
      points: ["The flux is the same at the start and at the end, so the total change is the same", "The quick pull makes that change in less time", "So its voltage is higher, but it doesn't last as long", "Voltage times time comes out the same for both"],
      model: "The coil loses the same flux both times. With the jerk it happens in a much shorter time, so the voltage is much higher, but it's also over sooner. If you multiply the average voltage by the time it lasts, you get the same for both.",
    },
    step: "But what if nothing moves?",
    before: { lesson: "flux-and-circulation", what: "what flux is: the part of a field that goes straight through, times the area" },
    make: (r, level): Made | null => {
      const magnet = r.pick(["an electromagnet", "a strong iron magnet", "a lab magnet"]);
      if (level === 1) {
        if (r.chance(0.45)) {
          const n1 = r.pick([10, 12, 15, 20, 25, 30, 40]), n2 = r.pick([5, 8, 10, 15, 20, 30, 40, 50, 60, 75]), V1 = r.pick([2, 3, 4, 5, 6, 8, 9, 12]), V2 = (V1 * n2) / n1, what = r.pick(["A bicycle dynamo", "A small wind generator", "A hand-cranked generator", "A generator on a water wheel"]);
          if (n1 === n2 || V2 > 60) return null;
          return either(r, {
            question: `${what} with nothing connected to it gives ${V1} V at ${n1} turns a second. How many volts does it give at ${n2} turns a second?`,
            right: { value: V2, why: `The voltage is proportional to the speed: ${V1} × ${n2} / ${n1} = ${num(V2)} V.` },
            wrong: [
              { value: (V1 * n1) / n2, why: `Your fraction is upside down. ${n2 > n1 ? "Faster" : "Slower"} turning has to give ${n2 > n1 ? "more" : "less"}.`, mistake: "upside-down", work: [`${V1} × ${n1} / ${n2} = ${num((V1 * n1) / n2)} V`] },
              { value: V1, why: "It's true that the magnet and the coil are the same. But now the flux changes at a different rate.", mistake: "field-not-change", work: [`The same magnet, the same ${V1} V`] },
              { value: V1 * (n2 / n1) ** 2, why: "You squared the speed. The voltage is just proportional to it. Only the power in a lamp would go as the square.", mistake: "wrong-power", work: [`${V1} × (${n2} / ${n1})² = ${num(V1 * (n2 / n1) ** 2)} V`] },
            ],
            typed: { unit: "V", hint: "The flux rises and falls by the same amount as before. How long does it take now?" },
            solution: ["In each turn the flux through the coil rises and falls by the same amount, whatever the speed.", `At ${n2} turns a second this takes ${num(n1 / n2)} times as long as at ${n1}.`, `So the voltage is ${num(n2 / n1)} times as large: ${V1} × ${n2} / ${n1} = ${num(V2)} V.`],
            sense: `Every turn per second is worth ${num(V1 / n1)} V.`,
            // A sine wave for the flux, with its size chosen to fit the first case. The steepest slope is the voltage.
            proof: () => { const steep = (n: number) => slope((t) => Math.sin(2 * Math.PI * n * t), 0, 1e-7); return (V1 / steep(n1)) * steep(n2); },
          });
        }
        const A = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2]), t = r.pick([0.05, 0.1, 0.2, 0.25, 0.5, 2, 4]), flux = B * A, V = flux / t, grows = r.chance(0.5), time = r.chance(0.3);
        if (V < 0.004) return null;
        const story = grows ? `rises steadily from zero to ${num(B)} tesla` : `falls steadily from ${num(B)} tesla to zero`;
        return either(r, {
          question: `A single loop of wire with an area of ${plain(A)} m² lies in the field of ${magnet}. The field goes straight through the loop and ${story}${time ? `. The whole time, the loop gives ${num(V)} V. How many seconds does the change take?` : ` in ${num(t)} seconds. What voltage does the loop give during that time?`}`,
          right: time ? { value: t, why: `The flux changes by ${num(B)} × ${plain(A)} = ${plain(flux)}. At ${num(V)} each second that takes ${plain(flux)} / ${num(V)} = ${num(t)} s.` } : { value: V, why: `The flux changes by ${num(B)} × ${plain(A)} = ${plain(flux)} in ${num(t)} s, so ${plain(flux)} / ${num(t)} = ${num(V)} V.` },
          wrong: time ? [
            { value: V / flux, why: "Your fraction is upside down. A higher voltage means a faster change, so it takes less time.", mistake: "upside-down", work: [`${num(V)} / ${plain(flux)} = ${num(V / flux)}`] },
            { value: B / V, why: "You left out the area. Flux is the field times the area of the loop.", mistake: "one-part-only", work: [`${num(B)} / ${num(V)} = ${num(B / V)}`] },
            { value: flux, why: `${plain(flux)} is the change in flux. Now ask how long that takes at ${num(V)} V.`, mistake: "stopped-early", work: [`${num(B)} × ${plain(A)} = ${plain(flux)}`] },
          ] : [
            { value: flux, why: `${plain(flux)} is how much the flux changes. The voltage is how much it changes each second.`, mistake: "stopped-early", work: [`${num(B)} × ${plain(A)} = ${plain(flux)}`] },
            { value: flux * t, why: "You multiplied by the time. But a slower change has to give less voltage, not more.", mistake: "upside-down", work: [`${num(B)} × ${plain(A)} × ${num(t)} = ${num(flux * t)}`] },
            { value: B / t, why: "You left out the area. A large loop catches more of the field than a small one.", mistake: "one-part-only", work: [`${num(B)} / ${num(t)} = ${num(B / t)}`] },
          ],
          typed: { unit: time ? "s" : "V", hint: "Flux = field × area. The voltage is how much the flux changes each second." },
          solution: [`${grows ? "At the end" : "At the start"} the flux is ${num(B)} × ${plain(A)} = ${plain(flux)} tesla-square meters. ${grows ? "At the start" : "At the end"} it is zero.`, `So the flux changes by ${plain(flux)}.`, time ? `The voltage tells you how much it changes each second: ${num(V)}. So it takes ${plain(flux)} / ${num(V)} = ${num(t)} s.` : `This happens in ${num(t)} s, so the rate is ${plain(flux)} / ${num(t)} = ${num(V)} each second. That's the voltage, ${num(V)} V.`],
          sense: time ? `Check: ${plain(flux)} in ${num(t)} s is ${plain(flux)} / ${num(t)} = ${num(V)} V again.` : "If the same change took ten times as long, you'd get a tenth of the voltage.",
          proof: () => { const v = (T: number) => { let most = 0; for (let i = 1; i < 10; i++) most += slope((s) => (B * A * s) / T, (i * T) / 10) / 9; return most; }; return time ? solve((T) => v(T) - V, 1e-4, 100) : v(t); },
        });
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const v1 = r.pick([0.5, 1, 1.5, 2]), k = r.pick([2, 3, 4, 0.5]), v2 = v1 * k, h = r.pick([10, 15, 20, 30, 40, 60]), w = r.pick([12, 16, 20, 24, 30]), high = r.chance(0.5), now = high ? h * k : w / k, was = high ? h : w;
          return either(r, {
            question: `A small magnet flies through a coil at ${num(v1)} m/s. The highest voltage is ${h} millivolts, and the two peaks are ${w} thousandths of a second apart. Then the magnet flies through at ${num(v2)} m/s. ${high ? "How high is the highest voltage now, in millivolts?" : "How far apart are the peaks now, in thousandths of a second?"}`,
            right: { value: now, why: `The magnet is ${by(k)} as fast, so everything happens in ${inTime(k)}. ${high ? `The same flux changes at ${by(k)} the rate: ${h} × ${num(k)} = ${num(now)} mV.` : `${w} / ${num(k)} = ${num(now)} thousandths of a second.`}` },
            wrong: [
              { value: was / (high ? k : 1 / k), why: high ? "A faster magnet changes the flux at a higher rate, so more speed gives more voltage, not less." : "A faster magnet needs less time to cover the same distance, not more.", mistake: "upside-down", work: [`${was} ${high === k > 1 ? "/" : "×"} ${num(k > 1 ? k : 1 / k)} = ${num(was / (high ? k : 1 / k))}`] },
              { value: was, why: high ? "It's true that the magnet is as strong as before. But what counts is how fast its field in the coil changes." : "The peaks come at two places along the magnet's path, and now it gets from one to the other at a different speed.", mistake: high ? "field-not-change" : "one-part-only", work: [`The same magnet: ${was}`] },
              { value: high ? h * k * k : w / (k * k), why: "You used the change in speed twice. It only comes in once here.", mistake: "wrong-power", work: [`${was} ${high === k > 1 ? "×" : "/"} ${num(k > 1 ? k * k : 1 / (k * k))} = ${num(high ? h * k * k : w / (k * k))}`] },
            ],
            typed: { unit: high ? "mV" : "ms", hint: `The flux comes and goes by the same amount. What changes is how long that takes.${high ? "" : " 1 ms is a thousandth of a second."}` },
            solution: ["It's the same magnet, so the flux through the coil rises just as high and falls back again.", `At ${num(v2)} m/s instead of ${num(v1)} m/s everything happens in ${inTime(k)}.`, high ? `The same change in ${inTime(k)} is ${by(k)} the rate, so ${h} × ${num(k)} = ${num(now)} mV.` : `The peaks were ${w} thousandths of a second apart. Now they're ${w} / ${num(k)} = ${num(now)} apart.`],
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
          question: `A coil of ${N} turns, each with an area of ${cm2} square centimeters, sits in the field of ${magnet}. The field goes straight through it. In ${num(t)} seconds the field drops evenly from ${num(from)} tesla to ${to === 0 ? "zero" : `${num(to)} tesla`}. What voltage does the coil give during that time?`,
          right: { value: V, why: `In each turn the flux changes by ${num(dB)} × ${plain(A)} = ${plain(dB * A)}. Over ${num(t)} s that makes ${num((dB * A) / t)} V, and ${N} turns give ${num(V)} V.` },
          wrong: [
            { value: V / N, why: "That's the voltage of a single turn. The turns come one after another, so their voltages add up.", mistake: "one-part-only", work: [`${num(dB)} × ${plain(A)} / ${num(t)} = ${num(V / N)} V`] },
            { value: V * t, why: `That's the change in flux in all the turns together. You still have to divide it by the ${num(t)} seconds.`, mistake: "stopped-early", work: [`${N} × ${num(dB)} × ${plain(A)} = ${num(V * t)}`] },
            { value: V * 100, why: "You took 100 square centimeters for a square meter. It's really 10,000, because there are 100 along each side.", mistake: "units-slipped", work: [`${cm2} / 100 = ${num(cm2 / 100)} m²`, `${N} × ${num(dB)} × ${num(cm2 / 100)} / ${num(t)} = ${num(V * 100)} V`] },
            ...(to ? [{ value: (N * A * from) / t, why: `The field doesn't go away completely. It only changes by ${num(from)} − ${num(to)} = ${num(dB)} tesla.`, mistake: "field-not-change", work: [`${N} × ${num(from)} × ${plain(A)} / ${num(t)} = ${num((N * A * from) / t)} V`] }] : []),
          ],
          typed: { unit: "V", hint: "A square centimeter is a ten-thousandth of a square meter. How much does the flux in one turn change, and how much is that each second?" },
          solution: [`Each turn has an area of ${cm2} cm² = ${plain(A)} m².`, `The field changes by ${to === 0 ? num(from) : `${num(from)} − ${num(to)} = ${num(dB)}`} tesla, so the flux in one turn changes by ${num(dB)} × ${plain(A)} = ${plain(dB * A)}.`, `Over ${num(t)} s that's ${plain(dB * A)} / ${num(t)} = ${num((dB * A) / t)} V for one turn.`, `The ${N} turns come one after another, so their voltages add up: ${N} × ${num((dB * A) / t)} = ${num(V)} V.`],
          sense: "Lots of turns and a quick change: that's how even a small coil gets to a useful voltage.",
          // Turn after turn, and in each one step after step.
          proof: () => { let sum = 0; for (let turn = 0; turn < N; turn++) sum += (A * from - A * to) / 50 / (t / 50); return sum; },
        });
      }
      if (r.chance(0.5)) {
        const N = r.pick([100, 200, 300, 400, 500, 1000]), r1 = r.pick([5, 8, 10, 12, 15, 20]), B = r.pick([42, 45, 48, 50, 55, 60]), t = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), A = Math.PI * (r1 / 100) ** 2, flux = N * A * B * 1e-6, V = (2 * flux) / t * 1000, who = r.pick(PEOPLE);
        return either(r, {
          question: `${who} holds a coil of ${N} turns with a radius of ${r1} cm so that the Earth's field, ${B} microtesla, goes straight through it. Then ${who} flips the coil over, back to front, in ${num(t)} seconds. How large is the average voltage, in millivolts?`,
          right: { value: V, why: `The flux goes from +${plain(flux)} to −${plain(flux)}, a change of ${plain(2 * flux)}. Over ${num(t)} s that's ${plain(V / 1000)} V, or ${num(V)} mV.` },
          wrong: [
            { value: V / 2, why: "That only takes the flux down to zero. After the flip the field goes through the coil from the other side, so the flux keeps going, down to minus the same amount.", mistake: "one-part-only", work: [`${plain(flux)} / ${num(t)} = ${plain(V / 2000)} V`] },
            { value: 0, why: "The field is as strong at the end as at the start. But now it goes through the coil the other way, so the flux has changed its sign.", mistake: "field-not-change", work: ["The same field before and after, so no change"] },
            { value: V / N, why: "That's one turn alone. The turns come one after another, so their voltages add up.", mistake: "one-part-only", work: [`${plain((2 * flux) / N)} / ${num(t)} = ${plain(V / N / 1000)} V`] },
            { value: V / 1000, why: "That's in volts. The question asks for thousandths of a volt.", mistake: "units-slipped", work: [`${plain(2 * flux)} / ${num(t)} = ${plain(V / 1000)} V`] },
          ],
          typed: { unit: "mV", hint: "Give the flux a sign: plus when the field goes in at the front, minus when it goes in at the back." },
          solution: [`One turn has an area of π r² = π × ${num(r1 / 100)}² = ${plain(A)} m².`, `At the start the flux through all the turns is ${N} × ${plain(A)} × ${plain(B * 1e-6)} = ${plain(flux)}.`, `After the flip the same field goes through from the other side, so the flux is −${plain(flux)}.`, `So it changes by ${plain(2 * flux)}. Over ${num(t)} s that's ${plain(V / 1000)} V on average, or ${num(V)} mV.`],
          sense: "People really have measured the Earth's field this way, with a coil and a meter.",
          // Turn the coil in small steps, add up the voltage of all steps, and take the average.
          proof: () => { const steps = 1000, f = (i: number) => N * A * B * 1e-6 * Math.cos((Math.PI * i) / steps); let sum = 0; for (let i = 0; i < steps; i++) sum += (f(i) - f(i + 1)) / (t / steps); return (sum / steps) * 1000; },
        });
      }
      const N = r.pick([50, 100, 200, 250, 400]), cm2 = r.pick([5, 10, 20, 25, 40]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1]), R = r.pick([2, 4, 5, 8, 10, 20]), t = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), flux = N * cm2 * 1e-4 * B, Q = (flux / R) * 1000, V = flux / t, I = V / R;
      return either(r, {
        question: `A coil of ${N} turns, ${cm2} cm² each, sits between the poles of a magnet in a field of ${num(B)} tesla. The coil and a meter form a circuit of ${R} ohms. You pull the coil out, far away from the magnet, in ${num(t)} seconds. How much charge goes around the circuit, in thousandths of a coulomb?`,
        right: { value: Q, why: `On average ${num(V)} V drives ${plain(I)} A for ${num(t)} s, and ${plain(I)} × ${num(t)} = ${plain(Q / 1000)} C. The time cancels, so the charge is just the change in flux divided by the resistance.` },
        wrong: [
          { value: I * 1000, why: "That's the average current, in thousandths of an ampere. The charge is the current times the time it flows.", mistake: "stopped-early", work: [`${plain(flux)} / ${num(t)} / ${R} = ${plain(I)} A`] },
          { value: flux * 1000, why: "That's the change in flux. How much charge it moves also depends on the resistance.", mistake: "one-part-only", work: [`${N} × ${plain(cm2 * 1e-4)} × ${num(B)} = ${plain(flux)}`] },
          { value: Q / N, why: "That's what a single turn would give. All the turns push together.", mistake: "one-part-only", work: [`${plain(flux / N)} / ${R} = ${plain(Q / N / 1000)} C`] },
          { value: flux * R * 1000, why: "You multiplied by the resistance. But more resistance has to let less charge through.", mistake: "upside-down", work: [`${plain(flux)} × ${R} = ${num(flux * R)}`] },
        ],
        typed: { unit: "mC", hint: "Go step by step: average voltage, average current, then current times time. 1 mC is a thousandth of a coulomb." },
        solution: [`The flux through all the turns is ${N} × ${plain(cm2 * 1e-4)} × ${num(B)} = ${plain(flux)} at the start, and zero at the end.`, `Average voltage: ${plain(flux)} / ${num(t)} = ${num(V)} V. Average current: ${num(V)} / ${R} = ${plain(I)} A.`, `Charge = current × time = ${plain(I)} × ${num(t)} = ${plain(Q / 1000)} C, which is ${num(Q)} mC.`, `Look at what happened to the time. We divided by it once and multiplied by it once, so it cancels. The charge is ${plain(flux)} / ${R}, however fast you pull.`],
        sense: "A quick pull gives a strong current for a short time, and a slow pull gives a weak current for a long time. The charge is the same.",
        // Pull unevenly, slowly at first and then faster, and add up the charge step by step.
        proof: () => { const steps = 2000, f = (i: number) => flux * (1 - (i / steps) ** 3); let q = 0; for (let i = 0; i < steps; i++) { const dt = t / steps, volts = (f(i) - f(i + 1)) / dt; q += (volts / R) * dt; } return q * 1000; },
      });
    },
  },
  {
    id: "only-change", name: "Only a change makes a voltage", concept: true,
    spot: "There's a magnet, a coil or a current, and you have to decide whether a second coil or a ring notices anything at all, and when.",
    teach: [
      "You know those lamps over a door that turn on by themselves. The sensor can't tell whether somebody is there. If you stand perfectly still in front of it, after a while the lamp goes out, and if you wave your hand, it's on again. A loop of wire is a sensor like that. It doesn't care how strong the field through it is. It only answers when that field changes.",
      "So 1 tesla at rest gives 0 volts, while 0.001 tesla that comes and goes gives something. The loop doesn't care how the change comes about, either. The magnet can move, the loop can move, or the current in another coil can go up and down.",
      "That last case is the deep one, because nothing moves there, and a magnetic field doesn't push charges at rest. Only an electric field does, so the changing magnetic field must be making one. It runs in circles around the changing field, with no beginning and no end, and it pushes the charges along the whole way around.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "A coil turns 10 times a second in a uniform field. At time zero the flux through it is as large as it gets. How large is the voltage at that very moment?",
      saw: "It's zero. The flux has stopped growing and hasn't started to shrink, so for an instant it isn't changing. The voltage peaks at 1.26 V a quarter of a turn later, when the flux itself goes through zero, because that's where the flux changes fastest.",
    },
    plan: [
      "Pick out the loop, and ask what goes through it: field times area.",
      "Ask whether that number is changing right now. The field may change, or the area, or the tilt.",
      "If nothing changes there's no voltage, however strong the field is.",
      "If it does change, how fast tells you the size, and growing or shrinking tells you the direction.",
    ],
    say: {
      ask: "Faraday had strong magnets lying next to his wires for years and saw nothing. What was he missing?",
      points: ["A magnet at rest gives no current, however strong it is", "What counts is a change in the field through the loop", "The change can come from motion or from switching a current", "If a magnet at rest could drive a current, you'd get energy for nothing"],
      model: "He was looking for a steady current from a steady magnet, and there isn't one. A loop only answers while the field through it is changing. His needle twitched just when he switched the current in the other coil on or off, or when he moved a magnet. It has to be that way, because otherwise a magnet just lying there could light a lamp forever.",
    },
    step: "But what if nothing moves?",
    before: { lesson: "magnetostatics", what: "what a magnetic field does to a moving charge, and that it does nothing to one at rest" },
    make: fromCases({
      1: [
        (r) => {
          const [ride, speed] = r.pick([["in a train", "200 km/h"], ["in a car", "100 km/h"], ["in an elevator going up", "5 m/s"], ["on a bicycle", "20 km/h"]] as const);
          return {
            question: `You tape a strong magnet inside a coil and connect a small lamp to the coil. Then you carry the whole thing ${ride} at a steady ${speed}. What does the lamp do?`,
            right: ["It stays dark", "The magnet doesn't move relative to the coil. So the field through the coil stays the same, and there's no voltage."],
            wrong: [["It lights up, because the magnet is moving", "It's moving, but the coil is moving along with it. Seen from the coil, the magnet is at rest.", "moves-with-field"], ["It glows a little, because the magnet is strong", "A strong field that stays the same gives nothing at all. Otherwise you'd have free light forever.", "field-not-change"]],
            solution: ["What counts is this magnet's field through the coil.", "The magnet and the coil ride along together, so nothing about that field changes.", "With no change there's no voltage, and so no light."],
            sense: "In a bicycle dynamo the two aren't taped together. The magnet turns while the coil stands still, so it gives light.",
            because: "Taking the magnet and the coil along at a steady speed costs no extra work. So there'd be nothing to pay for the light.",
          };
        },
        (r) => {
          const t = r.pick(["a minute", "ten seconds", "an hour"]), V = r.pick([6, 12, 24]);
          return {
            question: `Two separate coils are wound on one iron ring. The first is connected to a ${V} volt battery and left alone. What does a sensitive meter on the second coil show ${t} later?`,
            right: ["Nothing", "By now the current in the first coil is steady. The iron is full of field, but the field isn't changing."],
            wrong: [[`A steady voltage, though less than ${V} volts`, "The field in the iron is strong but steady, and a steady field gives no voltage, not even a small one.", "field-not-change"], ["Nothing, but only because no wire connects the two coils", "Nothing is right, but not for that reason. When you connect the battery, the second coil does get a voltage for a moment, without any wire between them.", "battery-is-all"]],
            solution: ["The second coil only gives a voltage while the field in the iron is changing.", "It was changing at the very start, while the current in the first coil was growing.", "Now the current is steady, so the field is steady and the meter shows zero."],
            sense: "This is what puzzled Faraday, until he looked at the moment of switching.",
            because: "If it did show something, you could draw energy from the second coil forever, and the battery would never notice.",
          };
        },
        () => ({
          question: "Two coils sit on one iron ring. You connect the first one to a battery, wait a while, and disconnect it again. When does the needle at the second coil move?",
          right: ["When you connect it and when you disconnect it, in opposite directions", "The field in the iron grows once and shrinks once. In between it stays the same."],
          wrong: [["Only when you connect it, because after that there's no battery anymore", "When the battery goes, the field goes too. That's just as much of a change, and it gives a twitch the other way.", "battery-is-all"], ["The whole time the battery is connected", "While the battery stays connected the field is strong, but it isn't changing.", "field-not-change"]],
          solution: ["When you connect it, the current grows, so the field grows and the needle twitches.", "While you wait, the current and the field are steady, and the needle sits at zero.", "When you disconnect it, the field shrinks and the needle twitches the other way."],
          sense: "Two twitches with nothing in between, which is what Faraday saw in 1831.",
          because: "At the end the flux is back where it began. So whatever it gained at the start it has to lose at the end, and the two twitches must have opposite signs.",
        }),
        (r) => {
          const mV = r.pick([2, 3, 5, 8, 12]), v = r.pick([1, 2, 3]);
          return {
            question: `A coil lies on the table. You push a magnet toward it at ${v} m/s, and at a certain distance a meter shows ${mV} millivolts. Now you leave the magnet on the table and push the coil toward it at ${v} m/s. What does the meter show at the same distance?`,
            right: [`${mV} millivolts, just as before`, "What counts is how fast the two get closer to each other, so the field through the coil grows the same way as before."],
            wrong: [["Nothing, because the magnet is at rest now", "It's at rest seen from the table. Seen from the coil, the magnet is coming closer just as before.", "moves-with-field"], [`${mV} millivolts, but in the other direction`, "The direction depends on whether the field through the coil grows or shrinks, and it grows in both cases.", "moves-with-field"]],
            solution: ["The voltage depends on how fast the field through the coil changes.", `In both cases the magnet and the coil get closer to each other at ${v} m/s.`, "So the field through the coil grows at the same rate, and the voltage is the same."],
            sense: "Einstein opened his first paper on relativity with this very case.",
            because: "Imagine doing both in a train that rolls along at a steady speed. Now it depends on who you ask whether the coil or the magnet is at rest, and the meter can't depend on that.",
          };
        },
        (r) => {
          const [strong, weak] = r.pick([["A huge magnet that isn't moving", "a tiny magnet that you wave back and forth"], ["A strong steady current in one coil", "a weak current that goes up and down"], ["The strongest magnet in the lab, at rest", "a small magnet that spins"]] as const);
          return {
            question: `${strong}, or ${weak}: which one makes a voltage in a coil nearby?`,
            right: ["Only the second one", "It's weak, but its field through the coil keeps changing. The strong one stays the same."],
            wrong: [["The first one, because it's so much stronger", "Strength alone does nothing. The coil only answers to a change.", "field-not-change"], ["Both, and the first one gives more", "A field that stays the same gives nothing at all, however strong it is.", "field-not-change"]],
            solution: ["The voltage in a coil is how fast its flux changes.", "The first field is strong, but its rate of change is zero.", "The second field is weak, but it does change, and a little beats nothing."],
            sense: "That's why a tiny magnet on a wheel is enough to count the turns for a speedometer.",
            because: "Put yourself where the coil is and watch. In the first case every moment looks just like the one before, so nothing could tell a current when to start.",
          };
        },
      ],
      2: [
        (r) => {
          const what = r.pick(["A small magnet falls through a coil", "A magnet on a toy train rolls through a coil", "You shoot a small magnet straight through a coil"]);
          return {
            question: `${what}. What's the voltage at the moment when the magnet is exactly in the middle of the coil?`,
            right: ["Zero", "Here the field through the coil is at its largest. It has stopped growing and hasn't begun to shrink."],
            wrong: [["The largest of all, because the field is strongest there", "The field is strongest there, but for an instant it isn't changing. The peaks come before and after.", "field-not-change"], ["Not zero, because the magnet is still moving", "It's true that it's moving. But right around the middle, that hardly changes the field through the coil.", "one-part-only"]],
            solution: ["As the magnet comes in, the field through the coil grows, which gives a voltage one way.", "As it goes out, the field shrinks, which gives a voltage the other way.", "In between, the voltage has to pass through zero. That happens where the field is at its peak, in the middle."],
            sense: "When you walk over a hill, there's a moment at the very top when you're going neither up nor down.",
            because: "The way out is a mirror image of the way in, with the sign flipped. The middle belongs to both, so the voltage there equals minus itself, and only zero does that.",
          };
        },
        (r) => {
          const what = r.pick(["slides sideways across the table", "falls flat, without tilting", "turns around its own axis, like a wheel"]);
          return {
            question: `A copper ring lies flat in a field that points straight down and is equally strong everywhere. The ring ${what}, and it stays inside the field the whole time. Is there a current in it?`,
            right: ["No", "The flux through the ring never changes. It's the same field, the same area and the same tilt the whole time."],
            wrong: [["Yes, because the metal moves through the field", "Its charges may get pushed. But around the ring the pushes cancel, because what one side gives, the other side takes back.", "one-part-only"], ["Yes, if the field is strong enough", "Strength doesn't help. The same amount of field goes through this ring the whole time.", "field-not-change"]],
            solution: ["Ask for the flux through the ring, which is field times area.", "The field is the same everywhere, the ring keeps its shape, and it doesn't tilt.", "So the flux doesn't change, and there's no voltage around the ring."],
            sense: "At the edge of the field it would be different. Once the front of the ring is outside, the flux drops and a current flows.",
            because: "In a uniform field every place is like every other. The ring has no way of noticing that it has moved.",
          };
        },
        (r) => {
          const [act, text] = r.pick([["Slide it flat to another place in the field", "The flux stays the same, because the field, the area and the tilt all stay the same."], ["Spin it flat inside the field, like a record", "As far as the field is concerned nothing has changed. The strength, the area and the tilt are all the same."]] as const);
          return {
            question: "A wire ring lies flat in a uniform field that points straight down through it. Which of these makes no voltage in the ring?",
            right: [act, text],
            wrong: [["Squeeze it flat until its two sides nearly touch", "The field stays the same, but the area shrinks, so less field goes through the ring.", "one-part-only"], ["Tip it up until it stands on its edge", "The field stays the same, but a ring standing on its edge lets no field through anymore.", "one-part-only"], ["Pull it sideways out of the field", "The field itself doesn't change. But less and less of it goes through the ring.", "one-part-only"]],
            solution: ["The voltage comes from a change in flux, and the flux is the field through the ring times its area.", "The flux changes when the field, the area or the tilt changes, or when the ring leaves the field.", "Sliding or spinning it flat inside a uniform field changes none of these."],
            sense: "So even a perfectly steady field can give a voltage, if the ring changes.",
            because: "Imagine counting the field lines through the ring before and after. Only in this case is the number the same.",
          };
        },
        (r) => {
          const when = r.chance(0.5);
          return {
            question: `The current in one coil goes back and forth steadily, like the current from an outlet. A second coil sits on the same iron core. When is the voltage in the second coil ${when ? "zero" : "largest"}?`,
            right: when ? ["When the current in the first coil is at its peak", "There it has stopped growing and hasn't begun to fall, so for an instant the field isn't changing."] : ["When the current in the first coil is zero", "That's where it changes fastest. It has just stopped flowing one way and is starting to flow the other."],
            wrong: when ? [["When the current in the first coil is zero", "The field is zero there, but it's changing faster than at any other moment.", "field-not-change"], ["Never, because the current keeps changing all the time", "It's changing nearly all the time. But at each peak it turns around, and for an instant it isn't changing at all.", "one-part-only"]] : [["When the current in the first coil is at its peak", "The field is strongest there, but for an instant it isn't changing.", "field-not-change"], ["It's the same at every moment", "The current changes quickly in the middle of its swing and slowly near the ends. So the voltage goes up and down too.", "one-part-only"]],
            solution: ["The voltage in the second coil depends on how fast the field changes, and the field follows the current.", "Draw the wave of the current. At its peaks the curve is level, and where it crosses zero it's steepest.", when ? "Level means it isn't changing, so the voltage is zero at the peaks." : "Steepest means the fastest change, so the voltage is largest at the crossings."],
            sense: "So the two waves are a quarter of a cycle out of step.",
            because: "Think of a swing. At the turning points it stands still for an instant, and at the bottom it's fastest. Its position and its speed are out of step in the same way.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["The current in one coil is switched on", "The current in a large coil is turned up", "A large electromagnet is switched off"]);
          return {
            question: `${what}, and in a second coil, which isn't moving, the charges start to move. A magnetic field doesn't push charges at rest. So what's pushing them?`,
            right: ["An electric field in circles, made by the changing magnetic field", "Only an electric field can push a charge at rest. And this one is there with or without a wire."],
            wrong: [["The magnetic field after all, as long as it's strong and changes quickly enough", "The push is q v B. With v = 0 that's zero, however large B is.", "field-not-change"], ["Charges that come over from the first coil through the iron", "No charge comes across. The wires are insulated, and the second coil has plenty of charges of its own.", "battery-is-all"]],
            solution: ["The force on a charge is q (E + v × B).", "The charges in the second coil are at rest, so the part with v is zero, and that leaves only E.", "No charges have piled up anywhere to make this E. It comes from the changing B, and it runs around it in circles."],
            sense: "You get an electric field like this around any changing magnetic field, even in empty space.",
            because: "Take the wire away and put a single free electron there, and it starts moving too. So it isn't the wire that does it. Something in space pushes a charge at rest, and that's what we call an electric field.",
          };
        },
        (r) => {
          const rate = r.pick([2, 3, 5]);
          return {
            question: `The current in a coil grows evenly, by ${rate} amperes every second, for a whole minute. A second coil sits next to it. What does a voltmeter on the second coil show during that minute?`,
            right: ["A steady voltage", "The field grows by the same amount every second, and a steady rate of change gives a steady voltage."],
            wrong: [["A voltage that grows along with the current", "The current and the field do grow. But what counts is how much they grow each second, and that stays the same.", "field-not-change"], ["Nothing, because this only works with a current that goes back and forth", "Going back and forth is one way to change, and a handy one, since it can go on forever. But growing is a change too.", "one-part-only"]],
            solution: ["The voltage in the second coil is proportional to how fast the field through it changes.", "The field is proportional to the current, and the current grows by the same amount every second.", "So the rate never changes, and the voltage stays steady for the whole minute."],
            sense: `It can't go on for long. After a minute the current is ${rate * 60} amperes larger, and soon no supply could keep up.`,
            because: "Compare it with a car that gains the same speed every second. Its speed keeps growing, but the seat pushes on your back with the same force the whole time.",
          };
        },
        (r) => {
          const gap = r.pick(["has a thin saw cut through it", "has a small gap in it", "has been cut open in one place"]);
          return {
            question: `An aluminum ring ${gap}. The field through the ring grows quickly. What do you find in the ring?`,
            right: ["A voltage across the gap, but no current around the ring", "The circling electric field pushes the charges as in any ring. But they can't get across the gap."],
            wrong: [["No voltage and no current, because the ring is open", "You're right that there's no current. But the push comes from the field, not from the ring being closed, so it's still there.", "one-part-only"], ["The same current as in a closed ring, because the change is the same", "The voltage is the same. But a current also needs a complete path.", "one-part-only"]],
            solution: ["The changing field makes an electric field that runs in circles, whether the ring is closed or not.", "It pushes charges toward one side of the gap, until the crowd there pushes back just as hard.", "Then nothing moves anymore, and the whole voltage is across the gap."],
            sense: "If you connect a small lamp across the gap, it can light up.",
            because: "The second coil of a transformer is an open ring like this as long as nothing is plugged in. It has its full voltage, and no current flows.",
          };
        },
        (r) => {
          const far = r.pick([5, 10, 20]);
          return {
            question: `A very long iron rod carries a changing magnetic field, and practically all of it stays inside the iron. A wire loop goes around the rod at a distance of ${far} cm, where there's hardly any magnetic field. Is there a voltage in the loop?`,
            right: ["Yes, because the loop encloses the changing field", "The field doesn't have to touch the wire. What counts is all the field that goes through the loop."],
            wrong: [["No, because there's no magnetic field at the wire", "You went by the field at the wire. But the circling electric field reaches much farther out than the magnetic field that makes it.", "field-not-change"], ["Yes, but only if the loop is close to the iron", "It's true that the electric field is weaker farther out. But the path around is longer by the same factor, so the voltage comes out the same.", "one-part-only"]],
            solution: ["The voltage around a loop is how fast the flux through it changes.", "All the field in the iron goes through the loop, whether the loop is tight or wide.", "So the voltage is there, and it doesn't even depend on the size of the loop."],
            sense: "Transformers work this way. The field stays in the iron, and the wire is wrapped around the outside.",
            because: "Imagine filling the space between the rod and the loop with lots of small loops, side by side. None of them has any flux in it, so they add nothing, and the wide loop must have the same voltage as a tight one.",
          };
        },
        (r) => {
          const start = r.int(0, 3), up = r.pick([2, 3]), big = r.pick([5, 6, 7]), a = start + up, b = a + big, down = r.pick([3, 4]);
          const at = [start, a, b, b, b - down], zero = r.chance(0.5), second = zero ? 3 : 2, name = (n: number) => `From the ${["first to the second", "second to the third", "third to the fourth", "fourth to the fifth"][n - 1]} reading`;
          return {
            question: `You read the flux through a loop once a second: ${at.join(", ")} (in thousandths of a tesla-square meter). In between it changes evenly. When is the voltage ${zero ? "zero" : "largest"}?`,
            right: [name(second), zero ? `Here the flux stays at ${b}. It's as large as it gets, but it isn't changing.` : `Here the flux changes by ${big}, more than between any other two readings.`],
            wrong: zero ? [[name(1), `The flux is small here, but it grows by ${up}. So there is a voltage.`, "field-not-change"], [name(4), `The flux shrinks by ${down} here. That's a change too, and it makes a voltage the other way around.`, "field-not-change"]]
              : [[name(3), "The flux is largest here, but it isn't changing at all. So the voltage is zero.", "field-not-change"], [name(4), `The flux is still large here, but it only changes by ${down}.`, "field-not-change"]],
            solution: ["The voltage is how much the flux changes each second. So look at the differences, not the numbers themselves.", `The changes are ${at.slice(1).map((v, i) => num(v - at[i])).join(", ")}.`, `${name(second)} the change is ${zero ? 0 : big}, ${zero ? "so there the voltage is zero" : "the largest of the four"}.`],
            sense: "The flux can be large while the voltage is zero, and small while the voltage is large.",
            because: "Plot the five numbers as points and join them with lines. The voltage is how steep the line is. It's steepest in the second piece, level in the third, and downhill in the fourth.",
          };
        },
      ],
    }),
  },
  {
    id: "lenz", name: "Always against the change", concept: true,
    spot: "You're asked which way an induced current pushes, what a magnet does near moving metal, or why a generator is hard to turn.",
    teach: [
      "Try to walk quickly through water up to your chest. It holds you back, and more so the faster you go. Stand still, and it does nothing. Now stand in a river, and the water tries to take you along. It doesn't care where you are, only that you and it are moving at different speeds. Metal treats magnets the same way.",
      "Any metal ring, plate or pipe does this. If you bring a magnet closer, a current starts up that pushes it away, and if you take the magnet away, the current pulls it back. When the field in the ring grows, the ring's own field points against it. When it shrinks, the ring's own field props it up.",
      "It has to be this way, because somebody has to pay. A current makes heat or light. If it also helped the motion along, you'd get that heat for nothing, and extra motion on top. So you always have to push against something, and the work you do is exactly the energy that comes out.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A magnet flies through a coil. On the way in, the current in the coil pushes it back. What does the current do when the magnet leaves on the other side? Does it push it on its way, or hold it back? Look at the sign of the voltage.",
      saw: "On the way out the voltage has the opposite sign, so the current runs the other way around. As the magnet came in, the coil pushed it away. As it goes out, the coil pulls it back. Both times that's against the motion.",
    },
    plan: [
      "Say in one word what's changing: closer, farther, growing, shrinking, faster.",
      "The current works against exactly that. If something approaches, it gets pushed away. If something leaves, it gets held back.",
      "Check who pays. Somebody has to do work for the heat or the light.",
      "Ask what happens at rest. Without a change there's no current and no push.",
    ],
    say: {
      ask: "Why does an induced current always have to work against what causes it? Couldn't some clever arrangement make it help?",
      points: ["If it helped, the change would speed up", "A faster change would make more current, which would help even more", "You'd get motion and heat without paying for them", "So Lenz's rule is conservation of energy"],
      model: "Suppose the current helped. If I pushed a magnet a little toward a ring, it would get pulled in, speed up, make more current and get pulled even harder. The ring would get hot and the magnet would get fast, and nobody would have paid for it. Energy can't come from nothing, so the current has to work against the change, whatever the arrangement.",
    },
    step: "Which way? Lenz's rule",
    before: { lesson: "conservation-of-energy", what: "why nobody gets work out of nothing" },
    make: fromCases({
      1: [
        (r) => {
          const pole = r.pick(["north", "south"]), comes = r.chance(0.5), ring = r.pick(["A copper ring", "An aluminum ring", "A closed ring of thick copper wire"]);
          return {
            question: `${ring} hangs on two long threads. You ${comes ? `push the ${pole} pole of a strong magnet quickly toward it` : `hold the ${pole} pole of a strong magnet close to it and then pull the magnet quickly away`}. What does the ring do at first?`,
            right: comes ? ["It moves away from the magnet", "The magnet is coming closer, and the current in the ring works against that. So the two push each other apart."] : ["It follows the magnet a little", "The magnet is leaving, and the current in the ring works against that. So the two pull on each other."],
            wrong: [comes ? ["It moves toward the magnet", "Then the current would help the two get together, and you'd gain motion for nothing.", "helps-itself"] : ["It moves away from the magnet", "The current doesn't fight the magnet, it fights the change, and here the change is that the magnet is leaving.", "fights-field"], ["It doesn't move, because the metal isn't magnetic", "With everything at rest, nothing would happen. But the field in the ring changes quickly, so a current starts, and that makes the ring a magnet for a moment.", "copper-not-magnetic"]],
            solution: [`What's changing? The magnet is ${comes ? "coming closer, so the field in the ring grows" : "going away, so the field in the ring shrinks"}.`, "A current starts in the ring, and by Lenz's rule it works against that change.", comes ? "Working against the approach means pushing apart, so the ring swings away." : "Working against the leaving means holding on, so the ring swings after the magnet."],
            sense: `It's the same with the ${pole === "north" ? "south" : "north"} pole. The rule only asks about the change, not about the pole.`,
            because: comes ? "The hand pushing the magnet has to feel some resistance, because it pays for the heat in the ring. So the two push each other apart, and the ring gives way." : "The hand pulling the magnet away has to feel something holding on, because it pays for the heat in the ring. So the ring gets pulled along.",
          };
        },
        (r) => {
          const [what, act] = r.pick([["a hand-cranked radio", "you switch on the loudspeaker"], ["an exercise bike that drives a generator", "someone switches on ten lamps"], ["a hand-cranked charger", "you plug in a phone"], ["a small generator with a crank", "you connect a lamp"]] as const);
          return {
            question: `You turn ${what} at a steady speed, and nothing is connected yet. Then ${act}. What do you feel?`,
            right: ["It gets harder to turn", "Now a current flows in the coils, and it works against the turning that makes it."],
            wrong: [["It gets easier to turn, because the current helps", "Then you could let go, and it would run by itself and give you electricity too.", "helps-itself"], ["No difference, because it was already turning before", "It was turning, and there was a voltage. But without a complete circuit no current flowed, so nothing pushed back.", "one-part-only"]],
            solution: ["While nothing is connected there's a voltage, but no current can go around.", "Once something is connected, a current flows through the coils, which sit in a magnetic field.", "By Lenz's rule the field pushes on this current against the turning, and you feel that as resistance."],
            sense: "All the energy that comes out goes in through your muscles.",
            because: "Now something is taking energy at every moment. You're the only one here who can supply it, and you do that by pushing harder over the same distance.",
          };
        },
        (r) => {
          const other = r.pick(["plastic", "glass", "cardboard"]);
          return {
            question: `Two pipes of the same length stand side by side, one made of thick copper and one of ${other}. You drop identical strong magnets into both at the same moment. Which magnet comes out first?`,
            right: [`The one in the ${other} pipe`, "Nothing holds it back there. In the copper, eddy currents start up around the falling magnet and work against the fall."],
            wrong: [[`Both together, because neither copper nor ${other} is magnetic`, "It's true that neither is magnetic. But copper conducts, and a moving magnet makes currents in it.", "copper-not-magnetic"], ["The one in the copper pipe, because the currents pull it down", "Then it would fall faster than free fall, and the pipe would get warm on top of that. Nobody would be paying for it.", "helps-itself"]],
            solution: [`No current can flow in the ${other}, so the magnet falls freely.`, "In the copper the field changes wherever the magnet passes, so currents run around the pipe.", "They work against the change, which here is the fall. So this magnet comes out later, often by seconds."],
            sense: "If you drop a piece of iron that isn't a magnet into the copper pipe, it falls just as fast as in the other one.",
            because: "The copper pipe gets a little warm. That energy is missing from the magnet's motion, so the magnet has to be slower.",
          };
        },
        (r) => {
          const [what, out, part] = r.pick([["A wind-up flashlight", "light", "lamp"], ["A flashlight that you shake", "light", "lamp"], ["A radio with a crank", "sound", "loudspeaker"], ["A bell on a door that rings when you turn a small crank", "sound", "bell"]] as const);
          return {
            question: `${what} has a magnet and a coil inside. Where does the energy of its ${out} come from?`,
            right: ["From the work your hand does", "The current holds the moving part back, and you push against that. The work you do is what comes out again."],
            wrong: [["From the magnet, which gets a little weaker each time", "The magnet is as strong afterward as it was before. It pushes, but it doesn't run down.", "used-up"], [`From the electrons in the wire, which get used up in the ${part}`, "No electrons get used up. The same ones go around again and again.", "used-up"]],
            solution: ["When a current flows, it works against the motion that makes it.", "So your hand has to push against something, and force times distance is work.", `That work goes into the current, and from there into ${out} and heat.`],
            sense: "It works as long as you do, and you never have to plug it in.",
            because: "When your hand stops, no energy comes out, even though the magnet and the electrons are all still there. The only thing missing is the work.",
          };
        },
      ],
      2: [
        (r) => {
          const up = r.chance(0.5), grows = r.chance(0.5), field = up ? "up" : "down", other = up ? "down" : "up";
          return {
            question: `A magnet's field goes ${field} through a copper ring lying on the table. Now this field gets ${grows ? "stronger" : "weaker"}. A current starts in the ring and makes a field of its own. Which way does the ring's field point, inside the ring?`,
            right: grows ? [`${capital(other)}, against the magnet's field`, "The magnet's field is growing, and the ring works against the growth."] : [`${capital(field)}, the same way as the magnet's field`, "The magnet's field is getting weaker, and the ring works against that, so it adds to the field."],
            wrong: [grows ? [`${capital(field)}, the same way as the magnet's field`, "That would make the field grow even faster, which would drive more current, and so on without end.", "helps-itself"] : [`${capital(other)}, against the magnet's field`, "That would make the field shrink even faster. The ring doesn't fight the field, only its change.", "fights-field"], ["Neither, because without a battery the ring has no current", "The changing field drives the current. It takes the place of the battery.", "battery-is-all"]],
            solution: [`What's changing? The field ${field} through the ring is getting ${grows ? "stronger" : "weaker"}.`, `The current works against the change, so it tries to keep the field from ${grows ? "growing" : "shrinking"}.`, grows ? `To do that, its own field has to point ${other}, against the magnet's field.` : `To do that, its own field has to point ${field}, along with the magnet's field.`],
            sense: "The same ring in the same field can do both. It all depends on whether the field is growing or shrinking.",
            because: `Imagine a ring with no resistance at all. Then the total field through it couldn't change by any amount. ${grows ? "Whatever the magnet adds, the ring would have to take away." : "Whatever the magnet takes away, the ring would have to add."}`,
          };
        },
        (r) => {
          const metal = r.pick(["copper", "aluminum"]);
          return {
            question: `Two ${metal} plates swing like pendulums between the poles of a strong magnet. One is solid. The other has slots cut into it, like a comb with long narrow teeth. Which one slows down more?`,
            right: ["The solid one", "It has room for eddy currents to run in big circles. In the comb, each tooth only has room for small ones."],
            wrong: [["Neither, because the metal isn't magnetic", "That only matters for a magnet at rest. Here the metal moves through the field, so currents start up in it.", "copper-not-magnetic"], ["The comb, because it's lighter and so easier to stop", "It's true that it's lighter. But the slots stop most of the current, and most of the push goes with it.", "one-part-only"]],
            solution: ["The plate moves into the field and out of it, so the field in the metal changes.", "Eddy currents start up, and they work against the motion.", "The slots get in the way of the big circles. Small circles enclose little flux, so little current flows."],
            sense: "The iron core of a transformer is made of thin sheets for the same reason.",
            because: "The motion that's lost turns into heat. After a few swings the solid plate is the warmer of the two.",
          };
        },
        () => ({
          question: "A strong magnet sinks through a copper pipe at a steady speed. How large is the push of the eddy currents on it, compared with its weight?",
          right: ["Exactly as large", "The speed isn't changing, so the two forces on it cancel."],
          wrong: [["Larger, or else it would fall freely", "If it were larger, the magnet would keep slowing down. That would weaken the currents until the push was no longer larger.", "brake-holds-still"], ["Smaller, because the magnet is still moving down", "Then it would keep speeding up. Moving down at a steady speed doesn't take any leftover force.", "one-part-only"]],
          solution: ["Two forces act on the magnet: its weight, pulling down, and the push of the eddy currents, pointing up.", "At a steady speed its motion isn't changing, so the total force is zero.", "So the push is as large as the weight. That's how the magnet finds its speed: it gets faster until the push is large enough."],
          sense: "A parachute does the same thing with air.",
          because: "Put the pipe on a scale. While the magnet sinks steadily, the scale shows the weight of the pipe and the magnet together.",
        }),
        (r) => {
          const what = r.pick(["A train", "A roller coaster car", "A tram"]);
          return {
            question: `${what} brakes with strong magnets that pass close to a metal rail and make eddy currents in it. Why does it still need ordinary brakes too?`,
            right: ["The eddy currents get weaker as it slows, and vanish at rest", "So they can slow it down but never stop it completely, and they can't hold it on a slope."],
            wrong: [["The eddy currents would stop it too suddenly and hold it too tightly", "It's the other way around. Close to a standstill they hardly push at all.", "brake-holds-still"], ["Braking uses up the magnets, so they need time to recover afterward", "The magnets stay as they are. The energy of the ride turns into heat in the rail.", "used-up"]],
            solution: ["The eddy currents come from the field in the rail, which changes as the magnets pass.", "At low speed it changes slowly, so the currents and their push are small.", "At rest nothing changes, and there's no push at all. For the last bit, and for standing on a slope, you need brakes that rub."],
            sense: "At high speed these brakes are hard to beat. Nothing touches, nothing wears out, and they work just as well on a wet rail.",
            because: "To hold a train still on a slope, the brake would need a current that keeps flowing without any change. In a metal with resistance, a current like that dies out almost at once.",
          };
        },
        (r) => {
          const where = r.pick(["transformer", "large electric motor", "generator"]);
          return {
            question: `The iron core of a ${where} isn't one solid block. It's made of many thin sheets with insulation between them. What is that good for?`,
            right: ["It keeps the eddy currents small, so less energy turns into heat", "The changing field drives currents around in the iron too, and the insulation blocks their path."],
            wrong: [["It lets more field into the iron, because the insulation draws it in", "The insulation does nothing for the field. It even takes up a little room that the iron could have used.", "one-part-only"], ["It keeps the coil's current from getting used up in the iron", "The coil is insulated from the iron anyway. What gets lost is energy, and the sheets keep that loss small.", "used-up"]],
            solution: ["The field in the core is always changing, and iron conducts.", "In a solid block, eddy currents would run in big circles and heat it up.", "The insulation between the sheets blocks the big circles. Inside each sheet there's only room for small ones."],
            sense: "Without the sheets, a core like this could get hot enough to burn the insulation on the wires.",
            because: "In a pot on an induction stove you want exactly this heat, so its bottom is one solid piece.",
          };
        },
      ],
      3: [
        (r) => {
          const plate = r.pick(["plate", "dish", "block"]);
          return {
            question: `A small strong magnet floats at rest above a very cold superconducting ${plate}. Above a copper ${plate} it would only come down more slowly. What makes the difference?`,
            right: ["Copper's currents die out, while the superconductor's keep going", "Without resistance a current needs nothing to keep it going, so the push is there even with the magnet at rest."],
            wrong: [["The superconductor is magnetic, and copper isn't", "It isn't a magnet until the magnet comes near. In both of them the push comes from currents.", "copper-not-magnetic"], ["The copper is too thin or the magnet too weak, and otherwise it would float too", "At rest nothing changes, so the currents in the copper die out in a moment. More copper only makes the magnet sink more slowly.", "brake-holds-still"]],
            solution: ["In both cases currents start up as the magnet comes near, and they push it away.", "In copper they lose their energy to resistance. To keep them going the field has to keep changing, so the magnet has to keep sinking.", "In the superconductor there's no resistance. Once the currents have started, they stay, and so does the push."],
            sense: "Floating at rest costs nothing, because a force without motion does no work.",
            because: "Follow the energy. Over copper there's heat the whole time, and only the sinking magnet can pay for it. Over the superconductor there's no heat, so nobody has to pay.",
          };
        },
        (r) => {
          const what = r.pick(["A test train with strong magnets", "A sled with strong magnets", "A test vehicle that carries strong magnets"]);
          return {
            question: `${what} moves over a wide sheet of aluminum, faster and faster. What do the eddy currents in the sheet do to it?`,
            right: ["The drag climbs to a peak and then falls, while the lift keeps growing", "At high speed the eddy currents have no time to die away. They keep the field out of the metal, and that lifts more than it brakes."],
            wrong: [["The drag grows in proportion to the speed, and there's no lift", "At low speed the drag does grow almost in proportion. But that ends once the eddy currents no longer have time to die away.", "one-part-only"], ["Both drag and lift disappear at high speed, because the eddy currents have no time to form", "They form at once. What they don't have time for is dying away.", "one-part-only"]],
            solution: ["At low speed the eddy currents die away quickly, and their energy becomes heat. Something has to pay for that heat, and that's the drag.", "At high speed the magnet has moved on before they've died away, so the field hardly gets into the metal anymore.", "Then the sheet acts almost like a superconductor. It pushes the magnet up, and little is lost to heat."],
            sense: "You can see both curves in the graph in the lesson. With 3 mm of copper the drag peaks at about 11 m/s.",
            because: "Look at the two extremes. At rest there's no drag and no lift. With no resistance at all there would be full lift and no drag. So somewhere between the two, the drag has to rise and then fall.",
          };
        },
        () => ({
          question: "An aluminum ring sits around an iron bar on top of a coil. When you send alternating current through the coil, the ring jumps up. Now you cool the ring in liquid nitrogen and try again. What happens?",
          right: ["It jumps higher", "Cold metal has less resistance. So more current flows, and it lags farther behind the voltage."],
          wrong: [["It jumps just as high, because the voltage in the ring is the same", "The voltage is the same. But the ring now lets much more current flow, and the current is what gets pushed.", "one-part-only"], ["It stays down, because the cold ring sticks to the iron like a magnet", "Aluminum isn't a magnet, cold or warm. Only the ring's current gets it pushed.", "copper-not-magnetic"]],
          solution: ["The changing field makes a voltage around the ring, and that depends only on the field.", "The current is whatever this voltage can drive, so with less resistance it's larger.", "With less resistance the ring's self-inductance also matters more, so the current lags farther behind. Then it runs opposite to the coil's current for more of each cycle."],
          sense: "In lecture halls a cold ring often hits the ceiling.",
          because: "Take it to the extreme. A ring with no resistance at all would keep every change out of itself, and that would give the largest push there is.",
        }),
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} wants to stop a small wind turbine for repairs and connects its two output wires directly to each other. The wind keeps blowing. What does the turbine do?`,
            right: ["It keeps turning, but only very slowly", "Now a large current can flow, and it works against the turning. But without some turning there'd be no current."],
            wrong: [["It stands perfectly still, held by its own current", "At a standstill there'd be no current, so nothing would hold it. It creeps along at the speed where the push just balances the wind.", "brake-holds-still"], ["It spins faster, because no lamp takes its electricity anymore", "With nothing connected, it would. But two joined wires are the easiest path of all, so the current is larger than ever.", "one-part-only"]],
            solution: ["The voltage grows with the speed, and the current is that voltage divided by the resistance.", "The joined wires have hardly any resistance, so even slow turning makes a large current.", "That current holds the turbine back, until it's turning so slowly that the push of the current equals the push of the wind."],
            sense: "That's why a real turbine also gets a mechanical brake before anyone climbs up.",
            because: "The wind is still doing a little work on the blades. The only place that energy can go is heat in the wires, and that takes a current, which takes some turning.",
          };
        },
        (r) => {
          const m = r.pick([20, 25, 30, 40, 50]), cm = r.pick([80, 100, 120, 150, 200]), h = cm / 100, v = r.pick([10, 15, 20, 25]);
          return {
            question: `A ${m} g magnet sinks at a steady ${v} cm/s through a copper pipe ${num(h)} m long. At the top it had ${num((m / 1000) * g * h)} joules of energy because of its height. What happens to that energy?`,
            right: ["It turns into heat in the wall of the pipe", "The magnet doesn't speed up. So everything gravity gives goes into the eddy currents, and they heat the copper."],
            wrong: [["It turns into kinetic energy of the magnet", `The magnet is moving, but at ${v} cm/s it has only about ${num(0.5 * (m / 1000) * (v / 100) ** 2, 2)} joules of that, and it doesn't gain any more on the way.`, "one-part-only"], ["It stays in the magnet, which gets a little stronger", "The magnet is the same before and after. Nothing gets stored in it, and nothing gets taken out.", "used-up"]],
            solution: [`On the way down, gravity does the work m g h = ${num(m / 1000)} × 9.8 × ${num(h)} = ${num((m / 1000) * g * h)} J.`, "The speed is steady, so the kinetic energy doesn't grow.", "So all of it has to go into the eddy currents. They run through a metal with resistance, and there it turns into heat."],
            sense: `It isn't much. Spread over a heavy copper pipe, ${num((m / 1000) * g * h)} joules wouldn't warm your hand.`,
            because: "Drop the magnet into a plastic pipe, and it comes out fast, with all of this energy still in its motion. From the copper pipe it comes out slowly, so the energy must have stayed behind in the pipe.",
          };
        },
      ],
    }),
  },
  {
    id: "coil-goes-on", name: "A coil keeps its current going",
    spot: "A switch opens or closes in a circuit with a coil, an electromagnet or a motor. What happens in the first moment?",
    teach: [
      "In some old houses the pipes bang when you shut a tap quickly. The water in the long pipe was moving, and it can't stop at once. It shoves against whatever is in its way, and for a moment the pressure is far higher than the waterworks ever makes it. The current in a coil is like that water.",
      "Now with numbers. A 12 volt battery feeds 3 amperes to a coil, and next to it a lamp of 60 ohms that takes 12 / 60 = 0.2 amperes. Open the switch. The coil's 3 amperes keep going, and the lamp is the only path left. Pushing 3 amperes through 60 ohms takes 3 × 60 = 180 volts. The coil makes them, out of its field as it dies away. The lamp flashes and may burn out.",
      "Switching on is the same story in reverse. At first there's no current in the coil yet, and it takes a while to grow. So the lamp lights at once, and the coil comes later.",
    ],
    see: {
      demo: { plot: "inductor" },
      guess: "You switch on a coil of 30 mH with 10 ohms at time zero. How large is its current in the very first moment? And if you double the inductance, does the current end up lower, or does it just get there later?",
      saw: "It starts at zero, whatever you set. With 60 mH it still climbs to the same final value, but it needs twice as long, 6.0 instead of 3.0 thousandths of a second to get to 63 percent. A coil doesn't forbid a current. It only holds back sudden changes.",
    },
    plan: [
      "Find the current in the coil just before the switch moves.",
      "Just after, the coil still has the same current. Write that down first.",
      "Look for the paths that are still open. The coil's current has to take one of them.",
      "The voltage there is that current times the resistance, whatever the battery's voltage was.",
    ],
    say: {
      ask: "Why can switching off a coil make a voltage far higher than the battery that fed it?",
      points: ["The current in a coil can't stop at once", "When the switch opens, the current has to find another path", "If that path has a large resistance, it takes a large voltage to push the current through", "The coil makes that voltage from the energy in its field"],
      model: "The battery only got the current going. When the switch opens, the coil keeps that current going for a moment, through whatever path is left. If that path has a hundred times the resistance of the coil, it takes a hundred times the voltage. The coil makes it, and the energy comes from its field as it dies away.",
    },
    step: "A coil acts on itself",
    make: (r, level): Made | null => {
      const what = r.pick(["An electromagnet", "The coil of a lifting magnet", "A large coil", "A lab magnet"]);
      /** Lets a coil charge up from a battery in small steps, until its current is steady, and reads the current. */
      const charged = (V: number, R: number) => { let i = 0; for (let n = 0; n < 4000; n++) i += ((V - i * R) / R) * 0.01; return i; };
      if (level === 1) {
        const I = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), lamp = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), off = r.chance(0.6);
        const start = `${what} takes ${num(I)} amperes, and a lamp next to it on the same battery takes ${num(lamp)} amperes.`;
        if (off) return either(r, {
          question: `${start} You open the switch between the battery and both of them. How much current flows through the lamp in the first moment after that?`,
          right: { value: I, why: `The coil keeps its ${num(I)} amperes going, and the lamp is the only path left.` },
          wrong: [
            { value: lamp, why: "That's what the battery drove through the lamp. Now the coil is driving, and it keeps its own current going.", mistake: "lamp-decides", work: [`The lamp is made for ${num(lamp)} A`] },
            { value: 0, why: "The battery is gone. But the coil's field is still there, and as it dies away it keeps the current going.", mistake: "battery-is-all", work: ["Switch open, no current"] },
            { value: I + lamp, why: "That's what the battery used to supply to both of them together. Now there's a single loop with a single current.", mistake: "one-part-only", work: [`${num(I)} + ${num(lamp)} = ${num(I + lamp)} A`] },
          ],
          typed: { unit: "A", hint: "Which current can't stop at once? And which path is left for it?" },
          solution: ["Just before, the coil has its current and the lamp has its own.", `Just after, the coil's current can't have jumped, so it's still ${num(I)} A.`, `The coil and the lamp now form one loop, so the full ${num(I)} A goes through the lamp.`],
          sense: `That's ${num(I / lamp)} times what the lamp is made for. It flashes, and it may burn out.`,
          proof: () => { let i = I; const dt = 1e-9; for (let n = 0; n < 100; n++) i -= i * 50 * dt; return i; },
        }, 0.5);
        return either(r, {
          question: `${start} That's after both have been on for a while. How much current does the battery supply in the very first moment after you close the switch?`,
          right: { value: lamp, why: "The current in the coil starts from zero. So in the first moment only the lamp takes any." },
          wrong: [
            { value: I + lamp, why: "That's what it supplies later. In the first moment the coil is still holding its current back.", mistake: "one-part-only", work: [`${num(I)} + ${num(lamp)} = ${num(I + lamp)} A`] },
            { value: I, why: "It's the other way around. The lamp comes on at once, and the current in the coil has to grow first.", mistake: "upside-down", work: ["The strong coil first, then the lamp"] },
            { value: 0, why: "It's true that the coil holds back its own current. But the lamp doesn't wait for the coil.", mistake: "one-part-only", work: ["The coil lets nothing through yet"] },
          ],
          typed: { unit: "A", hint: "Which of the two currents can start at once, and which one has to grow?" },
          solution: ["Before you close the switch there's no current in the coil.", "The current in a coil can't jump, so just after you close it, it's still zero.", `The lamp has no delay like that. It takes its ${num(lamp)} A at once, and that's all the battery has to supply.`],
          sense: `A moment later the coil's current has grown, and the battery supplies ${num(I + lamp)} A.`,
          proof: () => { let i = 0; const dt = 1e-7; for (let n = 0; n < 10; n++) i += (I - i) * dt; return lamp + i; },
        }, 0.5);
      }
      const V = r.pick([6, 9, 12, 24, 36, 48]), Rc = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8]), I = V / Rc, Rl = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), usual = V / Rl, U = I * Rl;
      if (I < 1 || I > 20 || U > 1500 || !Number.isInteger(round(I * 100, 6))) return null;
      const both = `${what} with a resistance of ${num(Rc)} ${Rc === 1 ? "ohm" : "ohms"} and a lamp with ${Rl} ohms are connected side by side to a ${V} volt battery.`;
      if (level === 2) {
        const power = r.chance(0.4), k = I / usual;
        if (power) return either(r, {
          question: `${both} You open the switch between the battery and both of them. How many times its usual power does the lamp get in the first moment?`,
          right: { value: k * k, why: `Its current goes from ${num(usual)} A to ${num(I)} A, ${num(k)} times as much. The power goes as the square: ${num(k)}² = ${num(k * k)}.` },
          wrong: [
            { value: k, why: "That's the factor for the current. The power goes as its square, because the voltage across the lamp grows by the same factor.", mistake: "wrong-power", work: [`${num(I)} / ${num(usual)} = ${num(k)}`] },
            { value: 1, why: "The lamp doesn't choose its current. The coil keeps its own current going, and that's much larger.", mistake: "lamp-decides", work: ["The same lamp, the same power"] },
            { value: I * U, why: "That's the power in watts. The question asks how many times the usual power it is.", mistake: "stopped-early", work: [`${num(I)}² × ${Rl} = ${num(I * U)} W`] },
            { value: I, why: `${num(I)} A is the current in the coil. Compare it with the lamp's usual current, and then square.`, mistake: "stopped-early", work: [`${V} / ${num(Rc)} = ${num(I)} A`] },
          ],
          typed: { unit: "times", hint: "First find the two currents, the lamp's own and the coil's. The power in a resistance is I² R." },
          solution: [`Before, the coil takes ${V} / ${num(Rc)} = ${num(I)} A, and the lamp ${V} / ${Rl} = ${num(usual)} A.`, `Just after the switch opens, the coil's ${num(I)} A has to go through the lamp.`, `That's ${num(I)} / ${num(usual)} = ${num(k)} times its usual current.`, `The power is I² R, and R is the same. So the power is ${num(k)}² = ${num(k * k)} times as large.`],
          sense: "It only lasts a moment, but that can melt a thin lamp wire. A real one also gets hotter, so its resistance grows. The coil still sets the current, so that makes the factor even larger.",
          proof: () => (charged(V, Rc) ** 2 * Rl) / (V * charged(V, Rl)),
        });
        return either(r, {
          question: `${both} You open the switch between the battery and both of them. How large is the voltage across the lamp in the first moment?`,
          right: { value: U, why: `The coil had ${V} / ${num(Rc)} = ${num(I)} A and keeps it going, now through the lamp. That takes ${num(I)} × ${Rl} = ${num(U)} V.` },
          wrong: [
            { value: V, why: "That's the battery's voltage, and the battery is cut off. Now the coil sets the current, and the voltage follows.", mistake: "lamp-decides", work: [`The lamp has its ${V} V, as before`] },
            { value: I, why: `${num(I)} is the current, in amperes. Now find the voltage that pushes it through the lamp.`, mistake: "stopped-early", work: [`${V} / ${num(Rc)} = ${num(I)}`] },
            { value: V * Rl, why: "You multiplied the battery's voltage by the lamp's resistance. Find the current in the coil first, and multiply that.", mistake: "upside-down", work: [`${V} × ${Rl} = ${num(V * Rl)}`] },
            { value: 0, why: "It seems that without the battery nothing could drive a current. But the coil's field is dying away, and that makes a voltage.", mistake: "battery-is-all", work: ["Battery off, voltage zero"] },
            { value: (V * Rc) / Rl, why: "The two resistances traded places. The coil's own resistance gives you the current, and the lamp's gives you the voltage.", mistake: "upside-down", work: [`${V} / ${Rl} × ${num(Rc)} = ${num((V * Rc) / Rl)} V`] },
          ],
          typed: { unit: "V", hint: "How much current did the coil have? It's still flowing, and it has to go through the lamp." },
          solution: [`Before, the current in the coil is ${V} / ${num(Rc)} = ${num(I)} A.`, "Just after the switch opens it's still the same, and the lamp is the only path left.", `Pushing ${num(I)} A through ${Rl} ohms takes ${num(I)} × ${Rl} = ${num(U)} V, and the coil makes that voltage.`],
          sense: `That's ${num(U / V)} times the battery's voltage. It's why switches for large magnets have to be built with care.`,
          proof: () => { let i = charged(V, Rc), heat = 0; const dt = 1e-8, first = i; for (let n = 0; n < 100; n++) { heat += i * i * Rl * dt; i -= i * (Rl + Rc) * dt; } return heat / (100 * dt) / first; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const most = r.pick([30, 40, 50, 60, 80, 100, 120, 150, 200]), R = most / I, waste = (V * V) / R;
        if (most < 2 * V) return null;
        return either(r, {
          question: `${what} takes ${many(I, "ampere")} from a ${V} volt battery. When you switch it off, the voltage must not go above ${most} volts. So a resistor is connected side by side with the coil and stays there all the time. Its resistance is as large as that limit allows. How much power does the resistor waste while the magnet is on?`,
          right: { value: waste, why: `Its resistance can be at most ${most} / ${num(I)} = ${num(R)} Ω. While the magnet is on it gets ${V} V, so it takes ${V}² / ${num(R)} = ${num(waste)} W.` },
          wrong: [
            { value: I * I * R, why: "That's its power in the first moment after you switch off. While the magnet is on, the resistor only gets the battery's voltage.", mistake: "one-part-only", work: [`${num(I)}² × ${num(R)} = ${num(I * I * R)} W`] },
            { value: R, why: `${num(R)} is the resistance, in ohms. Now find the power it takes from the battery.`, mistake: "stopped-early", work: [`${most} / ${num(I)} = ${num(R)}`] },
            { value: V * I, why: "That's the power of the coil. The resistor next to it takes its own share, and that depends on its own resistance.", mistake: "one-part-only", work: [`${V} × ${num(I)} = ${num(V * I)} W`] },
          ],
          typed: { unit: "W", hint: "In the first moment after you switch off, the coil's current goes through the resistor, and that gives you R. Then connect that resistor to the battery." },
          solution: [`Just after you switch off, the coil's full ${num(I)} A goes through the resistor. The voltage is ${num(I)} × R, and it can be at most ${most} V.`, `So R can be at most ${most} / ${num(I)} = ${num(R)} Ω.`, `While the magnet is on, this resistor gets the battery's ${V} V. It takes ${V} / ${num(R)} = ${num(V / R)} A.`, `Power = voltage × current = ${V} × ${num(V / R)} = ${num(waste)} W.`],
          sense: `The magnet itself takes ${num(V * I)} W, so this is ${num((100 * waste) / (V * I))} percent more. A smaller resistance would keep the voltage even lower, but it would waste more.`,
          proof: () => { const R2 = solve((q) => charged(V, Rc) * q - most, 0.1, 1e4); return V * charged(V, R2); },
        });
      }
      if (kind === 1) {
        const all = I * (Rl + Rc);
        if (Rc / Rl < 0.08) return null;
        return either(r, {
          question: `${both} You open the switch between the battery and both of them. In the first moment the coil has to push its current through the lamp and through its own wire. How large a voltage does its dying field make?`,
          right: { value: all, why: `The current is still ${V} / ${num(Rc)} = ${num(I)} A, and the whole loop has ${Rl} + ${num(Rc)} = ${num(Rl + Rc)} Ω. That takes ${num(all)} V.` },
          wrong: [
            { value: U, why: "That's what the lamp needs. The current also has to get through the coil's own wire.", mistake: "one-part-only", work: [`${num(I)} × ${Rl} = ${num(U)} V`] },
            { value: V, why: "That's the battery's voltage. The battery isn't part of this loop anymore.", mistake: "lamp-decides", work: [`${V} V, as before`] },
            { value: usual * (Rl + Rc), why: "You used the current the lamp had before. Now the current in the loop is the coil's.", mistake: "lamp-decides", work: [`${V} / ${Rl} = ${num(usual)} A`, `${num(usual)} × ${num(Rl + Rc)} = ${num(usual * (Rl + Rc))} V`] },
          ],
          typed: { unit: "V", hint: "There's one loop and one current. What's the total resistance around it?" },
          solution: [`Before, there's ${V} / ${num(Rc)} = ${num(I)} A in the coil. Just after the switch opens that's still true.`, `The loop now consists of the lamp and the coil's own wire: ${Rl} + ${num(Rc)} = ${num(Rl + Rc)} ohms.`, `So the field has to make ${num(I)} × ${num(Rl + Rc)} = ${num(all)} V.`],
          sense: `Of that, ${num(U)} V is across the lamp, and ${num(all - U)} V goes into the coil's own wire. That second part is exactly what the battery supplied before.`,
          // The power that the current turns into heat in both places, divided by the current.
          proof: () => { const i = charged(V, Rc); return (i * i * Rl + i * i * Rc) / i; },
        });
      }
      const share = r.pick([[2, "half"], [3, "a third"], [4, "a quarter"], [5, "a fifth"], [10, "a tenth"]] as const), now = I / share[0], k = now / usual;
      if (k < 1.5) return null;
      return either(r, {
        question: `${both} You open the switch between the battery and both of them. A short time later the current has fallen to ${share[1]} of what the coil had. How many times its usual power is the lamp getting now?`,
        right: { value: k * k, why: `The current is ${num(I)} / ${share[0]} = ${num(now)} A, which is ${num(k)} times the usual ${num(usual)} A. So the power is ${num(k)}² = ${num(k * k)} times as large.` },
        wrong: [
          { value: k, why: "That's the factor for the current. The power goes as its square.", mistake: "wrong-power", work: [`${num(now)} / ${num(usual)} = ${num(k)}`] },
          { value: (I / usual) ** 2 / share[0], why: `The current has fallen to ${share[1]}. The power goes as the square, so it has fallen by more than that.`, mistake: "wrong-power", work: [`(${num(I)} / ${num(usual)})² / ${share[0]} = ${num((I / usual) ** 2 / share[0])}`] },
          { value: (I / usual) ** 2, why: `That was true in the very first moment. Since then the current has fallen to ${share[1]}.`, mistake: "one-part-only", work: [`(${num(I)} / ${num(usual)})² = ${num((I / usual) ** 2)}`] },
          { value: 1 / share[0], why: "You started from the lamp's own current. But the current going through it was the coil's.", mistake: "lamp-decides", work: [`1 / ${share[0]} = ${num(1 / share[0])}`] },
        ],
        typed: { unit: "times", hint: "Find the current the coil had, and then what's left of it now. Compare that with the lamp's usual current, and remember I² R." },
        solution: [`The coil had ${V} / ${num(Rc)} = ${num(I)} A. Now ${num(I)} / ${share[0]} = ${num(now)} A is left, and it goes through the lamp.`, `Usually the lamp gets ${V} / ${Rl} = ${num(usual)} A.`, `That's ${num(now)} / ${num(usual)} = ${num(k)} times the current.`, `The power is I² R, so it's ${num(k)}² = ${num(k * k)} times as large.`],
        sense: "Even now, with much of the current gone, the lamp is still brighter than it ever was on the battery.",
        proof: () => { let i = charged(V, Rc); const end = i / share[0]; while (i > end) i -= i * 1e-5; return (i * i * Rl) / (V * charged(V, Rl)); },
      });
    },
  },
  {
    id: "turning-field", name: "Pulled along by a turning field",
    spot: "A field turns, or a magnet turns under a metal disc, and something made of metal follows it. How fast does it go, and why not just as fast?",
    teach: [
      "A raft drifts down a river, dragging a heavy rope along the bottom. If it went exactly as fast as the water, no water would flow past it and nothing would push it, so the rope would slow it down. Once it's a little slower than the river, water flows past and pushes. The raft settles at the speed where that push is just enough to drag the rope.",
      "In an induction motor the turning field is the river and the rotor is the raft. Say the field turns 50 times a second, which is 3,000 turns a minute, and the rotor makes 2,900. Then the field gains 100 turns a minute on the rotor. That small difference is what changes the field in its copper bars, drives currents in them and pulls the rotor along.",
      "Give the motor more work, and it falls behind a little more. The field moves past it faster, so the currents grow and the pull grows. It finds the right speed all by itself.",
    ],
    see: {
      demo: { plot: "eddydrag" },
      guess: "Read the speed in this graph as the difference, meaning how much faster the magnet moves than the metal. How strong is the drag that pulls the metal along when the difference is zero? And does it keep growing as the metal falls farther behind?",
      saw: "With no difference there's no pull at all, so the metal can never quite catch up. For small differences the pull grows in proportion. But with 3 mm of copper it peaks at a difference of 11.3 m/s, and beyond that it gets weaker. If you load a motor too heavily, it falls so far behind that it stalls.",
    },
    plan: [
      "Write down how fast the field turns and how fast the metal turns, both in the same unit.",
      "Take the difference. That's how fast the field moves past the metal.",
      "Only this difference makes the voltage, the current and the pull.",
      "For a percentage, compare the difference with the speed of the field.",
    ],
    say: {
      ask: "Why can't an induction motor ever turn quite as fast as its field?",
      points: ["The pull comes from currents in the rotor", "Those currents come from the field changing in the rotor", "At the same speed, the rotor would see a field at rest", "Then there'd be no current and no pull, and it would fall behind again"],
      model: "No wires bring any current to the rotor. Its currents come only from the field moving past it. If it turned exactly as fast as the field, then seen from the rotor the field would stand still. Nothing would change, so there'd be no current and no pull, and any friction would slow it down. So it always runs a little behind.",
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
            question: `In the motor of ${an(small)} the field turns ${f} times a second. Under load the rotor turns ${s} percent more slowly than the field. How many ${unit} does the rotor make?`,
            right: { value: slow * k, why: `${s} percent of ${f} is ${num((f * s) / 100)}. So it makes ${f} − ${num((f * s) / 100)} = ${num(slow)} turns a second${perMinute ? `, which is ${num(slow * 60)} a minute` : ""}.` },
            wrong: [
              { value: f * k, why: "That's how fast the field turns. The rotor falls behind it.", mistake: "moves-with-field", work: [`The field makes ${num(f * k)} ${unit}, and it takes the rotor along`] },
              { value: perMinute ? slow : f * 60 * (1 - s / 100), why: perMinute ? "That's right for one second. A minute has 60 of them." : "That's for a minute. The question asks for a second.", mistake: "units-slipped", work: [perMinute ? `${f} − ${num((f * s) / 100)} = ${num(slow)}` : `${num(slow)} × 60 = ${num(slow * 60)}`] },
              { value: ((f * s) / 100) * k, why: "That's how far it falls behind. The rotor itself makes the rest.", mistake: "stopped-early", work: [`${num(f * k)} × ${s} / 100 = ${num(((f * s) / 100) * k)}`] },
            ],
            typed: { unit, hint: `How much is ${s} percent of the field's turns? The rotor makes that many fewer.` },
            solution: [`The field makes ${num(f * k)} ${unit}.`, `${s} percent of that is ${num(((f * s) / 100) * k)}, and that's how far the rotor falls behind.`, `So it makes ${num(f * k)} − ${num(((f * s) / 100) * k)} = ${num(slow * k)} ${unit}.`],
            sense: "It has to be slower than the field, because at the same speed the rotor would have no current and no pull. Small motors like this one fall far behind, and large ones by only a few percent.",
            proof: () => solve((n) => passes(f, n) / 60 - (f * s) / 100, 0, f - 1e-6) * k,
          };
        }
        const way = r.int(0, 1), behind = r.pick(way ? [0.5, 0.8, 1.2, 1.5, 2, 2.5, 3] : [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), n = f - behind;
        return {
          question: way ? `The field in the motor of ${an(what)} turns ${f} times a second, and the rotor turns ${num(n)} times. How often does the field pass the rotor in one second?` : `A magnet turns ${f} times a second under a copper disc, and it drags the disc along at ${num(n)} turns a second. How many turns a second does the magnet make, seen from the disc?`,
          right: { value: behind, why: `Only the difference counts: ${f} − ${num(n)} = ${num(behind)}.` },
          wrong: [
            { value: f, why: "That's how fast it turns as you see it. The metal turns along with it, nearly as fast.", mistake: "moves-with-field", work: [`The ${way ? "field" : "magnet"} turns ${f} times a second`] },
            { value: f + n, why: "You added the two. They turn the same way, so the metal nearly keeps up.", mistake: "moves-with-field", work: [`${f} + ${num(n)} = ${num(f + n)}`] },
            { value: n, why: `That's how fast the metal turns as you see it. The question is how fast the ${way ? "field" : "magnet"} moves past it.`, mistake: "moves-with-field", work: [`The ${way ? "rotor" : "disc"} turns ${num(n)} times a second`] },
          ],
          typed: { unit: way ? "times" : "turns a second", hint: `Imagine sitting on the ${way ? "rotor" : "disc"}. How does the ${way ? "field" : "magnet"} move, seen from there?` },
          solution: ["Both turn the same way.", `In one second the ${way ? "field" : "magnet"} makes ${f} turns and the ${way ? "rotor" : "disc"} makes ${num(n)}.`, `So the ${way ? "field" : "magnet"} gets ahead by ${f} − ${num(n)} = ${many(behind, "turn")} every second.`],
          sense: "All the currents in the metal come from this small difference.",
          proof: () => passes(f, n) / 60,
        };
      }
      if (level === 2) {
        const field = f * 60, s = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), n = field * (1 - s / 100), percent = r.chance(0.5);
        if (!Number.isInteger(n) || (!percent && field - n === 60)) return null;
        return {
          question: `The field in the motor of ${an(what)} turns ${f} times a second. A counter on the shaft shows ${num(n)} turns a minute. ${percent ? "By what percent does the rotor fall behind the field?" : "How often does the field pass a copper bar of the rotor in one second?"}`,
          right: percent ? { value: s, why: `The field makes ${f} × 60 = ${num(field)} turns a minute. ${num(field)} − ${num(n)} = ${num(field - n)}, and that's ${num(s)} percent of ${num(field)}.` } : { value: (field - n) / 60, why: `The field makes ${num(field)} turns a minute, so it gains ${num(field - n)} a minute. That's ${num((field - n) / 60)} a second.` },
          wrong: percent ? [
            { value: 100 - s, why: "That's the rotor's speed as a percentage of the field's. The question asks how much is missing.", mistake: "stopped-early", work: [`${num(n)} / ${num(field)} = ${num(1 - s / 100)}`] },
            { value: field - n, why: `${num(field - n)} is how many turns the rotor loses each minute. Compare that with the ${num(field)} turns of the field.`, mistake: "stopped-early", work: [`${num(field)} − ${num(n)} = ${num(field - n)}`] },
            { value: (f * s) / 100, why: "That's the difference in turns a second. Compare it with how many turns the field makes in a second.", mistake: "stopped-early", work: [`${f} − ${num(n / 60)} = ${num((f * s) / 100)}`] },
            { value: ((n - f) / f) * 100, why: "You compared turns a minute with turns a second. Put both in the same unit first.", mistake: "units-slipped", work: [`(${num(n)} − ${f}) / ${f} = ${num((n - f) / f)}`] },
          ] : [
            { value: f, why: "That's how often it would pass a bar at rest. But the rotor is moving along with the field, nearly as fast.", mistake: "moves-with-field", work: [`${f} times a second`] },
            { value: s / 100, why: "That's the fraction by which the rotor falls behind. The question asks how many times the field passes in a second.", mistake: "stopped-early", work: [`${num(field - n)} / ${num(field)} = ${num(s / 100)}`] },
            { value: field - n, why: "That's how often in a minute. The question asks for one second.", mistake: "units-slipped", work: [`${num(field)} − ${num(n)} = ${num(field - n)}`] },
            { value: n / 60, why: "That's how often the rotor itself turns in a second. Now compare it with the field.", mistake: "stopped-early", work: [`${num(n)} / 60 = ${num(n / 60)}`] },
          ],
          typed: { unit: percent ? "%" : "times", hint: "Put both in the same unit first. Then take the difference." },
          solution: percent ? [`In a minute the field makes ${f} × 60 = ${num(field)} turns.`, `The rotor makes ${num(n)}, so it falls behind by ${num(field - n)}.`, `${num(field - n)} / ${num(field)} = ${num(s / 100)}, which is ${num(s)} percent.`] : [`In a minute the field makes ${f} × 60 = ${num(field)} turns, and the rotor makes ${num(n)}.`, `So in a minute the field passes each bar ${num(field)} − ${num(n)} = ${many(field - n, "time")}.`, `In one second that's ${num(field - n)} / 60 = ${many((field - n) / 60, "time")}.`],
          sense: percent ? "A few percent is normal for a motor like this under load." : `So the current in the bars swings slowly, only about ${many((field - n) / 60, "time")} a second, though the supply swings much faster.`,
          proof: () => (percent ? (passes(f, n / 60) / 60 / f) * 100 : passes(f, n / 60) / 60),
        };
      }
      const field = f * 60, kind = r.int(0, 2);
      if (kind === 0) {
        const s1 = r.pick([1, 1.5, 2, 2.5]), k = r.pick([1.5, 2, 3]), n1 = field * (1 - s1 / 100), n2 = field * (1 - (s1 * k) / 100), lost1 = field - n1;
        if (!Number.isInteger(n1) || !Number.isInteger(n2)) return null;
        const more = k === 1.5 ? "one and a half times" : k === 2 ? "twice" : "three times";
        return {
          question: `The field in the motor of ${an(what)} turns ${num(field)} times a minute. With its usual load the rotor makes ${num(n1)} turns a minute. Now it has to pull ${more} as hard. For small differences, the pull is proportional to how far the rotor falls behind. How many turns a minute does it fall behind the field now?`,
          right: { value: lost1 * k, why: `Before, it fell behind by ${num(field)} − ${num(n1)} = ${num(lost1)} turns a minute. For ${by(k)} the pull it needs ${by(k)} as much: ${num(lost1 * k)}.` },
          wrong: [
            { value: lost1, why: "That's with the usual load. A harder pull needs larger currents, and those need a larger difference.", mistake: "one-part-only", work: [`${num(field)} − ${num(n1)} = ${num(lost1)}`] },
            { value: lost1 / k, why: "It's the other way around. The harder it has to pull, the more it falls behind.", mistake: "upside-down", work: [`${num(lost1)} / ${num(k)} = ${num(lost1 / k)}`] },
            { value: lost1 * k * k, why: "You used the factor twice. The pull is proportional to the difference, not to its square.", mistake: "wrong-power", work: [`${num(lost1)} × ${num(k)} × ${num(k)} = ${num(lost1 * k * k)}`] },
            { value: n2, why: "That's how fast the rotor turns now. The question asks how far it falls behind.", mistake: "stopped-early", work: [`${num(field)} − ${num(lost1 * k)} = ${num(n2)}`] },
          ],
          typed: { unit: "turns a minute", hint: "How far did it fall behind before? The pull is proportional to that." },
          solution: [`With the usual load it falls behind by ${num(field)} − ${num(n1)} = ${num(lost1)} turns a minute.`, "That difference drives the currents in the rotor, and they make the pull.", `For ${by(k)} the pull, the difference has to be ${by(k)} as large: ${num(lost1)} × ${num(k)} = ${num(lost1 * k)}.`, `So the rotor now makes ${num(field)} − ${num(lost1 * k)} = ${num(n2)} turns a minute.`],
          sense: `It pulls ${more} as hard, and the speed has only dropped from ${num(n1)} to ${num(n2)}. You'd hardly notice, and that's what makes this motor so useful.`,
          // Let the rotor find its speed by itself: it gets faster or slower until pull and load are equal.
          proof: () => { const pull = (n: number) => (field - n) / lost1; let n = field; for (let i = 0; i < 20000; i++) n += (pull(n) - k) * lost1 * 0.01; return field - n; },
        };
      }
      if (kind === 1) {
        const V0 = r.pick([20, 40, 50, 60, 80, 100]), s = r.pick([2, 2.5, 3, 4, 5]), n = field * (1 - s / 100), V = (V0 * s) / 100;
        if (!Number.isInteger(n)) return null;
        return {
          question: `The field in a large motor turns ${num(field)} times a minute. When the rotor is held still, the field makes ${V0} V in its winding. What voltage does it make there when the rotor runs at ${num(n)} turns a minute?`,
          right: { value: V, why: `The field passes the rotor only ${num(field - n)} times a minute instead of ${num(field)}. So the voltage is ${V0} × ${num(field - n)} / ${num(field)} = ${num(V)} V.` },
          wrong: [
            { value: V0, why: "The field is as strong as before. But seen from the running rotor, it changes much more slowly.", mistake: "field-not-change", work: [`The same field, the same ${V0} V`] },
            { value: (V0 * n) / field, why: "You went by how fast the rotor turns. What counts is how fast the field moves past it, and that's the rest.", mistake: "moves-with-field", work: [`${V0} × ${num(n)} / ${num(field)} = ${num((V0 * n) / field)} V`] },
            { value: V0 * (1 + n / field), why: "You added the two speeds. The rotor and the field turn the same way, so only the difference counts.", mistake: "moves-with-field", work: [`${V0} × (${num(field)} + ${num(n)}) / ${num(field)} = ${num(V0 * (1 + n / field))} V`] },
          ],
          typed: { unit: "V", hint: "The voltage depends on how fast the field changes in the rotor. How often does the field pass it now?" },
          solution: [`When it's held still, the rotor sees the field pass ${num(field)} times a minute, and that makes ${V0} V.`, `When it's running, it sees the field pass only ${num(field)} − ${num(n)} = ${num(field - n)} times a minute.`, `The voltage is proportional to that: ${V0} × ${num(field - n)} / ${num(field)} = ${num(V)} V.`],
          sense: "Just after you switch it on, the rotor isn't turning yet, so it gets the full voltage. That's why this kind of motor draws a large current at the start too.",
          proof: () => { const steep = (turns: number) => slope((t) => Math.sin(2 * Math.PI * turns * t), 0, 1e-6); return (V0 * steep((field - n) / 60)) / steep(field / 60); },
        };
      }
      // Large enough that the speed of the field itself does not count as right.
      const swing = r.pick([2, 2.5, 3, 4, 4.5, 5, 6, 7.5, 8, 9]), over = r.chance(0.3), n = (over ? f + swing : f - swing) * 60;
      if (swing / f < 0.07 || swing / f > 0.2) return null;
      return {
        question: `The field of a machine turns ${f} times a second. A probe shows that the current in the bars of its rotor swings back and forth ${num(swing)} ${swing === 1 ? "time" : "times"} a second, once each time the field passes. ${over ? "The rotor isn't pulling a load. Instead, a wind turbine drives it, so it runs ahead of the field" : `The machine is driving ${an(what)}`}. How many turns a minute does the rotor make?`,
        right: { value: n, why: `The field and the rotor differ by ${many(swing, "turn")} a second, so the rotor makes ${f} ${over ? "+" : "−"} ${num(swing)} = ${num(n / 60)} turns a second. Times 60, that's ${num(n)}.` },
        wrong: [
          { value: f * 60, why: "That's the speed of the field. A rotor going just as fast would see a field at rest, and no current would swing in its bars.", mistake: "moves-with-field", work: [`${f} × 60 = ${num(f * 60)}`] },
          { value: swing * 60, why: "That's how fast the field moves past the rotor. The rotor itself is nearly as fast as the field.", mistake: "moves-with-field", work: [`${num(swing)} × 60 = ${num(swing * 60)}`] },
          { value: n / 60, why: "That's for one second. The question asks for a minute.", mistake: "units-slipped", work: [`${f} ${over ? "+" : "−"} ${num(swing)} = ${num(n / 60)}`] },
          { value: (over ? f - swing : f + swing) * 60, why: over ? "That would be a motor under load, which falls behind. This one is being driven ahead of the field." : "A motor that has to work falls behind the field. It can't run ahead of it.", mistake: over ? "one-part-only" : "helps-itself", work: [`(${f} ${over ? "−" : "+"} ${num(swing)}) × 60 = ${num((over ? f - swing : f + swing) * 60)}`] },
        ],
        typed: { unit: "turns a minute", hint: "How many turns a second separate the rotor from the field? And is this rotor faster or slower than the field?" },
        solution: ["The current in a bar swings once each time the field passes it.", `So the field and the rotor differ by ${num(swing)} ${swing === 1 ? "turn" : "turns"} a second.`, over ? `The wind drives the rotor ahead of the field, so it makes ${f} + ${num(swing)} = ${num(n / 60)} turns a second.` : `A motor with a load falls behind the field, so it makes ${f} − ${num(swing)} = ${num(n / 60)} turns a second.`, `In a minute that's ${num(n / 60)} × 60 = ${num(n)} turns.`],
        sense: over ? "When the rotor is ahead of the field, the currents hold it back, and the machine delivers power to the supply. Many wind turbines work this way." : "A probe like this tells you the speed of a motor without touching the shaft.",
        proof: () => solve((q) => passes(Math.max(f, q), Math.min(f, q)) / 60 - swing, over ? f : f - 10, over ? f + 10 : f) * 60,
      };
    },
  },
  {
    id: "power-line", name: "High voltage, small loss",
    spot: "Power goes to a house or a town through a line that has a resistance, and you're asked for the current, the loss or the best voltage.",
    teach: [
      "Suppose you have to carry 1,000 dollars across town. In one dollar bills that's a bulging bag, but in hundred dollar bills it fits in your pocket. The value is the same, and what weighs you down is the number of bills. In a power line the coulombs are the bills, and the volts are printed on them. At 100,000 volts each coulomb brings 100,000 joules, so only a few of them have to make the trip each second.",
      "The line suffers from the number of coulombs per second, which is the current, and it suffers twice. More current means that more charges go through, and also that each of them needs a harder push to get through. So the heat goes as the square of the current: I² R.",
      "Ten times the voltage means a tenth of the current and a hundredth of the loss. That's the whole reason for the tall towers.",
    ],
    plan: [
      "Find the current first. It's the power that arrives / the voltage at that end.",
      "The loss in the line is I² R, with the current in amperes and the resistance of the whole line.",
      "Never put the line's voltage into V² / R. Along the line there's only I R.",
      "Compare the loss with the power that arrives. A good line loses a few percent.",
    ],
    say: {
      ask: "If high voltage is so dangerous, why don't we send electricity to towns at the 230 or 120 volts we use at home?",
      points: ["The same power at a low voltage takes a huge current", "The heat in the line goes as the square of the current", "At a low voltage nearly everything would be lost along the way", "Transformers lower the voltage again near the houses"],
      model: "Power is voltage times current. At 230 volts a town would need tens of thousands of amperes, and the heat in the line grows as the square of that, so nearly all of it would be lost along the way. With a thousand times the voltage you need a thousandth of the current, and the loss is a millionth. Near the houses a transformer lowers the voltage again.",
    },
    step: "Sending it far away",
    before: { lesson: "work", what: "power, the work done each second" },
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
            { value: V / P, why: "Your fraction is upside down. More power has to mean more current.", mistake: "upside-down", work: [`${num(V)} / ${whole(P)} = ${num(V / P)}`] },
            { value: P * V, why: "You multiplied. But at a higher voltage each unit of charge brings more energy, so you need fewer of them.", mistake: "upside-down", work: [`${whole(P)} × ${num(V)} = ${whole(P * V)}`] },
            { value: P / V / 1000, why: "A factor of a thousand got lost somewhere. If you put in plain watts and volts, you get amperes.", mistake: "units-slipped", work: [`${num(P / 1000)} / ${num(V)} = ${num(P / V / 1000)}`] },
          ],
          typed: { unit: "A", hint: "Power = voltage × current. Solve it for the current." },
          solution: [`A volt is a joule per coulomb, so here each coulomb brings ${num(V)} joules.`, `The power is ${whole(P)} joules every second.`, `That takes ${whole(P)} / ${num(V)} = ${num(I)} coulombs every second, which is ${num(I)} A.`],
          sense: `At ten times the voltage it would only be ${num(I / 10)} A.`,
          proof: () => solve((i) => i * V - P, 1e-3, 1e5),
        });
        if (kind === 1) return either(r, {
          question: `A line with a resistance of ${ohm} carries a current of ${num(I)} amperes. How much power does the line itself turn into heat, in watts?`,
          right: { value: loss, why: `I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W.` },
          wrong: [
            { value: I * R, why: "That's the voltage along the line, in volts. Multiply by the current once more to get the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
            { value: I * R * R, why: "The square belongs to the current, not to the resistance.", mistake: "upside-down", work: [`${num(I)} × ${num(R)}² = ${num(I * R * R)}`] },
            { value: 2 * I * R, why: `Squaring means multiplying a number by itself, ${num(I)} × ${num(I)}. You doubled it instead.`, mistake: "wrong-power", work: [`2 × ${num(I)} × ${num(R)} = ${num(2 * I * R)}`] },
          ],
          typed: { unit: "W", hint: "The heat in a resistance is I² R." },
          solution: [`Pushing ${num(I)} A through ${num(R)} Ω takes ${num(I)} × ${num(R)} = ${many(I * R, "volt")} along the line.`, `Power = voltage × current = ${num(I * R)} × ${num(I)} = ${whole(loss)} W, which is the same as I² R.`],
          sense: loss > 5000 ? `That's as much as ${num(Math.round(loss / 2000), 2)} electric kettles, spread over the whole line.` : "Spread over a long line, that's too little heat for anyone to feel.",
          proof: () => lost(I),
        });
        const k = r.pick([2, 3, 4, 5, 10, 20]), W = r.pick(P < 1e5 ? [1, 2, 3, 4, 5, 8] : P < 3e6 ? [20, 40, 50, 80, 100, 200] : [200, 400, 500, 800, 900]);
        return either(r, {
          question: `A line loses ${num(W)} kilowatts as heat on the way to ${who.toLowerCase()}. Now the same power is delivered at ${k} times the voltage. How much does the line lose then, in kilowatts?`,
          right: { value: W / (k * k), why: `The current is 1/${k} of what it was, and the heat goes as its square: ${num(W)} / ${k * k} = ${num(W / (k * k))} kW.` },
          wrong: [
            { value: W / k, why: "That's what happens to the current. The heat goes as the square of the current.", mistake: "wrong-power", work: [`${num(W)} / ${k} = ${num(W / k)}`] },
            { value: W * k * k, why: "That would be true if the current went up with the voltage. For the same power it goes down.", mistake: "wrong-voltage", work: [`V² / R: ${num(W)} × ${k * k} = ${num(W * k * k)}`] },
            { value: W, why: "It's true that the delivered power is the same. But now it takes less current.", mistake: "one-part-only", work: ["The same power, the same loss"] },
          ],
          typed: { unit: "kW", hint: "If the power stays the same and the voltage goes up, what happens to the current? The heat goes as its square." },
          solution: [`Power = voltage × current. At ${k} times the voltage, the same power needs only 1/${k} of the current.`, `The heat in the line is I² R, so it falls to 1/${k} × 1/${k} = 1/${k * k}.`, `${num(W)} / ${k * k} = ${num(W / (k * k))} kW.`],
          sense: "It's the same line and the same power. Only the voltage is different.",
          proof: () => W * (lost(I / k) / lost(I)),
        });
      }
      const share = loss / P;
      if (level === 2) {
        if (share < 0.002 || share > 0.35 || I < 5) return null;
        const percent = r.chance(0.4), big = loss >= 1e5, unit = percent ? "%" : big ? "kW" : loss >= 2000 ? "kW" : "W", scale = percent ? 100 / P : unit === "kW" ? 1e-3 : 1, drop = I * R;
        return either(r, {
          question: `${who} takes ${watts(P)}, delivered at ${num(V)} volts. The line that brings it has a resistance of ${ohm}. ${percent ? "How large is the loss in the line, as a percentage of the power that arrives?" : `How much power is lost in the line, in ${unit === "kW" ? "kilowatts" : "watts"}?`}`,
          right: { value: loss * scale, why: `The current is ${whole(P)} / ${num(V)} = ${num(I)} A. The line takes ${num(I)}² × ${num(R)} = ${whole(loss)} W${percent ? `, which is ${num(share * 100)} percent` : unit === "kW" ? `, or ${num(loss / 1000)} kW` : ""}.` },
          wrong: [
            { value: ((V * V) / R) * scale, why: `The ${num(V)} V is between the two wires, not along the line. Along the line there's only ${num(I)} × ${num(R)} = ${num(drop)} V.`, mistake: "wrong-voltage", work: [`${num(V)}² / ${num(R)} = ${whole((V * V) / R)} W`] },
            { value: I * R * scale, why: "That's the voltage along the line. Multiply by the current once more to get the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(drop)}`] },
            percent ? { value: loss / 1000, why: "That's the loss in kilowatts. The question asks for a percentage of the power that arrives.", mistake: "stopped-early", work: [`${num(I)}² × ${num(R)} = ${whole(loss)} W`] }
              : { value: I, why: `${num(I)} is the current, in amperes. Now find out how much heat it makes in the line.`, mistake: "stopped-early", work: [`${whole(P)} / ${num(V)} = ${num(I)}`] },
            { value: P * scale * (percent ? R / 100 : 1), why: "You left out the current. The loss depends on it, and the current depends on the voltage.", mistake: "one-part-only" },
          ].slice(0, 3),
          typed: { unit, hint: "Find the current first: power / voltage. Then the heat in the line is I² R." },
          solution: [`Find the current first: ${whole(P)} / ${num(V)} = ${num(I)} A.`, `This current goes through the whole line, which has a resistance of ${num(R)} Ω.`, `Loss = I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W${unit === "kW" ? `, which is ${num(loss / 1000)} kW` : ""}.`, ...(percent ? [`Compared with what arrives, that's ${whole(loss)} / ${whole(P)} = ${num(share)}, or ${num(share * 100)} percent.`] : [])],
          sense: percent ? `At half the voltage it would be four times as much, ${num(share * 400)} percent.` : `That's ${num(share * 100)} percent of what arrives. ${share > 0.08 ? "A higher voltage would pay off here." : share < 0.01 ? "This line could easily carry much more." : "A good line loses a few percent."}`,
          proof: () => lost(solve((i) => i * V - P, 1e-3, 1e5)) * scale,
        });
      }
      const kind = r.pick([0, 1, 1, 1, 2, 2, 2]);
      if (kind === 0) {
        const p = r.pick([1, 2, 4, 5]), need = Math.sqrt((P * R * 100) / p);
        if (need < 300) return null;
        return {
          question: `${who} needs ${watts(P)}. The line to it has a resistance of ${ohm}, and at most ${p} percent of this power may be lost along the way. What's the lowest voltage that will do, measured where the line arrives?`,
          right: { value: need, why: `The loss can be at most ${whole((P * p) / 100)} W, so the current can be at most √(${whole((P * p) / 100)} / ${num(R)}) = ${num(Math.sqrt((P * p) / 100 / R))} A. Then V = ${whole(P)} / ${num(Math.sqrt((P * p) / 100 / R))} = ${num(need)} V.` },
          wrong: [
            { value: Math.sqrt(((P * p) / 100) * R), why: "That's the voltage along the line, from one end to the other. The question asks for the voltage between the two wires where they arrive.", mistake: "wrong-voltage", work: [`√(${whole((P * p) / 100)} × ${num(R)}) = ${num(Math.sqrt(((P * p) / 100) * R))} V`] },
            { value: Math.sqrt((P * p) / 100 / R), why: "That's the largest current allowed, in amperes. The voltage is the power divided by it.", mistake: "stopped-early", work: [`√(${whole((P * p) / 100)} / ${num(R)}) = ${num(Math.sqrt((P * p) / 100 / R))}`] },
            { value: P / ((P * p) / 100 / R), why: "You forgot to take the square root. The loss divided by the resistance is the square of the current.", mistake: "wrong-power", work: [`${whole((P * p) / 100)} / ${num(R)} = ${num((P * p) / 100 / R)}`, `${whole(P)} / ${num((P * p) / 100 / R)} = ${num((100 * R) / p)} V`] },
          ],
          typed: { unit: "V", hint: "How many watts can be lost? What's the largest current with that loss? And what voltage delivers the power with that current?" },
          solution: [`${p} percent of ${watts(P)} is ${whole((P * p) / 100)} W. That's how much can be lost.`, `The loss is I² R, so I² can be at most ${whole((P * p) / 100)} / ${num(R)} = ${num((P * p) / 100 / R)}, and I at most ${num(Math.sqrt((P * p) / 100 / R))} A.`, `To deliver ${watts(P)} with this current you need V = P / I = ${whole(P)} / ${num(Math.sqrt((P * p) / 100 / R))} = ${num(need)} V.`],
          sense: "At twice this voltage you'd lose only a quarter as much.",
          proof: () => solve((v) => lost(P / v) - (P * p) / 100, 10, 1e7),
        };
      }
      if (kind === 1) {
        const step = r.pick([5, 10, 20, 25, 50]), low = V / step, small = r.pick([50, 100, 200]);
        if (low < 200 || low > 25000 || share > 0.2 || share < 0.001 || I < 2) return null;
        const inKW = loss >= 1000, k = inKW ? 1000 : 1;
        return {
          question: `A generator gives ${num(low)} volts. A transformer raises the voltage, with ${small} turns on the generator side and ${num(small * step)} turns on the line side. The line has a resistance of ${ohm} and has to deliver ${watts(P)} at the raised voltage. How much is lost in it, in ${inKW ? "kilowatts" : "watts"}?`,
          right: { value: loss / k, why: `The line gets ${num(low)} × ${step} = ${num(V)} V, so the current is ${whole(P)} / ${num(V)} = ${num(I)} A. The loss is ${num(I)}² × ${num(R)} = ${whole(loss)} W.` },
          wrong: [
            { value: (loss * step * step) / k, why: "You used the generator's voltage. The line gets the voltage after the transformer, so its current is much smaller.", mistake: "one-part-only", work: [`${whole(P)} / ${num(low)} = ${num(P / low)} A`, `${num(P / low)}² × ${num(R)} = ${whole(loss * step * step)} W`] },
            { value: (V * V) / R / k, why: "That voltage is between the two wires, not along the line. Find the current first.", mistake: "wrong-voltage", work: [`${num(V)}² / ${num(R)} = ${whole((V * V) / R)} W`] },
            { value: (loss * step ** 4) / k, why: "You used the turns upside down. The side with more turns has more volts.", mistake: "upside-down", work: [`${num(low)} / ${step} = ${num(low / step)} V`, `${whole(P)} / ${num(low / step)} = ${whole((P * step) / low)} A`, `${whole((P * step) / low)}² × ${num(R)} = ${whole(loss * step ** 4)} W`] },
            { value: (I * R) / k, why: "That's the voltage along the line. Multiply by the current once more to get the power.", mistake: "stopped-early", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
          ],
          typed: { unit: inKW ? "kW" : "W", hint: "Every turn gets the same voltage. So find the volts on the line first, then the current, then I² R." },
          solution: [`Every turn gets the same voltage, so ${step} times the turns give ${step} times the volts: ${num(low)} × ${step} = ${num(V)} V.`, `The current in the line is ${whole(P)} / ${num(V)} = ${num(I)} A.`, `Loss = I² R = ${num(I)}² × ${num(R)} = ${whole(loss)} W${inKW ? `, which is ${num(loss / 1000)} kW` : ""}.`],
          sense: `Without the transformer the current would be ${step} times as large, and the loss ${num(step * step)} times as large.`,
          proof: () => { let v = 0; for (let i = 0; i < small * step; i++) v += low / small; return lost(solve((i) => i * v - P, 1e-3, 1e6)) / k; },
        };
      }
      const V0 = V, sent = r.pick([0.4, 0.5, 0.6, 0.8, 1]) * P, cur = sent / V0, arrives = sent - cur * cur * R, part = arrives / sent;
      if (part > 0.93 || part < 0.4 || cur < 5) return null;
      const big = sent >= 1e6, k = big ? 1e6 : 1000, unit = big ? "MW" : "kW";
      return {
        question: `A power station feeds ${watts(sent)} into a line at ${num(V0)} volts. The line has a resistance of ${ohm}. How much power arrives at the far end, in ${big ? "millions of watts (MW)" : "kilowatts"}?`,
        right: { value: arrives / k, why: `The current is ${whole(sent)} / ${num(V0)} = ${num(cur)} A, and the line takes ${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W. That leaves ${num(arrives / k)} ${unit}.` },
        wrong: [
          { value: (cur * cur * R) / k, why: "That's what gets lost. The question asks for what arrives.", mistake: "stopped-early", work: [`${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W`] },
          { value: sent / k, why: "That's what goes in at the start. The line keeps part of it.", mistake: "one-part-only", work: [`All ${num(sent / k)} ${unit} arrive`] },
          { value: (sent + cur * cur * R) / k, why: "You added the loss. But the line takes power away, it doesn't add any.", mistake: "upside-down", work: [`${num(sent / k)} + ${num((cur * cur * R) / k)} = ${num((sent + cur * cur * R) / k)}`] },
        ],
        typed: { unit, hint: "The current is the same all along the line, so find it at the start. Then subtract the loss." },
        solution: [`At the start: ${whole(sent)} / ${num(V0)} = ${num(cur)} A. The current is the same all along the line.`, `The line turns ${num(cur)}² × ${num(R)} = ${whole(cur * cur * R)} W into heat.`, `What arrives is ${num(sent / k)} − ${num((cur * cur * R) / k)} = ${num(arrives / k)} ${unit}.`],
        sense: `Check it with volts. The line uses up ${num(cur)} × ${num(R)} = ${num(cur * R)} V, so ${num(V0 - cur * R)} V arrives. Times ${num(cur)} A, that's ${num(arrives / k)} ${unit} again.`,
        proof: () => { let v = V0; for (let i = 0; i < 1000; i++) v -= (cur * R) / 1000; return (v * cur) / k; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "induction", mistakes, ideas,
  questions: {
    // The contacts of a simple motor get stuck, so that the current is never turned around.
    "1bn68af": {
      idea: "motor", level: 1, options: [{ mistake: "keeps-its-way", work: ["The current still flows, so the push keeps it going around, just not as well"] }, null, { mistake: "one-part-only", work: ["The switch is broken, so the motor is dead"] }],
      solution: ["A loop with a current is a small magnet, and the field turns it until its axis lies along the field.", "So at first it does turn, because it gets its first push as usual.", "It coasts past the lined-up position. There the twist reverses and pulls it back, because nothing has reversed the current.", "It swings back and forth a few times until friction brings it to rest, lined up with the field."],
      sense: "A compass needle does the same thing when you nudge it.",
    },
    // Water in a pipe 10 cm across, 0.02 tesla, 3 millivolts. How fast does it flow?
    "139r9nc": {
      idea: "moving-wire", level: 2,
      typed: [
        { value: 1500, why: "You put in the 3 millivolts as 3 volts. A millivolt is a thousandth of a volt.", mistake: "units-slipped", work: ["3 / (0.02 × 0.1) = 1,500"] },
        { value: 0.015, why: "You put in the 10 centimeters as 10 meters. The formula needs meters, so it's 0.1.", mistake: "units-slipped", work: ["0.003 / (0.02 × 10) = 0.015"] },
        { value: 15, why: "You put in 0.01 m for the width of the pipe. But 10 centimeters is a tenth of a meter.", mistake: "units-slipped", work: ["0.003 / (0.02 × 0.01) = 15"] },
        { value: 0.15, why: "You left out the width of the pipe. The push adds up all the way across, over 0.1 m.", mistake: "one-part-only", work: ["0.003 / 0.02 = 0.15"] },
        { value: 0.667, why: "Your fraction is upside down. More millivolts has to mean a faster flow.", mistake: "upside-down", work: ["0.02 × 0.1 / 0.003 = 0.667"] },
      ],
      solution: ["The water carries dissolved charges across the field, and they get pushed toward the two sides of the pipe. It's a moving wire, just a liquid one.", "So voltage = v B L, with L from one button to the other: 10 cm = 0.1 m. And 3 millivolts is 0.003 V.", "Solve for the speed: v = V / (B L).", "0.02 × 0.1 = 0.002, and 0.003 / 0.002 = 1.5 m/s."],
      sense: "That's a brisk walking speed, which is quite normal for water in a pipe.",
    },
    // A generator gives 6 V at 20 turns a second. How many volts at 50?
    d4ns72: {
      idea: "flux-rate", level: 1,
      typed: [
        { value: 2.4, why: "Your fraction is upside down. Faster turning has to give more volts, not fewer.", mistake: "upside-down", work: ["6 × 20 / 50 = 2.4 V"] },
        { value: 37.5, why: "You squared the change in speed. The voltage is just proportional to the speed.", mistake: "wrong-power", work: ["6 × 2.5² = 37.5 V"] },
        { value: 6, why: "It's true that the magnet is the same. But now the flux changes more quickly, and that's what counts.", mistake: "field-not-change", work: ["The same magnet, the same 6 V"] },
      ],
      solution: ["In each turn the flux through the coil rises and falls by the same amount, whatever the speed.", "At 50 turns a second instead of 20, that happens 50 / 20 = 2.5 times as fast.", "The voltage is how fast the flux changes, so it's 2.5 times as large: 6 × 2.5 = 15 V."],
      sense: "Every turn per second is worth 0.3 V here, and 50 × 0.3 = 15.",
    },
    // A magnet lies still inside a coil of wire.
    "1lhgg5g": {
      idea: "only-change", level: 1, options: [{ mistake: "field-not-change", work: ["Strong magnet, large voltage"] }, { mistake: "field-not-change", work: ["The field is there all the time, so there must be a little voltage all the time"] }, null],
      solution: ["The voltage in a coil is how fast the flux through it changes.", "The magnet isn't moving, and neither is the coil. So the flux may be large, but it stays the same.", "Its rate of change is zero, and so is the voltage."],
      sense: "If there were even a tiny voltage, a magnet in a coil would light a lamp forever, and nobody would be paying for it.",
    },
    // The electromagnet takes 5 amperes, and the small lamp beside it 0.2. You open the switch.
    "7iwdlg": {
      idea: "coil-goes-on", level: 1, options: [null, { mistake: "battery-is-all", work: ["Battery off, current off"] }, { mistake: "lamp-decides", work: ["The lamp takes 0.2 A, as always, until the coil is empty"] }],
      solution: ["Just before, the coil has 5 A and the lamp has 0.2 A.", "The current in a coil can't stop at once, so just after, it's still 5 A.", "The battery is cut off, and the only path left goes through the lamp.", "So 5 A goes through a lamp made for 0.2 A, which is 25 times as much. It flashes, and once the coil's field has died away, it goes dark."],
      sense: "The heat goes as the square of the current, so for a moment it's about 25 × 25 = 625 times the usual, if the lamp survives that.",
    },
    // Turning a generator is harder when lamps are connected to it. Why?
    "1nhsj77": {
      idea: "lenz", level: 1, options: [null, { mistake: "used-up", work: ["The lamps use up charge, so you have to bring in more"] }, { mistake: "used-up", work: ["The lamps feed on the magnet"] }],
      solution: ["Without the lamps the coil has a voltage, but no current can go around, so nothing pushes back.", "With the lamps a current flows, and the magnet's field pushes on it.", "By Lenz's rule that push is against what makes the current, which is the turning.", "So you have to push harder. The extra work your arm does is exactly the energy of the light and the heat."],
      sense: "It couldn't be any other way. The lamps give off energy the whole time, and you're the only one supplying it.",
    },
    // Drop a small, strong magnet down a long, thick-walled copper pipe.
    lj21wt: {
      idea: "lenz", level: 2, options: [{ mistake: "copper-not-magnetic", work: ["A magnet doesn't stick to copper, so the copper does nothing"] }, null, { mistake: "brake-holds-still", work: ["The eddy currents push up, so they slow it down more and more until it stops"] }],
      solution: ["The magnet falls, so the field in the pipe wall changes wherever it passes.", "Copper conducts well, so the changing field drives eddy currents around in the wall.", "By Lenz's rule they work against the change, which means against the fall. The faster the magnet goes, the stronger the push.", "It speeds up only until the push is as large as its weight. From then on no force is left over, and it sinks at a steady speed."],
      sense: "It can't stop, because then the push would be gone. And it can't race, because then the push would be larger than the weight.",
    },
    // The field in an induction motor turns 50 times a second. How fast does the loaded rotor turn?
    zqr4zr: {
      idea: "turning-field", level: 2, options: [{ mistake: "moves-with-field", work: ["The field turns 50 times a second and takes the rotor along with it"] }, { mistake: "helps-itself", work: ["The field keeps pushing, so the rotor gets ahead"] }, null],
      solution: ["No wires bring any current to the rotor. Its currents come only from a field that changes in it.", "If it turned exactly 50 times a second, the field would stand still as seen from the rotor. With no change there'd be no current and no pull.", "So the field has to move past it. The rotor turns a little more slowly, and the difference gives just the pull that the load needs."],
      sense: "The label on a motor like this might say 2,900 turns a minute, for example, and not 3,000.",
    },
    // A village takes 1 million watts at 10,000 volts. The line has 2 ohms. The loss in kilowatts?
    v3k0ba: {
      idea: "power-line", level: 2,
      typed: [
        { value: 50000, why: "You put the 10,000 volts into V² / R. But that's the voltage between the two wires, not along the line. Along the line there's only 100 × 2 = 200 V.", mistake: "wrong-voltage", work: ["10,000² / 2 = 50,000,000 W"] },
        { value: 100, why: "100 is the current, in amperes. Now find the heat it makes in the line, which is I² R.", mistake: "stopped-early", work: ["1,000,000 / 10,000 = 100"] },
        { value: 0.2, why: "You left out the square. 100 × 2 = 200 is the voltage along the line. Multiply by the current once more to get the power.", mistake: "stopped-early", work: ["100 × 2 = 200"] },
        { value: 20000, why: "That's the loss in watts. The question asks for kilowatts.", mistake: "units-slipped", work: ["100² × 2 = 20,000 W"] },
        { value: 40, why: "You squared the resistance as well. In I² R only the current is squared.", mistake: "upside-down", work: ["100² × 2² = 40,000 W"] },
      ],
      solution: ["The current is what heats the line, so find it first. Power = voltage × current, so I = 1,000,000 / 10,000 = 100 A.", "This current goes through the whole line, which has a resistance of 2 ohms.", "The heat is I² R = 100 × 100 × 2 = 20,000 watts.", "A kilowatt is 1,000 watts, so that's 20 kW."],
      sense: "20 out of 1,000 kilowatts is 2 percent, which is what a good line loses.",
    },
  },
};
