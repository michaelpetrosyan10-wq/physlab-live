import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { EPSILON, LIGHT, many, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "field-for-its-change", habit: "change", name: "Took a field for its change",
    thinking: "How strong a field is and how fast it changes are two different things, and here one of them took the place of the other. That happens easily, because in this lesson the two stand side by side in nearly every sentence.",
    why: [
      "Lay a magnet on a coil of copper wire and leave it there. Its field goes right through the coil, as strong as ever, and a lamp at the ends stays dark. If strength alone were enough, that lamp would burn for years and nobody would pay for it.",
      "Only the change per second goes into the law. A field of a million volts per meter that stays as it is counts as 0. A field that grows from 0 to 100 volts per meter in a billionth of a second counts as 100 billion.",
    ],
    fix: "Cover up the value of the field and ask how much it changes in a second. That number, and only that one, makes the other field.",
    always: "Not how strong it is, but how fast it changes.",
  },
  {
    id: "needs-a-wire", habit: "part", name: "Counted only what flows in wires",
    thinking: "Magnetism comes from currents, and a current is something that runs along a wire. Where there is no wire, or where no charge crosses, nothing seems to be there that could count.",
    why: [
      "Lightning has no wire. It is charge rushing through plain air, and a strike close by has spoiled many a ship's compass. So charge in air is a current like any other.",
      "And in the gap of a capacitor, where not one electron crosses, the electric field grows. Take a sensor along the wire and past the gap while the capacitor is being charged: the magnetic field beside the gap is as strong as beside the wire. Otherwise it would have to drop from full strength to nothing within the thickness of a plate.",
    ],
    fix: "Two things count through a loop: charge that crosses, on whatever way, and electric field that changes. Look for both and add them.",
    always: "Count charge that crosses and electric field that changes, wire or no wire.",
  },
  {
    id: "mirror-mixed", habit: "names", name: "Swapped electric and magnetic",
    thinking: "The laws for E and B sound nearly alike, and each field makes the other one when it changes. So it is easy to trade the two in your head, or to give one of them the rule of the other.",
    why: [
      "They are partners, not twins. A comb pulled through dry hair keeps one kind of charge, and the hair keeps the other. Break a magnet, and you never get a north pole here and a south pole there. Both pieces have both.",
      "Hang each of the two laws on a thing you know. A changing magnetic field makes an electric one: that is the bicycle dynamo, a magnet turning beside a coil. A changing electric field makes a magnetic one: that is the gap of a capacitor.",
    ],
    fix: "Say the whole sentence with the cause first: \"A changing B makes E\", or \"A changing E makes B\". Then see which one fits.",
    always: "Faraday: changing B makes E. Maxwell: changing E makes B.",
  },
  {
    id: "whole-current", habit: "part", name: "Used the whole current for a part",
    thinking: "The whole current went into your rule, as it does for a wire, and there it is right. But the place you looked at gets only a share of it.",
    why: [
      "Shrink a circle between the plates to the size of a pinhead. If it still held the whole current, the field there would be gigantic, and right in the middle it would be endless. But in the middle no direction is special, so the field there has to be zero. A small circle holds little.",
      "With a flat sheet of current it is the two sides that share. Walk the loop: a length L in front, and the same length behind. One current has to pay for both, so each side gets half.",
    ],
    fix: "Draw your loop first. Then ask what goes through it, and which parts of the loop have to share it.",
    always: "Draw the loop, then ask how much of the current it really holds.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Twice as much of one thing, twice as much of the other: that holds so often that it feels safe. With areas, squares and roots in one rule, it is easy to give a number the wrong power.",
    why: [
      "A pizza 40 cm across is not twice as much as one 20 cm across. It is four times as much. What a circle catches goes with the square of its radius.",
      "A root works the other way. If c² comes out 4 percent too large, c is only 2 percent too large, because 1.02 × 1.02 is 1.04.",
    ],
    fix: "Find the quantity in the formula and read its power before you scale anything.",
    always: "Twice as wide holds four times as much. Look at the power first.",
  },
  {
    id: "every-current-circles", habit: "picture", name: "Drew rings around every current",
    thinking: "A wire with rings of magnetic field around it is the first picture we learn, and for wires it is true. So rings seem to belong to every current, wherever it flows.",
    why: [
      "Rings need a line to go around. A wire has one. A ball that loses its charge evenly in all directions has none: for every axis you could draw, there is another with just as good a right.",
      "Or think of the ball as a sea urchin with thousands of equal spines, each one a little wire with rings around it. Between two neighbors the rings of the one run up where the rings of the other run down. All of them cancel.",
    ],
    fix: "Turn the whole arrangement in your mind. If it looks the same after every turn, there is no way in which an arrow across could point.",
    always: "Look for the axis. No special axis, no rings.",
  },
  {
    id: "laws-are-separate", habit: "part", name: "Took each law by itself",
    thinking: "You went through the laws one at a time, and none of them says it openly. So it looks as if this had to be a separate fact, or could not be known at all.",
    why: [
      "The key is in the red box or in the blue one. It is not in the red one. Nobody has told you that it is in the blue box, and yet you know it. Two sentences together can say more than each of them alone.",
      "The laws of the field work like that. The fourth says that current and changing field together never flow out of a closed box. The first says that the changing field out of a box is how fast the charge in it grows. Put them together: what flows out is just what the charge inside loses.",
    ],
    fix: "When no single law gives the answer, take the outflow or the circling of one law and put another law into it.",
    always: "Put two laws together before you say that something is missing.",
  },
  {
    id: "charge-gets-lost", habit: "everyday", name: "Thought that charge can vanish",
    thinking: "A rubbed balloon loses its charge, a battery runs down, and in the evening the phone is empty. It sounds as if charge were used up, like fuel.",
    why: [
      "The charge of the balloon is not gone. It has moved into the damp air and into your hand. Rub a rod with a cloth and put both into a metal can: a meter on the can shows nothing, because rod and cloth carry exactly opposite amounts.",
      "An empty phone battery holds just as many electrons as a full one. For every electron that leaves at one end, another comes in at the other. What it has lost is energy, not charge.",
    ],
    fix: "When charge gets less somewhere, ask where it went. It must have crossed the border of the place you look at.",
    always: "Charge is never used up. Ask where it went.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers and put them together the wrong way around. When a rule is only half remembered, multiplying and dividing look equally good.",
    why: [
      "Compare with something real. Sunlight has about 1,000 volts per meter and 3 millionths of a tesla. The electric number is always the large one and the magnetic number the tiny one. If your result has it the other way, the rule is turned over.",
      "Or make one number huge in your mind. A thousand times as far from a wire the field must be weaker, not stronger. If your way makes it stronger, turn it around.",
    ],
    fix: "Before you calculate, say in words whether the answer has to get larger or smaller when this number grows.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. 8.99 × 10¹⁶ looks like a result, but its unit is meters squared over seconds squared. That is the square of a speed. No clock and no ruler would ever show it.",
      "In the same way a flux is not yet a field, and a current is not yet a charge. The flux still has to be shared out along the loop, and the current still has to run for a while.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question once more.",
    always: "Name your number and its unit before you call it the answer.",
  },
  {
    id: "powers-slip", habit: "units", name: "Lost a power of ten",
    thinking: "The way was right. Somewhere among centimeters, microteslas and nanoseconds a few zeros went missing, and with numbers this large and this small it does not show at once.",
    why: [
      "Keep a few sizes in mind. The Earth's field is about 50 microteslas, a strong magnet has about 1 tesla, and light goes 30 cm in a nanosecond. An answer far away from all that deserves a second look.",
      "Centimeters are a common trap. In r/R² one length is left over below the line. So with centimeters in it, the result is a hundred times too small.",
    ],
    fix: "Turn everything into meters, seconds, volts and amperes first. Change to small units only in the last line.",
    always: "Meters and seconds first, micro and nano last.",
  },
  {
    id: "wrong-reason", habit: "cause", name: "Took something nearby for the reason",
    thinking: "What you picked is true, or sounds as if it belonged here, so it feels like the reason. But it could be just as true if the claim were wrong.",
    why: [
      "A match gives light too, and nobody concludes that light is made of wood. That one thing brings about another says little about what the other one is.",
      "A number is a different kind of witness. This speed came out of charged jars and coils, with no lamp in the room, and it agreed with the time that light needs between two hills. If the two had nothing to do with each other, why should they agree within 2 percent?",
    ],
    fix: "Ask of every reason: could this be so even if the claim were false? And was it known at that time?",
    always: "Ask: could this be true even if the claim were wrong?",
  },
  {
    id: "half-the-bargain", habit: "part", name: "Used only φ or only A",
    thinking: "The electric field has two parts, one from the slope of φ and one from the change of A. You took care of one and let the other go. With charges at rest and steady currents that was never a problem.",
    why: [
      "Raise the floor under your chair by 10 cm, and saw 10 cm off its legs. You sit as high as before. Do only one of the two, and your head moves.",
      "With numbers: let φ fall by 5 volts on every meter, which alone gives +5 V/m. Let A grow by 5 every second, which alone gives −5 V/m. Together there is no field at all. Look at only one part, and you report a field where the instrument shows none.",
    ],
    fix: "Write both parts down every time, E = −(slope of φ) − (rate of change of A), and put a zero where a part is missing.",
    always: "Two parts make E: the slope of φ and the change of A.",
  },
  {
    id: "even-field-circles", habit: "picture", name: "Saw a whirl in arrows that are all alike",
    thinking: "B is made from A, so more A seems to mean more B. But B does not care how long the arrows of A are. It asks whether they circle.",
    why: [
      "Put a tiny paddle wheel into a broad stream that runs alike everywhere. It is carried off, but it does not turn, because the water pushes its left side just as hard as its right side.",
      "Or walk around a square, 1 meter on each side, where every arrow is 3 long and points east. Along the first side you collect 3, on the second nothing, on the way back −3, then nothing. The sum is 0, and it would be 0 with arrows a million long.",
    ],
    fix: "Go once around a small square and add up what points along your way. Only what is left over counts as circling.",
    always: "Arrows that are all alike never circle, however long they are.",
  },
  {
    id: "left-out-time", habit: "change", name: "Left out the time it takes",
    thinking: "What you used is true for one moment, and it fits the scene. But the question is about how things go on in time, and time does not appear in it.",
    why: [
      "Look for a clock in Coulomb's law. It has two charges and a distance in it, and no time at all. Move one charge, and in this formula the force on the other changes in the same instant, even a light-year away. Nothing in nature has ever been seen to do that.",
      "A photo shows where the runners are, but not how fast they run. Laws without a rate of change are photos. When you call someone on the Moon, the answer needs about two and a half seconds to come back, however good the line is.",
    ],
    fix: "Ask when the news left, and how far it has come at c. For the law itself, look for the words \"rate of change\".",
    always: "What you feel here left there earlier. Ask when.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost a direction or a sign",
    thinking: "The sizes are right, and a sign or a direction feels like small print that can wait. But here it decides whether two things help each other or work against each other.",
    why: [
      "Let 5 liters a minute run into a tub and 3 liters out of it. After a minute there are 2 liters more in it, not 8. In and out are the same kind of thing with opposite signs.",
      "Voltage is like a hill. A plus charge rolls down it, so the field points the way φ falls. That is the minus sign in front of the slope. If you drop it, the charge rolls uphill by itself.",
    ],
    fix: "Draw an arrow for each part, choose which way is plus, and write a sign in front of every number before you add.",
    always: "Choose a plus direction first, and give every number its sign.",
  },
];

/** What each law says, as one of the choices. */
const LAW = {
  out: "Electric field flows out of charges", faraday: "A changing magnetic field makes electric field go in circles", none: "Magnetic field never flows out of anything",
  current: "Currents make magnetic field go in circles", maxwell: "A changing electric field makes magnetic field go in circles",
} as const;
/** Things that happen, the law that is at work, why, and two laws that somebody might take instead. */
const SCENES: [scene: string, law: keyof typeof LAW, why: string, wrong: [law: keyof typeof LAW, why: string, mistake: string][], after: string][] = [
  ["You push a magnet into a coil, and a small lamp at its ends flickers", "faraday", "The magnetic field through the coil changes, and that drives charge around the wire.", [["maxwell", "That is the mirror image of it. Here the magnetic field changes, and the electric field is what comes out.", "mirror-mixed"], ["current", "There is a current in the lamp, but here it is the result and not the cause.", "wrong-reason"]], "Hold the magnet still inside the coil, and the lamp goes out."],
  ["A pot on an induction stove gets hot, though the glass below it was cold when you set it down", "faraday", "A coil under the glass makes a magnetic field that changes fast. It drives currents around in the bottom of the pot, and they heat it.", [["maxwell", "That is the mirror image of it. The coil makes a magnetic field that changes, and electric field in the pot is what comes out.", "mirror-mixed"], ["out", "No charge sits anywhere here. The electric field in the pot goes around in circles and has no beginning.", "wrong-reason"]], "A glass pot stays cold on the same stove, because no current can run in it."],
  ["A long wire carries a steady current, and a compass beside it turns", "current", "The current is steady, and it makes the rings of magnetic field that turn the needle.", [["faraday", "Nothing changes here, and what turns a needle is a magnetic field, not an electric one.", "mirror-mixed"], ["out", "Electric field begins on charges. Magnetic field begins nowhere. It goes around the current.", "mirror-mixed"]], "Turn the current around, and the needle turns to the other side."],
  ["A crane with an electromagnet holds a wrecked car up all day long with a steady current", "current", "A steady current keeps the magnetic field up. Nothing has to change for that.", [["faraday", "Nothing changes here all day, and what holds the car is a magnetic field, not an electric one.", "mirror-mixed"], ["maxwell", "It would need an electric field that keeps on changing. Here everything is steady.", "field-for-its-change"]], "Switch the current off, and the car drops at once."],
  ["You saw a bar magnet in two, and each half has a north and a south pole again", "none", "If a piece had only a north pole, magnetic field would flow out of it on all sides. That does not happen.", [["out", "That is how electric field behaves. Magnetic field has no such starting points, and that is why no pole is ever alone.", "mirror-mixed"], ["current", "Tiny currents do make the magnetism of the pieces. But this law alone does not say that a pole cannot be alone.", "wrong-reason"]], "Go on sawing down to single atoms, and it stays that way."],
  ["Iron filings around a magnet form lines. Followed through the inside of the magnet, every line closes on itself", "none", "Lines that close have no beginning and no end. As much field goes into any box as comes out of it.", [["out", "Electric field lines do begin and end, on charges. The magnetic ones here never do.", "mirror-mixed"], ["faraday", "Nothing changes here, and these are magnetic lines, not electric ones.", "mirror-mixed"]], "The poles of a magnet are only the places where many lines come out of the iron and go back in."],
  ["The dome of a Van de Graaff generator gets twice the charge, and the field on every side of it doubles", "out", "The field starts on the charge. Twice the charge, twice the field.", [["current", "The charge sits still on the dome, and this is an electric field, not a magnetic one.", "mirror-mixed"], ["faraday", "That field goes in circles and has no beginning. This one starts on the dome and points away from it.", "wrong-reason"]], "Hair stands up along these lines when you touch the dome."],
  ["A capacitor is being charged. Not one electron crosses the gap, and yet a sensitive coil finds magnetic field in there", "maxwell", "The electric field in the gap grows, and that makes rings of magnetic field, just as a current does.", [["faraday", "That is the mirror image of it. Here the electric field changes, and the magnetic field is what comes out.", "mirror-mixed"], ["current", "There is no current in the gap. Not one electron crosses it.", "needs-a-wire"]], "When the capacitor is full, the field stops growing, and the magnetism in the gap is gone."],
];

/** "1 microtesla", "2.5 microteslas". */
const micro = (x: number, digits = 3): string => `${num(x, digits)} microtesla${num(x, digits) === "1" ? "" : "s"}`;

