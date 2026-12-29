import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { an, capital, CHARGE, LIGHT, num as written, PEOPLE, PLANCK, raised, round } from "../write";

/** Four digits in every worked line, so that a sum comes out as it is written. The choices are rounded to three. */
const num = (x: number, digits = 4) => written(x, digits);

const mistakes: Mistake[] = [
  {
    id: "looks-at-electrons", habit: "part", name: "Counted electrons, not free places",
    thinking: "A current is made of moving electrons, so it seems to depend on how many there are, how loosely they're held and how hard you push them. For a wire, that's a good guide.",
    why: [
      "Picture a sliding-tile puzzle with a tile in every spot, even the last one. There are plenty of tiles, they're loose, and you can push as hard as you like. Nothing moves, because no tile has anywhere to go.",
      "In diamond each atom brings four outer electrons, and in sodium only one. Yet sodium conducts and diamond doesn't, because sodium has free places right above its highest electrons.",
    ],
    fix: "First ask how full the highest band is. If it's partly full, you have a metal. If it's completely full, ask how wide the gap above it is.",
    always: "Ask where an electron could go, not how many there are.",
  },
  {
    id: "hole-is-a-thing", habit: "picture", name: "Thought a hole was a thing, or nothing",
    thinking: "A hole in a sock is just a missing piece, and something missing can't move or have a charge. But if a hole does act like a particle, then it seems it must be one, like a proton. The word pulls you both ways.",
    why: [
      "Watch one empty seat in a row at the theater. One after another, people move over one seat to the left, and the empty seat travels to the right. No actual seat has moved, but you can still say where the empty one is and how fast it's going.",
      "The charge is just as real. With all its electrons, the crystal is neutral. Take one away, and there's one positive charge that nothing cancels, wherever the empty place happens to be.",
    ],
    fix: "Read “hole” as shorthand for what all the other electrons in the band do together. It has a charge of +q, it moves the way a positive charge would, and it only exists inside the crystal.",
    always: "A hole is one missing electron, and it acts like +q.",
  },
  {
    id: "letter-is-charge", habit: "names", name: "Thought the letter meant a charge",
    thinking: "The n is short for negative and the p for positive, and a donor really does bring an extra electron. So it sounds as if the whole piece should end up charged.",
    why: [
      "Count both sides of a phosphorus atom. It has one more electron than silicon, but also one more proton. You're adding neutral atoms to a neutral crystal, so the total stays zero.",
      "If every donor did leave an extra charge behind, a cubic centimeter with 10¹⁵ of them would have a field at its surface thousands of times stronger than it takes to make sparks in air. It would shoot lightning at everything around it.",
    ],
    fix: "The letter tells you which charges are free to move. For the total, count the fixed charges of the foreign atoms too.",
    always: "The letter says who's free to move, not what the total charge is.",
  },
  {
    id: "others-stay", habit: "change", name: "Forgot that the other number changes too",
    thinking: "Donors bring electrons, and nobody touched the holes. So it seems fair that only one number should change, and by exactly as much as you put in.",
    why: [
      "Heat still makes new pairs at the old rate. But with a thousand times as many electrons around, a hole meets one a thousand times sooner and disappears. So at any moment there are far fewer holes than before.",
      "Try a small case, with 2 electrons, 2 holes and 3 donors. If you had 5 electrons and still 2 holes, the product would be 10 instead of 4. Pairs would disappear two and a half times as fast as they're made, and that can't last.",
    ],
    fix: "Use both rules together: the charges have to balance, and electrons times holes has to be what it was in the pure crystal.",
    always: "After doping both numbers change, until their product is right again.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Treated an exponent like a straight line",
    thinking: "Twice as much of one thing gives twice as much of the other. Current and voltage in a plain wire do go together like that, and so do most things in daily life.",
    why: [
      "Put 0.06 volts on a diode, and the current is 9 times I₀. Put 0.12 volts on it, and the current isn't 18 times I₀ but 99 times.",
      "The hill is the reason. Boltzmann's law says how many get over it, and there the height is in the exponent, so every 0.06 volts multiplies the number by ten. Something that multiplies at every step soon runs away from something that only adds.",
    ],
    fix: "Look at where the quantity is in the formula. If it's in an exponent, equal steps multiply, so you have to work out the power of e or of ten.",
    always: "In an exponent, equal steps multiply instead of adding.",
  },
  {
    id: "counts-twice", habit: "scaling", name: "Counted an effect the wrong number of times",
    thinking: "You saw that this quantity matters, and you put it in. The hard part is knowing how often it acts: once, twice, or as a square root. Nothing in the wording tells you that.",
    why: [
      "Make the pull in a hydrogen atom 12 times weaker, and two things happen. The electron moves 12 times farther out, and at any given distance the pull is 12 times weaker. So the energy holding it drops by 12 × 12 = 144, while the radius only grows by 12.",
      "It's similar for an electron that wanders at random. Going half as far takes a quarter of the steps, because on a random walk most steps undo each other.",
    ],
    fix: "Follow the quantity through the problem and count the places where it acts. Two places give you a square. And if two equal numbers share a product, each one is its square root.",
    always: "Count the places where it acts before you put it in.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Got a direction backward",
    thinking: "You had the right pieces, and one of them went in backward. That happens easily here, with plus and minus, a hill for one carrier that's a valley for the other, and two ways to connect a battery.",
    why: [
      "Test it with something you're sure of: opposite charges attract. An electron is pulled toward plus and a hole toward minus. If you put the plus of a battery on the p side, it pushes the holes toward the junction, and that's the easy way.",
      "Also ask what your answer would mean. If holes ran against the push of the field, the crystal would be feeding the battery instead of the other way around.",
    ],
    fix: "Draw plus and minus, put in one electron and one hole, and see which way each one is pulled. Everything else follows from that.",
    always: "Draw one electron and one hole, and see where each is pulled.",
  },
  {
    id: "current-is-electrons", habit: "viewpoint", name: "Mixed up the current and its carriers",
    thinking: "We draw a current as an arrow, so it seems natural that whatever carries it moves along that arrow, or that carriers of opposite sign must work against each other.",
    why: [
      "Take two boxes. Carry one plus charge from the left box to the right one, and the right box has gained one. Now carry one minus charge from the right box to the left one instead. The right box has lost a minus, so again it has gained one. It's the same current.",
      "So electrons moving left are a current to the right. In pure silicon both kinds move at once, in opposite directions, and their currents add.",
    ],
    fix: "Keep two arrows apart, one for the current and one for the motion of the carriers. For positive charges they point the same way, and for electrons they're opposite.",
    always: "Minus going left is the same current as plus going right.",
  },
  {
    id: "hill-is-battery", habit: "cause", name: "Thought the hill was a battery",
    thinking: "There's a voltage between the two sides, and a battery is a thing with a voltage between its ends. So it seems this one should drive a current too.",
    why: [
      "A battery uses up chemicals to pay for every charge it moves. In a junction that's just sitting there, nothing gets used up. If it could light a lamp, it would do it forever, for free.",
      "What's easy to miss is the rest of the loop. There are steps in the voltage where the wire touches the crystal, too. Go all the way around, up and down every step, and you're back at the height where you started.",
    ],
    fix: "Add up all the steps around the whole loop. In the dark and at one temperature, they cancel. It takes a battery, light or a temperature difference to change that.",
    always: "Go once around the loop. In balance, all the steps cancel.",
  },
  {
    id: "makes-energy", habit: "cause", name: "Thought it makes its own power",
    thinking: "Something small goes in and something big comes out. So it looks as if the device made more out of less, or had its own supply stored inside.",
    why: [
      "Turn on a faucet with one finger. The water that comes out can knock over a bucket, but your finger didn't give it that energy. The pressure in the pipe did, and your finger only opened the way.",
      "Disconnect an amplifier from its power supply, and even the strongest signal at the base gets nothing out of it. The large current comes from the supply. The small one decides how much of it gets through.",
    ],
    fix: "Ask two questions: what sets how much flows, and what pays for it? In a transistor, those are two different things.",
    always: "Ask who pays for the energy. It's the power supply.",
  },
  {
    id: "pooled-photons", habit: "adding", name: "Added the photons together",
    thinking: "Bright light brings a lot of energy. So you treated it like water from a faucet, something you can collect and then divide into portions of any size.",
    why: [
      "Think of a vending machine that sells a drink for one coin and gives no change. If a coin is too small it falls through, no matter how many of them you have. If it's worth too much, you get one drink and lose the change.",
      "Infrared light of 1,500 nm goes right through silicon, even from a strong laser, while a faint blue lamp frees electrons immediately. Brightness doesn't decide it. What matters is the energy of a single photon.",
    ],
    fix: "Take one photon by itself. If it has more energy than the gap, it makes one pair, never two. If it has less, it makes none. Then count the photons.",
    always: "One photon, one pair at most, and no change given.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "One piece of the question stood out, and you worked with that. Another piece was easy to miss, because it's small or does its job quietly in the background.",
    why: [
      "The diode formula is a good example. Without the −1, which stands for the holes rolling down, a diode at zero volts would carry a current I₀ with nothing to drive it.",
      "Almost everything in this lesson comes in pairs: electrons and holes, climbers and rollers, donors and acceptors, two spins for each wave, a weaker force and a lighter electron.",
    ],
    fix: "Before you calculate, write down the partner of everything you use. Then decide whether it matters here.",
    always: "Things come in pairs here, so look for the partner.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost track of a unit",
    thinking: "You used the numbers the way the question gives them. But some of them were in millimeters, thousandths or cubic centimeters, and the units have to match before the answer comes out right.",
    why: [
      "A cubic meter isn't a hundred cubic centimeters. It's 100 × 100 × 100 of them, which is a million. So one slip like that shifts the answer by six places.",
      "Compare the size with something you know. A sensor gives thousandths of a volt, not hundreds of volts, and a foreign atom holds its extra electron with hundredths of an electronvolt.",
    ],
    fix: "Start by writing everything in meters, amperes, volts and tesla. Calculate only after that, and convert the result at the end.",
    always: "First line: everything in meters, amperes and volts.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but one ended up on top of the fraction instead of the bottom, or you multiplied instead of dividing, or you took a difference one step too early. Formulas flip over easily when you're in a hurry.",
    why: [
      "Try an extreme case. Make one number a hundred times larger and ask what should happen. A longer wave should mean a weaker photon, and more carriers should mean a smaller sideways voltage. If your formula says the opposite, it's upside down.",
      "It also helps to know one example by heart. Green light of 500 nm has about 2.5 eV in each photon, and red light of 700 nm has less, about 1.8.",
    ],
    fix: "Say the formula in words before you use it. If this gets bigger, should that get bigger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step too early",
    thinking: "What you found is true, and you need it. But it's a number from the middle of the problem, and because it took some work, it feels like the end.",
    why: [
      "Units give it away. A field in volts per meter isn't a voltage yet, and a share in percent isn't a gain yet.",
      "Or put your number back into the story. If 99.5 percent of the electrons get across, the current isn't amplified 99.5 times, and it isn't amplified 0.995 times either. For every 0.5 that are lost, 99.5 arrive, and that's 199 to 1.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again and compare.",
    always: "Say what your number is, then reread the last sentence.",
  },
  {
    id: "only-the-average", habit: "limits", name: "Looked only at the average",
    thinking: "The energy of heat is so much smaller than the gap or the hill that it seems nothing could ever get over, just as you can't jump over a house.",
    why: [
      "The energy k T is only typical. Once in a while an electron gets a long run of lucky kicks. In silicon only one atom in millions of millions has lost an electron that way, but a cubic centimeter has so many atoms that ten thousand million electrons are free at every moment.",
      "You've seen this with a puddle. It dries up at 20 °C, far below boiling, because there are always a few molecules fast enough to leave.",
    ],
    fix: "Work out the share that has enough energy, e^(−cost/(k T)), and multiply it by the huge number of tries.",
    always: "Rare isn't never. Multiply the small share by the large crowd.",
  },
];

/** The energy of heat at 300 K in eV, and the volts for each factor of ten, as the lesson uses them. */
const KT = 0.0259, TEN = 0.0595, K_EV = 8.617e-5;

/** "10⁸" as "1 × 10⁸", so that nobody reads it as a 10. */
const asFactor = (n: number) => num(n, 3).replace(/^(−?)10(?=[⁻⁰¹²³⁴-⁹])/, "$11 × 10");
/** Now and then the same problem with choices instead of a box to type in. The right one is not always in the middle. */
const asked = (r: Random, made: Made, share = 0.4): Made => {
  if (!made.typed || made.typed.unit.startsWith("× 10") || !r.chance(share)) return made;
  const { typed: { unit }, ...rest } = made, text = (v: Value) => `${asFactor(v as number)}${unit === "%" ? "%" : unit ? ` ${Math.abs((v as number) - 1) < 1e-9 ? unit.replace(/^(electron|hole|atom|thousandth)s\b/, "$1") : unit}` : ""}`;
  const fair = usable(made), low = r.shuffle(fair.filter((w) => w.value < made.right.value)), high = r.shuffle(fair.filter((w) => w.value > made.right.value));
  if (!low.length || !high.length) return made;
  // First the place of the right one, then how many choices there are around it.
  const below = r.pick([0, 1, 2, 3].filter((n) => n <= low.length && n + high.length >= 2)), above = r.pick([0, 1, 2, 3].filter((n) => n <= high.length && n + below >= 2 && n + below <= 3));
  return { ...rest, right: { ...made.right, text: text(made.right.value) }, wrong: [...low.slice(0, below), ...high.slice(0, above)].map((w) => ({ ...w, text: text(w.value) })) };
};
/** 5 × 10¹⁵, for numbers of atoms in a volume. */
const pow = (first: number, power: number) => `${first === 1 ? "" : `${num(first)} × `}10${raised(power)}`;

/** The same in brackets, unless it is a plain power of ten. */
const par = (first: number, power: number) => (first === 1 ? pow(first, power) : `(${pow(first, power)})`);

const fullOrFree: Idea = {
  id: "full-or-free", name: "Full bands, and a place that is free", concept: true,
  spot: "The question asks why something conducts or doesn't, what a hole is, how it moves, or how heat and light change the number of charges that can move.",
  teach: [
    "Take one of those sliding puzzles, a flat frame with fifteen loose tiles and one empty spot. Now put a tile into the last spot too. The tiles are as loose as before, but nothing you do can move them. That's a full band. Its electrons aren't stuck, they just have nowhere to go.",
    "In a crystal, the places are waves instead of spots in a frame. For each wave going right, there's one going left just as fast. If all of them are taken, the two halves cancel, and no push can change that. If the band is half full, there are free places right next to the highest electrons, so a small push gets more of them going one way than the other. That's a metal.",
    "Now take out one tile, and the puzzle moves again. Fifteen tiles do the moving, but it's easier to follow the one empty spot, which always goes the opposite way. Electrons are pulled toward plus, so the empty place wanders toward minus, just like a positive charge. And since the crystal is missing an electron, it has one plus too many there. That's a hole, with charge +q.",
    "To make a hole, an electron has to be lifted across the gap by heat or light, or taken by a foreign atom. With heat it's a matter of luck: practically never for a gap of 5.5 eV, but often enough to be useful for 1.1 eV.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "Leave the link at 1 eV. Set the wave number to 1 and read off the speed, then set it to −1. Now imagine an electron in every place from the left end to the right end. What do all those speeds add up to? Finally, go to 3.1 and look at the mass.",
    saw: "At 1 the electron moves at 767 km/s, and at −1 it moves at −767 km/s. Every place has a partner like that, so a full band carries no current. Near the edge, at 3.1, the mass is −0.4. Take away an electron there, and what's left behaves like a positive charge with an ordinary mass of +0.4.",
  },
  plan: [
    "How full is the highest band? Count two places per atom in each band.",
    "If it's partly full, it's a metal. If it's completely full, compare the gap with what heat or light can give.",
    "Count both kinds of charge, the lifted electrons and the holes they left behind.",
    "For a hole, think of a positive charge with a positive mass that sits at the top of the band.",
  ],
  say: {
    ask: "A friend says: \"Diamond doesn't conduct because its electrons are stuck, and a hole is just empty, so it can't carry anything.\" What do you say?",
    points: ["In diamond the electrons travel through the whole crystal, but every place in the band is taken", "As many go left as right, and no push can change that", "With one electron missing, the balance is broken", "What's left moves and acts like one positive charge"],
    model: "The electrons in diamond aren't stuck. They travel through the crystal as waves, as many to the left as to the right. But every place is taken, so a push can't change the balance, and there's no current. If you take one electron out, the balance is broken, and the others can move into the empty place one after another. From the outside, that looks exactly like one positive charge wandering through the crystal.",
  },
  step: "No free seat",
  before: { lesson: "crystal-electrons", what: "how the energy levels of atoms spread into bands, what the wave number k is, and why the mass can be negative near the top" },
  make: fromCases({
    1: [
      (r) => {
        const [what, gap] = r.pick([["diamond", "5.5"], ["sapphire", "about 9"], ["quartz", "about 9"], ["table salt", "about 8.5"], ["frozen argon", "about 14"]] as const);
        return {
          question: `A crystal of ${what} is full of electrons. The next empty band is ${gap} eV above the highest filled one. You connect a battery to the crystal. Why is there practically no current?`,
          right: ["Every place in the highest filled band is taken", "For a current, some electrons would have to switch from left-moving waves to right-moving ones. None of those places are free, and the next free ones are far above."],
          wrong: [["Its electrons are stuck to their atoms and can't move", "They travel through the whole crystal as waves, half of them to the left and half to the right. What they don't have is free places.", "looks-at-electrons"], ["It has far too few electrons", "It has plenty. Sodium has fewer outer electrons per atom, and it conducts well.", "looks-at-electrons"]],
          solution: ["Ask how full the bands are. Here one is completely full, and the next one is empty.", "In a full band, as many electrons move left as right, so the current is zero.", `A push can't change that, because all the places are taken. And ${gap} eV is far more than heat or a battery gives to a single electron.`],
          sense: "At room temperature, heat has only about 0.026 eV to offer. The gap is hundreds of times as large.",
          because: "If you shine light on it with photons that carry more than the gap, it does conduct a little. So the electrons were able to move all along.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "sodium", "silver", "gold", "potassium"]);
        return {
          question: `In ${metal} each atom gives one loose electron to a band. A piece with N atoms has N waves in that band. How full is the band, and what does that mean?`,
          right: ["Half full, so it conducts", "Each wave holds two electrons, one for each direction of spin. So there are 2N places for N electrons."],
          wrong: [["Completely full, so it doesn't conduct", "You put one electron in each wave. A wave holds two, with opposite spins.", "one-part-only"], ["Half full, so it conducts half as well as a full band would", "A full band doesn't conduct at all. It's the free places right above the electrons that make a current possible.", "looks-at-electrons"]],
          solution: ["N atoms give N waves in the band, and each wave has room for two electrons of opposite spin.", "So there are 2N places, and only N electrons to fill them.", "That makes the band half full. There are free places right above the highest electrons, so even the smallest push can shift the whole crowd to one side."],
          sense: `That fits, because ${metal} is a metal and conducts very well.`,
          because: `If the band were full, ${metal} would be an insulator like diamond, and anyone with a battery and a lamp can check that it isn't.`,
        };
      },
      (r) => {
        const crystal = r.pick(["silicon", "germanium", "gallium arsenide"]), cause = r.pick(["A photon", "A lucky run of kicks from the heat"]);
        return {
          question: `${cause} lifts an electron out of the full band of ${crystal}, and the electron wanders off. Seen from the outside, what did it leave behind?`,
          right: ["A place that acts like one positive charge", "The crystal was neutral. Without this electron, there's one positive charge that nothing cancels."],
          wrong: [["Nothing that could have a charge, since nothing is there", "If you take one minus charge out of a neutral crystal, there's a plus left over. That doesn't take a new particle.", "hole-is-a-thing"], ["A place that acts like one negative charge", "The minus is what went away. What's left over is plus.", "lost-direction"], ["A proton that can now move around", "The protons stay in their nuclei. It's the empty place that moves, as electrons next to it step in.", "hole-is-a-thing"]],
          solution: ["Before, the positive charges of the nuclei balanced the negative charges of all the electrons.", "Then one electron, −q, went away. That leaves a total of −(−q) = +q.", "The next electron can step into the empty place, so that place wanders, and the plus wanders with it."],
          sense: "Taking away a minus leaves you with a plus, just as losing a debt makes you richer.",
          because: "If the lifted electron comes back, everything is neutral again. So until then, the empty place must have had exactly the opposite charge of the electron.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), crystal = r.pick(["germanium", "silicon doped with boron", "p-type gallium arsenide"]);
        return {
          question: `A piece of ${crystal} is between two charged plates, with the positive plate on the ${back} and the negative plate on the ${way}. Which way do the holes at the top of its band drift?`,
          right: [`To the ${way}, toward the negative plate`, "A hole acts like a positive charge with an ordinary mass, and plus is pulled toward minus."],
          wrong: [[`To the ${back}, toward the positive plate`, "That's where electrons are pulled. As the electrons in the band step toward plus, the empty place goes the other way.", "lost-direction"], ["Nowhere, because a field can't push an empty place", "The field pushes all the other electrons in the band. They step over one after another, and that makes the empty place wander.", "hole-is-a-thing"]],
          solution: [`The electrons in the band are pulled toward the positive plate, to the ${back}.`, `Each time an electron steps to the ${back}, the empty place moves to the ${way}.`, `So the hole drifts to the ${way}, just as a positive charge would.`],
          sense: "Opposite charges attract, so plus should go toward minus, and it does.",
          because: "A field has to give energy to the charges it moves, and a positive charge only gains energy on its way toward the negative plate.",
        };
      },
      (r) => {
        const [a, b, c] = r.shuffle(["A", "B", "C"]), share = r.pick(["a third", "half", "a quarter", "two thirds"]), wide = r.pick([3, 4, 5, 6]), narrow = r.pick([0.4, 0.5, 0.7]);
        return {
          question: `Three crystals are kept close to absolute zero. In ${a} the highest band with electrons is ${share === "half" ? "half full" : `${share} full`}. In ${b} it's completely full, with a gap of ${wide} eV above it. In ${c} it's completely full, with a gap of ${narrow} eV. Which of them conduct?`,
          right: [`Only ${a}`, "It's the only one with free places right above its highest electrons. The other two would need heat or light to lift an electron, and there isn't any."],
          wrong: [[[a, c].toSorted().join(" and "), `The gap of ${c} is small, and at room temperature heat would help. But close to absolute zero there's hardly any heat to lift an electron.`, "one-part-only"], [`${[b, c].toSorted().join(" and ")}, because their bands hold the most electrons`, "A full band holds the most electrons and carries no current. What matters is free places.", "looks-at-electrons"]],
          solution: ["A partly filled band has free places right above its electrons, so it conducts, warm or cold.", "In a full band nothing can switch over, so electrons have to cross the gap first.", `Near absolute zero nothing lifts them, no matter how small the gap is. So ${[b, c].toSorted().join(" and ")} are insulators there, and only ${a} conducts.`],
          sense: "Pure silicon and germanium really do become insulators when you cool them far enough. Metals don't.",
          because: `Warm all three up slowly. ${capital(`${c} starts to conduct first, and ${b} hardly ever does`)}. So both have to wait for something that ${a} doesn't need.`,
        };
      },
      (r) => {
        const crystal = r.pick(["silicon", "germanium", "gallium nitride", "gallium arsenide"]);
        return {
          question: `In ${crystal} a free electron wanders into a hole. What's different afterward?`,
          right: ["One free electron and one hole are gone, and energy is set free", "The energy is about as much as the gap, because the electron fell from the upper band into the empty place in the lower one. Both could carry current before, and neither can now."],
          wrong: [["The two have formed a new neutral atom, which wanders on", "Nothing new was made. An electron dropped back into a place that was empty.", "hole-is-a-thing"], ["Nothing, because the electron was in the crystal before and still is", "It's still there, but now it's in a full band, where it can't carry a current. And it gave up the energy of the gap.", "one-part-only"]],
          solution: ["The free electron was in the upper band, and the hole was an empty place in the lower one.", "The electron falls into that place. Now the lower band is full again there, and the upper band has one electron less.", "So one of each kind is gone, and the energy of the gap is set free as heat or light."],
          sense: "It's the lifting of an electron, run backward, so the energy it cost comes back.",
          because: "One had a charge of −q and the other +q, which adds up to zero. So both can disappear without any charge being lost.",
        };
      },
      (r) => {
        const [crystal, count] = r.pick([["silicon", "10 thousand million"], ["germanium", "24 million million"], ["gallium arsenide", "2 million"]] as const);
        return {
          question: `In pure ${crystal} at room temperature, heat has freed about ${count} electrons in each cubic centimeter. How many holes are there?`,
          right: ["Just as many as free electrons", "Each electron that was lifted left its place empty. In a pure crystal they only come in pairs."],
          wrong: [["None, because nobody added any boron", "Boron makes holes without making free electrons, but heat makes both at once.", "one-part-only"], ["Hardly any, because holes are flaws in a crystal", "A hole isn't a flaw. It's the place that a lifted electron left behind.", "hole-is-a-thing"]],
          solution: ["In a pure crystal, the electrons in the upper band can only come from the full band below.", "Each one that goes up leaves one empty place behind.", `So there are as many holes as free electrons, ${count} in each cubic centimeter.`],
          sense: "Otherwise the crystal would be charged, and it isn't.",
          because: "Free electrons are negative and holes are positive. Nothing else in a pure crystal could make up a difference, so there must be equally many of each.",
        };
      },
    ],
    2: [
      (r) => {
        const what = r.pick(["diamond", "quartz", "sapphire", "table salt"]);
        return {
          question: `A field pushes on all the electrons in the full band of ${what}, and the wave number k of each one grows. Yet there's still no current. How can both be true?`,
          right: ["Each takes the place that the next one is just leaving", "So the same places stay filled, and an electron that goes past the edge of the band shows up again at the other end. The set of filled places never changes, so the current stays zero."],
          wrong: [["The atoms hold the electrons back, so k doesn't really grow", "It does grow, and at the same rate for all of them. But when everybody moves up by one, the row looks the same as before.", "looks-at-electrons"], ["The push is too weak, and with a few more volts they would start to flow", "A stronger push only moves them faster through the same ring of places, and all of those stay taken.", "looks-at-electrons"]],
          solution: ["A push makes every k grow at the same rate.", "So each electron moves into the place its neighbor is just leaving. At the edge, kb = π and kb = −π are the same wave, so whatever leaves there comes back at the other end.", "At any later time all the places are filled, just as before, and the left-moving and right-moving electrons still cancel."],
          sense: "Think of a full merry-go-round. It turns, and there's still somebody on every seat.",
          because: "Write down all the angles kb from −π to π, add the same small amount to each, and move the ones beyond π back by 2π. You get the same list again.",
        };
      },
      (r) => {
        const metal = r.pick(["Magnesium", "Calcium", "Beryllium", "Zinc"]);
        return {
          question: `${metal} has two loose electrons per atom, just enough to fill a band completely. Yet it's a metal. Why?`,
          right: ["The next band overlaps this one, so some electrons spill over", "The next band starts below the top of this one. That leaves both of them partly filled, with free places right above their highest electrons."],
          wrong: [["Two electrons per atom carry twice the current of one", "Two per atom would fill one band exactly, and a full band carries no current. It's the overlap that makes this a metal.", "looks-at-electrons"], ["Heat lifts electrons across its gap, as in silicon", "There's no gap to cross here. It conducts even at the lowest temperatures, in fact better than when it's warm.", "one-part-only"]],
          solution: ["N atoms have 2N loose electrons, and one band has 2N places, so they would fill it exactly.", "But electrons go wherever the energy is lowest, and here the bottom of the next band is lower than the top of the first.", "So the highest electrons spill over into the next band. That leaves two partly filled bands, and both conduct."],
          sense: "Counting electrons only settles the question if the bands don't overlap.",
          because: `If there were a gap above a full band, ${metal.toLowerCase()} would stop conducting in the cold. Instead, that's where it conducts best.`,
        };
      },
      (r) => {
        const plus = r.chance(0.5), who = r.pick(PEOPLE), [good, bad] = plus ? ["p-type", "n-type"] : ["n-type", "p-type"], thing = r.pick(["a wafer of silicon", "a piece of germanium", "a chip of silicon with unknown foreign atoms"]);
        return {
          question: `${who} touches ${thing} with a hot needle and, next to it, a cold one. A voltmeter shows that the cold spot has become ${plus ? "positive" : "negative"}. What kind of crystal is it?`,
          right: [`${capital(good)}, because its ${plus ? "holes" : "electrons"} wander from the hot spot to the cold one`, `The free charges at the hot spot move faster, so more of them go to the cold spot than back. They bring their own sign with them, and here that's ${plus ? "plus" : "minus"}.`],
          wrong: [[`${capital(bad)}, because its ${plus ? "electrons" : "holes"} have left the cold spot`, "The faster charges are at the hot spot, so overall they leave it and collect at the cold one.", "lost-direction"], ["You can't tell, because in both kinds the charges wander to the cold spot", "They do in both. But in one kind they bring plus and in the other minus, and that's what the voltmeter shows.", "one-part-only"]],
          solution: ["Free charges at the hot needle move faster, so more of them wander to the cold needle than back.", `The cold spot takes on their sign. It's ${plus ? "positive, so they must be holes" : "negative, so they must be electrons"}.`, `A crystal in which most of the free charges are ${plus ? "holes" : "electrons"} is ${good}.`],
          sense: "People really use this test in the lab. All it takes is a soldering iron and a voltmeter.",
          because: `Think it through backward: in ${bad === "n-type" ? "an n-type" : "a p-type"} crystal, the charges collecting at the cold spot would be ${plus ? "electrons" : "holes"}, and the voltmeter would show the opposite sign.`,
        };
      },
      (r) => {
        const deep = r.pick([0.2, 0.3, 0.4, 0.6, 0.8]), crystal = r.pick(["silicon", "germanium", "gallium arsenide"]);
        return {
          question: `A photon knocks an electron out of the lower band of ${crystal}, from a place ${deep} eV below the top of that band. What happens to the hole?`,
          right: ["It moves to the top of the band, and its extra energy turns into heat", "Electrons from higher places drop into it one after another, until the empty place is at the top."],
          wrong: [["It sinks to the bottom of the band, where the energy is lowest", "The electrons are what sinks, and that makes the empty place rise. For a hole, the energy picture is upside down.", "lost-direction"], ["It stays where it is, because an empty place has no energy to lose", `It does have some. The band as a whole has ${deep} eV more than it would with the hole at the top, and it gets rid of that.`, "hole-is-a-thing"]],
          solution: ["The band still has many electrons above the empty place.", "One of them drops into it and leaves its own place empty, a little higher up. Then the next one drops.", `So the hole climbs to the top. Altogether the electrons have lost ${deep} eV, and that turns into heat.`],
          sense: "A bubble in water does the same. The water sinks, and the bubble rises.",
          because: "All these electrons together have the least energy when the one free place is the most expensive one, and that's at the top.",
        };
      },
      (r) => {
        const semi = r.pick(["pure silicon", "pure germanium"]), metal = r.pick(["copper", "silver", "aluminum", "gold"]), T = r.pick([10, 20, 30, 50]);
        return {
          question: `You warm a piece of ${semi} and a wire of ${metal} by ${T} degrees. How does that change how well they conduct?`,
          right: [`The ${semi.slice(5)} much better, the ${metal} a little worse`, `Heat frees many more pairs in the ${semi.slice(5)}. In the ${metal} the number of free charges stays the same, and the jiggling atoms get in their way more often.`],
          wrong: [["Both conduct better, because heat frees electrons", `The loose electrons of ${metal} are free from the start, even close to absolute zero. Heat can't add any.`, "looks-at-electrons"], ["Both conduct worse, because the atoms jiggle more", `They do jiggle more, in both. But in the ${semi.slice(5)} the number of pairs grows so much that it easily wins.`, "one-part-only"]],
          solution: ["How well something conducts depends on two things: how many charges are free, and how often they get knocked off course.", `In ${metal} the atoms fix the number. Warming it only makes the electrons collide more often, so it conducts worse.`, `In ${semi} the number itself comes from heat and grows very fast. In silicon it about doubles for every 10 degrees. So it conducts better.`],
          sense: "This is a quick way to tell a metal from a semiconductor: warm it up and measure.",
          because: "Cool both of them way down instead. The metal gets better and better, while the pure crystal ends up as an insulator.",
        };
      },
      (r) => {
        const v = r.pick([100, 200, 300, 400, 500]), [way, back] = r.pick([["right", "left"], ["left", "right"]] as const);
        return {
          question: `A band is full except for one place. The empty wave is one that moves to the ${way} at ${v} km/s. What current does the whole band carry?`,
          right: [`That of one positive charge moving to the ${way} at ${v} km/s`, `The full band carries no current. Take out −q moving to the ${way}, and what's left is the same as +q moving to the ${way}.`],
          wrong: [[`That of one positive charge moving to the ${back} at ${v} km/s`, `You flipped one sign too many. A missing minus going to the ${way} is a plus going to the ${way}.`, "lost-direction"], ["None, because the place is empty", "The place is empty, but all the others are taken, and their currents no longer cancel.", "hole-is-a-thing"]],
          solution: ["The full band carries zero, so the missing electron and all the others add up to nothing.", `The missing electron would have carried −q × ${v} km/s to the ${way}.`, `So all the others together carry the opposite: +q × ${v} km/s to the ${way}.`, `That's exactly what one positive charge would carry if it moved to the ${way} at this speed.`],
          sense: "The hole has the same speed as the empty wave, in the same direction and not the opposite one.",
          because: "Put the electron back, and the total has to be zero again. A plus and a minus moving side by side do carry no current together.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `Electrons can be pulled out of a hot wire and shot through empty space as a beam. ${who} wants to make a beam of holes the same way. Will it work?`,
          right: ["No, a hole exists only in a nearly full band", "It's shorthand for what all the other electrons there do together. In empty space there's no band and no crowd, so there's nothing for an electron to be missing from."],
          wrong: [["Yes, because a hole has a charge and a mass like any particle", "Inside the crystal it acts as if it did. But that comes from the crowd of electrons around it, and the crowd stays behind.", "hole-is-a-thing"], ["Yes, but the beam bends the other way in a magnet", "Inside a crystal, holes do show the opposite sign in a magnetic field. But they can't leave the crystal at all.", "hole-is-a-thing"]],
          solution: ["A hole is a place in a band where an electron is missing.", "Outside the crystal there's no band. Nothing is missing there, because nothing is supposed to be there.", "What you can pull out of a crystal is electrons or whole atoms."],
          sense: "A bubble can't leave the water and fly on as a bubble of nothing.",
          because: "When positive charges do leave a crystal, they turn out to be whole atoms missing an electron, thousands of times heavier than a hole seems to be.",
        };
      },
      (r) => {
        const [what, use] = r.pick([["pure silicon", "as in the chip of a camera"], ["cadmium sulfide", "as in the sensor of a street lamp"], ["pure germanium", "as in a detector for infrared light"]] as const);
        return {
          question: `In the dark, ${what} hardly conducts. Then light falls on it, with photons that carry more than its gap, ${use}. Now it conducts much better. Which charges carry the current?`,
          right: ["The lifted electrons and the holes they left, both", "Each photon makes two charges that can move, one in each band."],
          wrong: [["Only the lifted electrons", "They do carry part of it. But the band they came from has empty places now, so it carries current too.", "one-part-only"], ["All the electrons in the crystal, because light has shaken them loose", "Nearly all of them are still in the full band, where they cancel each other out. Only what the photons changed makes a difference.", "looks-at-electrons"]],
          solution: ["A photon lifts an electron into the upper band. There it has free places all around it and can carry a current.", "Its old place is now empty, which makes a hole in the lower band, and that can carry a current as well.", "In a field, the electron goes toward plus and the hole toward minus, and the two currents add."],
          sense: "Turn off the light, and electrons fall back into the holes. Soon it's nearly an insulator again.",
          because: "Every photon that's absorbed changes both bands at once, with one more electron above and one fewer below. And a band conducts when it's neither full nor empty.",
        };
      },
      (r) => {
        const [crystal, gap, times] = r.pick([["germanium", 0.67, 26], ["silicon", 1.12, 43], ["gallium arsenide", 1.42, 55]] as const);
        return {
          question: `The gap of ${crystal} is ${gap} eV. The typical energy of heat at room temperature is about 0.026 eV, ${times} times less. Are there any electrons in its upper band?`,
          right: ["Yes, a very few, lifted by a lucky run of kicks", "The chance is tiny, but it isn't zero, and the crowd is enormous."],
          wrong: [["No, because heat brings much too little for such a gap", "Typically it does. But some electrons get far more than that, just as some water molecules leave a puddle long before it boils.", "only-the-average"], [`Yes, about one electron in ${times}`, "The chance doesn't drop in proportion to the cost. The cost is in an exponent, so the chance is many millions of times smaller than that.", "grows-evenly"]],
          solution: [`A typical electron can't pay ${gap} eV out of heat.`, "But the kicks are handed out by chance. Boltzmann's law says that a very small share of the electrons gets enough of them in a row.", "A cubic centimeter holds more than 10²² atoms. Even a tiny share of that is a large number of free electrons."],
          sense: crystal === "silicon" ? "In silicon it's one for every 5 million million atoms. That makes 10 thousand million in a cubic centimeter." : "It's enough that you can measure a current even in the purest crystal.",
          because: "Measure the pure crystal. It does conduct a little, and it gets better with every few degrees. So heat must be lifting some of the electrons.",
        };
      },
    ],
    3: [
      (r) => {
        const metal = r.pick(["zinc", "cadmium", "beryllium"]);
        return {
          question: `In ${metal}, a magnetic field pushes the carriers of the current to one edge, and that edge becomes positive. But only electrons can move in a metal. How can that be?`,
          right: ["A band is nearly full, and its holes carry most of the current", "The electrons do the moving, but the band as a whole acts like a few positive charges."],
          wrong: [["The nuclei of the atoms drift along with the current", "Then metal would travel from one end of a wire to the other. Nobody has ever seen that.", "hole-is-a-thing"], ["Its electrons move along with the current and not against it", "A negative charge moving along with the current would be a current the other way. We draw the arrow of a current the way plus would go.", "current-is-electrons"]],
          solution: [`In ${metal} two bands overlap. One is nearly full, and the next has only a few electrons.`, "The easiest way to describe the nearly full one is by its holes, which act like positive charges with an ordinary mass.", "If they do more of the conducting than the electrons in the other band, the edge becomes positive."],
          sense: "If a current were just a stream of little negative balls, you couldn't explain this. It was a puzzle until people understood bands.",
          because: "An electron near the top of a band has a negative effective mass, so a push bends its path the wrong way. That's just what a positive charge with a positive mass would do.",
        };
      },
      (r) => {
        const n = r.int(1, 8), full = Math.floor(n / 2), odd = n % 2 === 1, bands = (k: number) => (k === 1 ? "the lowest band is" : `the lowest ${k} bands are`);
        return {
          question: `In a row of identical atoms, each atom gives ${n === 1 ? "1 outer electron" : `${n} outer electrons`} to the bands. The bands don't overlap. Is it a metal or an insulator?`,
          right: odd ? [full ? `A metal: ${bands(full)} full, and the next is half full` : "A metal: the lowest band is half full", "Each band takes two electrons per atom, so an odd number always leaves a half-full band."] : [`An insulator: ${bands(full)} full, and the rest are empty`, "Each band takes two electrons per atom, so an even number fills whole bands exactly."],
          wrong: odd
            ? [[`An insulator: ${bands(n)} full, and the rest are empty`, "You put one electron in each wave. A wave holds two, with opposite spins.", "one-part-only"], ["An insulator, because one electron of each atom has no partner", "It doesn't need a partner. The one left over goes into a band with free places, and that's exactly why it can carry a current.", "looks-at-electrons"]]
            : [[`A metal, because ${n === 2 ? "two" : n} loose electrons from each atom are plenty`, "It doesn't matter how many there are. They fill whole bands completely, and then nothing can change.", "looks-at-electrons"], [`An insulator: ${bands(n)} full, and the rest are empty`, "You put one electron in each wave. A wave holds two, with opposite spins, so it only takes half as many bands.", "one-part-only"]],
          solution: ["N atoms give N waves in each band, and each wave holds two electrons. So a band has two places per atom.", odd ? (full ? `Of the ${n} electrons from each atom, ${2 * full} fill ${full === 1 ? "one band" : `${full} bands`} completely. That leaves one per atom, which fills half of the next band.` : "One electron per atom fills half of those places.") : `${n} electrons per atom fill ${full === 1 ? "one band" : `${full} bands`} completely, and nothing is left over.`, odd ? "In a half-full band there are free places right above the highest electrons. So it's a metal." : "Every band is either full or empty. So there can't be a current unless heat or light lifts electrons across the gap."],
          sense: odd ? "Copper with one loose electron and aluminum with three are both metals, so it fits." : "In a real crystal the bands may overlap, as in magnesium. That's why the question says they don't.",
          because: "Seat the electrons atom by atom. The first two from each atom go into the first band, the next two into the second, and so on, until there are none left.",
        };
      },
      (r) => {
        const swap = r.chance(0.5), use = r.pick(["a small lamp", "a radio transmitter", "a sensor on a space probe", "a little fan"]);
        return {
          question: `A rod of n-type silicon and a rod of p-type silicon are joined at their hot ends. ${capital(use)} is connected between the two cold ends. ${swap ? "Which way does the current go through the device?" : "Which cold end is the plus pole?"}`,
          right: swap ? ["From the cold end of the p-type rod to that of the n-type rod", "Holes collect at the cold end of the p-type rod and make it positive. Electrons collect at the other one and make it negative."] : ["That of the p-type rod", "Its holes wander from the hot end to the cold end and make it positive. In the other rod electrons do the same and make it negative."],
          wrong: [
            swap ? ["From the cold end of the n-type rod to that of the p-type rod", "Electrons have collected at the cold end of the n-type rod, so that's the minus pole. Outside, the current goes from plus to minus.", "lost-direction"] : ["That of the n-type rod", "Electrons collect there, because they move faster at the hot end. That makes it the minus pole.", "lost-direction"],
            [swap ? "There's no current, because the two rods work against each other" : "Neither, because in both rods the charges collect at the cold end", "In both rods the charges wander to the cold end. But they have opposite signs, so the two voltages add.", "current-is-electrons"],
          ],
          solution: ["In both rods the free charges at the hot end move faster, so more of them go to the cold end than back.", "In the n-type rod they're electrons, so its cold end becomes negative. In the p-type rod they're holes, so its cold end becomes positive.", swap ? "Outside, the current goes from plus to minus, so from the p-type rod through the device to the n-type rod." : "So the pair is like a battery, with its plus pole at the cold end of the p-type rod."],
          sense: "The two Voyager space probes have run on pairs like this since 1977, with a lump of plutonium at the hot ends.",
          because: "Follow the current once around. In the p-type rod holes move from hot to cold. In the n-type rod electrons do, and that's a current from cold to hot. So it goes around in one direction.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), crystal = r.pick(["silicon", "germanium"]);
        return {
          question: `In pure ${crystal} there are as many holes as free electrons. A field pushes the holes to the ${way} and the electrons to the ${back}. What happens to the current?`,
          right: ["The two currents add", `Plus going to the ${way} and minus going to the ${back} are both a current to the ${way}.`],
          wrong: [["The two currents cancel, because equal numbers go opposite ways", "The numbers are equal and the directions are opposite, but so are the signs. The two reversals cancel, so both currents point the same way.", "current-is-electrons"], ["Only the electrons count, because holes are just empty places", "As the holes wander, the electrons of the lower band are stepping over, and that moves charge just as much.", "hole-is-a-thing"]],
          solution: [`Holes carry +q to the ${way}. That's a current to the ${way}.`, `Electrons carry −q to the ${back}. The side they reach gets more negative and the side they left gets more positive, as if plus had gone to the ${way}.`, `So both are currents to the ${way}, and they add.`],
          sense: "If they canceled, no pure semiconductor could ever conduct, no matter how warm it got.",
          because: `Count what crosses a line through the crystal. Each hole brings one plus to the ${way} side, and each electron takes one minus away from it. Both make that side more positive.`,
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const);
        return {
          question: `Near the top of a band, the effective mass of an electron is negative. A field pushes the electrons there to the ${back}. How does the speed of one of these electrons change, and how does the speed of a hole next to it change?`,
          right: [`Both gain speed toward the ${way}`, "With a negative mass, the electron speeds up against the push. The empty place moves along with its neighbors, so it does the same."],
          wrong: [[`Both gain speed toward the ${back}`, "That would be true for a positive mass. Near the top of the band the mass is negative, so the speed changes against the push.", "lost-direction"], [`The electron gains speed toward the ${way}, and the hole toward the ${back}`, "The hole is one of the places in the same row. They all move along together, taken or empty.", "current-is-electrons"]],
          solution: [`The push on an electron points to the ${back}. Its mass is negative there, so its speed changes toward the ${way}.`, "The empty place is part of the same row. Every k grows at the same rate, so it moves along with its neighbors.", `So the hole also speeds up toward the ${way}. The field pushes a positive charge to the ${way}, so the hole looks like a positive charge with a positive mass.`],
          sense: "Two signs have flipped, the charge and the mass, and minus divided by minus is plus. That's what makes holes so easy to work with.",
          because: "Look at the current. The hole carries +q, and its current has to grow in the direction of the field, or the field wouldn't be giving energy to the charges.",
        };
      },
      (r) => {
        const [donor, need] = r.pick([["phosphorus", 45], ["arsenic", 54], ["antimony", 43]] as const), T = r.pick([4, 10]);
        return {
          question: `Silicon with a pinch of ${donor} conducts well at room temperature. Cooled to ${T} K, it hardly conducts at all. (The fifth electron is held with 0.0${need} eV.) What happened?`,
          right: ["The fifth electrons are back at their donors", `Heat can't free them anymore. At ${T} K the energy k T is only about ${num(K_EV * T, 2)} eV, far below 0.0${need} eV.`],
          wrong: [["The electrons are frozen solid and can't move anymore", "Electrons in the upper band move well in the cold, even better than when it's warm. But here there are hardly any left in it.", "looks-at-electrons"], ["The gap has become too wide for the electrons to cross", "The gap hardly changes. And these electrons never came across it. They only needed the small step up from their donor.", "one-part-only"]],
          solution: [`Nearly all the free electrons here come from the ${donor} atoms, each held with 0.0${need} eV.`, "At room temperature k T is about 0.026 eV. That's enough to free them, because there are so many places in the crystal where they can go.", `At ${T} K it's 0.000086 × ${T} = ${num(K_EV * T, 2)} eV. So the donors keep their electrons, and the upper band is empty.`],
          sense: "Copper conducts at any temperature. A crystal with only a few donors needs a little heat to do it.",
          because: "Warm it up again, and it conducts as before. So nothing was lost or broken. The electrons were only held for a while.",
        };
      },
      (r) => {
        const small = r.pick(["silicon", "germanium"] as const), times = small === "silicon" ? "about 5 times" : "about 8 times";
        return {
          question: `Diamond and ${small} have the same crystal structure, and in both, each atom has four outer electrons. The gap of diamond is ${times} as wide. How many electrons does heat free in diamond, compared with ${small}?`,
          right: ["Practically none", "The gap is in an exponent. A few times the cost doesn't make the number a few times smaller, it makes it smaller by dozens of factors of ten."],
          wrong: [[`About ${times.slice(6, 7)} times fewer`, "You divided by the same factor as the gap. But by Boltzmann's law, each extra bit of cost divides the number again.", "grows-evenly"], ["Just as many, but in diamond they're held too tightly to move", "In both crystals the electrons travel freely. The difference is how many get into the upper band.", "looks-at-electrons"]],
          solution: ["In a pure crystal the number of free electrons goes as e^(−G/(2k T)).", small === "silicon" ? "For silicon with 1.12 eV that's about e^(−22), or one in a few thousand million. For diamond with 5.5 eV it's about e^(−106)." : "For germanium with 0.67 eV that's about e^(−13), or one in a few hundred thousand. For diamond with 5.5 eV it's about e^(−106).", "If you write out e^(−106), there are 46 zeros after the decimal point. At any moment, a whole mountain of diamond wouldn't have a single electron freed this way."],
          sense: "That's why a clean diamond is one of the best insulators, even though it's built just like the silicon in our chips.",
          because: "Warming shows it too. Every few degrees multiply the number instead of adding to it, and a wider gap has the same effect as a much colder crystal.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), v = r.pick([150, 250, 400]);
        return {
          question: `Two electrons are taken out of a full band. One was moving to the ${way} at ${v} km/s, and the other to the ${back} at ${v} km/s. Do the two holes carry a current?`,
          right: ["No, because they move opposite ways and cancel", "Each hole moves like the wave that's empty. One goes one way and one the other, with the same charge and speed."],
          wrong: [["Yes, twice that of a single hole", "The two have the same charge, but they move in opposite directions. So their currents point against each other.", "lost-direction"], ["No, because an empty place never carries a current", "One of them alone would. Here the total is zero only because they move in opposite directions.", "hole-is-a-thing"]],
          solution: ["A hole carries the same current as one positive charge moving with the empty wave.", `The first gives +q × ${v} km/s to the ${way}, and the second gives +q × ${v} km/s to the ${back}.`, "Together that's zero. The band still has as many right-moving electrons as left-moving ones."],
          sense: `If you turn on a field, it speeds up one hole and slows down the other, and then there is a current.`,
          because: "Count the electrons that are left. One right-moving and one left-moving place is empty, so the two halves are still equal.",
        };
      },
    ],
  }),
};

/** Crystals and their gaps in eV. The first ones absorb more or less all visible light. */
const GAPS = [["germanium", 0.67], ["silicon", 1.12], ["indium phosphide", 1.34], ["gallium arsenide", 1.42], ["cadmium telluride", 1.5], ["cadmium selenide", 1.74], ["gallium phosphide", 2.26], ["cadmium sulfide", 2.42], ["zinc selenide", 2.7], ["zinc oxide", 3.3], ["gallium nitride", 3.4]] as const;
const LAMPS = [["an ultraviolet lamp", 365], ["the violet laser of a disc player", 405], ["a blue laser", 445], ["a green laser pointer", 532], ["a yellow sodium lamp", 589], ["the red laser of a price scanner", 635], ["a ruby laser", 694], ["a night-vision lamp", 850], ["a remote control", 940], ["a laser for cutting steel", 1064], ["a laser for glass fibers", 1310], ["a laser for long glass fibers", 1550]] as const;
/** Where light of this wavelength (nm) belongs. */
const tint = (nm: number) => (nm < 380 ? "ultraviolet" : nm < 450 ? "violet" : nm < 495 ? "blue" : nm < 570 ? "green" : nm < 593 ? "yellow" : nm < 620 ? "orange" : nm < 750 ? "red" : "infrared");
/** Energy of a photon in eV from joules, with Planck's constant and the speed of light, and not from the 1,240. */
const photon = (nm: number) => (PLANCK * LIGHT) / (nm * 1e-9) / CHARGE;

const lightGap: Idea = {
  id: "light-gap", name: "One photon and the gap",
  spot: "The question gives a wavelength or a color and a gap, and asks what's absorbed, what goes through, what color a crystal gives off, or how much current light can make.",
  teach: [
    "Think of a vending machine that sells one drink for one coin and gives no change. The price is the gap, and a coin is a photon. A coin worth less than the price falls through, and a bucket full of them buys nothing. If a coin is worth more, you get your one drink and the machine keeps the change.",
    "What a coin is worth depends on its color. Photons of blue light are worth more than red ones, and the longer the wave, the less energy its photons have. Divide 1,240 by the wavelength in nanometers, and you get the energy in electronvolts. So red light of 620 nm has 2 eV per photon. Silicon charges 1.12, so one electron goes up, and the other 0.88 eV warm the crystal.",
    "It also works backward. When an electron falls into a hole, it can pay out the energy of the gap as one photon. A small gap gives infrared, a medium one red, and a large one blue. And the battery has to give the electron at least that much energy first.",
    "There's one more condition for glowing. Light can't change the electron's wave number, so the lowest point of the upper band has to be right above the highest point of the lower one. In silicon it isn't, and that's why silicon hardly glows at all.",
  ],
  see: {
    demo: { plot: "carriers" },
    guess: "Light lifts an electron with a single blow. Heat has to do it with many small kicks, so the size of the gap matters even more. Set the gap to 1.1 eV and look at 27 °C, then set it to 0.3 eV. How does each one compare with what it has at 150 °C?",
    saw: "With 1.1 eV the curve is still at the bottom at 27 °C, with only about a thousandth of what's there at 150 °C. With 0.3 eV it's about a tenth, enough to see. A photon of 2 eV would lift an electron across either gap right away, cold or warm.",
  },
  plan: [
    "Turn the wavelength into the energy of one photon: 1,240 ÷ nanometers gives eV.",
    "Compare it with the gap. If it's less, the light goes through. If it's more, you get one pair, and the rest is heat.",
    "Only then count the photons. Each one gives one pair at most, no matter how much energy it has.",
    "For an LED, go backward. The gap sets the energy of the photon, and with it the color and the voltage.",
  ],
  say: {
    ask: "Why doesn't a solar cell get more current out of blue light than out of red light with the same number of photons?",
    points: ["One photon lifts one electron", "A blue photon has more energy than the gap needs", "What's left over turns into heat", "The current counts electrons, not energy"],
    model: "Each photon can lift just one electron across the gap, whether it's red or blue. A blue photon has more energy, but the electron can't keep it. It quickly slides down to the bottom of the upper band, and the extra energy warms the cell. The current only counts how many electrons were lifted, so the same number of photons gives the same current.",
  },
  step: "With a single blow",
  before: { lesson: "quantum-behavior", what: "that light comes in photons, and that the energy of each one is proportional to its frequency" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["edge", "photon", "swallowed", "swallowed", "gap"] as const), [crystal, G] = r.pick(GAPS), [lamp, nm] = r.pick(LAMPS), edge = 1240 / G, E = 1240 / nm;
      if (kind === "edge") return asked(r, {
        question: `The gap of ${crystal} is ${G} eV. The energy of a photon in eV is 1,240 divided by its wavelength in nanometers. What's the longest wavelength of light that can lift an electron across?`,
        right: { value: edge, why: `The photon has to have ${G} eV, and 1,240 ÷ ${G} = ${num(edge, 4)} nm.` },
        wrong: [
          { value: 1240 * G, why: "You multiplied. That would mean longer waves could cross a wider gap, but their photons have less energy.", mistake: "upside-down", work: [`1,240 × ${G} = ${num(1240 * G, 4)}`] },
          { value: edge / 2, why: "You split the gap between two photons, or between the electron and the hole. One photon has to pay for the whole gap by itself.", mistake: "pooled-photons", work: [`1,240 ÷ (2 × ${G}) = ${num(edge / 2, 4)}`] },
          { value: edge / 1000, why: "The digits are right, but this is in thousandths of a millimeter, and the question asks for nanometers.", mistake: "units-mixed", work: [`1.24 ÷ ${G} = ${num(edge / 1000, 4)}`] },
        ],
        typed: { unit: "nm", hint: "The longer the wave, the less energy a photon has. Which wavelength gives exactly the gap?" },
        solution: ["The longest wave is the one whose photons have exactly the energy of the gap and nothing extra.", `1,240 ÷ wavelength = ${G}, so the wavelength is 1,240 ÷ ${G} = ${num(edge, 4)} nm.`],
        sense: edge > 750 ? "That's infrared, a longer wave than our eyes can see. So the crystal absorbs all visible light and looks dark." : edge > 400 ? `That's ${tint(edge)} light. Longer waves go through, so the crystal lets part of the visible light pass and has a color.` : "That's just inside the ultraviolet, so the crystal lets all visible light through.",
        proof: () => solve((x) => photon(x) - G, 100, 5000),
      });
      if (kind === "photon") return asked(r, {
        question: `The light of ${lamp} has a wavelength of ${num(nm)} nm. How much energy does each of its photons have, in eV? (Divide 1,240 by the wavelength in nanometers.)`,
        right: { value: E, why: `1,240 ÷ ${num(nm)} = ${num(E)} eV.` },
        wrong: [
          { value: nm / 1240, why: "You divided the wrong way around. That would give longer waves more energy, and they have less.", mistake: "upside-down", work: [`${num(nm)} ÷ 1,240 = ${num(nm / 1240)}`] },
          { value: E * 1000, why: "The digits are right, but this is in thousandths of an electronvolt.", mistake: "units-mixed", work: [`1,240 ÷ ${num(nm / 1000)} = ${num(E * 1000)}`] },
          { value: E / 1000, why: "The decimal point is off by three places. If you use 1,240, the wavelength goes in as nanometers and the answer comes out in eV.", mistake: "units-mixed", work: [`1.24 ÷ ${num(nm)} = ${num(E / 1000)}`] },
        ],
        typed: { unit: "eV", hint: "Divide 1,240 by the number of nanometers." },
        solution: ["The shorter the wave, the more energy a photon has. So the wavelength goes on the bottom.", `1,240 ÷ ${num(nm)} = ${num(E)} eV.`],
        sense: nm > 750 ? "Visible light has 1.7 to 3.2 eV. This is infrared, so it should be less, and it is." : nm < 400 ? "Visible light has 1.7 to 3.2 eV. This is ultraviolet, so it should be a bit more, and it is." : "Visible light has 1.7 to 3.2 eV, and this is in between.",
        proof: () => photon(nm),
      });
      if (kind === "gap") {
        const limit = 10 * r.int(38, 170), gap = 1240 / limit, thing = r.pick(["A thin crystal", "A new crystal from the laboratory", "A polished slice of a crystal", "A crystal from a mine"]);
        return asked(r, {
          question: `${thing} absorbs all light with wavelengths shorter than ${num(limit)} nm and lets everything longer through. How wide is its gap, in eV? (A photon has 1,240 ÷ its wavelength in nanometers.)`,
          right: { value: gap, why: `At ${num(limit)} nm a photon has exactly the energy of the gap: 1,240 ÷ ${num(limit)} = ${num(gap)} eV.` },
          wrong: [
            { value: limit / 1240, why: "You divided the wrong way around. If a crystal only stops short waves, its gap must be wide, not narrow.", mistake: "upside-down", work: [`${num(limit)} ÷ 1,240 = ${num(limit / 1240)}`] },
            { value: 2 * gap, why: "You let two photons pay together. Each one has to pay for the whole gap by itself.", mistake: "pooled-photons", work: [`2 × 1,240 ÷ ${num(limit)} = ${num(2 * gap)}`] },
            { value: gap * 1000, why: "The digits are right, but this is in thousandths of an electronvolt.", mistake: "units-mixed", work: [`1,240 ÷ ${num(limit / 1000, 4)} = ${num(gap * 1000)}`] },
          ],
          typed: { unit: "eV", hint: "At the limit, a photon has exactly the energy of the gap." },
          solution: [`Light just shorter than ${num(limit)} nm is absorbed, and light just longer isn't. So at ${num(limit)} nm a photon has exactly the energy of the gap.`, `1,240 ÷ ${num(limit)} = ${num(gap)} eV.`],
          sense: gap > 3.2 ? "All visible light goes through, so the crystal is clear." : gap > 1.7 ? "The limit is in the visible range, so the crystal has a color." : "All visible light is absorbed, so the crystal looks dark, like silicon.",
          proof: () => solve((g) => photon(limit) - g, 0.1, 10),
        });
      }
      const share = E / G;
      if (Math.abs(share - 1) < 0.08) return null;
      const texts = { yes: "It's absorbed and lifts electrons across the gap", no: "It goes through, because each photon has too little energy", bright: "It only lifts electrons if it's bright enough" }, over = share > 1;
      return {
        question: `The light of ${lamp}, ${num(nm)} nm, falls on ${crystal} with a gap of ${G} eV. What happens to the light?`,
        right: { text: over ? texts.yes : texts.no, value: over ? "yes" : "no", why: `Each photon has 1,240 ÷ ${num(nm)} = ${num(E)} eV, ${over ? "more" : "less"} than the gap of ${G} eV.` },
        wrong: [
          { text: over ? texts.no : texts.yes, value: over ? "no" : "yes", why: over ? `A photon has 1,240 ÷ ${num(nm)} = ${num(E)} eV, and that's more than ${G} eV.` : `A photon has only 1,240 ÷ ${num(nm)} = ${num(E)} eV. Longer waves mean weaker photons, not stronger ones.`, mistake: "upside-down" },
          { text: texts.bright, value: "bright", why: over ? "Even the faintest light will do, because a single photon has enough energy. Brighter light just makes more pairs." : "Brighter light has more photons, but each one is as weak as before, and they can't join forces.", mistake: "pooled-photons" },
        ],
        solution: [`One photon has 1,240 ÷ ${num(nm)} = ${num(E)} eV.`, `Crossing the gap costs ${G} eV. ${over ? `That's less, so one photon is enough to lift an electron. The rest, ${num(E - G, 2)} eV, turns into heat.` : "That's more than a photon has, so no electron can go up, and the light goes right through the crystal."}`],
        sense: over ? `The limit for ${crystal} is 1,240 ÷ ${G} = ${num(edge)} nm, and this wave is shorter.` : `The limit for ${crystal} is 1,240 ÷ ${G} = ${num(edge)} nm, and this wave is longer.`,
        proof: () => (photon(nm) * CHARGE > G * CHARGE ? "yes" : "no"),
      };
    }
    if (level === 2) {
      const kind = r.pick(["heat", "share", "shift"] as const);
      if (kind === "shift") {
        const [a, b] = r.pick([[660, 590], [660, 525], [630, 590], [625, 530], [590, 525], [635, 465], [590, 470], [525, 465], [525, 450], [660, 460], [850, 660], [940, 630], [850, 590], [530, 405]] as const), up = r.chance(0.5), [from, to] = up ? [a, b] : [b, a], one = 1240 / from, two = 1240 / to, more = Math.abs(two - one), word = up ? "larger" : "smaller";
        return asked(r, {
          question: `An LED glows at ${from} nm, ${tint(from)}. You want one that glows at ${to} nm, ${tint(to)}. By how many eV does the gap of its crystal have to be ${word}?`,
          right: { value: more, why: `The photons have 1,240 ÷ ${from} = ${num(one)} and 1,240 ÷ ${to} = ${num(two)} eV. The difference is ${num(more)} eV.` },
          wrong: [
            { value: 1240 / Math.abs(from - to), why: "You took the difference of the two wavelengths and turned that into an energy. The rule works for one wave, not for the difference between two.", mistake: "upside-down", work: [`${from > to ? from : to} − ${from > to ? to : from} = ${Math.abs(from - to)}`, `1,240 ÷ ${Math.abs(from - to)} = ${num(1240 / Math.abs(from - to))}`] },
            { value: two, why: "That's the whole gap of the new crystal. The question is how much it differs from the old one.", mistake: "stopped-early", work: [`1,240 ÷ ${to} = ${num(two)}`] },
            { value: one, why: "That's the gap of the crystal you already have. The question asks for the change.", mistake: "stopped-early", work: [`1,240 ÷ ${from} = ${num(one)}`] },
          ],
          typed: { unit: "eV", hint: "First turn each wavelength into a photon energy. Then take the difference." },
          solution: ["In an LED, each electron that falls across the gap gives one photon with about that much energy.", `The old one: 1,240 ÷ ${from} = ${num(one, 4)} eV. The new one: 1,240 ÷ ${to} = ${num(two, 4)} eV.`, `So the gap has to be ${num(more)} eV ${word}.`],
          sense: up ? "A shorter wave takes a wider gap, and also a somewhat higher voltage." : "A longer wave takes a narrower gap, and a somewhat lower voltage is enough.",
          proof: () => area((x) => photon(1) / x ** 2, Math.min(from, to), Math.max(from, to)),
        });
      }
      const [crystal, G] = r.pick(GAPS), nm = r.pick([365, 380, 400, 420, 440, 450, 470, 500, 520, 532, 550, 580, 600, 620, 633, 650, 700, 780, 800, 850]), E = 1240 / nm, left = E - G, source = r.pick(["A laser", "A lamp with a single color", "A flash of light"]);
      if (left < 0.12 * E) return null;
      if (kind === "heat") return asked(r, {
        question: `${source} at ${nm} nm shines on ${crystal}, which has a gap of ${G} eV. How much of each photon's energy turns into heat in the crystal before the pair is used, in eV?`,
        right: { value: left, why: `A photon has 1,240 ÷ ${nm} = ${num(E)} eV. The pair keeps ${G} eV, and the rest, ${num(left)} eV, turns into heat.` },
        wrong: [
          { value: E, why: "That's all the energy the photon has. The pair keeps the part for the gap, and that can still be used.", mistake: "stopped-early", work: [`1,240 ÷ ${nm} = ${num(E)}`] },
          { value: G, why: "That's the part the pair keeps. The question asks for the rest.", mistake: "one-part-only" },
          { value: E + G, why: "You added the gap. But the photon pays for the gap out of its own energy, so subtract it.", mistake: "lost-direction", work: [`${num(E)} + ${G} = ${num(E + G)}`] },
        ],
        typed: { unit: "eV", hint: "How much energy does the photon have, and how much of it does the pair keep?" },
        solution: [`A photon of ${nm} nm has 1,240 ÷ ${nm} = ${num(E)} eV.`, `It lifts one electron high into the upper band. The electron soon slides down to the bottom of that band, and the hole rises to the top of the other one.`, `Then they're ${G} eV apart. The rest, ${num(E, 4)} − ${G} = ${num(left)} eV, has gone into the jiggling of the atoms.`],
        sense: left > G ? "More than half is lost right away. Photons closer to the gap would waste less." : "Most of it is kept. The closer the photon is to the gap, the less it wastes.",
        proof: () => photon(nm) - G,
      });
      const lost = (100 * left) / E;
      return asked(r, {
        question: `Light of ${nm} nm is absorbed by ${crystal}, which has a gap of ${G} eV. What share of its energy is lost as heat right away, because the photons have more than the gap needs? Give it in percent.`,
        right: { value: lost, why: `A photon has ${num(E)} eV and the pair keeps ${G}. So ${num(left)} of ${num(E)} are lost, which is ${num(lost)}%.` },
        wrong: [
          { value: 100 - lost, why: "That's the share the pairs keep. The question asks for the part that's lost.", mistake: "stopped-early", work: [`${G} ÷ ${num(E)} = ${num(100 - lost)}%`] },
          { value: (100 * left) / G, why: "You compared the loss with the gap. The whole here is the energy of the photon.", mistake: "one-part-only", work: [`${num(left)} ÷ ${G} = ${num((100 * left) / G)}%`] },
          { value: 100 * left, why: `${num(left)} eV is the loss of one photon. To get a share, compare it with the ${num(E)} eV the photon had.`, mistake: "stopped-early", work: [`${num(E)} − ${G} = ${num(left)}, read as ${num(100 * left)}%`] },
        ].filter((w, i) => i !== 2 || left < 1),
        typed: { unit: "%", hint: "How much energy does one photon have, and how much of that does the pair keep?" },
        solution: [`One photon has 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `The pair keeps ${G} eV, so ${num(E, 4)} − ${G} = ${num(left)} eV are lost.`, `Every photon loses the same share: ${num(left)} ÷ ${num(E, 4)} = ${num(lost / 100)}, or ${num(lost)}%.`],
        sense: "Sunlight has photons of every color. That's why no single gap can fit them all.",
        proof: () => { let [all, heat] = [0, 0]; for (let i = 0; i < 1000; i++) { all += photon(nm); heat += photon(nm) - G; } return (100 * heat) / all; },
      });
    }
    const kind = r.pick(["current", "current", "power", "led", "led", "shine"] as const);
    if (kind === "current") {
      const [crystal, G, V] = r.pick([["silicon", 1.12, 0.65], ["gallium arsenide", 1.42, 1.0], ["indium phosphide", 1.34, 0.9], ["cadmium telluride", 1.5, 0.85]] as const), nm = r.pick([400, 450, 480, 500, 532, 550, 590, 620, 640, 660, 700, 750, 780]), P = r.pick([0.5, 1, 2, 3, 4, 5, 10, 20, 50, 100]), E = 1240 / nm, I = P / E;
      if (1240 / nm < G * 1.07) return null;
      return asked(r, {
        question: `A solar cell made of ${crystal}, with a gap of ${G} eV, is lit by ${num(P)} W of light at ${nm} nm. All of it is absorbed. What's the largest current it could give, in amperes?`,
        right: { value: I, why: `Each photon has ${num(E)} eV and frees one electron at most. One ampere of electrons takes ${num(E)} W of this light, so ${num(P)} ÷ ${num(E)} = ${num(I)} A.` },
        wrong: [
          { value: P / G, why: `You let the light pay in portions of ${G} eV. But a photon of ${num(E)} eV frees only one electron, and the rest of its energy is lost.`, mistake: "pooled-photons", work: [`${num(P)} ÷ ${G} = ${num(P / G)} A`] },
          { value: P * E, why: "You multiplied. Stronger photons mean fewer of them for the same power, and that means less current.", mistake: "upside-down", work: [`${num(P)} × ${num(E)} = ${num(P * E)}`] },
          { value: P / (E - G), why: "You divided by what's left over after paying for the gap. What counts is how many photons arrive, so divide by the whole energy of one photon.", mistake: "one-part-only", work: [`${num(P)} ÷ ${num(E - G)} = ${num(P / (E - G))} A`] },
          { value: I / 2, why: "You halved it for the electron and the hole. But a pair moves just one charge around the circuit. The electron covers part of the trip, and the hole does the rest.", mistake: "counts-twice", work: [`${num(I)} ÷ 2 = ${num(I / 2)} A`] },
        ],
        typed: { unit: "A", hint: "One watt is one ampere times one volt. So if each photon had 1 eV, one watt of light could give one ampere. How much does each photon have here?" },
        solution: [`One photon has 1,240 ÷ ${nm} = ${num(E, 4)} eV. That's more than the gap, so it frees one electron, and only one.`, `If each photon had 1 eV, 1 W would have as many photons per second as 1 A has electrons. Here each one has ${num(E, 4)} eV, so there are fewer.`, `${num(P)} ÷ ${num(E, 4)} = ${num(I)} A at most.`, `The gap only mattered once, when we checked that it's smaller than ${num(E, 4)} eV.`],
        sense: `A cell like this gives about ${V} V. That would be ${num(I * V, 2)} W of electric power out of ${num(P)} W of light. It has to be less than what went in, and it is.`,
        proof: () => { const each = (PLANCK * LIGHT) / (nm * 1e-9); let count = 0; for (let i = 0; i < 100; i++) count += P / 100 / each; return count * CHARGE; },
      });
    }
    if (kind === "power") {
      const [crystal, G, V] = r.pick([["silicon", 1.12, 0.6], ["silicon", 1.12, 0.7], ["gallium arsenide", 1.42, 1.0], ["gallium arsenide", 1.42, 1.1], ["indium phosphide", 1.34, 0.9], ["cadmium telluride", 1.5, 0.85]] as const), nm = r.pick([400, 440, 450, 480, 500, 532, 550, 580, 600, 620, 650, 680, 700, 750]), E = 1240 / nm, share = (100 * V) / E;
      if (E < G * 1.05) return null;
      return asked(r, {
        question: `A solar cell made of ${crystal} (gap ${G} eV) is in light of ${nm} nm. Every photon is absorbed, and each pair pushes one electron through the wire at ${num(V)} V. What share of the light's power becomes electric power, in percent?`,
        right: { value: share, why: `Each photon has ${num(E)} eV, and the wire gets ${num(V)} eV of that, which is ${num(share)}%.` },
        wrong: [
          { value: (100 * V) / G, why: "You compared with the gap. But the light put in the whole energy of the photon, and part of that turned into heat right away.", mistake: "one-part-only", work: [`${num(V)} ÷ ${G} = ${num((100 * V) / G)}%`] },
          { value: (100 * G) / E, why: `That's what the pair keeps at first. By the time it gets to the wire, only ${num(V)} of the ${G} eV are left.`, mistake: "stopped-early", work: [`${G} ÷ ${num(E)} = ${num((100 * G) / E)}%`] },
          { value: 100 - share, why: "That's the share that's lost as heat.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
        ],
        typed: { unit: "%", hint: "Follow a single photon. How much energy does it have, and how much does the electron it frees deliver to the wire?" },
        solution: [`One photon has 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `It frees one electron, which delivers ${num(V)} eV to the wire, because that's one charge going through ${num(V)} V.`, `So the share is ${num(V)} ÷ ${num(E, 4)} = ${num(share / 100)}, or ${num(share)}%.`, `The gap is a step along the way: first ${num(E, 4)} drops to ${G}, then ${G} to ${num(V)}.`],
        sense: "In sunlight it's less, because photons below the gap are lost completely. There the limit is about a third.",
        proof: () => { const light = 1, amps = (light / ((PLANCK * LIGHT) / (nm * 1e-9))) * CHARGE; return (100 * amps * V) / light; },
      });
    }
    if (kind === "led") {
      const [nm, use] = r.pick([[460, "a room lamp"], [450, "a screen"], [525, "a traffic light"], [590, "a turn signal"], [630, "a brake light"], [660, "a greenhouse"], [850, "a camera at night"], [940, "a remote control"], [405, "a disc player"]] as const), I = r.pick([5, 10, 15, 20, 30, 50, 100, 200, 350]), ten = r.pick([2, 3, 4, 5, 6, 7]), E = 1240 / nm, share = ten / 10, light = I * share * E;
      return asked(r, {
        question: `An LED for ${use} gives off light of ${nm} nm. A current of ${I} mA flows through it, and for every 10 electrons, ${ten} photons get out. How much power does the light have, in milliwatts?`,
        right: { value: light, why: `Of the ${I} mA, ${num(I * share)} mA of electrons give one photon each, and a photon has ${num(E)} eV. So ${num(I * share)} × ${num(E)} = ${num(light)} mW.` },
        wrong: [
          { value: I * E, why: `That's as if every electron gave a photon that gets out. Here only ${ten} of 10 do.`, mistake: "one-part-only", work: [`${I} × ${num(E)} = ${num(I * E)} mW`] },
          { value: I * share, why: "That counts the photons. You still need how much energy each one has.", mistake: "stopped-early", work: [`${I} × ${share} = ${num(I * share)}`] },
          { value: (I * share) / E, why: "You divided by the energy of a photon. But photons with more energy give more power, not less.", mistake: "upside-down", work: [`${num(I * share)} ÷ ${num(E)} = ${num((I * share) / E)}`] },
          { value: (I / share) * E, why: `You divided by the share. If only ${ten} of 10 count, there must be less light, not more.`, mistake: "upside-down", work: [`${I} ÷ ${share} × ${num(E)} = ${num((I / share) * E)}`] },
        ],
        typed: { unit: "mW", hint: "If every electron gave a photon of 1 eV, 1 mA would make 1 mW of light. What's different here?" },
        solution: [`One photon of ${nm} nm has 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `If every electron gave a photon of 1 eV, ${I} mA would make ${I} mW of light, since 1 V × 1 mA is 1 mW.`, `But only ${ten} of 10 count, so ${I} × ${share} = ${num(I * share)}. And each photon has ${num(E, 4)} eV.`, `${num(I * share)} × ${num(E, 4)} = ${num(light)} mW.`],
        sense: `The battery has to give each electron at least about ${num(E, 2)} V, so it puts in ${num(I * E, 2)} mW or more. The light has less than that, as it should.`,
        proof: () => ((I * 1e-3) / CHARGE / 10) * ten * ((PLANCK * LIGHT) / (nm * 1e-9)) * 1000,
      });
    }
    // Two crystals with nearly the same gap: only the one whose valley lies right above the hill can shine.
    const nm = r.pick([450, 480, 520, 560, 590, 620, 650, 700, 780, 870]), G = 1240 / nm, valley = r.pick([0.7, 0.8, 0.9, 1]), who = r.pick(PEOPLE), wide = round(G * r.pick([1.35, 1.5, 1.7]), 3), [a, b, c] = r.shuffle(["A", "B", "C"]);
    const list = [{ name: a, gap: round(G, 3), k: 0 }, { name: b, gap: round(G, 3), k: valley }, { name: c, gap: wide, k: 0 }].toSorted((x, y) => x.name.localeCompare(y.name));
    const tell = (x: (typeof list)[number]) => `${x.name} has a gap of ${num(x.gap)} eV, with the lowest point of the upper band ${x.k === 0 ? "right above the highest point of the lower one" : `at a different wave number, ${x.k === 1 ? "at the edge of the band" : `${num(x.k)} of the way to the edge`}`}`;
    return {
      question: `${who} wants an LED for light of ${nm} nm, ${tint(nm)}. ${list.map(tell).join(". ")}. Which crystal should ${who} use?`,
      right: { text: a, value: a, why: `Its gap fits the color, because 1,240 ÷ ${nm} = ${num(G)} eV, and an electron can fall straight down.` },
      wrong: [
        { text: b, value: b, why: "Its gap has the right size. But the electron would have to change its wave number on the way down, and a photon can't make up the difference. Nearly all the energy turns into heat.", mistake: "one-part-only" },
        { text: c, value: c, why: `It would glow, but with photons of ${num(wide)} eV, or ${num(1240 / wide)} nm. That's a shorter wavelength than ${who} wants.`, mistake: "one-part-only" },
        { text: `${a} or ${b}, both are equally good`, value: "both", why: "The gaps are equal, but that's only one of the two conditions. In one of these crystals the bands don't line up for light.", mistake: "one-part-only" },
      ],
      solution: [`A photon of ${nm} nm has 1,240 ÷ ${nm} = ${num(G)} eV, and the gap has to be about the same. That leaves ${[a, b].toSorted().join(" and ")}.`, "Light can't change the electron's wave number. So an electron at the bottom of the upper band has to find its hole right below it.", `That's true in ${a} but not in ${b}, so ${who} should use ${a}.`],
      sense: "Silicon is like the crystal that doesn't glow. Its gap is fine, but the valley is in the wrong place.",
      proof: () => list.filter((x) => Math.abs(x.k) < 0.01).toSorted((x, y) => Math.abs(photon(nm) - x.gap) - Math.abs(photon(nm) - y.gap))[0].name,
    };
  },
};

/** Crystals: how much they weaken the electric force, the effective mass, atoms in a cubic nanometer, and foreign atoms with one electron more. */
const HOSTS = [
  ["silicon", 12, 0.3, 50, ["phosphorus", "arsenic", "antimony"]], ["germanium", 16, 0.12, 44, ["phosphorus", "arsenic", "antimony"]], ["gallium arsenide", 12.9, 0.067, 44, ["silicon", "tellurium", "tin"]], ["indium phosphide", 12.5, 0.08, 40, ["silicon", "sulfur", "tin"]],
  ["gallium nitride", 9.5, 0.2, 88, ["silicon", "germanium"]], ["cadmium telluride", 10.2, 0.09, 30, ["iodine", "indium"]], ["zinc selenide", 9, 0.16, 44, ["chlorine", "gallium"]], ["cadmium sulfide", 9, 0.2, 40, ["indium", "chlorine"]],
  ["gallium antimonide", 15.7, 0.041, 35, ["tellurium", "selenium"]], ["indium arsenide", 15, 0.023, 36, ["silicon", "sulfur"]], ["cadmium selenide", 9.5, 0.12, 36, ["indium", "chlorine"]], ["zinc oxide", 8.5, 0.24, 83, ["aluminum", "gallium"]],
] as const;
/**
 * The size and energy of an electron around one plus charge, by trying sizes until the total energy is lowest: a small place costs energy of
 * motion, 0.0381 eV nm² for each m, and the pull gives 1.44 eV nm for each ε.
 */
const cloud = (eps: number, mass: number) => {
  const total = (a: number) => 0.0381 / (mass * a * a) - 1.44 / (eps * a);
  let [low, high] = [1e-3, 1e3];
  for (let i = 0; i < 200; i++) { const a = low + (high - low) / 3, b = high - (high - low) / 3; if (total(a) < total(b)) high = b; else low = a; }
  return { radius: (low + high) / 2, binding: -total((low + high) / 2) };
};

const donorHydrogen: Idea = {
  id: "donor-hydrogen", name: "A hydrogen atom inside a crystal",
  spot: "There's a foreign atom with one extra electron, a factor ε and an effective mass. You're asked how strongly the electron is held, how far out it is, or how much heat it takes to free it.",
  teach: [
    "Think of a dog on a leash. The leash is the electric force, holding the electron near its positive charge. How far out the electron stays is a balance. The pull draws it in, but an electron squeezed into a small space has a short wave and moves fast, and that costs energy. In empty space, the balance is at 0.053 nm, and the electron is held with 13.6 eV.",
    "Now put the same pair into a crystal. The atoms in between hide most of the positive charge, so the leash gets ε times weaker, 12 times in silicon. The electron also acts as if it were lighter, with only 0.3 times its mass. A lighter electron costs more energy to squeeze in, so it needs more room.",
    "Both changes move the electron outward. The radius grows by ε and by m/m*. In silicon that's 12 ÷ 0.3 = 40 times, which makes it about 2 nm, with some two thousand atoms inside.",
    "For the energy, ε counts twice. The pull is 12 times weaker at any distance, and on top of that the distance is larger. So 13.6 eV becomes 13.6 × 0.3 ÷ 12² = 0.028 eV. That's about the same as k T at room temperature, so heat easily pulls the electron loose.",
  ],
  see: {
    demo: { plot: "atomsize" },
    guess: "This is hydrogen in empty space. Find the size with the lowest total energy, and note both numbers. Now imagine the electric energy were 12 times weaker, while the energy of motion stayed the same. Would the best size move to the left or to the right?",
    saw: "The lowest total is −13.6 eV, near 0.053 nm. With a weaker pull, the best size moves to the right, because a wider atom saves energy of motion. It would be 12 times as large, about 0.64 nm, and the total there would be only −13.6 ÷ 144, or about −0.09 eV.",
  },
  plan: [
    "Start with hydrogen: 0.053 nm and 13.6 eV.",
    "Radius: multiply by ε, divide by the mass m*/m.",
    "Energy: multiply by m*/m, divide by ε twice.",
    "Check that it's much larger than an atom, and held with only thousandths or hundredths of an eV.",
    "If the question is about heat, compare with k T, which is 0.026 eV at room temperature.",
  ],
  say: {
    ask: "Phosphorus holds its electrons with several electronvolts. Why does it lose one so easily in silicon?",
    points: ["Four of its five electrons are busy in bonds, and the fifth is left over", "The crystal hides most of the positive charge that holds it", "The electron acts as if it were lighter, so it spreads far out", "It's held with only a few hundredths of an eV, about what heat gives"],
    model: "Four of its five electrons are in the bonds. The fifth is attracted by one extra positive charge, but the silicon atoms in between hide most of that, so the pull is about twelve times weaker. The electron also acts as if it were lighter, so its cloud spreads over a couple of thousand atoms. That far out, it's held with only a few hundredths of an electronvolt, and the heat of an ordinary room is enough to free it.",
  },
  step: "Hydrogen inside a crystal",
  before: { lesson: "waves-and-particles", what: "why hydrogen has the size and the energy it has" },
  make: (r, level): Made | null => {
    const [crystal, eps, m, dense, donors] = r.pick(HOSTS), donor = r.pick(donors), E = (13.6 * m) / eps ** 2, a = (0.053 * eps) / m, meV = "thousandths of an eV";
    const given = `In ${crystal} the electric force is ${eps} times weaker than in empty space, and an electron moves as if it had ${m} times its normal mass`;
    if (level === 1) {
      const kind = r.pick(["energy", "radius", "force", "mass"] as const);
      if (kind === "force" || kind === "mass") {
        const f = r.pick(kind === "force" ? [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20] : [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), wide = r.chance(0.4), square = kind === "force" && !wide, value = square ? f * f : f;
        return asked(r, {
          question: `Imagine a hydrogen atom in which ${kind === "force" ? `the electric force were ${f} times weaker, but the electron had its normal mass` : `the electron were ${f} times lighter, but the electric force had its normal strength`}. How many times ${wide ? "larger would its radius be" : "less energy would hold the electron"}?`,
          right: { value, why: square ? `The pull is ${f} times weaker, and the electron is also ${f} times farther out. Together that's ${f} × ${f} = ${value}.` : wide ? `The radius is ħ²/(m e²), so ${kind === "force" ? "a weaker force" : "a smaller mass"} makes it larger by the same factor, ${f}.` : `The energy is proportional to the mass, so it drops by the same factor, ${f}.` },
          wrong: [
            { value: square ? f : f * f, why: square ? "That only covers the weaker pull at the same distance. The electron also moves farther out, and that makes the pull even weaker." : kind === "force" ? "The square belongs to the energy. In the radius the factor only counts once." : "The mass only counts once. What counts twice in the energy is the weaker force.", mistake: "counts-twice", work: [square ? `only once: ${f}` : `${f} × ${f} = ${f * f}`] },
            { value: 1 / f, why: `You have it upside down. ${kind === "force" ? "A weaker pull" : "A lighter electron, which is harder to squeeze into a small space,"} means a larger radius and less energy to hold it.`, mistake: "upside-down", work: [`1 ÷ ${f} = ${num(1 / f)}`] },
            { value: 2 * f, why: "You doubled the factor. If something acts in two places, you multiply the two factors instead of adding them.", mistake: "counts-twice", work: [`${f} + ${f} = ${2 * f}`] },
          ],
          typed: { unit: "times", hint: "Radius: ħ²/(m e²). Energy: e²/(2 a). A weaker force means a smaller e². Is that on the top or the bottom?" },
          solution: [`The radius is ħ²/(m e²). ${kind === "force" ? `With e² ${f} times smaller` : `With m ${f} times smaller`}, it's ${f} times larger.`, wide ? "Nothing else in it changes, so that's the answer." : `The energy is e²/(2 a). ${kind === "force" ? `The top is ${f} times smaller and a is ${f} times larger, so it drops by ${f} × ${f} = ${value}` : `The top stays the same and a is ${f} times larger, so it drops by ${f}`}.`],
          sense: kind === "force" ? "In a real crystal the force is about 10 to 16 times weaker, so this alone turns 13.6 eV into about a tenth or a twentieth of an eV." : "In crystals, electrons often act 5 to 40 times lighter than they are, and that helps make the electron clouds around donors so large.",
          proof: () => { const before = cloud(1, 1), after = kind === "force" ? cloud(f, 1) : cloud(1, 1 / f); return wide ? after.radius / before.radius : before.binding / after.binding; },
        });
      }
      const wide = kind === "radius", value = wide ? a : 1000 * E;
      return asked(r, {
        question: `${given}. The extra electron of ${an(donor)} atom there acts like the one in hydrogen, but with ${wide ? "a radius of 0.053 nm × ε ÷ (m*/m)" : "an energy of 13.6 eV × (m*/m) ÷ ε²"}. ${wide ? "How large is the radius, in nanometers?" : "How strongly is the electron held, in thousandths of an eV?"}`,
        right: { value, why: wide ? `0.053 × ${eps} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} ÷ ${eps}² = ${num(E)} eV, or ${num(1000 * E)} thousandths.` },
        wrong: wide
          ? [
              { value: 0.053 * eps * m, why: "You multiplied by the mass. A lighter electron needs more room, not less.", mistake: "upside-down", work: [`0.053 × ${eps} × ${m} = ${num(0.053 * eps * m)}`] },
              { value: 0.053 * eps, why: `You left out the mass. The electron acts ${num(1 / m, 2)} times lighter here, and that spreads it out too.`, mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)}`] },
              { value: (0.053 * eps * eps) / m, why: "You squared ε. That belongs to the energy. In the radius it counts once.", mistake: "counts-twice", work: [`0.053 × ${eps}² ÷ ${m} = ${num((0.053 * eps * eps) / m)}`] },
            ]
          : [
              { value: (13600 * m) / eps, why: "You divided by ε only once. But it weakens the pull, and it also lets the electron move farther out.", mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`] },
              { value: 13600 / eps ** 2, why: "You left out the mass. A lighter electron spreads out more and isn't held as strongly.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`] },
              { value: E, why: "This is in electronvolts. In thousandths of an electronvolt the number is a thousand times larger.", mistake: "units-mixed", work: [`13.6 × ${m} ÷ ${eps}² = ${num(E)} eV`] },
            ],
        typed: { unit: wide ? "nm" : meV, hint: wide ? `Here ε = ${eps} and m*/m = ${m}.` : `Here ε = ${eps} and m*/m = ${m}. Then multiply by 1,000.` },
        solution: [`Here ε = ${eps} and m*/m = ${m}.`, wide ? `0.053 × ${eps} = ${num(0.053 * eps, 4)}, and ${num(0.053 * eps, 4)} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} = ${num(13.6 * m, 4)}, and ${num(13.6 * m, 4)} ÷ ${num(eps ** 2)} = ${num(E)} eV. That's ${num(1000 * E)} thousandths of an eV.`],
        sense: wide ? `Neighboring atoms are about a quarter of a nanometer apart, so the cloud reaches across about ${num(a / 0.25, 1)} atoms in each direction.` : `At room temperature k T is about 26 thousandths of an eV. ${1000 * E < 60 ? "So this electron comes off easily." : "So heat only frees some of these electrons."}`,
        proof: () => (wide ? cloud(eps, m).radius : 1000 * cloud(eps, m).binding),
      });
    }
    if (level === 2) {
      const kind = r.pick(["energy", "radius", "heat"] as const), T = r.pick([4, 10, 20, 77, 200, 300]), kT = K_EV * T, ratio = E / kT;
      if (kind === "heat" && (ratio < 0.05 || ratio > 200)) return null;
      const value = kind === "energy" ? 1000 * E : kind === "radius" ? a : ratio, rest = (x: number) => (kind === "heat" ? [`divided by ${br(kT)} eV, that's ${num(x)}`] : []);
      return asked(r, {
        question: `${given}. Someone adds a little ${donor}, and each ${donor} atom brings one extra electron. ${kind === "energy" ? "How strongly is this electron held, in thousandths of an eV?" : kind === "radius" ? "How far out does this electron stay, in nanometers? In hydrogen it's 0.053 nm." : `The crystal is kept at ${T} K. How many times the energy of heat, k T, would it take to free the electron? (k is 8.617 × 10⁻⁵ eV per kelvin.)`}`,
        right: { value, why: kind === "radius" ? `The weaker force makes it ${eps} times larger, and the mass makes it 1 ÷ ${m} times larger: 0.053 × ${eps} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} ÷ ${eps}² = ${num(E)} eV.${kind === "heat" ? ` And k T is ${num(kT)} eV, so it takes ${num(ratio)} times that.` : ""}` },
        wrong: kind === "radius"
          ? [
              { value: 0.053 * eps * m, why: "You multiplied by the mass. But a lighter electron spreads out more.", mistake: "upside-down", work: [`0.053 × ${eps} × ${m} = ${num(0.053 * eps * m)}`] },
              { value: 0.053 * eps, why: "You only used the weaker force. The smaller mass makes the cloud even larger.", mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)}`] },
              { value: 0.053 / m, why: "You only used the smaller mass. The weaker force makes the cloud even larger.", mistake: "one-part-only", work: [`0.053 ÷ ${m} = ${num(0.053 / m)}`] },
            ]
          : [
              { value: value * eps, why: `You used ε only once. The pull is ${eps} times weaker, and the electron is farther out as well.`, mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`, ...rest(value * eps)] },
              { value: value / m, why: "You left out the mass. With a smaller mass, the electron spreads out more and isn't held as strongly.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`, ...rest(value / m)] },
              { value: value / m / m, why: "You divided by the mass. But a lighter electron is held less strongly, not more.", mistake: "upside-down", work: [`13.6 ÷ ${m} ÷ ${eps}² = ${num(13.6 / m / eps ** 2)} eV`, ...rest(value / m / m)] },
            ],
        typed: { unit: kind === "energy" ? meV : kind === "radius" ? "nm" : "times", hint: kind === "radius" ? "The radius is ħ²/(m e²). What do a weaker force and a smaller mass do to it?" : "In hydrogen it's 13.6 eV. The mass counts once, and the weaker force counts twice." },
        solution: kind === "radius"
          ? ["The electron and its extra positive charge are like hydrogen, with a radius of ħ²/(m e²).", `The force is ${eps} times weaker, so the radius grows ${eps} times.`, `The mass is ${m} times the normal one, so the radius also grows by a factor of 1 ÷ ${m}.`, `0.053 × ${eps} ÷ ${m} = ${num(a)} nm.`]
          : ["The electron and its extra positive charge are like hydrogen, where the electron is held with 13.6 eV.", `The mass counts once: 13.6 × ${m} = ${num(13.6 * m, 4)}.`, `The weaker force counts twice, once for the pull and once for the larger distance: ${num(13.6 * m, 4)} ÷ ${eps}² = ${num(E)} eV${kind === "energy" ? `, or ${num(1000 * E)} thousandths` : ""}.`, ...(kind === "heat" ? [`Heat: k T = 8.617 × 10⁻⁵ × ${T} = ${num(kT, 4)} eV. So ${num(E, 4)} ÷ ${br(kT, 4)} = ${num(ratio)}.`] : [])],
        sense: kind === "heat" ? (ratio > 15 ? "That's far too much for heat, so nearly all of these electrons stay with their atoms." : ratio > 2 ? "That's more than heat usually gives, but a free electron has a huge number of places to go. So a good share of them are free." : "Heat frees them easily, so nearly all of them wander through the crystal.") : kind === "energy" ? `In hydrogen it's 13,600 thousandths, so this is about ${num(13.6 / E, 2)} times less.` : `The crystal's atoms are about a quarter of a nanometer apart, so there are ${4.19 * a ** 3 * dense > 2000 ? "thousands" : "hundreds"} of them inside this cloud.`,
        proof: () => (kind === "radius" ? cloud(eps, m).radius : kind === "energy" ? 1000 * cloud(eps, m).binding : cloud(eps, m).binding / kT),
      });
    }
    const kind = r.pick(["inside", "freeze", "touch", "mass"] as const), A = round(a, 4);
    if (kind === "inside") {
      const n = (4 / 3) * Math.PI * a ** 3 * dense;
      return asked(r, {
        question: `${given}. There are ${dense} atoms in each cubic nanometer. ${capital(an(donor))} atom has one extra electron. Picture a ball around it as large as this electron's cloud. How many of the crystal's atoms are inside? In hydrogen the radius is 0.053 nm.`,
        right: { value: n, why: `The radius is 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm. The ball's volume is 4/3 π × ${num(A, 4)}³ = ${num(n / dense)} nm³, with ${dense} atoms in each.` },
        wrong: [
          { value: (4 / 3) * Math.PI * (0.053 * eps) ** 3 * dense, why: "You left the mass out of the radius, and in a volume the radius counts three times.", mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)} nm`, `4/3 π × ${num(0.053 * eps)}³ × ${dense} = ${num((4 / 3) * Math.PI * (0.053 * eps) ** 3 * dense)}`] },
          { value: n / dense, why: "That's the volume in cubic nanometers. Each of those holds several dozen atoms.", mistake: "stopped-early", work: [`4/3 π × ${num(A, 4)}³ = ${num(n / dense)}`] },
          { value: Math.PI * a * a * dense, why: "You took the area of a circle. The cloud is a ball, so the radius counts three times.", mistake: "counts-twice", work: [`π × ${num(A, 4)}² × ${dense} = ${num(Math.PI * a * a * dense)}`] },
          { value: 8 * n, why: `You used the full width of the ball as its radius. The radius alone is ${num(A, 4)} nm.`, mistake: "counts-twice", work: [`4/3 π × ${num(2 * a, 4)}³ × ${dense} = ${num(8 * n)}`] },
        ],
        typed: { unit: "atoms", hint: "First the radius of the cloud. Then the volume of a ball, 4/3 π × radius³." },
        solution: [`The electron is like the one in hydrogen, but farther out: 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm.`, `A ball with this radius has a volume of 4/3 π × ${num(A, 4)}³ = ${num(n / dense)} cubic nanometers.`, `With ${dense} atoms in each one, that makes about ${num(n)} atoms.`],
        sense: n > 1000 ? "With so many atoms in between, we can treat the crystal as a smooth material with a single number ε. We assumed that at the start, and it turns out to be fine." : "There are still hundreds of atoms in between, so we can treat the crystal as a smooth material with a single number ε, though it won't be very exact.",
        proof: () => { const R = cloud(eps, m).radius; return area((x) => Math.PI * (R * R - x * x), -R, R) * dense; },
      });
    }
    if (kind === "freeze") {
      const T = E / K_EV;
      return asked(r, {
        question: `${given}. The crystal contains a little ${donor}, and it's being cooled down. At what temperature is the energy of heat, k T, equal to the energy that holds the extra electron of each ${donor} atom? (k is 8.617 × 10⁻⁵ eV per kelvin.)`,
        right: { value: T, why: `It's held with 13.6 × ${m} ÷ ${eps}² = ${num(E)} eV, and ${num(E)} ÷ (8.617 × 10⁻⁵) = ${num(T)} K.` },
        wrong: [
          { value: T * eps, why: `You used ε only once. The pull is weaker, and the electron is also farther out.`, mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`, `÷ (8.617 × 10⁻⁵) gives ${num(T * eps)} K`] },
          { value: T / m, why: "You left out the mass. The lighter electron is held more weakly, so it comes off at a lower temperature.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`, `÷ (8.617 × 10⁻⁵) gives ${num(T / m)} K`] },
          { value: 13.6 / K_EV, why: "That's for hydrogen in empty space. In the crystal the electron is held far more weakly.", mistake: "one-part-only", work: [`13.6 ÷ (8.617 × 10⁻⁵) = ${num(13.6 / K_EV)} K`] },
        ],
        typed: { unit: "K", hint: "First find out how strongly the electron is held. Then divide by k." },
        solution: [`The extra electron is like the one in hydrogen: 13.6 × ${m} ÷ ${eps}² = ${num(E)} eV.`, "Heat typically gives about k T, with k = 8.617 × 10⁻⁵ eV per kelvin.", `The two are equal at ${num(E)} ÷ (8.617 × 10⁻⁵) = ${num(T)} K.`],
        sense: T > 100 ? "The electrons actually come loose well below this temperature, because a free one has so many places to go and hardly ever finds its way back." : "Even in liquid nitrogen, at 77 K, nearly all of these electrons are free. They only stay with their atoms near the temperature of liquid helium.",
        proof: () => solve((t) => K_EV * t - cloud(eps, m).binding, 0.1, 5000),
      });
    }
    if (kind === "touch") {
      const n = (2 * a) ** 3 * dense;
      return asked(r, {
        question: `${given}. It has ${dense} atoms in each cubic nanometer, and in hydrogen the radius is 0.053 nm. Someone keeps adding ${donor}. Imagine the ${donor} atoms sitting in an even grid of cubes. The electron clouds of neighbors start to touch when there's one ${donor} atom for how many atoms of the crystal?`,
        right: { value: n, why: `Each cloud has a radius of ${num(A, 4)} nm, so neighbors touch at ${num(2 * a, 4)} nm. A cube that wide holds ${num(n)} atoms.` },
        wrong: [
          { value: a ** 3 * dense, why: "You used one radius as the distance. Both neighbors have a cloud, so they touch when they're two radii apart.", mistake: "one-part-only", work: [`${num(A, 4)}³ × ${dense} = ${num(a ** 3 * dense)}`] },
          { value: (4 / 3) * Math.PI * a ** 3 * dense, why: "That's how many atoms are inside one cloud. But balls that touch in a grid leave gaps between them.", mistake: "stopped-early", work: [`4/3 π × ${num(A, 4)}³ × ${dense} = ${num((4 / 3) * Math.PI * a ** 3 * dense)}`] },
          { value: (2 * 0.053 * eps) ** 3 * dense, why: "You left the mass out of the radius. The lighter electron spreads farther, so the clouds touch much sooner.", mistake: "one-part-only", work: [`2 × 0.053 × ${eps} = ${num(2 * 0.053 * eps)} nm`, `${num(2 * 0.053 * eps)}³ × ${dense} = ${num((2 * 0.053 * eps) ** 3 * dense)}`] },
        ],
        typed: { unit: "atoms", hint: `How far apart are two ${donor} atoms when their clouds touch? Each one has a cube that wide to itself.` },
        solution: [`The radius of a cloud is 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm.`, `Two neighbors touch when they're two radii apart, ${num(2 * a, 4)} nm.`, `In the grid, each ${donor} atom then has a cube of ${num(2 * a, 4)}³ = ${num((2 * a) ** 3)} cubic nanometers.`, `With ${dense} atoms in each cubic nanometer, that makes one ${donor} atom for about ${num(n)} atoms of the crystal.`],
        sense: "From about here on, electrons can pass from one foreign atom to the next, and the crystal conducts even near absolute zero. In experiments it takes several times fewer foreign atoms than this, because the clouds have fuzzy edges and reach farther than one radius.",
        proof: () => solve((x) => Math.cbrt(x / dense) - 2 * cloud(eps, m).radius, 1, 1e8),
      });
    }
    const seen = round(1000 * E, 2), back = (seen / 1000) * eps ** 2 / 13.6;
    return asked(r, {
      question: `In ${crystal} the electric force is ${eps} times weaker than in empty space. Measurements with far infrared light show that the extra electron of ${donor} is held there with ${num(seen)} thousandths of an eV. Treat it like hydrogen. What fraction of its normal mass does the electron seem to have?`,
      right: { value: back, why: `Solve E = 13.6 × (m*/m) ÷ ε² for the mass: m*/m = ${num(seen / 1000)} × ${eps}² ÷ 13.6 = ${num(back)}.` },
      wrong: [
        { value: back / eps, why: "You used ε only once. It weakens the energy in two ways.", mistake: "counts-twice", work: [`${num(seen / 1000)} × ${eps} ÷ 13.6 = ${num(back / eps)}`] },
        { value: seen / 13600, why: "You blamed it all on the mass. But the crystal also weakens the force, and that alone makes the energy much smaller.", mistake: "one-part-only", work: [`${num(seen / 1000)} ÷ 13.6 = ${num(seen / 13600)}`] },
        { value: 1 / back, why: "You have it upside down. This is how many times lighter it seems.", mistake: "upside-down", work: [`13.6 ÷ (${num(seen / 1000)} × ${eps}²) = ${num(1 / back)}`] },
        { value: back * 1000, why: "You used the thousandths of an eV as if they were whole ones.", mistake: "units-mixed", work: [`${num(seen)} × ${eps}² ÷ 13.6 = ${num(back * 1000)}`] },
      ],
      typed: { unit: "× the normal mass", hint: "Solve E = 13.6 × (m*/m) ÷ ε² for the mass, and watch out for the thousandths." },
      solution: [`It's like hydrogen, but with a weaker force and a different mass: E = 13.6 eV × (m*/m) ÷ ${eps}².`, `Solve for the mass: m*/m = E × ${eps}² ÷ 13.6.`, `E is ${num(seen / 1000)} eV. So m*/m = ${num(seen / 1000)} × ${num(eps ** 2)} ÷ 13.6 = ${num(back)}.`],
      sense: "It seems much lighter than it is, because its wave passes so easily from atom to atom. In crystals like this one, values between 0.01 and 0.5 are common.",
      proof: () => solve((x) => 1000 * cloud(eps, x).binding - seen, 0.0005, 5),
    });
  },
};

/** Whole numbers that fit: electrons, holes, and what the pure crystal has of each. The product of the first two is the square of the third. */
const PAIRS = [[4, 1, 2], [9, 1, 3], [8, 2, 4], [16, 1, 4], [25, 1, 5], [9, 4, 6], [12, 3, 6], [18, 2, 6], [36, 1, 6], [16, 4, 8], [32, 2, 8], [27, 3, 9], [20, 5, 10], [25, 4, 10], [50, 2, 10], [18, 8, 12], [36, 4, 12], [48, 3, 12], [28, 7, 14], [25, 9, 15], [45, 5, 15], [32, 8, 16], [27, 12, 18], [40, 10, 20], [80, 5, 20], [50, 8, 20], [45, 20, 30], [60, 15, 30], [90, 10, 30], [100, 9, 30]] as const;
/** Lets pairs form at a steady pace and vanish as often as they meet, step by step, until nothing changes: [electrons, holes]. */
const settle = (pure: number, extra: number): [number, number] => {
  let p = pure;
  for (let i = 0; i < 20000; i++) p += (0.2 / (pure + Math.abs(extra))) * (pure * pure - p * (p + extra));
  return [p + extra, p];
};
const SCALES = [[1e12, "million million"], [1e9, "thousand million"], [1e6, "million"], [1e3, "thousand"]] as const;
/** 5 × 10⁷ as "50 million", with the scale apart. */
const scaled = (x: number): [number, string] => { const [size, word] = SCALES.find(([s]) => x >= s * 0.999) ?? [1, ""]; return [x / size, word]; };
/** A divisor stands in brackets when it is written with a power of ten. */
const br = (x: number, digits = 3) => { const t = num(x, digits); return t.includes("×") || t.startsWith("10⁻") ? `(${t})` : t; };
/** "1 hole", "5 holes". */
const some = (n: number, words: string) => `${num(n)} ${n === 1 ? words.slice(0, -1) : words}`;
const DONORS = ["phosphorus", "arsenic", "antimony"] as const, ACCEPTORS = ["boron", "gallium", "aluminum"] as const;

const steadyProduct: Idea = {
  id: "steady-product", name: "Neutral, with a product that stays",
  spot: "The question gives numbers of free electrons, holes, donors or acceptors in a crystal, or asks what warming does to them.",
  teach: [
    "Think of a dance hall. Every minute the same number of couples comes in, and on the floor they split up and wander around. Whenever two single people bump into each other, they leave together. After a while, as many are leaving as coming in. How many are on the floor by then depends on how often they bump into each other, and that's proportional to one crowd times the other.",
    "Now a hundred more of one kind walk in, all alone. The others find a partner much sooner, so there are fewer and fewer of them. But the door still lets in the same number of couples, so the bumping has to be as frequent as before. That means one crowd times the other comes back to its old value.",
    "In a crystal, the couples are pairs of an electron and a hole, and heat is the door. In pure silicon there are 10¹⁰ of each in a cubic centimeter, so the product is 10²⁰. Add 10¹⁵ donors, and you get 10¹⁵ electrons and only 10⁵ holes.",
    "There's a second rule. The crystal stays neutral, so electrons = holes + donors that have lost their electron. Together the two rules fix both numbers. And if the crystal gets warmer, more couples come through the door, so the product rises quickly.",
  ],
  see: {
    demo: { plot: "dopedpairs" },
    guess: "Set the pure crystal to 4 electrons. With 0 donors you'll read 4 and 4. Now go to 6 donors. If the holes stayed at 4, there would be 10 electrons. What do you expect? Then try −6, which means 6 acceptors.",
    saw: "With 6 donors there are 8 electrons and 2 holes. They differ by 6, and 8 × 2 is still 16. With 6 acceptors it's exactly the other way around. No matter how far you go, the product stays at 16.",
  },
  plan: [
    "Find the product in the pure crystal, electrons × holes, where both are equal.",
    "The crystal is neutral, so electrons − holes = donors − acceptors.",
    "If there are many more foreign atoms than pairs, the majority equals their number, and the minority is the product divided by it.",
    "Otherwise, find two numbers with that difference and that product.",
    "If it gets warmer, change the product first, then do the same again.",
  ],
  say: {
    ask: "You only add donors, and nobody touches the holes. Why are there fewer holes afterward?",
    points: ["Heat makes pairs at the same rate as before", "With more electrons around, each hole meets one sooner and disappears", "So there are fewer holes at any moment", "Electrons times holes goes back to its old value"],
    model: "Heat makes new pairs at the same rate, with or without donors. But now each hole is wandering among many more electrons, so it runs into one much sooner and disappears. Since holes don't last as long, there are fewer of them at any moment. Things settle when as many pairs disappear as are made, and that's when electrons times holes is back at its old value.",
  },
  step: "A product that stays",
  before: { lesson: "evaporation-and-reactions", what: "how two rates balance, and how the energy a step costs shows up in an exponent" },
  make: (r, level): Made | null => {
    const donors = r.chance(0.5), atom = r.pick(donors ? DONORS : ACCEPTORS), [many, few] = donors ? (["electrons", "holes"] as const) : (["holes", "electrons"] as const), kind = donors ? "donors" : "acceptors", type = donors ? "n-type" : "p-type";
    if (level === 1) {
      if (r.chance(0.18)) {
        const front = r.pick([1, 2, 5]), power = r.int(14, 18), who = r.pick(PEOPLE), crystal = r.pick(["silicon", "germanium"]);
        return {
          question: `${who} puts ${pow(front, power)} ${atom} atoms into each cubic centimeter of ${crystal}, and it becomes ${type}. What's the charge of the whole piece now?`,
          right: { text: "Zero, it's as neutral as before", value: "zero", why: donors ? "Each donor brought one extra electron, but also one extra proton." : "Each acceptor has one electron less than an atom of the crystal, but also one proton less." },
          wrong: [
            { text: `${donors ? "Negative" : "Positive"}, because that's what the letter ${donors ? "n" : "p"} stands for`, value: "letter", why: `The letter says that most of the free charges are ${many}. It doesn't count the fixed charges of the ${atom} atoms.`, mistake: "letter-is-charge" },
            { text: `${donors ? "Positive, because the donors give away electrons" : "Negative, because the acceptors take electrons"}`, value: "fixed", why: `The ${atom} atoms do become ${donors ? "positive" : "negative"} charges. But the ${donors ? "electrons they gave away are" : "electrons they took came from"} ${donors ? "still in the crystal" : "the crystal itself, and the holes are still there"}.`, mistake: "one-part-only" },
          ],
          solution: [`A single ${atom} atom is neutral. It has ${donors ? "one more electron and one more proton" : "one fewer electron and one fewer proton"} than an atom of ${crystal}.`, `Neutral atoms added to a neutral crystal make a neutral crystal. ${donors ? "The electrons may wander around, but they stay inside." : "The holes may wander around, but they stay inside."}`],
          sense: "Otherwise you'd get a shock from every chip you touched.",
          proof: () => { let charge = 0; const own = crystal === "silicon" ? 14 : 32, other = donors ? own + 1 : own - 1; for (let i = 0; i < 1000; i++) charge += i % 100 === 0 ? other - other : own - own; return charge === 0 ? "zero" : charge > 0 ? "fixed" : "letter"; },
        };
      }
      const askMany = r.chance(0.5), [big, small, pure] = r.pick(askMany ? PAIRS : PAIRS.filter((p) => p[1] > 1)), extra = big - small, value = askMany ? big : small;
      return asked(r, {
        question: `A tiny piece of pure crystal has ${pure} free electrons and ${pure} holes on average. Now you add ${extra} ${atom} atoms. They're ${kind}, and each ${donors ? "gives one electron" : "makes one hole"}. How many ${askMany ? many : few} are there once things have settled?`,
        right: { value, why: `${big} − ${small} = ${extra} and ${big} × ${small} = ${big * small}, so both rules hold.` },
        wrong: askMany
          ? [
              { value: pure + extra, why: `You added ${extra} to the ${pure} that were there. But some of them meet ${few} and disappear, until the product is right again.`, mistake: "others-stay", work: [`${pure} + ${extra} = ${pure + extra}`] },
              { value: extra, why: `You only counted the ones from the ${atom} atoms. Heat still makes a few pairs of its own.`, mistake: "one-part-only" },
              { value: small, why: `That's the number of ${few}, the minority.`, mistake: "lost-direction" },
              { value: pure * pure, why: "That's the product of the two numbers. You still have to split it into two numbers with the right difference.", mistake: "stopped-early", work: [`${pure} × ${pure} = ${pure * pure}`] },
            ]
          : [
              { value: pure, why: `You left the ${few} as they were. But there are more ${many} now, so the ${few} meet one sooner and disappear.`, mistake: "others-stay" },
              { value: round((pure * pure) / extra, 4), why: `You divided by the ${extra} from the ${atom} atoms alone. Heat makes some ${many} too, and here they matter.`, mistake: "one-part-only", work: [`${pure * pure} ÷ ${extra} = ${num((pure * pure) / extra)}`] },
              { value: big, why: `That's the number of ${many}, the majority.`, mistake: "lost-direction" },
            ],
        typed: { unit: askMany ? many : few, hint: `The two numbers differ by ${extra}, and their product is what it was: ${pure} × ${pure}.` },
        solution: [`The crystal stays neutral, so there are ${extra} more ${many} than ${few}.`, `The temperature hasn't changed, so the product is still ${pure} × ${pure} = ${pure * pure}.`, `The two numbers that differ by ${extra} and multiply to ${pure * pure} are ${big} and ${small}. So there are ${big} ${many} and ${some(small, few)}.`],
        sense: `There are more ${many} and fewer ${few} than before, but neither number can ever reach zero.`,
        proof: () => { const [n, p] = settle(pure, extra); return askMany ? n : p; },
      });
    }
    const [where, front, power] = r.pick([["Pure silicon at room temperature", 1, 10], ["Pure silicon at room temperature", 1, 10], ["Pure silicon at about 100 °C", 1, 12], ["Pure silicon at about 150 °C", 1, 13], ["Pure germanium at room temperature", 2, 13]] as const), pure = front * 10 ** power, square = pure * pure;
    if (level === 2) {
      if (r.chance(0.25)) {
        const [big, small, i] = r.pick(PAIRS), shift = r.pick([1, 10, 100]), unit = r.pick(["thousand", "million"]);
        return asked(r, {
          question: `Someone counts ${num(big * shift)} ${unit} free electrons and ${num(small * shift)} ${unit} holes in each cubic centimeter of a crystal. How many ${unit} free electrons would the same crystal have if it were pure, at the same temperature?`,
          right: { value: i * shift, why: `The product is the same in the pure crystal, and there both numbers are equal: √(${num(big * shift)} × ${num(small * shift)}) = ${num(i * shift)}.` },
          wrong: [
            { value: ((big + small) / 2) * shift, why: "You took the average of the two. But it's the product that stays the same, not the sum.", mistake: "others-stay", work: [`(${num(big * shift)} + ${num(small * shift)}) ÷ 2 = ${num(((big + small) / 2) * shift)}`] },
            { value: (big - small) * shift, why: "That's how many more donors than acceptors there are. In the pure crystal there aren't any.", mistake: "stopped-early", work: [`${num(big * shift)} − ${num(small * shift)} = ${num((big - small) * shift)}`] },
            { value: small * shift, why: "The number of holes doesn't stay the same. The donors have reduced it, and without them there would be more.", mistake: "others-stay" },
          ],
          typed: { unit, hint: "Electrons times holes is the same with and without donors. In the pure crystal, both numbers are equal." },
          solution: ["Electrons times holes depends only on the crystal and its temperature.", `Leave out the word “${unit}” for a moment. The product here is ${num(big * shift)} × ${num(small * shift)} = ${num(big * small * shift * shift)}.`, `In the pure crystal the two are equal, so each is the square root of that, ${num(i * shift)}. That means ${num(i * shift)} ${unit}.`],
          sense: "It's between the two numbers, but closer to the smaller one than their average is.",
          proof: () => solve((q) => settle(q, big - small)[1] - small, 0.5, 200) * shift,
        });
      }
      const f = r.pick([1, 2, 4, 5, 8]), low = power === 13 ? 15 : power + 4, up = r.int(low, Math.min(18, low + 4)), N = f * 10 ** up, rare = square / N;
      if (r.chance(0.25)) {
        const times = N / (2 * pure), [t, word] = scaled(times);
        return asked(r, {
          question: `${where} has ${pow(front, power)} free electrons and just as many holes in each cubic centimeter. Now you add ${pow(f, up)} ${atom} atoms per cubic centimeter, which are ${kind}. How many times as many free charges are there now, counting electrons and holes together?`,
          right: { value: t, why: `Before, there were 2 × ${pow(front, power)}. Now there are about ${pow(f, up)}, nearly all of them ${many}.` },
          wrong: [
            { value: 2 * t, why: "You only compared with the electrons of the pure crystal. It has just as many holes, too.", mistake: "one-part-only", work: [`${pow(f, up)} ÷ ${pow(front, power)} = ${num(2 * times)}`] },
            { value: 4 * t, why: `You counted ${pow(f, up)} of both kinds now, and only one kind before. But now there are only that many ${many} and hardly any ${few}, while the pure crystal has equal numbers of both.`, mistake: "one-part-only", work: [`2 × ${pow(f, up)} ÷ ${pow(front, power)} = ${num(4 * times)}`] },
          ],
          typed: { unit: word ? `${word} times` : "times", hint: "Count both kinds before and both kinds after. Which of the four numbers are large enough to matter?" },
          solution: [`Before: ${pow(front, power)} electrons and ${pow(front, power)} holes, together ${pow(2 * front, power)}.`, `After: about ${pow(f, up)} ${many}, one for each ${atom} atom. There are so few ${few} left that we can ignore them.`, `${pow(f, up)} ÷ ${par(2 * front, power)} = ${num(times)}.`],
          sense: "It takes only one foreign atom among many thousands or millions to do that. That's why chips need such clean crystals to begin with.",
          proof: () => { const [n, p] = [N / 2 + Math.hypot(N / 2, pure), square / (N / 2 + Math.hypot(N / 2, pure))]; return (n + p) / (2 * pure) / (times / t); },
        });
      }
      const [v, word] = scaled(rare), size = rare / v;
      if (rare < 50 || v > 999) return null;
      return asked(r, {
        question: `${where} has ${pow(front, power)} free electrons and ${pow(front, power)} holes in each cubic centimeter. You add ${pow(f, up)} ${atom} atoms per cubic centimeter, which are ${kind}. ${word ? `How many ${word} ${few}` : `How many ${few}`} are left in each cubic centimeter?`,
        right: { value: v, why: `The product has to stay (${pow(front, power)})² = ${pow(front * front, 2 * power)}. Divide that by ${pow(f, up)} ${many}, and you get ${num(rare)}.` },
        wrong: [
          { value: pure / size, why: `You left the ${few} as they were. But with so many ${many} around, they don't last nearly as long.`, mistake: "others-stay" },
          { value: N / pure / size, why: "You divided the new number by the old one. That tells you how many times larger the majority has become, not how many of the minority are left.", mistake: "upside-down", work: [`${pow(f, up)} ÷ ${pow(front, power)} = ${num(N / pure)}`] },
          { value: N / size, why: `That's the number of ${many}, one from each ${atom} atom. The question asks for the other kind.`, mistake: "stopped-early" },
          { value: (2 * square) / N / size, why: "You put an extra 2 in for the two kinds. But the product is one number times the other, without a 2.", mistake: "counts-twice", work: [`2 × ${pow(front * front, 2 * power)} ÷ ${par(f, up)}`] },
        ],
        typed: { unit: word ? `${word} ${few}` : few, hint: `The product of the two numbers is still ${pow(front * front, 2 * power)}. And the ${many} are now about as many as the ${atom} atoms.` },
        solution: [`In the pure crystal the product is ${pow(front, power)} × ${pow(front, power)} = ${pow(front * front, 2 * power)}.`, `There are vastly more ${atom} atoms than pairs. So there are now about ${pow(f, up)} ${many}.`, `The product hasn't changed, so the number of ${few} is ${pow(front * front, 2 * power)} ÷ ${par(f, up)} = ${num(rare)}${word ? `, or ${num(v)} ${word}` : ""}.`],
        sense: `Before, there were ${num(pure / rare)} times as many. With so many ${many} around, the ${few} don't last long.`,
        proof: () => solve((p) => (p + N) * p - square, 0, pure) / size,
      });
    }
    const story = r.pick(["both", "both", "warm", "hot"] as const);
    if (story === "both") {
      const d = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), c = r.pick([1, 2, 3, 4, 5, 6, 7].filter((x) => x < d)), up = r.int(14, 17), net = d - c, N = net * 10 ** up, rare = 1e20 / N, [v, word] = scaled(rare), size = rare / v, other = r.pick(donors ? ACCEPTORS : DONORS);
      if (v < 1) return null;
      return asked(r, {
        question: `A piece of silicon was doped twice. First it got ${pow(c, up)} ${other} atoms per cubic centimeter, which are ${donors ? "acceptors" : "donors"}. Then it got ${pow(d, up)} ${atom} atoms per cubic centimeter, which are ${kind}. Pure silicon would have 10¹⁰ free electrons and 10¹⁰ holes in that volume. How many ${word ? `${word} ` : ""}${few} are in each cubic centimeter now?`,
        right: { value: v, why: `${pow(d, up)} − ${pow(c, up)} = ${pow(net, up)} ${many} are left over. That leaves 10²⁰ ÷ ${par(net, up)} = ${num(rare)} ${few}.` },
        wrong: [
          { value: 1e20 / (d * 10 ** up) / size, why: `You left out the ${other}. ${donors ? "Its holes use up some of the electrons" : "Its electrons fill some of the holes"}, so there are fewer ${many} left.`, mistake: "one-part-only", work: [`10²⁰ ÷ ${par(d, up)} = ${num(1e20 / (d * 10 ** up))}`] },
          { value: 1e20 / ((d + c) * 10 ** up) / size, why: "You added the two kinds of foreign atoms. But one kind makes electrons and the other makes holes, and those meet and disappear.", mistake: "lost-direction", work: [`${pow(d, up)} + ${pow(c, up)} = ${pow(d + c, up)}`, `10²⁰ ÷ ${par(d + c, up)} = ${num(1e20 / ((d + c) * 10 ** up))}`] },
          { value: 1e20 / (c * 10 ** up) / size, why: `You only used the first doping. The second one is stronger and made the crystal ${type}.`, mistake: "one-part-only", work: [`10²⁰ ÷ ${par(c, up)} = ${num(1e20 / (c * 10 ** up))}`] },
          { value: 1e10 / size, why: "That's the number in pure silicon. Doping changes both kinds.", mistake: "others-stay" },
        ],
        typed: { unit: word ? `${word} ${few}` : few, hint: `The crystal is neutral. So how many more ${many} than ${few} are there?` },
        solution: [`Each ${atom} atom makes one of the ${many}, and each ${other} atom one of the ${few}. When they meet, both disappear.`, `So ${pow(d, up)} − ${pow(c, up)} = ${pow(net, up)} ${many} are left over. The crystal is ${type}.`, `The product is still 10¹⁰ × 10¹⁰ = 10²⁰.`, `So there are 10²⁰ ÷ ${par(net, up)} = ${num(rare)} ${few}${word ? `, or ${num(v)} ${word}` : ""}.`],
        sense: "This is how chips are made. The same spot is doped again and again, more heavily each time, and it switches type each time.",
        proof: () => solve((p) => p * (p + d * 10 ** up - c * 10 ** up) - 1e20, 0, 1e10) / size,
      });
    }
    const [crystal, G] = r.pick([["silicon", 1.12], ["germanium", 0.67], ["gallium arsenide", 1.42]] as const);
    if (story === "warm") {
      const T = r.pick([310, 315, 320, 325, 330, 340, 350, 360]), x1 = G / (K_EV * 300), x2 = G / (K_EV * T), up = Math.exp(x1 - x2), what = r.pick(["product", "pure", "rare"] as const), value = what === "pure" ? Math.sqrt(up) : up;
      if (value > 2000) return null;
      return asked(r, {
        question: `The gap of ${crystal} is ${G} eV. ${what === "product" ? "A piece of it" : what === "pure" ? `A piece of pure ${crystal}` : `A piece with many ${kind}`} is warmed from 300 K to ${T} K. How many times ${what === "product" ? "as large is the product of electrons and holes then" : what === "pure" ? "as many free electrons does it have then" : `as many ${few} does it have then`}? Use only the exponential from Boltzmann's law, with k = 8.617 × 10⁻⁵ eV per kelvin.`,
        right: { value, why: `G/(k T) drops from ${num(x1, 5)} to ${num(x2, 5)}, so the product grows by e^(${num(x1 - x2, 4)}) = ${num(up)}.${what === "pure" ? ` In a pure crystal both kinds share this equally, so each grows by √${num(up)} = ${num(value)}.` : what === "rare" ? ` The ${many} come from the ${kind}, so their number stays the same, and the ${few} take the whole factor.` : ""}` },
        wrong: [
          { value: what === "pure" ? up : Math.sqrt(up), why: what === "pure" ? "That's the product of electrons and holes. In a pure crystal both grow equally, so each gets only the square root." : what === "rare" ? `The square root is for a pure crystal, where both kinds grow equally. Here the number of ${many} is fixed, so the ${few} take the whole factor.` : "The square root is for just one kind in a pure crystal. The question asks for the product of both.", mistake: "counts-twice", work: [what === "pure" ? `e^(${num(x1 - x2, 4)}) = ${num(up)}` : `√${num(up)} = ${num(Math.sqrt(up))}`] },
          { value: T / 300, why: "You let it grow in proportion to the temperature. But here the temperature is in an exponent.", mistake: "grows-evenly", work: [`${T} ÷ 300 = ${num(T / 300)}`] },
          { value: 1 / value, why: "The sign in the exponent got flipped. Heat makes more pairs, not fewer.", mistake: "lost-direction", work: [`e^(−${num(x1 - x2, 4)})${what === "pure" ? ", then the square root," : ""} = ${num(1 / value)}`] },
          { value: x1 - x2, why: "That's only the change in the exponent. You still have to take e to that power.", mistake: "stopped-early", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(x1 - x2)}`] },
        ],
        typed: { unit: "times", hint: "The product goes as e^(−G/(k T)). Work out G/(k T) for both temperatures and subtract." },
        solution: [`The product goes mostly as e^(−G/(k T)).`, `At 300 K: ${G} ÷ (8.617 × 10⁻⁵ × 300) = ${num(x1, 5)}. At ${T} K: ${G} ÷ (8.617 × 10⁻⁵ × ${T}) = ${num(x2, 5)}.`, `The exponent changes by ${num(x1 - x2, 4)}, so the product grows by e^(${num(x1 - x2, 4)}) = ${num(up)}.`, ...(what === "pure" ? [`In the pure crystal there are as many electrons as holes, so each grows by the square root: √${num(up)} = ${num(value)}.`] : what === "rare" ? [`The ${many} come from the ${kind}, and their number doesn't change. So the ${few} have to grow by the whole factor.`] : [])],
        sense: `The temperature itself only went up by ${num((T / 300 - 1) * 100)}%. A small change in an exponent makes a big difference in the result.`,
        proof: () => { const grown = Math.exp(area((t) => G / (K_EV * t * t), 300, T)); return what === "pure" ? Math.sqrt(grown) : grown; },
      });
    }
    const [big, small, i] = r.pick(PAIRS.filter((p) => p[2] >= 4)), pw = r.int(13, 15), extra = big - small, share = (100 * extra) / big;
    if (share < 12) return null;
    return asked(r, {
      question: `A silicon chip gets so hot that pure silicon would have ${pow(i, pw)} free electrons and as many holes in each cubic centimeter. The chip has ${pow(extra, pw)} ${kind} per cubic centimeter. What percentage of its ${many} comes from the ${kind}?`,
      right: { value: share, why: `Now there are ${pow(big, pw)} ${many} and ${pow(small, pw)} ${few}. Of every ${big} ${many}, ${extra} come from the ${kind}: ${num(share)}%.` },
      wrong: [
        { value: (100 * extra) / (extra + i), why: `You added the pairs of the pure crystal to the ${kind}. But some of those pairs have disappeared, because there are more ${many} to run into now.`, mistake: "others-stay", work: [`${extra} + ${i} = ${extra + i}`, `${extra} ÷ ${extra + i} = ${num((100 * extra) / (extra + i))}%`] },
        { value: 100 - share, why: "That's the part heat has made. The question asks for the other part.", mistake: "stopped-early", work: [`${small} ÷ ${big} = ${num(100 - share)}%`] },
        { value: 100, why: `That's true in a cool chip, where the pairs hardly matter. In this heat they do.`, mistake: "one-part-only" },
      ],
      typed: { unit: "%", hint: `Find two numbers that differ by ${extra} and whose product is ${i} × ${i}.` },
      solution: [`Count in units of 10${raised(pw)}. The crystal is neutral, so there are ${extra} more ${many} than ${few}.`, `The product must be ${i} × ${i} = ${i * i}.`, `Both are true for ${big} ${many} and ${some(small, few)}, since ${big} − ${small} = ${extra} and ${big} × ${small} = ${i * i}.`, `So ${extra} of every ${big} come from the ${kind}: ${num(share)}%. Heat made the other ${small === 1 ? "one" : small}.`],
      sense: `In a cool chip it would be nearly 100%. When heat takes over, all parts of the chip start to act alike, and it stops working.`,
      proof: () => { const [n] = settle(i, extra); return (100 * extra) / n; },
    });
  },
};

/** Which edge takes which sign: works out the sideways push q v × B with arrows, for a current to the right. */
const edges = (charge: 1 | -1, current: 1 | -1, field: 1 | -1) => {
  const v = charge * current, push = -charge * v * field;
  return { upper: push > 0 ? charge : -charge };
};
/** The sideways voltage from counting: how fast the carriers must go to bring this current, and when the piled-up charge stops them. All in meters, amperes, tesla. */
const sideways = (I: number, B: number, N: number, thick: number, wide = 0.004) => {
  const per = N * wide * thick * CHARGE, v = I / per;
  let E = 0;
  for (let i = 0; i < 60; i++) E += 0.5 * (v * B - E);
  return E * wide;
};

const hall: Idea = {
  id: "hall", name: "Pushed to the edge: which carriers, and how many",
  spot: "A strip carries a current in a magnetic field, and there's a voltage across it from edge to edge. You're asked for its size, its sign, or what it tells you about the carriers.",
  teach: [
    "Picture people walking down a wide hallway while a strong wind blows from the side. They drift toward one wall. Soon it's so crowded there that the crowd pushes back, and the people who come later walk straight on. Now look only at the wall. How crowded it is tells you how fast they're walking, and who's standing there tells you who's walking.",
    "In the strip, the wind is the magnetic push q v B, and the crowd at the edge is charge, which pushes back with q E. When the two are equal, E = v B. So carriers moving at 10 m/s in a field of 0.5 tesla need 5 volts per meter, or 5 millivolts across 1 mm.",
    "But how fast do they move? You can get the same current from many slow carriers or a few fast ones. If there are only a few, they have to run, and that makes the sideways voltage large. That's why the number N is on the bottom: voltage = I B/(N q × thickness). The width cancels. In a wider strip the carriers move more slowly, but the voltage adds up over more millimeters.",
    "Now the sign. Change plus into minus, and two things reverse: which way the carriers move, and which way a carrier with that motion gets pushed. So both kinds go to the same edge, and whatever collects there has the sign of the carriers.",
  ],
  plan: [
    "For the sign, remember that both kinds are pushed to the same edge. The sign you find there is the sign of the carriers.",
    "Convert everything into amperes, tesla and meters. A cubic meter is a million cubic centimeters.",
    "In balance E = v B. Across the width w, the voltage is E × w.",
    "If you don't know v, use voltage = I B ÷ (N q × thickness).",
    "Check that fewer carriers would give more voltage.",
  ],
  say: {
    ask: "Why are magnetic field sensors made of semiconductors and not of copper, which conducts so much better?",
    points: ["The sideways push is proportional to the speed of the carriers", "Copper has a huge number of carriers, so they just creep along", "A semiconductor has few, so they have to run to carry the same current", "The voltage is millions of times larger"],
    model: "The voltage across the strip comes from the magnetic field pushing on moving charges, and the faster they move, the harder the push. Copper has so many electrons that they just creep along, even when the current is large. A semiconductor has millions of times fewer, so to carry the same current they have to run, and the field pushes them sideways much harder. That makes the voltage millions of times larger, which is why it's easy to measure.",
  },
  step: "How far does the charge pile up?",
  before: { lesson: "electromagnetism", what: "the push q v B on a moving charge, at right angles to its motion" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["sign", "sign", "speed", "voltage", "voltage"] as const);
      if (kind === "sign") {
        const upper = r.chance(0.5), way = r.pick(["right", "left"] as const), minus = r.chance(0.5), read = r.chance(0.5), stuff = r.pick(["a slice of silicon", "a slice of germanium", "a strip of an unknown metal", "a flake of a new crystal", "a strip of gallium arsenide"]);
        const [edge, far] = upper ? ["upper", "lower"] : ["lower", "upper"], shown = read ? edge : far, sign = (read ? minus : !minus) ? "negative" : "positive", q = minus ? -1 : 1;
        return {
          question: `The current in ${stuff} goes to the ${way}. The magnetic field would push positive charges moving to the ${way} to the ${edge} edge. A voltmeter shows that the ${shown} edge is ${sign}. What carries the current?`,
          right: { text: minus ? "Mostly electrons" : "Mostly holes", value: minus ? "electrons" : "holes", why: `Whatever the carriers are, they're pushed to the ${edge} edge. That edge is ${minus ? "negative" : "positive"}, and so are they.` },
          wrong: [
            { text: minus ? "Mostly holes" : "Mostly electrons", value: minus ? "holes" : "electrons", why: `Then the ${edge} edge, where the carriers collect, would be ${minus ? "positive" : "negative"}. Both kinds are pushed to that same edge, because when you flip the sign of the charge, the motion reverses too.`, mistake: "current-is-electrons" },
            { text: "You can't tell, because both kinds are pushed to the same edge", value: "unknown", why: "It's true that they're pushed to the same edge. But they bring opposite charges with them, and that's what the voltmeter shows.", mistake: "one-part-only" },
          ],
          solution: [`Positive charges would carry this current by moving to the ${way}, and they'd be pushed to the ${edge} edge.`, `Electrons carry it by moving to the ${way === "right" ? "left" : "right"}. Their motion and their charge are both reversed, so they're pushed to the ${edge} edge too.`, `The ${edge} edge is ${minus ? "negative" : "positive"}${read ? "" : `, because the ${far} one is ${sign}`}. So the carriers there are ${minus ? "electrons" : "holes"}.`],
          sense: minus ? "That's what you find in n-type crystals and most metals." : "That's what you find in p-type crystals, and also in a few metals, such as zinc.",
          proof: () => { const I = way === "right" ? 1 : -1, field = ([1, -1] as const).find((b) => (edges(1, I, b).upper > 0) === upper)!; for (const c of [1, -1] as const) { const up = edges(c, I, field).upper, seen = upper === read ? up : -up; if (seen === (sign === "positive" ? 1 : -1)) return c === 1 ? "holes" : "electrons"; } return q; },
        };
      }
      const v = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100]), B = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1, 1.5]), w = r.pick([1, 2, 3, 4, 5, 6, 8]), V = v * B * w, thing = r.pick(["strip", "sensor", "slice of a crystal"]);
      if (V > 500 || V < 0.4) return null;
      if (kind === "speed") return asked(r, {
        question: `In a ${thing} that's ${w} mm wide, a magnetic field of ${B} tesla pushes the carriers to the side. The voltage from edge to edge has settled at ${num(V)} mV. How fast do the carriers drift along the strip, in m/s?`,
        right: { value: v, why: `The sideways field is ${num(V)} mV ÷ ${w} mm = ${num(v * B)} V/m, and v = E/B = ${num(v * B)} ÷ ${B} = ${num(v)} m/s.` },
        wrong: [
          { value: v * B * B, why: "You multiplied by the field. But in a stronger field, slower carriers would give the same voltage.", mistake: "upside-down", work: [`${num(v * B)} × ${B} = ${num(v * B * B)}`] },
          { value: v * B, why: "That's the sideways electric field in volts per meter. It equals v B, so you still have to divide by B.", mistake: "stopped-early", work: [`${num(V)} ÷ ${w} = ${num(v * B)} V/m`] },
          { value: v * w, why: "You left out the width. To get a field from a voltage, you have to divide by the distance.", mistake: "one-part-only", work: [`${num(V)} ÷ ${B} = ${num(v * w)}`] },
        ],
        typed: { unit: "m/s", hint: "In balance E = v B, and E is the voltage divided by the width. Millivolts per millimeter are volts per meter." },
        solution: [`The electric field across the strip is the voltage divided by the width: ${num(V)} mV ÷ ${w} mm = ${num(v * B)} V/m.`, `In balance it cancels the magnetic push, so q E = q v B. That gives v = E ÷ B = ${num(v * B)} ÷ ${B} = ${num(v)} m/s.`],
        sense: "That's only the drift. Meanwhile, the carriers are dashing around in all directions, thousands of times faster.",
        proof: () => solve((x) => sideways(x * 1e21 * (w / 1000) * 1e-4 * CHARGE, B, 1e21, 1e-4, w / 1000) * 1000 - V, 0, 1000),
      });
      return asked(r, {
        question: `The carriers in a ${thing} drift along it at ${v} m/s. It's ${w} mm wide, and a magnetic field of ${B} tesla goes through its face. What voltage builds up from edge to edge, in millivolts?`,
        right: { value: V, why: `In balance E = v B = ${v} × ${B} = ${num(v * B)} V/m, and across ${w} mm that's ${num(V)} mV.` },
        wrong: [
          { value: v * B, why: "That's the field, in volts per meter. For the voltage you still need the width of the strip.", mistake: "stopped-early", work: [`${v} × ${B} = ${num(v * B)} V/m`] },
          { value: (v / B) * w, why: "You divided by the magnetic field. But a stronger field pushes harder, so more charge has to pile up.", mistake: "upside-down", work: [`${v} ÷ ${B} × ${w} = ${num((v / B) * w)}`] },
          { value: V / 1000, why: "This is in volts. In millivolts the number is a thousand times larger.", mistake: "units-mixed", work: [`${v} × ${B} × ${w / 1000} = ${num(V / 1000)} V`] },
        ],
        typed: { unit: "mV", hint: "The charge piles up until its electric field balances the magnetic push. How large is E then, and what voltage does that make across the whole width?" },
        solution: [`Charge piles up at the edge until q E = q v B. So E = v B = ${v} × ${B} = ${num(v * B)} V/m.`, `Across ${w} mm that's ${num(v * B)} × ${num(w / 1000)} = ${num(V / 1000)} V, or ${num(V)} mV.`],
        sense: "The number of carriers doesn't matter here, because we already know their speed. With more carriers and the same current, they'd be slower.",
        proof: () => sideways(v * 1e21 * (w / 1000) * 1e-4 * CHARGE, B, 1e21, 1e-4, w / 1000) * 1000,
      });
    }
    const [thing, use] = r.pick([["silicon", "in the wheel sensor of a car"], ["gallium arsenide", "in a compass chip"], ["indium arsenide", "in a laboratory probe"], ["silicon", "in the lid switch of a laptop"], ["germanium", "in a school experiment"], ["indium antimonide", "in an electric motor"]] as const);
    const f = r.pick([1, 2, 4, 5, 8]), up = r.int(20, 23), N = f * 10 ** up, t = r.pick([0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), I = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), B = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1]), below = N * 1.6e-19 * t * 1e-3, V = (I * 1e-3 * B) / below, mV = V * 1000;
    if (mV < 0.2 || mV > 400) return null;
    if (level === 2) return asked(r, {
      question: `A slice of ${thing} ${use} is ${num(t)} mm thick and has ${pow(f, up)} electrons per cubic meter. It carries a current of ${num(I)} mA in a magnetic field of ${num(B)} tesla. How large is the voltage across it, from edge to edge, in millivolts? (q is 1.6 × 10⁻¹⁹ coulombs.)`,
      right: { value: mV, why: `Current × field is ${num(I * B * 1e-3)}. N q × thickness is ${num(below)}. The first divided by the second is ${num(V)} V, or ${num(mV)} mV.` },
      wrong: [
        { value: mV / 1000, why: "You put the thickness in as millimeters. In meters it's a thousand times smaller, which makes the voltage a thousand times larger.", mistake: "units-mixed", work: [`${num(I * B * 1e-3)} ÷ (${num(N * 1.6e-19)} × ${num(t)}) = ${num(mV / 1e6)} V`] },
        { value: mV * 1000, why: "You put the milliamperes in as amperes. That makes the voltage a thousand times too large.", mistake: "units-mixed", work: [`${num(I)} × ${num(B)} ÷ ${br(below)} = ${num(V * 1000)} V`, `that is ${num(mV * 1000)} mV`] },
        { value: 1 / V, why: "You have the formula upside down. More current should give more voltage, so the current goes on top.", mistake: "upside-down", work: [`${num(below)} ÷ ${br(I * B * 1e-3)} = ${num(1 / V)}`] },
        { value: (I * B) / (N * 1.6e-19), why: "You left out the thickness. In a thinner slice there are fewer carriers for the same current, so they have to go faster.", mistake: "one-part-only", work: [`${num(I * B * 1e-3)} ÷ ${num(N * 1.6e-19)} = ${num((I * B * 1e-3) / (N * 1.6e-19))}`] },
      ],
      typed: { unit: "mV", hint: "Voltage = current × field ÷ (N q × thickness), with everything in amperes, tesla and meters." },
      solution: [`The electric field has to balance the magnetic push, so E = v B. And with N carriers in each cubic meter, the current tells us v. Together: voltage = I B ÷ (N q × thickness).`, `First put everything in meters and amperes: I = ${num(I / 1000)} A, thickness = ${num(t / 1000)} m.`, `Top: ${num(I / 1000)} × ${num(B)} = ${num(I * B * 1e-3)}.`, `Bottom: ${pow(f, up)} × 1.6 × 10⁻¹⁹ × ${num(t / 1000)} = ${num(below)}.`, `${num(I * B * 1e-3)} ÷ ${num(below)} = ${num(V)} V, which is ${num(mV)} mV.`],
      sense: `Copper has 8.5 × 10²⁸ electrons per cubic meter, so there it would be ${num(8.5e28 / N, 2)} times less. Here it's easy to measure.`,
      proof: () => sideways(I / 1000, B, (N * 1.6e-19) / CHARGE, t / 1000) * 1000,
    });
    const kind = r.pick(["count", "count", "field", "drift"] as const), w = r.pick([1, 2, 3, 4, 5]);
    if (kind === "count") {
      const seen = round(mV, 2), n = (I * 1e-3 * B) / ((seen / 1000) * 1.6e-19 * t * 1e-3) / 1e6, power = Math.floor(Math.log10(n) + 1e-9), value = n / 10 ** power, hole = r.chance(0.5);
      return asked(r, {
        question: `A slice of ${thing} is ${num(t)} mm thick and ${w} mm wide. With ${num(I)} mA in a field of ${num(B)} tesla, the voltage from edge to edge is ${num(seen)} mV, and the edge where the carriers collect is ${hole ? "positive" : "negative"}. How many ${hole ? "holes" : "free electrons"} are there per cubic centimeter, counted in units of 10${raised(power)}? (q is 1.6 × 10⁻¹⁹ coulombs.)`,
        right: { value, why: `N = I B ÷ (voltage × q × thickness) = ${num(n * 1e6)} per cubic meter. That's ${pow(round(value, 3), power)} per cubic centimeter.` },
        wrong: [
          { value: value / w, why: "You divided by the width as well. But it cancels, because a wider strip has slower carriers and the voltage adds up over more of it.", mistake: "one-part-only", work: [`${num(value)} ÷ ${w} = ${num(value / w)}`] },
          { value: value * 1000, why: `You put the ${num(I)} mA in as ${num(I)} A. That makes the number of carriers a thousand times too large.`, mistake: "units-mixed", work: [`${num(I)} × ${num(B)} ÷ ${br((seen / 1000) * 1.6e-19 * t * 1e-3)} = ${num(n * 1e9)} in a cubic meter`] },
          { value: value * 1e6, why: "That's the number in a cubic meter. A cubic centimeter is a millionth of that.", mistake: "units-mixed", work: [`N = ${num(n * 1e6)} in a cubic meter`] },
          { value: 1 / value, why: "You have the formula upside down. Fewer carriers give more voltage, so when you solve for N, the voltage goes on the bottom.", mistake: "upside-down", work: [`1 ÷ ${num(value)} = ${num(1 / value)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "Solve voltage = I B ÷ (N q × thickness) for N. That gives you the number in a cubic meter." },
        solution: [`Solve voltage = I B ÷ (N q × thickness) for N, and you get N = I B ÷ (voltage × q × thickness). You don't need the width.`, `Top: ${num(I / 1000)} × ${num(B)} = ${num(I * B * 1e-3)}.`, `Bottom: ${num(seen / 1000)} × 1.6 × 10⁻¹⁹ × ${num(t / 1000)} = ${num((seen / 1000) * 1.6e-19 * t * 1e-3)}.`, `N = ${num(n * 1e6)} per cubic meter. A cubic centimeter is a millionth of that, so it has ${num(n)}.`, `The sign at the edge says that they're ${hole ? "holes, so the slice is p-type" : "electrons, so the slice is n-type"}.`],
        sense: `The crystal has about 5 × 10²² atoms per cubic centimeter. So about one atom in ${num(5e22 / n, 1)} has been replaced, which is a normal amount of doping.`,
        proof: () => 10 ** solve((x) => seen - sideways(I / 1000, B, 10 ** x, t / 1000, w / 1000) * 1000, 15, 30) / 1e6 / 10 ** power,
      });
    }
    if (kind === "field") {
      const I2 = r.pick([1, 2, 3, 4, 5, 6, 8].filter((x) => x !== I)), V1 = round(mV, 2), B2 = r.pick([0.03, 0.06, 0.12, 0.15, 0.3, 0.35, 0.6, 0.75, 0.9]), V2 = round((((V1 * B2) / B) * I2) / I, 3), value = ((V2 / V1) * B * I) / I2;
      if (Math.abs(value / B - 1) < 0.1 || V2 < 0.1) return null;
      return asked(r, {
        question: `A magnetic sensor is tested in a known field. With ${num(I)} mA in ${num(B)} tesla, it shows ${num(V1)} mV. Then someone holds it next to a machine, and with ${num(I2)} mA it shows ${num(V2)} mV. How strong is the machine's magnetic field, in tesla?`,
        right: { value, why: `For each mA, the sensor gives ${num(V1 / I)} mV in ${num(B)} T and ${num(V2 / I2)} mV at the machine. So the field is ${num(B)} × ${num(V2 / I2)} ÷ ${num(V1 / I)} = ${num(value)} T.` },
        wrong: [
          { value: (B * V2) / V1, why: `You only compared the voltages. But the current is ${I2 > I ? "larger" : "smaller"} now, and that changes the voltage too.`, mistake: "one-part-only", work: [`${num(B)} × ${num(V2)} ÷ ${num(V1)} = ${num((B * V2) / V1)}`] },
          { value: (((B * V2) / V1) * I2) / I, why: "You put the currents in the wrong way around. More current gives more voltage in the same field, so you have to divide by the new one.", mistake: "upside-down", work: [`${num(B)} × ${num(V2)} ÷ ${num(V1)} × ${num(I2)} ÷ ${num(I)} = ${num((((B * V2) / V1) * I2) / I)}`] },
          { value: (((B * V1) / V2) * I2) / I, why: "The whole fraction is upside down. A larger voltage means a stronger field.", mistake: "upside-down", work: [`${num(B)} × ${num(V1)} ÷ ${num(V2)} × ${num(I2)} ÷ ${num(I)} = ${num((((B * V1) / V2) * I2) / I)}`] },
        ],
        typed: { unit: "T", hint: "You don't need the number of carriers or the thickness, because they're the same both times." },
        solution: ["The voltage is I B ÷ (N q × thickness). Everything on the bottom belongs to the sensor and doesn't change.", `So voltage ÷ current is proportional to the field. In the test it's ${num(V1)} ÷ ${num(I)} = ${num(V1 / I)} mV for each mA.`, `At the machine it's ${num(V2)} ÷ ${num(I2)} = ${num(V2 / I2)} mV for each mA.`, `The field is ${num(B)} × ${num(V2 / I2)} ÷ ${num(V1 / I)} = ${num(value)} T.`],
        sense: "The Earth's magnetic field is about 0.00005 T, and a strong magnet has about 1 T at its surface. This is in between.",
        proof: () => { const n = 10 ** solve((x) => sideways(I / 1000, B, 10 ** x, 1e-4) * 1000 - V1, 15, 30); return solve((b) => sideways(I2 / 1000, b, n, 1e-4) * 1000 - V2, 0, 10); },
      });
    }
    const across = round(mV, 3), v = across / w / B;
    if (v > 5000) return null;
    return asked(r, {
      question: `A slice of ${thing} is ${num(t)} mm thick and ${w} mm wide and carries ${num(I)} mA. In a field of ${num(B)} tesla, the voltage from edge to edge is ${num(across)} mV. How fast do the carriers drift along it, in m/s?`,
      right: { value: v, why: `E = ${num(across)} mV ÷ ${w} mm = ${num(across / w)} V/m, and v = E/B = ${num(v)} m/s.` },
      wrong: [
        { value: across / t / B, why: "You divided by the thickness. But the voltage is measured across the width.", mistake: "one-part-only", work: [`${num(across)} ÷ ${num(t)} = ${num(across / t)} V/m`, `${num(across / t)} ÷ ${num(B)} = ${num(across / t / B)}`] },
        { value: (across / w) * B, why: "You multiplied by the field. A stronger field makes more voltage at the same speed, so you have to divide by it.", mistake: "upside-down", work: [`${num(across / w)} × ${num(B)} = ${num((across / w) * B)}`] },
        { value: across / w, why: "That's the sideways electric field in V/m. In balance it equals v B, so divide by B.", mistake: "stopped-early", work: [`${num(across)} ÷ ${w} = ${num(across / w)} V/m`] },
      ],
      typed: { unit: "m/s", hint: "You don't need every number. In balance E = v B, no matter what the current and the thickness are." },
      solution: [`Which numbers matter? In balance q E = q v B, so v = E ÷ B. The current and the thickness aren't in it.`, `E is the voltage divided by the width: ${num(across)} mV ÷ ${w} mm = ${num(across / w)} V/m.`, `v = ${num(across / w)} ÷ ${num(B)} = ${num(v)} m/s.`, "You'd only need the current and the thickness to find out how many carriers there are."],
      sense: "In a copper wire the drift is usually less than a millimeter per second. Here there are far fewer carriers, so they have to go much faster.",
      proof: () => (I * 1e-3) / ((N * 1.6e-19) * (w * 1e-3) * (t * 1e-3)),
    });
  },
};

/** Climbs a hill in tiny steps. At each one the crowd thins out a little, as air does with height. Gives the voltage at which it is `times` rarer. */
const climb = (times: number, kT: number) => {
  const step = kT / 2000;
  let [left, V] = [1, 0];
  while (left * times > 1) { left *= (1 - step / kT / 2) / (1 + step / kT / 2); V += step; }
  return V;
};
/** How many times as many get up when the hill is lowered by V, again in tiny steps. */
const lowered = (V: number, kT: number) => {
  let up = 1;
  for (let i = 0; i < 4000; i++) up *= (1 + V / kT / 8000) / (1 - V / kT / 8000);
  return up;
};
/** 1,000 as "a thousand", for how rare something is. */
const RARE: Record<number, string> = { 3: "a thousand", 6: "a million", 9: "a thousand million", 12: "a million million", 15: "a thousand million million" };

const junctionHill: Idea = {
  id: "junction-hill", name: "The hill between p and n",
  spot: "A p side and an n side touch, with nothing connected. You're asked how high the hill of voltage is, how rare a carrier is on the other side, or whether the hill can drive a current.",
  teach: [
    "Open a bottle of perfume in a corner, and the smell spreads through the room until it's the same everywhere. Holes would like to do that too, since there are many on the p side and few on the n side. But they're charged. Each one that crosses leaves a minus behind and brings a plus over, which makes it harder for the next one.",
    "So a hill builds up until it's just high enough to stop the flow. How high is that? Think of climbing a mountain, where the air gets thinner by the same factor with every kilometer. On our hill, the holes get ten times rarer with every 0.0595 volts, at room temperature. So a thousand times rarer takes three of those steps, and a million times rarer takes six.",
    "The doping tells you how rare they have to be. With 10¹⁷ holes on one side and 10⁵ on the other, that's 12 factors of ten, so 12 × 0.0595 = 0.71 volts. And because electrons times holes is the same on both sides, the same hill works for the electrons too.",
    "The hill isn't stored energy. Some holes climb it, and just as many roll down. If you close the loop with a wire, there are steps at its ends too, and they all add up to zero, as they do on any walk that ends where it started.",
  ],
  see: {
    demo: { plot: "chargehill" },
    guess: "The hill here is 0.7 volts high, and the voltage slider lowers it. If you lower it by 0.06 volts, how many times as many holes get up? And if you lower it by 0.12, is it twice as many as that, or ten times as many?",
    saw: "With 0.06 it's about 10 times as many, and with 0.12 about 104. Every 0.06 volts is a factor of ten, up or down. The number rolling down stays at 1.",
  },
  plan: [
    "Find out how many times rarer the carrier is on the other side.",
    "Count the factors of ten in that number.",
    "Each one costs 0.0595 V at 300 K. At another temperature it's 2.303 × k T/q.",
    "If you know the doping, the majority equals the doping, and the minority is the product divided by it.",
    "If a wire closes the loop, all the steps cancel, as long as it's dark and all at one temperature.",
  ],
  say: {
    ask: "There are 0.7 volts inside every silicon diode. Why can't you run a lamp from that?",
    points: ["The hill is there because it stops the flow", "As many charges climb it as roll down", "There are steps where the wires touch the crystal, too", "Around the whole loop the steps add up to zero, or you'd get energy for nothing"],
    model: "The hill isn't a battery. It grew just high enough to stop the flow, and now as many charges climb it as roll down. If I connect a wire, there are steps in the voltage where the metal touches the crystal, and around the whole loop all the steps add up to zero. It has to be that way, because nothing in the diode gets used up, so a glowing lamp would be getting its energy from nowhere.",
  },
  step: "How high is the hill?",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, and why air thins out with height" },
  make: (r, level): Made | null => {
    const who = r.pick(PEOPLE), up = r.chance(0.5), [kind, home, away] = up ? (["holes", "p", "n"] as const) : (["electrons", "n", "p"] as const);
    if (level === 1) {
      const ask = r.pick(["hill", "hill", "ratio", "more", "lamp", "traffic"] as const);
      if (ask === "lamp") {
        const V = r.pick([0.6, 0.65, 0.7, 0.75, 0.8]), what = r.pick(["a small lamp", "a sensitive ammeter", "a tiny motor"]), where = r.pick(["in a dark drawer", "in a closed box", "in a dark cellar"]);
        return {
          question: `Inside a diode there's a hill of ${V} volts. ${who} connects its two ends with a wire through ${what} and leaves everything ${where}, at one temperature. What happens?`,
          right: { text: "Nothing, no current flows", value: 0, why: "There are steps in the voltage where the wire touches the crystal, too. All the steps around the loop add up to zero." },
          wrong: [
            { text: `A steady current flows, driven by the ${V} volts`, value: 1, why: "Then the diode would give off energy day after day without anything in it being used up. That can't happen.", mistake: "hill-is-battery" },
            { text: "A current flows until the hill is used up", value: 2, why: "The hill isn't a supply that runs out. It's exactly as high as it has to be to stop any net flow.", mistake: "hill-is-battery" },
          ],
          solution: ["The hill grew until as many charges climb it as roll down. It's there because it stops the flow.", "The metal of the wire and the crystal also exchange charges where they touch, so there are steps at both ends.", "Go once around the loop and add up all the steps. You're back where you started, so the total is zero, and nothing drives a current."],
          sense: "You can leave a diode in a closed loop for years, and it won't run down or warm up.",
          proof: () => { const at = [0, V, 0.31, 0.12]; let sum = 0; for (let i = 0; i < 4; i++) sum += at[(i + 1) % 4] - at[i]; return Math.abs(sum) < 1e-12 ? 0 : 1; },
        };
      }
      if (ask === "traffic") {
        const n = r.pick([200, 500, 800, 1200, 3000, 5000]), k = r.pick([6, 9, 12]);
        return {
          question: `A junction sits in the dark with no battery, all at one temperature. Holes are ${RARE[k]} times rarer on the n side. Each second, ${num(n)} of them reach the edge there and roll down to the p side. How many climb up from the p side in the same time?`,
          right: { text: `Also ${num(n)}`, value: n, why: "In balance the two streams are equal. If they weren't, charge would pile up and change the hill." },
          wrong: [
            { text: "None, because the hill is far too high for them", value: 0.5, why: "It's far too high for nearly all of them. But there are so many that a lucky few do make it up.", mistake: "only-the-average" },
            { text: `${capital(RARE[k])} times as many, since there are so many more of them`, value: n * 10 ** k, why: "There are that many more on the p side. But only one in that many can climb, so the two cancel.", mistake: "one-part-only" },
          ],
          solution: ["Nothing drives a current here, so there's no net flow.", `So as many must climb as roll down: ${num(n)} each second.`, `It all fits together. There are ${RARE[k]} times as many holes on the p side, but only one in ${RARE[k]} of them has enough energy.`],
          sense: "Balance doesn't mean rest. There's traffic all the time, the same amount in both directions.",
          proof: () => { const V = climb(10 ** k, KT); return round(n * 10 ** k * Math.exp(-V / KT), 2) / 1; },
        };
      }
      const k = r.int(2, 15), V = k * TEN, times = 10 ** k;
      if (ask === "more") {
        const a = r.pick([1, 2, 3, 4]), b = r.int(0, 3), sum = a + b;
        return asked(r, {
          question: `Two junctions are made from the same crystal, at room temperature. The second one has ${num(10 ** a)} times as many donors and ${b ? `${num(10 ** b)} times as many` : "the same number of"} acceptors. By how many volts is its hill higher? Each factor of ten takes 0.0595 volts.`,
          right: { value: sum * TEN, why: `${b ? "Together these make" : `${num(10 ** a)} times is`} ${a + b === 1 ? "one factor" : `${a + b} factors`} of ten, so ${sum} × 0.0595 = ${num(sum * TEN)} V.` },
          wrong: [
            { value: 10 ** a * TEN, why: "You let the hill grow with the number itself. Only its factors of ten count.", mistake: "grows-evenly", work: [`${num(10 ** a)} × 0.0595 = ${num(10 ** a * TEN)}`] },
            ...(b ? [{ value: a * TEN, why: "You left out the acceptors. More of them make more holes on the p side, and that makes the hill even higher.", mistake: "one-part-only", work: [`${a} × 0.0595 = ${num(a * TEN)}`] }, { value: a * b * TEN, why: "You multiplied the numbers of steps. The steps are stacked on top of each other, so add them.", mistake: "counts-twice", work: [`${a} × ${b} × 0.0595 = ${num(a * b * TEN)}`] }] : [{ value: 2 * a * TEN, why: "You counted the donors twice. They make the holes on the n side rarer by that factor, and that's all.", mistake: "counts-twice", work: [`2 × ${a} × 0.0595 = ${num(2 * a * TEN)}`] }]),
            { value: sum * 0.0259, why: "0.0259 volts is k T/q. A factor of ten takes 2.303 times as much.", mistake: "one-part-only", work: [`${sum} × 0.0259 = ${num(sum * 0.0259)}`] },
          ],
          typed: { unit: "V", hint: "How many times rarer do the holes on the n side become, and how many times more common on the p side?" },
          solution: [`With ${num(10 ** a)} times as many donors, the holes on the n side get ${num(10 ** a)} times rarer, because the product stays the same.`, b ? `With ${num(10 ** b)} times as many acceptors, they get ${num(10 ** b)} times more common on the p side.` : "On the p side nothing has changed.", `That makes ${sum === 1 ? "one more factor" : `${sum} more factors`} of ten, so the hill is ${sum} × 0.0595 = ${num(sum * TEN)} V higher.`],
          sense: "A huge change in the doping only changes the hill a little. That's why nearly all silicon junctions have between 0.6 and 0.9 volts.",
          proof: () => climb(10 ** (6 + a + b), KT) - climb(1e6, KT),
        });
      }
      const word = RARE[k] ?? `10${raised(k)}`;
      if (ask === "ratio") {
        const h = round(V, 3);
        if (k > 9) return null;
        return asked(r, {
          question: `At room temperature the hill between two parts of a crystal is ${num(h)} volts high. Each factor of ten takes 0.0595 volts. How many times rarer are the ${kind} on the far side?`,
          right: { value: times, why: `${num(h)} ÷ 0.0595 = ${k}, so there are ${k} factors of ten: 10${raised(k)}.` },
          wrong: [
            { value: 10 * k, why: "You counted ten for each step and added them up. But they multiply: ten times ten times ten, and so on.", mistake: "grows-evenly", work: [`${k} × 10 = ${10 * k}`] },
            { value: k, why: "That's the number of steps. Each of them multiplies by ten.", mistake: "stopped-early", work: [`${num(h)} ÷ 0.0595 = ${k}`] },
            { value: 10 ** (k - 1), why: "You lost one factor of ten in the counting. At height zero they're equally common, and the very first step already makes them ten times rarer.", mistake: "one-part-only" },
          ],
          typed: { unit: "times", hint: "How many steps of 0.0595 volts are there in the hill? Each one multiplies by ten." },
          solution: [`${num(h)} ÷ 0.0595 = ${k} steps.`, `Each step makes them ten times rarer, so altogether they're 10${raised(k)}${times < 1e6 ? ` = ${num(times)}` : ""} times rarer.`],
          sense: "This is Boltzmann's law with the height in the exponent, just like the air getting thinner on a mountain.",
          proof: () => round(1 / lowered(-k * TEN, TEN / Math.LN10), 6),
        });
      }
      return asked(r, {
        question: `In a junction at room temperature, ${kind} are ${word} times rarer on the ${away} side than on the ${home} side. Each factor of ten takes 0.0595 volts. How high is the hill?`,
        right: { value: V, why: `${RARE[k] ? `${capital(word)} is 10${raised(k)}, so` : "There are"} ${k} factors of ten: ${k} × 0.0595 = ${num(V)} V.` },
        wrong: [
          { value: 10 * k * TEN, why: "You counted ten for each factor of ten. Each one counts only once.", mistake: "grows-evenly", work: [`${10 * k} × 0.0595 = ${num(10 * k * TEN)}`] },
          { value: k * 0.0259, why: "0.0259 volts is k T/q. That only makes them 2.7 times rarer. Ten times takes 0.0595.", mistake: "one-part-only", work: [`${k} × 0.0259 = ${num(k * 0.0259)}`] },
          { value: TEN / k, why: "You divided. But the rarer they are, the higher the hill has to be.", mistake: "upside-down", work: [`0.0595 ÷ ${k} = ${num(TEN / k)}`] },
          { value: (k + 1) * TEN, why: "You counted the digits of the number. A 1 with zeros has one digit more than factors of ten.", mistake: "counts-twice", work: [`${k + 1} × 0.0595 = ${num((k + 1) * TEN)}`] },
        ],
        typed: { unit: "V", hint: `How many times do you have to multiply by ten to get ${RARE[k] ? word : "this number"}?` },
        solution: [`${RARE[k] ? `${capital(word)} is a 1 with ${k} zeros` : `10${raised(k)} is a 1 with ${k} zeros`}, so there are ${k} factors of ten.`, `Each one takes 0.0595 V, and the steps are stacked on top of each other: ${k} × 0.0595 = ${num(V)} V.`],
        sense: V > 0.8 ? "That's a lot, but you can dope both sides of a silicon junction heavily enough to get there." : V > 0.5 ? "A bit over half a volt is typical for silicon." : "That's lower than in a typical silicon junction, which has 0.6 to 0.8 volts.",
        proof: () => climb(times, TEN / Math.LN10),
      });
    }
    const [crystal, front, power] = r.pick([["silicon", 1, 10], ["silicon", 1, 10], ["germanium", 2, 13], ["gallium arsenide", 2, 6]] as const), fa = r.pick([1, 2, 5]), fd = r.pick([1, 2, 5]), low = crystal === "germanium" ? 15 : 14, a = r.int(low, 18), d = r.int(low, 18);
    const NA = fa * 10 ** a, ND = fd * 10 ** d, square = (front * 10 ** power) ** 2, rare = square / ND, ratio = NA / rare, k = Math.log10(ratio), V = k * TEN;
    if (V > { silicon: 1, germanium: 0.62, "gallium arsenide": 1.35 }[crystal]) return null;
    if (level === 2) return asked(r, {
      question: `A junction in ${crystal} at room temperature has ${pow(fa, a)} acceptors per cubic centimeter on the p side and ${pow(fd, d)} donors per cubic centimeter on the n side. The pure crystal would have ${pow(front, power)} free electrons and as many holes. Each factor of ten takes 0.0595 volts. How high is the hill?`,
      right: { value: V, why: `On the n side there are ${pow(front * front, 2 * power)} ÷ ${par(fd, d)} = ${num(rare)} holes, and on the p side ${pow(fa, a)}. The ratio ${num(ratio)} is 10 to the power ${num(k)}, and ${num(k)} × 0.0595 = ${num(V)} V.` },
      wrong: [
        { value: Math.log10(NA / (front * 10 ** power)) * TEN, why: "You compared the p side with the pure crystal. Because of the donors, the n side has far fewer holes than that.", mistake: "others-stay", work: [`${pow(fa, a)} ÷ ${par(front, power)} = ${num(NA / (front * 10 ** power))}`, `× 0.0595 for each factor of ten: ${num(Math.log10(NA / (front * 10 ** power)) * TEN)} V`] },
        { value: k * 0.0259, why: "0.0259 volts is k T/q, for a factor of 2.718. A factor of ten takes 0.0595.", mistake: "one-part-only", work: [`${num(k)} × 0.0259 = ${num(k * 0.0259)} V`] },
        { value: (Math.log10(NA) + Math.log10(ND)) * TEN, why: "You only used the two dopings. You also have to divide by the product in the pure crystal, or there would be a hill between two pure pieces.", mistake: "one-part-only", work: [`${num(Math.log10(NA))} + ${num(Math.log10(ND))} = ${num(Math.log10(NA) + Math.log10(ND))} factors of ten`] },
        { value: Math.log10((NA * ND) / Math.sqrt(square)) * TEN, why: "You divided by the number in the pure crystal only once. But the product of electrons and holes is that number squared.", mistake: "counts-twice", work: [`${num(Math.log10((NA * ND) / Math.sqrt(square)))} × 0.0595 = ${num(Math.log10((NA * ND) / Math.sqrt(square)) * TEN)} V`] },
      ],
      typed: { unit: "V", hint: "How many holes are there on the p side, and how many are left on the n side? Then count the factors of ten between them." },
      solution: [`On the p side there's about one hole for each acceptor: ${pow(fa, a)}.`, `On the n side there are about ${pow(fd, d)} electrons, one from each donor. The product is ${pow(front * front, 2 * power)}, so there are ${num(rare)} holes.`, `That makes them ${num(ratio)} times rarer than on the p side, and that number is 10 to the power ${num(k)}.`, `${num(k)} × 0.0595 = ${num(V)} V.`],
      sense: crystal === "germanium" ? "In germanium heat makes pairs more easily, so the minority isn't as rare and the hill is lower than in silicon." : crystal === "silicon" ? "Silicon junctions have between half a volt and one volt, always less than the gap of 1.1." : "The wider gap makes the minority extremely rare, so the hill is higher than in silicon. (A number far below one per cubic centimeter means that you'd only find one there now and then.)",
      proof: () => climb((NA * ND) / square, TEN / Math.LN10),
    });
    if (r.chance(0.6)) {
      const C = r.pick([-73, -23, 0, 50, 77, 100, 127, 150]), T = C + 273, n = r.int(4, 14), each = Math.LN10 * K_EV * T, value = n * each;
      return asked(r, {
        question: `A junction is kept at ${num(C)} °C, which is ${T} K. There, ${kind} are 10${raised(n)} times rarer on the ${away} side than on the ${home} side. How high is the hill? (k is 8.617 × 10⁻⁵ eV per kelvin, and e^(2.303) = 10.)`,
        right: { value, why: `At ${T} K a factor of ten takes 2.303 × ${num(K_EV * T)} = ${num(each)} V, and there are ${n} of them: ${num(value)} V.` },
        wrong: [
          { value: n * TEN, why: "0.0595 volts is for 300 K. The step for a factor of ten grows with the temperature.", mistake: "one-part-only", work: [`${n} × 0.0595 = ${num(n * TEN)} V`] },
          { value: n * K_EV * T, why: "You used k T/q for each step, but that only gives a factor of e. A factor of ten takes 2.303 times as much.", mistake: "stopped-early", work: [`${n} × ${num(K_EV * T)} = ${num(n * K_EV * T)} V`] },
          ...(C > 0 ? [{ value: n * Math.LN10 * K_EV * C, why: "You put degrees Celsius into k T. Boltzmann's law counts from absolute zero, in kelvins.", mistake: "units-mixed", work: [`2.303 × 8.617 × 10⁻⁵ × ${C} = ${num(Math.LN10 * K_EV * C)}`, `× ${n} = ${num(n * Math.LN10 * K_EV * C)} V`] }] : []),
          { value: (n * TEN * 300) / T, why: "You scaled it the wrong way. Warm charges climb more easily, so the hill has to be higher for the same ratio.", mistake: "upside-down", work: [`${n} × 0.0595 × 300 ÷ ${T} = ${num((n * TEN * 300) / T)} V`] },
        ],
        typed: { unit: "V", hint: "How much hill makes them ten times rarer at this temperature? The exponent q V/(k T) has to be 2.303." },
        solution: [`The hill makes them rarer by e^(−q V/(k T)). For a factor of ten, q V/(k T) has to be 2.303.`, `k T is 8.617 × 10⁻⁵ × ${T} = ${num(K_EV * T, 4)} eV, so k T/q is ${num(K_EV * T, 4)} V.`, `Each factor of ten takes 2.303 × ${num(K_EV * T, 4)} = ${num(each, 4)} V.`, `There are ${n} of them: ${n} × ${num(each, 4)} = ${num(value)} V.`],
        sense: "In a real junction, the ratio itself also shrinks as it gets warmer, because heat makes more of the minority. The net result is that the hill gets lower.",
        proof: () => climb(10 ** n, K_EV * T),
      });
    }
    // How thick the layer without free charges really is, in thousandths of a millimeter: √(2 ε V/q × (1/acceptors + 1/donors)), with ε = 11.7 × 8.854 × 10⁻¹².
    const wide = round(Math.sqrt(((2 * 11.7 * 8.854e-12 * V) / CHARGE) * (1 / (NA * 1e6) + 1 / (ND * 1e6))) * 1e6, 1), value = V / wide;
    if (crystal !== "silicon") return null;
    return asked(r, {
      question: `A silicon junction at room temperature has ${pow(fa, a)} acceptors per cubic centimeter on the p side and ${pow(fd, d)} donors per cubic centimeter on the n side. Its hill rises across a layer only ${num(wide)} ${wide === 1 ? "thousandth" : "thousandths"} of a millimeter thick. How strong is the electric field there on average, in millions of volts per meter? (Pure silicon has 10¹⁰ of each kind, and a factor of ten takes 0.0595 V.)`,
      right: { value, why: `The hill is ${num(k)} × 0.0595 = ${num(V)} V high. Over ${num(wide)} ${wide === 1 ? "millionth" : "millionths"} of a meter, that makes ${num(value)} million V/m.` },
      wrong: [
        { value: V, why: "That's the height of the hill in volts. The field is how many volts there are per meter.", mistake: "stopped-early", work: [`${num(k)} × 0.0595 = ${num(V)} V`] },
        { value: V * wide, why: "You multiplied by the thickness. The thinner the layer, the steeper the hill and the stronger the field.", mistake: "upside-down", work: [`${num(V)} × ${num(wide)} = ${num(V * wide)}`] },
        { value: value / 1000, why: "A thousandth of a millimeter is a millionth of a meter. You're off by three places.", mistake: "units-mixed", work: [`${num(V)} ÷ (${num(wide)} × 10⁻³) = ${num((V / wide) * 1000)} V/m`] },
        { value: (Math.log10(NA / 1e10) * TEN) / wide, why: "Your hill came out too low. You compared the p side with pure silicon instead of the n side, where holes are far rarer.", mistake: "others-stay", work: [`${num(Math.log10(NA / 1e10))} × 0.0595 = ${num(Math.log10(NA / 1e10) * TEN)} V`] },
      ],
      typed: { unit: "million V/m", hint: "First the height of the hill from the two dopings. Then divide by the thickness in meters." },
      solution: [`Holes on the n side: 10²⁰ ÷ ${par(fd, d)} = ${num(rare)}. On the p side: ${pow(fa, a)}.`, `The ratio is ${num(ratio)}, or 10 to the power ${num(k)}. So the hill is ${num(k)} × 0.0595 = ${num(V)} V.`, `The layer is ${num(wide)} × 10⁻⁶ m thick.`, `Field = ${num(V)} ÷ (${num(wide)} × 10⁻⁶) = ${num(value)} million V/m.`],
      sense: value > 3.3 ? "Air sparks at 3 million volts per meter. In here the field is even stronger, with less than a volt behind it." : value > 0.9 ? "Air sparks at 3 million volts per meter, and in here the field gets into that range with less than a volt behind it. That's because the layer is so thin." : "Air sparks at 3 million volts per meter. This is less, but it's a lot for less than a volt. That's because the layer is so thin.",
      proof: () => climb((NA * ND) / 1e20, TEN / Math.LN10) / (wide * 1e-6) / 1e6,
    });
  },
};

const diode: Idea = {
  id: "diode", name: "Climbers minus rollers",
  spot: "There's a voltage across a junction, or light falls on it. You're asked for the current, for how it changes, or for the voltage that goes with it.",
  teach: [
    "Imagine a fence between two fields. On the left there's a huge crowd, and now and then somebody manages to climb over. On the right there are only a few people, but on their side there's a slide, and anyone who comes to it is on the left in no time. If you leave things alone, as many climb as slide. Call that number I₀.",
    "Now lower the fence a little. The slide works as before, because anyone who gets to it goes down, no matter how long it is. But in the crowd, many more can climb now, ten times as many for every 0.06 volts. So at 0.06 volts there are 10 climbers and 1 slider for every one before, which leaves 9 I₀. At 0.12 volts it's 100 − 1 = 99.",
    "Raise the fence, and the climbers die out: a tenth, then a hundredth. The sliders keep going. So the current reverses, but it can never be more than I₀, no matter how high the fence gets.",
    "That's the whole formula: I = I₀ (e^(q V/(k T)) − 1). The power of e counts the climbers, and the −1 is the sliders. Light adds pairs of its own, and the hill sends them the way the sliders go. If no wire is connected, the voltage grows until enough extra climbers make up for them.",
  ],
  see: {
    demo: { plot: "diode" },
    guess: "Look at the curve at 300 K. It seems to be zero up to nearly 0.6 volts, and then it shoots up. Is there really a point where it switches on? Now set the temperature to 350 K. Will the curve move to the left or to the right?",
    saw: "There's no such point. The curve grows tenfold for every 0.06 volts the whole time, and it only looks like a corner on this scale. At 350 K it shoots up earlier, at about 0.5 volts, because heat makes more pairs and that raises I₀ a lot.",
  },
  plan: [
    "Is plus on the p side? Then V is positive, the hill is lower, and there are more climbers.",
    "Climbers: e^(q V/(k T)), or ten times as many for every 0.06 V at room temperature.",
    "Subtract the rollers: minus 1.",
    "Multiply by I₀.",
    "If you know the current, add the 1 back first, then look for the exponent.",
  ],
  say: {
    ask: "Why does a diode let current through one way and hardly any the other way?",
    points: ["Two streams cross the junction, climbers and rollers", "Connected one way, a battery lowers the hill, and the climbers grow tenfold for every 0.06 volts", "The other way the hill is higher, and the climbers die out", "The rollers don't care about the height, and there are only a few of them"],
    model: "Charges cross the junction in two streams. Some climb the hill, and others roll down. If the battery lowers the hill, many more can climb, ten times as many for every 0.06 volts, so the current gets enormous. If you turn the battery around, the hill gets higher and hardly any can climb. Then only the rollers are left. There aren't many of them, and a higher hill doesn't change that.",
  },
  step: "Climbers and rollers",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, which says how many have enough energy for a climb" },
  make: (r, level): Made | null => {
    const thing = r.pick(["A silicon diode", "A small diode in a radio", "A diode on a circuit board", "A diode in a phone charger", "A diode in a garden lamp"]);
    if (level === 1) {
      const kind = r.pick(["climbers", "climbers", "steps", "steps", "back"] as const), I0 = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 4, 5, 8, 10]);
      if (kind === "climbers") {
        const c = r.pick([2, 3, 4, 5, 6, 8, 12, 20]), value = (c - 1) * I0;
        return asked(r, {
          question: `Without a battery, ${num(I0)} nA of holes climb the hill of a junction, and just as many roll down. Now a battery lowers the hill so that ${c === 2 ? "twice" : `${c} times`} as many get up. How large is the current?`,
          right: { value, why: `Now the climbers make ${num(c * I0)} nA, and the rollers still make ${num(I0)} nA. The difference is ${num(value)} nA.` },
          wrong: [
            { value: c * I0, why: "That's only the climbers. The rollers are still coming the other way, as many as before.", mistake: "one-part-only", work: [`${c} × ${num(I0)} = ${num(c * I0)} nA`] },
            { value: (c + 1) * I0, why: "You added the rollers. But they go the other way, so you have to subtract them.", mistake: "lost-direction", work: [`${num(c * I0)} + ${num(I0)} = ${num((c + 1) * I0)} nA`] },
            { value: I0, why: "That's only what rolls down. Now there are more climbers than that, and the current is the difference.", mistake: "one-part-only" },
            { value: (c - 1 / c) * I0, why: "You reduced the rollers by the same factor. But a lower hill doesn't change them. Any hole that reaches the edge rolls down.", mistake: "lost-direction", work: [`${num(c * I0)} − ${num(I0 / c)} = ${num((c - 1 / c) * I0)} nA`] },
          ],
          typed: { unit: "nA", hint: "Two streams, one up and one down. Which of them has changed?" },
          solution: [`Climbers: ${c} × ${num(I0)} = ${num(c * I0)} nA.`, `Rollers: still ${num(I0)} nA, because they roll down no matter how high the hill is.`, `They go opposite ways, so the current is ${num(c * I0)} − ${num(I0)} = ${num(value)} nA.`],
          sense: "If the factor were 1, there shouldn't be any current, and 1 − 1 is indeed zero.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (c * I0) / 1000 - I0 / 1000; return sum; },
        });
      }
      if (kind === "back") {
        const n = r.pick([1, 2]), size = 1 - 10 ** -n, value = size * I0;
        return asked(r, {
          question: `Without a battery, each of the two streams in a junction is ${num(I0)} nA. Now a battery is connected the hard way, ${n === 1 ? "0.06" : "0.12"} volts with plus on the n side. At room temperature, every 0.06 volts changes the number of climbers by a factor of ten. How large is the current that flows backward?`,
          right: { value, why: `The climbers drop to ${num(I0 * 10 ** -n)} nA, while the rollers stay at ${num(I0)} nA. That leaves ${num(value)} nA, flowing backward.` },
          wrong: [
            { value: (10 ** n - 1) * I0, why: "That's the current the easy way, with plus on the p side. Here the hill gets higher, not lower.", mistake: "lost-direction", work: [`(${10 ** n} − 1) × ${num(I0)} = ${num((10 ** n - 1) * I0)} nA`] },
            { value: 10 ** n * I0, why: "You let the rollers grow. But they don't depend on the height of the hill, so there are never more of them than before.", mistake: "lost-direction", work: [`${10 ** n} × ${num(I0)} = ${num(10 ** n * I0)} nA`] },
            { value: 10 ** -n * I0, why: "Those are the climbers that are left. The current is the rollers minus these.", mistake: "one-part-only", work: [`${num(I0)} ÷ ${10 ** n} = ${num(I0 * 10 ** -n)} nA`] },
          ],
          typed: { unit: "nA", hint: "Does the hill get higher or lower? And which of the two streams does that affect?" },
          solution: [`With plus on the n side, the hill gets higher. Now only 1 in ${10 ** n} of the climbers gets up: ${num(I0 * 10 ** -n)} nA.`, `The rollers are still ${num(I0)} nA.`, `So ${num(I0)} − ${num(I0 * 10 ** -n)} = ${num(value)} nA flows backward.`],
          sense: `No matter how large the voltage gets, it can never be more than ${num(I0)} nA this way, until the junction breaks down.`,
          proof: () => (1 - lowered(-n * TEN, TEN / Math.LN10)) * I0,
        });
      }
      const V1 = r.pick([0.3, 0.36, 0.42, 0.48, 0.54, 0.6]), n = r.pick([1, 2, 3]), up = r.chance(0.65), I = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 2, 3, 5]), V2 = V1 + (up ? 1 : -1) * 0.06 * n, value = up ? I * 10 ** n : I / 10 ** n;
      if (V2 < 0.2 || V2 > 0.7 || value > 500) return null;
      return asked(r, {
        question: `${thing} carries ${num(I)} mA at ${num(V1)} volts, the easy way. At room temperature, every 0.06 volts makes a factor of ten. What does it carry at ${num(V2)} volts?`,
        right: { value, why: `${num(0.06 * n)} volts ${up ? "more" : "less"} ${n === 1 ? "is one step" : `is ${n} steps`} of 0.06. So the current is ${num(10 ** n)} times ${up ? "larger" : "smaller"}: ${num(value)} mA.` },
        wrong: [
          { value: (I * V2) / V1, why: "You let the current change in proportion to the voltage, as in a plain wire. Here every step multiplies or divides it.", mistake: "grows-evenly", work: [`${num(I)} × ${num(V2)} ÷ ${num(V1)} = ${num((I * V2) / V1)} mA`] },
          { value: up ? I * 10 * n : I / (10 * n), why: `You added the factors of ten. But ${n} steps are ${Array(n).fill("10").join(" × ")} = ${num(10 ** n)}.`, mistake: "grows-evenly", work: [`${n} × 10 = ${10 * n}`] },
          { value: up ? I * 10 ** (n + 1) : I / 10 ** (n + 1), why: `You counted one step too many, because you counted both ends instead of the steps between them. It's ${num(0.06 * n)} ÷ 0.06 = ${n}.`, mistake: "counts-twice", work: [`${n + 1} steps: ${num(10 ** (n + 1))} times`] },
          { value: up ? I / 10 ** n : I * 10 ** n, why: `You used the factor the wrong way around. With ${up ? "more" : "less"} voltage the hill is ${up ? "lower" : "higher"}, so ${up ? "more" : "fewer"} get up.`, mistake: "lost-direction", work: [`${num(I)} ${up ? "÷" : "×"} ${num(10 ** n)} = ${num(up ? I / 10 ** n : I * 10 ** n)} mA`] },
        ],
        typed: { unit: "mA", hint: "How many steps of 0.06 volts are there between the two? Each one multiplies or divides by ten." },
        solution: [`From ${num(V1)} to ${num(V2)} volts it's ${n === 1 ? "one step" : `${n} steps`} of 0.06 volts ${up ? "up" : "down"}.`, `Each step ${up ? "gives ten times as many climbers" : "leaves a tenth of the climbers"}. There are too few rollers to matter at a current like this.`, `${num(I)} ${up ? "×" : "÷"} ${num(10 ** n)} = ${num(value)} mA.`],
        sense: "So a diode in use always has nearly the same voltage, whatever the current is. Even a thousand times the current only takes about 0.18 volts more.",
        proof: () => I * lowered(V2 - V1, 0.06 / Math.LN10),
      });
    }
    if (level === 2) {
      const easy = r.chance(0.7), V = easy ? r.pick([0.02, 0.03, 0.04, 0.05, 0.07, 0.08, 0.09, 0.1, 0.11, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2]) : r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]), x = V / KT, up = Math.exp(easy ? x : -x), ratio = Math.abs(up - 1), plain = r.chance(0.4), I0 = plain ? 1 : r.pick([0.2, 0.5, 2, 3, 4, 5, 8, 12, 20]), value = ratio * I0, power = easy ? num(x, 4) : `−${num(x, 4)}`;
      return asked(r, {
        question: `${thing} is at room temperature, where k T/q is 0.0259 volts. ${plain ? "" : `Its backward current I₀ is ${num(I0)} nA. `}You put ${num(V)} volts on it, with plus on the ${easy ? "p" : "n"} side. ${plain ? `How many times I₀ is the current${easy ? "" : " that flows backward"}?` : `How large is the current${easy ? "" : " that flows backward"}?`}`,
        right: { value, why: `q V/(k T) = ${easy ? "" : "−"}${num(V)} ÷ 0.0259 = ${power}. The climbers are e^(${power}) = ${num(up)} times I₀, and one I₀ rolls down. The difference is ${num(ratio)}${plain ? "" : ` × ${num(I0)} = ${num(value)} nA`}.` },
        wrong: [
          { value: up * I0, why: "That's only the climbers. One I₀ is always rolling down the other way.", mistake: "one-part-only", work: [`e^(${power}) = ${num(up)}${plain ? "" : `, times ${num(I0)} is ${num(up * I0)} nA`}`] },
          { value: x * I0, why: "That's only the exponent. The current isn't proportional to the voltage, it goes with the power of e.", mistake: "grows-evenly", work: [`${num(V)} ÷ 0.0259 = ${num(x)}`] },
          { value: Math.abs(Math.exp(easy ? -x : x) - 1) * I0, why: `That's for the battery turned around. With plus on the ${easy ? "p" : "n"} side the hill gets ${easy ? "lower" : "higher"}.`, mistake: "lost-direction", work: [`e^(${easy ? "−" : ""}${num(x)}) = ${num(Math.exp(easy ? -x : x))}`] },
          { value: (up + 1) * I0, why: "You added the rollers. They go against the climbers, so subtract them.", mistake: "lost-direction", work: [`${num(up)} + 1 = ${num(up + 1)}`] },
        ],
        typed: { unit: plain ? "times" : "nA", hint: "Work out e to the power q V/(k T). That's how many climb for each one that rolls down." },
        solution: [`With plus on the ${easy ? "p" : "n"} side, the hill gets ${easy ? "lower" : "higher"}, so the exponent is ${easy ? "positive" : "negative"}.`, `q V/(k T) = ${num(V)} ÷ 0.0259 = ${num(x, 4)}.`, `Climbers: e^(${power}) = ${num(up, 4)} times I₀. Rollers: I₀, as always.`, easy ? `${num(up, 4)} − 1 = ${num(ratio, 4)}${plain ? " times I₀." : `, and ${num(ratio, 4)} × ${num(I0)} = ${num(value, 4)} nA.`}` : `1 − ${num(up, 4)} = ${num(ratio, 4)}, so ${num(ratio, 4)}${plain ? " times I₀ flows backward." : ` × ${num(I0)} = ${num(value, 4)} nA flows backward.`}`],
        sense: easy ? `In steps of 0.06 volts this is ${num(V / TEN, 2)} factors of ten, so it fits.` : "Backward, it can never be more than I₀. This is less, so it fits.",
        proof: () => Math.abs(lowered(easy ? V : -V, KT) - 1) * I0,
      });
    }
    const story = r.pick(["need", "need", "cell", "cell", "warm"] as const);
    if (story === "need") {
      const pw = r.int(6, 13), f = r.pick([1, 2, 4, 5, 8]), mA = r.pick([0.1, 0.5, 1, 2, 5, 10, 20, 50, 100]), I0 = f * 10 ** -pw, times = (mA * 1e-3) / I0, V = KT * Math.log(times + 1);
      if (V < 0.2 || V > 0.85) return null;
      return asked(r, {
        question: `A diode at room temperature has I₀ = ${pow(f, -pw)} amperes. What voltage, connected the easy way, lets ${num(mA)} mA through? (k T/q is 0.0259 volts.)`,
        right: { value: V, why: `The current is ${num(times)} times I₀. That's e to the power ${num(Math.log(times + 1))}, and ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.` },
        wrong: [
          { value: KT * Math.log10(times), why: "You counted the factors of ten and gave each one 0.0259 volts. That's the step for a factor of e. A factor of ten takes 0.0595.", mistake: "one-part-only", work: [`${num(Math.log10(times))} × 0.0259 = ${num(KT * Math.log10(times))} V`] },
          { value: KT * Math.log(mA / I0), why: "You put the milliamperes in as amperes, so the ratio is a thousand times too large. That adds three extra steps of 0.06 volts.", mistake: "units-mixed", work: [`${num(mA)} ÷ (${pow(f, -pw)}) = ${num(mA / I0)}`] },
          { value: Math.log(times + 1), why: "That's the exponent q V/(k T). Multiply it by k T/q to get volts.", mistake: "stopped-early", work: [`exponent = ${num(Math.log(times + 1))}`] },
        ],
        typed: { unit: "V", hint: "How many times I₀ is the current? Which power of e gives that number?" },
        solution: [`${num(mA)} mA is ${num(mA * 1e-3)} A, which is ${num(times)} times I₀.`, `So e^(q V/(k T)) − 1 = ${num(times)}. Next to a number that big, the 1 doesn't matter.`, `What power of e is ${num(times)}? It has ${num(Math.log10(times))} factors of ten, and each is e^(2.303), so the exponent is ${num(Math.log(times + 1))}.`, `V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.`],
        sense: "Getting ten times this current would take only 0.06 volts more.",
        proof: () => climb(times, KT),
      });
    }
    if (story === "cell") {
      const pw = r.int(8, 13), f = r.pick([1, 2, 5]), mA = r.pick([5, 10, 20, 30, 35, 50, 100, 200, 500]), I0 = f * 10 ** -pw, times = (mA * 1e-3) / I0, weak = r.chance(0.5), V = weak ? round(KT * Math.log(times + 1), 3) : KT * Math.log(times + 1), c = r.pick([5, 8, 10, 20, 50]), V2 = V - KT * Math.log(c);
      if (V < 0.35 || V > 0.72) return null;
      if (weak) return asked(r, {
        question: `In the sun, a silicon solar cell shows ${num(V)} volts with nothing connected to it. Then a cloud makes the light ${c} times weaker. The cell stays at room temperature, where k T/q is 0.0259 volts. What does it show now?`,
        right: { value: V2, why: `The light makes ${c} times fewer pairs, so it takes ${c} times fewer extra climbers to balance them. That lowers the voltage by ${num(Math.log(c))} × 0.0259 = ${num(V - V2)} V.` },
        wrong: [
          { value: V / c, why: "You made the voltage proportional to the light. The current from the light is, but the voltage sets how many climb, and there it's in an exponent.", mistake: "grows-evenly", work: [`${num(V)} ÷ ${c} = ${num(V / c)} V`] },
          { value: V - KT * c, why: `You subtracted 0.0259 volts ${c} times. What counts is the power of e that gives ${c}.`, mistake: "grows-evenly", work: [`${num(V)} − ${c} × 0.0259 = ${num(V - KT * c)} V`] },
          { value: V / Math.sqrt(c), why: "You took the square root. Neither the root nor the full factor works, because the voltage is in an exponent.", mistake: "counts-twice", work: [`${num(V)} ÷ √${c} = ${num(V / Math.sqrt(c))} V`] },
          { value: V, why: "It does drop a little. With fewer pairs from the light, it takes fewer climbers to balance them, so the hill is higher and the voltage smaller.", mistake: "one-part-only" },
        ].filter((w) => w.value > 0.01),
        typed: { unit: "V", hint: "With no wire, the extra climbers have to balance the current from the light. How much higher does the hill get when there are fewer climbers by this factor?" },
        solution: ["Light makes pairs, and the hill turns them into a current that flows backward. With no wire connected, that charge has nowhere to go.", "So the cell charges up and lowers its own hill, until just as many extra charges climb the other way.", `Now there's ${c} times less light, so it takes ${c} times fewer climbers.`, `e^(${num(Math.log(c))}) = ${c}. So the voltage drops by ${num(Math.log(c))} × 0.0259 = ${num(V - V2)} V, to ${num(V2)} V.`],
        sense: "So a cell keeps most of its voltage even under clouds. It's the current that gets weak, and the power along with it.",
        proof: () => V - climb(c, KT),
      });
      return asked(r, {
        question: `Sunlight makes enough pairs in a solar cell to drive ${num(mA)} mA backward through its junction. In the dark, its I₀ is ${pow(f, -pw)} amperes. No wire is connected. What voltage builds up? (k T/q is 0.0259 volts.)`,
        right: { value: V, why: `The voltage lowers the hill until the climbers make ${num(mA)} mA more than the rollers: e^(q V/(k T)) = ${num(times)}, so V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.` },
        wrong: [
          { value: 1.12, why: "That's the whole gap of silicon. With that much voltage the hill would be gone, and pairs would be lost much faster than the light makes them.", mistake: "one-part-only" },
          { value: KT * Math.log10(times), why: "Each factor of ten takes 0.0595 volts, not 0.0259, which is for a factor of e.", mistake: "stopped-early", work: [`${num(Math.log10(times))} × 0.0259 = ${num(KT * Math.log10(times))} V`] },
          { value: KT * Math.log(mA / I0), why: "You put the milliamperes in as amperes. That makes the ratio a thousand times too large.", mistake: "units-mixed", work: [`${num(mA)} ÷ (${pow(f, -pw)}) = ${num(mA / I0)}`] },
        ],
        typed: { unit: "V", hint: "With no wire the total current is zero. So the junction itself has to carry the same current the easy way." },
        solution: ["The light drives a steady current backward. With no wire connected, charge piles up, with plus on the p side, and that lowers the hill.", `This goes on until just as much flows the easy way: I₀ (e^(q V/(k T)) − 1) = ${num(mA)} mA.`, `${num(mA * 1e-3)} ÷ (${pow(f, -pw)}) = ${num(times)}, which is e to the power ${num(Math.log(times + 1))}.`, `V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.`],
        sense: "That's well below the 1.12 volts of the gap, which is one of the reasons no cell can use all of the light.",
        proof: () => solve((v) => I0 * (lowered(v, KT) - 1) - mA * 1e-3, 0, 1.2),
      });
    }
    const C = r.pick([-73, -23, 0, 50, 77, 100, 127]), T = C + 273, kT = K_EV * T, V = r.pick([0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15]), x = V / kT, value = Math.exp(x) - 1, cold = Math.exp(V / KT) - 1;
    return asked(r, {
      question: `A diode is kept at ${num(C)} °C. You put ${num(V)} volts on it the easy way. The current is how many times the I₀ it has at this temperature? (k is 8.617 × 10⁻⁵ eV per kelvin.)`,
      right: { value, why: `${num(C)} °C is ${T} K, and there k T/q is ${num(kT)} V. ${num(V)} ÷ ${num(kT)} = ${num(x)}, and e^(${num(x)}) − 1 = ${num(value)}.` },
      wrong: [
        { value: cold, why: "You used 0.0259 volts. That's k T/q at 300 K, and here the temperature is different.", mistake: "one-part-only", work: [`e^(${num(V)} ÷ 0.0259) − 1 = ${num(cold)}`] },
        { value: x, why: "That's only the exponent. The climbers go with the power of e.", mistake: "grows-evenly", work: [`${num(V)} ÷ ${num(kT)} = ${num(x)}`] },
        { value: value + 1, why: "That's only the climbers. One I₀ is rolling down the other way.", mistake: "one-part-only", work: [`e^(${num(x)}) = ${num(value + 1)}`] },
        { value: 1 - Math.exp(-x), why: "That's the current the hard way, with the battery turned around.", mistake: "lost-direction", work: [`1 − e^(−${num(x)}) = ${num(1 - Math.exp(-x))}`] },
      ],
      typed: { unit: "times", hint: "First convert the temperature to kelvins and find k T in eV." },
      solution: [`${num(C)} °C is ${T} K. So k T = 8.617 × 10⁻⁵ × ${T} = ${num(kT, 4)} eV, and k T/q is ${num(kT, 4)} V.`, `q V/(k T) = ${num(V)} ÷ ${num(kT, 4)} = ${num(x, 4)}.`, `Climbers: e^(${num(x, 4)}) = ${num(value + 1, 4)} times I₀. Subtract the 1 for the rollers: ${num(value, 4)}.`],
      sense: `At room temperature it would be ${num(cold)} times. ${T > 300 ? "When it's warm, the same voltage makes less of a difference, because the charges have more energy anyway. (But I₀ itself grows a lot, so the current is still larger.)" : "When it's cold, the same voltage makes more of a difference. (But I₀ itself is much smaller.)"}`,
      proof: () => lowered(V, kT) - 1,
    });
  },
};

/** Share of the electrons that get across a base of thickness w (counted in the distance they wander): walks through it slice by slice. */
const across = (w: number, slices = 4000) => {
  // Start at the far edge, where they are taken away at once, and go back: every slice loses a little of what is in it.
  const d = w / slices;
  let [crowd, flow] = [0, 1];
  for (let i = 0; i < slices; i++) { crowd += (flow * d) / 2; flow += crowd * d; crowd += (flow * d) / 2; }
  return 1 / flow;
};

const transistor: Idea = {
  id: "transistor", name: "A small current controls a large one",
  spot: "The question is about emitter, base and collector, a gain, the share of electrons that get across, or the thickness of the base.",
  teach: [
    "Think of a hill with a long ski slope on the far side. People come from the village, climb the hill, cross a narrow flat top and rush down the slope. The hill alone decides how many rush down. Lower it just a little, and ten times as many come. How steep the slope is hardly matters.",
    "The village is the emitter, the narrow top is the base, and the slope leads down to the collector. The voltage on the base sets the height of the hill, with 0.06 volts for a factor of ten. The power supply makes the slope, so that's where the energy comes from.",
    "On the flat top a few electrons get lost, because they fall into holes in the base. A few holes also slip out the other way, into the emitter. The base has to replace every hole it loses, and that's the small base current. If 995 of 1,000 get across and 5 don't, the gain is 995 to 5, or 199 to 1.",
    "So everything depends on losing only a few. Inside the base, an electron wanders at random. If the base is half as thick, crossing it takes only a quarter of the time, so only a quarter as many are lost, and the gain is four times as large.",
  ],
  see: {
    demo: { plot: "thinbase" },
    guess: "Set the thickness to 0.2, and read how many get across and what the gain is. Now make the base half as thick, 0.1. Does the gain double, or does it do more?",
    saw: "At 0.2 about 98 percent get across, 50 for each one lost. At 0.1 it's 99.5 percent, 200 for each one lost. So half the thickness gives four times the gain. The share that gets across has hardly changed, but only a quarter as many are lost.",
  },
  plan: [
    "Follow the electrons from the emitter, across the base, to the collector.",
    "How many arrive, and how many are lost? The gain is arrivals ÷ losses.",
    "Collector current = gain × base current. Emitter current = both together.",
    "If the base voltage changes, it's a factor of ten for every 0.06 V.",
    "The losses go as the square of the thickness, as long as they're small.",
  ],
  say: {
    ask: "A transistor turns a weak signal into a strong one. Where does the extra energy come from?",
    points: ["From the power supply, which drives the current through the collector", "The base voltage only sets how high the hill is", "A small change in it changes the number of climbers a lot", "It works like a faucet on a water pipe"],
    model: "It comes from the power supply, whether that's a battery or an adapter. That's what drives the large current through the collector. The weak signal only changes the voltage on the base a little, which changes the height of the hill the electrons have to climb. Even a small change there lets many more or many fewer get across. So the transistor is like a faucet that can open and close very quickly. It doesn't make the water.",
  },
  step: "Over the hill and down",
  before: { lesson: "brownian-motion", what: "the random walk: twice as far takes four times as many steps" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["count", "count", "collector", "collector", "base", "energy"] as const);
      if (kind === "energy") {
        const [device, out] = r.pick([["A baby monitor", "sound"], ["A small amplifier for a guitar", "sound"], ["A phone", "radio waves"], ["A small radio", "sound"]] as const), inp = r.pick([0.01, 0.02, 0.05, 0.1]), big = r.pick([20, 50, 80, 100, 200]);
        return {
          question: `${device} takes in a signal of ${num(inp)} mW and puts out ${big} mW, with a transistor in between. Where do the ${big} mW come from?`,
          right: { text: "From its battery", value: "battery", why: "The battery drives the large current. The transistor only sets how much of it gets through at each moment." },
          wrong: [
            { text: "From the transistor, which turns a small current into a large one", value: "transistor", why: "It has no energy stored in it, and it doesn't use anything up. Without a battery nothing comes out, no matter how strong the signal is.", mistake: "makes-energy" },
            { text: "From the signal, whose energy is multiplied", value: "signal", why: `You can't multiply energy. The signal has ${num(inp)} mW, and that's all it can give.`, mistake: "makes-energy" },
          ],
          solution: [`The signal only has ${num(inp)} mW, so it can't pay for ${big}.`, "The transistor is like a faucet. A small voltage on the base sets how much current flows from emitter to collector.", `The battery drives that current. So the battery pays for all the ${out}, and for some heat as well.`],
          sense: "That's why a louder amplifier drains its battery faster, even with the same signal.",
          proof: () => { const stores = { signal: inp, transistor: 0, battery: 5 * big }; return Object.entries(stores).find(([, power]) => power >= big)![0]; },
        };
      }
      const total = r.pick([100, 200, 500, 1000]), lost = r.pick([1, 2, 4, 5, 8, 10].filter((x) => x <= total / 20)), gain = (total - lost) / lost, who = r.pick(PEOPLE);
      if (gain < 15) return null;
      if (kind === "count") {
        const from = r.pick(["climb from the emitter into the base", "enter the base from the emitter", "leave the emitter"]);
        return asked(r, {
          question: `Of every ${num(total)} electrons that ${from}, ${lost === 1 ? "1 is" : `${lost} are`} lost in the base. All the others reach the collector. How many times larger is the collector current than the base current?`,
          right: { value: gain, why: `${num(total - lost)} reach the collector for ${lost} at the base: ${num(total - lost)} ÷ ${lost} = ${num(gain, 4)}.` },
          wrong: [
            { value: (total - lost) / total, why: "That's the share that gets across. The base current makes up for the lost ones, so compare with them.", mistake: "stopped-early", work: [`${num(total - lost)} ÷ ${num(total)} = ${num((total - lost) / total)}`] },
            { value: total - lost, why: `That's how many arrive for ${lost} lost ones. You need how many arrive for each lost one.`, mistake: "stopped-early", work: [`${num(total)} − ${lost} = ${num(total - lost)}`] },
            { value: lost / (total - lost), why: "You divided the wrong way around. The collector current is the large one.", mistake: "upside-down", work: [`${lost} ÷ ${num(total - lost)} = ${num(lost / (total - lost))}`] },
            { value: lost, why: "That's the number of lost electrons. You still have to compare it with the ones that arrive.", mistake: "stopped-early" },
          ],
          typed: { unit: "times", hint: "Which electrons make up the collector current, and which ones does the base have to make up for?" },
          solution: [`Of ${num(total)} electrons, ${num(total - lost)} reach the collector.`, lost === 1 ? "The other one falls into a hole in the base, and the base has to bring in a new hole. That's the base current." : `The other ${lost} fall into holes in the base, and the base has to bring in new ones. That's the base current.`, `${num(total - lost)} ÷ ${lost} = ${num(gain, 4)}.`],
          sense: "Ordinary transistors have a gain between about 20 and 1,000.",
          proof: () => { let [far, near] = [0, 0]; for (let i = 1; i <= total * 10; i++) if (i % total < lost) near++; else far++; return far / near; },
        });
      }
      const g = r.pick([50, 80, 100, 120, 150, 200, 250, 300]), ib = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), ic = g * ib, load = r.pick(["a small motor", "a bright LED", "a relay", "a loudspeaker", "a little fan"]);
      if (ic > 60) return null;
      if (kind === "collector") return asked(r, {
        question: `${who} sends ${num(ib)} mA into the base of a transistor with a gain of ${g}. How much current does it let through to ${load} at the collector, in mA?`,
        right: { value: ic, why: `The gain says how many times larger the collector current is: ${g} × ${num(ib)} = ${num(ic)} mA.` },
        wrong: [
          { value: ib / g, why: "You divided. The collector carries the large current, not the small one.", mistake: "upside-down", work: [`${num(ib)} ÷ ${g} = ${num(ib / g)} mA`] },
          { value: g, why: "That's the gain, which is just a number. You still have to multiply it by the base current.", mistake: "stopped-early" },
          { value: ic * 1000, why: "The digits are right, but this is in millionths of an ampere. In milliamperes it's a thousand times less.", mistake: "units-mixed", work: [`${g} × ${num(ib * 1000)} = ${num(ic * 1000)} millionths of an ampere`] },
        ],
        typed: { unit: "mA", hint: "For each charge the base brings in, how many reach the collector?" },
        solution: [`For each electron the base has to make up for, ${g} get across to the collector.`, `So the collector current is ${g} × ${num(ib)} = ${num(ic)} mA.`],
        sense: `The emitter carries both together, which is ${num(ic + ib, 5)} mA.`,
        proof: () => { let sum = 0; for (let i = 0; i < g; i++) sum += ib; return sum; },
      });
      return asked(r, {
        question: `${capital(load)} needs ${num(ic)} mA. ${who} wants to switch it with a transistor that has a gain of ${g}. How much current has to go into the base, at the least, in mA?`,
        right: { value: ib, why: `The base current is ${g} times smaller than the collector current: ${num(ic)} ÷ ${g} = ${num(ib)} mA.` },
        wrong: [
          { value: ic * g, why: "You multiplied. The base gets the small current. That's the whole point of the transistor.", mistake: "upside-down", work: [`${num(ic)} × ${g} = ${num(ic * g)} mA`] },
          { value: ic, why: "Then the transistor would be useless. The base only has to make up for the electrons that get lost.", mistake: "one-part-only" },
          { value: ib / 1000, why: "The digits are right, but this is in amperes. In milliamperes it's a thousand times larger.", mistake: "units-mixed", work: [`${num(ic / 1000)} A ÷ ${g} = ${num(ib / 1000)} A`] },
        ],
        typed: { unit: "mA", hint: "Which of the two currents is the large one? The gain is the ratio." },
        solution: [`Gain = collector current ÷ base current.`, `So the base current is ${num(ic)} ÷ ${g} = ${num(ib)} mA.`],
        sense: "The small currents a computer chip can safely deliver often aren't enough for things like this. A transistor solves that.",
        proof: () => solve((x) => g * x - ic, 0, 100),
      });
    }
    if (level === 2) {
      const kind = r.pick(["share", "share", "emitter", "voltage"] as const);
      if (kind === "share") {
        const share = r.pick([95, 96, 97, 97.5, 98, 98.5, 98.8, 99, 99.1, 99.2, 99.3, 99.4, 99.5, 99.6, 99.7, 99.75, 99.8, 99.9]), lost = round(100 - share, 4), gain = share / lost, back = r.chance(0.4);
        if (back) {
          const g = r.pick([24, 30, 39, 49, 60, 80, 99, 120, 150, 199, 249, 300, 400, 499]), miss = 1000 / (g + 1);
          return asked(r, {
            question: `A transistor has a gain of ${g}. Of every 1,000 electrons that leave the emitter, how many never reach the collector?`,
            right: { value: miss, why: `For each one lost, ${g} arrive, so one in ${g + 1} is lost: 1,000 ÷ ${g + 1} = ${num(miss)}.` },
            wrong: [
              { value: g, why: "That's the gain. It tells you how many arrive for each lost one, not how many are lost.", mistake: "stopped-early" },
              { value: 1000 - miss, why: "That's how many arrive. The question asks for the lost ones.", mistake: "stopped-early", work: [`1,000 − ${num(miss)} = ${num(1000 - miss)}`] },
              { value: 1000 - g, why: "The gain isn't a share of the 1,000. It compares the arrivals with the losses.", mistake: "one-part-only", work: [`1,000 − ${g} = ${1000 - g}`] },
              { value: g / 1000, why: "You divided the gain by 1,000. But a larger gain means fewer are lost, not more.", mistake: "upside-down", work: [`${g} ÷ 1,000 = ${num(g / 1000)}`] },
            ],
            typed: { unit: "electrons", hint: `Take one lost electron together with the ${g} that arrive. How many is that?` },
            solution: [`The gain is arrivals ÷ losses. So for each electron that's lost, ${g} arrive.`, `Together that's ${g + 1} electrons from the emitter, and one of them is lost.`, `Out of 1,000, that makes 1,000 ÷ ${g + 1} = ${num(miss)}.`],
            sense: `Check: ${num(1000 - miss, 5)} ÷ ${num(miss, 4)} is about ${g}.`,
            proof: () => solve((x) => (1000 - x) / x - g, 0.01, 900),
          });
        }
        return asked(r, {
          question: `In a transistor, ${num(share)}% of the electrons from the emitter reach the collector. The base has to make up for the rest. By what factor is the base current amplified?`,
          right: { value: gain, why: `${num(share)} arrive for ${num(lost)} lost ones: ${num(share)} ÷ ${num(lost)} = ${num(gain)}.` },
          wrong: [
            { value: share, why: "That's the share that arrives. To get the gain, compare it with the share that's lost.", mistake: "stopped-early" },
            { value: share / 100, why: "That's the collector current compared with the emitter current. The gain compares it with the base current.", mistake: "stopped-early", work: [`${num(share)} ÷ 100 = ${num(share / 100)}`] },
            { value: lost / share, why: "You divided the wrong way around. The collector current is much larger than the base current.", mistake: "upside-down", work: [`${num(lost)} ÷ ${num(share)} = ${num(lost / share)}`] },
          ],
          typed: { unit: "times", hint: "Out of 100 electrons, how many reach the collector, and how many are lost in the base?" },
          solution: [`Take 100 electrons from the emitter. ${num(share)} reach the collector.`, `The other 100 − ${num(share)} = ${num(lost)} are lost, and the base has to make up for them.`, `So for each one lost at the base, there are ${num(share)} ÷ ${num(lost)} = ${num(gain)} at the collector.`],
          sense: "So little is lost that a tiny change in the share changes the gain a lot. That's why no two transistors have quite the same gain.",
          proof: () => solve((g) => (100 * g) / (g + 1) - share, 1, 100000),
        });
      }
      if (kind === "emitter") {
        const ib = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1, 0.2]), g = r.pick([19, 24, 29, 39, 49, 59, 74, 99, 124, 149, 199, 249]), ie = round(ib * (g + 1), 5), what = r.chance(0.5);
        return asked(r, {
          question: what ? `A current of ${num(ie)} mA flows through the emitter of a transistor, and ${num(ib)} mA through its base. The rest flows through the collector. How large is its gain?` : `A transistor has a gain of ${g}. The current at its emitter is ${num(ie)} mA. How large is the current into its base, in mA?`,
          right: { value: what ? g : ib, why: what ? `The collector carries ${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA, and ${num(ie - ib, 5)} ÷ ${num(ib)} = ${g}.` : `Of ${g + 1} parts at the emitter, one belongs to the base: ${num(ie)} ÷ ${g + 1} = ${num(ib)} mA.` },
          wrong: what
            ? [
                { value: ie - ib, why: "That's the collector current in mA. The gain is how many times larger it is than the base current.", mistake: "stopped-early", work: [`${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA`] },
                { value: (ie - ib) / ie, why: "You compared with the emitter current. The gain compares with the base current.", mistake: "one-part-only", work: [`${num(ie - ib, 5)} ÷ ${num(ie)} = ${num((ie - ib) / ie)}`] },
                { value: ib / (ie - ib), why: "You divided the wrong way around. The gain says how many times larger the collector current is.", mistake: "upside-down", work: [`${num(ib)} ÷ ${num(ie - ib, 5)} = ${num(ib / (ie - ib))}`] },
              ]
            : [
                { value: ie * g, why: "You multiplied. The base current is the small one.", mistake: "upside-down", work: [`${num(ie)} × ${g} = ${num(ie * g)} mA`] },
                { value: ie - ib, why: "That's the current at the collector.", mistake: "stopped-early", work: [`${num(ie - ib, 5)} mA`] },
                { value: ib / 1000, why: "You're off by three places. The emitter current is in milliamperes, and so is the answer.", mistake: "units-mixed" },
              ],
          typed: { unit: what ? "times" : "mA", hint: "The emitter current is the collector current and the base current together." },
          solution: what
            ? ["The emitter carries the collector current and the base current together.", `So the collector carries ${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA.`, `Gain = ${num(ie - ib, 5)} ÷ ${num(ib)} = ${g}.`]
            : ["The emitter carries the collector current and the base current together.", `For each part at the base there are ${g} parts at the collector, so ${g + 1} parts at the emitter.`, `One part is ${num(ie)} ÷ ${g + 1} = ${num(ib)} mA.`],
          sense: "Emitter and collector carry nearly the same current. The only difference is the small base current.",
          proof: () => (what ? solve((x) => ib + x * ib - ie, 0, 10000) : solve((x) => x + g * x - ie, 0, 1000)),
        });
      }
      const dV = r.pick([-0.06, -0.04, -0.03, -0.02, -0.01, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.08]), I = r.pick([0.2, 0.5, 1, 2, 3, 4, 5, 10]), f = Math.exp(dV / KT), value = I * f, more = dV > 0, base = r.pick([0.6, 0.62, 0.64, 0.65, 0.66]);
      return asked(r, {
        question: `With ${num(base)} volts between base and emitter, the collector current of a transistor is ${num(I)} mA. Then the voltage is changed to ${num(base + dV)} volts. How large is the collector current now, in mA? (k T/q is 0.0259 volts.)`,
        right: { value, why: `The hill has become ${num(Math.abs(dV))} V ${more ? "lower" : "higher"}. So e^(${more ? "" : "−"}${num(Math.abs(dV) / KT)}) = ${num(f)} times as many climb it: ${num(value)} mA.` },
        wrong: [
          { value: (I * (base + dV)) / base, why: "You made the current proportional to the voltage. But the number that climbs goes with the power of e.", mistake: "grows-evenly", work: [`${num(I)} × ${num(base + dV)} ÷ ${num(base)} = ${num((I * (base + dV)) / base)} mA`] },
          { value: I / f, why: `You used the change the wrong way around. ${more ? "More" : "Less"} voltage on the base makes the hill ${more ? "lower" : "higher"}.`, mistake: "lost-direction", work: [`${num(I)} ÷ ${num(f)} = ${num(I / f)} mA`] },
          { value: I * (1 + dV / KT), why: "You used the exponent itself as the change. You still have to take e to that power.", mistake: "grows-evenly", work: [`${num(I)} × (1 ${more ? "+" : "−"} ${num(Math.abs(dV) / KT)}) = ${num(I * (1 + dV / KT))} mA`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "mA", hint: "By how much has the hill changed, and how many times as many get up now?" },
        solution: [`The electrons have to climb the hill between emitter and base. Now it's ${num(Math.abs(dV))} V ${more ? "lower" : "higher"}.`, `q V/(k T) = ${num(Math.abs(dV))} ÷ 0.0259 = ${num(Math.abs(dV) / KT)}, so e^(${more ? "" : "−"}${num(Math.abs(dV) / KT)}) = ${num(f)} times as many get up.`, `Nearly all of them reach the collector: ${num(I)} × ${num(f)} = ${num(value)} mA.`],
        sense: "0.06 volts would make a factor of ten. So a few hundredths of a volt are enough to control a current like this.",
        proof: () => I * lowered(dV, KT),
      });
    }
    const story = r.pick(["thin", "thin", "both", "amplifier"] as const);
    if (story === "thin") {
      const part = r.pick([8, 9, 10, 12, 14, 15, 16, 18, 20, 25, 30]), ask = r.pick(["gain", "scale", "scale"] as const);
      if (ask === "gain") {
        const lost = 0.5 / part ** 2, value = 1 / lost;
        return asked(r, {
          question: `An electron in a base wanders a distance L, on average, before it's lost. This base is ${part} times thinner than L. For a thin base, the share of electrons lost is ½ (w/L)². How many electrons get across for each one that's lost?`,
          right: { value: value - 1, why: `The share lost is ½ ÷ ${part}² = 1/${num(value)}. So one in ${num(value)} is lost, and the other ${num(value - 1)} get across.` },
          wrong: [
            { value: 2 * part, why: "You used the thickness only once. On a random walk it counts twice, because most steps undo each other.", mistake: "counts-twice", work: [`½ × 1/${part} = 1/${2 * part}`] },
            { value: part * part, why: "You left out the ½. Only half as many are lost as the square alone would say.", mistake: "one-part-only", work: [`${part}² = ${part * part}`] },
            { value: lost * 100, why: "That's the share that's lost, in percent. The question asks how many get across for each lost one.", mistake: "stopped-early", work: [`½ ÷ ${part}² = ${num(lost * 100)}%`] },
          ],
          typed: { unit: "electrons", hint: `Put w/L = 1/${part} into the rule. That's one lost out of how many?` },
          solution: [`w/L = 1/${part}, and squared that's 1/${part * part}.`, `Lost: ½ × 1/${part * part} = 1/${num(value)}.`, `So out of ${num(value)} electrons, one is lost and ${num(value - 1)} get across.`],
          sense: "This would be the gain if nothing else were lost. In modern transistors, the bigger loss is holes that slip into the emitter.",
          proof: () => { const s = across(1 / part); return s / (1 - s); },
        });
      }
      const thinner = r.chance(0.65), g = r.pick(thinner ? [40, 50, 60, 75, 80, 90, 100, 120, 150, 200] : [120, 150, 180, 200, 240, 250, 300, 360, 400, 450, 500, 600]), k = r.pick([2, 3, 4, 5]), value = thinner ? g * k * k : g / k / k;
      // Somebody may count the lost one in: 1 of g + 1. Both ways must lead to the same answer within what counts as right.
      if (value > 1000 || Math.abs(((g + 1) * value) / g - 1 - value) > 0.025 * value) return null;
      return asked(r, {
        question: `In a transistor with a thin base, nearly the whole base current makes up for electrons lost in the base. For each lost one, ${g} get across. A new transistor is the same, except that its base is ${k === 2 ? (thinner ? "half as thick" : "twice as thick") : `${k} times ${thinner ? "thinner" : "thicker"}`}. About how many get across there for each lost one?`,
        right: { value, why: `An electron spends ${k} × ${k} = ${k * k} times ${thinner ? "less" : "more"} time in the base, so ${k * k} times ${thinner ? "fewer" : "more"} are lost. The gain becomes ${thinner ? `${g} × ${k * k}` : `${g} ÷ ${k * k}`} = ${num(value)}.` },
        wrong: [
          { value: thinner ? g * k : g / k, why: "You made the losses proportional to the thickness. But an electron wanders at random, so the time goes as the square of the thickness.", mistake: "counts-twice", work: [`${g} ${thinner ? "×" : "÷"} ${k} = ${num(thinner ? g * k : g / k)}`] },
          { value: thinner ? g / k / k : g * k * k, why: `You have it the wrong way around. In a ${thinner ? "thinner" : "thicker"} base ${thinner ? "fewer" : "more"} electrons are lost, so the gain must ${thinner ? "grow" : "shrink"}.`, mistake: "upside-down", work: [`${g} ${thinner ? "÷" : "×"} ${k * k} = ${num(thinner ? g / k / k : g * k * k)}`] },
          { value: g, why: "Then the thickness wouldn't matter. But the longer an electron spends in the base, the more likely it is to fall into a hole.", mistake: "one-part-only" },
          { value: thinner ? g * k ** 3 : g / k ** 3, why: "You used the third power, as if for a volume. The electrons only have to cross the base in one direction.", mistake: "counts-twice", work: [`${k}³ = ${k ** 3}`] },
        ],
        typed: { unit: "electrons", hint: "On a random walk, how much longer does it take to get twice as far?" },
        solution: [`Nothing pushes the electrons along inside the base, so they wander at random. To cross a base ${k} times ${thinner ? "thinner" : "thicker"}, they need ${k * k} times ${thinner ? "fewer" : "more"} steps.`, `The risk of being lost is the same at every moment, so ${k * k} times ${thinner ? "fewer" : "more"} are lost.`, `Nearly all of them get across, before and after. So for each lost one it's now ${g} ${thinner ? "×" : "÷"} ${k * k} = ${num(value)}.`],
        sense: value > 300 ? "In a real transistor, holes slipping into the emitter would then set the limit, so the gain might stay lower." : "Real transistors do have gains like that.",
        proof: () => { const w = solve((x) => { const s = across(x, 400); return s / (1 - s) - g; }, 0.005, 1.5), s = across(thinner ? w / k : w * k, 400); return s / (1 - s); },
      });
    }
    if (story === "both") {
      const total = r.pick([1000, 2000, 5000]), lost = r.pick([1, 2, 3, 4, 5, 6]), slip = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), arrive = total - lost, gain = arrive / (lost + slip);
      if (gain > 900) return null;
      return asked(r, {
        question: `In a transistor, ${num(total)} electrons climb from the emitter into the base, and ${lost === 1 ? "1 of them is" : `${lost} of them are`} lost there. In the same time, ${slip} holes climb the other way, from the base into the emitter. How large is the gain?`,
        right: { value: gain, why: `The base has to bring in ${lost} + ${slip} = ${lost + slip} holes, and ${num(arrive)} electrons reach the collector. ${num(arrive)} ÷ ${lost + slip} = ${num(gain)}.` },
        wrong: [
          { value: arrive / lost, why: `You left out the ${slip} holes that slip into the emitter. The base has to replace those too.`, mistake: "one-part-only", work: [`${num(arrive)} ÷ ${lost} = ${num(arrive / lost)}`] },
          { value: arrive / slip, why: `You left out the ${lost === 1 ? "electron that is" : "electrons that are"} lost in the base. ${lost === 1 ? "It uses up a hole" : "Each of them uses up a hole"} too.`, mistake: "one-part-only", work: [`${num(arrive)} ÷ ${slip} = ${num(arrive / slip)}`] },
          { value: (total - lost - slip) / total, why: "That's a share. The gain compares the collector current with the base current.", mistake: "stopped-early" },
          { value: arrive / Math.abs(slip - lost || 0.5), why: "You subtracted one from the other. But both use up holes in the base, so they add.", mistake: "lost-direction", work: [`${num(arrive)} ÷ ${Math.abs(slip - lost)}`] },
        ].filter((w, i) => i !== 3 || slip !== lost),
        typed: { unit: "times", hint: "The base has to replace holes that are lost in two ways. What are they?" },
        solution: [`${num(total)} − ${lost} = ${num(arrive)} electrons reach the collector.`, `The base loses holes in two ways: ${lost} ${lost === 1 ? "is" : "are"} filled by ${lost === 1 ? "an electron" : "electrons"}, and ${slip} climb into the emitter.`, `So it has to bring in ${lost + slip} new ones, and that's the base current.`, `Gain = ${num(arrive)} ÷ ${lost + slip} = ${num(gain)}.`],
        sense: "To keep the second loss small, the emitter is doped much more heavily than the base. Then many electrons and only a few holes cross the same hill.",
        proof: () => 1 / (lost / arrive + slip / arrive),
      });
    }
    const I = r.pick([0.2, 0.5, 1, 2, 4, 5]), kOhm = r.pick([0.5, 1, 2, 3, 5, 10]), mV = r.pick([0.2, 0.5, 1, 2]), drop = I * kOhm, change = drop * (Math.exp(mV / 1000 / KT) - 1), who = r.pick(PEOPLE);
    if (drop > 10 || drop < 1) return null;
    return asked(r, {
      question: `${who} builds an amplifier. A transistor lets ${num(I)} mA flow through a resistor of ${num(kOhm * 1000)} ohms at its collector, so the voltage across the resistor is ${num(drop)} V. A microphone raises the voltage on the base by ${num(mV)} mV. By how many mV does the voltage across the resistor grow? (k T/q is 25.9 mV.)`,
      right: { value: change * 1000, why: `The current grows by the factor e^(${num(mV)} ÷ 25.9) = ${num(1 + change / drop, 4)}, so by ${num((100 * change) / drop)}%. That share of ${num(drop)} V is ${num(change * 1000)} mV.` },
      wrong: [
        { value: mV, why: "Then nothing would be amplified. The base sets how large the current is, and that current makes the voltage across the resistor.", mistake: "one-part-only" },
        { value: (change / drop) * 100, why: "That's how many percent the current grows. You still need the voltage across the resistor.", mistake: "stopped-early", work: [`e^(${num(mV)} ÷ 25.9) − 1 = ${num((change / drop) * 100)}%`] },
        { value: ((drop * mV) / 650) * 1000, why: "You made the current proportional to the whole voltage on the base, about 0.65 V. But the hill works through a power of e, which reacts much more strongly.", mistake: "grows-evenly", work: [`${num(mV)} mV of 650 mV is ${num((100 * mV) / 650)}%`, `that share of ${num(drop)} V is ${num(((drop * mV) / 650) * 1000)} mV`] },
        { value: change, why: "This is in volts. In millivolts the number is a thousand times larger.", mistake: "units-mixed", work: [`${num(change / drop)} × ${num(drop)} V = ${num(change)} V`] },
      ],
      typed: { unit: "mV", hint: "By what percentage does the current grow when the hill gets this much lower? The voltage across the resistor grows by the same percentage." },
      solution: [`The hill gets ${num(mV)} mV lower. So e^(${num(mV)} ÷ 25.9) = ${num(1 + change / drop, 4)} times as many electrons climb it.`, `The current grows by ${num((100 * change) / drop)}%, and so does the voltage across the resistor, because it's current × resistance.`, `${num(change / drop)} × ${num(drop * 1000)} mV = ${num(change * 1000)} mV.`],
      sense: `The signal has become ${num((change * 1000) / mV, 2)} times larger. The energy for that comes from the power supply that drives the ${num(I)} mA.`,
      proof: () => { const more = I * lowered(mV / 1000, KT); return (more - I) * kOhm * 1000; },
    });
  },
};