const ideas: Idea[] = [
  {
    id: "changing-field", name: "What makes which field", concept: true,
    spot: "You are asked which law is at work, what a steady or a changing field does, or what Maxwell added.",
    teach: [
      "Hold a strong magnet in one hand and a coil with a tiny lamp in the other. Move the magnet, and the lamp glows. Stop, and it is dark, though the magnet is as strong as before. The lamp does not answer to the magnet. It answers to the change.",
      "Now trade the words. In place of the magnet take a charged plate, and in place of the lamp a compass, much finer than any that Maxwell had. Charge the plate up, and the needle stirs. Leave the plate charged, and the needle goes back to rest. That is the new part: a changing electric field makes a magnetic one.",
      "How much? Let the field between two plates grow from 0 to a million volts per meter in a millionth of a second. For that you put 1,000 volts on a gap of 1 mm. Then the rings of B are the same as if 8.9 amperes flowed through every square meter of the empty gap.",
      "Now hold the field where it is, at that strong million. In the next millionth of a second it changes by nothing, and the rings are gone. The strength never entered the law. Only the rate does.",
    ],
    see: {
      demo: { plot: "fluxturn", params: { n: 10 } },
      guess: "This is Faraday's law, the mirror image of the new part. A coil turns in a steady field. At the moment when the most field goes through it, is the voltage at its largest, or is it zero? Guess, then look at the two curves.",
      saw: "Where the flux is at its top, it is just turning around, so for an instant it does not change, and the voltage is zero. Where the flux passes through zero it changes fastest, and there the voltage is largest. Turn the coil at 20 turns a second: the flux gets no larger, but the voltage doubles from 1.26 V to 2.51 V.",
    },
    plan: [
      "Say which field you are asked about, E or B.",
      "Does it begin somewhere, or does it go around? E begins on charges. B never begins.",
      "If it goes around, what does it go around: a current, or a field that changes?",
      "For a field that changes, forget how strong it is. Ask how fast it changes, and which way.",
    ],
    say: {
      ask: "A friend says: \"Between the plates of a charged capacitor there is a huge electric field, so there must be a magnetic one too.\" What do you answer?",
      points: ["Strength does not matter, only change", "A capacitor that stands there charged has a steady field", "While it is being charged or emptied, the field changes, and then there is a magnetic field", "The law contains the rate of change of E, not E itself"],
      model: "Only while it is being charged or emptied. What makes a magnetic field is not the electric field itself but how fast it changes. When the capacitor just stands there full, its field is huge but steady, so the rate of change is zero and there is no magnetism. During the charging the field grows, and then you do find one.",
    },
    step: "Maxwell's objection",
    before: { lesson: "electromagnetism", what: "the four laws in plain words, and the two questions you can ask about any field" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, place, end] = r.pick([["A capacitor has been charged and cut off from its battery", "between its plates", "Touch the two wires together, and in that moment there is one."], ["A balloon rubbed on wool hangs quite still in a dry room", "around it", "Let its charge jump over to your finger, and in that moment there is one."], ["A comb was pulled through dry hair and now lies still on the table", "around it", "Pick it up and wave it, and there is a very weak one."], ["A metal ball stands on a glass foot, charged, and nothing leaks away", "around it", "Let a spark jump from it, and in that moment there is one."]] as const);
          return {
            question: `${thing}. The electric field ${place} is strong and does not change. Does it make a magnetic field?`,
            right: ["No, because it does not change", "The law contains only the rate of change of E. For a steady field that is zero, however strong it is."],
            wrong: [["Yes, and the stronger E is, the stronger B is", "Strength is not what counts. If the field stays as it is, its rate of change is zero.", "field-for-its-change"], ["No, because only a current in a wire can make a magnetic field", "The answer no is right, but not the reason. If this field changed, it would make a magnetic field without any wire.", "needs-a-wire"]],
            solution: ["Two things can make a magnetic field: charge that flows, and electric field that changes.", "Here no charge flows, for everything sits still.", "The electric field is strong, but it stays the same. Its rate of change is zero, so it makes nothing."],
            sense: `The field has to change. ${end}`,
            because: "Film the scene and play the film backward. Nothing looks different, for nothing moves. But a magnetic field made by charges turns around when all motion runs backward. Only zero can turn around and stay the same.",
          };
        },
        ...[SCENES.slice(0, 4), SCENES.slice(4)].map((some) => (r: Parameters<Idea["make"]>[0]) => {
          const [scene, law, why, wrong, after] = r.pick(some);
          return {
            question: `${scene}. Which law is at work here?`,
            right: [LAW[law], why] as [string, string],
            wrong: wrong.map(([l, w, m]) => [LAW[l], w, m] as [string, string, string]),
            solution: law === "none" ? ["First ask what is told here: what makes a field, or how its lines run.", "No cause is named. It is about whether magnetic lines begin or end anywhere.", why] : ["First ask which field you see here as the result, the electric or the magnetic one.", "Then ask what makes it: a charge, a current, or the other field while it changes.", why],
            sense: after,
            because: `The other laws are true here as well, but they speak about something else. Without the sentence "${LAW[law]}", nobody could have predicted what happened.`,
          };
        }),
        (r) => {
          const [quick, slow] = r.pick([["from 0 to 1,000 V/m in a millionth of a second", "from 0 to 100,000 V/m in one second"], ["from 0 to 500 V/m in a millionth of a second", "from 0 to 50,000 V/m in a hundredth of a second"], ["from 200 to 0 V/m in a millionth of a second", "from 0 to 1 million V/m in one second"], ["from 5,000 to 6,000 V/m in a millionth of a second", "from 0 to 200,000 V/m in a tenth of a second"]] as const);
          const strong = r.pick(["2 million V/m", "1 million V/m", "3 million V/m"]);
          return {
            question: `Three equal pairs of plates. In the first one the electric field goes ${quick}. In the second one it goes ${slow}. In the third one it stands steady at ${strong}. Where is the magnetic field strongest while this happens?`,
            right: ["In the first one", "What counts is how fast the electric field changes, and there it changes by far the fastest."],
            wrong: [["In the third one", "It has the strongest field, but that field does not change at all. It makes no magnetism.", "field-for-its-change"], ["In the second one", "It ends up stronger than the first one, but it takes its time. Count the change for each second.", "field-for-its-change"], ["Nowhere, since no charge crosses a gap", "No charge has to cross. An electric field that changes has the same effect as a current.", "needs-a-wire"]],
            solution: ["Work out for each pair by how much the field changes in a second.", "First pair: hundreds of millions of volts per meter, or more, in each second.", "Second pair: far less, because it takes so much longer.", "Third pair: nothing at all. So the first one wins, although its field is the weakest."],
            sense: "For the same reason a radio mast is fed with currents that turn around hundreds of thousands of times a second, or faster.",
            because: "The rings of field go with the current that charges the plates, and to change a field so quickly takes by far the largest current.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, fill, empty] = r.pick([["In a camera flash a capacitor is charged for 5 seconds. Then it stands ready for a minute, and at the click", "5 seconds", "a thousandth of a second"], ["In a defibrillator, which restarts hearts, a capacitor is charged for 4 seconds. Then it waits for half a minute, and in the shock", "4 seconds", "a hundredth of a second"], ["In a laser laboratory a bank of capacitors is charged for a minute. Then it stands ready for a while, and for the pulse", "a minute", "a ten-thousandth of a second"], ["In a spot welder a capacitor is charged for one second. Then it waits for the next piece, and in the weld", "a second", "a two-hundredth of a second"]] as const);
          return {
            question: `${thing} it is emptied in ${empty}. When is the magnetic field between its plates strongest?`,
            right: [`While it is emptied, in ${empty}`, `The same electric field that was built up in ${fill} disappears in ${empty}. So it changes far faster then.`],
            wrong: [["While it stands ready, because then E is at its strongest", "Then E is strong, but it does not change. In that time there is no magnetic field at all.", "field-for-its-change"], ["Never, because no charge crosses the gap", "No charge crosses, that is true. But the electric field in the gap changes, and that makes magnetic field in just the same way.", "needs-a-wire"]],
            solution: ["Between the plates only a changing electric field can make magnetism.", `During the charging it does change, but over ${fill}. During the wait it does not change at all.`, `When it is emptied, the whole field disappears in ${empty}. The rate of change is by far the largest then, and so is B.`],
            sense: "The current in the wires tells the same story: a small one for charging, none while it waits, and a huge one at the end.",
            because: "From outside the edge of the plates nobody can tell the gap from the wire. So B in the gap must follow the current in the wire, and that is largest when the capacitor is emptied.",
          };
        },
        (r) => {
          const step = r.pick([100, 200, 500, 1000, 2000, 5000]), time = r.pick(["nanosecond", "microsecond"]), who = r.pick(PEOPLE);
          return {
            question: `${who} charges a capacitor so that the electric field between its plates grows evenly: ${num(step)} V/m, then ${num(2 * step)}, then ${num(3 * step)}, one step in each ${time}. What does the magnetic field at the edge of the plates do meanwhile?`,
            right: ["It stays the same the whole time", "The electric field grows, but always at the same rate, and B follows the rate."],
            wrong: [["It grows along with the electric field", "B follows how fast E changes, not how large E is. And the rate is the same all the time.", "field-for-its-change"], ["It is zero, because no charge crosses the gap", "No charge has to cross. The growing electric field does the job of a current.", "needs-a-wire"]],
            solution: [`In each ${time} the electric field gains ${num(step)} V/m, no more and no less.`, "So its rate of change is steady.", "B in the gap goes with this rate, so B is there, and it is steady too."],
            sense: "The same can be seen at the wire: a steady current charges the plates, and around a steady current the magnetic field is steady.",
            because: "To raise the field evenly, charge has to arrive evenly. That is a steady current, and the gap makes the same magnetism as the wire that feeds it.",
          };
        },
        (r) => {
          const amps = r.pick([0.5, 1, 1.5, 2, 3, 4]), field = r.pick([2, 3, 5, 8]);
          return {
            question: `While a current of ${amps} A charges a capacitor, the magnetic field at one point in the gap is ${field} microteslas. Later the capacitor is emptied, again with ${amps} A, so its electric field gets weaker at the same rate. What is the magnetic field at that point now?`,
            right: ["Just as strong, but in the opposite direction", "Getting weaker is a change too. The rate is as large as before and has the other sign."],
            wrong: [["Just as strong, and in the same direction", "The rate of change has turned its sign around, and B turns with it. The current in the wire has turned around as well.", "lost-direction"], ["Zero, because the electric field is dying out", "A field that is dying out changes, and every change counts. It would be zero only if E stood still.", "field-for-its-change"]],
            solution: ["B in the gap goes with the rate of change of E.", "While charging, E grows. While emptying, it shrinks just as fast. The rate has the same size and the opposite sign.", `So B is again ${field} microteslas, but its rings run the other way around.`],
            sense: "Around the wire it is the same: when the current turns around, a compass needle swings to the other side.",
            because: "Play the film of the charging backward. Every current turns around in it, and so must every magnetic field, while the sizes stay.",
          };
        },
        (r) => {
          const tesla = r.pick([1.5, 3]), who = r.pick(PEOPLE);
          return {
            question: `${who} lies quite still in a hospital scanner with a gold ring on one finger. The magnet has a steady ${tesla} T, tens of thousands of times the Earth's field. Does this field drive a current around the ring?`,
            right: ["No, only when the ring moves or the field changes", "What drives a current is a change of the magnetic field through the ring. Here nothing changes."],
            wrong: [["Yes, a strong one, because the field is so strong", "Strength does not count. As long as the field through the ring stays the same, nothing is driven around.", "field-for-its-change"], ["Yes, a steady field drives a steady current, as a steady current makes a steady field", "You turned the sentence around, and it does not hold that way. A steady current makes B, but a steady B makes nothing.", "mirror-mixed"]],
            solution: ["Look for the law that makes an electric field go around in a ring. It is Faraday's.", "It contains the rate of change of the magnetic flux, not the flux itself.", `The field is steady and ${who} lies still. The rate is zero, so no current runs.`],
            sense: "Pull the hand out quickly, and there is a current. Scanners also switch small extra fields on and off, and those do warm rings a little. That is one reason to take them off.",
            because: "A current in gold makes heat. A steady magnet and a ring at rest would then give heat for ever, with nothing to pay for it.",
          };
        },
      ],
      3: [
        (r) => {
          const [source, hertz] = r.pick([["the mains", "50"], ["a sound generator", "1,000"], ["a radio transmitter", "a million"], ["an old power station", "25"]] as const), strongest = r.chance(0.5);
          return {
            question: `A capacitor is connected to ${source}. Its electric field swings from plus to minus and back ${hertz} times a second. At which moments is the magnetic field in the gap ${strongest ? "strongest" : "zero"}?`,
            right: strongest ? ["When E is just passing through zero", "That is where E changes fastest, and B follows the rate of change."] : ["When E is at its largest, plus or minus", "At its largest E is just turning around. For an instant it does not change, so B is zero."],
            wrong: [strongest ? ["When E is at its largest", "There E is just turning around, and for an instant it does not change at all. B is zero then.", "field-for-its-change"] : ["When E is just passing through zero", "E itself is zero then, but it is changing faster than at any other moment. B is at its strongest.", "field-for-its-change"], [strongest ? "At no moment, since the gap is empty" : "At every moment, since the gap is empty", "No charge crosses the gap, but the field in it changes, and that is enough.", "needs-a-wire"]],
            solution: ["B in the gap goes with the rate of change of E, not with E.", "Think of a swing. At the ends it stands still for an instant, and in the middle it moves fastest.", "So E changes fastest while it passes through zero, and not at all at its largest values.", strongest ? "B is strongest when E passes through zero." : "B is zero when E is at its largest."],
            sense: "The current in the wires does the same. It is zero when the plates are full and strongest when they are just empty.",
            because: "The magnetic field follows the current that feeds the plates. When the plates are as full as they get, that current is just turning around, so both are zero.",
          };
        },
        (r) => {
          const where = r.pick(["in a piece of Moon rock", "in cosmic rays", "in old seafloor rock", "at a large accelerator"]), first = r.chance(0.5);
          return first ? {
            question: `Suppose that somebody finds, ${where}, a particle that is a north pole and nothing else. Which law would have to be changed first?`,
            right: ["The third, ∇·B = 0", "Magnetic field would flow out of such a particle on all sides, and the law says that this never happens."],
            wrong: [["The first, ∇·E = ρ/ε₀", "That one is about electric field and electric charge. A lone north pole would do nothing to it.", "mirror-mixed"], ["None, since every bar magnet has a north pole anyway", "What comes out at the north pole of a bar magnet goes back in at the south pole. Put a box around the magnet, and nothing flows out in total.", "mirror-mixed"]],
            solution: ["Put a small box around the particle. From a lone north pole field lines go out on all sides and none come in.", "So the flux of B out of this box would not be zero.", "The third law says it is zero for every box. It would need a right side, with the magnetic charge on it, like the first law for electric charge."],
            sense: "People have looked for such a particle in many ways, and nobody has found one so far.",
            because: "For a whole magnet the lines close inside the iron, so the third law holds. A lone pole has no inside through which its lines could come back.",
          } : {
            question: `Suppose that lone north poles were found ${where}, and that a stream of them could flow like a current. By the same argument that Maxwell used, what would this stream make?`,
            right: ["Electric field in circles, as an extra part of Faraday's law", "∇ × E can never flow out of anything. When poles pile up, the changing B alone would break that, so a pole current must stand beside it."],
            wrong: [["Magnetic field in circles, as every current does", "That is the rule for a stream of electric charge. For a stream of poles the two fields change places.", "every-current-circles"], ["Nothing, since Faraday's law has no room for a current", "It has none because there are no poles. Take the outflow of the law, and you see that it would need one, just as the fourth law needed a new part.", "laws-are-separate"]],
            solution: ["Circling never flows out of a box. So the outflow of ∇ × E is zero, and the right side of Faraday's law must have no outflow either.", "That right side is −(rate of change of B). With poles, B would flow out of a box in which poles sit, and this outflow would change whenever poles run in or out.", "So something has to balance it, and that is the stream of poles itself.", "It enters Faraday's law as an extra part. Like a changing B, it would make electric field in circles."],
            sense: "It is Maxwell's argument in a mirror: there the current was known and the changing field was missing, here it would be the other way around.",
            because: "Let a north pole fly through a wire ring. The flux through the ring first grows, then jumps to the other side. Only with a push from the pole itself does the sum around the ring come out in one piece.",
          };
        },
        (r) => {
          const way = r.pick(["up", "down"] as const), other = way === "up" ? "down" : "up", weaker = r.chance(0.65), change = weaker ? other : way;
          return {
            question: `Between two plates that lie flat, the electric field points ${way} and gets ${weaker ? "weaker" : "stronger"}. Which way do the rings of magnetic field run?`,
            right: [`As they do around a current that flows ${change}`, `The change of the field points ${change}, and the change is what counts.`],
            wrong: [[`As they do around a current that flows ${way === change ? other : way}`, weaker ? `That is the direction of the field itself. But it is getting weaker, so its change points ${change}.` : `The field points ${way} and grows, so its change points ${way} as well, not ${other}.`, "lost-direction"], ["There are no rings, because nothing flows between the plates", "Nothing has to flow. A field that changes makes the same rings as a current.", "needs-a-wire"]],
            solution: ["In the fourth law the rate of change of E stands next to the current and does the same job.", `The field points ${way} and gets ${weaker ? "weaker" : "stronger"}. Later minus earlier is an arrow that points ${change}.`, `So the rings run as they do around a current that flows ${change}.`],
            sense: `The current in the wires agrees. ${weaker ? "The plates are being emptied, so" : "The plates are being filled, so"} plus charge ${change === "up" ? "leaves the upper plate or arrives at the lower one" : "leaves the lower plate or arrives at the upper one"}${change === "up" ? ", and in both wires that is a current upward." : ", and in both wires that is a current downward."}`,
            because: "Beyond the edge of the plates the field has to match the field of the wires above and below. So the change of E must act in the same direction as the current in them.",
          };
        },
        (r) => {
          const thing = r.pick(["A charged ping-pong ball", "A charged speck of dust", "An ion", "A charged drop of oil"]), who = r.pick(PEOPLE);
          return {
            question: `${thing} flies toward a wire loop and will pass through its middle. It is still some way off, so no charge crosses the film that ${who} imagines inside the loop. Is there magnetic field around the loop already?`,
            right: ["Yes, because its electric field through the loop is growing", "The nearer it comes, the more of its field goes through the loop. That is a changing flux of E, and it makes B in rings."],
            wrong: [["No, only at the moment when it passes through", "Then B would be there for one instant only. But before and after that, its electric field through the loop changes, and that counts too.", "needs-a-wire"], ["Yes, because its electric field is there, whether it moves or not", "If it stood still, its field would be steady, and a steady field makes no B.", "field-for-its-change"]],
            solution: ["Go through what may count for the loop: charge that crosses the film, and flux of E through it that changes.", "No charge crosses the film yet.", "But the thing comes nearer, so more and more of its electric field goes through the loop. The flux of E grows, and so B circles around the loop."],
            sense: "It has to be so. A moving charge is a small current, and its magnetism does not wait for a loop that someone has imagined.",
            because: "Pull the film out into a bag so that the charge is just passing through the bag. Now charge does cross it, and the edge is the same. So B cannot be zero there.",
          };
        },
      ],
    }),
  },
  {
    id: "gap-field", name: "Magnetism between the plates",
    spot: "A capacitor with round plates is being charged, and the magnetic field in the gap or beside it is asked, or the current that belongs to it.",
    teach: [
      "Think of rain on a round table. Every square centimeter gets the same amount. Put a saucer in the middle, half as wide as the table. How much of the rain does it catch? Not half, but a quarter, because half as wide means a quarter of the area. The changing electric field between two round plates is spread out just as evenly.",
      "So a circle halfway to the edge holds a quarter of the current that feeds the plates. With 2 amperes in the wire it holds 0.5. Now use the rule for a wire, B = 0.2 I / r in microteslas, with those 0.5 amperes. Halfway out is also half the distance, and so you get a quarter divided by a half: half the field of the edge.",
      "That is why the field grows evenly from the middle outward. The share grows with r², and the rule for a wire divides by r. One r is left over: B = 0.2 I r / R².",
      "Beyond the edge the circle holds everything. There you use the plain rule for a wire, as if the gap were not there.",
    ],
    see: {
      demo: { plot: "displacement", params: { r: 8, i: 2 } },
      guess: "The plates have a radius of 8 cm. Now make them half as wide, 4 cm, and keep the current. What happens to the field in the gap, halfway to the edge? And what happens 12 cm out, beyond the plates?",
      saw: "Halfway to the edge the field doubles, from 2.5 to 5.0 microteslas, because the same changing field is packed into a smaller circle. At 12 cm nothing happens at all: 3.3 microteslas both times. Out there only the current counts, and not how wide the plates are.",
    },
    plan: [
      "Draw the circle on which you stand, around the middle of the plates. Its radius is r.",
      "Is r larger than R? Then it holds the whole current: B = 0.2 I / r.",
      "Is r smaller? Then it holds only the share r²/R² of the current.",
      "Put this share into the rule for a wire. That gives B = 0.2 I r / R², with lengths in meters.",
      "Check: zero in the middle, largest at the edge, and only a few microteslas.",
    ],
    say: {
      ask: "Why is the magnetic field zero exactly in the middle between the plates, although the electric field changes there as well?",
      points: ["B circles around the changing field that a loop holds", "A small loop around the middle holds only a tiny share of it", "The share goes with r², and it is spread along a loop that goes with r", "In the middle itself no direction is special"],
      model: "What makes B circle is all the changing field inside the loop. If I draw a very small loop around the middle, it holds almost nothing. Half the radius means a quarter of the changing field on half the way around, so half the field. In the middle itself nothing is left. It also could not point anywhere, because everything around it is alike.",
    },
    step: "Try it in the gap",
    before: { lesson: "magnetostatics", what: "the field around a wire, B = 0.2 I / r in microteslas, and how a loop adds it up" },
    make: (r, level): Made | null => {
      const RULE = "The number 1/(2π ε₀ c²) is 0.2 microtesla-meters for each ampere.", none = (why: string) => ({ value: 0, why, mistake: "needs-a-wire", work: ["No charge crosses the gap, so B = 0"] });
      const feed = r.pick(["A current of # A charges a capacitor.", "A steady current of # A charges two metal plates that face each other.", "A wire brings # A to one plate of a capacitor, and another wire takes # A off the other plate."]);
      const start = (I: number, R: number) => `${feed.replaceAll("#", num(I))} The plates are round, with a radius of ${R} cm.`;
      if (level === 1) {
        const kind = r.int(0, 2), R = r.pick([5, 6, 8, 10, 12, 15, 20]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]);
        if (kind === 0) {
          const d = r.pick([10, 12, 15, 16, 20, 24, 25, 30, 40, 50].filter((x) => x > R)), B = (20 * I) / d;
          return {
            question: `${start(I, R)} You hold a sensor beside the gap, ${d} cm from the middle line and so beyond the edge of the plates. How strong is the magnetic field there? ${RULE}`,
            right: { value: B, why: `A circle of ${d} cm goes around the whole gap, so it holds the whole changing field, worth ${num(I)} A: 0.2 × ${num(I)} / ${num(d / 100)} = ${micro(B)}.` },
            wrong: [
              none("No charge crosses the gap, that is true. But the electric field in there grows, and that makes just as much magnetism as the current in the wire."),
              { value: (20 * I * d) / R ** 2, why: `That rule holds inside the gap only. Beyond the edge there is no more changing field to collect, so B gets weaker again.`, mistake: "whole-current", work: [`0.2 × ${num(I)} × ${num(d / 100)} / ${num(R / 100)}² = ${num((20 * I * d) / R ** 2)}`] },
              { value: (0.2 * I) / d, why: "The distance went in as centimeters. The number 0.2 is made for meters.", mistake: "powers-slip", work: [`0.2 × ${num(I)} / ${d} = ${num((0.2 * I) / d)}`] },
              { value: (0.2 * I * d) / 100, why: "You multiplied by the distance. Farther away the field has to be weaker.", mistake: "turned-over", work: [`0.2 × ${num(I)} × ${num(d / 100)} = ${num((0.2 * I * d) / 100)}`] },
            ],
            typed: { unit: "microtesla", hint: "Does your circle hold all of the changing field? Then use the rule for a wire, with the distance in meters." },
            solution: [`Walk around a circle of ${d} cm. The plates reach out only to ${R} cm, so the circle holds the whole gap.`, `The changing field in the gap does the same as the current in the wire, ${num(I)} A.`, `So B = 0.2 × ${num(I)} / ${num(d / 100)} = ${micro(B)}.`],
            sense: `Beside the wire, at the same distance, you would find the same. The Earth's field is about 50 microteslas.`,
            proof: () => columnField(I, R / 100, d / 100),
          };
        }
        const share = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [3, 5]] as const), x = (R * share[0]) / share[1], part = (I * share[0] ** 2) / share[1] ** 2;
        if (!Number.isInteger(x * 2)) return null;
        if (kind === 1) return {
          question: `${start(I, R)} Between the plates you draw a circle around the middle with a radius of ${num(x)} cm. The changing electric field in it does the same as a current would. How large is that current?`,
          right: { value: part, why: `The circle holds ${share[0] ** 2}/${share[1] ** 2} of the area, so ${share[0] ** 2}/${share[1] ** 2} of the ${num(I)} A.` },
          wrong: [
            { value: I, why: "That is all of it. Your circle holds only a part of the gap.", mistake: "whole-current", work: [`Every circle holds ${num(I)} A`] },
            { value: (I * share[0]) / share[1], why: `The circle is ${share[0]}/${share[1]} as wide, but what it catches goes with the area, and so with the square of that.`, mistake: "wrong-power", work: [`${num(I)} × ${share[0]} / ${share[1]} = ${num((I * share[0]) / share[1])} A`] },
            { value: 0, why: "Real charge does not cross, that is true. But the question is what the growing electric field is worth.", mistake: "needs-a-wire", work: ["No charge crosses, so 0 A"] },
          ],
          typed: { unit: "A", hint: "Which share of the area of the plates lies inside your circle?" },
          solution: [`The field is the same all over the plates, so what a circle holds goes with its area.`, `Its radius is ${share[0]}/${share[1]} of the radius of the plates, so its area is ${share[0] ** 2}/${share[1] ** 2} of theirs.`, `That share of ${num(I)} A is ${num(part)} A.`],
          sense: `The ring outside your circle holds the rest, ${num(I - part)} A.`,
          proof: () => area((s) => (I * 2 * Math.PI * s) / (Math.PI * R * R), 0, x),
        };
        const edge = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), B = (edge * share[0]) / share[1];
        return {
          question: `Two round plates with a radius of ${R} cm are being charged. At their edge the magnetic field in the gap is ${edge} microteslas. How strong is it in the gap, ${num(x)} cm from the middle?`,
          right: { value: B, why: `Between the plates B grows evenly with the distance from the middle. You are at ${share[0]}/${share[1]} of the way, so it is ${share[0]}/${share[1]} of ${edge}.` },
          wrong: [
            { value: edge, why: "The electric field is the same all over the gap, but the magnetic field is not. A smaller circle holds less.", mistake: "whole-current", work: [`The same everywhere in the gap: ${edge}`] },
            { value: (edge * share[1]) / share[0], why: "That would be right around a thin wire. Here a smaller circle also holds less of what makes the field.", mistake: "whole-current", work: [`${edge} × ${share[1]} / ${share[0]} = ${num((edge * share[1]) / share[0])}`] },
            { value: (edge * share[0] ** 2) / share[1] ** 2, why: "The changing field in the circle does go with the square. But it is spread along a shorter way around, and that takes one power back.", mistake: "wrong-power", work: [`${edge} × (${share[0]}/${share[1]})² = ${num((edge * share[0] ** 2) / share[1] ** 2)}`] },
          ],
          typed: { unit: "microtesla", hint: "In the middle it is zero, and at the edge it is largest. How does it grow in between?" },
          solution: [`A circle at ${share[0]}/${share[1]} of the way holds ${share[0] ** 2}/${share[1] ** 2} of the changing field.`, `Its way around is ${share[0]}/${share[1]} as long. Share out the one along the other: ${share[0] ** 2}/${share[1] ** 2} divided by ${share[0]}/${share[1]} is ${share[0]}/${share[1]}.`, `So B = ${edge} × ${share[0]} / ${share[1]} = ${micro(B)}.`],
          sense: "It grows evenly from zero in the middle to its largest value at the edge.",
          proof: () => (edge * columnField(1, R / 100, x / 100)) / columnField(1, R / 100, (R / 100) * 0.9999),
        };
      }
      if (level === 2) {
        const R = r.pick([5, 6, 8, 10, 12, 15, 20]), x = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12].filter((q) => q <= 0.85 * R)), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), B = (20 * I * x) / R ** 2, kind = r.int(0, 3);
        if (B < 0.3) return null;
        const area2 = num((R / 100) ** 2, 4), who = r.pick(PEOPLE);
        if (kind === 0) {
          const given = round(B, 3);
          if (Math.abs(given - B) > 1e-9) return null;
          return {
            question: `${who} holds a tiny sensor in the gap between two round plates that are being charged. The plates have a radius of ${R} cm. The sensor is ${x} cm from the middle and shows ${micro(given)}. How large is the current in the wire? ${RULE}`,
            right: { value: I, why: `From B = 0.2 I r/R² you get I = B R²/(0.2 r) = ${num(given)} × ${area2} / (0.2 × ${num(x / 100)}) = ${num(I)} A.` },
            wrong: [
              { value: (given * x) / 20, why: `You used the rule for a wire, as if a circle of ${x} cm held the whole current. It holds only a share of it.`, mistake: "whole-current", work: [`I = B r / 0.2 = ${num(given)} × ${num(x / 100)} / 0.2 = ${num((given * x) / 20)} A`] },
              { value: (given * R) / 20, why: `You took the rule for the edge. The sensor is farther in, where the field is weaker, so the current must be larger than that.`, mistake: "whole-current", work: [`I = B R / 0.2 = ${num(given)} × ${num(R / 100)} / 0.2 = ${num((given * R) / 20)} A`] },
              { value: (given * R * R) / (0.2 * x), why: "The lengths went in as centimeters. The number 0.2 is made for meters.", mistake: "powers-slip", work: [`${num(given)} × ${R}² / (0.2 × ${x}) = ${num((given * R * R) / (0.2 * x))}`] },
            ],
            typed: { unit: "A", hint: "Solve B = 0.2 I r/R² for the current. All lengths in meters." },
            solution: [`The circle through the sensor holds the share r²/R² of the changing field, which gives B = 0.2 I r/R².`, `Solve for the current: I = B R² / (0.2 r).`, `R² = ${num(R / 100)}² = ${area2}, and 0.2 r = 0.2 × ${num(x / 100)} = ${num(0.2 * (x / 100))}.`, `I = ${num(given)} × ${area2} / ${num(0.2 * (x / 100))} = ${num(I)} A.`],
            sense: "An ammeter in the wire would show the same. But for this nobody had to touch the wire.",
            proof: () => solve((i) => columnField(i, R / 100, x / 100) - given, 0, 100),
          };
        }
        const round2 = r.chance(0.5);
        return {
          question: `${round2 ? `${start(I, R)} ${who} measures the magnetic field in the gap, ${x} cm from the middle. What should the sensor show?` : `Two round plates, ${2 * R} cm across, are charged by a current of ${num(I)} A. How strong is the magnetic field in the gap, ${x} cm from the middle?`} ${RULE}`,
          right: { value: B, why: `The circle holds only the share r²/R² of the changing field: B = 0.2 × ${num(I)} × ${num(x / 100)} / ${area2} = ${micro(B)}.` },
          wrong: [
            { value: (20 * I) / x, why: `That would be the field ${x} cm from a thin wire. But your circle lies between the plates and holds only a part of the changing field.`, mistake: "whole-current", work: [`0.2 × ${num(I)} / ${num(x / 100)} = ${num((20 * I) / x)}`] },
            none("Real charge does not cross the gap. But the electric field grows in there, and that makes magnetism just as a current does."),
            { value: (20 * I) / R, why: `That is the field at the edge. You are only ${x} cm out, and there it is weaker.`, mistake: "stopped-early", work: [`0.2 × ${num(I)} / ${num(R / 100)} = ${num((20 * I) / R)}`] },
            { value: (0.2 * I * x) / R ** 2, why: "The lengths went in as centimeters. One length is left over below the line, so the result is a hundred times too small.", mistake: "powers-slip", work: [`0.2 × ${num(I)} × ${x} / ${R}² = ${num((0.2 * I * x) / R ** 2)}`] },
          ],
          typed: { unit: "microtesla", hint: `The radius of the plates is ${R} cm. Your circle is smaller, so first ask which share of the changing field it holds.` },
          solution: [`Walk around a circle of ${x} cm in the gap. No charge crosses it, but the electric field through it grows.`, `The whole gap is worth ${num(I)} A. The circle holds the share r²/R² = ${x}²/${R}² of it, which is ${num((I * x * x) / (R * R))} A.`, `Put that into the rule for a wire: B = 0.2 × ${num((I * x * x) / (R * R))} / ${num(x / 100)} = ${micro(B)}.`, `Or all at once: 0.2 × ${num(I)} × ${num(x / 100)} / ${area2} = ${num(B)}.`],
          sense: `At the edge it is ${num((20 * I) / R)}, so ${num(B)} fits farther in. The Earth's field is about 50 microteslas.`,
          proof: () => columnField(I, R / 100, x / 100),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const V = r.pick([50, 100, 200, 300, 400, 500, 800, 1000]), gap = r.pick([0.5, 1, 2, 4, 5]), x = r.pick([2, 3, 4, 5, 6, 8, 10]), rate = V / (gap / 1000), B = ((x / 100) * rate * 1e6 * 1e9) / (2 * LIGHT ** 2);
        if (B < 2 || V / gap > 1000) return null;
        const apart = gap === 0.5 ? "0.0005" : num(gap / 1000);
        return {
          question: `Two large round plates are ${num(gap)} mm apart. The voltage between them rises evenly by ${num(V)} volts in each microsecond. How strong is the magnetic field in the gap, ${x} cm from the middle, in nanoteslas? Take c² = 8.99 × 10¹⁶.`,
          right: { value: B, why: `E grows by ${num(rate * 1e6)} V/m each second. Around the circle 2π r B = π r² × that / c², so B = r/2 × ${num(rate * 1e6)} / c² = ${num(B)} nanoteslas.` },
          wrong: [
            { value: B * gap / 1000, why: `You put the volts in where the field belongs. The field is volts for each meter: ${num(V)} / ${apart}.`, mistake: "stopped-early", work: [`Rate: ${num(V * 1e6)}`, `${num(x / 200)} × ${num(V * 1e6)} / c² = ${num((B * gap) / 1000)} nT`] },
            { value: 2 * B, why: "The half is missing. The flux goes with π r² and the way around with 2π r, so r/2 is left.", mistake: "wrong-power", work: [`${num(x / 100)} × ${num(rate * 1e6)} / c² = ${num(2 * B)} nT`] },
            { value: B * 2 * Math.PI * (x / 100), why: "That is B added up all around the circle. Divide it by the way around, 2π r.", mistake: "stopped-early", work: [`π × ${num(x / 100)}² × ${num(rate * 1e6)} / c² = ${num(B * 2 * Math.PI * (x / 100))}`] },
            none("No charge crosses the gap, but the electric field in it grows, and that is enough."),
          ],
          typed: { unit: "nanotesla", hint: "First the field: E is the voltage divided by the gap. How much does E gain in a second? Then walk around the circle: 2π r B = π r² × (rate of change of E)/c²." },
          solution: [
            `The field in the gap is voltage divided by distance. In each microsecond it gains ${num(V)} / ${apart} = ${num(rate)} V/m.`,
            `In a second that would be a million times as much: ${num(rate * 1e6)} V/m.`,
            "Walk around the circle: 2π r B = (rate of change of E) × π r² / c². So B = r/2 × (rate of change of E) / c².",
            `B = ${num(x / 200)} × ${num(rate * 1e6)} / (8.99 × 10¹⁶) = ${num(B * 1e-9)} T, which is ${num(B)} nanoteslas.`,
          ],
          sense: `The Earth's field is 50,000 nanoteslas, so this is ${num(50000 / B, 2)} times weaker. No wonder that nobody had stumbled on it.`,
          // Another way: from the charge on a round piece of plate, count the amperes that feed it, and use the rule for a wire.
          proof: () => { const amps = EPSILON * Math.PI * (x / 100) ** 2 * rate * 1e6; return ((0.2 * amps) / (x / 100)) * 1000; },
        };
      }
      if (kind === 1) {
        const R = r.pick([6, 8, 9, 10, 12, 15, 16, 18, 20]), x = r.pick([3, 4, 5, 6, 8, 9, 10, 12].filter((q) => q <= 0.8 * R)), out = (R * R) / x, I = r.pick([1, 2, 3, 4, 5]);
        return {
          question: `${start(I, R)} At one point in the gap, ${x} cm from the middle, the magnetic field is ${micro((20 * I * x) / R ** 2)}. Toward the edge it gets stronger, and beyond the edge weaker again. How far from the middle, outside the plates, is it just as strong as at your point?`,
          right: { value: out, why: `Inside B goes with r/R², outside with 1/r. They are equal when 1/r = ${x}/${R}², so r = ${R * R} / ${x} = ${num(out)} cm.` },
          wrong: [
            { value: 2 * R - x, why: `You went as far beyond the edge as your point is inside it. But inside the field changes evenly, and outside it fades more and more slowly.`, mistake: "wrong-power", work: [`${R} + (${R} − ${x}) = ${2 * R - x} cm`] },
            { value: R, why: "There the field stops growing and begins to fade. That is true, and you need it. But at the edge it is stronger than at your point, so you have to go on outward.", mistake: "stopped-early", work: [`Beyond ${R} cm the field gets weaker again`] },
            { value: R * Math.sqrt(R / x), why: "You let the field fade with the square of the distance. Around a current it fades with the distance itself.", mistake: "wrong-power", work: [`r² = ${R}³ / ${x}`, `r = ${num(R * Math.sqrt(R / x))} cm`] },
          ],
          typed: { unit: "cm", hint: "Write down B inside, 0.2 I r/R², and B outside, 0.2 I/r. Set them equal." },
          solution: [
            `Inside, at ${x} cm, the circle holds a share of the changing field: B = 0.2 I × ${x}/${R}², apart from the units.`,
            "Outside, the circle holds all of it: B = 0.2 I / r.",
            `Set them equal. The 0.2 I drops out, and 1/r = ${x}/${R * R}.`,
            `So r = ${R * R} / ${x} = ${num(out)} cm.`,
          ],
          sense: `It lies ${num(out - R)} cm beyond the edge, much farther than the ${R - x} cm by which your point is inside. The current did not matter at all.`,
          proof: () => { const here = columnField(I, R / 100, x / 100); return solve((q) => columnField(I, R / 100, q / 100) - here, R * 1.001, 60 * R); },
        };
      }
      const R = r.pick([8, 10, 12, 15, 20]), x = r.pick([4, 5, 6, 8, 10].filter((q) => q <= 0.8 * R)), I = r.pick([1, 2, 3, 4, 5]), away = r.pick([10, 15, 20, 25, 30, 40]), J = r.pick([1, 2, 3, 4, 5, 6]), same = r.chance(0.5);
      if (x + away < R + 5) return null;
      const one = (20 * I * x) / R ** 2, two = (20 * J) / away, B = same ? Math.abs(one - two) : one + two, other = same ? one + two : Math.abs(one - two);
      if (Math.abs(one - two) < 0.3 || one < 0.3) return null;
      return {
        question: `A straight wire brings ${I} A to two round plates with a radius of ${R} cm, which are being charged. A second straight wire runs beside it, with a steady ${J} A in ${same ? "the same" : "the opposite"} direction. You measure in the gap, on the line from the middle toward the second wire: ${x} cm from the middle and ${away} cm from the second wire. How strong is the magnetic field in total? ${RULE}`,
        right: { value: B, why: `The gap gives ${num(one, 4)} and the second wire ${micro(two, 4)}. Between two currents in ${same ? "the same direction the rings run against each other, so subtract" : "opposite directions the rings run the same way, so add"}.` },
        wrong: [
          { value: other, why: same ? "You added them. Between two currents that run the same way, the rings of one run up where the rings of the other run down." : "You took one from the other. Between two currents that run opposite ways, both rings point the same way.", mistake: "lost-direction", work: [`${num(one, 4)} ${same ? "+" : "and"} ${num(two, 4)}${same ? ` = ${num(other)}` : `: the difference is ${num(other)}`}`] },
          { value: same ? Math.abs((20 * I) / x - two) : (20 * I) / x + two, why: `For the gap you used the rule for a thin wire. Your circle of ${x} cm holds only a part of the changing field.`, mistake: "whole-current", work: [`0.2 × ${I} / ${num(x / 100)} = ${num((20 * I) / x, 4)}`, `together with ${num(two, 4)}: ${num(same ? Math.abs((20 * I) / x - two) : (20 * I) / x + two)}`] },
          { value: two, why: "That is the second wire alone. The changing electric field in the gap makes magnetism too.", mistake: "needs-a-wire", work: [`0.2 × ${J} / ${num(away / 100)} = ${num(two, 4)}`] },
          { value: one, why: "That is the gap alone. The field of the second wire is there as well.", mistake: "stopped-early", work: [`0.2 × ${I} × ${num(x / 100)} / ${num(R / 100)}² = ${num(one, 4)}`] },
        ],
        typed: { unit: "microtesla", hint: "Work out the two fields one by one. Then use the right-hand rule: do they point the same way between the two currents?" },
        solution: [
          `In the gap your circle holds the share ${x}²/${R}², so B = 0.2 × ${I} × ${num(x / 100)} / ${num(R / 100)}² = ${micro(one, 4)}.`,
          `The second wire is ${away} cm away: B = 0.2 × ${J} / ${num(away / 100)} = ${micro(two, 4)}.`,
          "The growing field in the gap makes rings just as the current in its wire does, and in the same sense.",
          same ? "Hold both hands around the two currents with the thumbs the same way. In between, the fingers of one hand point up and those of the other down." : "Hold both hands around the two currents with the thumbs in opposite directions. In between, the fingers of both hands point the same way.",
          same ? `So the smaller takes away from the larger: ${num(Math.max(one, two), 4)} − ${num(Math.min(one, two), 4)} = ${micro(B)}.` : `So they add: ${num(one, 4)} + ${num(two, 4)} = ${micro(B)}.`,
        ],
        sense: same ? "Where the two are equally strong, a compass between them would feel nothing of either." : "The Earth's field, about 50 microteslas, is stronger than both together.",
        proof: () => {
          // Rings by the cross product. The middle of the plates is at 0, you are at x, the second wire is at x + away.
          const ring = (amps: number, from: number) => (0.2 * amps * 100) / from, second = ring(same ? J : -J, x - (x + away));
          return Math.abs(columnField(I, R / 100, x / 100) + second);
        },
      };
    },
  },
  {
    id: "no-axis", name: "Currents that make no magnetism", concept: true,
    spot: "Charge leaks or streams away evenly, from a ball, a rod or through a leaky filling, and the question is what the magnetic field does.",
    teach: [
      "Take a perfectly smooth white billiard ball. Close your eyes and let somebody turn it, any way they like. When you look again, you cannot tell that anything was done. So there is no mark on this ball by which one direction could be picked out. If it had an arrow on it pointing sideways, you would see at once that it had been turned.",
      "A ball that loses charge evenly on all sides is just like that. Whatever fields there are around it must also look the same after every turn. An arrow straight outward does. An arrow sideways does not. So B cannot run in rings, and it cannot point outward either, because that would be a flow out of the ball.",
      "Now with numbers. Let 2 microamperes leave the ball. Through any sphere around it 2 microamperes of real charge go out. The charge inside gets less by 2 microcoulombs each second, so the electric field fades, and its change points inward. That is worth 2 microamperes the other way. The sum is 0, on every patch of the sphere.",
      "So the current is real, and so is its effect. The dying field takes that effect away exactly.",
    ],
    plan: [
      "Turn the arrangement in your mind. After which turns does it look the same?",
      "Keep only those arrows for B that would look the same too. If none are left, B is zero.",
      "Then ask the law why: which current flows, and does the electric field along it grow or fade?",
      "If E fades just as fast as the current carries charge away, the two cancel. If something keeps E up, they do not.",
    ],
    say: {
      ask: "A charged ball loses its charge evenly into the air. That is a current. Why does no compass near it move?",
      points: ["The charge really flows, on all sides alike", "The magnetic field would have to pick a direction, and none is special", "While the charge leaves, the electric field around the ball fades", "The fading field counts as a current the other way and cancels the first"],
      model: "The charge does flow, but on all sides alike, so there is no axis around which magnetic field could circle. The law agrees. As charge leaves, the electric field around the ball gets weaker, and that change counts like a current going inward. At every place it is exactly as large as the real current going outward, so nothing is left to make magnetism.",
    },
    step: "A current with no magnetism",
    before: { lesson: "symmetry", what: "what it means that something looks the same after a turn, and what follows from it" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, what] = r.pick([["A grain of radioactive matter shoots out electrons evenly in all directions", "The electrons"], ["A charged metal ball hangs in smoke and loses its charge evenly on all sides", "The charge"], ["A charged pearl lies in the middle of a jar of salty jelly, and its charge leaks out evenly on all sides", "The charge"], ["A round drop in a thundercloud loses its charge evenly to the damp air around it", "The charge"]] as const);
          return {
            question: `${thing}. What magnetic field does this make?`,
            right: ["None at all", "Everything looks the same on all sides, so B has no way to point. The fading electric field cancels the effect of the current."],
            wrong: [["One that circles around it, as around a wire", "Around which axis? A wire has one. Here every axis is as good as any other.", "every-current-circles"], ["None, because there is no real current without a wire", `${what} really move${what.endsWith("s") ? "" : "s"} outward, and that is a current. It is the fading electric field that makes up for it.`, "needs-a-wire"]],
            solution: ["Turn the whole thing in your mind, any way you like. It looks the same as before.", "Rings of B would lie around some axis, and after a turn they would lie differently. So there can be no rings.", "B straight outward on all sides is impossible too, because magnetic field never flows out of anything.", "So B is zero everywhere."],
            sense: "The law agrees: as charge goes out, the electric field gets weaker, and the two parts of the fourth law cancel at each point.",
            because: "Cut the stream into thin rays, and add up the rings of all rays at one spot. For each ray that pushes a needle up there is a mirror image that pushes it down.",
          };
        },
        (r) => {
          const [ball, wire] = r.pick([["A charged ball that loses its charge evenly to the air", "A long wire with a steady current"], ["A ball that leaks charge evenly on all sides", "One of the two wires that lead to a burning lamp"], ["A charged ball in damp air, leaking evenly", "A bolt of lightning, straight down"]] as const);
          return {
            question: `Three things: (1) ${ball.charAt(0).toLowerCase()}${ball.slice(1)}. (2) ${wire.charAt(0).toLowerCase()}${wire.slice(1)}. (3) a charged ball in dry air that keeps its charge. Around which of them is there a magnetic field?`,
            right: ["Only around the second", "It is the only one with an axis for rings, and the only one in which a current is not canceled."],
            wrong: [["Around the first and the second, because charge flows in both", "Charge does flow in the first one, but evenly on all sides. Its fading electric field cancels the effect.", "every-current-circles"], ["Around all three, because all of them have an electric field", "An electric field makes magnetism only when it changes, and for the first one even that is canceled by the current.", "field-for-its-change"]],
            solution: ["The third one: nothing flows and nothing changes. So no magnetism.", "The second one: a current along a line. Rings of B run around it.", "The first one: a current on all sides alike, and an electric field that fades just as fast. The two cancel."],
            sense: "What decides is not only whether charge flows, but also what the electric field does meanwhile.",
            because: "Turn each one in your mind. The first and the third look the same after every turn, and the second does not. Only there can B have a direction.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), place = r.pick(["the ball", "the drop", "the charged grain"]);
          return {
            question: `${who} says: "Charge streams away from ${place} evenly on all sides. Then B just points straight outward everywhere, like the spines of a hedgehog. That looks the same from all sides too." Which law forbids it?`,
            right: ["∇·B = 0: magnetic field never flows out of anything", "Such a B would flow out of every sphere around the middle, and nothing can do that."],
            wrong: [["∇·E = ρ/ε₀: electric field flows out of charges", "That law allows an outward field, but for E. It says nothing about B.", "mirror-mixed"], ["None of them, so it may well be so", "Go through them once more. The third law says that the flux of B out of any closed surface is zero.", "laws-are-separate"]],
            solution: [`${who} is right about one thing: an outward arrow looks the same from all sides.`, "But put a sphere around it. Everywhere on it B would point out, so the flux out of the sphere would not be zero.", "The third law says that it is zero for every closed surface. So such a B cannot exist."],
            sense: "A sideways B falls to the turning argument and an outward B to the third law. Nothing is left but zero.",
            because: "It would take a magnetic charge in the middle to send out such a field, and electric charge that leaks away is not one.",
          };
        },
        (r) => {
          const q = r.pick([2, 3, 4, 5, 8]);
          return {
            question: `A charged ball loses ${q} microcoulombs each second, evenly on all sides. What happens to the electric field just outside the ball meanwhile?`,
            right: ["It gets weaker all the time, and this change counts in the fourth law", "The field goes with the charge that is still there. That it fades is just what cancels the effect of the current."],
            wrong: [["It stays as it is, because the ball is still charged", "It is still charged, but less and less. The field goes with the charge that is left.", "left-out-time"], ["It gets weaker, but that does not matter for the magnetic field", "It matters a great deal. A changing electric field counts just like a current.", "needs-a-wire"]],
            solution: [`The field just outside goes with the charge on the ball: half the charge, half the field. And the charge goes down by ${q} microcoulombs each second.`, "So the electric field fades. It still points outward, but its change points inward.", `In the fourth law this change is worth ${q} microamperes inward, and the real current is ${q} microamperes outward. Together they make nothing.`],
            sense: "If the field did not fade, the current alone would be left, and it would have no way to lay its rings.",
            because: "By the first law the flux out of a sphere is the charge inside, divided by ε₀. With less charge inside there must be less flux.",
          };
        },
      ],
      2: [
        (r) => {
          const [where, line] = r.pick([["at the very top a thin wire is attached that carries it straight up", "the wire"], ["a small spark jumps from its right side, straight to a metal plate", "the spark"], ["a thin jet of drops falls from its lowest point and carries it straight down", "the jet"]] as const);
          return {
            question: `A charged ball loses its charge. But not evenly this time: ${where}. Is there a magnetic field now?`,
            right: [`Yes, in rings around ${line}`, "Now one direction is special, and the current along it is not canceled everywhere."],
            wrong: [["No, the field of the ball fades, and that cancels the current again", "Counted over a whole sphere it does. But the current now runs along one line, and the fading field is spread over all directions. At one and the same place they are not equal and opposite.", "lost-direction"], ["Yes, and it points straight away from the ball on all sides", "Magnetic field never flows out of anything. It can only run in closed rings.", "mirror-mixed"]],
            solution: [`Turn the arrangement in your mind. It looks the same only when you turn it around the line of ${line}.`, "Rings around that line look the same after such a turn, so they are allowed.", `And the law asks for them. Along ${line} a strong current flows, and the field of the ball, which fades on all sides, cannot cancel it there.`],
            sense: `Close to ${line} the field is that of a current in a wire.`,
            because: `Draw a small loop around ${line}. The current goes through it, while the fading field of the ball sends only a small part of its change through so small a loop.`,
          };
        },
        (r) => {
          const a = r.pick([2, 3, 4, 5, 6, 8]), who = r.pick(PEOPLE);
          return {
            question: `${who} puts an imagined sphere around a ball that leaks ${a} microamperes evenly into the air. ${who} counts current as plus when it goes out. How much do the current and the changing electric field count for together, on the whole sphere?`,
            right: ["0 in total", `The current is +${a} microamperes, and the field that fades is worth −${a}.`],
            wrong: [[`${a} microamperes, because the changing field is not a current`, "It is not a current, but in the fourth law it counts just like one. Leave it out and you are back with the old law, which failed.", "needs-a-wire"], [`${2 * a} microamperes, because both of them count`, "Both count, but in opposite directions. The current goes out, and the change of a fading field points in.", "lost-direction"]],
            solution: [`The real charge goes out: +${a} microamperes.`, `The charge inside goes down by ${a} microcoulombs each second, so the flux of E out of the sphere shrinks. That is worth −${a} microamperes.`, `Together: ${a} − ${a} = 0.`],
            sense: "For a closed surface it always comes out as 0. That is the conservation of charge.",
            because: "The sum has to equal the circling of B taken over a surface without an edge. Where there is no edge, there is nothing to walk around, so it is zero.",
          };
        },
        (r) => {
          const filling = r.pick(["The plastic between its plates", "The oil between its plates", "The old paper between its plates"]);
          return {
            question: `A charged capacitor with large plates is cut off from its battery. ${filling} conducts a little, so charge leaks straight across, evenly over the whole gap. What is the magnetic field in the gap?`,
            right: ["Zero", "The electric field fades just as fast as the current carries charge across. The two cancel at every point."],
            wrong: [["The same as in a thick wire that carries this current", "It would be, if something kept the electric field up. But nobody brings new charge, so the field fades, and that cancels the current.", "every-current-circles"], ["Zero, because a leak inside a filling is no current", "It is one. Charge really crosses from plate to plate. What makes B vanish is the field that fades.", "needs-a-wire"]],
            solution: ["Two things count in the gap: the leaking charge and the changing electric field.", "Nothing comes in through the wires, so the plates lose just as much charge as leaks across.", "So E fades at the rate −j/ε₀, and the new part of the law is just the opposite of the first part.", "Together they are zero, and so is B."],
            sense: "Seen from outside, no current runs in the wires, and nothing around the capacitor could turn a needle.",
            because: "Draw a loop around one of the wires and pull its film through the gap. In the wire nothing flows, so the sum around the loop is zero, and it must be zero for the bag through the gap as well.",
          };
        },
        (r) => {
          const part = r.pick(["the top half", "a cap that covers a third of the sphere", "a quarter of the sphere"]);
          return {
            question: `A ball leaks charge evenly on all sides. Draw a loop on an imagined sphere around it, the edge of ${part}. What did the old law, without Maxwell's part, get wrong here?`,
            right: ["It gave two different answers for one loop: a current out through this part, or a current out through the rest", "Both surfaces have the same edge. Seen from the loop the two currents even run in opposite senses, so no single B could fit both."],
            wrong: [["Nothing, both surfaces give the same current", "Try it. Through the one the charge goes out one way, and through the other it goes out on the other side of the loop.", "lost-direction"], ["It forgot that there is no current without a wire", "It did count the current, and rightly so. What it left out was the electric field that fades.", "needs-a-wire"]],
            solution: ["The loop is the edge of the part you chose, and also the edge of the rest of the sphere.", "Charge goes out through both. But seen from the loop, out through the one is up, and out through the other is down.", "So the old law gives B one way around, or the other way around, depending on the surface you think of.", "With the fading electric field each surface counts for zero, and the two agree."],
            sense: "It is the same trouble as with the film and the bag at the capacitor. Wherever charge gets less or piles up, the old law contradicts itself.",
            because: "For steady currents every bit of charge that goes in through one surface comes out through the other, so both agree. Here charge comes out through both, and that is the sign that something changes inside.",
          };
        },
      ],
      3: [
        (r) => {
          const [volts, filling] = r.pick([[12, "damp paper"], [100, "a weak conductor"], [24, "salty jelly"], [500, "a poor plastic"]] as const), alone = r.chance(0.5);
          return {
            question: `Between two round plates there is ${filling}, and a steady current leaks straight across. ${alone ? "Case 1: the plates are cut off from everything and slowly lose their charge. Case 2:" : "Case 1: the plates have just been cut off from the battery. Case 2:"} a battery holds them at a steady ${volts} volts. In which case is there a magnetic field in the gap?`,
            right: ["Only in case 2", "With the battery the electric field stays the same, so nothing cancels the current. In case 1 the fading field does."],
            wrong: [["In both, because the same current crosses the gap", "The current is the same, but in case 1 the electric field fades along with it, and that takes the magnetism away.", "every-current-circles"], ["Only in case 1, because only there the electric field changes", "It does change there, but the charge that leaks counts as well, and the two cancel. In case 2 the current stands alone.", "needs-a-wire"]],
            solution: ["Add up what counts in each case: the current that leaks, and the change of E.", "Case 1: no new charge arrives, so E fades just as fast as charge crosses. The sum is zero.", "Case 2: the battery brings in as much charge as leaks away, so E stays as it is. Only the current is left.", "So in case 2 there is a B, as inside a thick wire. In case 1 there is none."],
            sense: "The wires tell the same story. In case 2 a current runs in them, in case 1 none.",
            because: "Beyond the edge of the plates B must fit the wires that lead to them. Wires without current have no rings, and so there can be none around the gap.",
          };
        },
        (r) => {
          const [ball, beat] = r.pick([["A charged rubber balloon", "is blown up and let shrink again, over and over"], ["A round charged star", "swells and shrinks evenly, over and over"], ["A charged soap bubble", "grows and shrinks evenly, over and over"]] as const);
          return {
            question: `${ball} ${beat}, and its charge moves out and in with it. It stays perfectly round. What does an instrument far away notice of this motion?`,
            right: ["Nothing: E there stays steady, and there is no B and no wave", "Outside, the field depends only on the charge inside the sphere through the instrument, and that never changes."],
            wrong: [["An electromagnetic wave, because charge is shaking", "Shaking charge usually does make waves. But here every bit that moves one way has a partner that moves the opposite way, and far away they cancel.", "every-current-circles"], ["A steady magnetic field, because charge is always moving", "The charge moves straight out and straight in, on all sides alike. There is no axis around which the field could lie.", "every-current-circles"]],
            solution: ["Look at a sphere through the instrument. All the charge stays inside it, and it is always the same amount.", "By the first law the flux of E out of this sphere stays the same, and by the evenness so does E at every point of it.", "B has no direction in which it could point, so it is zero.", "Without a changing E and without B there is no wave."],
            sense: "A real transmitter needs an axis. In an aerial the charge runs up and down, not outward on all sides.",
            because: "Suppose there were a wave. Its E and B would have to lie sideways, across the way it runs, and on a sphere without any mark on it no sideways direction can be chosen.",
          };
        },
        (r) => {
          const half = r.pick(["the lower half is covered with wax", "the left half is painted with varnish", "a rubber cap covers one half"]);
          return {
            question: `A charged ball leaks into damp air, but ${half}, so charge leaves only through the bare half. Can there be a magnetic field now, and how would it have to lie?`,
            right: ["Yes, in rings around the line through the middle of the bare half", "The ball still looks the same when it is turned around this line, and rings around it fit that. Nothing cancels them any more."],
            wrong: [["No, the fading field still cancels the current", "In total it does, but not at each place. The current goes out on one side only, and the field fades on all sides.", "lost-direction"], ["Yes, straight out of the bare half, along with the charge", "Then B would flow out of the ball, and magnetic field never flows out of anything.", "mirror-mixed"]],
            solution: ["Ask after which turns the arrangement still looks the same. Now only turns around one line are left, the one through the middle of the bare half.", "Rings around that line stay the same under those turns, so they are allowed.", "And they are needed. In front of the bare half more charge flows than the fading field makes up for, and in front of the covered half there is only the fading field."],
            sense: "The less even the leak is, the more it is like a wire. A single thin jet would be the extreme.",
            because: "Take a loop around that line, right in front of the bare half. All of the current goes out on this side, but the fading field is spread over both. So the two cannot cancel in this loop.",
          };
        },
        (r) => {
          const [rod, around] = r.pick([["A long straight charged rod", "the rod"], ["A long charged wire", "the wire"], ["A long charged glass tube", "the tube"]] as const);
          return {
            question: `${rod} stands in damp air and loses its charge evenly to all sides, straight outward. This time there is an axis, ${around} itself. Is there magnetic field in rings around it?`,
            right: ["No: through a flat film across the axis no charge flows, and no changing E goes through it", "Everything runs outward, along the film and not through it. So nothing makes B circle around that loop."],
            wrong: [["Yes, now that there is an axis, the rings can lie around it", "They could lie there, but something has to make them. A current makes rings around its own direction, and here it runs outward, not along the axis.", "every-current-circles"], ["Yes, because the electric field around it is changing", "It changes, but its change points straight inward, not along the axis. And the leaking charge cancels it anyway.", "field-for-its-change"]],
            solution: [`Draw a ring around ${around} and stretch a flat film across it.`, "The charge runs straight outward, so it runs along the film and never through it.", "The electric field points outward as well. So does its change, only backward. That does not go through the film either.", "Nothing goes through, so B does not circle. And on any other loop current and fading field cancel."],
            sense: `Send a current along ${around}, and the rings are there at once.`,
            because: `A mirror shows it too. Hold a mirror across ${around}: rod and leak look the same in it. Rings of B belong to a current along the axis, and in the mirror that current would run the other way.`,
          };
        },
      ],
    }),
  },
  {
    id: "charge-adds-up", name: "The laws keep the books on charge",
    spot: "Charge flows in and out of something, piles up or leaks, and you want to know what is left, how fast the field grows, or whether the laws already say that charge is kept.",
    teach: [
      "Think of a parking garage. Nobody has to count the cars inside. If 50 drive in during an hour and 30 drive out, there are 20 more in it. The only thing that could spoil this would be cars that vanish or appear on the parking deck. With charge that never happens.",
      "For charge, the counter at the gate is the current. If 3 amperes run onto a plate and 1 ampere leaks off it, the plate gains 2 coulombs in each second. And as the charge grows, so does the electric field that starts on it.",
      "This growing field is what Maxwell counts next to the current. Take all of what goes out of a closed box: 1 ampere leaks out, 3 come in, which makes −2. The growing field through the walls is worth +2. The sum is always 0, for every box, whatever goes on inside.",
      "And there lies the surprise. Nobody put the conservation of charge into the four laws as an extra line. It is in there, spread over two of them: the fourth says that the sum is 0, and the first says that the field out of the box grows with the charge inside.",
    ],
    see: {
      demo: { plot: "displacement", params: { r: 6, i: 2 } },
      guess: "A wire brings 2 A to the plates, and nothing leaks. So in the gap only the growing electric field counts. Look 12 cm out, where a circle holds the whole gap. If the growing field were worth less than the 2 A of the wire, which of the two curves would lie lower? And does it?",
      saw: "The curve of the gap would lie lower, and it does not. From the edge of the plates outward the two curves are one: 3.3 microteslas at 12 cm, and 5 microteslas when you raise the current to 3 A. So the growing field makes up for the missing current to the last bit. That is the charge on the plates, counted by the fields.",
    },
    plan: [
      "Draw a closed box around the thing you look at.",
      "List every current that crosses its walls, on wires, through air or through a gas. In is plus, out is minus.",
      "The sum is what the charge inside gains each second.",
      "In amperes, the growing electric field out of the box is worth just as much.",
      "A loop in a gap holds both: real current that leaks across, and growing field. Together they make as much as the wire brings.",
    ],
    say: {
      ask: "Why is there no fifth law on Maxwell's page that says \"charge is never lost\"?",
      points: ["The fourth law says that current and changing field together never flow out of a box", "The first law says that the field out of a box goes with the charge inside", "Together: what flows out as current is what the charge inside loses", "So the four laws already contain it, but only with Maxwell's part"],
      model: "Because it follows from the four that are there. By the fourth law, current plus changing electric field never flow out of a closed box in total. By the first, the field out of the box grows and shrinks with the charge inside. So if some current flows out, the charge inside has to go down by just that much. Without Maxwell's part the laws would even have said that charge can never pile up at all.",
    },
    step: "Why the old law had to fail",
    before: { lesson: "flux-and-circulation", what: "how to count what flows out of a closed box, and why the inner walls cancel" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.55)) {
          const inn = r.pick([5, 6, 8, 10, 12, 15, 18, 20]), out = r.pick([1, 2, 3, 4, 5, 6, 8, 9]), t = r.pick([2, 3, 4, 5]), gain = (inn - out) * t;
          if (inn - out < 2 || gain > 50) return null;
          const [place, path, way] = r.pick([["The big dome of a Van de Graaff generator", "leak", "into the damp air"], ["A large metal ball on a glass foot", "leak", "away over the dusty glass"], ["The top of a lightning machine in a science museum", "spray", "off a sharp corner"]] as const);
          return {
            question: `${place} starts without charge. A belt brings it ${inn} microamperes, and ${out} ${out === 1 ? "microampere" : "microamperes"} ${path}${out === 1 ? "s" : ""} ${way}. How much charge is on it after ${t} seconds?`,
            right: { value: gain, why: `Each second ${inn} microcoulombs come and ${out} go, so ${inn - out} stay. In ${t} seconds that is ${gain}.` },
            wrong: [
              { value: inn * t, why: `You counted only what the belt brings. What ${path}s away is a current as well, though it runs in no wire.`, mistake: "needs-a-wire", work: [`${inn} × ${t} = ${inn * t}`] },
              { value: (inn + out) * t, why: "You added the two. The one brings charge and the other takes it away.", mistake: "lost-direction", work: [`(${inn} + ${out}) × ${t} = ${(inn + out) * t}`] },
              { value: inn - out, why: `That is what it gains in one second. It goes on for ${t} seconds.`, mistake: "stopped-early", work: [`${inn} − ${out} = ${inn - out}`] },
            ],
            typed: { unit: "microcoulombs", hint: "One microampere is one microcoulomb in each second. How much stays on it each second?" },
            solution: [`A microampere is a microcoulomb each second. So ${inn} come and ${out} ${out === 1 ? "goes" : "go"} in every second.`, `No charge gets lost, so ${inn} − ${out} = ${inn - out} microcoulombs stay on it each second.`, `In ${t} seconds that makes ${inn - out} × ${t} = ${gain} microcoulombs.`],
            sense: "Such domes hold some tens of microcoulombs at most. Then the field at the surface is so strong that the air gives way and it sparks.",
            // Another way: count the electrons.
            proof: () => { let electrons = 0; for (let i = 0; i < 1000; i++) electrons += ((inn - out) * 1e-6 * (t / 1000)) / 1.602e-19; return electrons * 1.602e-19 * 1e6; },
          };
        }
        const a = r.int(3, 30) / 10, b = r.int(3, 30) / 10, c = r.int(3, 40) / 10, last = round(a + b - c, 5);
        if (last < 0.3 || a === b) return null;
        const box = r.pick(["a radio", "an amplifier", "a power supply", "a printer", "a coffee machine", "a pump control"]);
        return {
          question: `${who} measures the currents in the four wires of ${box} that runs steadily, so that no charge piles up inside. ${num(a)} A and ${num(b)} A run in, and ${num(c)} A run out through the third wire. How much must run out through the fourth?`,
          right: { value: last, why: `What goes in must come out again: ${num(a)} + ${num(b)} − ${num(c)} = ${num(last)} A.` },
          wrong: [
            { value: round(a + b, 5), why: `That is everything that runs in. ${num(c)} A of it already leave through the third wire.`, mistake: "stopped-early", work: [`${num(a)} + ${num(b)} = ${num(round(a + b, 5))} A`] },
            { value: round(a + b + c, 5), why: `The ${num(c)} A run out, so they count with the other sign.`, mistake: "lost-direction", work: [`${num(a)} + ${num(b)} + ${num(c)} = ${num(round(a + b + c, 5))} A`] },
            { value: 0, why: "The box runs on the energy of the current, not on its charge. All the charge comes out again.", mistake: "charge-gets-lost", work: ["The rest is used up inside: 0 A"] },
            { value: round(a - c, 5), why: `You left out the second wire, which brings in ${num(b)} A.`, mistake: "stopped-early", work: [`${num(a)} − ${num(c)} = ${num(round(a - c, 5))} A`] },
          ].filter((w) => w.value >= 0),
          typed: { unit: "A", hint: "Nothing piles up. So all that runs in has to run out again." },
          solution: ["Draw a closed box around it. Nothing piles up inside, so the sum of what goes out must be the sum of what comes in.", `In: ${num(a)} + ${num(b)} = ${num(round(a + b, 5))} A.`, `Out: ${num(c)} A and the unknown current. So it is ${num(round(a + b, 5))} − ${num(c)} = ${num(last)} A.`],
          sense: "What the machine uses up is energy. Not a single electron stays behind.",
          proof: () => solve((x) => { let inside = 0; for (let i = 0; i < 100; i++) inside += (a + b - c - x) / 100; return -inside; }, -20, 20),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const I = r.int(8, 60) / 10, leak = r.int(2, 30) / 10, field = round(I - leak, 5);
          if (field < 0.4) return null;
          const [film, unit] = r.pick([["The thin, glowing gas between the plates", "A"], ["The thin, glowing gas between the plates", "mA"], ["The damp air between the plates", "µA"], ["The smoke between the plates", "µA"]] as const);
          return {
            question: `A wire brings ${num(I)} ${unit} to one plate of a capacitor. ${film} conducts a little, so ${num(leak)} ${unit} of real charge cross the gap. Draw a loop around the wire and pull its film through the gap like a bag. How much must the growing electric field be worth in that bag, in ${unit}?`,
            right: { value: field, why: `Together the two must make the ${num(I)} ${unit} of the wire. The leak makes ${num(leak)} of them, so the field makes ${num(field)}.` },
            wrong: [
              { value: I, why: `That is the sum of both. Real charge crosses the bag as well, and it makes up ${num(leak)} ${unit} of it.`, mistake: "needs-a-wire", work: [`The field alone: ${num(I)} ${unit}`] },
              { value: round(I + leak, 5), why: "You added the leak. It takes charge off the plate, so the field grows more slowly because of it, not faster.", mistake: "lost-direction", work: [`${num(I)} + ${num(leak)} = ${num(round(I + leak, 5))} ${unit}`] },
              { value: leak, why: "That is the part that the real charge makes. The field has to make up for the rest.", mistake: "stopped-early", work: [`${num(leak)} ${unit} cross the gap`] },
            ],
            typed: { unit, hint: "A flat film across the wire counts the whole current. The bag has the same edge, so it must count the same." },
            solution: [`A flat film across the wire counts ${num(I)} ${unit}. The bag has the same edge, so it must come to the same sum.`, `Through the bag go ${num(leak)} ${unit} of real charge.`, `The rest is the growing electric field: ${num(I)} − ${num(leak)} = ${num(field)} ${unit}.`],
            sense: `It fits the plate too. ${num(I)} come and ${num(leak)} leave, so its charge grows by ${num(field)} each second, and the field grows along with it.`,
            // Another way: follow the charge on the plate in small steps, and get the flux from the first law.
            proof: () => { let q = 0; const dt = 0.001; for (let i = 0; i < 1000; i++) q += I * dt - leak * dt; const flux = q / EPSILON; return EPSILON * flux; },
          };
        }
        const inn = r.int(10, 60) / 10, out1 = r.int(2, 25) / 10, out2 = r.int(2, 25) / 10, more = round(inn - out1 - out2, 5);
        if (Math.abs(more) < 0.4) return null;
        const box = r.pick(["a metal can", "a box around one plate of a capacitor", "a big metal ball", "a car standing on rubber tires"]);
        return {
          question: `You draw a closed surface around ${box}. Wires bring ${num(inn)} mA in, and ${num(out1)} mA and ${num(out2)} mA leave through two other wires. By the fourth law nothing flows out in total when you count the current and the changing electric field together. How much does the changing field count for, with plus for out?`,
          right: { text: `${num(more)} mA`, value: more, why: `The currents give ${num(out1)} + ${num(out2)} − ${num(inn)} = ${num(-more)} mA outward. The field has to make that zero again.` },
          wrong: [
            { text: `${num(-more)} mA`, value: -more, why: `That is what the currents carry out in total. The field must cancel it, so it has the opposite sign.`, mistake: "lost-direction", work: [`${num(out1)} + ${num(out2)} − ${num(inn)} = ${num(-more)} mA`] },
            { text: "0 mA", value: 0, why: "The field would count for nothing only if as much ran out as runs in. Here the charge inside changes, and so the field does.", mistake: "needs-a-wire", work: ["Only the wires count, so the field is 0"] },
            { text: `${num(round(inn + out1 + out2, 5))} mA`, value: round(inn + out1 + out2, 5), why: "In and out have opposite signs. You added all three as if they went the same way.", mistake: "lost-direction", work: [`${num(inn)} + ${num(out1)} + ${num(out2)} = ${num(round(inn + out1 + out2, 5))} mA`] },
          ],
          solution: [`Count the currents, with plus for out: ${num(out1)} + ${num(out2)} − ${num(inn)} = ${num(-more)} mA.`, "Current and changing field together must give 0, because circling never flows out of a closed surface.", `So the changing field counts for ${num(more)} mA.`, more > 0 ? "It is plus, so the flux outward grows. By the first law that means more charge inside, and indeed more comes in than goes out." : "It is minus, so the flux outward shrinks. By the first law that means less charge inside, and indeed more goes out than comes in."],
          sense: `The charge inside ${more > 0 ? "grows" : "goes down"} by ${many(round(Math.abs(more), 5), "millicoulomb")} each second. That cannot go on for long: the voltage soon gets enormous.`,
          proof: () => { let q = 0; for (let i = 0; i < 1000; i++) q += (inn - out1 - out2) / 1000; return EPSILON * (q / EPSILON); },
        };
      }
      const R = r.pick([5, 6, 8, 10, 12, 15, 20]), I = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), leak = round(I * r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), 3), S = Math.PI * (R / 100) ** 2;
      if (r.chance(0.5)) {
        const x = r.pick([2, 3, 4, 5, 6, 8, 10].filter((q) => q <= R)), B = (20 * I * x) / R ** 2, just = (i: number) => (20 * i * x) / R ** 2, ask = r.chance(0.5);
        if (B < 0.4) return null;
        return {
          question: `A wire brings ${num(I)} A to a capacitor with round plates, radius ${R} cm. The thin gas in the gap conducts: ${num(leak)} A of real charge cross it, evenly over the whole gap, and the rest piles up on the plates. How strong is the magnetic field in the gap, ${x} cm from the middle? ${ask ? "The number 1/(2π ε₀ c²) is 0.2 microtesla-meters for each ampere." : "Use B = 0.2 I r/R² in microteslas, and ask yourself which current belongs in it."}`,
          right: { value: B, why: `The leak and the growing field together count for the full ${num(I)} A. So B = 0.2 × ${num(I)} × ${num(x / 100)} / ${num(R / 100)}² = ${num(B)}, as if nothing leaked.` },
          wrong: [
            { value: just(I - leak), why: `You counted only the growing field, worth ${num(I - leak)} A. The leaking charge crosses your circle as well, and it makes magnetism too.`, mistake: "stopped-early", work: [`${num(I)} − ${num(leak)} = ${num(I - leak)} A`, `0.2 × ${num(I - leak)} × ${num(x / 100)} / ${num(R / 100)}² = ${num(just(I - leak))}`] },
            { value: just(leak), why: "You counted only the real charge that crosses. The electric field in the gap grows as well, and that counts just like a current.", mistake: "needs-a-wire", work: [`0.2 × ${num(leak)} × ${num(x / 100)} / ${num(R / 100)}² = ${num(just(leak))}`] },
            { value: just(I + leak), why: "You added the leak to the full current. But the leak is a part of it. What leaks is missing on the plates.", mistake: "lost-direction", work: [`${num(I)} + ${num(leak)} = ${num(I + leak)} A`, `0.2 × ${num(I + leak)} × ${num(x / 100)} / ${num(R / 100)}² = ${num(just(I + leak))}`] },
          ],
          typed: { unit: "microtesla", hint: "Two things cross your circle: real charge and growing electric field. How much are they worth together?" },
          solution: [`The plate gets ${num(I)} A and loses ${num(leak)} A through the gas. So its charge grows by ${many(round(I - leak, 5), "coulomb")} each second.`, `The electric field grows along with it, and that is worth ${num(I - leak)} A over the whole gap.`, `The real leak is ${num(leak)} A. Together that is ${num(I)} A again, just what the wire brings.`, `A circle of ${x} cm holds the share ${x}²/${R}² of both. So B = 0.2 × ${num(I)} × ${num(x / 100)} / ${num(R / 100)}² = ${micro(B)}.`],
          sense: "It makes no difference how much leaks. From the magnetic field alone you could not find out whether the gap is a perfect insulator.",
          // Another way: both parts on their own, strip by strip, and each with its own field.
          proof: () => { const strip = (total: number) => area((s) => (total * 2 * s) / R ** 2, 0, x); return (20 * strip(leak)) / x + (20 * strip(I - leak)) / x; },
        };
      }
      // With the ε₀ of the question, so that the written sums come out.
      const net = round(I - leak, 5), EPS = 8.85e-12, perNano = net / (EPS * S) / 1e9, all = (i: number) => i / (EPS * S) / 1e9;
      return {
        question: `A wire brings ${num(I)} A to a capacitor with round plates, radius ${R} cm. The thin gas in the gap lets ${num(leak)} A leak across. How much does the electric field in the gap grow in each nanosecond? Take ε₀ = 8.85 × 10⁻¹².`,
        right: { value: perNano, why: `The plates gain ${num(net)} C each second. With E = Q/(ε₀ A), E gains ${num(net)} / (8.85 × 10⁻¹² × ${num(S, 4)}) = ${num(perNano * 1e9)} V/m each second, a billionth of that in a nanosecond.` },
        wrong: [
          { value: all(I), why: `You used all of the ${num(I)} A. But ${num(leak)} A of it leak off again and do not stay on the plates.`, mistake: "stopped-early", work: [`${num(I)} / (8.85 × 10⁻¹² × ${num(S, 4)}) = ${num(all(I) * 1e9)} each second`, `In a nanosecond: ${num(all(I))}`] },
          { value: all(I + leak), why: "You added the leak. It takes charge off the plates, so the field grows more slowly because of it.", mistake: "lost-direction", work: [`${num(I)} + ${num(leak)} = ${num(I + leak)} A`, `In a nanosecond: ${num(all(I + leak))}`] },
          { value: (net / (EPS * Math.PI * R * R)) / 1e9, why: "The radius went in as centimeters. A square meter has 10,000 square centimeters, so the result is 10,000 times too small.", mistake: "powers-slip", work: [`A = π × ${R}² = ${num(Math.PI * R * R)}`, `In a nanosecond: ${num((net / (EPS * Math.PI * R * R)) / 1e9)}`] },
        ],
        typed: { unit: "V/m", hint: "How much charge stays on the plate each second? Then E = Q/(ε₀ A) tells how much the field gains. The area is π R², in square meters." },
        solution: [`Books first: ${num(I)} A come and ${num(leak)} A leave, so the plate gains ${many(net, "coulomb")} each second.`, `The area of a plate is π × ${num(R / 100)}² = ${num(S, 4)} square meters.`, `The field is E = Q/(ε₀ A). In a second it would gain ${num(net)} / (8.85 × 10⁻¹² × ${num(S, 4)}) = ${num(perNano * 1e9)} V/m.`, `A nanosecond is a billionth of that: ${num(perNano)} V/m.`],
        sense: `Even dense air gives way to a spark at about 3 million volts per meter. Here that would be reached after ${num(3e6 / perNano, 2)} nanoseconds, so such a current can last only a moment.`,
        proof: () => slope((t) => { let q = 0; for (let i = 0; i < 50; i++) q += (I * t - leak * t) / 50; return q / (EPSILON * S); }, 5e-9, 1e-9) * 1e-9,
      };
    },
  },
  {
    id: "running-front", name: "Fields that run at c",
    spot: "A wave, a flash or the front of a field is on its way, and you need E from B, B from E, the current that made it, or where it is by now.",
    teach: [
      "Think of a snowplow that drives along a snowy street. The faster it goes, the more snow it meets each second. The front of a traveling field does the same with magnetic flux. Each second it sweeps over a new strip, c meters long. All the B in that strip is new, and that is a change of flux. By Faraday's law it takes an electric field to match: E = c B.",
      "With numbers: 1 microtesla looks like nothing. But the front sweeps 300 million meters in a second, and 0.000001 × 300,000,000 = 300. So every microtesla in a wave comes with 300 volts per meter. That single pair of numbers is worth keeping: 1 microtesla, 300 V/m.",
      "Where is the field now? In a nanosecond it gets 30 cm farther. So a place 6 meters away knows nothing of the first 20 nanoseconds. And when the source stops, the place 6 meters away notices 20 nanoseconds later.",
      "Two fields that meet do not disturb each other. Add the arrows of E, and add the arrows of B, each with its direction. It can happen that the one doubles and the other cancels.",
    ],
    see: {
      demo: { plot: "emwave", params: { m: 100, t: 0 } },
      guess: "Find the first crest of the electric field, at 0.75 m. Where will it be 4 nanoseconds later? Guess, then move the time slowly from 0 to 4 and keep your eye on that crest. Then go back to 0, set the frequency to 200 MHz and do it again. Does a wave that shakes twice as fast run twice as fast?",
      saw: "It moves 1.2 meters, from 0.75 to 1.95 m, so 30 cm in each nanosecond. At 200 MHz the crests are only half as far apart, and the first one starts at about 0.4 m. But after 4 nanoseconds it too has gone just 1.2 meters, to about 1.6 m. The magnetic field goes along with the electric one, crest on crest.",
    },
    plan: [
      "For E and B of a wave: E = c B. A quick check: 300 V/m go with 1 microtesla.",
      "For a sheet with J amperes on each meter of width: B = J/(2 ε₀ c²) on each side, which is 0.63 microtesla for 1 ampere per meter.",
      "For a question about when or where: the news covers 0.3 m in each nanosecond. Ask what the source did that long ago.",
      "For two sources: find each field at this place and this moment. Then add E with E and B with B, with their directions.",
    ],
    say: {
      ask: "In sunlight the electric field is about 1,000 volts per meter and the magnetic field only 3 millionths of a tesla. Is light mostly electric, then?",
      points: ["The two numbers have different units, so they cannot be compared", "In a wave E = c B always holds, and c is a very large number in meters per second", "Both fields carry the same energy", "Neither could go on without the other"],
      model: "No. Volts per meter and teslas are different units, so the bare numbers say nothing. In every wave E is c times B, and c is 300 million when you count in meters and seconds. That is why the magnetic number looks so small. The two fields hold equal amounts of energy, and each one is kept going by the change of the other.",
    },
    step: "How fast must it go?",
    before: { lesson: "electromagnetic-radiation", what: "how shaking charges send out waves, and that the news runs at the speed of light" },
    make: (r, level): Made | null => {
      const c = 3e8, who = r.pick(PEOPLE);
      /** Field E beside a sheet, from energy: the current works against E, and both slabs grow at c with ε₀ E² in each cubic meter. */
      const fromEnergy = (J: number) => solve((e) => 2 * EPSILON * e * e * LIGHT - J * e, 1e-3, 1e6);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [now, then, d] = r.pick([["A lamp in a dark hall is switched on", "A lamp in a dark hall was switched on", r.pick([6, 9, 12, 15, 18, 24, 30])], ["A radio mast begins to send", "A radio mast began to send", r.pick([45, 60, 75, 90, 120, 150, 240, 300])], ["A phone on a table begins to send", "A phone on a table began to send", r.pick([1.5, 2.1, 2.4, 3, 3.6, 4.5])], ["A spark jumps in a laboratory", "A spark jumped in a laboratory", r.pick([4.8, 5.4, 7.5, 8.4, 10.5])]] as const);
          const t = d / 0.3, back = r.chance(0.5);
          return back ? {
            question: `${then} ${num(t)} nanoseconds ago. How far has the front of its field come by now?`,
            right: { value: d, why: `It gains 0.3 m in each nanosecond: ${num(t)} × 0.3 = ${num(d)} m.` },
            wrong: [
              { value: t / 0.3, why: "You divided by 0.3. More time must bring it farther: it goes 0.3 m in every single nanosecond.", mistake: "turned-over", work: [`${num(t)} / 0.3 = ${num(t / 0.3)} m`] },
              { value: t * 3, why: "Light goes 0.3 m in a nanosecond, not 3 m. A power of ten was lost.", mistake: "powers-slip", work: [`${num(t)} × 3 = ${num(t * 3)} m`] },
              { value: t, why: "A nanosecond is not a meter. Light needs a bit more than 3 nanoseconds for each meter.", mistake: "powers-slip", work: [`${num(t)} ns, so ${num(t)} m`] },
            ],
            typed: { unit: "m", hint: "In one nanosecond light goes 300,000,000 × 0.000000001 m." },
            solution: ["The front runs at c, 300,000,000 meters in a second.", "A nanosecond is a billionth of a second. In that time it gets 0.3 m farther.", `In ${num(t)} nanoseconds: ${num(t)} × 0.3 = ${num(d)} m.`],
            sense: "About as far as the length of a ruler in each nanosecond. That is why fast computer chips have to be small.",
            proof: () => { let x = 0; for (let i = 0; i < 1000; i++) x += (LIGHT * t * 1e-9) / 1000; return x; },
          } : {
            question: `${now} at this very moment. After how many nanoseconds does its field reach a place ${num(d)} m away?`,
            right: { value: t, why: `Light goes 0.3 m in a nanosecond, and ${num(d)} / 0.3 = ${num(t)}.` },
            wrong: [
              { value: d * 0.3, why: "You multiplied by 0.3. But light goes less than a meter in a nanosecond, so the number of nanoseconds must be larger than the number of meters.", mistake: "turned-over", work: [`${num(d)} × 0.3 = ${num(d * 0.3)} ns`] },
              { value: 0, why: "It feels that way, because it is so quick. But no field is there at once. The front runs at c, and not faster.", mistake: "left-out-time", work: ["The field is there at once: 0 ns"] },
              { value: d / 3, why: "Light goes 0.3 m in a nanosecond, not 3 m. A power of ten was lost.", mistake: "powers-slip", work: [`${num(d)} / 3 = ${num(d / 3)} ns`] },
            ],
            typed: { unit: "ns", hint: "How far does light get in one nanosecond, a billionth of a second?" },
            solution: ["The front of the field runs at c, 300,000,000 meters in a second.", "In a billionth of a second that is 0.3 m.", `For ${num(d)} m it needs ${num(d)} / 0.3 = ${num(t)} nanoseconds.`],
            sense: "Much too short to notice, but any good oscilloscope shows it.",
            proof: () => solve((q) => LIGHT * q * 1e-9 - d, 0, 5000),
          };
        }
        const [place, list, micro] = r.pick([
          ["In bright sunlight", [780, 840, 900, 960, 990], true], ["In the spot of a laser pointer", [1050, 1200, 1350, 1500], true], ["Right in front of a large radar dish", [1800, 2400, 3000, 3600, 4500, 6000], true], ["Under a strong searchlight", [360, 450, 540, 660], true],
          ["Near a phone mast", [1.5, 2.4, 3, 4.5, 6], false], ["A few streets away from a radio station", [0.3, 0.6, 0.9, 1.2, 1.8], false], ["Beside a wireless router", [0.75, 1.05, 2.1, 3.6], false], ["A kilometer in front of a ship's radar", [7.5, 9, 12, 15, 18], false],
        ] as const);
        const E = r.pick(list), B = (E / c) * (micro ? 1e6 : 1e9), unit = micro ? "microtesla" : "nanotesla", units = `${unit}s`;
        const zeros = micro ? "0.000001" : "0.000000001";
        if (kind === 0) return {
          question: `${place} the electric field of the wave swings up to ${num(E)} volts per meter. How strong does its magnetic field get, in ${units}? Light goes 300 million meters a second.`,
          right: { value: B, why: `E = c B, so B = ${num(E)} / 300,000,000 T, which is ${num(B)} ${B === 1 ? unit : units}.` },
          wrong: [
            { value: E * c, why: "You multiplied by c. In a wave the magnetic number is always the tiny one.", mistake: "turned-over", work: [`${num(E)} × 300,000,000 = ${num(E * c)}`] },
            { value: B / 1000, why: micro ? "A power of ten slipped. A millionth of a tesla is one microtesla. You counted in thousandths." : "A power of ten slipped. A billionth of a tesla is one nanotesla. You counted in millionths.", mistake: "powers-slip", work: [`${num(E)} / 300,000,000 = ${num(E / c)} T`, `taken as ${num(B / 1000)}`] },
            { value: E, why: "The two fields have the same energy, but not the same number. Their units are different: E = c B.", mistake: "mirror-mixed", work: [`B = E = ${num(E)}`] },
          ],
          typed: { unit, hint: "In every wave E = c B. So divide by c, then turn teslas into the small unit." },
          solution: ["In a wave that runs through empty space E = c B.", `So B = ${num(E)} / 300,000,000 = ${num(E / c)} T.`, `One ${unit} is ${zeros} T. So that is ${num(B)} ${B === 1 ? unit : units}.`],
          sense: `The Earth's field is about 50 microteslas, ${micro ? "much more" : "far more"}. A compass does not notice the wave, also because its field turns around all the time.`,
          // Another way: both fields must carry the same energy in each cubic meter, ε₀ E²/2 and ε₀ c² B²/2.
          proof: () => solve((b) => EPSILON * LIGHT ** 2 * (b * (micro ? 1e-6 : 1e-9)) ** 2 - EPSILON * E ** 2, 0, 1e4),
        };
        const Bs = round(B, 3);
        return {
          question: `${place} the magnetic field of the wave swings up to ${num(Bs)} ${Bs === 1 ? unit : units}. How strong does its electric field get? Light goes 300 million meters a second.`,
          right: { value: (Bs * c) / (micro ? 1e6 : 1e9), why: `E = c B = 300,000,000 × ${num(Bs / (micro ? 1e6 : 1e9))} = ${num((Bs * c) / (micro ? 1e6 : 1e9))} V/m.` },
          wrong: [
            { value: Bs * c / (micro ? 1e9 : 1e6), why: `The step from ${units} to teslas went wrong. One ${unit} is ${zeros} T.`, mistake: "powers-slip", work: [`300,000,000 × ${num(Bs / (micro ? 1e9 : 1e6))} = ${num((Bs * c) / (micro ? 1e9 : 1e6))}`] },
            { value: Bs, why: "The two fields have the same energy, but not the same number. Their units are different: E = c B.", mistake: "mirror-mixed", work: [`E = B = ${num(Bs)}`] },
            { value: Bs / 300, why: "You divided by c. In a wave the electric number is the large one, so multiply.", mistake: "turned-over", work: [`${num(Bs)} / 300 = ${num(Bs / 300)}`] },
          ],
          typed: { unit: "V/m", hint: "In every wave E = c B. First turn the small unit into teslas." },
          solution: ["In a wave that runs through empty space E = c B.", `${num(Bs)} ${Bs === 1 ? unit : units} are ${num(Bs / (micro ? 1e6 : 1e9))} T.`, `E = 300,000,000 × ${num(Bs / (micro ? 1e6 : 1e9))} = ${num((Bs * c) / (micro ? 1e6 : 1e9))} V/m.`],
          sense: "A handy check: every microtesla goes with 300 volts per meter, and every nanotesla with 0.3.",
          proof: () => solve((e) => EPSILON * e * e - EPSILON * (LIGHT * Bs * (micro ? 1e-6 : 1e-9)) ** 2, 0, 1e6),
        };
      }
      if (level === 2) {
        const J = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), B = 0.63 * J, E = B * 300, kind = r.int(0, 2);
        if (kind === 2) {
          const run = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), later = r.pick([25, 30, 35, 40, 45, 50, 60]), tail = 0.3 * (later - run), front = 0.3 * later, x = r.pick([6, 7.5, 9, 12, 15, 18, 21, 24]);
          if (r.chance(0.5)) return {
            question: `A flat sheet of current is switched on, runs for ${run} nanoseconds and stops. How far from the sheet is the rear end of the field, ${later} nanoseconds after the switching on?`,
            right: { value: tail, why: `The rear end set out when the sheet stopped, ${later} − ${run} = ${later - run} nanoseconds ago. In that time it has come ${num(tail)} m.` },
            wrong: [
              { value: front, why: "That is the front. It set out first. The rear end left the sheet only when the current stopped.", mistake: "stopped-early", work: [`0.3 × ${later} = ${num(front)} m`] },
              { value: 0.3 * run, why: "That is how thick the slab of field is, from its rear end to its front.", mistake: "stopped-early", work: [`0.3 × ${run} = ${num(0.3 * run)} m`] },
              { value: 0, why: "The field does not reach back to the sheet any more. Once the current has stopped, the slab travels on alone.", mistake: "left-out-time", work: ["The field still begins at the sheet: 0 m"] },
            ],
            typed: { unit: "m", hint: "When did the last bit of field leave the sheet? It has been on its way since then, at 0.3 m in each nanosecond." },
            solution: ["The front left the sheet when the current was switched on, the rear end when it stopped.", `The rear end left at ${run} ns. At ${later} ns it has been on its way for ${later - run} ns.`, `At 0.3 m in each nanosecond it has come 0.3 × ${later - run} = ${num(tail)} m.`],
            sense: `The front is ${num(front)} m out. The slab between them is ${num(0.3 * run)} m thick, just as far as light goes in ${run} ns.`,
            // Another way: look for the last place, coming from outside, where the current still ran when the news left.
            proof: () => { let x0 = front; while (later - x0 / 0.3 < run) x0 -= 0.001; return x0; },
          };
          return {
            question: `A flat sheet of current is switched on, runs for ${run} nanoseconds and stops. ${who} waits ${num(x)} m away. How many nanoseconds after the switching on does ${who} last notice any field?`,
            right: { value: run + x / 0.3, why: `The last bit of field leaves the sheet after ${run} ns and then needs ${num(x)} / 0.3 = ${num(x / 0.3)} ns.` },
            wrong: [
              { value: x / 0.3, why: "That is when the field begins there. It then stays for as long as the sheet was running.", mistake: "stopped-early", work: [`${num(x)} / 0.3 = ${num(x / 0.3)} ns`] },
              { value: run, why: `That is when the sheet stops. But ${num(x)} m away nobody knows that yet. The news has to get there first.`, mistake: "left-out-time", work: [`The sheet stops, so the field stops: ${run} ns`] },
              { value: Math.abs(x / 0.3 - run), why: "You took the running time away. The end leaves later than the front, so it also arrives later.", mistake: "lost-direction", work: [`The difference of ${num(x / 0.3)} and ${run} is ${num(Math.abs(x / 0.3 - run))} ns`] },
            ],
            typed: { unit: "ns", hint: "When does the last bit of field leave the sheet? And how long is it on its way?" },
            solution: [`The field needs ${num(x)} / 0.3 = ${num(x / 0.3)} ns for the way. So it begins there after ${num(x / 0.3)} ns.`, `The sheet stops after ${run} ns, and this news needs just as long for the way.`, `So the field ends there after ${run} + ${num(x / 0.3)} = ${num(run + x / 0.3)} ns.`],
            sense: `${who} feels the field for ${run} ns, just as long as the sheet was running, only later.`,
            proof: () => { let t = 0; let last = 0; while (t < 400) { const sent = t - x / 0.3; if (sent > 0 && sent < run) last = t; t += 0.01; } return last; },
          };
        }
        const electric = kind === 1;
        return {
          question: `An endless flat sheet of current is switched on: ${num(J)} A on each meter of its width. ${electric ? "How strong is the electric field behind the front?" : "How strong is the magnetic field beside it, behind the front?"} The number 1/(ε₀ c²) is 1.26 microtesla-meters for each ampere${electric ? ", and c is 300 million m/s" : ""}.`,
          right: electric ? { value: E, why: `Each side gets half: B = 1.26 × ${num(J)} / 2 = ${micro(B)}. And E = c B = ${num(E)} V/m.` } : { value: B, why: `The loop has a long side in front and one behind, so 2 B L = 1.26 × J L. That gives B = 1.26 × ${num(J)} / 2 = ${micro(B)}.` },
          wrong: [
            { value: electric ? 2 * E : 2 * B, why: "You gave the whole current to one side. The loop runs along both sides of the sheet, and they share it.", mistake: "whole-current", work: [`B = 1.26 × ${num(J)} = ${micro(2 * B)}`, ...(electric ? [`E = 300,000,000 × ${num(2 * B * 1e-6)} = ${num(2 * E)} V/m`] : [])] },
            electric ? { value: B, why: "That is the magnetic field in microteslas. One step is left: E = c B.", mistake: "stopped-early", work: [`1.26 × ${num(J)} / 2 = ${num(B)}`] } : { value: J / 2 / 1.26, why: "You divided by the constant. It says how much field each ampere makes, so multiply.", mistake: "turned-over", work: [`${num(J)} / 2 / 1.26 = ${num(J / 2 / 1.26)}`] },
            electric ? { value: B / 300, why: "You divided by c. In a wave the electric number is the large one, so multiply.", mistake: "turned-over", work: [`${num(B)} / 300 = ${num(B / 300)}`] } : { value: 0.2 * J, why: "That is the rule for a wire at 1 m. A sheet is not a wire. Its field does not run in circles around a line.", mistake: "every-current-circles", work: [`0.2 × ${num(J)} / 1 = ${num(0.2 * J)}`] },
          ],
          typed: { unit: electric ? "V/m" : "microtesla", hint: electric ? "First B: walk along the front of the sheet and back along the rear. Then E = c B." : "Walk along the front of the sheet and back along the rear. Which current goes through this loop, and how many sides share it?" },
          solution: [`Walk a length L along the front and back along the rear. Both ways B points along your path, so you collect 2 B L.`, `The current through the loop is ${num(J)} × L. The fourth law says 2 B L = 1.26 × ${num(J)} × L.`, `So B = 1.26 × ${num(J)} / 2 = ${micro(B)}, on each side.`, ...(electric ? [`Behind a front that runs at c, E = c B = 300,000,000 × ${num(B * 1e-6)} = ${num(E)} V/m.`] : [])],
          sense: electric ? `Every ampere per meter gives about 190 V/m. The distance does not come in, because the sheet is endless.` : "The same at every distance that the front has already passed, because the sheet is endless.",
          proof: () => (electric ? fromEnergy(J) : (fromEnergy(J) / LIGHT) * 1e6),
        };
      }
      const kind = r.int(0, 3), field = (J: number) => 188 * J;
      if (kind === 0) {
        const [J1, J2] = r.some([1, 2, 3, 4, 5, 6], 2), T = r.pick([20, 30, 40, 50]), x = r.pick([3, 6, 9, 12, 15]), t = T + r.pick([5, 10, 15, 20, 30, 40, 55]), sent = t - x / 0.3, early = sent < T, J = early ? J1 : J2;
        if (sent <= 1 || Math.abs(sent - T) < 2) return null;
        return {
          question: `A flat sheet of current runs with ${J1} A on each meter from the moment 0 on. At ${T} ns it is suddenly changed to ${J2} A, in the same direction. How strong is the electric field ${x} m away at ${t} ns? Each ampere per meter makes 188 V/m.`,
          right: { text: `${num(field(J))} V/m`, value: field(J), why: `What is felt there now left the sheet ${num(x / 0.3)} ns ago, at ${num(sent)} ns. At that time the sheet still ran with ${J} A.`.replace("still ran", early ? "still ran" : "already ran") },
          wrong: [
            { text: `${num(field(early ? J2 : J1))} V/m`, value: field(early ? J2 : J1), why: early ? `The sheet does run with ${J2} A by now. But this news is still on its way and has not come ${x} m yet.` : `That was the old current. The news of the change left at ${T} ns and got there at ${num(T + x / 0.3)} ns, so it has passed already.`, mistake: "left-out-time", work: [`188 × ${early ? J2 : J1} = ${num(field(early ? J2 : J1))}`] },
            { text: `${num(field(J1 + J2))} V/m`, value: field(J1 + J2), why: "You added the old field and the new one. At one place and one moment you feel the sheet as it was at one moment, not at two.", mistake: "left-out-time", work: [`188 × (${J1} + ${J2}) = ${num(field(J1 + J2))}`] },
            { text: `${num(2 * field(J))} V/m`, value: 2 * field(J), why: "You gave the whole effect of the current to one side. The 188 V/m are for each side already.", mistake: "whole-current", work: [`2 × 188 × ${J} = ${num(2 * field(J))}`] },
          ],
          solution: [`The news from the sheet needs ${x} / 0.3 = ${num(x / 0.3)} ns for the ${x} m.`, `So at ${t} ns you feel there what the sheet did at ${t} − ${num(x / 0.3)} = ${num(sent)} ns.`, `That is ${early ? "before" : "after"} the change at ${T} ns, so the current was ${J} A on each meter.`, `The field is 188 × ${J} = ${num(188 * J)} V/m.`],
          sense: "It is like starlight: you see the star as it was when the light left it.",
          // Another way: two sheets on top of each other, the second one switched on later, and their fields simply add.
          proof: () => { const reach = (since: number) => 0.3 * Math.max(0, t - since) >= x; return 60 * Math.PI * ((reach(0) ? J1 : 0) + (reach(T) ? J2 - J1 : 0)); },
        };
      }
      if (kind === 1) {
        const [J1, J2] = [r.int(1, 6), r.int(1, 6)], same = r.chance(0.5), D = r.pick([9, 12, 15, 18, 24]), x = r.pick([3, 4.5, 6, 7.5].filter((q) => q < D - 2)), t = r.pick([15, 20, 25, 30, 40, 50, 60, 80]), wantE = r.chance(0.5);
        const near = 0.3 * t > x + 0.2, far = 0.3 * t > D - x + 0.2, both = near && far;
        if (!near || J1 === J2 || Math.abs(0.3 * t - (D - x)) < 0.5) return null;
        const one = wantE ? 188 : 0.63, sign2 = same ? 1 : -1;
        // E points against each current, the same way on both sides. B turns around from one side of a sheet to the other.
        const second = far ? (wantE ? sign2 : -sign2) * J2 : 0, total = Math.abs(J1 + second) * one, wrongWay = Math.abs(J1 - second) * one, whole = Math.abs(J1 + (wantE ? sign2 : -sign2) * J2) * one;
        const show = (v: number) => `${num(v)} ${wantE ? "V/m" : v === 1 ? "microtesla" : "microteslas"}`, each = wantE ? "188 V/m" : "0.63 microtesla";
        const adds = (wantE ? sign2 : -sign2) > 0;
        return {
          question: `Two endless sheets of current stand side by side, ${D} m apart. Both are switched on at the moment 0. The first carries ${J1} A on each meter, upward, the second ${J2} A, ${same ? "upward too" : "downward"}. You stand between them, ${num(x)} m from the first. How strong is the ${wantE ? "electric" : "magnetic"} field there after ${t} ns? Each ampere per meter makes ${each}.`,
          right: { text: show(total), value: total, why: both ? `Both fronts have arrived. ${wantE ? `E points against each current, so the two ${adds ? "help each other" : "work against each other"}` : `You are to the right of one sheet and to the left of the other, so the two B ${adds ? "help each other" : "work against each other"}`}: ${adds ? `${J1} + ${J2} = ${J1 + J2}` : `${Math.max(J1, J2)} − ${Math.min(J1, J2)} = ${Math.abs(J1 - J2)}`}. Each unit of that makes ${each}.` : `The front of the second sheet has come only ${num(0.3 * t)} m and needs ${num(D - x)} m. So you feel the first sheet alone.` },
          wrong: [
            ...(both ? [
              { text: show(wrongWay), value: wrongWay, why: wantE ? `E points against its current, the same way on both sides. These two currents run in ${same ? "the same direction, so the fields add" : "opposite directions, so the fields work against each other"}.` : `On the two sides of a sheet B points opposite ways, and you are to the right of one and to the left of the other. So here the two ${adds ? "add" : "work against each other"}.`, mistake: "lost-direction", work: [adds ? `${Math.max(J1, J2)} − ${Math.min(J1, J2)} = ${Math.abs(J1 - J2)}` : `${J1} + ${J2} = ${J1 + J2}`, `${adds ? Math.abs(J1 - J2) : J1 + J2} × ${one} = ${num(wrongWay)}`] },
              { text: show(J1 * one), value: J1 * one, why: `You counted the first sheet alone. After ${t} ns the front of the second one has come ${num(0.3 * t)} m, and it needed only ${num(D - x)} m.`, mistake: "left-out-time", work: [`${J1} × ${one} = ${num(J1 * one)}`] },
            ] : [
              { text: show(whole), value: whole, why: `You counted both sheets. But the news of the second one is still on its way: after ${t} ns it has come only ${num(0.3 * t)} m of its ${num(D - x)} m.`, mistake: "left-out-time", work: [adds ? `${J1} + ${J2} = ${J1 + J2}` : `${Math.max(J1, J2)} − ${Math.min(J1, J2)} = ${Math.abs(J1 - J2)}`, `${adds ? J1 + J2 : Math.abs(J1 - J2)} × ${one} = ${num(whole)}`] },
              { text: show(J2 * one), value: J2 * one, why: "That is the field of the second sheet. Its front has not arrived yet. The first sheet is the one you feel.", mistake: "left-out-time", work: [`${J2} × ${one} = ${num(J2 * one)}`] },
            ]),
            { text: show(2 * total), value: 2 * total, why: `You doubled it. The ${each} are already the share of one side.`, mistake: "whole-current", work: [`2 × ${num(total)}`] },
          ],
          solution: [
            `How far have the fronts come? ${t} × 0.3 = ${num(0.3 * t)} m. The first sheet is ${num(x)} m away, the second ${num(D - x)} m.`,
            both ? "So both fronts have passed you." : "So the front of the first has passed you, and the second one's has not arrived.",
            wantE ? "E points against the current that makes it, the same way on both sides of a sheet." : "B turns around from one side of a sheet to the other. You are to the right of the first sheet and to the left of the second.",
            both ? `With currents in ${same ? "the same direction" : "opposite directions"} the two fields ${adds ? "add here" : "work against each other here"}: ${adds ? `${J1} + ${J2} = ${J1 + J2}` : `${Math.max(J1, J2)} − ${Math.min(J1, J2)} = ${Math.abs(J1 - J2)}`}.` : `Only the first one counts: ${J1}.`,
            `Times ${each}: ${show(total)}.`,
          ],
          sense: both ? `With the ${wantE ? "magnetic" : "electric"} fields of the two it is the other way around: here, at the same moment, they ${adds ? "work against each other" : "add"}.` : "A little later the second front comes by, and the field changes with a jump.",
          proof: () => {
            // Vectors: y is up, the sheets stand at x = 0 and x = D. E = −(unit) J up, B = J up × outward.
            const at = (from: number, J: number) => (Math.abs(x - from) <= 0.3 * t ? { e: -J * 60 * Math.PI, b: -J * Math.sign(x - from) * 0.2 * Math.PI } : { e: 0, b: 0 }), a = at(0, J1), b = at(D, same ? J2 : -J2);
            return Math.abs(wantE ? a.e + b.e : a.b + b.b);
          },
        };
      }
      if (kind === 2) {
        const [thing, speeds] = r.pick([["An electron in an old television tube", [5e7, 6e7, 7.5e7]], ["An electron in an X-ray tube", [9e7, 1.2e8, 1.5e8]], ["A proton of the solar wind", [4e5, 5e5, 6e5, 7.5e5]], ["An electron in a hot gas", [3e6, 4.5e6, 6e6]], ["An electron in the outer shell of an atom", [1.5e6, 2e6, 2.4e6]]] as const);
        const v = r.pick(speeds), E = r.pick([300, 450, 600, 900, 1200, 1500, 3000]), B = E / c, share = (v / c) * 100;
        return {
          question: `${thing} flies at ${num(v)} m/s through a light wave with an electric field of ${num(E)} V/m. F = q (E + v × B). How strong can the push of the magnetic field on it get, in percent of the push of the electric field?`,
          right: { value: share, why: `The magnetic push is at most q v B, and B = E/c. So it is q E × v/c, and v/c = ${num(v)} / 300,000,000 = ${num(share / 100)}, or ${num(share)} percent.` },
          wrong: [
            { value: 100, why: "The two fields carry the same energy, but they do not push equally. The magnetic push also depends on how fast the charge moves.", mistake: "mirror-mixed", work: ["Equal fields, equal pushes: 100 percent"] },
            { value: 10000 / share, why: "You divided the wrong way around. A slow particle must feel the magnetic field less, not more.", mistake: "turned-over", work: [`300,000,000 / ${num(v).includes("×") ? `(${num(v)})` : num(v)} = ${num(c / v)}`, `${num(c / v)} × 100 = ${num(10000 / share)} percent`] },
            { value: share / 100, why: `${num(share / 100)} is the share as a plain number. In percent it is a hundred times that.`, mistake: "powers-slip", work: [`${num(v)} / 300,000,000 = ${num(share / 100)}`] },
            { value: share * share / 100, why: "You squared v/c. Only one v stands in the push v × B, and E = c B brings only one c.", mistake: "wrong-power", work: [`(${num(share / 100)})² = ${num((share / 100) ** 2)}`, `${num((share * share) / 100)} percent`] },
          ],
          typed: { unit: "%", hint: "Write down both pushes, q E and q v B. Then use E = c B for the wave." },
          solution: ["The electric push is q E. The magnetic push is at most q v B, when the particle flies across B.", `In a wave B = E/c = ${num(E)} / 300,000,000 = ${num(B)} T.`, "Divide one push by the other: q v B / (q E) = v B/E = v/c. The charge and the strength of the wave drop out.", `v/c = ${num(v)} / 300,000,000 = ${num(share / 100)}, which is ${num(share)} percent.`],
          sense: "Only particles close to the speed of light feel both fields alike. In your eye the electrons are slow, so you see with the electric field.",
          proof: () => { const q = 1.602e-19, electric = q * E, magnetic = q * v * B; return (100 * magnetic * 1e10) / (electric * 1e10); },
        };
      }
      const E = r.pick([150, 300, 450, 600, 900, 1200]), factor = r.pick([0.25, 0.4, 0.5, 0.75, 1.5, 2, 3, 4]), B = round((E / 300) * factor, 4), v1 = E / B, faraday = r.chance(0.5), v = faraday ? v1 : 90000 / v1;
      return {
        question: `${who} draws the front of a field that runs through empty space. Behind it E is ${num(E)} V/m and B is ${micro(B)}, at right angles, and ahead of it there is nothing. How fast would this front have to run to obey ${faraday ? "Faraday's law" : "the fourth law with Maxwell's part, c² B = v E"}? Take 300 thousand km/s for c.`,
        right: { value: v, why: faraday ? `Faraday's law says E = v B, so v = ${num(E)} / (${num(B * 1e-6)}) = ${num(v1 * 1e6)} m/s, or ${num(v)} thousand km/s.` : `v = c² B / E = 9 × 10¹⁶ × ${num(B * 1e-6)} / ${num(E)} = ${num(v * 1e6)} m/s, or ${num(v)} thousand km/s.` },
        wrong: [
          { value: 300, why: "That is the speed of every front that can really exist. But this drawing has the wrong ratio of E to B, and the one law asks for another speed.", mistake: "wrong-reason", work: ["Fields always run at c: 300"] },
          { value: 90000 / v, why: `That is the speed that ${faraday ? "the fourth law with Maxwell's part" : "Faraday's law"} asks for. The two disagree, and that is the point.`, mistake: "mirror-mixed", work: faraday ? [`c² B / E = 9 × 10¹⁶ × ${num(B * 1e-6)} / ${num(E)} = ${num((90000 / v) * 1e6)} m/s`] : [`E / B = ${num(E)} / (${num(B * 1e-6)}) = ${num((90000 / v) * 1e6)} m/s`] },
          { value: v / 1000, why: "A power of ten slipped. A thousand kilometers are a million meters.", mistake: "powers-slip", work: [`${num(v * 1e6)} m/s taken as ${num(v / 1000)}`] },
        ],
        typed: { unit: "thousand km/s", hint: faraday ? "In each second the front sweeps B L v of new flux. Faraday's law sets that equal to E L." : "Solve c² B = v E for v. Use teslas, volts per meter and meters per second." },
        solution: faraday ? ["In each second the front covers a new strip, L wide and v long. The flux of B through it grows by B L v.", "Faraday's law sets this equal to E added up around the rectangle, E L. So E = v B.", `v = ${num(E)} / (${num(B * 1e-6)}) = ${num(v1 * 1e6)} m/s, which is ${num(v)} thousand km/s.`, `The other law would ask for ${num(90000 / v)} thousand km/s. No front can do both, so this one cannot exist.`] : ["In each second the front covers a new strip, L wide and v long. The flux of E through it grows by E L v.", "The fourth law sets c² times B L equal to that. So c² B = v E.", `v = 9 × 10¹⁶ × ${num(B * 1e-6)} / ${num(E)} = ${num(v * 1e6)} m/s, which is ${num(v)} thousand km/s.`, `Faraday's law would ask for ${num(90000 / v)} thousand km/s. No front can do both, so this one cannot exist.`],
        sense: `With ${num(E)} V/m the right magnetic field would be ${micro(E / 300)}. Then both laws ask for the same speed, c.`,
        // Another way: move the front for a tenth of a nanosecond and see whether the flux that is swept up fits.
        proof: () => { const dt = 1e-10, L = 0.5; return faraday ? solve((q) => (B * 1e-6 * L * (q * 1e6 * dt)) / dt - E * L, 1, 1e5) : solve((q) => (E * L * (q * 1e6 * dt)) / dt - 9e16 * B * 1e-6 * L, 1, 1e5); },
      };
    },
  },
  {
    id: "speed-from-forces", name: "The speed hidden in two pushes",
    spot: "You are given the strength of electric and of magnetic pushes, and a speed is asked. Or the question is why light must be electromagnetic.",
    teach: [
      "Imagine a town in which some shops sell cloth by the ell and others by the foot. Nobody knows how the two fit together. Buy the same piece in both shops and divide the two numbers, and you have it. Charge had been measured in two such shops for a long time: once by how hard it pushes at rest, and once by how hard it pushes when it flows.",
      "At rest, two charges of 1 coulomb push each other over 1 meter with 9 × 10⁹ newtons. For flowing charge the matching number is 10⁻⁷, unimaginably smaller. Divide them: 9 × 10¹⁶. The units that are left are meters squared over seconds squared, so this is the square of a speed. The root is 3 × 10⁸ meters per second.",
      "Nobody had put a speed into it. It says at which speed a moving charge would push magnetically as hard as it does electrically. And then the equations say that fields run at just this speed.",
      "And someone had already measured this number, in a place that seemed to have nothing to do with it: with light, a toothed wheel and a mirror on a far hill. Two people who do not know each other name the same number. You would not call that chance.",
    ],
    see: {
      demo: { plot: "wire", params: { i: 5 } },
      guess: "Here you can read off the magnetic number yourself. The field of a long wire is B = 2 I/(4π ε₀ c² r), so 1/(4π ε₀ c²) = B r/(2 I). Read the field 2 cm from the wire, in teslas, and work it out. Then set the current to 3 A. Will you get another number?",
      saw: "With 5 A there are 50 microteslas at 2 cm, and 0.00005 × 0.02 / 10 is 10⁻⁷. With 3 A there are 30, and 0.00003 × 0.02 / 6 is 10⁻⁷ again. The number belongs to nature and not to the wire. Now divide the electric number, 9 × 10⁹, by it and take the root: 3 × 10⁸ meters per second.",
    },
    plan: [
      "Find the electric number, 1/(4π ε₀), from the push of charges at rest.",
      "Find the magnetic number, 1/(4π ε₀ c²), from the push of currents.",
      "Divide the electric one by the magnetic one. That is c².",
      "Take the square root, and only then change the units.",
      "Check it with light: about 300 thousand kilometers per second.",
    ],
    say: {
      ask: "How could Maxwell find the speed of light without any light?",
      points: ["Measure how hard charges at rest push each other", "Measure how hard currents push each other", "The ratio of the two numbers is the square of a speed, and his equations say that fields travel at that speed", "It came out equal to the measured speed of light"],
      model: "Two pushes can be measured on a table: the one between charges at rest and the one between currents. The first number divided by the second is the square of a speed. His equations say that electric and magnetic fields travel through empty space at just this speed. It came out within 2 percent of what others had measured for light, and so he concluded that light is such a traveling field.",
    },
    step: "Which speed is it?",
    before: { lesson: "electrostatics", what: "Coulomb's law with 1/(4π ε₀) in it, the push between charges at rest" },
    make: (r, level): Made | null => {
      const speed = (ke: number, km: number) => Math.sqrt(ke / km) / 1e6, who = r.pick(PEOPLE), below = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
      if (level === 1) {
        const ke = r.int(84, 97) / 10, km = r.int(92, 108) / 100, c = speed(ke * 1e9, km * 1e-7), kmText = km < 1 ? `${num(round(km * 10, 3))} × 10⁻⁸` : km === 1 ? "10⁻⁷" : `${num(km)} × 10⁻⁷`;
        const first = r.pick([`${who} measures how hard charges at rest push each other and gets #. A test with currents gives`, `Two students measure how hard charges at rest push each other and get #. Two wires with currents give`, `An old laboratory book gives # for charges at rest. On the next page, for currents, stands`, `In a school laboratory the push between charges at rest gives #. The pull between two currents gives`]);
        return {
          question: `${first.replace("#", `${num(ke)} × 10⁹ for 1/(4π ε₀)`)} ${kmText} for 1/(4π ε₀ c²). Which speed follows from these two numbers, in thousands of kilometers per second?`,
          right: { value: c, why: `${num(ke)} × 10⁹ / (${kmText}) = ${num(c * c * 1e12)}, and the root is ${num(c * 1e6)} m/s, or ${num(c)} thousand km/s.` },
          wrong: [
            { value: c * c * 1e12, why: "That is c², the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`${num(ke)} × 10⁹ / (${kmText}) = ${num(c * c * 1e12)}`] },
            { value: Math.sqrt(ke * 1e9 * km * 1e-7), why: "You multiplied the two. Then ε₀ does not drop out, and no speed is left. Divide the electric number by the magnetic one.", mistake: "turned-over", work: [`√(${num(ke)} × 10⁹ × ${kmText}) = ${num(Math.sqrt(ke * 1e9 * km * 1e-7))}`] },
            { value: c * 1000, why: "That is in kilometers per second. The question asks for thousands of them.", mistake: "powers-slip", work: [`${num(c * 1e6)} m/s = ${num(c * 1000)} km/s`] },
          ],
          typed: { unit: "thousand km/s", hint: "Divide the electric number by the magnetic one. What is left is c². Take the root, and change the units last." },
          solution: ["Both numbers contain 1/(4π ε₀). Divide the first by the second, and only c² is left.", `c² = ${num(ke)} × 10⁹ / (${kmText}) = ${num(c * c * 1e12)}.`, `The root is ${num(c * 1e6)} meters per second. That is ${num(c)} thousand kilometers per second.`],
          sense: Math.abs(c - 299.8) < 3 ? "Right on the speed of light, without any light." : `The true value is 299.8, so the measurement is off by about ${num((100 * Math.abs(c - 299.8)) / 299.8, 1)} percent.`,
          // Another way: at which speed would two charges side by side push magnetically as hard as electrically?
          proof: () => solve((v) => km * 1e-7 * (v * 1e6) ** 2 - ke * 1e9, 1, 1e4),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const p = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), high = r.chance(0.6), electric = r.chance(0.5), f = high ? 1 + p / 100 : 1 - p / 100, k = electric ? f : 1 / f, off = Math.abs(Math.sqrt(k) - 1) * 100, up = k > 1;
          return {
            question: `${who} measures the push between ${electric ? "charges at rest" : "currents"} and gets a number that is ${p} percent too ${high ? "large" : "small"}. The other number, for ${electric ? "currents" : "charges at rest"}, is exactly right. By how many percent is the speed off that ${who} works out from the two?`,
            right: { value: off, why: `c² is off by about ${p} percent, and a root halves such a small error. So c is off by about ${num(off, 2)} percent.` },
            wrong: [
              { value: p, why: "That is the error of c². The speed is its root, and taking a root halves a small error.", mistake: "wrong-power", work: [`${p} percent in, ${p} percent out`] },
              { value: 2 * p, why: "You doubled it, as for a square. But here you go from the square back to the number itself.", mistake: "wrong-power", work: [`2 × ${p} = ${2 * p} percent`] },
              { value: 0, why: "The one number is right, but the speed is made from both. The error of the other one gets into it.", mistake: "stopped-early", work: ["One number is right, so the ratio is right"] },
            ],
            typed: { unit: "%", hint: "The speed is the root of a ratio. Try it with numbers: what is √1.04?" },
            solution: ["c² is the electric number divided by the magnetic one.", `One of them is ${p} percent off, so c² comes out ${num(Math.abs(k - 1) * 100)} percent too ${up ? "large" : "small"}.`, `c is the root: √${num(k, 4)} = ${num(Math.sqrt(k), 4)}. So the speed is ${num(off)} percent too ${up ? "large" : "small"}.`],
            sense: "A lucky thing for the measurement: the speed comes out twice as good as the numbers it is made from.",
            proof: () => { const c = speed(8.988e9, 1e-7), d = speed(8.988e9 * (electric ? f : 1), 1e-7 * (electric ? 1 : f)); return (100 * Math.abs(d - c)) / c; },
          };
        }
        if (kind === 1) {
          const [thing, speeds] = r.pick([["Two electrons in a television tube", [3e7, 5e7, 6e7]], ["Two protons of the solar wind", [4e5, 5e5, 6e5]], ["Two electrons in an old radio tube", [2e6, 3e6, 5e6, 6e6]], ["Two protons in a small accelerator", [1e7, 1.5e7, 2e7]], ["Two ions in a laboratory beam", [1e5, 1.5e5, 2.5e5, 3e5]]] as const), v = r.pick(speeds), k = (3e8 / v) ** 2, gap = r.pick([1, 2, 5, 10]);
          return {
            question: `${thing} fly side by side, ${gap} millimeters apart, at ${num(v)} m/s. They push each other apart electrically and pull together magnetically. How many times weaker is the magnetic pull? The push is q²/(4π ε₀ r²), and beside a moving charge there is B = q v/(4π ε₀ c² r²). Take 3 × 10⁸ m/s for c.`,
            right: { value: k, why: `The magnetic force has v²/c² in it that the electric one has not. c²/v² = (3 × 10⁸ / ${below(v)})² = ${num(k)}.` },
            wrong: [
              { value: Math.sqrt(k), why: "You took c/v once. But both charges move: one makes the field with its speed, and the other feels it with its speed. So v comes in twice.", mistake: "wrong-power", work: [`3 × 10⁸ / ${below(v)} = ${num(Math.sqrt(k))}`] },
              { value: 1, why: "In a wave the two fields carry equal energy. But the push of a magnetic field also depends on how fast the charge moves.", mistake: "mirror-mixed", work: ["Both equally strong: 1"] },
              { value: k / gap ** 2, why: "Both forces fall off with the distance in the same way. So the distance drops out of the comparison.", mistake: "wrong-power", work: [`${num(k)} / ${gap}² = ${num(k / gap ** 2)}`] },
            ],
            typed: { unit: "times", hint: "Electric push: q²/(4π ε₀ r²). Magnetic pull: q² v²/(4π ε₀ c² r²). Divide the one by the other." },
            solution: ["The electric push is q²/(4π ε₀ r²).", "The moving charge makes B = q v/(4π ε₀ c² r²) beside it, and the other one is pulled with q v B. That is q² v²/(4π ε₀ c² r²).", "Divide the first by the second. Charge, distance and ε₀ drop out, and c²/v² is left.", `(3 × 10⁸ / ${below(v)})² = ${num(Math.sqrt(k))}² = ${num(k)}.`],
            sense: "At the speed of light the two would be equal. That is what the speed hidden in the two numbers means.",
            proof: () => { const q = 1.602e-19, d = gap / 1000, push = (9e9 * q * q) / d ** 2, b = (1e-7 * q * v) / d ** 2; return push / (q * v * b); },
          };
        }
        const I = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([1, 2, 2.5, 4, 5, 10]), F = (2e-7 * I * I) / (d / 100), micro = F * 1e6;
        if (micro < 20 || micro > 9000) return null;
        return {
          question: `Two long straight wires run side by side, ${num(d)} cm apart, and each carries ${I} A. With what force does each meter of one wire pull on the other? The field of a long wire is B = 2 I/(4π ε₀ c² r), with 1/(4π ε₀ c²) = 10⁻⁷, and the force on each meter is I B.`,
          right: { value: micro, why: `B = 2 × 10⁻⁷ × ${I} / ${num(d / 100)} = ${num(F / I)} T, and ${I} × ${num(F / I)} = ${num(F)} N, or ${num(micro)} millionths of a newton.` },
          wrong: [
            { value: micro / I, why: `That is the field B in millionths of a tesla. The second wire feels it with its own ${I} A.`, mistake: "stopped-early", work: [`2 × 10⁻⁷ × ${I} / ${num(d / 100)} = ${num(F / I)}`] },
            { value: micro / 2, why: "The 2 was lost. A long wire has many pieces that all help, and adding them up gives the 2.", mistake: "stopped-early", work: [`10⁻⁷ × ${I}² / ${num(d / 100)} = ${num(F / 2)} N`] },
            { value: micro / 100, why: "The distance went in as centimeters. The number 10⁻⁷ is made for meters.", mistake: "powers-slip", work: [`2 × 10⁻⁷ × ${I}² / ${num(d)} = ${num(F / 100)} N`] },
            { value: micro / (d / 100), why: "You divided by the distance twice. Two charges at rest follow 1/r², but beside a long wire it is 1/r.", mistake: "wrong-power", work: [`2 × 10⁻⁷ × ${I}² / ${num(d / 100)}² = ${num(F / (d / 100))} N`] },
          ],
          typed: { unit: "millionths of a newton", hint: "First the field of the one wire at the place of the other, then force = I × B for one meter." },
          solution: [`The field of the first wire at the second: B = 2 × 10⁻⁷ × ${I} / ${num(d / 100)} = ${num(F / I)} T.`, `The second wire carries ${I} A through this field, so each meter of it feels ${I} × ${num(F / I)} = ${num(F)} N.`, `That is ${num(micro)} millionths of a newton.`],
          sense: `${micro > 500 ? `That is the weight of about ${num(micro / 250, 1)} grains of rice` : "That is no more than the weight of a grain of rice or two"}. If the charge that flows by in one second stood still in two such places, its push would tear the table apart. That is how large c² is.`,
          // Another way: add up the pull of all the short pieces of the first wire.
          proof: () => { const far = 200, h = d / 100; return 1e6 * I * area((z) => (1e-7 * I * h) / (h * h + Math.exp(2 * z)) ** 1.5 * Math.exp(z), Math.log(h) - 14, Math.log(far), 4000) * 2; },
        };
      }
      if (r.chance(0.45)) {
        const back = r.chance(0.35), cable = [3, 6, 12, 15, 30, 60, 150], ground = [3, 6];
        const [stuff, k, lengths] = r.pick<readonly [string, number, number[]]>(back
          ? [["cable that is filled with solid plastic", 2.25, cable], ["cable that is filled with foam", 1.44, cable], ["cable that is filled with oil", 2.2, cable], ["wide cable that is filled with pure water", 80, ground], ["glacier ice", 3.2, [15, 30, 60, 150]], ["dry snow", 1.6, ground], ["dry sand", 3, ground]]
          : [["the plastic of an aerial cable", 2.25, []], ["glycerin", 42, []], ["pure water", 80, []], ["alcohol", 25, []], ["dry sand", 3, []], ["dry snow", 1.6, []], ["thick glacier ice", 3.2, []], ["window glass", 7, []], ["the foam of a good cable", 1.44, []], ["a ceramic plate", 9, []], ["paraffin wax", 2.2, []], ["dry wood", 2, []]]);
        const where = k > 20 ? "slow radio waves" : "radio waves", len = back ? r.pick(lengths) : 0;
        const v = 299.8 / Math.sqrt(k);
        if (back) return {
          question: `A pulse is sent through ${len} m of ${stuff}. The magnetic push between currents is the same in there as in empty space, and the pulse needs ${num((len / v) * 1000)} nanoseconds. How many times weaker is the electric push between charges in there than in empty space? Take 0.2998 m in each nanosecond for c.`,
          right: { value: k, why: `The pulse runs at ${num(v / 1000, 4)} m in each nanosecond, ${num(Math.sqrt(k), 4)} times slower than light. The square of the speed goes with the electric push, so that is ${num(Math.sqrt(k), 4)}² = ${num(k)} times weaker.` },
          wrong: [
            { value: Math.sqrt(k), why: "That is how many times slower the pulse is. The electric push goes with the square of the speed.", mistake: "wrong-power", work: [`0.2998 / ${num(v / 1000, 4)} = ${num(Math.sqrt(k), 4)}`] },
            { value: 1 / k, why: "The other way around. A weaker push makes a slower wave, so the push is weaker by a number larger than 1.", mistake: "turned-over", work: [`(${num(v / 1000, 4)} / 0.2998)² = ${num(1 / k)}`] },
            { value: k * k, why: "You squared twice. The square of the speed is the electric number divided by the magnetic one, and no more.", mistake: "wrong-power", work: [`${num(k)}² = ${num(k * k)}`] },
          ].filter((w) => Math.abs(w.value - 1) > 1e-9),
          typed: { unit: "times", hint: "How fast is the pulse? The square of a speed is the electric number divided by the magnetic one." },
          solution: [`The pulse covers ${len} m in ${num((len / v) * 1000)} ns. That is ${num(v / 1000, 4)} m in each nanosecond.`, `Light in empty space covers 0.2998 m. So the pulse is ${num(Math.sqrt(k), 4)} times slower.`, "The square of the speed is the electric number divided by the magnetic one. The magnetic one has not changed.", `So the electric number is ${num(Math.sqrt(k), 4)}² = ${num(k)} times smaller.`],
          sense: "The molecules of the stuff shift or turn a little, minus toward plus, and so they hide a part of each charge. That is why the push gets weaker.",
          proof: () => { const km = 1e-7, v2 = (len / ((len / v) * 1000 * 1e-9)) ** 2; return (km * 299.8e6 ** 2) / (km * v2); },
        };
        return {
          question: `In ${stuff}, charges push each other ${num(k)} times more weakly than in empty space, as long as the fields do not change too fast. The push between currents is the same as in empty space. How fast do ${where} run through it, in thousands of kilometers per second?`,
          right: { value: v, why: `The square of the speed is ${num(k)} times smaller, so the speed is √${num(k)} = ${num(Math.sqrt(k))} times smaller: 299.8 / ${num(Math.sqrt(k))} = ${num(v)}.` },
          wrong: [
            { value: 299.8 / k, why: `It is the square of the speed that goes down ${num(k)} times. The speed itself goes down by the root.`, mistake: "wrong-power", work: [`299.8 / ${num(k)} = ${num(299.8 / k)}`] },
            { value: 299.8, why: "That is the speed in empty space. It comes from the two pushes, and here one of them is different.", mistake: "stopped-early", work: ["Waves always run at c: 299.8"] },
            { value: 299.8 * Math.sqrt(k), why: "You made it faster. A weaker electric push stands on top of the fraction, so the speed goes down.", mistake: "turned-over", work: [`299.8 × ${num(Math.sqrt(k))} = ${num(299.8 * Math.sqrt(k))}`] },
          ],
          typed: { unit: "thousand km/s", hint: "The square of the speed is the electric number divided by the magnetic one. Which of the two has changed, and by how much?" },
          solution: ["The speed of the fields comes from the two pushes: its square is the electric number divided by the magnetic one.", `In ${stuff} the electric number is ${num(k)} times smaller, and the magnetic one is the same.`, `So the square of the speed is ${num(k)} times smaller, and the speed is √${num(k)} = ${num(Math.sqrt(k))} times smaller.`, `299.8 / ${num(Math.sqrt(k))} = ${num(v)} thousand km/s.`],
          sense: k > 20 ? "For light the same stuff slows things down much less. Its field turns around so fast that the molecules cannot follow." : "Signals in cables really are slower than light in empty space, for just this reason.",
          proof: () => solve((s) => 1e-7 * (s * 1e6) ** 2 - 8.988e9 / k, 1, 1e4),
        };
      }
      const q = r.pick([1, 2, 3, 4, 5]), a = r.pick([20, 30, 40, 50, 60]), I = r.pick([10, 15, 20, 25, 30, 40]), d = r.pick([1, 1.5, 2, 3, 4]), L = r.pick([1, 1.5, 2]);
      const ke = 8.988e9 * (1 + r.int(-5, 5) / 100), km = 1e-7 * (1 + r.int(-5, 5) / 100), Fe = round((ke * (q * 1e-6) ** 2) / (a / 100) ** 2, 3), Fm = round(((2 * km * I * I * L) / (d / 100)) * 1000, 3);
      if (Fm < 0.8 || Fe < 0.05 || Fe > 3) return null;
      const keS = (Fe * (a / 100) ** 2) / (q * 1e-6) ** 2, kmS = ((Fm / 1000) * (d / 100)) / (2 * I * I * L), c = speed(keS, kmS);
      return {
        question: `${who} wants to find c without light. First: two charges of ${q} ${q === 1 ? "microcoulomb" : "microcoulombs"} each, ${a} cm apart, push each other with ${num(Fe)} N. Second: two wires, ${num(d)} cm apart and ${num(L)} m long, each with ${I} A, pull each other with ${num(Fm)} thousandths of a newton. For the wires F = 2 I² L/(4π ε₀ c² d). Which speed follows, in thousands of kilometers per second?`,
        right: { value: c, why: `The charges give 1/(4π ε₀) = ${num(keS)}, the wires give 1/(4π ε₀ c²) = ${num(kmS)}. The root of their ratio is ${num(c * 1e6)} m/s.` },
        wrong: [
          { value: c / Math.SQRT2, why: "The 2 in the rule for the wires was forgotten. So the magnetic number came out twice as large, and the speed too small.", mistake: "stopped-early", work: [`${num(Fm / 1000)} × ${num(d / 100)} / (${I}² × ${num(L)}) = ${num(2 * kmS)}`, `√(${num(keS)} / ${below(2 * kmS)}) = ${num((c * 1e6) / Math.SQRT2)} m/s`] },
          { value: c * c * 1e12, why: "That is c². The root is still missing.", mistake: "stopped-early", work: [`${num(keS)} / ${below(kmS)} = ${num(c * c * 1e12)}`] },
          { value: c / 10, why: `The ${num(d)} cm between the wires went in without being turned into meters.`, mistake: "powers-slip", work: d === 1 ? ["d = 1 instead of 0.01"] : [`d = ${num(d)} instead of ${num(d / 100)}`, "The ratio comes out 100 times too small, and the root 10 times"] },
          { value: c * 1000, why: "That is in kilometers per second. The question asks for thousands of them.", mistake: "powers-slip", work: [`${num(c * 1e6)} m/s = ${num(c * 1000)} km/s`] },
        ],
        typed: { unit: "thousand km/s", hint: "Get 1/(4π ε₀) from the charges, with F = q²/(4π ε₀ r²). Get 1/(4π ε₀ c²) from the wires. Divide, then take the root." },
        solution: [
          `Charges at rest: F = q²/(4π ε₀ r²), so 1/(4π ε₀) = F r²/q² = ${num(Fe)} × ${num(a / 100)}² / (${q === 1 ? "" : `${q} × `}10⁻⁶)² = ${num(keS)}.`,
          `Wires: 1/(4π ε₀ c²) = F d/(2 I² L) = ${num(Fm / 1000)} × ${num(d / 100)} / (2 × ${I}² × ${num(L)}) = ${num(kmS)}.`,
          `Divide the first by the second: c² = ${num(c * c * 1e12)}.`,
          `The root is ${num(c * 1e6)} m/s, which is ${num(c)} thousand km/s.`,
        ],
        sense: `Light has 299.8. A result within a few percent is good for tools like these. Weber and Kohlrausch came within 4 percent.`,
        // Another way: look for the speed at which both measured forces come out of one ε₀.
        proof: () => solve((v) => { const e0 = (q * 1e-6) ** 2 / (4 * Math.PI * Fe * (a / 100) ** 2); return Fm / 1000 - (2 * I * I * L) / (4 * Math.PI * e0 * (v * 1e6) ** 2 * (d / 100)); }, 10, 1e5),
      };
    },
  },
  {
    id: "news-takes-time", name: "Fields that keep each other going", concept: true,
    spot: "Something changes far away, a source stops, or a wave runs through empty space. You are asked when it is noticed, what keeps it going, or which laws are behind it.",
    teach: [
      "Hold one end of a steel rod a kilometer long and push. Does the other end move at once? It feels as if it must, but it does not. The push runs along the rod from atom to atom, at about 5 kilometers a second. Nothing in the world reaches over a distance at once. The question is only how the message is handed on.",
      "In empty space there are no atoms to hand it on. The two fields do it themselves. Where B changes there is an E around it, a little farther on. That E is new, so it changes too, and there is a B around it, again a little farther on. Each step takes its time, and the equations say how much: 300,000 kilometers are covered in one second.",
      "For this you need both laws with a rate of change in them. Take away one of them, and the chain breaks after the first link. The other two laws, about the outflow of E and B, hold at every moment, but they never speak of the next one.",
      "Once a piece of field has left, it does not ask what became of the source. You see stars tonight that may not exist any more.",
    ],
    see: {
      demo: { plot: "sheetpulse", params: { t: 20, d: 5 } },
      guess: "Here the sheet ran for only 5 nanoseconds, and then it stood still for 15. Is there still any field, and if so, where? Guess, then look. After that move the time on.",
      saw: "Near the sheet there is nothing. The field is a slab 1.5 m thick, from 4.5 to 6 m out, on both sides. It runs on, 30 cm in each nanosecond, and it stays just as thick and just as strong, although nothing has pushed it since the sheet stopped.",
    },
    plan: [
      "Ask what changed, and when.",
      "How far away are you? Divide by c. So long ago the thing happened that you notice now.",
      "Which law is behind it? Look for the words \"rate of change\". There are two such laws, and it takes both.",
      "If the source has stopped, follow the piece of field that has already left. It goes on by itself.",
    ],
    say: {
      ask: "What waves in a radio wave, when there is nothing out there between the stars?",
      points: ["Water waves need water, but here the fields themselves change", "A changing magnetic field makes an electric one", "A changing electric field makes a magnetic one", "So the two pass the change on by themselves, at the speed c"],
      model: "Nothing material waves. What goes up and down is the strength of the electric and the magnetic field at each place. Where the magnetic field changes, there is an electric field, and where that changes, there is a magnetic one again. So the two hand the change on from place to place by themselves, and they need neither air nor wire for it, only a source that set them off once.",
    },
    step: "What came out",
    before: { lesson: "electromagnetic-radiation", what: "how far-off charges are noticed only later, and how a shaken charge sends out a wave" },
    make: fromCases({
      1: [
        (r) => {
          const [place, time, km] = r.pick([["on the Moon", "about 1.3 seconds", "384,000"], ["in a satellite for television", "about an eighth of a second", "36,000"], ["on Mars, when it is close to us", "about 3 minutes", "56 million"], ["near the Sun", "about 8 minutes", "150 million"], ["at Jupiter, when it is close to us", "about 35 minutes", "630 million"]] as const);
          return {
            question: `A transmitter ${place} is switched on. It is ${km} kilometers away. When does the field at our aerial begin to change?`,
            right: [`After ${time}`, `The front of the field runs at c, and ${km} kilometers take that long.`],
            wrong: [["At once, only very weakly", "Weak, yes, but not at once. How weak it gets and when it arrives are two different things.", "left-out-time"], ["Never, because there is no air in between that could carry it", "It needs no air. The two fields hand the change on by themselves.", "needs-a-wire"]],
            solution: ["At the start there is no field at our aerial. The front has to get here first.", "It runs at 300,000 kilometers a second.", `${km} kilometers divided by that make ${time}.`],
            sense: "Whoever sends a question there has to wait this long until it arrives, and as long again for the answer.",
            because: "If the field were there at once, we could send news faster than light. No experiment has ever managed that.",
          };
        },
        (r) => {
          const [source, stop, far] = r.pick([["A radio transmitter", "is switched off", "a kilometer away"], ["A spark gap", "falls silent", "at the far end of the hall"], ["A flash lamp", "goes dark", "ten kilometers away"], ["A sheet of current", "stops", "a hundred meters away"]] as const);
          return {
            question: `${source} runs for a moment and then ${stop}. A piece of its field is already on its way. What happens to this piece?`,
            right: ["It runs on at the speed c, though the source is dead", "E and B keep each other going by their change. Once they have left, they need no source."],
            wrong: [["It disappears at the moment when the source stops", `How should it know? The news of the stop leaves only now, and it never catches up with this piece. Someone ${far} still gets all of it.`, "left-out-time"], ["It stops where it is and slowly fades", "A front of field can only move at c. Standing still would break two of the four laws.", "left-out-time"]],
            solution: ["The piece consists of E and B, which are linked by the two laws with a rate of change.", "These laws speak about the field at each place and what is right beside it. The source does not occur in them out there.", "So the piece runs on by itself, at c."],
            sense: "The light of some stars has been on its way for thousands of years. Whether such a star still shines makes no difference to the light.",
            because: "Take the slab from the sheet of current. Between the two fronts the field stays level, and the second front, which carries the news of the stop, runs exactly as fast as the first.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["Maxwell could make such waves with a circuit in his laboratory", "Lightning and sparks give light"], ["Someone had already sent radio messages across the sea", "Electric arc lamps shone brighter than any candle"], ["Heinrich Hertz had made radio waves with sparks", "The Sun is an electric thing"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} asks: "What made people think, in the 1860s, that light has anything to do with electricity and magnetism?" Which answer is the best?`,
            right: ["Two pushes measured on a table, between charges and between currents, gave a speed, and it was the speed of light", "A number that nobody had put in came out right. That is very hard to explain as chance."],
            wrong: [[a, "That came later, more than twenty years after Maxwell's paper of the 1860s. So it cannot have been the reason.", "wrong-reason"], [b, "A match gives light too, and light is not made of wood. That one thing brings forth another does not say what it is.", "wrong-reason"]],
            solution: ["A good reason has to have been known at that time, and it must be hard to explain in any other way.", "In the 1850s the electric and the magnetic push of the same charge had been compared. The square of a speed came out.", "Maxwell's equations say that fields travel at just this speed, and it agreed with the measured speed of light within 2 percent."],
            sense: "Later Hertz made the waves with sparks and measured them. That was the test, not the reason.",
            because: "Take the number away, and nothing is left that would tie light to charge more closely than, say, heat or sound.",
          };
        },
        (r) => {
          const [sound, thing] = r.pick([["The bell of an alarm clock under a glass dome fades away when the air is pumped out", "a phone under the same dome"], ["On the Moon you could not hear a hammer", "a radio on the Moon"], ["In space nobody hears an engine", "the radio of a spacecraft"]] as const);
          return {
            question: `${sound}. Yet ${thing} works without any air. Why does a radio wave need no stuff to run through?`,
            right: ["Because E and B make each other wherever they change", "The change is handed on by the fields themselves. The laws hold in empty space just as they do in air."],
            wrong: [["Because charges run along with the wave", "No charge travels along. In empty space there is none, and the wave runs there best of all.", "needs-a-wire"], ["Because its strong field reaches over any distance at once", "It does not reach over at once. It takes its time, at c, from place to place.", "left-out-time"]],
            solution: ["Sound is air that is pushed and pushes on. Without air there is nothing to hand the push on.", "In a radio wave the electric field changes, and that makes magnetic field beside it.", "That changes as well and makes electric field beside it. So the change is handed on without any stuff."],
            sense: "The light of the stars proves it every night. It has crossed almost nothing but emptiness.",
            because: "The two laws with a rate of change have a part for currents, and in empty space that is zero. The other part is still there, and it is enough.",
          };
        },
      ],
      2: [
        (r) => {
          const [gone, left] = r.pick([["a changing E makes no B, so that Maxwell's part is missing from the fourth law", "A changing B would still make E, but this E could not make a new B away from all currents"], ["a changing B makes no E, so that Faraday's law reads only ∇ × E = 0", "A changing E would still make B, but this B could not make a new E"]] as const), faraday = gone.includes("Faraday");
          return {
            question: `Imagine a world in which ${gone}. The other laws hold as they do here. What about light and radio?`,
            right: ["There would be none, because the chain from field to field would be broken", `${left}.`],
            wrong: [["There would be some, only slower", "The speed follows from both laws together. With one of them gone, no speed at all works for a front.", "laws-are-separate"], ["Nothing would change, because light comes from hot things and not from these laws", "Hot things shake their charges. But for the shaking to get to your eye, the fields have to run, and that takes both laws.", "wrong-reason"]],
            solution: ["For a front to run on, two laws have to be obeyed: one for a rectangle along E, one for a rectangle along B.", `In that world one of the two says that there can be no ${faraday ? "E" : "B"} in the front at all, and then the other says the same of ${faraday ? "B" : "E"}.`, `${left}.`, "So nothing runs."],
            sense: "Motors with steady currents and charged balloons would still work there. Only it would be dark.",
            because: faraday ? "Try it with the front. A rectangle along E would collect E L, and nothing would be there to balance it. So E would have to be zero, and with it the whole front." : "Try it with the front. A rectangle along B would collect B L, and nothing would be there to balance it. So B would have to be zero, and with it the whole front.",
          };
        },
        (r) => {
          const [low, high] = r.pick([["lower than the average of its neighbors", "up"], ["higher than the average of its neighbors", "down"]] as const), other = high === "up" ? "down" : "up";
          return {
            question: `In empty space φ obeys: (second rate of change of φ) = c² ∇²φ. At one place φ is just now ${low}. What does the equation say about this place?`,
            right: [`φ is being pulled ${high}, and the more it differs from its neighbors, the harder`, "∇² compares a place with the average around it, and the second rate of change is like an acceleration."],
            wrong: [[`φ goes ${high} at a steady rate until it is level`, "It is the second rate of change that stands there, not the first. So φ does not creep to the level. It speeds up and shoots past it.", "field-for-its-change"], [`φ is being pushed ${other}, farther away from its neighbors`, "Then every little bump would grow without end. Look at the sign: below the average ∇²φ is plus, above it minus.", "lost-direction"]],
            solution: [`∇²φ tells how far the average of the neighbors lies above the place itself. Here it is ${high === "up" ? "plus" : "minus"}.`, "The equation says that the second rate of change is c² times that.", "A second rate of change is like an acceleration. So φ is pulled toward its neighbors, harder the larger the gap.", "It arrives there with speed, shoots past, and pulls its own neighbors along. That is a wave."],
            sense: "A string does the same. A piece that lies lower than its neighbors is pulled up by both sides, and swings through.",
            because: "With the first rate of change in its place you would have the law for heat, and heat spreads and dies away. It does not run on as a wave.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 5, 10]);
          return {
            question: `The sheet of current is switched on once more, but now with ${k} times the current. What about the front of its field?`,
            right: [`It runs at the same speed, and E and B behind it are ${k} times as strong`, "From E = v B and c² B = v E the size of the field drops out. Only v = c is left."],
            wrong: [[`It runs ${k} times as fast`, "The speed does not depend on the strength. Double E and B in both laws, and the same v comes out.", "wrong-power"], [`It runs at the same speed, and only B is ${k} times as strong`, "B goes with the current, that is right. But E = c B, so E has to grow along with it.", "mirror-mixed"]],
            solution: [`The current makes B, so B is ${k} times as strong.`, `Behind the front E = c B, so E is ${k} times as strong too.`, "The speed comes from the two laws, in which E and B both stand. A common factor drops out. So v = c as before."],
            sense: "A bright lamp is not seen earlier than a dim one.",
            because: `Put ${k} equal sheets on top of each other. The fields add, and each of them has its front at the same place at every moment.`,
          };
        },
        (r) => {
          const thing = r.pick(["∇²φ − (second rate of change of φ)/c² = −ρ/ε₀", "∇²A − (second rate of change of A)/c² = −j/(ε₀ c²)"]), phi = thing.startsWith("∇²φ"), way = r.pick(["All charges sit still, and all currents are steady", "Nothing has changed for a very long time", "Everything is steady, with nothing being switched on or off"]);
          return {
            question: `${way}. What becomes of the equation ${thing}?`,
            right: [phi ? "∇²φ = −ρ/ε₀, the old rule for charges at rest" : "∇²A = −j/(ε₀ c²), the old rule for steady currents", "The part with the rate of change is zero then. All the rest stays."],
            wrong: [[phi ? "∇²φ = 0, because without change there is no field" : "∇²A = 0, because without change there is no field", `${phi ? "Charges at rest" : "Steady currents"} have a field too. Only the part with the rate of change drops out, not the right side.`, "field-for-its-change"], [phi ? "∇²φ = +ρ/ε₀, because the minus belonged to the rate of change" : "∇²A = +j/(ε₀ c²), because the minus belonged to the rate of change", "There were two minus signs, one in front of the rate of change and one on the right side. Only the first one goes.", "lost-direction"]],
            solution: ["Go through the equation part by part.", "The middle part has a second rate of change in it. If nothing changes, it is zero.", `The first part and the right side stay: ${phi ? "∇²φ = −ρ/ε₀" : "∇²A = −j/(ε₀ c²)"}.`, phi ? "Its answer is the voltage of charges at rest, with 1/r for each of them." : "Its answer is the A of steady currents, and from it comes the field of wires and coils."],
            sense: "A good new law must contain the old one, in the cases where the old one worked.",
            because: "The signal has had all the time in the world to get everywhere. So the old rules, which know nothing of delay, give the right answer.",
          };
        },
      ],
      3: [
        (r) => {
          const electric = r.chance(0.5), who = r.pick(PEOPLE), [has, lacks] = electric ? ["electric", "magnetic"] : ["magnetic", "electric"];
          return {
            question: `${who} wants to send a pulse of ${has} field alone through empty space, without any ${lacks} field. What do the laws say to that?`,
            right: ["It is impossible, because at its front both laws with a rate of change would be broken", electric ? "A rectangle along E collects E L, which needs a changing flux of B. And the growing flux of E would have to make a B." : "A rectangle along B collects B L, which needs a changing flux of E. And the growing flux of B would have to make an E."],
            wrong: [[`It is possible, since ${electric ? "a charged ball has an electric field without a magnetic one" : "a magnet has a magnetic field without an electric one"}`, `${electric ? "A ball" : "A magnet"} at rest has. But at a front that runs, the field changes, and wherever one field changes the other one appears.`, "left-out-time"], ["It is possible, only it would run at another speed", "The two laws together leave only one speed, and that only when both fields are there with E = c B.", "laws-are-separate"]],
            solution: ["Lay a rectangle across the front, with one side along the field that is there. The opposite side is ahead of it, where there is nothing. Adding up around it does not give zero.", electric ? "Faraday's law says that a changing flux of B must balance this. But there is no B." : "The fourth law says that a current or a changing flux of E must balance this. In empty space there is no current, and here there is no E.", `Now the other way: at the front the ${has} field changes, and the other law says that this makes ${lacks} field in circles.`, "So such a pulse cannot be. Both fields travel, or none does."],
            sense: "That is why every light beam, every radio wave and every X-ray has both, always with E = c B.",
            because: "Energy says it too. In empty space it can move from place to place only where both fields are present together.",
          };
        },
        (r) => {
          const [star, years] = r.pick([["a star 640 light-years away", 640], ["a star 430 light-years away", 430], ["a star 1,300 light-years away", 1300], ["a galaxy 2.5 million light-years away", 2500000]] as const);
          return {
            question: `In ${star} charges shake, and light from them reaches your eye tonight. Somebody works out the push on an electron in your eye from where these charges are tonight, with Coulomb's law. What is wrong with that?`,
            right: ["It leaves out both the delay and the traveling wave", `The news needed ${num(years)} years, so the place and motion of long ago count. And the push comes from the wave, whose field falls off only with 1/r, not with 1/r².`],
            wrong: [["Nothing, only the force is very small", "Coulomb's push would be unimaginably small, that is right. But then you could not see the star at all. What you see is the wave, and it left long ago.", "left-out-time"], ["Only that the charges would have to be counted exactly", "However well you count, the law has no delay in it and no wave. Those two are missing.", "left-out-time"]],
            solution: ["Coulomb's law is made for charges at rest. It takes the distance now and gives the force now.", `But nothing of what happens there tonight will be noticed here before another ${num(years)} years have passed.`, "And a charge that is shaken sends out a traveling pair of E and B. That pair gets weaker only with 1/r, so far away it is all that is left.", "The two laws with a rate of change give both, the delay and the wave."],
            sense: "The wave wins by a factor that goes with the distance. Over light-years this is an enormous number.",
            because: "If Coulomb's law were all there is, a star twice as far away would push four times more weakly and be sixteen times fainter. Really it is four times fainter, and that means 1/r for the field.",
          };
        },
        (r) => {
          const [slow, half] = r.pick([["at half the speed of light", "half"], ["at a tenth of the speed of light", "a tenth of"], ["at twice the speed of light", "twice"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} says: "If I only choose the strengths of E and B well, the front of a field in empty space can also run ${slow}." Can that be?`,
            right: ["No, because the two laws agree only for v = c", "One asks for E = v B, the other one for c² B = v E. Put one into the other, and the strengths drop out. What is left is v² = c²."],
            wrong: [[`Yes, with E at ${half} its usual strength`, "That satisfies Faraday's law, E = v B. But the other law then asks for an E on the other side of the usual strength.", "laws-are-separate"], ["Yes, because the speed depends on how fast the source is moved", "What the source does sets the strength of the fields and their shape. The speed is fixed by the two laws alone.", "wrong-reason"]],
            solution: ["Faraday's law at the front: E = v B.", "The fourth law, with Maxwell's part: c² B = v E.", "Put the first into the second: c² B = v² B. The B drops out.", "So v² = c². There is no strength of the fields that could change this."],
            sense: "In glass or water light is slower, but there the charges of the stuff add currents of their own to the law.",
            because: `Take E = v B and let the front run ${slow}. Then the flux of E through the second rectangle does not grow at the rate that B L asks for, whatever B you take. So this law is broken for every choice.`,
          };
        },
        (r) => {
          const [event, seen] = r.pick([["the Sun went out this very moment", "about 8 minutes"], ["Jupiter stopped reflecting the Sun this very moment", "well over half an hour"], ["the nearest star after the Sun went out tonight", "more than 4 years"], ["the Moon turned black this very moment", "a bit more than a second"]] as const);
          return {
            question: `Suppose that ${event}. What would we see, and what does that say about the field between there and here?`,
            right: [`It would shine on for ${seen}, because that light is already on its way`, "The light in between needs its source no more. It runs on until the last piece has arrived."],
            wrong: [["It would go dark at once, because without a source there is no field", "The source is needed to set the fields off, not to keep them going. On the way they keep each other alive.", "left-out-time"], ["It would fade slowly, because the field in between gets used up", "Nothing in between uses it up. It arrives at full strength until the end, and then it is dark with one stroke.", "wrong-reason"]],
            solution: ["The space between there and here is full of light that has already left.", "E and B in it keep each other going by their change. They do not know what happened behind them.", `So it all arrives, one piece after the other, and the last one after ${seen}.`],
            sense: "What you see in the sky is always the past, and farther out it is an older past.",
            because: "Count the energy. What has left the source is in the space in between. It cannot vanish there, so it has to arrive.",
          };
        },
      ],
    }),
  },
  {
    id: "two-parts-of-e", name: "E from φ and A",
    spot: "You are given φ and A, how they differ from place to place and how they change, and E or B is asked. Or A and φ are changed together, or only one of them.",
    teach: [
      "Think of your bank account. It changes for two reasons that have nothing to do with each other, your wages and your rent. Who knows only the wages cannot say how the account moves. The electric field is like that. One part comes from the slope of φ, and charges make it. The other part comes from the change of A, and changing currents make it.",
      "With numbers along a line: φ rises by 4 volts on each meter. That gives −4 V/m, because the field points downhill. At the same place A grows by 3 each second. That gives −3 V/m more. Together E is −7 V/m. A itself, however large, does not come in. Only how fast it changes does.",
      "Now play with it. Let A grow by 5 more each second, everywhere alike. E would get −5 more. But let φ fall by 5 more volts on every meter at the same time, and that gives +5. Nothing at all has happened that any instrument could see. So φ and A are not fixed by nature one by one. Only E and B are.",
      "And B? It looks only at how A differs from place to place around a point. An A that is the same everywhere has no B, even while it grows.",
    ],
    see: {
      demo: { plot: "coilpotential", params: { a: 2 } },
      guess: "A long coil has a radius of 2 cm. Look at 4 cm from its axis, well outside. There is no magnetic field there. Is there an A? And if the current in the coil now grows, does an electron at 4 cm feel anything?",
      saw: "At 4 cm B is zero, but A is still half as large as at the edge of the coil. If the current grows, A grows with it, and −(rate of change of A) is an electric field. So the electron is pushed around the coil, in a place where there is no B at all. Every transformer lives on that.",
    },
    plan: [
      "Write down E = −(slope of φ) − (rate of change of A), with both places open.",
      "The slope of φ: the difference in volts divided by the distance. Rising counts plus.",
      "The rate of A: the difference divided by the time. The size of A itself does not count.",
      "Put in both with their signs. A minus in front of a falling value makes a plus.",
      "If A was changed freely, check that φ was changed along with it. Otherwise E is a different one.",
    ],
    say: {
      ask: "If you may add any slope to A, what is A good for? It cannot be anything real then.",
      points: ["Only E and B can be measured, and they do not notice such a change", "φ has to be changed along with A for that", "φ and A make two of the four laws true by themselves", "Many different φ and A stand for the same fields, just as heights can be counted from any level"],
      model: "It is like the height on a map. You may count it from the sea or from your doorstep, and every slope stays the same. In the same way many different pairs of φ and A stand for the same E and B, as long as both are changed together. And E and B are all that an instrument ever shows. They are worth having because two of the four laws are then true from the start, and only four numbers are left to find.",
    },
    step: "A choice we are free to make",
    before: { lesson: "vector-potential", what: "what A is, how B comes from its curl, and why A may be changed by a slope" },
    make: (r, level): Made | null => {
      const v = (x: number) => `${num(x)} V/m`, neg = (x: number) => (x < 0 ? `(${num(x)})` : num(x)), minus = (x: number) => (x ? `−${neg(x)}` : "0"), flip = (x: number) => (x < 0 ? `−(${num(x)}) = ${num(-x)}` : num(-x));
      /** Another way: carry all of A over into φ, by adding the slope of ψ = −(rate of A) t x. Then A stands still and E is the slope of the new φ alone. */
      const allInPhi = (slopeOfPhi: number, rateOfA: number) => { const e = -slope((x) => slopeOfPhi * x - slope((t) => -rateOfA * t * x, 2), 1.5); return Math.abs(e) < 1e-4 ? 0 : e; };
      const thing = r.pick(["In a long tube", "Along a beam pipe", "In a stretch of empty space", "In a laboratory", "Along a test track for electrons"]);
      if (level === 1) {
        // Left out half of the time, or the right answer would nearly always stand between two larger ones.
        const whole = r.chance(0.45);
        if (r.chance(0.5)) {
          const from = r.int(1, 12), t = r.pick([2, 3, 4, 5, 6]), rate = r.not(-8, 8, [0]), to = from + rate * t;
          return {
            question: `${thing} φ is the same everywhere. A points along x and is the same everywhere too, but in ${t} seconds it changes evenly from ${num(from)} to ${num(to)} tesla-meters. What is the electric field along x meanwhile?`,
            right: { text: v(-rate), value: -rate, why: `A changes by ${num(rate)} each second, and E is minus that. φ has no slope, so it adds nothing.` },
            wrong: [
              { text: v(rate), value: rate, why: "The size is right. But in E = −∇φ − (rate of change of A) there is a minus in front.", mistake: "lost-direction", work: [`(${num(to)} ${plus(-from)}) / ${t} = ${num(rate)}`] },
              ...(whole ? [{ text: v(-(to - from)), value: -(to - from), why: `That is the change in all ${t} seconds. The law wants the change in one second.`, mistake: "stopped-early", work: [`−(${num(to)} ${plus(-from)}) = ${num(from - to)}`] }] : []),
              { text: v(0), value: 0, why: "The slope of φ is zero, but it is only one of two parts. A changes, and that makes electric field as well.", mistake: "half-the-bargain", work: ["φ has no slope, so E = 0"] },
              { text: v(-to), value: -to, why: "You took A itself. Only its change per second counts.", mistake: "field-for-its-change", work: [`E = −A = ${num(-to)}`] },
            ],
            solution: ["E has two parts: −(slope of φ) and −(rate of change of A).", "φ is the same everywhere, so its slope is 0.", `A changes by ${num(to)} ${plus(-from)} = ${num(to - from)} in ${t} seconds. That is ${num(rate)} each second.`, `E = 0 − ${neg(rate)} = ${num(-rate)} V/m.`],
            sense: "There is no B, by the way, because an A that is the same everywhere does not circle.",
            proof: () => allInPhi(0, rate),
          };
        }
        const s = r.not(-9, 9, [0]), d = r.pick([2, 3, 4, 5]), low = r.int(0, 20), high = low + s * d, A = r.pick([2, 3, 4, 5, 6, 8].filter((q) => q !== Math.abs(s)));
        return {
          question: `${thing} A has the steady value of ${A} tesla-meters, the same everywhere. φ goes evenly from ${num(low)} V to ${num(high)} V over ${d} meters along x. What is the electric field along x?`,
          right: { text: v(-s), value: -s, why: `φ ${s > 0 ? "rises" : "falls"} by ${num(Math.abs(s))} V on each meter, and the field points downhill. A does not change, so it adds nothing.` },
          wrong: [
            { text: v(s), value: s, why: `The size is right. But the field points the way φ falls, and that is ${s > 0 ? "backward" : "forward"} along x.`, mistake: "lost-direction", work: [`(${num(high)} ${plus(-low)}) / ${d} = ${num(s)}`] },
            { text: v(-s - A), value: -s - A, why: `You took A itself, ${A}. In the law stands how fast A changes, and that is 0 here.`, mistake: "field-for-its-change", work: [`${num(-s)} − ${A} = ${num(-s - A)}`] },
            ...(whole ? [{ text: v(-(high - low)), value: -(high - low), why: `That is the whole difference in volts. The slope is the difference on one meter, so divide by ${d}.`, mistake: "stopped-early", work: [`−(${num(high)} ${plus(-low)}) = ${num(low - high)}`] }] : []),
          ],
          solution: ["E has two parts: −(slope of φ) and −(rate of change of A).", `The slope of φ is (${num(high)} ${plus(-low)}) / ${d} = ${num(s)} V/m.`, "A is steady. However large it is, its rate of change is 0.", `E = ${minus(s)} − 0 = ${num(-s)} V/m.`],
          sense: `A plus charge is pushed toward the lower voltage, ${s > 0 ? "back along x" : "forward along x"}. That is how it should be.`,
          proof: () => allInPhi(s, 0),
        };
      }
      if (level === 2) {
        const per = (x: number) => `${num(x)} tesla-meter${Math.abs(x) === 1 ? "" : "s"} each second`;
        const s = r.not(-9, 9, [0]), a = r.not(-9, 9, [0]), E = -s - a, grows = (x: number, up: string, down: string) => (x > 0 ? up : down);
        if (r.chance(0.6)) return {
          question: `${thing} φ ${grows(s, "rises", "falls")} by ${many(Math.abs(s), "volt")} on each meter along x. At the same time A, which points along x and is the same everywhere, ${grows(a, "grows", "goes down")} by ${many(Math.abs(a), "tesla-meter")} each second. What is the electric field along x?`,
          right: { text: v(E), value: E, why: `E = ${minus(s)} − ${neg(a)} = ${num(E)} V/m. Both parts count, each with its minus.` },
          wrong: [
            { text: v(-s), value: -s, why: "That is the part from φ alone. A changes too, and that makes an electric field as well.", mistake: "half-the-bargain", work: [`E = ${flip(s)}`] },
            { text: v(-a), value: -a, why: "That is the part from A alone. The slope of φ is there as well.", mistake: "half-the-bargain", work: [`E = ${flip(a)}`] },
            { text: v(-s + a), value: -s + a, why: "The part from φ is right. The part from A has a minus in front too, and it got lost.", mistake: "lost-direction", work: [`${minus(s)} + ${neg(a)} = ${num(a - s)}`] },
            { text: v(s + a), value: s + a, why: "Both minus signs were left out, so the field points the wrong way.", mistake: "lost-direction", work: [`${num(s)} + ${neg(a)} = ${num(s + a)}`] },
          ],
          solution: ["Write down both parts: E = −(slope of φ) − (rate of change of A).", `The slope of φ is ${num(s)} V/m, because it ${grows(s, "rises", "falls")}.`, `The rate of change of A is ${num(a)}, because it ${grows(a, "grows", "goes down")}.`, `E = ${minus(s)} − ${neg(a)} = ${num(E)} V/m.`],
          sense: E === 0 ? "The two parts cancel exactly. φ and A both look lively, and yet no charge feels anything." : s * a < 0 ? `The two parts work against each other here. The one from ${Math.abs(a) > Math.abs(s) ? "A" : "φ"} is larger, so it decides which way the field points.` : "The two parts help each other here, so the field is stronger than either of them alone would make it.",
          proof: () => allInPhi(s, a),
        };
        return {
          question: `${thing} an instrument shows an electric field of ${v(E)} along x. φ ${grows(s, "rises", "falls")} by ${many(Math.abs(s), "volt")} on each meter along x. How fast does A, along x, change?`,
          right: { text: per(a), value: a, why: `From E = −(slope of φ) − (rate of A) you get rate of A = −E − (slope of φ) = ${num(-E)} − ${neg(s)} = ${num(a)}.` },
          wrong: [
            { text: per(-a), value: -a, why: "The size is right. But A stands in the law with a minus in front.", mistake: "lost-direction", work: [`${num(E)} + ${neg(s)} = ${num(-a)}`] },
            { text: per(-E), value: -E, why: "You let A make the whole field. But φ has a slope and makes a part of it.", mistake: "half-the-bargain", work: [`E = −(rate of A), so ${num(-E)}`] },
            { text: per(0), value: 0, why: `Then E would be only ${flip(s)} V/m. The instrument shows something else, so A must be changing.`, mistake: "half-the-bargain", work: ["φ makes the field, so A stands still"] },
          ],
          solution: ["Write down both parts: E = −(slope of φ) − (rate of change of A).", `Put in what you know: ${num(E)} = ${minus(s)} − (rate of A).`, `The part from φ is ${num(-s)}. So the part from A has to be ${num(E)} − ${neg(-s)} = ${num(-a)}.`, `That is minus the rate, so A changes by ${num(a)} each second.`],
          sense: "Look back: with this rate both parts together give just what the instrument shows.",
          proof: () => solve((q) => allInPhi(s, q) - E, -40.5, 40),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.not(-9, 9, [0, 1, -1]), d = r.pick([2, 3, 4, 5, 6]), change = -a * d, who = r.pick(PEOPLE), fall = (x: number) => `φ must ${x > 0 ? "rise" : "fall"} by ${num(Math.abs(x))} V more`;
        return {
          question: `${who} adds an extra piece to A: it points along x, is the same everywhere and ${a > 0 ? "grows" : "goes down"} by ${many(Math.abs(a), "tesla-meter")} each second. No instrument may notice. What has to happen to φ over a stretch of ${d} meters along x?`,
          right: { text: fall(change), value: change, why: `The new piece of A brings ${num(-a)} V/m. The new piece of φ has to bring ${num(a)} V/m, so its slope is ${num(-a)}, and over ${d} m that is ${num(change)} V.` },
          wrong: [
            { text: fall(-change), value: -change, why: `Then both new pieces would push the same way, and E would change by ${num(-2 * a)} V/m. They have to cancel.`, mistake: "lost-direction", work: [`${num(a)} × ${d} = ${num(-change)} V`] },
            { text: "Nothing, since A may be chosen freely", value: 0, why: `Only together with φ. Left alone, the new piece of A makes an electric field of ${num(-a)} V/m.`, mistake: "half-the-bargain", work: ["φ stays as it is"] },
            { text: fall(-a), value: -a, why: `That is for one meter. The stretch is ${d} m long.`, mistake: "stopped-early", work: [`${num(-a)} V on each meter`] },
          ],
          solution: ["E = −(slope of φ) − (rate of change of A) must stay as it was.", `The new piece of A brings ${flip(a)} V/m.`, `So the new piece of φ must bring ${num(a)} V/m. That is minus its slope, so its slope is ${num(-a)} V/m.`, `Over ${d} m that makes ${num(-a)} × ${d} = ${num(change)} V.`],
          sense: `In the lesson's words: ψ = ${num(a)} x t. Its slope ${num(a)} t goes into A, and its rate of change ${num(a)} x is taken away from φ.`,
          proof: () => solve((p) => allInPhi(p / d, a), -100.5, 100),
        };
      }
      if (kind === 1) {
        const R = r.pick([2, 3, 4, 5, 6]), x = r.pick([4, 5, 6, 8, 10, 12, 15, 20].filter((q) => q >= 1.3 * R)), rate = r.pick([10, 20, 25, 40, 50, 80, 100, 200]), E = ((R / 100) ** 2 / ((2 * x) / 100)) * rate, volts = Math.PI * (R / 100) ** 2 * rate, ring = r.chance(0.4);
        if (E < 0.05) return null;
        const value = ring ? volts * 1000 : E, unit = ring ? "millivolts" : "V/m";
        return {
          question: `A long coil has a radius of ${R} cm. Its field B inside grows by ${rate} teslas each second. Outside there is no B. ${ring ? `A wire ring with a radius of ${x} cm lies around the coil, where B is zero. What voltage is driven around the ring, in millivolts?` : `How strong is the electric field ${x} cm from the axis, outside the coil?`}`,
          right: { value, why: ring ? `The flux through the ring is that of the coil. It grows by π × ${num(R / 100)}² × ${rate} = ${num(volts, 4)} each second, and that is the voltage in volts.` : `The flux of the coil grows by π × ${num(R / 100)}² × ${rate} = ${num(volts, 4)} each second. Shared out over 2π × ${num(x / 100)} m that is ${num(E)} V/m.` },
          wrong: [
            { value: 0, why: "There is no B there, that is true. But there is an A, and it grows. Its change is an electric field.", mistake: "half-the-bargain", work: ["No B, so no E"] },
            ring ? { value: Math.PI * (x / 100) ** 2 * rate * 1000, why: "You filled the whole ring with field. B is only inside the coil, so take the area of the coil.", mistake: "whole-current", work: [`π × ${num(x / 100)}² × ${rate} = ${num(Math.PI * (x / 100) ** 2 * rate)} V`] } : { value: ((x / 100) / 2) * rate, why: "That is the rule for the inside, where the whole circle is full of field. Out here only the inside of the coil has any.", mistake: "whole-current", work: [`½ × ${num(x / 100)} × ${rate} = ${num((x / 200) * rate)}`] },
            ring ? { value: (volts * 1000) / (2 * Math.PI * (x / 100)), why: "That is the electric field in the ring, in thousandths of a volt per meter. The voltage is this field, added up all the way around.", mistake: "stopped-early", work: [`${num(volts, 4)} / (2π × ${num(x / 100)}) = ${num(volts / (2 * Math.PI * (x / 100)))} V/m`] } : { value: volts, why: "That is the voltage all the way around the circle. For the field share it out over the length of the circle.", mistake: "stopped-early", work: [`π × ${num(R / 100)}² × ${rate} = ${num(volts, 4)} V`] },
          ],
          typed: { unit, hint: `How fast does the flux inside the coil grow? By Faraday's law that is E added up around ${ring ? "the ring" : "a circle through this place"}.` },
          solution: [`Outside the coil B is zero, but A is not. It circles around the coil and grows with the flux inside.`, `The flux is B times the area of the coil. It grows by π × ${num(R / 100)}² × ${rate} = ${num(volts, 4)} each second.`, ring ? `So E, added up around any circle outside, gives ${num(volts, 4)} V.` : `So E, added up around a circle of ${x} cm, gives ${num(volts, 4)} V.`, ring ? `That is ${num(volts * 1000)} millivolts, however large the ring is.` : `The circle is 2π × ${num(x / 100)} = ${num(2 * Math.PI * (x / 100), 4)} m long, so E = ${num(volts, 4)} / ${num(2 * Math.PI * (x / 100), 4)} = ${num(E)} V/m.`],
          sense: "This is a transformer. Its second coil can lie where there is hardly any B, and still it gets its voltage.",
          // Another way: from the change of A, which is B r/2 inside the coil and falls off as 1/r outside.
          proof: () => { const A = (t: number) => (rate * t * (R / 100) / 2) * (R / x), field = slope(A, 1); return ring ? area(() => field, 0, 2 * Math.PI * (x / 100)) * 1000 : field; },
        };
      }
      const s = r.not(-6, 6, [0]), a = r.not(-6, 6, [0]), k = r.not(-7, 7, [0, 1, -1]), E = -s - a, both = r.chance(0.6);
      if (E === 0 && both) return null;
      const now = both ? E : E - k;
      if (now === 0) return null;
      return {
        question: `${thing} the slope of φ along x is ${num(s)} V/m, and A along x changes by ${num(a)} each second. Now ψ = ${num(k)} x t is used for a change: its slope, ${num(k)} t, is added to A. ${both ? `And its rate of change, ${num(k)} x, is taken away from φ.` : "φ is left as it was."} Which electric field along x does the new pair describe?`,
        right: { text: v(now), value: now, why: both ? "This is the change that nothing can notice. What A brings anew, φ takes back." : `Only half of the change was made. The rate of A is now ${num(a + k)}, so E = ${minus(s)} − ${neg(a + k)} = ${num(now)} V/m.` },
        wrong: [
          { text: v(both ? E - k : E), value: both ? E - k : E, why: both ? "You counted what is new in A but not what is new in φ. The two cancel." : "It would have stayed the same if φ had been changed as well. It was not.", mistake: "half-the-bargain", work: both ? [`${minus(s)} − ${neg(a + k)} = ${num(E - k)}`] : [`${minus(s)} − ${neg(a)} = ${num(E)}`] },
          { text: v(E + k), value: E + k, why: both ? "You counted what is new in φ but not what is new in A. The two cancel." : "The new piece of A counts with a minus, as every change of A does.", mistake: both ? "half-the-bargain" : "lost-direction", work: both ? [`${minus(s - k)} − ${neg(a)} = ${num(E + k)}`] : [`${num(E)} + ${neg(k)} = ${num(E + k)}`] },
          { text: v(E - 2 * k), value: E - 2 * k, why: `The two new pieces ${both ? "have opposite signs. Here they were added up as if they pushed the same way" : "were counted twice. Only A was changed, and only once"}.`, mistake: "lost-direction", work: [`${num(E)} − 2 × ${neg(k)} = ${num(E - 2 * k)}`] },
        ],
        solution: [`Before the change: E = ${minus(s)} − ${neg(a)} = ${num(E)} V/m.`, `A gets ${num(k)} t on top, so its rate of change goes from ${num(a)} to ${num(a + k)}.`, both ? `φ gets ${num(-k)} x on top, so its slope goes from ${num(s)} to ${num(s - k)}.` : `φ was not touched, so its slope is still ${num(s)}.`, `After the change: E = ${minus(both ? s - k : s)} − ${neg(a + k)} = ${num(now)} V/m.`],
        sense: both ? "φ and A look quite different now, but every charge moves just as before." : "For a change that nobody notices, both halves are needed.",
        proof: () => { const psi = (x: number, t: number) => k * x * t, phi = (x: number, t: number) => s * x - (both ? slope((q) => psi(x, q), t) : 0), A = (x: number, t: number) => a * t + slope((q) => psi(q, t), x); return -slope((x) => phi(x, 2), 1) - slope((t) => A(1, t), 2); },
      };
    },
  },
];

/** The field of a round, even column of current, in microteslas, R and the distance in meters: added up from thin straight threads. */
function columnField(amps: number, R: number, at: number): number {
  const turns = 4000;
  let sum = 0;
  for (let i = 0; i < turns; i++) {
    const angle = ((i + 0.5) * 2 * Math.PI) / turns, across = at * Math.sin(angle);
    if (Math.abs(across) >= R) continue;
    const middle = -at * Math.cos(angle), half = Math.sqrt(R * R - across * across);
    sum += Math.cos(angle) * (Math.max(0, middle + half) - Math.max(0, middle - half));
  }
  return (0.2 * amps * Math.abs(sum) * 2 * Math.PI) / turns / (Math.PI * R * R);
}

export const coach: LessonCoach = {
  lesson: "maxwells-equations", mistakes, ideas,
  questions: {
    // What did Maxwell add?
    pt6tv8: {
      idea: "changing-field", level: 1, options: [{ mistake: "field-for-its-change" }, { mistake: "mirror-mixed" }, null],
      solution: ["Before Maxwell the laws had two entries for things that go in circles: a changing B makes E, and a current makes B.", "The entry for a changing E was missing. In the gap of a capacitor that is being charged this shows: no charge crosses, and yet there must be magnetic field, because beside the wire there is.", "What is going on in the gap? The electric field grows. So Maxwell wrote: a changing E makes B in circles, just as a current does.", "Only the change counts. In the law stands the rate of change of E, divided by c²."],
      sense: "Set the change to zero, and you are back with the old law for steady currents. So nothing that worked before was lost.",
    },
    // A capacitor has round plates with a radius of 10 cm, and a current of 2 amperes is charging it.
    srrpli: {
      idea: "gap-field", level: 2,
      typed: [
        { value: 8, why: "That would be the field 5 cm from a thin wire. But your circle lies between the plates and holds only a quarter of the changing field.", mistake: "whole-current", work: ["0.2 × 2 / 0.05 = 8"] },
        { value: 0, why: "Real charge does not cross the gap. But the electric field in there grows, and that makes magnetism just as a current does.", mistake: "needs-a-wire", work: ["No current in the gap, so B = 0"] },
        { value: 4, why: "That is the field at the edge, 10 cm out. Halfway to the edge it is half as strong.", mistake: "stopped-early", work: ["0.2 × 2 / 0.1 = 4"] },
        { value: 0.02, why: "The lengths went in as centimeters. One length is left over below the line, so the result is a hundred times too small.", mistake: "powers-slip", work: ["0.2 × 2 × 5 / 10² = 0.02"] },
        { value: 1, why: "The changing field in the circle does go with the square, so it is a quarter. But it is spread along half the way around, and that brings it back to a half.", mistake: "wrong-power", work: ["At the edge 0.2 × 2 / 0.1 = 4", "4 × (5/10)² = 1"] },
      ],
      solution: ["Walk around a circle of 5 cm in the gap. No charge crosses it, but the electric field through it grows.", "The whole gap is worth 2 amperes. The circle is half as wide as the plates, so it holds a quarter of the changing field, worth 0.5 amperes.", "Now the rule for a wire: B = 0.2 × 0.5 / 0.05 = 2 microteslas.", "Or all at once: B = 0.2 I r/R² = 0.2 × 2 × 0.05 / 0.01 = 2."],
      sense: "At the edge it is 4, in the middle 0, and halfway out 2. The Earth's field is about 50, so a plain compass would hardly show it.",
    },
    // A charged metal ball in slightly damp air loses its charge evenly in all directions.
    "1iq0og": {
      idea: "no-axis", level: 2, options: [{ mistake: "every-current-circles" }, null, { mistake: "needs-a-wire" }],
      solution: ["Charge really flows outward, so there is a current in the air.", "But everything looks the same on all sides. Rings of B would lie around some axis, and here no axis is special. An outward B is forbidden by ∇·B = 0. So B can only be zero.", "The law agrees. As charge leaves, the electric field fades, at the rate −j/ε₀.", "In the fourth law that gives −j/(ε₀ c²), and the current gives +j/(ε₀ c²). The sum is zero at each point."],
      sense: "Let the ball leak through one thin wire instead, and there is an axis. Then you do find rings of B around the wire.",
    },
    // Must we add the conservation of charge to that page as a law of its own?
    b2knpc: {
      idea: "charge-adds-up", level: 2, options: [null, { mistake: "laws-are-separate" }, { mistake: "charge-gets-lost" }],
      solution: ["Take the outflow of the fourth law. On the left is the outflow of something that circles, and that is always zero.", "So on the right the outflow of j/ε₀ plus the outflow of the rate of change of E must be zero.", "The first law says that the outflow of E is ρ/ε₀. So the outflow of its rate of change is (rate of change of ρ)/ε₀.", "Together: ∇·j = −(rate of change of ρ). What flows out is just what the charge there loses. That is the conservation of charge."],
      sense: "Without Maxwell's part you would get ∇·j = 0. Then charge could never pile up anywhere, and nobody could rub a balloon.",
    },
    // Behind such a front the electric field is 600 volts per meter.
    "1hzkj0j": {
      idea: "running-front", level: 1,
      typed: [
        { value: 1.8e11, why: "You multiplied by c. In a wave the magnetic number is always the tiny one, so divide.", mistake: "turned-over", work: ["600 × 300,000,000 = 1.8 × 10¹¹"] },
        { value: 0.002, why: "A power of ten slipped. A microtesla is a millionth of a tesla. You counted in thousandths.", mistake: "powers-slip", work: ["600 / 300,000,000 = 0.000002 T", "0.000002 T = 0.002 thousandths"] },
        { value: 600, why: "The two fields have the same energy, but not the same number. Their units are different: E = c B.", mistake: "mirror-mixed", work: ["B = E = 600"] },
        { value: 0.000002, why: "That is right in teslas. The question asks for microteslas, and there are a million of them in a tesla.", mistake: "powers-slip", work: ["600 / 300,000,000 = 0.000002"] },
      ],
      solution: ["At the front Faraday's law gives E = v B, and the front runs at v = c. So E = c B.", "B = 600 / 300,000,000 = 0.000002 T.", "A microtesla is a millionth of a tesla, so that is 2 microteslas."],
      sense: "Keep the pair 300 volts per meter and 1 microtesla in mind. 600 is twice as much, so B is 2.",
    },
    // Two charges of 1 coulomb, 1 meter apart, push each other with 8.99 × 10⁹ newtons.
    gpbmmo: {
      idea: "speed-from-forces", level: 2,
      typed: [
        { value: 8.99e16, why: "That is c², the square of the speed. The root is still missing.", mistake: "stopped-early", work: ["8.99 × 10⁹ / 10⁻⁷ = 8.99 × 10¹⁶"] },
        { value: 29.98, why: "You multiplied the two numbers. Then ε₀ does not drop out. Divide the electric one by the magnetic one.", mistake: "turned-over", work: ["8.99 × 10⁹ × 10⁻⁷ = 899", "√899 = 30.0"] },
        { value: 299800, why: "That is in kilometers per second. The question asks for thousands of them.", mistake: "powers-slip", work: ["2.998 × 10⁸ m/s = 299,800 km/s"] },
      ],
      solution: ["The first number is 1/(4π ε₀), the second 1/(4π ε₀ c²). Divide the first by the second, and everything but c² drops out.", "c² = 8.99 × 10⁹ / 10⁻⁷ = 8.99 × 10¹⁶.", "The root is 2.998 × 10⁸ meters per second.", "A thousand kilometers are a million meters, so that is 299.8 thousand kilometers per second."],
      sense: "It is the speed of light. And light did not come into it anywhere.",
    },
    // Why did Maxwell believe that light is electromagnetic?
    iyj0ta: {
      idea: "speed-from-forces", level: 1, options: [{ mistake: "wrong-reason" }, null, { mistake: "wrong-reason" }],
      solution: ["His equations say that E and B can run through empty space, and at one speed only.", "This speed is made of two pushes that can be measured on a table, one between charges and one between currents. In the 1850s they had been compared: about 311,000 kilometers a second.", "Light had been timed separately: about 315,000.", "Two numbers from two far corners of physics that agree within 2 percent are very hard to explain as chance. So he took light for such a wave."],
      sense: "A test came later. In the late 1880s Hertz made such waves with a circuit and found that they behave like light.",
    },
    // Someone adds to A an arrow that is the same everywhere in space but grows steadily as time goes on.
    zbt34c: {
      idea: "two-parts-of-e", level: 2, options: [{ mistake: "half-the-bargain" }, null, { mistake: "even-field-circles" }],
      solution: ["E = −∇φ − (rate of change of A). φ was left alone, so its part stays as it was.", "The new piece of A grows steadily. So its rate of change is a steady arrow, the same everywhere. E gets minus this arrow on top.", "B is how much A circles around a point. The new arrows are all alike, so around any small loop they cancel. B does not change.", "To keep E as it was, φ would have to get a slope that makes up for it."],
      sense: "Such a field can be made. The inside of a wide capacitor has one just like it, and nobody could tell from the field alone whether φ or A was behind it.",
    },
    // A star shakes its charges, and a year later an electron on a distant planet begins to shake.
    l62afs: {
      idea: "news-takes-time", level: 2, options: [{ mistake: "left-out-time" }, { mistake: "left-out-time" }, null],
      solution: ["Look for time in the laws. Coulomb's law has charges and a distance in it, but no time. ∇·B = 0 holds at each moment and says nothing about the next one.", "Two laws have a rate of change in them: a changing B makes E in circles, and a changing E makes B in circles.", "Together they hand a change on, from each place to the ones around it. Try it with a front, and only one speed fits both laws, c.", "So after a year the news has come one light-year, and just then the electron begins to shake."],
      sense: "It takes both. With only one of the two the chain would end after the first link.",
    },
  },
};