export const coach: LessonCoach = {
  lesson: "semiconductors", mistakes, ideas: [fullOrFree, lightGap, steadyProduct, donorHydrogen, hall, junctionHill, diode, transistor],
  questions: {
    // Diamond has plenty of electrons. Why doesn't it conduct?
    "11yg9mc": {
      idea: "full-or-free", level: 1, options: [{ mistake: "looks-at-electrons" }, null, { mistake: "looks-at-electrons" }],
      solution: ["In any crystal the electrons travel through the whole thing as waves. So being stuck can't be the answer, not even for diamond.", "Now count. Each wave holds two electrons, and in diamond the outer electrons fill the lower bands completely.", "In a full band as many electrons move left as right, so their currents cancel. A push can't change that, because every place is taken.", "The next free place is 5.5 eV higher. At room temperature, the typical energy of heat is about 0.026 eV, so hardly any electron ever gets there."],
      sense: "Copper has only one loose electron per atom, fewer than diamond's four, and it conducts beautifully, because its band is half full. So it's the free places that count.",
    },
    // The gap of silicon is 1.12 eV. What is the longest wavelength that can lift an electron across?
    "1m6z40o": {
      idea: "light-gap", level: 1,
      typed: [
        { value: 1388.8, why: "You multiplied 1,240 by 1.12. That would mean longer waves could cross a wider gap, but longer waves have weaker photons.", mistake: "upside-down", work: ["1,240 × 1.12 = 1,389"] },
        { value: 0.000903, why: "You divided the gap by 1,240. The rule is energy = 1,240 ÷ wavelength, so the wavelength is 1,240 ÷ energy.", mistake: "upside-down", work: ["1.12 ÷ 1,240 = 0.0009"] },
        { value: 553.6, why: "You let two photons share the gap, or counted it once for the electron and once for the hole. One photon has to pay for all of it.", mistake: "pooled-photons", work: ["1,240 ÷ (2 × 1.12) = 554"] },
        { value: 1.107, why: "The digits are right, but this is in thousandths of a millimeter, and the question asks for nanometers.", mistake: "units-mixed", work: ["1.24 ÷ 1.12 = 1.107"] },
      ],
      solution: ["To lift an electron, a photon has to have at least 1.12 eV.", "The longer the wave, the less energy its photons have. So the longest wave that works is the one with exactly 1.12 eV per photon.", "1,240 ÷ wavelength = 1.12, so the wavelength is 1,240 ÷ 1.12 = 1,107 nm."],
      sense: "Red light ends at about 700 nm, so this is infrared. That fits, because silicon absorbs all visible light and looks dark.",
    },
    // What is a hole?
    "12wiodv": {
      idea: "full-or-free", level: 1, options: [{ mistake: "hole-is-a-thing" }, null, { mistake: "hole-is-a-thing" }],
      solution: ["Start with a full band. It carries no current, and together with the nuclei the crystal is neutral.", "Take one electron away. Now there's one positive charge that nothing cancels, so the empty place acts like +q.", "The electrons next to it can move into the empty place, one after another. So it wanders, always the opposite way from them.", "From the outside, that looks like one positive charge moving. But it's really what all the other electrons in the band do together."],
      sense: "A hole can't leave the crystal, just as a bubble can't leave the water. So it isn't a particle of its own.",
    },
    // In germanium ε is 16, and take an effective mass of 0.12 times the free mass. How strongly is the fifth electron held?
    ip3847: {
      idea: "donor-hydrogen", level: 2,
      typed: [
        { value: 102, why: "You divided by ε only once. The weaker force also lets the electron move farther out, and that makes the pull even weaker.", mistake: "counts-twice", work: ["13.6 × 0.12 ÷ 16 = 0.102 eV"] },
        { value: 53.1, why: "You left out the mass. A lighter electron spreads out farther and isn't held as strongly.", mistake: "one-part-only", work: ["13.6 ÷ 16² = 0.0531 eV"] },
        { value: 0.006375, why: "This is right in electronvolts. The question asks for thousandths of an eV.", mistake: "units-mixed", work: ["13.6 × 0.12 ÷ 16² = 0.0064 eV"] },
        { value: 443, why: "You divided by the mass. But a lighter electron is held more weakly, not more strongly.", mistake: "upside-down", work: ["13.6 ÷ 0.12 ÷ 16² = 0.443 eV"] },
      ],
      solution: ["The fifth electron and the extra positive charge are like hydrogen, where the electron is held with 13.6 eV.", "The electron acts as if it had 0.12 times its mass. That counts once: 13.6 × 0.12 = 1.632 eV.", "The force is 16 times weaker. That counts twice, once for the pull itself and once for the larger distance: 1.632 ÷ 256 = 0.0064 eV.", "In thousandths of an eV that's 6.4."],
      sense: "At room temperature k T is about 26 thousandths of an eV. So the electron comes off right away, and even in liquid nitrogen most of them are free.",
    },
    // You put phosphorus into silicon, and it becomes n-type. Is the piece of silicon now negatively charged?
    bttye1: {
      idea: "steady-product", level: 1, options: [{ mistake: "letter-is-charge" }, { mistake: "letter-is-charge" }, null],
      solution: ["A phosphorus atom has 15 electrons and 15 protons, so it's neutral.", "A silicon atom has 14 of each. So phosphorus brings one extra electron, but also one extra proton.", "The electron may leave its atom and wander off, but it stays in the crystal. The proton stays put as a fixed plus charge.", "The total charge is zero, before and after. The n only tells you which charges are free to move."],
      sense: "It has to be that way, because you added neutral atoms to a neutral crystal.",
    },
    // You add 10¹⁵ donors to each cubic centimeter. How many thousand holes are left there?
    "11v9io5": {
      idea: "steady-product", level: 2,
      typed: [
        { value: 1e7, why: "You left the holes at 10¹⁰. But now there are 100 thousand times as many electrons, so each hole meets one much sooner and disappears.", mistake: "others-stay", work: ["10¹⁰ holes = 10 million thousand"] },
        { value: 1e5, why: "10⁵ is the number of holes. The question asks for thousands, so that's 100.", mistake: "units-mixed", work: ["10²⁰ ÷ 10¹⁵ = 10⁵"] },
        { value: 1e12, why: "That's the number of donors, counted in thousands. It's also the number of electrons, but the question asks for the holes.", mistake: "stopped-early", work: ["10¹⁵ = 10¹² thousand"] },
        { value: 200, why: "You put an extra 2 in for the two kinds. But the product is one number times the other, 10¹⁰ × 10¹⁰.", mistake: "counts-twice", work: ["2 × 10²⁰ ÷ 10¹⁵ = 2 × 10⁵"] },
      ],
      solution: ["In the pure crystal, the product of electrons and holes is 10¹⁰ × 10¹⁰ = 10²⁰. It depends only on the crystal and its temperature.", "Each donor gives one electron. Next to 10¹⁵ of those, the 10¹⁰ from heat don't matter, so there are about 10¹⁵ electrons.", "The product still has to be 10²⁰. So there are 10²⁰ ÷ 10¹⁵ = 10⁵ holes.", "That's 100 thousand."],
      sense: "There are 100 thousand times more electrons and 100 thousand times fewer holes, so the product comes out the same.",
    },
    // A strip of doped silicon is 0.1 mm thick. How many millivolts is the sideways voltage?
    g17qva: {
      idea: "hall", level: 2,
      typed: [
        { value: 0.00625, why: "This is right in volts. The question asks for millivolts, and there are a thousand of those in a volt.", mistake: "units-mixed", work: ["10⁻⁴ ÷ 0.016 = 0.00625 V"] },
        { value: 6250, why: "You put the current in as 1 ampere. It's 1 milliampere, a thousandth of that.", mistake: "units-mixed", work: ["1 × 0.1 ÷ 0.016 = 6.25 V"] },
        { value: 0.000625, why: "You left out the thickness. In a thin strip there are fewer carriers for the same current, so they have to go faster.", mistake: "one-part-only", work: ["10⁻⁴ ÷ (10²¹ × 1.6 × 10⁻¹⁹) = 6.25 × 10⁻⁷ V"] },
        { value: 160, why: "You have the formula upside down. More current should give more voltage, so the current goes on top.", mistake: "upside-down", work: ["0.016 ÷ 10⁻⁴ = 160"] },
      ],
      solution: ["The magnetic field pushes the electrons to one edge until the piled-up charge pushes back just as hard. That gives voltage = current × field ÷ (N q × thickness).", "First put everything in amperes and meters: 1 mA = 0.001 A, and 0.1 mm = 10⁻⁴ m.", "Top: 0.001 × 0.1 = 10⁻⁴.", "Bottom: 10²¹ × 1.6 × 10⁻¹⁹ × 10⁻⁴ = 0.016.", "10⁻⁴ ÷ 0.016 = 0.00625 V, which is 6.25 mV."],
      sense: "A few thousandths of a volt is small, but any cheap voltmeter can show it. A sensor with fewer carriers would give more.",
    },
    // In a strip, the edge to which the carriers are pushed becomes negative. What does that tell you?
    "1dxb3vo": {
      idea: "hall", level: 1, options: [{ mistake: "lost-direction" }, { mistake: "one-part-only" }, null],
      solution: ["The magnetic field pushes the carriers to one edge, and they collect there.", "They bring their own charge with them. If they're negative, the edge becomes negative.", "Positive carriers would be pushed to the same edge, because both their motion and their charge are reversed. But they would make it positive.", "Here it's negative, so the current is mostly carried by electrons."],
      sense: "This is one of the few experiments that can tell the two apart. A lamp glows the same way with either one.",
    },
    // Holes are 10¹² times rarer on the n side than on the p side. How high is the hill?
    jcdpnp: {
      idea: "junction-hill", level: 1,
      typed: [
        { value: 0.0595, why: "That's the hill for a single factor of ten. Here there are twelve of them, stacked on top of each other.", mistake: "stopped-early" },
        { value: 7.14, why: "You counted each factor of ten as ten steps. It's only one step, and 10¹² has 12 of them.", mistake: "grows-evenly", work: ["120 × 0.0595 = 7.14 V"] },
        { value: 0.311, why: "You used 0.0259 volts, which is k T/q. That only makes them 2.7 times rarer. A factor of ten takes 0.0595.", mistake: "one-part-only", work: ["12 × 0.0259 = 0.311 V"] },
        { value: 0.7735, why: "You counted the digits. A 1 with twelve zeros has 13 digits, but it's only 12 factors of ten.", mistake: "counts-twice", work: ["13 × 0.0595 = 0.77 V"] },
      ],
      solution: ["10¹² is ten times ten times ten and so on, twelve times.", "Each time the holes get ten times rarer, the hill has to rise by 0.0595 volts.", "These steps are stacked on top of each other: 12 × 0.0595 = 0.714 V."],
      sense: "The gap of silicon is 1.12 eV, and the hill stays below that. A bit over half a volt is what we'd expect.",
    },
    // There are 0.7 volts inside the junction. You connect a wire through a small lamp. Does it glow?
    "106loee": {
      idea: "junction-hill", level: 2, options: [null, { mistake: "hill-is-battery" }, { mistake: "hill-is-battery" }],
      solution: ["The hill grew until as many charges climb it as roll down. It's there because it stops the flow.", "Now close the loop with a wire. Where the metal touches the crystal, charges cross over too, until a step in the voltage stops them.", "Go once around the loop and add up all the steps. In balance the total is zero, so nothing drives a current.", "If the lamp did glow, it would be getting its energy from a crystal in which nothing gets used up. That can't happen."],
      sense: "If light falls on the junction, or one contact is warmer than the other, it's no longer in balance. Then a current does flow, and its energy comes from the light or the heat.",
    },
    // You heat one end of a p-type rod. What charge does the cold end get?
    "1wuxh2g": {
      idea: "full-or-free", level: 2, options: [{ mistake: "hole-is-a-thing" }, null, { mistake: "one-part-only" }],
      solution: ["In a p-type rod nearly all the free charges are holes, and a hole acts like a positive charge.", "At the hot end they move faster. So more of them wander from the hot end to the cold end than back.", "The cold end ends up with extra positive charge, and the hot end is short of it. The rod as a whole stays neutral.", "The field of these charges soon stops the drift, and a steady voltage remains."],
      sense: "In an n-type rod it's the other way around. So you can tell the two apart with a hot needle and a voltmeter.",
    },
    // You put 0.1 volts on a diode in the easy direction. The current is how many times I₀?
    gmrm6t: {
      idea: "diode", level: 2,
      typed: [
        { value: 3.86, why: "That's only the exponent. The current goes with e to that power.", mistake: "grows-evenly", work: ["0.1 ÷ 0.0259 = 3.86"] },
        { value: 0.979, why: "That's the current the hard way, with the battery turned around. The easy way the exponent is positive.", mistake: "lost-direction", work: ["1 − e^(−3.86) = 0.98"] },
        { value: 7244, why: "You raised ten to this power. The formula uses e, which is 2.718.", mistake: "one-part-only", work: ["10 to the power 3.86 is about 7,240"] },
        { value: 2.86, why: "You subtracted the 1 from the exponent. Take the power of e first, then subtract the 1.", mistake: "one-part-only", work: ["3.86 − 1 = 2.86"] },
      ],
      solution: ["The easy way means plus on the p side, so the hill gets lower and more holes climb it.", "The exponent is q V/(k T) = 0.1 ÷ 0.0259 = 3.86.", "Climbers: e^(3.86) = 47.5 times I₀.", "One I₀ is still rolling down the other way. That leaves 47.5 − 1 = 46.5 times I₀."],
      sense: "With 0.12 volts there would be a hundred times as many climbers, and with 0.06 volts ten times. So 0.1 volts should be in between, and it is.",
    },
    // A transistor lets out 99 of every 100 electrons at the far side, and 1 at the base. How many times is the base current amplified?
    cdi4um: {
      idea: "transistor", level: 1,
      typed: [
        { value: 0.99, why: "That's the share that gets across. To see how much the base current is amplified, compare the 99 with the 1.", mistake: "stopped-early", work: ["99 ÷ 100 = 0.99"] },
        { value: 0.0101, why: "You divided the wrong way around. The collector carries the large current.", mistake: "upside-down", work: ["1 ÷ 99 = 0.0101"] },
        { value: 9900, why: "You multiplied by 100 once more, but the 99 is already out of a hundred. 99 arrive and 1 is lost, so compare those two.", mistake: "counts-twice", work: ["99 × 100 = 9,900"] },
      ],
      solution: ["Take 100 electrons that leave the emitter. 99 of them reach the collector.", "One is lost in the base, and the base has to make up for it. So for these 100 electrons, the base current is 1.", "The collector current is 99 times that: 99 ÷ 1 = 99."],
      sense: "If 995 of 1,000 got across, it would be 995 to 5, or 199. Losing just a little less makes a big difference.",
    },
    // What does a transistor do?
    eos9mq: {
      idea: "transistor", level: 1, options: [null, { mistake: "makes-energy" }, { mistake: "makes-energy" }],
      solution: ["Between the emitter and the base there's a hill for the electrons. The voltage on the base sets its height.", "Lower it by 0.06 volts, and ten times as many get over. Nearly all of them cross the thin base and fall down to the collector.", "So a small signal at the base controls a large current. The energy for that current comes from the power supply."],
      sense: "Think of a faucet. A light turn of the hand gives you a strong stream, but without pressure in the pipe nothing comes out.",
    },
  },
};
