import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { an, capital, CHARGE, LIGHT, num as written, PEOPLE, PLANCK, raised, round } from "../write";

/** Four digits in every worked line, so that a sum comes out as it is written. The choices are rounded to three. */
const num = (x: number, digits = 4) => written(x, digits);

const mistakes: Mistake[] = [
  {
    id: "looks-at-electrons", habit: "part", name: "Asked about electrons, not free places",
    thinking: "A current is made of moving electrons. So it seems to depend on how many there are, how loosely they sit and how hard they are pushed. For a wire this is a good guide.",
    why: [
      "Take a frame of sliding tiles and fill it to the last place. There are plenty of tiles, they are loose, and you may push as hard as you like. Nothing changes, for no tile has a place to go to.",
      "In diamond each atom brings four outer electrons, in sodium only one. Yet sodium conducts and diamond does not. What sodium has are free places right above its highest electrons.",
    ],
    fix: "First ask how far the highest band is filled. Partly full means a metal. Exactly full means: now ask how wide the gap is.",
    always: "Ask where an electron could go, not how many there are.",
  },
  {
    id: "hole-is-a-thing", habit: "picture", name: "Took the hole for a thing, or for nothing",
    thinking: "A hole in a sock is a missing piece, and what is missing can neither move nor have a charge. And if it does act like a particle, then it seems that it must be one, like a proton. The word pulls both ways.",
    why: [
      "Watch one empty seat in a row of a theater. One after the other, people move up by one seat to the left, and the empty seat travels to the right. No seat has moved. Still you can say where the empty one is and how fast it goes.",
      "The charge is just as real. With all its electrons the crystal is neutral. Take one away, and one plus charge of some nucleus is left over, wherever the empty place happens to be.",
    ],
    fix: "Read “hole” as short for what all the other electrons of the band do together. It counts as +q, it moves as a plus charge would, and it lives only inside the crystal.",
    always: "A hole is one missing electron, and it counts as +q.",
  },
  {
    id: "letter-is-charge", habit: "names", name: "Read the letter as a charge",
    thinking: "The n is short for negative and the p for positive, and a donor does bring one electron more. So it sounds as if the whole piece had become charged.",
    why: [
      "Count both sides of a phosphorus atom. It has one electron more than silicon, and also one proton more. You add neutral atoms to a neutral crystal, and the sum is neutral.",
      "If every donor did leave a charge over, a cubic centimeter with 10¹⁵ of them would have a field at its surface thousands of times stronger than what makes sparks in air. It would throw lightning at everything around it.",
    ],
    fix: "The letter tells which charges are free to move. For the total, count the fixed charges of the foreign atoms as well.",
    always: "The letter says who moves, not what it all adds up to.",
  },
  {
    id: "others-stay", habit: "change", name: "Left the other number as it was",
    thinking: "Donors bring electrons, and nobody touched the holes. So it seems fair that only the one number changes, and by just as much as was put in.",
    why: [
      "Pairs are still made at the old pace. But with a thousand times as many electrons around, each hole meets one a thousand times sooner and is gone. So at any moment there are far fewer holes than before.",
      "Try the small case: 2 electrons, 2 holes, and 3 donors. With 5 electrons and still 2 holes the product is 10 and not 4. Then pairs vanish two and a half times as fast as they are made, and that cannot last.",
    ],
    fix: "Use both conditions together: the charges must balance, and electrons times holes must be what it was in the pure crystal.",
    always: "After doping both numbers change, until their product fits again.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of the one, twice as much of the other. In a plain wire current and voltage do go together like that, and so do most things in daily life.",
    why: [
      "Put 0.06 volts on a diode, and 9 times I₀ flows. Put 0.12 volts on it, and it is not 18 times but 99 times I₀.",
      "It is the hill that does it. How many get over goes by Boltzmann's law, and there the height stands in an exponent. Each 0.06 volts multiply the number by ten. Things that multiply at every step soon run away from things that only add.",
    ],
    fix: "Look where the quantity stands. If it is in an exponent, equal steps multiply, and you have to go through the power of e or of ten.",
    always: "In an exponent equal steps multiply. They do not add.",
  },
  {
    id: "counts-twice", habit: "scaling", name: "Let it count the wrong number of times",
    thinking: "You saw that this quantity matters, and you put it in. The question is only how often it works: once, twice, or as a root. Nothing in the wording tells you that.",
    why: [
      "Weaken the pull in a hydrogen atom by 12, and two things happen. The electron drifts 12 times farther out. And at each distance the pull is 12 times weaker. So the energy that holds it falls by 12 × 12 = 144, while the radius grows only by 12.",
      "It is the same with an electron that wanders at random. Half the distance takes a quarter of the steps, because on such a walk most steps undo each other.",
    ],
    fix: "Follow the quantity through the problem and count at how many places it acts. Two places mean a square, and half of a product shared by two means a root.",
    always: "Count at how many places it acts before you put it in.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Turned a direction around",
    thinking: "You had the right things in hand, and one of them went in the wrong way around. With plus and minus, with a hill for the one that is a valley for the other, and with two ways to connect a battery, this happens fast.",
    why: [
      "Test it with what you know for sure: unlike charges attract. An electron is drawn to plus and a hole to minus. Put the plus of a battery on the p side, and it pushes the holes toward the junction. That is the easy way.",
      "Also ask what your answer would mean. If a hole ran against the push of the field, the crystal would feed the battery and not the other way around.",
    ],
    fix: "Draw plus and minus, put in one electron and one hole, and see where each is drawn. The rest follows from that.",
    always: "Draw one electron and one hole, and see where each is pulled.",
  },
  {
    id: "current-is-electrons", habit: "viewpoint", name: "Mixed the current with its carriers",
    thinking: "The current is drawn as an arrow, and it seems natural that whatever carries it runs along that arrow, or that carriers of opposite sign must work against each other.",
    why: [
      "Take two boxes. Carry one plus charge from the left box to the right one, and the right box has gained one. Now carry one minus charge from the right box to the left. The right box has lost a minus, so it has gained one again. It is the same current.",
      "So electrons that run left are a current to the right. In pure silicon both kinds move at once, in opposite directions, and their currents add.",
    ],
    fix: "Keep two arrows apart, one for the current and one for the motion of the carriers. For plus charges they agree, for electrons they are opposite.",
    always: "Minus going left is the same current as plus going right.",
  },
  {
    id: "hill-is-battery", habit: "cause", name: "Took the hill for a battery",
    thinking: "There are volts between the two sides, and a battery is a thing with volts between its ends. So it ought to drive a current as well.",
    why: [
      "A battery pays for every charge that it moves, with its chemicals. In a junction that just lies there, nothing is used up. If it could light a lamp, it would do so forever, for nothing.",
      "What is easily missed is the rest of the loop. Where the wire touches the crystal there are steps of voltage too. Walk once around through hills and valleys, and you are back at the height where you began.",
    ],
    fix: "Add up all steps around the whole loop. In the dark and at one temperature they cancel. Only a battery, light, or a difference in warmth can change that.",
    always: "Go once around the loop. In balance all steps cancel.",
  },
  {
    id: "makes-energy", habit: "cause", name: "Thought it makes the power itself",
    thinking: "Something small goes in and something large comes out. So it looks as if the device had made more out of less, or had a store of its own inside.",
    why: [
      "Turn on a water tap with one finger. The water that comes out could push over a bucket. Your finger did not give it that. The pressure in the pipe did, and your finger only opened the way.",
      "Take away the supply of an amplifier, and the strongest signal at the base brings nothing out. The large current comes from the supply. The small one decides how much of it may pass.",
    ],
    fix: "Ask two questions: who sets how much flows, and who pays for it? For a transistor these are two different things.",
    always: "Ask who pays for the energy. It is the supply.",
  },
  {
    id: "pooled-photons", habit: "adding", name: "Poured the photons together",
    thinking: "Bright light brings a lot of energy. So you treated it like water from a tap, a stream that can be collected and then shared out in portions of any size.",
    why: [
      "Think of a machine that sells a drink for one coin and gives no change. A coin that is too small falls through, however many of them you have. A coin that is too big gives one drink, and the change is lost.",
      "Infrared light of 1,500 nm goes through silicon even from a strong laser. A faint blue lamp frees electrons at once. It is not the brightness that decides, but what a single photon brings.",
    ],
    fix: "Take one photon alone. If it brings more than the gap, it makes one pair, never two. If it brings less, it makes none. Only then count the photons.",
    always: "One photon, one pair at most, and no change given.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the question stands out, and with it you did your work. Another piece was easy to overlook, for it is small, or it acts quietly in the background.",
    why: [
      "The formula of the diode shows it. Without the −1, for the holes that roll down, a diode at zero volts would carry the current I₀ with nothing to drive it.",
      "Nearly everything in this lesson comes in twos: electrons and holes, climbers and rollers, donors and acceptors, two spins for each wave, how strongly a thing is held and how heavy it is.",
    ],
    fix: "Before you calculate, write down the partner of everything you use. Then decide whether it matters here.",
    always: "Things come in twos here. Look for the partner.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost a unit on the way",
    thinking: "The numbers went in as they stand in the question. But some of them were in millimeters, thousandths or cubic centimeters, and the formula wants meters, amperes and volts.",
    why: [
      "A cubic meter is not a hundred cubic centimeters, but 100 × 100 × 100, a million. So one slip here changes the answer by six places.",
      "Compare the size with something you know. A sensor gives thousandths of a volt, not hundreds of volts. A foreign atom holds its electron with hundredths of an electronvolt.",
    ],
    fix: "Turn everything into meters, amperes, volts and tesla in a first line of its own. Only then calculate, and turn the result back at the end.",
    always: "First line: everything in meters, amperes and volts.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then one stood above the line that belongs below, or you multiplied where you should divide, or took a difference one step too early. Under time pressure a formula turns over easily.",
    why: [
      "Try an extreme. Make one number a hundred times larger and ask what must happen. A longer wave must mean a weaker photon. More carriers must mean a smaller sideways voltage. If your way says the opposite, it is turned over.",
      "It also helps to know one case by heart. Green light of 500 nm has about 2.5 eV in each photon, and red light of 700 nm has less, about 1.8.",
    ],
    fix: "Say the formula in words before you use it: more of this gives more, or less, of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true and you need it. But it is a number from the middle of the way, and because it took some work, it feels like the end.",
    why: [
      "Units give it away. A field in volts per meter is not yet a voltage, and a share in percent is not yet a gain.",
      "Or put your number back into the story. If 99.5 percent of the electrons get across, the current is amplified neither 99.5 times nor 0.995 times. For each 0.5 that is lost 99.5 arrive, and that is 199 to 1.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again and compare.",
    always: "Name your number, then read the last sentence again.",
  },
  {
    id: "only-the-average", habit: "limits", name: "Looked only at the average",
    thinking: "The energy of heat is so much smaller than the gap or the hill. So it seems that nothing can get over, just as you cannot jump over a house.",
    why: [
      "The energy k T is only an average. Now and then one electron gets many lucky kicks in a row. In silicon it is one in millions of millions. But a cubic centimeter holds so many that ten thousand million are free at every moment.",
      "You know it from a puddle. It dries at 20 °C, far below boiling, because again and again a few molecules are fast enough to leave.",
    ],
    fix: "Ask for the share that has enough, e^(−cost/(k T)), and multiply it by the huge number of tries.",
    always: "Rare is not never. Multiply the small share by the large crowd.",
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
  spot: "The question asks why something conducts or does not, what a hole is, how it moves, or what warmth and light do to the number of charges that can move.",
  teach: [
    "Take one of those sliding puzzles, a flat frame with fifteen loose tiles and one empty place. Now put a tile into the last place too. The tiles are as loose as before, but whatever you do, nothing moves. That is a full band. Its electrons are not stuck. They have nowhere to go.",
    "In a crystal the places are waves, not spots in a frame. For each wave to the right there is one to the left that runs just as fast. If all are taken, the two halves cancel, and no push can change that. If the band is half full, there are free places right next to the highest electrons. A small push, and more run one way than the other. That is a metal.",
    "Now take out one tile. At once the puzzle moves again. Fifteen tiles do the moving, but it is easier to follow the one empty place, and it always goes the opposite way from the tiles. An electron is drawn to plus, so the empty place wanders to minus, just as a plus charge would. And the crystal lacks one electron, so it has one plus too many there. That is a hole, charge +q.",
    "How do holes come about? An electron must be lifted over the gap, by heat, by light, or by a foreign atom that takes it. With heat it is a matter of luck: hardly any for a gap of 5.5 eV, and a useful few for 1.1 eV.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "Leave the link at 1 eV. Set the wave number to 1 and read off the speed, then set it to −1. Now imagine an electron on every place from the left end to the right end. What do all these speeds add up to? At last go to 3.1 and look at the mass.",
    saw: "At 1 the electron runs at 767 km/s, at −1 at −767 km/s. Every place has such a partner, so a full band carries nothing. Near the edge, at 3.1, the mass is −0.4. Take away an electron there, and what is left behaves like a plus charge with the ordinary mass +0.4.",
  },
  plan: [
    "How far is the highest band filled? Count two seats for each atom and band.",
    "Partly full: a metal. Exactly full: compare the gap with what heat or light can give.",
    "Count both kinds, the lifted electrons and the holes they left behind.",
    "For a hole, think of a plus charge with a positive mass that sits at the top of the band.",
  ],
  say: {
    ask: "A friend says: \"Diamond does not conduct because its electrons are stuck, and a hole is just empty, so it cannot carry anything.\" What do you answer?",
    points: ["In diamond the electrons run through the whole crystal, but every place in the band is taken", "As many run left as right, and no push can change that", "With one electron missing, the balance is broken", "What is left moves and counts like one plus charge"],
    model: "The electrons in diamond are not stuck. They run through the crystal as waves, as many to the left as to the right. Every place is taken, so a push cannot change the balance, and no current flows. If you take one electron out, the balance is broken. The others move up into the empty place one after the other. Seen from outside, that looks exactly like one plus charge wandering through the crystal.",
  },
  step: "No free seat",
  before: { lesson: "crystal-electrons", what: "how the levels of the atoms open into bands, what the wave number k is, and why the mass can be negative near the top" },
  make: fromCases({
    1: [
      (r) => {
        const [what, gap] = r.pick([["diamond", "5.5"], ["sapphire", "about 9"], ["quartz", "about 9"], ["table salt", "about 8.5"], ["frozen argon", "about 14"]] as const);
        return {
          question: `A crystal of ${what} is full of electrons. The next empty band lies ${gap} eV above the highest filled one. You connect a battery to it. Why does no current worth speaking of flow?`,
          right: ["Every place in the highest filled band is taken", "For a current, some electrons would have to change over from left-going to right-going waves. No such place is free, and the next free ones are far up."],
          wrong: [["Its electrons are stuck to their atoms and cannot move", "They run through the whole crystal as waves, one half to the left and the other half to the right. What they lack is free places.", "looks-at-electrons"], ["It has far too few electrons", "It has plenty. Sodium has fewer outer electrons for each atom, and it conducts well.", "looks-at-electrons"]],
          solution: ["Ask how far the bands are filled. Here one is exactly full and the next one is empty.", "In a full band as many electrons run left as right, so the current is zero.", `A push cannot change this, since all places are taken. And ${gap} eV up is far more than heat or a battery gives to a single electron.`],
          sense: "Heat at room temperature brings about 0.026 eV. The gap is hundreds of times as large.",
          because: "Shine light on it whose photons carry more than the gap, and it does conduct a little. The electrons were able to move all along.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "sodium", "silver", "gold", "potassium"]);
        return {
          question: `In ${metal} each atom gives one loose electron to a band. A piece with N atoms has N waves in that band. How full is the band, and what follows?`,
          right: ["Half full, so it conducts", "Each wave holds two electrons, one for each direction of the spin. So there are 2N places for N electrons."],
          wrong: [["Completely full, so it does not conduct", "You gave each wave one electron. It holds two, with opposite spins.", "one-part-only"], ["Half full, so it conducts half as well as a full band would", "A full band does not conduct at all. It is the free places right above the electrons that make the current possible.", "looks-at-electrons"]],
          solution: ["N atoms give N waves in the band, and each wave has room for two electrons of opposite spin.", "So there are 2N places, and only N electrons to fill them.", "The band is half full. Right above the highest electrons there are free places, and the smallest push can move the crowd to one side."],
          sense: `This fits: ${metal} is a metal and conducts very well.`,
          because: `If the band were full, ${metal} would be an insulator like diamond, and anyone with a battery and a lamp can check that it is not.`,
        };
      },
      (r) => {
        const crystal = r.pick(["silicon", "germanium", "gallium arsenide"]), cause = r.pick(["A photon", "A lucky run of kicks from the heat"]);
        return {
          question: `${cause} lifts an electron out of the full band of ${crystal}, and the electron runs off. What stays behind, seen from outside?`,
          right: ["A place that counts as one plus charge", "The crystal was neutral. Without this electron one plus charge of the nuclei is left over at that place."],
          wrong: [["Nothing that could have a charge, since nothing is there", "Take one minus charge out of a neutral crystal, and a plus is left over. It does not need a new particle for that.", "hole-is-a-thing"], ["A place that counts as one minus charge", "The minus is what went away. What is left over is plus.", "lost-direction"], ["A proton that can now move about", "The protons stay in their nuclei. It is the empty place that moves, as the electrons next to it step in.", "hole-is-a-thing"]],
          solution: ["Before, the plus charges of the nuclei and the minus charges of all electrons balance.", "One electron, −q, goes away. The sum is now −(−q) = +q.", "The next electron can step into the empty place, so the place wanders, and the plus wanders with it."],
          sense: "A minus was taken away, and that leaves plus, just as losing a debt makes you richer.",
          because: "If the lifted electron comes back, everything is neutral again. So before that, the place must have had just the opposite charge of the electron.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), crystal = r.pick(["germanium", "silicon doped with boron", "p-type gallium arsenide"]);
        return {
          question: `A piece of ${crystal} lies between two plates. The plus plate is on the ${back}, the minus plate on the ${way}. Which way do the holes at the top of its band drift?`,
          right: [`To the ${way}, toward the minus plate`, "A hole counts as a plus charge with an ordinary mass, and plus is drawn to minus."],
          wrong: [[`To the ${back}, toward the plus plate`, "That is where electrons are drawn. While the electrons of the band step toward plus, the empty place goes the other way.", "lost-direction"], ["Nowhere, for a field cannot push an empty place", "The field pushes all the other electrons in the band. They move up one after the other, and so the empty place wanders.", "hole-is-a-thing"]],
          solution: [`The electrons of the band are drawn to the plus plate, to the ${back}.`, `Each step of an electron to the ${back} moves the empty place to the ${way}.`, `So the hole drifts to the ${way}, just as a plus charge would.`],
          sense: "Unlike charges attract: plus goes to minus. It fits.",
          because: "A field must give energy to the charges that it moves, and a plus charge gains energy only on its way toward the minus plate.",
        };
      },
      (r) => {
        const [a, b, c] = r.shuffle(["A", "B", "C"]), share = r.pick(["a third", "half", "a quarter", "two thirds"]), wide = r.pick([3, 4, 5, 6]), narrow = r.pick([0.4, 0.5, 0.7]);
        return {
          question: `Three crystals are kept close to absolute zero. In ${a} the highest band with electrons is ${share === "half" ? "half full" : `${share} full`}. In ${b} it is exactly full, with a gap of ${wide} eV above it. In ${c} it is exactly full, with a gap of ${narrow} eV. Which of them conduct?`,
          right: [`Only ${a}`, "Only there do free places lie right above the highest electrons. The other two would need heat or light to lift an electron, and there is none."],
          wrong: [[[a, c].toSorted().join(" and "), `The gap of ${c} is small, and at room temperature heat would help. But close to absolute zero there is hardly any heat to lift an electron.`, "one-part-only"], [`${[b, c].toSorted().join(" and ")}, for their bands hold the most electrons`, "A full band holds the most electrons and carries nothing. What matters is free places.", "looks-at-electrons"]],
          solution: ["A partly filled band has free places right above its electrons. It conducts, warm or cold.", "In a full band nothing can change over, so the electrons need to cross the gap first.", `Near absolute zero nothing lifts them, however small the gap. So ${[b, c].toSorted().join(" and ")} are insulators there, and only ${a} conducts.`],
          sense: "Pure silicon and germanium do become insulators when they are cooled far enough. Metals do not.",
          because: `Warm all three up slowly. ${capital(`${c} begins to conduct first and ${b} hardly ever`)}, which shows that both have to wait for something that ${a} does not need.`,
        };
      },
      (r) => {
        const crystal = r.pick(["silicon", "germanium", "gallium nitride", "gallium arsenide"]);
        return {
          question: `In ${crystal} a free electron wanders into a hole. What has changed after that?`,
          right: ["One free electron and one hole are gone, and energy has come free", "What comes free is about the energy of the gap. The electron fell from the upper band into the empty place of the lower one. Both could carry current before, and neither can now."],
          wrong: [["The two have joined to a new neutral atom, which wanders on", "No new thing is made. An electron has dropped back into a place that was empty.", "hole-is-a-thing"], ["Nothing, for the electron was in the crystal before and is still there", "It is still there, but now in a full band, where it cannot carry a current. And it has given up the energy of the gap.", "one-part-only"]],
          solution: ["The free electron was in the upper band, the hole was an empty place in the lower one.", "The electron falls into that place. Now the lower band is full again at this spot, and the upper band has one electron less.", "So one of each kind is gone. The energy of the gap comes free, as heat or as light."],
          sense: "It is the lifting of an electron, run backward: what it cost then comes back now.",
          because: "The charge was −q for the one and +q for the other, together zero. So both can vanish without any charge being lost.",
        };
      },
      (r) => {
        const [crystal, count] = r.pick([["silicon", "10 thousand million"], ["germanium", "24 million million"], ["gallium arsenide", "2 million"]] as const);
        return {
          question: `In pure ${crystal} at room temperature heat has freed about ${count} electrons in each cubic centimeter. How many holes are there?`,
          right: ["Just as many as free electrons", "Each electron that was lifted left its place empty. In a pure crystal they come only in pairs."],
          wrong: [["None, for nobody has put in boron", "Boron makes holes without making free electrons. But heat makes both at once.", "one-part-only"], ["Hardly any, for holes are faults in a crystal", "A hole is no fault. It is the place that a lifted electron has left.", "hole-is-a-thing"]],
          solution: ["In a pure crystal the electrons in the upper band can only come from the full band below.", "Each one that goes up leaves one empty place.", `So there are as many holes as free electrons, ${count} in each cubic centimeter.`],
          sense: "Otherwise the crystal would be charged, and it is not.",
          because: "Free electrons bring minus and holes plus. Nothing else in a pure crystal could make up a difference, so the two numbers must be equal.",
        };
      },
    ],
    2: [
      (r) => {
        const what = r.pick(["diamond", "quartz", "sapphire", "table salt"]);
        return {
          question: `A field pushes on all the electrons in the full band of ${what}, and the wave number k of each one grows. Still no current flows. How do the two go together?`,
          right: ["Each takes the place that the next one is just leaving", "So the same places stay filled. And whoever passes the edge of the band comes in again at the other end. The list of filled places never changes, so its current stays zero."],
          wrong: [["The atoms hold the electrons back, so k does not really grow", "It does grow, and at the same pace for all. But when everybody moves up by one, the row looks as before.", "looks-at-electrons"], ["The push is too weak, and with a few volts more they would run", "A stronger push moves them faster through the same ring of places, and all of these stay taken.", "looks-at-electrons"]],
          solution: ["A push makes every k grow at the same pace.", "So each electron arrives in the place that its neighbor is just leaving. At the edge, kb = π and kb = −π are the same wave, so what leaves there comes back at the other end.", "After any time all places are filled, just as before. Left-going and right-going electrons still cancel."],
          sense: "Think of a full carousel. It turns, and still there is somebody on every seat.",
          because: "Write down all the angles kb from −π to π, add the same small amount to each, and bring those beyond π back by 2π. You get the same list again.",
        };
      },
      (r) => {
        const metal = r.pick(["Magnesium", "Calcium", "Beryllium", "Zinc"]);
        return {
          question: `${metal} has two loose electrons for each atom, just enough to fill a band to the last place. Yet it is a metal. Why?`,
          right: ["The next band overlaps this one, so some electrons spill over", "The next band begins below the top of this one. Then both bands are partly filled, and both have free places right above their highest electrons."],
          wrong: [["Two electrons for each atom carry twice the current of one", "Two for each atom would fill one band exactly, and a full band carries nothing. It is the overlap that saves the metal.", "looks-at-electrons"], ["Heat lifts electrons over its gap, as in silicon", "There is no gap to cross here. It conducts at the lowest temperatures too, even better than when it is warm.", "one-part-only"]],
          solution: ["N atoms have 2N loose electrons, and one band has 2N places. That would fill it exactly.", "But electrons go to the lowest free places, wherever these are. Here the bottom of the next band lies lower than the top of the first.", "So the highest electrons move over into the next band. Two partly filled bands are left, and both conduct."],
          sense: "Counting electrons tells you something for certain only if the bands do not overlap.",
          because: `If there were a gap above a full band, ${metal.toLowerCase()} would stop conducting in the cold. It conducts best there.`,
        };
      },
      (r) => {
        const plus = r.chance(0.5), who = r.pick(PEOPLE), [good, bad] = plus ? ["p-type", "n-type"] : ["n-type", "p-type"], thing = r.pick(["a wafer of silicon", "a piece of germanium", "a chip of silicon with unknown foreign atoms"]);
        return {
          question: `${who} touches ${thing} with a hot needle and, beside it, with a cold one. A voltmeter shows that the cold place has become ${plus ? "positive" : "negative"}. What kind of crystal is it?`,
          right: [`${capital(good)}, for its ${plus ? "holes" : "electrons"} wander from the hot place to the cold one`, `The free charges at the hot place are livelier, so more of them go to the cold place than back. They bring their own sign along, and here that is ${plus ? "plus" : "minus"}.`],
          wrong: [[`${capital(bad)}, for its ${plus ? "electrons" : "holes"} have left the cold place`, "The livelier charges are at the hot place, so on the whole they leave it and gather at the cold one.", "lost-direction"], ["You cannot tell, for in both kinds the charges wander to the cold place", "They do in both. But in one kind they bring plus and in the other minus, and that is what the voltmeter shows.", "one-part-only"]],
          solution: ["Free charges at the hot needle move faster, so more of them wander to the cold needle than back.", `The cold place takes on their sign. It is ${plus ? "positive, so they are holes" : "negative, so they are electrons"}.`, `A crystal in which most free charges are ${plus ? "holes" : "electrons"} is ${good}.`],
          sense: "This is a real test in the laboratory. It takes a soldering iron and a voltmeter.",
          because: `Think it through backward: in ${bad === "n-type" ? "an n-type" : "a p-type"} crystal the charges that gather at the cold place would be ${plus ? "electrons" : "holes"}, and the voltmeter would show the opposite sign.`,
        };
      },
      (r) => {
        const deep = r.pick([0.2, 0.3, 0.4, 0.6, 0.8]), crystal = r.pick(["silicon", "germanium", "gallium arsenide"]);
        return {
          question: `A photon tears an electron out of the lower band of ${crystal}, from a place ${deep} eV below the top of that band. What becomes of the hole?`,
          right: ["It moves to the top of the band, and its extra energy goes into heat", "Electrons from higher places drop into it one after the other, until the empty place is at the top."],
          wrong: [["It sinks to the bottom of the band, where the energy is lowest", "The electrons sink, and so the empty place rises. For a hole up and down are exchanged.", "lost-direction"], ["It stays where it is, for an empty place has no energy to lose", `It has. The band as a whole lies ${deep} eV higher than it would with the hole at the top, and it gets rid of that.`, "hole-is-a-thing"]],
          solution: ["The band still has many electrons above the empty place.", "One of them drops into it and leaves its own place empty, a little higher up. Then the next one drops.", `So the hole climbs to the top. On the whole the electrons have lost ${deep} eV, and that becomes heat.`],
          sense: "A bubble in water does the same. The water sinks, and the bubble rises.",
          because: "The lowest energy of all these electrons together is reached when the one free place is the most expensive one, and that is at the top.",
        };
      },
      (r) => {
        const semi = r.pick(["pure silicon", "pure germanium"]), metal = r.pick(["copper", "silver", "aluminum", "gold"]), T = r.pick([10, 20, 30, 50]);
        return {
          question: `You warm a piece of ${semi} and a wire of ${metal} by ${T} degrees. How does it change the way they conduct?`,
          right: [`The ${semi.slice(5)} much better, the ${metal} a little worse`, `Heat frees many more pairs in the ${semi.slice(5)}. In the ${metal} the number of free charges stays the same, and the shaking atoms throw them off course more often.`],
          wrong: [["Both conduct better, for heat frees electrons", `The loose electrons of ${metal} are free from the start, even close to absolute zero. Heat cannot add any.`, "looks-at-electrons"], ["Both conduct worse, for the atoms shake more", `They do, in both. But in the ${semi.slice(5)} the number of pairs grows by so much that it wins easily.`, "one-part-only"]],
          solution: ["How well something conducts depends on two things: how many charges are free, and how often they are thrown off course.", `In ${metal} the number is fixed by the atoms. Warmth only makes them collide more often, so it conducts worse.`, `In ${semi} the number itself comes from heat and grows very fast, in silicon to about twice as many for every 10 degrees. So it conducts better.`],
          sense: "This is a quick way to tell a metal from a semiconductor: warm it and measure.",
          because: "Cool both far down instead. The metal gets better and better, while the pure crystal ends up as an insulator.",
        };
      },
      (r) => {
        const v = r.pick([100, 200, 300, 400, 500]), [way, back] = r.pick([["right", "left"], ["left", "right"]] as const);
        return {
          question: `A band is full except for one place. The wave that is empty is one that runs to the ${way} at ${v} km/s. What current does the whole band carry?`,
          right: [`That of one plus charge running to the ${way} at ${v} km/s`, `The full band carries nothing. Take out −q moving to the ${way}, and what is left is the same as +q moving to the ${way}.`],
          wrong: [[`That of one plus charge running to the ${back} at ${v} km/s`, `You turned one sign too many. A missing minus to the ${way} is a plus to the ${way}.`, "lost-direction"], ["None, for the place is empty", "The place is empty, but all the others are taken, and their currents no longer cancel.", "hole-is-a-thing"]],
          solution: ["The full band carries zero: the missing electron and all the others together make nothing.", `The missing electron would have carried −q × ${v} km/s to the ${way}.`, `So all the others together carry the opposite: +q × ${v} km/s to the ${way}.`, `That is what one plus charge would carry that runs to the ${way} with this speed.`],
          sense: "The hole has the speed of the wave that is empty, and not the opposite one.",
          because: "Put the electron back, and the sum must be zero again. A plus and a minus that run side by side do carry no current together.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `Electrons can be pulled out of a hot wire and shot through empty space as a beam. ${who} wants to make a beam of holes in the same way. Will it work?`,
          right: ["No, a hole exists only in a nearly full band", "It is short for what all the other electrons there do together. In empty space there is no band and no crowd, so there is nothing to be missing."],
          wrong: [["Yes, for a hole has a charge and a mass like any particle", "Inside the crystal it acts as if it had. But both belong to the crowd of electrons around it, and that crowd stays behind.", "hole-is-a-thing"], ["Yes, but the beam bends the other way in a magnet", "Inside a crystal holes do show the opposite sign in a magnetic field. But they cannot leave the crystal at all.", "hole-is-a-thing"]],
          solution: ["A hole is a place in a band where an electron is missing.", "Outside the crystal there is no band. Nothing is missing there, for nothing is supposed to be there.", "What you can pull out of a crystal are electrons, or whole atoms."],
          sense: "A bubble cannot leave the water and fly on as a bubble of nothing.",
          because: "What does arrive when plus charges leave a crystal are whole atoms that lack an electron, thousands of times heavier than a hole seems to be.",
        };
      },
      (r) => {
        const [what, use] = r.pick([["pure silicon", "as in the chip of a camera"], ["cadmium sulfide", "as in the sensor of a street lamp"], ["pure germanium", "as in a detector for infrared light"]] as const);
        return {
          question: `In the dark, ${what} hardly conducts. Light falls on it, with photons that carry more than its gap, ${use}. Now it conducts much better. Which charges carry the current?`,
          right: ["The lifted electrons and the holes they left, both", "Each photon makes two charges that can move, one in each band."],
          wrong: [["Only the lifted electrons", "They do carry a part. But the band they came from now has empty places, and it carries current too.", "one-part-only"], ["All the electrons of the crystal, for light has shaken them loose", "Nearly all of them are still in the full band, and there they balance each other. Only what the photons have changed counts.", "looks-at-electrons"]],
          solution: ["A photon lifts an electron into the upper band. There it has free places all around it and can carry current.", "Its old place is empty now, a hole in the lower band. That one can carry current as well.", "In a field the electron goes toward plus and the hole toward minus, and the two currents add."],
          sense: "Switch the light off, and electrons fall back into the holes. Soon it is nearly an insulator again.",
          because: "Every photon that is swallowed changes both bands at once: one electron more above, one fewer below. And a band conducts when it is neither full nor empty.",
        };
      },
      (r) => {
        const [crystal, gap, times] = r.pick([["germanium", 0.67, 26], ["silicon", 1.12, 43], ["gallium arsenide", 1.42, 55]] as const);
        return {
          question: `The gap of ${crystal} is ${gap} eV. Heat at room temperature hands out about 0.026 eV, ${times} times less. Are there any electrons in its upper band?`,
          right: ["Yes, a very few, lifted by a lucky run of kicks", "The chance is tiny, but it is not zero, and the crowd is enormous."],
          wrong: [["No, for heat brings much too little for such a gap", "On average it does. But some electrons get far more than the average, just as some drops leave a puddle long before it boils.", "only-the-average"], [`Yes, about one electron in ${times}`, "The chance does not fall evenly with the cost. The cost stands in an exponent, and so the chance is many millions of times smaller than that.", "grows-evenly"]],
          solution: [`On average an electron cannot pay ${gap} eV out of heat.`, "But the kicks are shared out by chance. A very small part of the electrons gets many in a row, by Boltzmann's law.", "A cubic centimeter holds some 10²² atoms. Even a tiny part of that is a large number of free electrons."],
          sense: crystal === "silicon" ? "In silicon it is one for each 5 million million atoms. That makes 10 thousand million in a cubic centimeter." : "It is enough that you can measure a current even in the purest crystal.",
          because: "Measure the pure crystal: it does conduct a little, and with every few degrees more it conducts better. So heat must be lifting some of them.",
        };
      },
    ],
    3: [
      (r) => {
        const metal = r.pick(["zinc", "cadmium", "beryllium"]);
        return {
          question: `In ${metal} a magnet pushes the carriers of the current to one edge, and that edge becomes positive. But in a metal only electrons can move. How can that be?`,
          right: ["A band is nearly full, and its holes carry most of the current", "The electrons move, and the band as a whole then acts like a few plus charges."],
          wrong: [["The nuclei of the atoms drift along with the current", "Then metal would travel from one end of a wire to the other. Nobody has ever found that.", "hole-is-a-thing"], ["Its electrons run along with the current and not against it", "A minus charge that runs along with the current would be a current the other way. The arrow of the current is defined by plus.", "current-is-electrons"]],
          solution: [`In ${metal} two bands overlap. One is nearly full, the next has only a few electrons.`, "The nearly full one is best described by its holes, and these act as plus charges with an ordinary mass.", "If they do more of the work than the electrons in the other band, the edge becomes positive."],
          sense: "With balls of negative charge this cannot be explained. It was a riddle until bands were understood.",
          because: "An electron near the top of a band has a negative effective mass, so a push bends its path the wrong way. That is just what a plus charge with a positive mass would do.",
        };
      },
      (r) => {
        const n = r.int(1, 8), full = Math.floor(n / 2), odd = n % 2 === 1, bands = (k: number) => (k === 1 ? "the lowest band is" : `the lowest ${k} bands are`);
        return {
          question: `In a row of equal atoms each atom gives ${n === 1 ? "1 outer electron" : `${n} outer electrons`} to the bands. The bands do not overlap. Is it a metal or an insulator?`,
          right: odd ? [full ? `A metal: ${bands(full)} full, and the next is half full` : "A metal: the lowest band is half full", "Each band takes two electrons for each atom, so an odd number always leaves a half-full band."] : [`An insulator: ${bands(full)} full, and the rest are empty`, "Each band takes two electrons for each atom, so an even number fills whole bands exactly."],
          wrong: odd
            ? [[`An insulator: ${bands(n)} full, and the rest are empty`, "You gave each wave one electron. It holds two, with opposite spins.", "one-part-only"], ["An insulator, for one electron of each atom finds no partner", "It does not need a partner. The one left over goes into a band with free places, and that is just why it can carry a current.", "looks-at-electrons"]]
            : [[`A metal, for ${n === 2 ? "two" : n} loose electrons from each atom are plenty`, "It is not how many there are. They fill whole bands to the last place, and then nothing can change.", "looks-at-electrons"], [`An insulator: ${bands(n)} full, and the rest are empty`, "You gave each wave one electron. It holds two, with opposite spins, so only half as many bands are needed.", "one-part-only"]],
          solution: ["N atoms give N waves in each band, and each wave holds two electrons. So a band has two places for each atom.", odd ? (full ? `Of the ${n} electrons ${2 * full} fill ${full === 1 ? "one band" : `${full} bands`} completely. One is left for each atom, and it fills half of the next band.` : "One electron for each atom fills half of the places.") : `${n} electrons for each atom fill ${full === 1 ? "one band" : `${full} bands`} to the last place, and nothing is left over.`, odd ? "In a half-full band there are free places right above the highest electrons. So it is a metal." : "All bands are either full or empty. So no current can flow, unless heat or light lifts electrons over the gap."],
          sense: odd ? "Copper with one loose electron and aluminum with three are metals. It fits." : "In a real crystal bands may overlap, as in magnesium. That is why the question says that they do not.",
          because: "Seat the electrons atom by atom: two for each atom go into the first band, the next two into the second, and so on, until none are left.",
        };
      },
      (r) => {
        const swap = r.chance(0.5), use = r.pick(["a small lamp", "a radio transmitter", "a sensor on a space probe", "a little fan"]);
        return {
          question: `A rod of n-type and a rod of p-type silicon are joined at their hot ends. ${capital(use)} is connected between the two cold ends. ${swap ? "Through the device, from which cold end to which does the current run?" : "Which cold end is the plus pole?"}`,
          right: swap ? ["From the cold end of the p-type rod to that of the n-type rod", "Holes gather at the cold end of the p-type rod and make it plus. Electrons gather at the other one and make it minus."] : ["That of the p-type rod", "Its holes wander from the hot end to the cold end and make it positive. In the other rod electrons do the same and make it negative."],
          wrong: [
            swap ? ["From the cold end of the n-type rod to that of the p-type rod", "At the cold end of the n-type rod electrons have gathered. It is the minus pole, and the current outside runs from plus to minus.", "lost-direction"] : ["That of the n-type rod", "There electrons gather, for they are livelier at the hot end. That makes it the minus pole.", "lost-direction"],
            [swap ? "No current runs, for the two rods work against each other" : "Neither, for in both rods the charges gather at the cold end", "In both rods the charges wander to the cold end. But the signs are opposite, and so the two voltages add.", "current-is-electrons"],
          ],
          solution: ["In both rods the free charges at the hot end are livelier, and more of them go to the cold end than back.", "In the n-type rod these are electrons, so its cold end becomes minus. In the p-type rod they are holes, so its cold end becomes plus.", swap ? "Outside, the current runs from plus to minus, so from the p-type rod through the device to the n-type rod." : "So the pair is like a battery, with plus at the cold end of the p-type rod."],
          sense: "The Voyager probes have lived on such pairs since 1977, with the hot ends at a lump of plutonium.",
          because: "Follow the current once around. In the p-type rod holes run from hot to cold, and in the n-type rod electrons do, which is a current from cold to hot. So it runs around in one direction.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), crystal = r.pick(["silicon", "germanium"]);
        return {
          question: `In pure ${crystal} there are as many holes as free electrons. A field pushes the holes to the ${way} and the electrons to the ${back}. What about the current?`,
          right: ["The two currents add", `Plus to the ${way} and minus to the ${back} both carry charge the same way. Both are a current to the ${way}.`],
          wrong: [["The two currents cancel, for equal numbers go opposite ways", "The numbers are equal and the directions opposite, but so are the signs. Two changes of sign, and both help.", "current-is-electrons"], ["Only the electrons count, for holes are nothing but empty places", "While the holes wander, the electrons of the lower band move up. That carries just as real a charge.", "hole-is-a-thing"]],
          solution: [`Holes carry +q to the ${way}. That is a current to the ${way}.`, `Electrons carry −q to the ${back}. Where they arrive it becomes more negative, and where they left more positive, as if plus had gone to the ${way}.`, `So both are currents to the ${way}, and they add.`],
          sense: "If they canceled, no pure semiconductor could ever conduct, however warm.",
          because: `Count what passes a line across the crystal. Each hole brings one plus to the ${way} side, and each electron takes one minus away from it. Both make that side more positive.`,
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const);
        return {
          question: `Near the top of a band the effective mass of an electron is negative. A field pushes the electrons there to the ${back}. How does the speed of an electron there change, and how that of a hole beside it?`,
          right: [`Both gain speed toward the ${way}`, "With a negative mass the electron is sped up against the push. The empty place moves along among its neighbors, so it does the same."],
          wrong: [[`Both gain speed toward the ${back}`, "That would hold for a positive mass. Near the top a growing k makes the wave slower, so the speed changes against the push.", "lost-direction"], [`The electron gains speed toward the ${way}, and the hole toward the ${back}`, "The hole is one of the places in the same row. All of them move along together, taken or empty.", "current-is-electrons"]],
          solution: [`The push on an electron points to the ${back}. Its mass is negative there, so its speed changes to the ${way}.`, "The empty place is one of the row. Every k grows at the same pace, so it moves along with its neighbors.", `So the hole too is sped up to the ${way}. For a plus charge the field pushes to the ${way}, so it looks like a plus charge with a positive mass.`],
          sense: "Two signs have changed, the charge and the mass, and minus divided by minus is plus. That is why holes are so easy to work with.",
          because: "Look at the current. The hole carries +q, and its current must grow in the direction of the field, or the field would lose no energy to the charges.",
        };
      },
      (r) => {
        const [donor, need] = r.pick([["phosphorus", 45], ["arsenic", 54], ["antimony", 43]] as const), T = r.pick([4, 10]);
        return {
          question: `Silicon with a pinch of ${donor} conducts well at room temperature. Cooled to ${T} K it hardly conducts at all. (The fifth electron is held with 0.0${need} eV.) What has happened?`,
          right: ["The fifth electrons are back at their donors", `Heat can no longer free them. At ${T} K the energy k T is only about ${num(K_EV * T, 2)} eV, far below 0.0${need} eV.`],
          wrong: [["The electrons are frozen solid and cannot move any more", "Electrons in the upper band move well in the cold, even better than when it is warm. But here hardly any are left in it.", "looks-at-electrons"], ["The gap has become too wide for the electrons to cross", "The gap hardly changes. And these electrons never came across it. They needed only the small step up from their donor.", "one-part-only"]],
          solution: [`Nearly all free electrons here come from the ${donor} atoms, each held with 0.0${need} eV.`, "At room temperature k T is about 0.026 eV. That is enough to free them, since there are so many free places to run to.", `At ${T} K it is 0.000086 × ${T} = ${num(K_EV * T, 2)} eV. So each donor keeps its electron, and the upper band is empty.`],
          sense: "Copper conducts at any temperature. A crystal with only a few donors needs some warmth for it.",
          because: "Warm it again, and it conducts as before. So nothing was lost or broken. The charges were only bound for a while.",
        };
      },
      (r) => {
        const small = r.pick(["silicon", "germanium"] as const), times = small === "silicon" ? "about 5 times" : "about 8 times";
        return {
          question: `Diamond and ${small} are built alike, and each atom has four outer electrons. The gap of diamond is ${times} as wide. How many electrons does heat free in diamond, compared with ${small}?`,
          right: ["As good as none", "The gap stands in an exponent. A few times the cost makes the number not a few times smaller, but smaller by dozens of factors of ten."],
          wrong: [[`About ${times.slice(6, 7)} times fewer`, "You let it go evenly. By Boltzmann's law each further bit of cost divides the number again.", "grows-evenly"], ["Just as many, but in diamond they are held too tightly to run", "In both crystals the electrons run freely. What differs is how many get into the upper band.", "looks-at-electrons"]],
          solution: ["In a pure crystal the number of free electrons goes as e^(−G/(2k T)).", small === "silicon" ? "For silicon with 1.12 eV that is about e^(−22), or one in some thousand million. For diamond with 5.5 eV it is about e^(−106)." : "For germanium with 0.67 eV that is about e^(−13), or one in a few hundred thousand. For diamond with 5.5 eV it is about e^(−106).", "Written out, e^(−106) begins with a point and 46 zeros. A whole mountain of diamond would not have one free electron at any moment."],
          sense: "That is why a clean diamond is one of the best insulators, though it is built just like the stuff of our chips.",
          because: "Warming shows it as well. Every few degrees multiply the number instead of adding to it, and a wider gap is the same as a much colder crystal.",
        };
      },
      (r) => {
        const [way, back] = r.pick([["right", "left"], ["left", "right"]] as const), v = r.pick([150, 250, 400]);
        return {
          question: `Two electrons are taken out of a full band. One ran to the ${way} at ${v} km/s, the other to the ${back} at ${v} km/s. Do the two holes carry a current?`,
          right: ["No, for the two run opposite ways and cancel", "Each hole moves like the wave that is empty. One goes one way and one the other, with the same charge and speed."],
          wrong: [["Yes, twice that of a single hole", "The two have the same charge, but they run in opposite directions. So their currents point against each other.", "lost-direction"], ["No, for an empty place never carries a current", "One of them alone would. Here it is only their opposite directions that make the sum zero.", "hole-is-a-thing"]],
          solution: ["A hole carries the current of one plus charge that runs with the wave that is empty.", `The first gives +q × ${v} km/s to the ${way}, the second +q × ${v} km/s to the ${back}.`, "Together that is zero. The band has still as many right-going as left-going electrons."],
          sense: `Now let a field act. It speeds up one hole and slows down the other, and then there is a current.`,
          because: "Count the electrons that are left. One right-going and one left-going place is empty, so the two halves are still equal.",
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
  id: "light-gap", name: "One photon against the gap",
  spot: "A wavelength or a color stands beside a gap: what is swallowed, what passes, which color a crystal gives off, how much current light can make.",
  teach: [
    "Think of a machine in a station that sells one drink for one coin and gives no change. The price is the gap. A coin is a photon. If the coin is worth less than the price, it falls through, and a bucket full of such coins buys nothing. If it is worth more, you get your one drink, and the change stays in the machine.",
    "What is a coin worth? That depends on its color. Photons of blue light are worth more than red ones, and the longer the wave, the less the photon brings: 1,240 divided by the wavelength in nanometers gives it in electronvolts. Red light of 620 nm brings 2 eV. Silicon asks 1.12. So one electron goes up, and 0.88 eV are left over and warm the crystal.",
    "The same runs backward. When an electron falls into a hole, it pays out about the gap, in one photon. A small gap gives infrared, a middle one red, a large one blue. And the battery must have given the electron at least that much first.",
    "There is one more condition for shining. Light cannot change the wave number of the electron. So the lowest place of the upper band has to lie right above the highest place of the lower one. In silicon it does not, and so silicon hardly shines at all.",
  ],
  see: {
    demo: { plot: "carriers" },
    guess: "Light lifts an electron with one blow. Heat must do it with many small kicks, and so the size of the gap matters even more. Set the gap to 1.1 eV and look at 27 °C, then set it to 0.3 eV. How do the two compare with what is there at 150 °C?",
    saw: "With 1.1 eV the curve still lies on the bottom line at 27 °C: only about a thousandth of what is there at 150 °C. With 0.3 eV it is about a tenth, and you can see it. A photon of 2 eV would lift an electron over either gap at once, cold or warm.",
  },
  plan: [
    "Turn the wavelength into the energy of one photon: 1,240 ÷ nanometers gives eV.",
    "Compare it with the gap. Less: it passes. More: one pair, and the rest is heat.",
    "Only now count photons. Each one gives one pair at most, however strong it is.",
    "For an LED go backward: the gap sets the energy of the photon, and so the color and the voltage.",
  ],
  say: {
    ask: "Why does a solar cell not get more current out of blue light than out of red light with the same number of photons?",
    points: ["One photon lifts one electron", "A blue photon brings more than the gap needs", "What is left over becomes heat", "The current counts electrons, not energy"],
    model: "Each photon can lift just one electron over the gap, whether it is red or blue. A blue photon brings more energy, but the electron cannot keep it. It quickly slides down to the bottom of the upper band, and the rest warms the cell. The current only counts how many electrons were lifted. So the same number of photons gives the same current.",
  },
  step: "With a single blow",
  before: { lesson: "quantum-behavior", what: "that light comes in photons, and that the energy of each one goes with its frequency" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["edge", "photon", "swallowed", "swallowed", "gap"] as const), [crystal, G] = r.pick(GAPS), [lamp, nm] = r.pick(LAMPS), edge = 1240 / G, E = 1240 / nm;
      if (kind === "edge") return asked(r, {
        question: `The gap of ${crystal} is ${G} eV. The energy of a photon in eV is 1,240 divided by its wavelength in nanometers. What is the longest wave of light that can lift an electron across?`,
        right: { value: edge, why: `The photon must bring ${G} eV, and 1,240 ÷ ${G} = ${num(edge, 4)} nm.` },
        wrong: [
          { value: 1240 * G, why: "You multiplied. Then a wider gap would be crossed by longer waves, and these bring less.", mistake: "upside-down", work: [`1,240 × ${G} = ${num(1240 * G, 4)}`] },
          { value: edge / 2, why: "You split the gap between two photons, or between the electron and the hole. One photon has to pay the whole gap alone.", mistake: "pooled-photons", work: [`1,240 ÷ (2 × ${G}) = ${num(edge / 2, 4)}`] },
          { value: edge / 1000, why: "The digits are right, but this is in thousandths of a millimeter. The question asks for nanometers.", mistake: "units-mixed", work: [`1.24 ÷ ${G} = ${num(edge / 1000, 4)}`] },
        ],
        typed: { unit: "nm", hint: "The longer the wave, the less a photon brings. Which wavelength gives just the gap?" },
        solution: ["The longest wave is the one whose photon brings just the gap and nothing more.", `1,240 ÷ wavelength = ${G}, so the wavelength is 1,240 ÷ ${G} = ${num(edge, 4)} nm.`],
        sense: edge > 750 ? "That is infrared, a longer wave than our eyes can see. So the crystal swallows all visible light and looks dark." : edge > 400 ? `That is ${tint(edge)} light. Longer waves pass, so the crystal lets a part of the visible light through and has a color.` : "That is at the edge of the ultraviolet. So the crystal lets all visible light through.",
        proof: () => solve((x) => photon(x) - G, 100, 5000),
      });
      if (kind === "photon") return asked(r, {
        question: `The light of ${lamp} has a wavelength of ${num(nm)} nm. How much energy does each of its photons bring, in eV? (1,240 divided by the wavelength in nanometers.)`,
        right: { value: E, why: `1,240 ÷ ${num(nm)} = ${num(E)} eV.` },
        wrong: [
          { value: nm / 1240, why: "You divided the other way around. Then longer waves would bring more, and it is the other way.", mistake: "upside-down", work: [`${num(nm)} ÷ 1,240 = ${num(nm / 1240)}`] },
          { value: E * 1000, why: "The digits are right, but this is in thousandths of an electronvolt.", mistake: "units-mixed", work: [`1,240 ÷ ${num(nm / 1000)} = ${num(E * 1000)}`] },
          { value: E / 1000, why: "Three places have slipped. With 1,240 the wavelength goes in as nanometers and eV come out.", mistake: "units-mixed", work: [`1.24 ÷ ${num(nm)} = ${num(E / 1000)}`] },
        ],
        typed: { unit: "eV", hint: "Divide 1,240 by the number of nanometers." },
        solution: ["The shorter the wave, the more a photon brings. So the wavelength stands below.", `1,240 ÷ ${num(nm)} = ${num(E)} eV.`],
        sense: nm > 750 ? "Visible light has 1.7 to 3.2 eV. This is infrared, so it should be less, and it is." : nm < 400 ? "Visible light has 1.7 to 3.2 eV. This is ultraviolet, so it should be a bit more, and it is." : "Visible light has 1.7 to 3.2 eV, and this lies between.",
        proof: () => photon(nm),
      });
      if (kind === "gap") {
        const limit = 10 * r.int(38, 170), gap = 1240 / limit, thing = r.pick(["A thin crystal", "A new crystal from the laboratory", "A polished slice of a crystal", "A crystal found in a mine"]);
        return asked(r, {
          question: `${thing} swallows all light with waves shorter than ${num(limit)} nm and lets all longer ones through. How wide is its gap, in eV? (A photon has 1,240 ÷ its wavelength in nanometers.)`,
          right: { value: gap, why: `At ${num(limit)} nm a photon brings just the gap: 1,240 ÷ ${num(limit)} = ${num(gap)} eV.` },
          wrong: [
            { value: limit / 1240, why: "You divided the other way around. A crystal that stops only short waves must have a wide gap, not a narrow one.", mistake: "upside-down", work: [`${num(limit)} ÷ 1,240 = ${num(limit / 1240)}`] },
            { value: 2 * gap, why: "You let two photons pay together. Each one has to bring the whole gap by itself.", mistake: "pooled-photons", work: [`2 × 1,240 ÷ ${num(limit)} = ${num(2 * gap)}`] },
            { value: gap * 1000, why: "The digits are right, but this is in thousandths of an electronvolt.", mistake: "units-mixed", work: [`1,240 ÷ ${num(limit / 1000, 4)} = ${num(gap * 1000)}`] },
          ],
          typed: { unit: "eV", hint: "At the limit a photon brings exactly the gap." },
          solution: [`Light just shorter than ${num(limit)} nm is swallowed, and light just longer is not. So at ${num(limit)} nm a photon brings exactly the gap.`, `1,240 ÷ ${num(limit)} = ${num(gap)} eV.`],
          sense: gap > 3.2 ? "All visible light passes, so the crystal is clear." : gap > 1.7 ? "The limit lies in the visible, so the crystal has a color." : "All visible light is swallowed, so the crystal looks dark, like silicon.",
          proof: () => solve((g) => photon(limit) - g, 0.1, 10),
        });
      }
      const share = E / G;
      if (Math.abs(share - 1) < 0.08) return null;
      const texts = { yes: "It is swallowed and lifts electrons over the gap", no: "It passes, for each photon brings too little", bright: "It lifts electrons only if it is bright enough" }, over = share > 1;
      return {
        question: `The light of ${lamp}, ${num(nm)} nm, falls on ${crystal} with a gap of ${G} eV. What happens to it?`,
        right: { text: over ? texts.yes : texts.no, value: over ? "yes" : "no", why: `Each photon brings 1,240 ÷ ${num(nm)} = ${num(E)} eV, ${over ? "more" : "less"} than the gap of ${G} eV.` },
        wrong: [
          { text: over ? texts.no : texts.yes, value: over ? "no" : "yes", why: over ? `A photon brings 1,240 ÷ ${num(nm)} = ${num(E)} eV, and that is more than ${G} eV.` : `A photon brings only 1,240 ÷ ${num(nm)} = ${num(E)} eV. Longer waves mean weaker photons, not stronger ones.`, mistake: "upside-down" },
          { text: texts.bright, value: "bright", why: over ? "Even the faintest light will do, for a single photon brings enough. Brighter light only makes more pairs." : "Brighter light brings more photons, but each of them is as weak as before, and they do not join forces.", mistake: "pooled-photons" },
        ],
        solution: [`One photon brings 1,240 ÷ ${num(nm)} = ${num(E)} eV.`, `The gap asks for ${G} eV. ${over ? `That is less, so one photon is enough to lift an electron. The rest, ${num(E - G, 2)} eV, becomes heat.` : "That is more than it brings, so no electron can go up, and the light goes on through the crystal."}`],
        sense: over ? `The limit for ${crystal} is 1,240 ÷ ${G} = ${num(edge)} nm, and this wave is shorter.` : `The limit for ${crystal} is 1,240 ÷ ${G} = ${num(edge)} nm, and this wave is longer.`,
        proof: () => (photon(nm) * CHARGE > G * CHARGE ? "yes" : "no"),
      };
    }
    if (level === 2) {
      const kind = r.pick(["heat", "share", "shift"] as const);
      if (kind === "shift") {
        const [a, b] = r.pick([[660, 590], [660, 525], [630, 590], [625, 530], [590, 525], [635, 465], [590, 470], [525, 465], [525, 450], [660, 460], [850, 660], [940, 630], [850, 590], [530, 405]] as const), up = r.chance(0.5), [from, to] = up ? [a, b] : [b, a], one = 1240 / from, two = 1240 / to, more = Math.abs(two - one), word = up ? "larger" : "smaller";
        return asked(r, {
          question: `An LED shines at ${from} nm, ${tint(from)}. You want one that shines at ${to} nm, ${tint(to)}. By how many eV must the gap of its crystal be ${word}?`,
          right: { value: more, why: `The photons have 1,240 ÷ ${from} = ${num(one)} and 1,240 ÷ ${to} = ${num(two)} eV. The difference is ${num(more)} eV.` },
          wrong: [
            { value: 1240 / Math.abs(from - to), why: "You took the difference of the two wavelengths and turned that into an energy. The rule holds for one wave, not for a difference of two.", mistake: "upside-down", work: [`${from > to ? from : to} − ${from > to ? to : from} = ${Math.abs(from - to)}`, `1,240 ÷ ${Math.abs(from - to)} = ${num(1240 / Math.abs(from - to))}`] },
            { value: two, why: "That is the whole gap of the new crystal. The question is how much it differs from the old one.", mistake: "stopped-early", work: [`1,240 ÷ ${to} = ${num(two)}`] },
            { value: one, why: "That is the gap of the crystal you have. The question asks for the change.", mistake: "stopped-early", work: [`1,240 ÷ ${from} = ${num(one)}`] },
          ],
          typed: { unit: "eV", hint: "First turn each wavelength into the energy of its photon. Only then take the difference." },
          solution: ["In an LED each electron that falls over the gap gives one photon of about that energy.", `Now: 1,240 ÷ ${from} = ${num(one, 4)} eV. Wanted: 1,240 ÷ ${to} = ${num(two, 4)} eV.`, `The gap must be ${num(more)} eV ${word}.`],
          sense: up ? "A shorter wave needs a wider gap, and also a somewhat higher voltage." : "A longer wave needs a narrower gap, and a somewhat lower voltage will do.",
          proof: () => area((x) => photon(1) / x ** 2, Math.min(from, to), Math.max(from, to)),
        });
      }
      const [crystal, G] = r.pick(GAPS), nm = r.pick([365, 380, 400, 420, 440, 450, 470, 500, 520, 532, 550, 580, 600, 620, 633, 650, 700, 780, 800, 850]), E = 1240 / nm, left = E - G, source = r.pick(["A laser", "A lamp with a single color", "A flash of light"]);
      if (left < 0.12 * E) return null;
      if (kind === "heat") return asked(r, {
        question: `${source} at ${nm} nm shines on ${crystal}, with a gap of ${G} eV. How much of the energy of each photon ends up as heat in the crystal before the pair is used, in eV?`,
        right: { value: left, why: `A photon brings 1,240 ÷ ${nm} = ${num(E)} eV. The pair keeps ${G} eV, and the rest, ${num(left)} eV, becomes heat.` },
        wrong: [
          { value: E, why: "That is all that the photon brings. The gap is kept by the pair and can still be used.", mistake: "stopped-early", work: [`1,240 ÷ ${nm} = ${num(E)}`] },
          { value: G, why: "That is the part that the pair keeps. The question asks for the rest.", mistake: "one-part-only" },
          { value: E + G, why: "You added the gap. It is paid out of the energy of the photon, not on top of it.", mistake: "lost-direction", work: [`${num(E)} + ${G} = ${num(E + G)}`] },
        ],
        typed: { unit: "eV", hint: "How much does the photon bring, and how much of it does the pair keep?" },
        solution: [`A photon of ${nm} nm brings 1,240 ÷ ${nm} = ${num(E)} eV.`, `It lifts one electron, high up into the upper band. The electron soon slides down to the bottom of the band, and the hole rises to the top of the other one.`, `They are then ${G} eV apart. The rest, ${num(E, 4)} − ${G} = ${num(left)} eV, has gone into the shaking of the atoms.`],
        sense: left > G ? "More than half is lost at once. Light with photons closer to the gap would waste less." : "Most of it is kept. The closer the photon is to the gap, the less is wasted.",
        proof: () => photon(nm) - G,
      });
      const lost = (100 * left) / E;
      return asked(r, {
        question: `Light of ${nm} nm is swallowed by ${crystal} with a gap of ${G} eV. Which share of its energy is lost as heat right away, because the photons bring more than the gap? Give it in percent.`,
        right: { value: lost, why: `A photon brings ${num(E)} eV and the pair keeps ${G}. So ${num(left)} of ${num(E)} are lost, ${num(lost)}%.` },
        wrong: [
          { value: 100 - lost, why: "That is the share that the pairs keep. The question asks for the part that is lost.", mistake: "stopped-early", work: [`${G} ÷ ${num(E)} = ${num(100 - lost)}%`] },
          { value: (100 * left) / G, why: "You compared the loss with the gap. The whole is what the photon brings.", mistake: "one-part-only", work: [`${num(left)} ÷ ${G} = ${num((100 * left) / G)}%`] },
          { value: 100 * left, why: `${num(left)} eV is the loss of one photon. To get a share, compare it with the ${num(E)} eV that the photon brought.`, mistake: "stopped-early", work: [`${num(E)} − ${G} = ${num(left)}, read as ${num(100 * left)}%`] },
        ].filter((w, i) => i !== 2 || left < 1),
        typed: { unit: "%", hint: "What does one photon bring, and how much of that does the pair keep?" },
        solution: [`One photon brings 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `The pair keeps ${G} eV, so ${num(E, 4)} − ${G} = ${num(left)} eV are lost.`, `Every photon loses the same share: ${num(left)} ÷ ${num(E, 4)} = ${num(lost / 100)}, or ${num(lost)}%.`],
        sense: "Sunlight has photons of every color. That is why a single gap can never fit them all.",
        proof: () => { let [all, heat] = [0, 0]; for (let i = 0; i < 1000; i++) { all += photon(nm); heat += photon(nm) - G; } return (100 * heat) / all; },
      });
    }
    const kind = r.pick(["current", "current", "power", "led", "led", "shine"] as const);
    if (kind === "current") {
      const [crystal, G, V] = r.pick([["silicon", 1.12, 0.65], ["gallium arsenide", 1.42, 1.0], ["indium phosphide", 1.34, 0.9], ["cadmium telluride", 1.5, 0.85]] as const), nm = r.pick([400, 450, 480, 500, 532, 550, 590, 620, 640, 660, 700, 750, 780]), P = r.pick([0.5, 1, 2, 3, 4, 5, 10, 20, 50, 100]), E = 1240 / nm, I = P / E;
      if (1240 / nm < G * 1.07) return null;
      return asked(r, {
        question: `A solar cell of ${crystal}, with a gap of ${G} eV, is lit by ${num(P)} W of light of ${nm} nm. All of it is swallowed. How large can the current be at most, in amperes?`,
        right: { value: I, why: `Each photon brings ${num(E)} eV and gives one electron at most. One ampere of electrons needs ${num(E)} W of this light, so ${num(P)} ÷ ${num(E)} = ${num(I)} A.` },
        wrong: [
          { value: P / G, why: `You let the light pay in portions of ${G} eV. But a photon of ${num(E)} eV frees only one electron, and the rest of it is lost.`, mistake: "pooled-photons", work: [`${num(P)} ÷ ${G} = ${num(P / G)} A`] },
          { value: P * E, why: "You multiplied. Stronger photons mean fewer of them for the same power, and so less current.", mistake: "upside-down", work: [`${num(P)} × ${num(E)} = ${num(P * E)}`] },
          { value: P / (E - G), why: "You divided by what is left over after the gap is paid. What counts is how many photons arrive, so divide by the whole energy of one photon.", mistake: "one-part-only", work: [`${num(P)} ÷ ${num(E - G)} = ${num(P / (E - G))} A`] },
          { value: I / 2, why: "You halved it for the electron and the hole. A pair moves one charge once around the circuit: the electron part of the way, the hole the rest.", mistake: "counts-twice", work: [`${num(I)} ÷ 2 = ${num(I / 2)} A`] },
        ],
        typed: { unit: "A", hint: "One watt is one ampere times one volt. If each electron cost 1 eV, one watt would free one ampere. How much does each one cost here?" },
        solution: [`One photon brings 1,240 ÷ ${nm} = ${num(E, 4)} eV. That is more than the gap, so it frees one electron, and only one.`, `If each photon had 1 eV, 1 W would be as many photons in a second as 1 A has electrons. Here each has ${num(E, 4)} eV, so there are fewer.`, `${num(P)} ÷ ${num(E, 4)} = ${num(I)} A at most.`, `The gap comes in only once: it had to be smaller than ${num(E, 4)} eV.`],
        sense: `Such a cell gives about ${V} V for each electron. That would be ${num(I * V, 2)} W out of ${num(P)} W of light, less than was put in, as it must be.`,
        proof: () => { const each = (PLANCK * LIGHT) / (nm * 1e-9); let count = 0; for (let i = 0; i < 100; i++) count += P / 100 / each; return count * CHARGE; },
      });
    }
    if (kind === "power") {
      const [crystal, G, V] = r.pick([["silicon", 1.12, 0.6], ["silicon", 1.12, 0.7], ["gallium arsenide", 1.42, 1.0], ["gallium arsenide", 1.42, 1.1], ["indium phosphide", 1.34, 0.9], ["cadmium telluride", 1.5, 0.85]] as const), nm = r.pick([400, 440, 450, 480, 500, 532, 550, 580, 600, 620, 650, 680, 700, 750]), E = 1240 / nm, share = (100 * V) / E;
      if (E < G * 1.05) return null;
      return asked(r, {
        question: `A solar cell of ${crystal} (gap ${G} eV) stands in light of ${nm} nm. Every photon is swallowed, and each pair pushes one electron through the wire with ${num(V)} V. What share of the power of the light becomes electric power, in percent?`,
        right: { value: share, why: `Each photon brings ${num(E)} eV, and the wire gets ${num(V)} eV of it. That is ${num(share)}%.` },
        wrong: [
          { value: (100 * V) / G, why: "You compared with the gap. But the light has paid the whole energy of the photon, and a part of it became heat at once.", mistake: "one-part-only", work: [`${num(V)} ÷ ${G} = ${num((100 * V) / G)}%`] },
          { value: (100 * G) / E, why: `That is what the pair keeps at first. At the contacts only ${num(V)} V are left of the ${G}.`, mistake: "stopped-early", work: [`${G} ÷ ${num(E)} = ${num((100 * G) / E)}%`] },
          { value: 100 - share, why: "That is the share that is lost as heat.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
        ],
        typed: { unit: "%", hint: "Follow a single photon. What does it bring, and what does the electron that it frees deliver to the wire?" },
        solution: [`One photon brings 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `It frees one electron. That one delivers ${num(V)} eV in the wire, for one charge that goes through ${num(V)} V.`, `So the share is ${num(V)} ÷ ${num(E, 4)} = ${num(share / 100)}, or ${num(share)}%.`, `The gap comes in between: first ${num(E, 4)} fall to ${G}, then ${G} to ${num(V)}.`],
        sense: "In sunlight it is less, for the photons below the gap are lost altogether. There about a third is the limit.",
        proof: () => { const light = 1, amps = (light / ((PLANCK * LIGHT) / (nm * 1e-9))) * CHARGE; return (100 * amps * V) / light; },
      });
    }
    if (kind === "led") {
      const [nm, use] = r.pick([[460, "a room lamp"], [450, "a screen"], [525, "a traffic light"], [590, "a turn signal"], [630, "a brake light"], [660, "a greenhouse"], [850, "a camera at night"], [940, "a remote control"], [405, "a disc player"]] as const), I = r.pick([5, 10, 15, 20, 30, 50, 100, 200, 350]), ten = r.pick([2, 3, 4, 5, 6, 7]), E = 1240 / nm, share = ten / 10, light = I * share * E;
      return asked(r, {
        question: `An LED for ${use} gives light of ${nm} nm. A current of ${I} mA runs through it, and out of 10 electrons ${ten} give a photon that gets out. How much power has the light, in milliwatts?`,
        right: { value: light, why: `Of the ${I} mA, ${num(I * share)} mA of electrons give a photon each, and a photon carries ${num(E)} eV. So ${num(I * share)} × ${num(E)} = ${num(light)} mW.` },
        wrong: [
          { value: I * E, why: `Then every electron would give a photon that gets out. Here only ${ten} of 10 do.`, mistake: "one-part-only", work: [`${I} × ${num(E)} = ${num(I * E)} mW`] },
          { value: I * share, why: "That counts the photons. How much each one carries is still missing.", mistake: "stopped-early", work: [`${I} × ${share} = ${num(I * share)}`] },
          { value: (I * share) / E, why: "You divided by the energy of a photon. But stronger photons bring more power, not less.", mistake: "upside-down", work: [`${num(I * share)} ÷ ${num(E)} = ${num((I * share) / E)}`] },
          { value: (I / share) * E, why: `You divided by the share. If only ${ten} of 10 count, there must be less light, not more.`, mistake: "upside-down", work: [`${I} ÷ ${share} × ${num(E)} = ${num((I / share) * E)}`] },
        ],
        typed: { unit: "mW", hint: "How many photons are there for each electron? And if an electron passes 1 mA, how many milliwatts is that for photons of 1 eV?" },
        solution: [`One photon of ${nm} nm carries 1,240 ÷ ${nm} = ${num(E, 4)} eV.`, `If every electron gave a photon of 1 eV, ${I} mA would make ${I} mW of light, since 1 V × 1 mA is 1 mW.`, `But only ${ten} of 10 count: ${I} × ${share} = ${num(I * share)}. And each brings ${num(E, 4)} eV.`, `${num(I * share)} × ${num(E, 4)} = ${num(light)} mW.`],
        sense: `The battery must give each electron at least about ${num(E, 2)} V, so it puts in ${num(I * E, 2)} mW or more. The light has less than that, as it must.`,
        proof: () => ((I * 1e-3) / CHARGE / 10) * ten * ((PLANCK * LIGHT) / (nm * 1e-9)) * 1000,
      });
    }
    // Two crystals with nearly the same gap: only the one whose valley lies right above the hill can shine.
    const nm = r.pick([450, 480, 520, 560, 590, 620, 650, 700, 780, 870]), G = 1240 / nm, valley = r.pick([0.7, 0.8, 0.9, 1]), who = r.pick(PEOPLE), wide = round(G * r.pick([1.35, 1.5, 1.7]), 3), [a, b, c] = r.shuffle(["A", "B", "C"]);
    const list = [{ name: a, gap: round(G, 3), k: 0 }, { name: b, gap: round(G, 3), k: valley }, { name: c, gap: wide, k: 0 }].toSorted((x, y) => x.name.localeCompare(y.name));
    const tell = (x: (typeof list)[number]) => `${x.name} has a gap of ${num(x.gap)} eV, with the lowest place of the upper band ${x.k === 0 ? "right above the highest place of the lower one" : `at another wave number, ${x.k === 1 ? "at the edge of the band" : `${num(x.k)} of the way to the edge`}`}`;
    return {
      question: `${who} wants an LED for light of ${nm} nm, ${tint(nm)}. ${list.map(tell).join(". ")}. Which crystal should ${who} take?`,
      right: { text: a, value: a, why: `Its gap fits the color, for 1,240 ÷ ${nm} = ${num(G)} eV, and an electron can fall straight down.` },
      wrong: [
        { text: b, value: b, why: "Its gap has the right size. But the electron would have to change its wave number on the way, and a photon cannot take that up. Nearly all the energy becomes heat.", mistake: "one-part-only" },
        { text: c, value: c, why: `It would shine, but with photons of ${num(wide)} eV, or ${num(1240 / wide)} nm. That is a shorter wave than wanted.`, mistake: "one-part-only" },
        { text: `${a} or ${b}, both are equally good`, value: "both", why: "The gaps are equal, but that is only one of the two conditions. In one of them the bands do not lie right for light.", mistake: "one-part-only" },
      ],
      solution: [`A photon of ${nm} nm carries 1,240 ÷ ${nm} = ${num(G)} eV. So the gap must be about that: ${[a, b].toSorted().join(" and ")} are left.`, "Light cannot change the wave number of the electron. So the electron at the bottom of the upper band must find its hole right below.", `That is so in ${a} and not in ${b}. So ${who} should take ${a}.`],
      sense: "Silicon is like the crystal that does not shine: a good gap, but the valley lies in the wrong place.",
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
  spot: "A foreign atom with one electron too many, a factor ε and an effective mass. You are asked how strongly the electron is held, how large its cloud is, or how much warmth sets it free.",
  teach: [
    "Think of a dog on a leash. The leash is the electric force, and it holds the electron near its plus charge. How far out the electron stays depends on a balance. Close in, the pull is stronger. But an electron that is shut into a small place runs fast, for its wave must be short there, and that costs energy. In empty space the two agree at 0.053 nm and 13.6 eV.",
    "Now put the same pair into a crystal. The atoms in between hide most of the plus charge, so the leash gets ε times weaker, in silicon 12 times. And the electron acts as if it were lighter, only 0.3 times its mass. A light one costs more energy to shut in, so it also needs more room.",
    "Both changes push the electron outward. The radius grows by ε and by m/m*. In silicon that is 12 ÷ 0.3 = 40 times, so 2 nm, with some two thousand atoms inside.",
    "For the energy, ε counts twice. The pull is 12 times weaker at any distance, and the distance is larger on top of that. So 13.6 eV becomes 13.6 × 0.3 ÷ 12² = 0.028 eV. That is about k T at room temperature, and so the electron comes off by itself.",
  ],
  see: {
    demo: { plot: "atomsize" },
    guess: "This is hydrogen in empty space. Find the size with the lowest total energy and note both. Now imagine that the electric energy were 12 times weaker while the energy of motion stayed the same. Would the best size move to the left or to the right?",
    saw: "The lowest total is −13.6 eV near 0.053 nm. With a weaker pull the energy of motion wins farther out, so the best size moves to the right: 12 times as large, about 0.64 nm. There the total is only −13.6 ÷ 144, about −0.09 eV.",
  },
  plan: [
    "Begin with hydrogen: 0.053 nm and 13.6 eV.",
    "Radius: times ε, divided by the mass m*/m.",
    "Energy: times m*/m, divided by ε twice.",
    "Check: much larger than an atom, and held with only thousandths or hundredths of an eV.",
    "Compare with k T, 0.026 eV at room temperature, if warmth is asked about.",
  ],
  say: {
    ask: "Phosphorus holds on to its electrons with several electronvolts. Why does it lose one so easily in silicon?",
    points: ["Four of its five electrons are busy in bonds, and the fifth is left over", "The crystal hides most of the plus charge that holds it", "The electron acts as if it were lighter, so it spreads far out", "It is held with only a few hundredths of an eV, about what heat gives"],
    model: "Four of its five electrons sit in the bonds. The fifth sees one plus charge too many, but the silicon atoms in between hide most of it, so the pull is about twelve times weaker. The electron also acts as if it were lighter, so its cloud spreads over a couple of thousand atoms. That far away it is held with only a few hundredths of an electronvolt, and the heat of a room is enough to free it.",
  },
  step: "Hydrogen inside a crystal",
  before: { lesson: "waves-and-particles", what: "why hydrogen has just the size and the energy that it has" },
  make: (r, level): Made | null => {
    const [crystal, eps, m, dense, donors] = r.pick(HOSTS), donor = r.pick(donors), E = (13.6 * m) / eps ** 2, a = (0.053 * eps) / m, meV = "thousandths of an eV";
    const given = `In ${crystal} the electric force is ${eps} times weaker than in empty space, and an electron moves with ${m} times its normal mass`;
    if (level === 1) {
      const kind = r.pick(["energy", "radius", "force", "mass"] as const);
      if (kind === "force" || kind === "mass") {
        const f = r.pick(kind === "force" ? [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20] : [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), wide = r.chance(0.4), square = kind === "force" && !wide, value = square ? f * f : f;
        return asked(r, {
          question: `Imagine a hydrogen atom in which ${kind === "force" ? `only the electric force were ${f} times weaker, and the electron as heavy as ever` : `only the electron were ${f} times lighter, and the electric force as ever`}. How many times ${wide ? "larger would its radius be" : "less energy would hold the electron"}?`,
          right: { value, why: square ? `The pull is ${f} times weaker, and the electron also sits ${f} times farther out. Together ${f} × ${f} = ${value}.` : wide ? `The radius is ħ²/(m e²), so ${kind === "force" ? "a weaker force" : "a smaller mass"} makes it larger by the same factor, ${f}.` : `The energy goes evenly with the mass, so it falls by the same factor, ${f}.` },
          wrong: [
            { value: square ? f : f * f, why: square ? "That is only the weaker pull at the same distance. The electron also moves farther out, and there the pull is weaker once more." : kind === "force" ? "The square belongs to the energy. The radius takes the factor only once." : "The mass counts only once. The factor that counts twice for the energy is the weaker force.", mistake: "counts-twice", work: [square ? `only once: ${f}` : `${f} × ${f} = ${f * f}`] },
            { value: 1 / f, why: `You turned it around. ${kind === "force" ? "A weaker pull" : "A lighter electron, which is harder to keep in a small place,"} means a larger radius and less energy to hold it.`, mistake: "upside-down", work: [`1 ÷ ${f} = ${num(1 / f)}`] },
            { value: 2 * f, why: "You doubled the factor. If something acts at two places, the two factors are multiplied, not added.", mistake: "counts-twice", work: [`${f} + ${f} = ${2 * f}`] },
          ],
          typed: { unit: "times", hint: "Radius: ħ²/(m e²). Energy: e²/(2 a). A weaker force means a smaller e². Where does it stand?" },
          solution: [`The radius is ħ²/(m e²). ${kind === "force" ? `With e² ${f} times smaller` : `With m ${f} times smaller`} it is ${f} times larger.`, wide ? "Nothing else in it changes, so that is the answer." : `The energy is e²/(2 a). ${kind === "force" ? `The top is ${f} times smaller and a is ${f} times larger, so it falls by ${f} × ${f} = ${value}` : `The top stays and a is ${f} times larger, so it falls by ${f}`}.`],
          sense: kind === "force" ? "In a real crystal the force is about 10 to 16 times weaker, so this alone turns 13.6 eV into about a tenth or a twentieth of an eV." : "In crystals electrons often act 5 to 40 times lighter than they are, and this makes the clouds of donors so large.",
          proof: () => { const before = cloud(1, 1), after = kind === "force" ? cloud(f, 1) : cloud(1, 1 / f); return wide ? after.radius / before.radius : before.binding / after.binding; },
        });
      }
      const wide = kind === "radius", value = wide ? a : 1000 * E;
      return asked(r, {
        question: `${given}. The extra electron of ${an(donor)} atom there is like that of hydrogen, but with ${wide ? "a radius of 0.053 nm × ε ÷ (m*/m)" : "an energy of 13.6 eV × (m*/m) ÷ ε²"}. ${wide ? "How large is the radius, in nanometers?" : "How strongly is it held, in thousandths of an eV?"}`,
        right: { value, why: wide ? `0.053 × ${eps} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} ÷ ${eps}² = ${num(E)} eV, or ${num(1000 * E)} thousandths.` },
        wrong: wide
          ? [
              { value: 0.053 * eps * m, why: "You multiplied by the mass. A lighter electron needs more room, not less.", mistake: "upside-down", work: [`0.053 × ${eps} × ${m} = ${num(0.053 * eps * m)}`] },
              { value: 0.053 * eps, why: `The mass is left out. The electron acts ${num(1 / m, 2)} times lighter here, and that spreads it out as well.`, mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)}`] },
              { value: (0.053 * eps * eps) / m, why: "You squared ε. That belongs to the energy. In the radius it counts once.", mistake: "counts-twice", work: [`0.053 × ${eps}² ÷ ${m} = ${num((0.053 * eps * eps) / m)}`] },
            ]
          : [
              { value: (13600 * m) / eps, why: "You divided by ε only once. It weakens the pull, and it also lets the electron move farther out.", mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`] },
              { value: 13600 / eps ** 2, why: "The mass is left out. A lighter electron spreads out more and is held less.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`] },
              { value: E, why: "This is in electronvolts. In thousandths of an electronvolt the number is a thousand times larger.", mistake: "units-mixed", work: [`13.6 × ${m} ÷ ${eps}² = ${num(E)} eV`] },
            ],
        typed: { unit: wide ? "nm" : meV, hint: wide ? `Here ε = ${eps} and m*/m = ${m}.` : `Here ε = ${eps} and m*/m = ${m}. Then multiply by 1,000.` },
        solution: [`Here ε = ${eps} and m*/m = ${m}.`, wide ? `0.053 × ${eps} = ${num(0.053 * eps, 4)}, and ${num(0.053 * eps, 4)} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} = ${num(13.6 * m, 4)}, and ${num(13.6 * m, 4)} ÷ ${num(eps ** 2)} = ${num(E)} eV. That is ${num(1000 * E)} thousandths of an eV.`],
        sense: wide ? `Neighboring atoms are about a quarter of a nanometer apart. So the cloud reaches over some ${num(a / 0.25, 1)} atoms in each direction.` : `Heat at room temperature brings about 26 thousandths of an eV. ${1000 * E < 60 ? "So this electron comes off easily." : "So heat frees only a part of these electrons."}`,
        proof: () => (wide ? cloud(eps, m).radius : 1000 * cloud(eps, m).binding),
      });
    }
    if (level === 2) {
      const kind = r.pick(["energy", "radius", "heat"] as const), T = r.pick([4, 10, 20, 77, 200, 300]), kT = K_EV * T, ratio = E / kT;
      if (kind === "heat" && (ratio < 0.05 || ratio > 200)) return null;
      const value = kind === "energy" ? 1000 * E : kind === "radius" ? a : ratio, rest = (x: number) => (kind === "heat" ? [`divided by ${br(kT)} eV that is ${num(x)}`] : []);
      return asked(r, {
        question: `${given}. A little ${donor} is put in, and each ${donor} atom brings one electron too many. ${kind === "energy" ? "How strongly is this electron held, in thousandths of an eV?" : kind === "radius" ? "How far out does this electron stay, in nanometers? In hydrogen it is 0.053 nm." : `The crystal is kept at ${T} K. How many times the energy of heat, k T, would it take to free the electron? (k is 8.617 × 10⁻⁵ eV for each kelvin.)`}`,
        right: { value, why: kind === "radius" ? `The force makes it ${eps} times larger and the mass 1 ÷ ${m} times: 0.053 × ${eps} ÷ ${m} = ${num(a)} nm.` : `13.6 × ${m} ÷ ${eps}² = ${num(E)} eV.${kind === "heat" ? ` And k T is ${num(kT)} eV, so it is ${num(ratio)} times that.` : ""}` },
        wrong: kind === "radius"
          ? [
              { value: 0.053 * eps * m, why: "You multiplied by the mass. But a lighter electron spreads out more.", mistake: "upside-down", work: [`0.053 × ${eps} × ${m} = ${num(0.053 * eps * m)}`] },
              { value: 0.053 * eps, why: "Only the weaker force is in it. The smaller mass makes the cloud larger still.", mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)}`] },
              { value: 0.053 / m, why: "Only the smaller mass is in it. The weaker force makes the cloud larger still.", mistake: "one-part-only", work: [`0.053 ÷ ${m} = ${num(0.053 / m)}`] },
            ]
          : [
              { value: value * eps, why: `ε came in only once. The pull is ${eps} times weaker, and the electron is farther out as well.`, mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`, ...rest(value * eps)] },
              { value: value / m, why: "The mass is left out. With a smaller mass the electron spreads out more and is held less.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`, ...rest(value / m)] },
              { value: value / m / m, why: "You divided by the mass. But a lighter electron is held less strongly, not more.", mistake: "upside-down", work: [`13.6 ÷ ${m} ÷ ${eps}² = ${num(13.6 / m / eps ** 2)} eV`, ...rest(value / m / m)] },
            ],
        typed: { unit: kind === "energy" ? meV : kind === "radius" ? "nm" : "times", hint: kind === "radius" ? "The radius is ħ²/(m e²). What do a weaker force and a smaller mass do to it?" : "In hydrogen it is 13.6 eV. The mass comes in once, the weaker force twice." },
        solution: kind === "radius"
          ? ["The electron and its extra plus charge are like hydrogen, with a radius of ħ²/(m e²).", `The force is ${eps} times weaker, so the radius grows ${eps} times.`, `The mass is ${m} times the normal one, so the radius also grows by 1 ÷ ${m}.`, `0.053 × ${eps} ÷ ${m} = ${num(a)} nm.`]
          : ["The electron and its extra plus charge are like hydrogen, which is held with 13.6 eV.", `The mass counts once: 13.6 × ${m} = ${num(13.6 * m, 4)}.`, `The weaker force counts twice, for the pull and for the larger distance: ${num(13.6 * m, 4)} ÷ ${eps}² = ${num(E)} eV${kind === "energy" ? `, or ${num(1000 * E)} thousandths` : ""}.`, ...(kind === "heat" ? [`Heat: k T = 8.617 × 10⁻⁵ × ${T} = ${num(kT, 4)} eV. So ${num(E, 4)} ÷ ${br(kT, 4)} = ${num(ratio)}.`] : [])],
        sense: kind === "heat" ? (ratio > 15 ? "That is far too much for heat. So nearly all of these electrons stay with their atoms." : ratio > 2 ? "That is more than heat usually brings, but a free electron has very many places to go to. So a good part of them are free." : "Heat frees them easily, so nearly all of them run through the crystal.") : kind === "energy" ? `Hydrogen is held with 13,600 thousandths. This is about ${num(13.6 / E, 2)} times less.` : `The atoms of the crystal are about a quarter of a nanometer apart, so there are ${4.19 * a ** 3 * dense > 2000 ? "thousands" : "hundreds"} of them inside this cloud.`,
        proof: () => (kind === "radius" ? cloud(eps, m).radius : kind === "energy" ? 1000 * cloud(eps, m).binding : cloud(eps, m).binding / kT),
      });
    }
    const kind = r.pick(["inside", "freeze", "touch", "mass"] as const), A = round(a, 4);
    if (kind === "inside") {
      const n = (4 / 3) * Math.PI * a ** 3 * dense;
      return asked(r, {
        question: `${given}. There are ${dense} atoms in each cubic nanometer. ${capital(an(donor))} atom has one electron too many. How many atoms of the crystal lie inside the ball around it that has the radius of this electron's cloud? In hydrogen the radius is 0.053 nm.`,
        right: { value: n, why: `The radius is 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm. The ball has 4/3 π × ${num(A, 4)}³ = ${num(n / dense)} nm³, with ${dense} atoms in each.` },
        wrong: [
          { value: (4 / 3) * Math.PI * (0.053 * eps) ** 3 * dense, why: "The mass is missing in the radius. And in a volume that counts three times.", mistake: "one-part-only", work: [`0.053 × ${eps} = ${num(0.053 * eps)} nm`, `4/3 π × ${num(0.053 * eps)}³ × ${dense} = ${num((4 / 3) * Math.PI * (0.053 * eps) ** 3 * dense)}`] },
          { value: n / dense, why: "That is the volume in cubic nanometers. Each of them holds several dozen atoms.", mistake: "stopped-early", work: [`4/3 π × ${num(A, 4)}³ = ${num(n / dense)}`] },
          { value: Math.PI * a * a * dense, why: "You took the area of a circle. The cloud is a ball, so the radius counts three times.", mistake: "counts-twice", work: [`π × ${num(A, 4)}² × ${dense} = ${num(Math.PI * a * a * dense)}`] },
          { value: 8 * n, why: `You took the width of the ball for its radius. The radius alone is ${num(A, 4)} nm.`, mistake: "counts-twice", work: [`4/3 π × ${num(2 * a, 4)}³ × ${dense} = ${num(8 * n)}`] },
        ],
        typed: { unit: "atoms", hint: "First the radius of the cloud. Then the volume of a ball, 4/3 π × radius³." },
        solution: [`The electron is like that of hydrogen, but farther out: 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm.`, `A ball with this radius has the volume 4/3 π × ${num(A, 4)}³ = ${num(n / dense)} cubic nanometers.`, `With ${dense} atoms in each, that makes about ${num(n)} atoms.`],
        sense: n > 1000 ? "So many atoms lie in between that one may treat the crystal as an even stuff with a single number ε. That was the assumption, and it fits." : "There are still hundreds of atoms in between, so one may treat the crystal as an even stuff with a single number ε, though not very exactly.",
        proof: () => { const R = cloud(eps, m).radius; return area((x) => Math.PI * (R * R - x * x), -R, R) * dense; },
      });
    }
    if (kind === "freeze") {
      const T = E / K_EV;
      return asked(r, {
        question: `${given}. The crystal has a little ${donor}, and it is cooled down. At which temperature is the energy of heat, k T, just as large as what holds the extra electron of each ${donor} atom? (k is 8.617 × 10⁻⁵ eV for each kelvin.)`,
        right: { value: T, why: `It is held with 13.6 × ${m} ÷ ${eps}² = ${num(E)} eV, and ${num(E)} ÷ (8.617 × 10⁻⁵) = ${num(T)} K.` },
        wrong: [
          { value: T * eps, why: `ε came in only once. The pull is weaker, and the electron is also farther out.`, mistake: "counts-twice", work: [`13.6 × ${m} ÷ ${eps} = ${num((13.6 * m) / eps)} eV`, `÷ (8.617 × 10⁻⁵) gives ${num(T * eps)} K`] },
          { value: T / m, why: "The mass is left out. The lighter electron is held more weakly, so it comes off at a lower temperature.", mistake: "one-part-only", work: [`13.6 ÷ ${eps}² = ${num(13.6 / eps ** 2)} eV`, `÷ (8.617 × 10⁻⁵) gives ${num(T / m)} K`] },
          { value: 13.6 / K_EV, why: "That is for hydrogen in empty space. In the crystal the electron is held far more weakly.", mistake: "one-part-only", work: [`13.6 ÷ (8.617 × 10⁻⁵) = ${num(13.6 / K_EV)} K`] },
        ],
        typed: { unit: "K", hint: "First find how strongly the electron is held. Then divide by k." },
        solution: [`The extra electron is like that of hydrogen: 13.6 × ${m} ÷ ${eps}² = ${num(E)} eV.`, "Heat brings about k T, with k = 8.617 × 10⁻⁵ eV for each kelvin.", `The two are equal at ${num(E)} ÷ (8.617 × 10⁻⁵) = ${num(T)} K.`],
        sense: T > 100 ? "The electrons are in fact set free well below this temperature, because a free one has so many places to go to and hardly ever finds its way back." : "Even in liquid nitrogen, at 77 K, nearly all of these electrons are free. Only near the temperature of liquid helium do they stay with their atoms.",
        proof: () => solve((t) => K_EV * t - cloud(eps, m).binding, 0.1, 5000),
      });
    }
    if (kind === "touch") {
      const n = (2 * a) ** 3 * dense;
      return asked(r, {
        question: `${given}. It has ${dense} atoms in each cubic nanometer, and in hydrogen the radius is 0.053 nm. More and more ${donor} is put in. Think of the ${donor} atoms as standing in an even box pattern. The clouds of neighbors begin to touch when there is one ${donor} atom for how many atoms of the crystal?`,
        right: { value: n, why: `Each cloud has a radius of ${num(A, 4)} nm, so neighbors touch at ${num(2 * a, 4)} nm. A box of that size holds ${num(n)} atoms.` },
        wrong: [
          { value: a ** 3 * dense, why: "You took one radius as the distance. Both neighbors have a cloud, so they touch at two radii.", mistake: "one-part-only", work: [`${num(A, 4)}³ × ${dense} = ${num(a ** 3 * dense)}`] },
          { value: (4 / 3) * Math.PI * a ** 3 * dense, why: "That is how many atoms lie inside one cloud. But in a box pattern balls that touch leave gaps between them.", mistake: "stopped-early", work: [`4/3 π × ${num(A, 4)}³ × ${dense} = ${num((4 / 3) * Math.PI * a ** 3 * dense)}`] },
          { value: (2 * 0.053 * eps) ** 3 * dense, why: "The mass is missing in the radius. The lighter electron spreads farther, so they touch much earlier.", mistake: "one-part-only", work: [`2 × 0.053 × ${eps} = ${num(2 * 0.053 * eps)} nm`, `${num(2 * 0.053 * eps)}³ × ${dense} = ${num((2 * 0.053 * eps) ** 3 * dense)}`] },
        ],
        typed: { unit: "atoms", hint: `How far apart are two ${donor} atoms when their clouds touch? Each one has a box of that size to itself.` },
        solution: [`The radius of a cloud is 0.053 × ${eps} ÷ ${m} = ${num(A, 4)} nm.`, `Two neighbors touch when they are two radii apart, ${num(2 * a, 4)} nm.`, `In a box pattern each ${donor} atom then has a box of ${num(2 * a, 4)}³ = ${num((2 * a) ** 3)} cubic nanometers.`, `With ${dense} atoms in each that makes one ${donor} atom for about ${num(n)} atoms of the crystal.`],
        sense: "From about here on the electrons can pass from one foreign atom to the next, and the crystal conducts even near absolute zero. Measured, several times fewer foreign atoms are enough, because the clouds have soft edges and reach farther than one radius.",
        proof: () => solve((x) => Math.cbrt(x / dense) - 2 * cloud(eps, m).radius, 1, 1e8),
      });
    }
    const seen = round(1000 * E, 2), back = (seen / 1000) * eps ** 2 / 13.6;
    return asked(r, {
      question: `In ${crystal} the electric force is ${eps} times weaker than in empty space. Light far in the infrared shows that the extra electron of ${donor} is held there with ${num(seen)} thousandths of an eV. Treat it like hydrogen. How heavy does the electron seem to be, as a part of its normal mass?`,
      right: { value: back, why: `From E = 13.6 × (m*/m) ÷ ε² follows m*/m = ${num(seen / 1000)} × ${eps}² ÷ 13.6 = ${num(back)}.` },
      wrong: [
        { value: back / eps, why: "ε came in only once. It weakens the energy at two places.", mistake: "counts-twice", work: [`${num(seen / 1000)} × ${eps} ÷ 13.6 = ${num(back / eps)}`] },
        { value: seen / 13600, why: "You put it all on the mass. But the crystal also weakens the force, and that alone makes the energy much smaller.", mistake: "one-part-only", work: [`${num(seen / 1000)} ÷ 13.6 = ${num(seen / 13600)}`] },
        { value: 1 / back, why: "You turned it around. This is how many times lighter it seems.", mistake: "upside-down", work: [`13.6 ÷ (${num(seen / 1000)} × ${eps}²) = ${num(1 / back)}`] },
        { value: back * 1000, why: "The thousandths of an eV went in as whole ones.", mistake: "units-mixed", work: [`${num(seen)} × ${eps}² ÷ 13.6 = ${num(back * 1000)}`] },
      ],
      typed: { unit: "× the normal mass", hint: "Solve E = 13.6 × (m*/m) ÷ ε² for the mass, and mind the thousandths." },
      solution: [`Like hydrogen, but with a weaker force and another mass: E = 13.6 eV × (m*/m) ÷ ${eps}².`, `Solve for the mass: m*/m = E × ${eps}² ÷ 13.6.`, `E is ${num(seen / 1000)} eV. So m*/m = ${num(seen / 1000)} × ${num(eps ** 2)} ÷ 13.6 = ${num(back)}.`],
      sense: "It seems much lighter than it is, because its wave passes so easily from atom to atom. In crystals of this kind values between 0.01 and 0.5 are usual.",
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
  id: "steady-product", name: "Neutral, and a product that stays",
  spot: "Numbers of free electrons, holes, donors or acceptors in a piece of crystal, or what a warmer crystal does to them.",
  teach: [
    "Think of a dance hall. Every minute the same number of couples comes in at the door, and on the floor they part and wander about. Whenever two that are free bump into each other, they leave together. After a while just as many leave as come in. How many are on the floor then? That depends on how often they bump, and this goes as one crowd times the other.",
    "Now let a hundred more of one kind walk in, all alone. The others find a partner a lot sooner, and so there are fewer and fewer of them. The door still lets in the same number of couples. So the bumping must be as frequent as before, and one crowd times the other comes back to its old value.",
    "In a crystal the couples are pairs of an electron and a hole, and heat is the door. In pure silicon there are 10¹⁰ of each in a cubic centimeter, so the product is 10²⁰. Put in 10¹⁵ donors, and there are 10¹⁵ electrons and only 10⁵ holes.",
    "There is a second rule. The crystal stays neutral: electrons = holes + donors that have lost their electron. The two rules together fix both numbers. If heat grows, more couples come through the door, and the product rises quickly.",
  ],
  see: {
    demo: { plot: "dopedpairs" },
    guess: "Set the pure crystal to 4 electrons, and read off at 0 donors: 4 and 4. Now go to 6 donors. If the holes stayed at 4, there would be 10 electrons. What do you expect? Then try −6, which means 6 acceptors.",
    saw: "With 6 donors there are 8 electrons and 2 holes. They differ by 6, and 8 × 2 is still 16. With 6 acceptors it is just the other way around. However far you go, the product stays at 16.",
  },
  plan: [
    "Find the product in the pure crystal: electrons × holes, both alike.",
    "Neutral: electrons − holes = donors − acceptors.",
    "Many more foreign atoms than pairs? Then the common kind equals their number, and the rare kind is the product divided by it.",
    "Otherwise find two numbers with this difference and this product.",
    "Warmer: change the product first, then do the same again.",
  ],
  say: {
    ask: "You add only donors, and nobody touches the holes. Why do the holes become fewer?",
    points: ["Pairs are made by heat at the same pace as before", "With more electrons around, each hole meets one sooner and vanishes", "So fewer holes are left at any moment", "Electrons times holes returns to the old value"],
    model: "Heat makes new pairs at the same pace, whether there are donors or not. But now each hole wanders among many more electrons, so it meets one much sooner and is gone. Holes live shorter, so fewer of them are there at any moment. It settles when as many pairs vanish as are made, and that is when electrons times holes has its old value again.",
  },
  step: "A product that stays",
  before: { lesson: "evaporation-and-reactions", what: "how two rates balance, and how the cost of a step stands in an exponent" },
  make: (r, level): Made | null => {
    const donors = r.chance(0.5), atom = r.pick(donors ? DONORS : ACCEPTORS), [many, few] = donors ? (["electrons", "holes"] as const) : (["holes", "electrons"] as const), kind = donors ? "donors" : "acceptors", type = donors ? "n-type" : "p-type";
    if (level === 1) {
      if (r.chance(0.18)) {
        const front = r.pick([1, 2, 5]), power = r.int(14, 18), who = r.pick(PEOPLE), crystal = r.pick(["silicon", "germanium"]);
        return {
          question: `${who} puts ${pow(front, power)} ${atom} atoms into each cubic centimeter of ${crystal}. It becomes ${type}. What is the charge of the whole piece now?`,
          right: { text: "Zero, it is as neutral as before", value: "zero", why: donors ? "Each donor brought one electron more and also one proton more." : "Each acceptor has one electron less and also one proton less than an atom of the crystal." },
          wrong: [
            { text: `${donors ? "Negative" : "Positive"}, for that is what the letter ${donors ? "n" : "p"} stands for`, value: "letter", why: `The letter says that most of the free charges are ${many}. It does not count the fixed charges of the ${atom} atoms.`, mistake: "letter-is-charge" },
            { text: `${donors ? "Positive, for the donors give away electrons" : "Negative, for the acceptors take in electrons"}`, value: "fixed", why: `The ${atom} atoms do become ${donors ? "plus" : "minus"} charges. But the ${donors ? "electrons they gave are" : "electrons they took came from"} ${donors ? "still in the crystal" : "the crystal itself, and the holes are still there"}.`, mistake: "one-part-only" },
          ],
          solution: [`A single ${atom} atom is neutral. It has ${donors ? "one electron and one proton more" : "one electron and one proton less"} than an atom of ${crystal}.`, `Neutral atoms put into a neutral crystal make a neutral crystal. ${donors ? "The electrons may wander about, but they stay inside." : "The holes may wander about, but they stay inside."}`],
          sense: "Otherwise you would get a shock from every chip that you touch.",
          proof: () => { let charge = 0; const own = crystal === "silicon" ? 14 : 32, other = donors ? own + 1 : own - 1; for (let i = 0; i < 1000; i++) charge += i % 100 === 0 ? other - other : own - own; return charge === 0 ? "zero" : charge > 0 ? "fixed" : "letter"; },
        };
      }
      const askMany = r.chance(0.5), [big, small, pure] = r.pick(askMany ? PAIRS : PAIRS.filter((p) => p[1] > 1)), extra = big - small, value = askMany ? big : small;
      return asked(r, {
        question: `A tiny piece of pure crystal holds ${pure} free electrons and ${pure} holes on average. Now ${extra} ${atom} atoms are put in. They are ${kind}, and each ${donors ? "gives one electron" : "makes one hole"}. How many ${askMany ? many : few} are there when all is steady?`,
        right: { value, why: `${big} − ${small} = ${extra} and ${big} × ${small} = ${big * small}. Both conditions hold.` },
        wrong: askMany
          ? [
              { value: pure + extra, why: `You added ${extra} to the ${pure} that were there. But some of them meet ${few} and vanish, and then the product fits again.`, mistake: "others-stay", work: [`${pure} + ${extra} = ${pure + extra}`] },
              { value: extra, why: `You counted only those from the ${atom} atoms. Heat still makes a few pairs of its own.`, mistake: "one-part-only" },
              { value: small, why: `That is the number of ${few}, the rare kind.`, mistake: "lost-direction" },
              { value: pure * pure, why: "That is the product of the two numbers. It has to be split into two that differ in the right way.", mistake: "stopped-early", work: [`${pure} × ${pure} = ${pure * pure}`] },
            ]
          : [
              { value: pure, why: `You left the ${few} as they were. But there are more ${many} now, so each of the ${few} meets one sooner.`, mistake: "others-stay" },
              { value: round((pure * pure) / extra, 4), why: `You divided by the ${extra} from the ${atom} atoms alone. A few ${many} come from heat as well, and here they matter.`, mistake: "one-part-only", work: [`${pure * pure} ÷ ${extra} = ${num((pure * pure) / extra)}`] },
              { value: big, why: `That is the number of ${many}, the common kind.`, mistake: "lost-direction" },
            ],
        typed: { unit: askMany ? many : few, hint: `The two numbers differ by ${extra}, and their product is what it was: ${pure} × ${pure}.` },
        solution: [`The crystal stays neutral, so there are ${extra} more ${many} than ${few}.`, `Warmth is the same, so the product is still ${pure} × ${pure} = ${pure * pure}.`, `Two numbers that differ by ${extra} and give ${pure * pure}: ${big} and ${small}. So there are ${big} ${many} and ${some(small, few)}.`],
        sense: `The ${many} have become more and the ${few} fewer, but neither number can reach zero.`,
        proof: () => { const [n, p] = settle(pure, extra); return askMany ? n : p; },
      });
    }
    const [where, front, power] = r.pick([["Pure silicon at room temperature", 1, 10], ["Pure silicon at room temperature", 1, 10], ["Pure silicon at about 100 °C", 1, 12], ["Pure silicon at about 150 °C", 1, 13], ["Pure germanium at room temperature", 2, 13]] as const), pure = front * 10 ** power, square = pure * pure;
    if (level === 2) {
      if (r.chance(0.25)) {
        const [big, small, i] = r.pick(PAIRS), shift = r.pick([1, 10, 100]), unit = r.pick(["thousand", "million"]);
        return asked(r, {
          question: `In a crystal someone counts ${num(big * shift)} ${unit} free electrons and ${num(small * shift)} ${unit} holes in each cubic centimeter. How many ${unit} free electrons would the same crystal have if it were pure, at the same temperature?`,
          right: { value: i * shift, why: `The product is the same in the pure crystal, and there both are equal: √(${num(big * shift)} × ${num(small * shift)}) = ${num(i * shift)}.` },
          wrong: [
            { value: ((big + small) / 2) * shift, why: "You took the middle between the two. It is not the sum that stays the same, but the product.", mistake: "others-stay", work: [`(${num(big * shift)} + ${num(small * shift)}) ÷ 2 = ${num(((big + small) / 2) * shift)}`] },
            { value: (big - small) * shift, why: "That is how many more donors than acceptors there are. In the pure crystal there are none.", mistake: "stopped-early", work: [`${num(big * shift)} − ${num(small * shift)} = ${num((big - small) * shift)}`] },
            { value: small * shift, why: "The holes do not stay as they are. The donors have made them fewer, and without donors there would be more.", mistake: "others-stay" },
          ],
          typed: { unit, hint: "Electrons times holes is the same with and without donors. And in the pure crystal both numbers are equal." },
          solution: ["Electrons times holes depends only on the crystal and its temperature.", `Leave out the word “${unit}” for a moment. Here the product is ${num(big * shift)} × ${num(small * shift)} = ${num(big * small * shift * shift)}.`, `In the pure crystal the two are equal, so each is the root of that: ${num(i * shift)}, and that means ${num(i * shift)} ${unit}.`],
          sense: "It lies between the two numbers, but closer to the smaller one than their middle.",
          proof: () => solve((q) => settle(q, big - small)[1] - small, 0.5, 200) * shift,
        });
      }
      const f = r.pick([1, 2, 4, 5, 8]), low = power === 13 ? 15 : power + 4, up = r.int(low, Math.min(18, low + 4)), N = f * 10 ** up, rare = square / N;
      if (r.chance(0.25)) {
        const times = N / (2 * pure), [t, word] = scaled(times);
        return asked(r, {
          question: `${where} has ${pow(front, power)} free electrons and just as many holes in each cubic centimeter. Now each cubic centimeter gets ${pow(f, up)} ${atom} atoms, which are ${kind}. How many times as many free charges are there now, electrons and holes together?`,
          right: { value: t, why: `Before there were 2 × ${pow(front, power)}. Now there are about ${pow(f, up)}, nearly all of them ${many}.` },
          wrong: [
            { value: 2 * t, why: "You compared with the electrons of the pure crystal alone. It also has just as many holes.", mistake: "one-part-only", work: [`${pow(f, up)} ÷ ${pow(front, power)} = ${num(2 * times)}`] },
            { value: 4 * t, why: `You counted ${pow(f, up)} of both kinds now, and only one kind before. But there are only that many ${many}, with hardly any ${few}, and the pure crystal has both kinds.`, mistake: "one-part-only", work: [`2 × ${pow(f, up)} ÷ ${pow(front, power)} = ${num(4 * times)}`] },
          ],
          typed: { unit: word ? `${word} times` : "times", hint: "Count both kinds before, and both kinds after. Which of the four numbers are large?" },
          solution: [`Before: ${pow(front, power)} electrons and ${pow(front, power)} holes, together ${pow(2 * front, power)}.`, `After: about ${pow(f, up)} ${many}, one for each ${atom} atom. The ${few} have become rare, so they do not count.`, `${pow(f, up)} ÷ ${par(2 * front, power)} = ${num(times)}.`],
          sense: "One foreign atom among many thousands or millions is enough for that. This is why chips need such clean crystals to begin with.",
          proof: () => { const [n, p] = [N / 2 + Math.hypot(N / 2, pure), square / (N / 2 + Math.hypot(N / 2, pure))]; return (n + p) / (2 * pure) / (times / t); },
        });
      }
      const [v, word] = scaled(rare), size = rare / v;
      if (rare < 50 || v > 999) return null;
      return asked(r, {
        question: `${where} has ${pow(front, power)} free electrons and ${pow(front, power)} holes in each cubic centimeter. You add ${pow(f, up)} ${atom} atoms to each cubic centimeter. They are ${kind}. ${word ? `How many ${word} ${few}` : `How many ${few}`} are left in it?`,
        right: { value: v, why: `The product must stay (${pow(front, power)})² = ${pow(front * front, 2 * power)}. Divided by ${pow(f, up)} ${many} that gives ${num(rare)}.` },
        wrong: [
          { value: pure / size, why: `You left the ${few} as they were. But with so many ${many} around, each of them is met and gone much sooner.`, mistake: "others-stay" },
          { value: N / pure / size, why: "You divided the new number by the old one. That tells how many times more there are of the common kind, not how many of the rare kind are left.", mistake: "upside-down", work: [`${pow(f, up)} ÷ ${pow(front, power)} = ${num(N / pure)}`] },
          { value: N / size, why: `That is the number of ${many}, one from each ${atom} atom. The question asks for the other kind.`, mistake: "stopped-early" },
          { value: (2 * square) / N / size, why: "You took both kinds of the pure crystal together. The product is the one times the other, not times two.", mistake: "counts-twice", work: [`2 × ${pow(front * front, 2 * power)} ÷ ${par(f, up)}`] },
        ],
        typed: { unit: word ? `${word} ${few}` : few, hint: `The product of the two numbers stays ${pow(front * front, 2 * power)}. And nearly every ${atom} atom has made one of the ${many}.` },
        solution: [`In the pure crystal the product is ${pow(front, power)} × ${pow(front, power)} = ${pow(front * front, 2 * power)}.`, `There are vastly more ${atom} atoms than pairs. So the number of ${many} is now about ${pow(f, up)}.`, `The product must stay, so the ${few} are ${pow(front * front, 2 * power)} ÷ ${par(f, up)} = ${num(rare)}${word ? `, or ${num(v)} ${word}` : ""}.`],
        sense: `Before there were ${num(pure / rare)} times as many. The ${many} have hunted them down.`,
        proof: () => solve((p) => (p + N) * p - square, 0, pure) / size,
      });
    }
    const story = r.pick(["both", "both", "warm", "hot"] as const);
    if (story === "both") {
      const d = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), c = r.pick([1, 2, 3, 4, 5, 6, 7].filter((x) => x < d)), up = r.int(14, 17), net = d - c, N = net * 10 ** up, rare = 1e20 / N, [v, word] = scaled(rare), size = rare / v, other = r.pick(donors ? ACCEPTORS : DONORS);
      if (v < 1) return null;
      return asked(r, {
        question: `A piece of silicon was doped twice. First it got ${pow(c, up)} ${other} atoms in each cubic centimeter, which are ${donors ? "acceptors" : "donors"}. Then it got ${pow(d, up)} ${atom} atoms, which are ${kind}. Pure silicon has 10¹⁰ electrons and 10¹⁰ holes there. How many ${word ? `${word} ` : ""}${few} are there now in each cubic centimeter?`,
        right: { value: v, why: `${pow(d, up)} − ${pow(c, up)} = ${pow(net, up)} ${many} are left over. So there are 10²⁰ ÷ ${par(net, up)} = ${num(rare)} ${few}.` },
        wrong: [
          { value: 1e20 / (d * 10 ** up) / size, why: `The ${other} is left out. ${donors ? "Its holes swallow a part of the electrons" : "Its electrons fill a part of the holes"}, so fewer ${many} remain.`, mistake: "one-part-only", work: [`10²⁰ ÷ ${par(d, up)} = ${num(1e20 / (d * 10 ** up))}`] },
          { value: 1e20 / ((d + c) * 10 ** up) / size, why: "You added the two kinds of foreign atoms. But one kind makes electrons and the other holes, and these meet and vanish.", mistake: "lost-direction", work: [`${pow(d, up)} + ${pow(c, up)} = ${pow(d + c, up)}`, `10²⁰ ÷ ${par(d + c, up)} = ${num(1e20 / ((d + c) * 10 ** up))}`] },
          { value: 1e20 / (c * 10 ** up) / size, why: `You used only the first doping. The second one is stronger and turned the crystal into ${type}.`, mistake: "one-part-only", work: [`10²⁰ ÷ ${par(c, up)} = ${num(1e20 / (c * 10 ** up))}`] },
          { value: 1e10 / size, why: "That is the number in pure silicon. Doping changes both kinds.", mistake: "others-stay" },
        ],
        typed: { unit: word ? `${word} ${few}` : few, hint: `The crystal is neutral. How many more ${many} than ${few} must there be?` },
        solution: [`Each ${atom} atom makes one of the ${many}, and each ${other} atom one of the ${few}. Where they meet, both vanish.`, `So ${pow(d, up)} − ${pow(c, up)} = ${pow(net, up)} ${many} are left over. The crystal is ${type}.`, `The product stays 10¹⁰ × 10¹⁰ = 10²⁰.`, `So there are 10²⁰ ÷ ${par(net, up)} = ${num(rare)} ${few}${word ? `, or ${num(v)} ${word}` : ""}.`],
        sense: "This is how chips are made. The same spot is doped again and again, each time more strongly, and changes its type each time.",
        proof: () => solve((p) => p * (p + d * 10 ** up - c * 10 ** up) - 1e20, 0, 1e10) / size,
      });
    }
    const [crystal, G] = r.pick([["silicon", 1.12], ["germanium", 0.67], ["gallium arsenide", 1.42]] as const);
    if (story === "warm") {
      const T = r.pick([310, 315, 320, 325, 330, 340, 350, 360]), x1 = G / (K_EV * 300), x2 = G / (K_EV * T), up = Math.exp(x1 - x2), what = r.pick(["product", "pure", "rare"] as const), value = what === "pure" ? Math.sqrt(up) : up;
      if (value > 2000) return null;
      return asked(r, {
        question: `The gap of ${crystal} is ${G} eV. ${what === "product" ? "A piece of it" : what === "pure" ? `A piece of pure ${crystal}` : `A piece with many ${kind}`} is warmed from 300 K to ${T} K. How many times ${what === "product" ? "larger does the product of electrons and holes become" : what === "pure" ? "more free electrons does it have then" : `more ${few} does it have then`}? Count only the exponential of Boltzmann's law, with k = 8.617 × 10⁻⁵ eV for each kelvin.`,
        right: { value, why: `G/(k T) falls from ${num(x1, 5)} to ${num(x2, 5)}, so the product grows by e^(${num(x1 - x2, 4)}) = ${num(up)}.${what === "pure" ? ` In a pure crystal both kinds share this, so each grows by √${num(up)} = ${num(value)}.` : what === "rare" ? ` The ${many} come from the ${kind} and stay as many, so the ${few} take the whole factor.` : ""}` },
        wrong: [
          { value: what === "pure" ? up : Math.sqrt(up), why: what === "pure" ? "That is the product of electrons and holes. In a pure crystal both grow alike, so each gets only the root." : what === "rare" ? `The root belongs to a pure crystal, where both kinds grow alike. Here the ${many} cannot grow, so the ${few} do it alone.` : "The root belongs to one kind alone in a pure crystal. The question asks for the product of both.", mistake: "counts-twice", work: [what === "pure" ? `e^(${num(x1 - x2, 4)}) = ${num(up)}` : `√${num(up)} = ${num(Math.sqrt(up))}`] },
          { value: T / 300, why: "You let it grow evenly with the temperature. But the temperature stands in an exponent here.", mistake: "grows-evenly", work: [`${T} ÷ 300 = ${num(T / 300)}`] },
          { value: 1 / value, why: "The sign in the exponent turned around. Warmth makes more pairs, not fewer.", mistake: "lost-direction", work: [`e^(−${num(x1 - x2, 4)})${what === "pure" ? ", then the root," : ""} = ${num(1 / value)}`] },
          { value: x1 - x2, why: "That is only the change of the exponent. The power of e is still missing.", mistake: "stopped-early", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(x1 - x2)}`] },
        ],
        typed: { unit: "times", hint: "The product goes as e^(−G/(k T)). Work out G/(k T) for both temperatures and subtract." },
        solution: [`The product goes mostly as e^(−G/(k T)).`, `At 300 K: ${G} ÷ (8.617 × 10⁻⁵ × 300) = ${num(x1, 5)}. At ${T} K: ${G} ÷ (8.617 × 10⁻⁵ × ${T}) = ${num(x2, 5)}.`, `The exponent changes by ${num(x1 - x2, 4)}, so the product grows by e^(${num(x1 - x2, 4)}) = ${num(up)}.`, ...(what === "pure" ? [`In the pure crystal electrons and holes are equal, so each grows by the root: √${num(up)} = ${num(value)}.`] : what === "rare" ? [`The ${many} come from the ${kind}, and their number does not change. So the ${few} must grow by the whole factor.`] : [])],
        sense: `The temperature itself has grown only by ${num((T / 300 - 1) * 100)}%. A small change in an exponent makes a big one outside.`,
        proof: () => { const grown = Math.exp(area((t) => G / (K_EV * t * t), 300, T)); return what === "pure" ? Math.sqrt(grown) : grown; },
      });
    }
    const [big, small, i] = r.pick(PAIRS.filter((p) => p[2] >= 4)), pw = r.int(13, 15), extra = big - small, share = (100 * extra) / big;
    if (share < 12) return null;
    return asked(r, {
      question: `A silicon chip gets so hot that pure silicon would have ${pow(i, pw)} electrons and as many holes in each cubic centimeter. The chip has ${pow(extra, pw)} ${kind} there. What percentage of its ${many} comes from the ${kind}?`,
      right: { value: share, why: `Now there are ${pow(big, pw)} ${many} and ${pow(small, pw)} ${few}. Of the ${big} parts ${extra} come from the ${kind}: ${num(share)}%.` },
      wrong: [
        { value: (100 * extra) / (extra + i), why: `You added the pairs of the pure crystal to the ${kind}. But some of these pairs have vanished, for there are more ${many} to meet now.`, mistake: "others-stay", work: [`${extra} + ${i} = ${extra + i}`, `${extra} ÷ ${extra + i} = ${num((100 * extra) / (extra + i))}%`] },
        { value: 100 - share, why: "That is the part that heat has made. The question asks for the other part.", mistake: "stopped-early", work: [`${small} ÷ ${big} = ${num(100 - share)}%`] },
        { value: 100, why: `That holds in a cool chip, where the pairs hardly count. In this heat they do.`, mistake: "one-part-only" },
      ],
      typed: { unit: "%", hint: `Find two numbers that differ by ${extra} and whose product is ${i} × ${i}.` },
      solution: [`Count in units of 10${raised(pw)}. The crystal is neutral, so there are ${extra} more ${many} than ${few}.`, `The product must be ${i} × ${i} = ${i * i}.`, `Both hold for ${big} ${many} and ${some(small, few)}, since ${big} − ${small} = ${extra} and ${big} × ${small} = ${i * i}.`, `So ${extra} of ${big} come from the ${kind}: ${num(share)}%. Heat has made the other ${small}.`],
      sense: `In a cool chip it would be nearly 100%. When heat takes over, all parts of the chip become alike, and it stops working.`,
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
  id: "hall", name: "Pushed to the edge: sign and number of the carriers",
  spot: "A strip carries a current in a magnetic field, and there is a voltage across it, from edge to edge. You are asked for its size, its sign, or what it tells about the carriers.",
  teach: [
    "Picture people walking along a wide hallway while a strong wind blows from the side. They drift to one wall. Soon it is crowded there, and the crowd pushes back so hard that those who come after walk straight on. Now look only at the wall. How crowded it is tells how fast they walk. And who stands there tells you who is walking.",
    "In the strip the wind is the magnetic push q v B, and the crowd at the edge is charge. It pushes back with q E. When the two are equal, E = v B. A carrier at 10 m/s in a field of 0.5 tesla needs 5 volts per meter, so 5 millivolts across 1 mm.",
    "How fast do they walk? The same current can be brought by many slow carriers or by few fast ones. With few they must run, and then the sideways voltage is large. That is why the number N stands below the line: voltage = I B/(N q × thickness). The width drops out. In a wider strip they go more slowly, but the voltage adds up over more millimeters.",
    "Now the sign. Turn plus into minus, and two things turn around: the direction of the motion and the push for that motion. So both kinds go to the same edge, and what gathers there has the sign of the carriers.",
  ],
  plan: [
    "For the sign: both kinds are pushed to the same edge. The sign found there is the sign of the carriers.",
    "Turn everything into amperes, tesla and meters. A cubic meter is a million cubic centimeters.",
    "Balance: E = v B. Across the width w it is E × w.",
    "Without v: voltage = I B ÷ (N q × thickness).",
    "Check: fewer carriers must give more voltage.",
  ],
  say: {
    ask: "Why are magnetic sensors made of semiconductors and not of copper, which conducts so much better?",
    points: ["The sideways push goes with the speed of the carriers", "Copper has very many carriers, so they only creep along", "A semiconductor has few, so for the same current they must run", "The voltage is millions of times larger"],
    model: "The voltage across the strip comes from the push of the field on moving charges, and this push goes with their speed. In copper there are so many electrons that they only creep, even when the current is large. A semiconductor has millions of times fewer. To bring the same current they have to run, so the field pushes them much harder to the side. That makes the voltage millions of times larger, and so it is easy to measure.",
  },
  step: "How far does the charge pile up?",
  before: { lesson: "electromagnetism", what: "the push q v B on a moving charge, sideways to its motion" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["sign", "sign", "speed", "voltage", "voltage"] as const);
      if (kind === "sign") {
        const upper = r.chance(0.5), way = r.pick(["right", "left"] as const), minus = r.chance(0.5), read = r.chance(0.5), stuff = r.pick(["a slice of silicon", "a slice of germanium", "a strip of an unknown metal", "a flake of a new crystal", "a strip of gallium arsenide"]);
        const [edge, far] = upper ? ["upper", "lower"] : ["lower", "upper"], shown = read ? edge : far, sign = (read ? minus : !minus) ? "negative" : "positive", q = minus ? -1 : 1;
        return {
          question: `The current in ${stuff} runs to the ${way}. The magnetic field is such that plus charges running to the ${way} would be pushed to the ${edge} edge. A voltmeter shows that the ${shown} edge is ${sign}. What carries the current?`,
          right: { text: minus ? "Mostly electrons" : "Mostly holes", value: minus ? "electrons" : "holes", why: `Whatever the carriers are, they are pushed to the ${edge} edge. That edge is ${minus ? "negative" : "positive"}, and so are they.` },
          wrong: [
            { text: minus ? "Mostly holes" : "Mostly electrons", value: minus ? "holes" : "electrons", why: `Then the ${edge} edge, where the carriers gather, would be ${minus ? "positive" : "negative"}. Both kinds are pushed to that same edge, for with the sign of the charge the direction of the motion turns around as well.`, mistake: "current-is-electrons" },
            { text: "Nobody can tell, for both kinds are pushed to the same edge", value: "unknown", why: "They are pushed to the same edge, that is true. But they bring opposite charge there, and that is what the voltmeter shows.", mistake: "one-part-only" },
          ],
          solution: [`Plus charges carry this current by running to the ${way}, and they are pushed to the ${edge} edge.`, `Electrons carry it by running to the ${way === "right" ? "left" : "right"}. Their motion and their charge are both turned around, so they are pushed to the ${edge} edge too.`, `The ${edge} edge is ${minus ? "negative" : "positive"}${read ? "" : `, for the ${far} one is ${sign}`}. So the carriers there are ${minus ? "electrons" : "holes"}.`],
          sense: minus ? "This is what n-type crystals and most metals show." : "This is what p-type crystals show, and also a few metals, such as zinc.",
          proof: () => { const I = way === "right" ? 1 : -1, field = ([1, -1] as const).find((b) => (edges(1, I, b).upper > 0) === upper)!; for (const c of [1, -1] as const) { const up = edges(c, I, field).upper, seen = upper === read ? up : -up; if (seen === (sign === "positive" ? 1 : -1)) return c === 1 ? "holes" : "electrons"; } return q; },
        };
      }
      const v = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100]), B = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1, 1.5]), w = r.pick([1, 2, 3, 4, 5, 6, 8]), V = v * B * w, thing = r.pick(["strip", "sensor", "slice of a crystal"]);
      if (V > 500 || V < 0.4) return null;
      if (kind === "speed") return asked(r, {
        question: `In a ${thing} that is ${w} mm wide the carriers are pushed to the side by a field of ${B} tesla. The voltage from edge to edge has settled at ${num(V)} mV. How fast do the carriers drift along the strip, in m/s?`,
        right: { value: v, why: `The sideways field is ${num(V)} mV ÷ ${w} mm = ${num(v * B)} V/m, and v = E/B = ${num(v * B)} ÷ ${B} = ${num(v)} m/s.` },
        wrong: [
          { value: v * B * B, why: "You multiplied by the field. But for the same voltage a stronger field needs slower carriers.", mistake: "upside-down", work: [`${num(v * B)} × ${B} = ${num(v * B * B)}`] },
          { value: v * B, why: "That is the sideways electric field in volts per meter. It equals v B, so the magnetic field still has to go.", mistake: "stopped-early", work: [`${num(V)} ÷ ${w} = ${num(v * B)} V/m`] },
          { value: v * w, why: "You left out the width. A voltage becomes a field only when you divide it by the distance.", mistake: "one-part-only", work: [`${num(V)} ÷ ${B} = ${num(v * w)}`] },
        ],
        typed: { unit: "m/s", hint: "In balance E = v B, and E is the voltage divided by the width. Millivolts per millimeter are volts per meter." },
        solution: [`The electric field across the strip is the voltage divided by the width: ${num(V)} mV ÷ ${w} mm = ${num(v * B)} V/m.`, `In balance it cancels the magnetic push, q E = q v B, so v = E ÷ B = ${num(v * B)} ÷ ${B} = ${num(v)} m/s.`],
        sense: "It is only the drift. In between, the carriers dash about in all directions, thousands of times faster.",
        proof: () => solve((x) => sideways(x * 1e21 * (w / 1000) * 1e-4 * CHARGE, B, 1e21, 1e-4, w / 1000) * 1000 - V, 0, 1000),
      });
      return asked(r, {
        question: `The carriers in a ${thing} drift along it at ${v} m/s. It is ${w} mm wide, and a magnetic field of ${B} tesla goes through its face. Which voltage builds up from edge to edge, in millivolts?`,
        right: { value: V, why: `In balance E = v B = ${v} × ${B} = ${num(v * B)} V/m, and over ${w} mm that is ${num(V)} mV.` },
        wrong: [
          { value: v * B, why: "That is the field, in volts per meter. For the voltage you still need the width of the strip.", mistake: "stopped-early", work: [`${v} × ${B} = ${num(v * B)} V/m`] },
          { value: (v / B) * w, why: "You divided by the magnetic field. But a stronger field pushes harder, and more charge must pile up.", mistake: "upside-down", work: [`${v} ÷ ${B} × ${w} = ${num((v / B) * w)}`] },
          { value: V / 1000, why: "This is in volts. In millivolts the number is a thousand times larger.", mistake: "units-mixed", work: [`${v} × ${B} × ${w / 1000} = ${num(V / 1000)} V`] },
        ],
        typed: { unit: "mV", hint: "The charge piles up until its electric field balances the magnetic push. How large is E then, and what is it across the whole width?" },
        solution: [`Charge piles up at the edge until q E = q v B. So E = v B = ${v} × ${B} = ${num(v * B)} V/m.`, `Across ${w} mm that is ${num(v * B)} × ${num(w / 1000)} = ${num(V / 1000)} V, or ${num(V)} mV.`],
        sense: "The number of carriers does not come in here, because their speed is given. It is hidden in the speed.",
        proof: () => sideways(v * 1e21 * (w / 1000) * 1e-4 * CHARGE, B, 1e21, 1e-4, w / 1000) * 1000,
      });
    }
    const [thing, use] = r.pick([["silicon", "in the wheel sensor of a car"], ["gallium arsenide", "in a compass chip"], ["indium arsenide", "in a laboratory probe"], ["silicon", "in the lid switch of a laptop"], ["germanium", "in a school experiment"], ["indium antimonide", "in an electric motor"]] as const);
    const f = r.pick([1, 2, 4, 5, 8]), up = r.int(20, 23), N = f * 10 ** up, t = r.pick([0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), I = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), B = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1]), below = N * 1.6e-19 * t * 1e-3, V = (I * 1e-3 * B) / below, mV = V * 1000;
    if (mV < 0.2 || mV > 400) return null;
    if (level === 2) return asked(r, {
      question: `A slice of ${thing} ${use} is ${num(t)} mm thick and has ${pow(f, up)} electrons in each cubic meter. A current of ${num(I)} mA runs through it in a magnetic field of ${num(B)} tesla. How large is the voltage across it, from edge to edge, in millivolts? (q is 1.6 × 10⁻¹⁹ coulombs.)`,
      right: { value: mV, why: `Current × field is ${num(I * B * 1e-3)}. N q × thickness is ${num(below)}. The first divided by the second is ${num(V)} V, or ${num(mV)} mV.` },
      wrong: [
        { value: mV / 1000, why: "The thickness went in as millimeters. In meters it is a thousand times smaller, and the voltage a thousand times larger.", mistake: "units-mixed", work: [`${num(I * B * 1e-3)} ÷ (${num(N * 1.6e-19)} × ${num(t)}) = ${num(mV / 1e6)} V`] },
        { value: mV * 1000, why: "The milliamperes went in as amperes. That makes the voltage a thousand times too large.", mistake: "units-mixed", work: [`${num(I)} × ${num(B)} ÷ ${br(below)} = ${num(V * 1000)} V`, `that is ${num(mV * 1000)} mV`] },
        { value: 1 / V, why: "The formula turned over. More current must give more voltage, so it stands above the line.", mistake: "upside-down", work: [`${num(below)} ÷ ${br(I * B * 1e-3)} = ${num(1 / V)}`] },
        { value: (I * B) / (N * 1.6e-19), why: "The thickness is left out. In a thinner slice the same current has fewer carriers, so they must go faster.", mistake: "one-part-only", work: [`${num(I * B * 1e-3)} ÷ ${num(N * 1.6e-19)} = ${num((I * B * 1e-3) / (N * 1.6e-19))}`] },
      ],
      typed: { unit: "mV", hint: "Voltage = current × field ÷ (N q × thickness), with everything in amperes, tesla and meters." },
      solution: [`The magnetic push must be balanced: E = v B. And with N carriers in a cubic meter the current sets v. Together: voltage = I B ÷ (N q × thickness).`, `First line in meters and amperes: I = ${num(I / 1000)} A, thickness = ${num(t / 1000)} m.`, `Above: ${num(I / 1000)} × ${num(B)} = ${num(I * B * 1e-3)}.`, `Below: ${pow(f, up)} × 1.6 × 10⁻¹⁹ × ${num(t / 1000)} = ${num(below)}.`, `${num(I * B * 1e-3)} ÷ ${num(below)} = ${num(V)} V, so ${num(mV)} mV.`],
      sense: `In copper, with 8.5 × 10²⁸ electrons in a cubic meter, it would be ${num(8.5e28 / N, 2)} times less. Here it is easy to measure.`,
      proof: () => sideways(I / 1000, B, (N * 1.6e-19) / CHARGE, t / 1000) * 1000,
    });
    const kind = r.pick(["count", "count", "field", "drift"] as const), w = r.pick([1, 2, 3, 4, 5]);
    if (kind === "count") {
      const seen = round(mV, 2), n = (I * 1e-3 * B) / ((seen / 1000) * 1.6e-19 * t * 1e-3) / 1e6, power = Math.floor(Math.log10(n) + 1e-9), value = n / 10 ** power, hole = r.chance(0.5);
      return asked(r, {
        question: `A slice of ${thing} is ${num(t)} mm thick and ${w} mm wide. With ${num(I)} mA in a field of ${num(B)} tesla there are ${num(seen)} mV from edge to edge, and the edge to which the carriers are pushed is ${hole ? "positive" : "negative"}. How many ${hole ? "holes" : "free electrons"} are there in each cubic centimeter, counted in units of 10${raised(power)}? (q is 1.6 × 10⁻¹⁹ coulombs.)`,
        right: { value, why: `N = I B ÷ (voltage × q × thickness) = ${num(n * 1e6)} in a cubic meter. That is ${pow(round(value, 3), power)} in a cubic centimeter.` },
        wrong: [
          { value: value / w, why: "You divided by the width as well. It cancels: a wider strip has slower carriers, but the voltage adds up over more of it.", mistake: "one-part-only", work: [`${num(value)} ÷ ${w} = ${num(value / w)}`] },
          { value: value * 1000, why: `The ${num(I)} mA went in as ${num(I)} A. That makes the number of carriers a thousand times too large.`, mistake: "units-mixed", work: [`${num(I)} × ${num(B)} ÷ ${br((seen / 1000) * 1.6e-19 * t * 1e-3)} = ${num(n * 1e9)} in a cubic meter`] },
          { value: value * 1e6, why: "That is the number in a cubic meter. A cubic centimeter is a millionth of it.", mistake: "units-mixed", work: [`N = ${num(n * 1e6)} in a cubic meter`] },
          { value: 1 / value, why: "The formula turned over. Fewer carriers give more voltage, so N and the voltage stand on opposite sides of the line.", mistake: "upside-down", work: [`1 ÷ ${num(value)} = ${num(1 / value)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "Solve voltage = I B ÷ (N q × thickness) for N. That gives the number in a cubic meter." },
        solution: [`From voltage = I B ÷ (N q × thickness) follows N = I B ÷ (voltage × q × thickness). The width is not needed.`, `Above: ${num(I / 1000)} × ${num(B)} = ${num(I * B * 1e-3)}.`, `Below: ${num(seen / 1000)} × 1.6 × 10⁻¹⁹ × ${num(t / 1000)} = ${num((seen / 1000) * 1.6e-19 * t * 1e-3)}.`, `N = ${num(n * 1e6)} in a cubic meter. A cubic centimeter is a millionth of that, so there are ${num(n)} in it.`, `The sign at the edge says that they are ${hole ? "holes, so the slice is p-type" : "electrons, so the slice is n-type"}.`],
        sense: `The crystal has some 5 × 10²² atoms in a cubic centimeter. So about one atom in ${num(5e22 / n, 1)} has been replaced. That is a usual doping.`,
        proof: () => 10 ** solve((x) => seen - sideways(I / 1000, B, 10 ** x, t / 1000, w / 1000) * 1000, 15, 30) / 1e6 / 10 ** power,
      });
    }
    if (kind === "field") {
      const I2 = r.pick([1, 2, 3, 4, 5, 6, 8].filter((x) => x !== I)), V1 = round(mV, 2), B2 = r.pick([0.03, 0.06, 0.12, 0.15, 0.3, 0.35, 0.6, 0.75, 0.9]), V2 = round((((V1 * B2) / B) * I2) / I, 3), value = ((V2 / V1) * B * I) / I2;
      if (Math.abs(value / B - 1) < 0.1 || V2 < 0.1) return null;
      return asked(r, {
        question: `A magnetic sensor is tested in a known field. With ${num(I)} mA in ${num(B)} tesla it shows ${num(V1)} mV. Then it is held beside a machine. With ${num(I2)} mA it shows ${num(V2)} mV there. How strong is the field of the machine, in tesla?`,
        right: { value, why: `For each mA the sensor gives ${num(V1 / I)} mV in ${num(B)} T and ${num(V2 / I2)} mV at the machine. So the field is ${num(B)} × ${num(V2 / I2)} ÷ ${num(V1 / I)} = ${num(value)} T.` },
        wrong: [
          { value: (B * V2) / V1, why: `You compared only the voltages. But the current is ${I2 > I ? "larger" : "smaller"} now, and it changes the voltage as well.`, mistake: "one-part-only", work: [`${num(B)} × ${num(V2)} ÷ ${num(V1)} = ${num((B * V2) / V1)}`] },
          { value: (((B * V2) / V1) * I2) / I, why: "The currents went in the wrong way around. More current gives more voltage in the same field, so you have to divide by the new one.", mistake: "upside-down", work: [`${num(B)} × ${num(V2)} ÷ ${num(V1)} × ${num(I2)} ÷ ${num(I)} = ${num((((B * V2) / V1) * I2) / I)}`] },
          { value: (((B * V1) / V2) * I2) / I, why: "The whole fraction is upside down. A larger voltage means a stronger field.", mistake: "upside-down", work: [`${num(B)} × ${num(V1)} ÷ ${num(V2)} × ${num(I2)} ÷ ${num(I)} = ${num((((B * V1) / V2) * I2) / I)}`] },
        ],
        typed: { unit: "T", hint: "You need neither the number of carriers nor the thickness. They are the same both times." },
        solution: ["The voltage is I B ÷ (N q × thickness). What stands below belongs to the sensor and does not change.", `So voltage ÷ current goes evenly with the field. In the test it is ${num(V1)} ÷ ${num(I)} = ${num(V1 / I)} mV for each mA.`, `At the machine it is ${num(V2)} ÷ ${num(I2)} = ${num(V2 / I2)} mV for each mA.`, `The field is ${num(B)} × ${num(V2 / I2)} ÷ ${num(V1 / I)} = ${num(value)} T.`],
        sense: "The field of the Earth has 0.00005 T and a strong magnet at its surface about 1 T. This lies between.",
        proof: () => { const n = 10 ** solve((x) => sideways(I / 1000, B, 10 ** x, 1e-4) * 1000 - V1, 15, 30); return solve((b) => sideways(I2 / 1000, b, n, 1e-4) * 1000 - V2, 0, 10); },
      });
    }
    const across = round(mV, 3), v = across / w / B;
    if (v > 5000) return null;
    return asked(r, {
      question: `A slice of ${thing} is ${num(t)} mm thick and ${w} mm wide. It carries ${num(I)} mA. In a field of ${num(B)} tesla the voltage from edge to edge is ${num(across)} mV. How fast do the carriers drift along it, in m/s?`,
      right: { value: v, why: `E = ${num(across)} mV ÷ ${w} mm = ${num(across / w)} V/m, and v = E/B = ${num(v)} m/s.` },
      wrong: [
        { value: across / t / B, why: "You divided by the thickness. The voltage is taken across the width.", mistake: "one-part-only", work: [`${num(across)} ÷ ${num(t)} = ${num(across / t)} V/m`, `${num(across / t)} ÷ ${num(B)} = ${num(across / t / B)}`] },
        { value: (across / w) * B, why: "You multiplied by the field. A stronger field makes more voltage at the same speed, so it must be divided out.", mistake: "upside-down", work: [`${num(across / w)} × ${num(B)} = ${num((across / w) * B)}`] },
        { value: across / w, why: "That is the sideways electric field in V/m. In balance it is v B, so divide by B.", mistake: "stopped-early", work: [`${num(across)} ÷ ${w} = ${num(across / w)} V/m`] },
      ],
      typed: { unit: "m/s", hint: "Not every number is needed. In balance E = v B, whatever the current and the thickness are." },
      solution: [`Which numbers matter? In balance q E = q v B, so v = E ÷ B. Neither the current nor the thickness is in it.`, `E is the voltage divided by the width: ${num(across)} mV ÷ ${w} mm = ${num(across / w)} V/m.`, `v = ${num(across / w)} ÷ ${num(B)} = ${num(v)} m/s.`, "The current and the thickness would then tell you how many carriers there are."],
      sense: "In a copper wire the drift is usually less than a millimeter in a second. Here there are far fewer carriers, so they must go much faster.",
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
  spot: "A p side and an n side touch and nothing else happens: how high the hill of voltage is, how rare a carrier is on the other side, and whether the hill can drive a current.",
  teach: [
    "Open a bottle of perfume in a corner, and the smell spreads through the room until it is the same everywhere. Holes would like to do that as well: many on the p side, few on the n side. But they carry charge. Each one that crosses leaves a minus behind and brings a plus over, and so it makes the way harder for the next.",
    "So a hill grows until it is just high enough. How high? Think of the air. Going up a mountain, the air gets thinner by the same factor for each further kilometer. On our hill the holes get ten times rarer for each further 0.0595 volts, at room temperature. A thousand times rarer needs three such steps, a million times rarer six.",
    "The doping tells how rare they have to be. With 10¹⁷ holes on one side and 10⁵ on the other, that is 12 factors of ten, so 12 × 0.0595 = 0.71 volts. And because electrons times holes is the same on both sides, the very same hill fits the electrons.",
    "The hill is no store of energy. Some holes climb it and just as many roll down. If you close the loop with a wire, there are steps at its ends too, and all of them add up to zero, as on every walk that ends where it began.",
  ],
  see: {
    demo: { plot: "chargehill" },
    guess: "The hill here is 0.7 volts high. The voltage slider lowers it. If you lower it by 0.06 volts, how many times as many holes get up? And if you lower it by 0.12, twice as many as that, or ten times as many as that?",
    saw: "With 0.06 it is about 10 times as many, with 0.12 about 104. Each 0.06 volts are one factor of ten, upward and downward. The number that rolls down stays at 1.",
  },
  plan: [
    "Find how many times rarer the carrier is on the other side.",
    "Count the factors of ten in that number.",
    "Each costs 0.0595 V at 300 K. At another temperature it is 2.303 × k T/q.",
    "If the doping is given: the common kind equals the doping, the rare kind is the product divided by it.",
    "If a wire closes the loop: in the dark, at one temperature, all the steps cancel.",
  ],
  say: {
    ask: "There are 0.7 volts inside every silicon diode. Why can you not run a lamp from it?",
    points: ["The hill is there because it stops the flow", "As many charges climb it as roll down", "Where the wires touch the crystal there are steps too", "Around the whole loop the steps add up to zero, or it would give energy for nothing"],
    model: "The hill is no battery. It grew just high enough to stop the flow, and now as many charges climb it as roll down. If I connect a wire, there are steps of voltage where the metal touches the crystal, and around the whole loop all steps add up to zero. It has to be so. Nothing in the diode is used up, so a glowing lamp would get its energy out of nothing.",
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
          question: `Inside a diode there is a hill of ${V} volts. ${who} joins its two ends by a wire through ${what} and leaves everything ${where}, at one temperature. What happens?`,
          right: { text: "Nothing, no current flows", value: 0, why: "Where the wire touches the crystal there are steps of voltage too. All steps around the loop add up to zero." },
          wrong: [
            { text: `A steady current flows, driven by the ${V} volts`, value: 1, why: "Then the diode would give energy day after day, and nothing in it would be used up. That cannot be.", mistake: "hill-is-battery" },
            { text: "A current flows until the hill is used up", value: 2, why: "The hill is no store that runs empty. It is just as high as it must be so that nothing flows on the whole.", mistake: "hill-is-battery" },
          ],
          solution: ["The hill grew until as many charges climb it as roll down. It is there because it stops the flow.", "The metal of the wire and the crystal also exchange charges where they touch, so there are steps at both ends.", "Go once around the loop and add all the steps. You are back where you began, so the sum is zero, and nothing drives a current."],
          sense: "You can keep a diode in a closed loop for years, and it neither runs down nor gets warm.",
          proof: () => { const at = [0, V, 0.31, 0.12]; let sum = 0; for (let i = 0; i < 4; i++) sum += at[(i + 1) % 4] - at[i]; return Math.abs(sum) < 1e-12 ? 0 : 1; },
        };
      }
      if (ask === "traffic") {
        const n = r.pick([200, 500, 800, 1200, 3000, 5000]), k = r.pick([6, 9, 12]);
        return {
          question: `A junction lies in the dark, with no battery, at one temperature. Holes are ${RARE[k]} times rarer on the n side. Each second ${num(n)} of them come to the edge there and roll down to the p side. How many climb up from the p side in the same time?`,
          right: { text: `Also ${num(n)}`, value: n, why: "In balance the two streams are equal. If they were not, charge would pile up and change the hill." },
          wrong: [
            { text: "None, for the hill is far too high for them", value: 0.5, why: "It is far too high for nearly all of them. But there are so many that a lucky few do get up.", mistake: "only-the-average" },
            { text: `${capital(RARE[k])} times as many, since there are so many more of them`, value: n * 10 ** k, why: "There are that many more on the p side. But only that small a share can climb, and the two cancel.", mistake: "one-part-only" },
          ],
          solution: ["Nothing drives a current here, so on the whole nothing flows.", `So as many must climb as roll down: ${num(n)} each second.`, `It fits together: ${RARE[k]} times as many holes are on the p side, and of these only one in ${RARE[k]} has enough energy.`],
          sense: "Balance is not rest. There is traffic all the time, equally much both ways.",
          proof: () => { const V = climb(10 ** k, KT); return round(n * 10 ** k * Math.exp(-V / KT), 2) / 1; },
        };
      }
      const k = r.int(2, 15), V = k * TEN, times = 10 ** k;
      if (ask === "more") {
        const a = r.pick([1, 2, 3, 4]), b = r.int(0, 3), sum = a + b;
        return asked(r, {
          question: `Two junctions are made of the same crystal, at room temperature. The second one has ${num(10 ** a)} times as many donors${b ? ` and ${num(10 ** b)} times as many acceptors` : " and equally many acceptors"}. By how many volts is its hill higher? Each factor of ten counts 0.0595 volts.`,
          right: { value: sum * TEN, why: `${b ? "Together these make" : `${num(10 ** a)} times is`} ${a + b === 1 ? "one factor" : `${a + b} factors`} of ten, so ${sum} × 0.0595 = ${num(sum * TEN)} V.` },
          wrong: [
            { value: 10 ** a * TEN, why: "You let the hill grow with the number itself. Only the factors of ten in it count.", mistake: "grows-evenly", work: [`${num(10 ** a)} × 0.0595 = ${num(10 ** a * TEN)}`] },
            ...(b ? [{ value: a * TEN, why: "The acceptors are left out. More of them make more holes on the p side, and the hill has to be higher again.", mistake: "one-part-only", work: [`${a} × 0.0595 = ${num(a * TEN)}`] }, { value: a * b * TEN, why: "The factors of ten are added, not multiplied, for the two factors multiply each other.", mistake: "counts-twice", work: [`${a} × ${b} × 0.0595 = ${num(a * b * TEN)}`] }] : [{ value: 2 * a * TEN, why: "You counted the donors twice. The holes on the n side become rarer by the factor, and that is all.", mistake: "counts-twice", work: [`2 × ${a} × 0.0595 = ${num(2 * a * TEN)}`] }]),
            { value: sum * 0.0259, why: "0.0259 volts is k T/q. A factor of ten needs 2.303 times as much.", mistake: "one-part-only", work: [`${sum} × 0.0259 = ${num(sum * 0.0259)}`] },
          ],
          typed: { unit: "V", hint: "How many times rarer do the holes on the n side become, and how many times more are on the p side?" },
          solution: [`${num(10 ** a)} times as many donors make the holes on the n side ${num(10 ** a)} times rarer, for the product stays.`, b ? `${num(10 ** b)} times as many acceptors make them ${num(10 ** b)} times more common on the p side.` : "On the p side nothing has changed.", `Together that is ${sum === 1 ? "one more factor" : `${sum} more factors`} of ten, so the hill is ${sum} × 0.0595 = ${num(sum * TEN)} V higher.`],
          sense: "A huge change in the doping changes the hill only a little. That is why nearly all silicon junctions have between 0.6 and 0.9 volts.",
          proof: () => climb(10 ** (6 + a + b), KT) - climb(1e6, KT),
        });
      }
      const word = RARE[k] ?? `10${raised(k)}`;
      if (ask === "ratio") {
        const h = round(V, 3);
        if (k > 9) return null;
        return asked(r, {
          question: `At room temperature the hill between two parts of a crystal is ${num(h)} volts high. Each factor of ten needs 0.0595 volts. How many times rarer are the ${kind} on the far side?`,
          right: { value: times, why: `${num(h)} ÷ 0.0595 = ${k}, so there are ${k} factors of ten: 10${raised(k)}.` },
          wrong: [
            { value: 10 * k, why: "You took ten for each step and added them up. They multiply: ten times ten times ten, and so on.", mistake: "grows-evenly", work: [`${k} × 10 = ${10 * k}`] },
            { value: k, why: "That is the number of factors of ten. Each of them multiplies by ten.", mistake: "stopped-early", work: [`${num(h)} ÷ 0.0595 = ${k}`] },
            { value: 10 ** (k - 1), why: "One factor of ten got lost in counting. At a height of zero they are equally common, and the first step already makes them ten times rarer.", mistake: "one-part-only" },
          ],
          typed: { unit: "times", hint: "How many steps of 0.0595 volts are there in the hill? Each one multiplies by ten." },
          solution: [`${num(h)} ÷ 0.0595 = ${k} steps.`, `Each step makes them ten times rarer, so all together 10${raised(k)}${times < 1e6 ? ` = ${num(times)}` : ""} times.`],
          sense: "This is Boltzmann's law with the height in the exponent, just as in thin mountain air.",
          proof: () => round(1 / lowered(-k * TEN, TEN / Math.LN10), 6),
        });
      }
      return asked(r, {
        question: `In a junction at room temperature ${kind} are ${word} times rarer on the ${away} side than on the ${home} side. Each factor of ten needs 0.0595 volts. How high is the hill?`,
        right: { value: V, why: `${RARE[k] ? `${capital(word)} is 10${raised(k)}, so` : "There are"} ${k} factors of ten: ${k} × 0.0595 = ${num(V)} V.` },
        wrong: [
          { value: 10 * k * TEN, why: "You counted ten for each factor of ten. Each one counts only once.", mistake: "grows-evenly", work: [`${10 * k} × 0.0595 = ${num(10 * k * TEN)}`] },
          { value: k * 0.0259, why: "0.0259 volts is k T/q. That makes them only 2.7 times rarer. For ten times it takes 0.0595.", mistake: "one-part-only", work: [`${k} × 0.0259 = ${num(k * 0.0259)}`] },
          { value: TEN / k, why: "You divided. But the rarer they are, the higher the hill must be.", mistake: "upside-down", work: [`0.0595 ÷ ${k} = ${num(TEN / k)}`] },
          { value: (k + 1) * TEN, why: "You counted the digits of the number. A 1 with zeros has one digit more than factors of ten.", mistake: "counts-twice", work: [`${k + 1} × 0.0595 = ${num((k + 1) * TEN)}`] },
        ],
        typed: { unit: "V", hint: `How many times do you have to multiply by ten to get ${RARE[k] ? word : "this number"}?` },
        solution: [`${RARE[k] ? `${capital(word)} is a 1 with ${k} zeros` : `10${raised(k)} is a 1 with ${k} zeros`}, so there are ${k} factors of ten.`, `Each needs 0.0595 V, and the steps lie on top of each other: ${k} × 0.0595 = ${num(V)} V.`],
        sense: V > 0.8 ? "That is a lot, but both sides of a junction in silicon can be doped so strongly that it gets this high." : V > 0.5 ? "This is the usual height in silicon, a good half volt." : "That is lower than in a usual silicon junction, which has 0.6 to 0.8 volts.",
        proof: () => climb(times, TEN / Math.LN10),
      });
    }
    const [crystal, front, power] = r.pick([["silicon", 1, 10], ["silicon", 1, 10], ["germanium", 2, 13], ["gallium arsenide", 2, 6]] as const), fa = r.pick([1, 2, 5]), fd = r.pick([1, 2, 5]), low = crystal === "germanium" ? 15 : 14, a = r.int(low, 18), d = r.int(low, 18);
    const NA = fa * 10 ** a, ND = fd * 10 ** d, square = (front * 10 ** power) ** 2, rare = square / ND, ratio = NA / rare, k = Math.log10(ratio), V = k * TEN;
    if (V > { silicon: 1, germanium: 0.62, "gallium arsenide": 1.35 }[crystal]) return null;
    if (level === 2) return asked(r, {
      question: `A junction in ${crystal} at room temperature has ${pow(fa, a)} acceptors in each cubic centimeter of the p side and ${pow(fd, d)} donors in each cubic centimeter of the n side. In the pure crystal there would be ${pow(front, power)} electrons and as many holes. Each factor of ten counts 0.0595 volts. How high is the hill?`,
      right: { value: V, why: `On the n side there are ${pow(front * front, 2 * power)} ÷ ${par(fd, d)} = ${num(rare)} holes, on the p side ${pow(fa, a)}. The ratio ${num(ratio)} is 10 to the power ${num(k)}, and ${num(k)} × 0.0595 = ${num(V)} V.` },
      wrong: [
        { value: Math.log10(NA / (front * 10 ** power)) * TEN, why: "You compared the p side with the pure crystal. On the n side there are far fewer holes than that, because of the donors.", mistake: "others-stay", work: [`${pow(fa, a)} ÷ ${par(front, power)} = ${num(NA / (front * 10 ** power))}`, `× 0.0595 for each factor of ten: ${num(Math.log10(NA / (front * 10 ** power)) * TEN)} V`] },
        { value: k * 0.0259, why: "0.0259 volts is k T/q, for a factor of 2.718. A factor of ten needs 0.0595.", mistake: "one-part-only", work: [`${num(k)} × 0.0259 = ${num(k * 0.0259)} V`] },
        { value: (Math.log10(NA) + Math.log10(ND)) * TEN, why: "You used the two dopings alone. The product in the pure crystal has to be divided out, or there would be a hill between two pure pieces.", mistake: "one-part-only", work: [`${num(Math.log10(NA))} + ${num(Math.log10(ND))} = ${num(Math.log10(NA) + Math.log10(ND))} factors of ten`] },
        { value: Math.log10((NA * ND) / Math.sqrt(square)) * TEN, why: "You divided by the number in the pure crystal only once. The product of electrons and holes has it squared.", mistake: "counts-twice", work: [`${num(Math.log10((NA * ND) / Math.sqrt(square)))} × 0.0595 = ${num(Math.log10((NA * ND) / Math.sqrt(square)) * TEN)} V`] },
      ],
      typed: { unit: "V", hint: "How many holes are there on the p side, and how many are left on the n side? Then count the factors of ten between them." },
      solution: [`On the p side there is about one hole for each acceptor: ${pow(fa, a)}.`, `On the n side the electrons are about ${pow(fd, d)}, one from each donor. The product is ${pow(front * front, 2 * power)}, so the holes there are ${num(rare)}.`, `They are ${num(ratio)} times rarer than on the p side. That is 10 to the power ${num(k)}.`, `${num(k)} × 0.0595 = ${num(V)} V.`],
      sense: crystal === "germanium" ? "In germanium pairs are made more easily, so the rare kind is less rare and the hill is lower than in silicon." : crystal === "silicon" ? "Silicon junctions have between half a volt and one volt, and always less than the gap of 1.1." : "The wider gap makes the rare kind extremely rare, so the hill is higher than in silicon. (Far less than one in a cubic centimeter means that you find one there only now and then.)",
      proof: () => climb((NA * ND) / square, TEN / Math.LN10),
    });
    if (r.chance(0.6)) {
      const C = r.pick([-73, -23, 0, 50, 77, 100, 127, 150]), T = C + 273, n = r.int(4, 14), each = Math.LN10 * K_EV * T, value = n * each;
      return asked(r, {
        question: `A junction is kept at ${num(C)} °C, which is ${T} K. There the ${kind} are 10${raised(n)} times rarer on the ${away} side than on the ${home} side. How high is the hill? (k is 8.617 × 10⁻⁵ eV for each kelvin, and e^(2.303) = 10.)`,
        right: { value, why: `At ${T} K a factor of ten needs 2.303 × ${num(K_EV * T)} = ${num(each)} V, and there are ${n} of them: ${num(value)} V.` },
        wrong: [
          { value: n * TEN, why: "0.0595 volts belong to 300 K. The step for a factor of ten grows with the temperature.", mistake: "one-part-only", work: [`${n} × 0.0595 = ${num(n * TEN)} V`] },
          { value: n * K_EV * T, why: "That is k T/q for each step, and it makes a factor of e. A factor of ten needs 2.303 times as much.", mistake: "stopped-early", work: [`${n} × ${num(K_EV * T)} = ${num(n * K_EV * T)} V`] },
          ...(C > 0 ? [{ value: n * Math.LN10 * K_EV * C, why: "Degrees Celsius went into k T. Boltzmann's law counts from absolute zero, in kelvins.", mistake: "units-mixed", work: [`2.303 × 8.617 × 10⁻⁵ × ${C} = ${num(Math.LN10 * K_EV * C)}`, `× ${n} = ${num(n * Math.LN10 * K_EV * C)} V`] }] : []),
          { value: (n * TEN * 300) / T, why: "You scaled it the wrong way. Warm charges climb more easily, so the hill must be higher for the same ratio.", mistake: "upside-down", work: [`${n} × 0.0595 × 300 ÷ ${T} = ${num((n * TEN * 300) / T)} V`] },
        ],
        typed: { unit: "V", hint: "How much hill makes them ten times rarer at this temperature? The exponent q V/(k T) must be 2.303." },
        solution: [`Rarer by e^(−q V/(k T)). For a factor of ten the exponent must be 2.303.`, `k T is 8.617 × 10⁻⁵ × ${T} = ${num(K_EV * T, 4)} eV, so k T/q is ${num(K_EV * T, 4)} V.`, `Each factor of ten needs 2.303 × ${num(K_EV * T, 4)} = ${num(each, 4)} V.`, `${n} factors: ${n} × ${num(each, 4)} = ${num(value)} V.`],
        sense: "In a real junction the ratio itself also shrinks when it gets warmer, since heat makes more of the rare kind. In the end the hill gets lower with warmth.",
        proof: () => climb(10 ** n, K_EV * T),
      });
    }
    // How thick the layer without free charges really is, in thousandths of a millimeter: √(2 ε V/q × (1/acceptors + 1/donors)), with ε = 11.7 × 8.854 × 10⁻¹².
    const wide = round(Math.sqrt(((2 * 11.7 * 8.854e-12 * V) / CHARGE) * (1 / (NA * 1e6) + 1 / (ND * 1e6))) * 1e6, 1), value = V / wide;
    if (crystal !== "silicon") return null;
    return asked(r, {
      question: `A silicon junction at room temperature has ${pow(fa, a)} acceptors in each cubic centimeter on the p side and ${pow(fd, d)} donors on the n side. Its hill rises over a layer only ${num(wide)} ${wide === 1 ? "thousandth" : "thousandths"} of a millimeter thick. How strong is the electric field there on average, in millions of volts per meter? (Pure silicon has 10¹⁰ of each kind, and a factor of ten counts 0.0595 V.)`,
      right: { value, why: `The hill is ${num(k)} × 0.0595 = ${num(V)} V high. Over ${num(wide)} ${wide === 1 ? "millionth" : "millionths"} of a meter that makes ${num(value)} million V/m.` },
      wrong: [
        { value: V, why: "That is the height of the hill in volts. The field is how much of it there is for each meter.", mistake: "stopped-early", work: [`${num(k)} × 0.0595 = ${num(V)} V`] },
        { value: V * wide, why: "You multiplied by the thickness. The thinner the layer, the steeper the hill and the stronger the field.", mistake: "upside-down", work: [`${num(V)} × ${num(wide)} = ${num(V * wide)}`] },
        { value: value / 1000, why: "A thousandth of a millimeter is a millionth of a meter. Three places got lost.", mistake: "units-mixed", work: [`${num(V)} ÷ (${num(wide)} × 10⁻³) = ${num((V / wide) * 1000)} V/m`] },
        { value: (Math.log10(NA / 1e10) * TEN) / wide, why: "The hill came out too low. You compared the p side with pure silicon and not with the n side, where holes are far rarer.", mistake: "others-stay", work: [`${num(Math.log10(NA / 1e10))} × 0.0595 = ${num(Math.log10(NA / 1e10) * TEN)} V`] },
      ],
      typed: { unit: "million V/m", hint: "First the height of the hill from the two dopings. Then divide by the thickness in meters." },
      solution: [`Holes on the n side: 10²⁰ ÷ ${par(fd, d)} = ${num(rare)}. On the p side: ${pow(fa, a)}.`, `The ratio is ${num(ratio)}, or 10 to the power ${num(k)}. So the hill is ${num(k)} × 0.0595 = ${num(V)} V.`, `The layer is ${num(wide)} × 10⁻⁶ m thick.`, `Field = ${num(V)} ÷ (${num(wide)} × 10⁻⁶) = ${num(value)} million V/m.`],
      sense: value > 3.3 ? "In air sparks fly at 3 million volts per meter. In here the field is stronger still, though less than a volt is behind it." : value > 0.9 ? "In air sparks fly at 3 million volts per meter. In here the field is of that kind of size, though less than a volt is behind it. It is the thin layer that does it." : "In air sparks fly at 3 million volts per meter. This is less, but it is a lot for something with less than a volt behind it. It is the thin layer that does it.",
      proof: () => climb((NA * ND) / 1e20, TEN / Math.LN10) / (wide * 1e-6) / 1e6,
    });
  },
};

const diode: Idea = {
  id: "diode", name: "Climbers minus rollers",
  spot: "A voltage lies across a junction, or light falls on it. You are asked for the current, for how it changes, or for the voltage that goes with it.",
  teach: [
    "Imagine a fence between two fields. On the left stands a huge crowd, and now and then somebody manages to climb over. On the right only a few stand, but on their side there is a slide, and whoever comes to it is on the left at once. Left alone, as many climb as slide. Call this number I₀.",
    "Now lower the fence a little. The slide works as before, for whoever comes to it goes down, however long it is. But among the crowd many more can climb now. Every 0.06 volts less make ten times as many climbers. So with 0.06 volts there are 10 climbers and 1 slider for each one before, and 9 I₀ are left over. With 0.12 volts it is 100 − 1 = 99.",
    "Make the fence higher, and the climbers die out: a tenth, a hundredth. The sliders go on. So the current turns around, but it can never be more than I₀, however high the fence gets.",
    "That is the whole formula: I = I₀ (e^(q V/(k T)) − 1). The power of e counts the climbers, the −1 the sliders. Light adds pairs of its own, and the hill sorts them the way of the sliders. If no wire is connected, the voltage grows until the extra climbers make up for them.",
  ],
  see: {
    demo: { plot: "diode" },
    guess: "Look at the curve at 300 K. It seems to be zero up to nearly 0.6 volts and then shoots up. Is there really a point where it switches on? Now set the temperature to 350 K. Will the curve move to the left or to the right?",
    saw: "There is no such point. The curve grows tenfold for each 0.06 volts all the time, and only on this scale it looks like a corner. At 350 K it shoots up earlier, at about 0.5 volts. For warmth raises I₀ very much, as it makes more pairs.",
  },
  plan: [
    "Is plus on the p side? Then V is positive, the hill is lower, and the climbers grow.",
    "Climbers: e^(q V/(k T)), or ten times for each 0.06 V at room temperature.",
    "Take away the rollers: minus 1.",
    "Multiply by I₀.",
    "If the current is given, add the 1 back first, then ask for the exponent.",
  ],
  say: {
    ask: "Why does a diode let current through one way and hardly any the other way?",
    points: ["Two streams cross the junction, climbers and rollers", "A battery one way lowers the hill, and the climbers grow tenfold for each 0.06 volts", "The other way the hill is higher and the climbers die out", "The rollers do not care about the height, and they are few"],
    model: "Charges cross the junction in two streams. Some climb the hill and others roll down. If the battery lowers the hill, many more can climb, ten times as many for each 0.06 volts, so the current grows enormously. If the battery is turned around, the hill gets higher and hardly any climb. Then only the rollers are left. They are few, and a higher hill does not make them more.",
  },
  step: "Climbers and rollers",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: how many have enough energy for a climb" },
  make: (r, level): Made | null => {
    const thing = r.pick(["A silicon diode", "A small diode in a radio", "A diode on a circuit board", "A diode in a phone charger", "A diode in a garden lamp"]);
    if (level === 1) {
      const kind = r.pick(["climbers", "climbers", "steps", "steps", "back"] as const), I0 = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 4, 5, 8, 10]);
      if (kind === "climbers") {
        const c = r.pick([2, 3, 4, 5, 6, 8, 12, 20]), value = (c - 1) * I0;
        return asked(r, {
          question: `Without a battery ${num(I0)} nA of holes climb the hill of a junction, and just as many roll down. Now a battery lowers the hill, so that ${c === 2 ? "twice" : `${c} times`} as many get up. How large is the current?`,
          right: { value, why: `${num(c * I0)} nA climb now, and ${num(I0)} nA still roll down. What is left over is ${num(value)} nA.` },
          wrong: [
            { value: c * I0, why: "Those are the climbers alone. The rollers still come down on the other side, as many as before.", mistake: "one-part-only", work: [`${c} × ${num(I0)} = ${num(c * I0)} nA`] },
            { value: (c + 1) * I0, why: "You added the rollers. But they go the other way, so they have to be taken away.", mistake: "lost-direction", work: [`${num(c * I0)} + ${num(I0)} = ${num((c + 1) * I0)} nA`] },
            { value: I0, why: "That is only what rolls down. The climbers are now more than that, and it is the difference that flows.", mistake: "one-part-only" },
            { value: (c - 1 / c) * I0, why: "You let the rollers become fewer by the same factor. A lower hill does not change them. Whoever comes to the edge rolls down.", mistake: "lost-direction", work: [`${num(c * I0)} − ${num(I0 / c)} = ${num((c - 1 / c) * I0)} nA`] },
          ],
          typed: { unit: "nA", hint: "Two streams, one up and one down. Which of them has changed?" },
          solution: [`Climbers: ${c} × ${num(I0)} = ${num(c * I0)} nA.`, `Rollers: still ${num(I0)} nA, for they roll down however high the hill is.`, `They go opposite ways, so the current is ${num(c * I0)} − ${num(I0)} = ${num(value)} nA.`],
          sense: "With 1 instead of the factor there must be no current at all, and 1 − 1 is indeed zero.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (c * I0) / 1000 - I0 / 1000; return sum; },
        });
      }
      if (kind === "back") {
        const n = r.pick([1, 2]), size = 1 - 10 ** -n, value = size * I0;
        return asked(r, {
          question: `The two streams in a junction are ${num(I0)} nA each when no battery is connected. Now a battery is put on the hard way, ${n === 1 ? "0.06" : "0.12"} volts with plus on the n side. At room temperature each 0.06 volts change the number of climbers by a factor of ten. How large is the current that flows backward?`,
          right: { value, why: `The climbers fall to ${num(I0 * 10 ** -n)} nA, and ${num(I0)} nA roll down. So ${num(value)} nA are left over, backward.` },
          wrong: [
            { value: (10 ** n - 1) * I0, why: "That would flow the easy way, with plus on the p side. Here the hill gets higher, not lower.", mistake: "lost-direction", work: [`(${10 ** n} − 1) × ${num(I0)} = ${num((10 ** n - 1) * I0)} nA`] },
            { value: 10 ** n * I0, why: "You let the rollers grow tenfold. They do not depend on the height of the hill, so they can never be more than before.", mistake: "lost-direction", work: [`${10 ** n} × ${num(I0)} = ${num(10 ** n * I0)} nA`] },
            { value: 10 ** -n * I0, why: "Those are the climbers that are left. The current is what the rollers bring beyond that.", mistake: "one-part-only", work: [`${num(I0)} ÷ ${10 ** n} = ${num(I0 * 10 ** -n)} nA`] },
          ],
          typed: { unit: "nA", hint: "Does the hill get higher or lower? And which of the two streams notices it?" },
          solution: [`With plus on the n side the hill gets higher. Of the climbers only 1 in ${10 ** n} gets up now: ${num(I0 * 10 ** -n)} nA.`, `The rollers are still ${num(I0)} nA.`, `So ${num(I0)} − ${num(I0 * 10 ** -n)} = ${num(value)} nA flow backward.`],
          sense: `However large the voltage gets, it can never be more than ${num(I0)} nA this way, until the junction breaks through.`,
          proof: () => (1 - lowered(-n * TEN, TEN / Math.LN10)) * I0,
        });
      }
      const V1 = r.pick([0.3, 0.36, 0.42, 0.48, 0.54, 0.6]), n = r.pick([1, 2, 3]), up = r.chance(0.65), I = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 2, 3, 5]), V2 = V1 + (up ? 1 : -1) * 0.06 * n, value = up ? I * 10 ** n : I / 10 ** n;
      if (V2 < 0.2 || V2 > 0.7 || value > 500) return null;
      return asked(r, {
        question: `${thing} carries ${num(I)} mA at ${num(V1)} volts, the easy way. At room temperature each 0.06 volts make a factor of ten. What does it carry at ${num(V2)} volts?`,
        right: { value, why: `${num(0.06 * n)} volts ${up ? "more" : "less"} ${n === 1 ? "is one step" : `are ${n} steps`} of 0.06. So the current is ${num(10 ** n)} times ${up ? "larger" : "smaller"}: ${num(value)} mA.` },
        wrong: [
          { value: (I * V2) / V1, why: "You let the current grow evenly with the voltage, as in a plain wire. Here every step multiplies it.", mistake: "grows-evenly", work: [`${num(I)} × ${num(V2)} ÷ ${num(V1)} = ${num((I * V2) / V1)} mA`] },
          { value: up ? I * 10 * n : I / (10 * n), why: `The factors of ten were added. ${n} steps are ${Array(n).fill("10").join(" × ")} = ${num(10 ** n)}.`, mistake: "grows-evenly", work: [`${n} × 10 = ${10 * n}`] },
          { value: up ? I * 10 ** (n + 1) : I / 10 ** (n + 1), why: `You counted one step too many: the marks at both ends and not the steps between them. It is ${num(0.06 * n)} ÷ 0.06 = ${n}.`, mistake: "counts-twice", work: [`${n + 1} steps: ${num(10 ** (n + 1))} times`] },
          { value: up ? I / 10 ** n : I * 10 ** n, why: `The factor went in the wrong way around. With ${up ? "more" : "less"} voltage the hill is ${up ? "lower" : "higher"}, so ${up ? "more" : "fewer"} get up.`, mistake: "lost-direction", work: [`${num(I)} ${up ? "÷" : "×"} ${num(10 ** n)} = ${num(up ? I / 10 ** n : I * 10 ** n)} mA`] },
        ],
        typed: { unit: "mA", hint: "How many steps of 0.06 volts are there between the two? Each multiplies or divides by ten." },
        solution: [`From ${num(V1)} to ${num(V2)} volts it is ${n === 1 ? "one step" : `${n} steps`} of 0.06 volts ${up ? "up" : "down"}.`, `Each step ${up ? "brings ten times as many climbers" : "leaves a tenth of the climbers"}. The rollers are too few to matter at such a current.`, `${num(I)} ${up ? "×" : "÷"} ${num(10 ** n)} = ${num(value)} mA.`],
        sense: "So a diode in use always has nearly the same voltage, whatever the current. Even a thousand times the current changes it by less than 0.2 volts.",
        proof: () => I * lowered(V2 - V1, 0.06 / Math.LN10),
      });
    }
    if (level === 2) {
      const easy = r.chance(0.7), V = easy ? r.pick([0.02, 0.03, 0.04, 0.05, 0.07, 0.08, 0.09, 0.1, 0.11, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2]) : r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]), x = V / KT, up = Math.exp(easy ? x : -x), ratio = Math.abs(up - 1), plain = r.chance(0.4), I0 = plain ? 1 : r.pick([0.2, 0.5, 2, 3, 4, 5, 8, 12, 20]), value = ratio * I0, power = easy ? num(x, 4) : `−${num(x, 4)}`;
      return asked(r, {
        question: `${thing} is at room temperature, where k T/q is 0.0259 volts. ${plain ? "" : `Its backward current I₀ is ${num(I0)} nA. `}You put ${num(V)} volts on it, with plus on the ${easy ? "p" : "n"} side. ${plain ? `The current ${easy ? "" : "runs backward and "}is how many times I₀?` : `How large is the current${easy ? "" : " that runs backward"}?`}`,
        right: { value, why: `q V/(k T) = ${easy ? "" : "−"}${num(V)} ÷ 0.0259 = ${power}. The climbers are e^(${power}) = ${num(up)} times I₀, and one I₀ rolls down. That leaves ${num(ratio)}${plain ? "" : ` × ${num(I0)} = ${num(value)} nA`}.` },
        wrong: [
          { value: up * I0, why: "Those are the climbers alone. One I₀ always rolls down on the other side.", mistake: "one-part-only", work: [`e^(${power}) = ${num(up)}${plain ? "" : `, times ${num(I0)} is ${num(up * I0)} nA`}`] },
          { value: x * I0, why: "That is only the exponent. The current does not go evenly with the voltage, it goes with the power of e.", mistake: "grows-evenly", work: [`${num(V)} ÷ 0.0259 = ${num(x)}`] },
          { value: Math.abs(Math.exp(easy ? -x : x) - 1) * I0, why: `That is for the battery turned around. With plus on the ${easy ? "p" : "n"} side the hill gets ${easy ? "lower" : "higher"}.`, mistake: "lost-direction", work: [`e^(${easy ? "−" : ""}${num(x)}) = ${num(Math.exp(easy ? -x : x))}`] },
          { value: (up + 1) * I0, why: "The rollers were added. They go against the climbers, so take them away.", mistake: "lost-direction", work: [`${num(up)} + 1 = ${num(up + 1)}`] },
        ],
        typed: { unit: plain ? "times" : "nA", hint: "Work out e to the power q V/(k T). That is how many climb for each one that rolls down." },
        solution: [`Plus on the ${easy ? "p" : "n"} side: the hill gets ${easy ? "lower" : "higher"}, so the exponent is ${easy ? "positive" : "negative"}.`, `q V/(k T) = ${num(V)} ÷ 0.0259 = ${num(x, 4)}.`, `Climbers: e^(${power}) = ${num(up, 4)} times I₀. Rollers: I₀, as always.`, easy ? `${num(up, 4)} − 1 = ${num(ratio, 4)}${plain ? " times I₀." : `, and ${num(ratio, 4)} × ${num(I0)} = ${num(value, 4)} nA.`}` : `1 − ${num(up, 4)} = ${num(ratio, 4)}, so ${num(ratio, 4)}${plain ? " times I₀ runs backward." : ` × ${num(I0)} = ${num(value, 4)} nA run backward.`}`],
        sense: easy ? `In steps of 0.06 volts this is ${num(V / TEN, 2)} factors of ten. It fits.` : "Backward it can never be more than I₀. It is less, so that fits.",
        proof: () => Math.abs(lowered(easy ? V : -V, KT) - 1) * I0,
      });
    }
    const story = r.pick(["need", "need", "cell", "cell", "warm"] as const);
    if (story === "need") {
      const pw = r.int(6, 13), f = r.pick([1, 2, 4, 5, 8]), mA = r.pick([0.1, 0.5, 1, 2, 5, 10, 20, 50, 100]), I0 = f * 10 ** -pw, times = (mA * 1e-3) / I0, V = KT * Math.log(times + 1);
      if (V < 0.2 || V > 0.85) return null;
      return asked(r, {
        question: `A diode at room temperature has I₀ = ${pow(f, -pw)} amperes. Which voltage, the easy way, lets ${num(mA)} mA through? (k T/q is 0.0259 volts.)`,
        right: { value: V, why: `The current is ${num(times)} times I₀. e to the power ${num(Math.log(times + 1))} gives that, and ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.` },
        wrong: [
          { value: KT * Math.log10(times), why: "You counted the factors of ten and gave each one 0.0259 volts. That is the step for a factor of e. A factor of ten needs 0.0595.", mistake: "one-part-only", work: [`${num(Math.log10(times))} × 0.0259 = ${num(KT * Math.log10(times))} V`] },
          { value: KT * Math.log(mA / I0), why: "The milliamperes went in as amperes, so the ratio is a thousand times too large. That costs three steps of 0.06 volts.", mistake: "units-mixed", work: [`${num(mA)} ÷ (${pow(f, -pw)}) = ${num(mA / I0)}`] },
          { value: Math.log(times + 1), why: "That is the exponent q V/(k T). Multiply it by k T/q to get volts.", mistake: "stopped-early", work: [`exponent = ${num(Math.log(times + 1))}`] },
        ],
        typed: { unit: "V", hint: "How many times I₀ is the current? Which power of e gives that number?" },
        solution: [`${num(mA)} mA is ${num(mA * 1e-3)} A. That is ${num(times)} times I₀.`, `So e^(q V/(k T)) − 1 = ${num(times)}. Beside such a number the 1 does not matter.`, `Which power of e is ${num(times)}? It is ${num(Math.log10(times))} factors of ten, and each is e^(2.303), so the exponent is ${num(Math.log(times + 1))}.`, `V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.`],
        sense: "For ten times this current it would take only 0.06 volts more.",
        proof: () => climb(times, KT),
      });
    }
    if (story === "cell") {
      const pw = r.int(8, 13), f = r.pick([1, 2, 5]), mA = r.pick([5, 10, 20, 30, 35, 50, 100, 200, 500]), I0 = f * 10 ** -pw, times = (mA * 1e-3) / I0, weak = r.chance(0.5), V = weak ? round(KT * Math.log(times + 1), 3) : KT * Math.log(times + 1), c = r.pick([5, 8, 10, 20, 50]), V2 = V - KT * Math.log(c);
      if (V < 0.35 || V > 0.72) return null;
      if (weak) return asked(r, {
        question: `In the sun a solar cell of silicon shows ${num(V)} volts when nothing is connected to it. A cloud makes the light ${c} times weaker. The cell stays at room temperature, where k T/q is 0.0259 volts. What does it show now?`,
        right: { value: V2, why: `The light brings ${c} times fewer pairs, so ${c} times fewer extra climbers are needed. For that the voltage falls by ${num(Math.log(c))} × 0.0259 = ${num(V - V2)} V.` },
        wrong: [
          { value: V / c, why: "You let the voltage go evenly with the light. The current from the light does that, but the voltage only sets how many climb, and there it stands in an exponent.", mistake: "grows-evenly", work: [`${num(V)} ÷ ${c} = ${num(V / c)} V`] },
          { value: V - KT * c, why: `You took away 0.0259 volts for each of the ${c}. What counts is the power of e that makes ${c}.`, mistake: "grows-evenly", work: [`${num(V)} − ${c} × 0.0259 = ${num(V - KT * c)} V`] },
          { value: V / Math.sqrt(c), why: "You took the root. Neither the root nor the full factor fits, for the voltage stands in an exponent.", mistake: "counts-twice", work: [`${num(V)} ÷ √${c} = ${num(V / Math.sqrt(c))} V`] },
          { value: V, why: "It does get a little less. With fewer pairs from the light, fewer climbers are enough, and that takes a higher hill.", mistake: "one-part-only" },
        ].filter((w) => w.value > 0.01),
        typed: { unit: "V", hint: "With no wire, as many must climb as the light pushes back. By how much must the hill grow so that the climbers become fewer by this factor?" },
        solution: ["Light makes pairs, and the hill sorts them into a current that runs backward. With no wire connected it has nowhere to go.", "So the cell charges up and lowers its own hill, until just as many extra charges climb the other way.", `Now the light brings ${c} times less, so ${c} times fewer climbers will do.`, `e^(${num(Math.log(c))}) = ${c}. So the voltage falls by ${num(Math.log(c))} × 0.0259 = ${num(V - V2)} V, to ${num(V2)} V.`],
        sense: "So a cell shows nearly its full voltage even under clouds. It is the current that gets weak, and with it the power.",
        proof: () => V - climb(c, KT),
      });
      return asked(r, {
        question: `Sunlight frees so many pairs in a solar cell that they would drive ${num(mA)} mA backward through its junction. In the dark its I₀ is ${pow(f, -pw)} amperes. No wire is connected. Which voltage builds up? (k T/q is 0.0259 volts.)`,
        right: { value: V, why: `The voltage lowers the hill until ${num(mA)} mA more climb than roll down: e^(q V/(k T)) = ${num(times)}, so V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.` },
        wrong: [
          { value: 1.12, why: "That is the whole gap of silicon. With so much voltage the hill would be gone, and the pairs would be lost much faster than the light makes them.", mistake: "one-part-only" },
          { value: KT * Math.log10(times), why: "Each factor of ten needs 0.0595 volts, not 0.0259. That one belongs to a factor of e.", mistake: "stopped-early", work: [`${num(Math.log10(times))} × 0.0259 = ${num(KT * Math.log10(times))} V`] },
          { value: KT * Math.log(mA / I0), why: "The milliamperes went in as amperes. That makes the ratio a thousand times too large.", mistake: "units-mixed", work: [`${num(mA)} ÷ (${pow(f, -pw)}) = ${num(mA / I0)}`] },
        ],
        typed: { unit: "V", hint: "With no wire the total current is zero. So the diode itself must carry the current of the light the easy way." },
        solution: ["The light makes a steady current backward. As no wire is connected, charge piles up, plus on the p side, and this lowers the hill.", `It goes on until just as much runs the easy way: I₀ (e^(q V/(k T)) − 1) = ${num(mA)} mA.`, `${num(mA * 1e-3)} ÷ (${pow(f, -pw)}) = ${num(times)}. That is e to the power ${num(Math.log(times + 1))}.`, `V = ${num(Math.log(times + 1))} × 0.0259 = ${num(V)} V.`],
        sense: "It is well below the 1.12 volts of the gap. That is one of the reasons why no cell can use all of the light.",
        proof: () => solve((v) => I0 * (lowered(v, KT) - 1) - mA * 1e-3, 0, 1.2),
      });
    }
    const C = r.pick([-73, -23, 0, 50, 77, 100, 127]), T = C + 273, kT = K_EV * T, V = r.pick([0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15]), x = V / kT, value = Math.exp(x) - 1, cold = Math.exp(V / KT) - 1;
    return asked(r, {
      question: `A diode is kept at ${num(C)} °C. You put ${num(V)} volts on it the easy way. The current is how many times the I₀ that it has at this temperature? (k is 8.617 × 10⁻⁵ eV for each kelvin.)`,
      right: { value, why: `${num(C)} °C is ${T} K, and there k T/q is ${num(kT)} V. ${num(V)} ÷ ${num(kT)} = ${num(x)}, and e^(${num(x)}) − 1 = ${num(value)}.` },
      wrong: [
        { value: cold, why: "You used 0.0259 volts. That is k T/q at 300 K, and here the temperature is different.", mistake: "one-part-only", work: [`e^(${num(V)} ÷ 0.0259) − 1 = ${num(cold)}`] },
        { value: x, why: "That is only the exponent. The climbers go with the power of e.", mistake: "grows-evenly", work: [`${num(V)} ÷ ${num(kT)} = ${num(x)}`] },
        { value: value + 1, why: "Those are the climbers. One I₀ rolls down on the other side.", mistake: "one-part-only", work: [`e^(${num(x)}) = ${num(value + 1)}`] },
        { value: 1 - Math.exp(-x), why: "That is the current the hard way, with the battery turned around.", mistake: "lost-direction", work: [`1 − e^(−${num(x)}) = ${num(1 - Math.exp(-x))}`] },
      ],
      typed: { unit: "times", hint: "First turn the temperature into kelvins and find k T in eV." },
      solution: [`${num(C)} °C is ${T} K. So k T = 8.617 × 10⁻⁵ × ${T} = ${num(kT, 4)} eV, and k T/q is ${num(kT, 4)} V.`, `q V/(k T) = ${num(V)} ÷ ${num(kT, 4)} = ${num(x, 4)}.`, `Climbers: e^(${num(x, 4)}) = ${num(value + 1, 4)} times I₀. Take away the 1 for the rollers: ${num(value, 4)}.`],
      sense: `At room temperature it would be ${num(cold)} times. ${T > 300 ? "In the warmth the same step of voltage counts less, for the charges have more energy anyway. (I₀ itself grows a lot, though, so the current is larger all the same.)" : "In the cold the same step of voltage counts more. (I₀ itself is much smaller, though.)"}`,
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
  id: "transistor", name: "A small current rules a large one",
  spot: "Emitter, base and collector, a gain, a share of electrons that get across, or the thickness of the base.",
  teach: [
    "Think of a ski lift with a low hill in front of it and a long slope behind. People come from the village, climb the hill, cross a narrow flat top, and rush down the other side. How many rush down is decided by the hill alone. Lower it by a hand, and ten times as many come. How steep the slope behind is hardly matters.",
    "The village is the emitter, the narrow top is the base, and the slope leads to the collector. The voltage on the base sets the height of the hill, 0.06 volts for a factor of ten. The supply makes the slope, and so it is the supply that gives the energy.",
    "On the flat top a few get lost. They fall into holes of the base, or holes slip out the other way into the emitter. For each of these the base must bring in a new hole. That is the small base current. If 995 of 1,000 get across and 5 do not, then 995 to 5, or 199 to 1, is the gain.",
    "So everything hangs on losing few. An electron wanders at random. In a base half as thick it needs only a quarter of the time, and so only a quarter are lost, and the gain is four times as large.",
  ],
  see: {
    demo: { plot: "thinbase" },
    guess: "Set the thickness to 0.2 and read how many get across and what the gain is. Now make the base half as thick, 0.1. Does the gain double, or does it do more?",
    saw: "At 0.2 about 98 percent get across, 50 for each one lost. At 0.1 it is 99.5 percent, 200 for each one lost. Half the thickness, four times the gain. The share that gets across has hardly changed, but the few that are lost have become four times fewer.",
  },
  plan: [
    "Follow the electrons: from the emitter, across the base, to the collector.",
    "Split them: how many arrive, how many are lost? The gain is arrivals ÷ losses.",
    "Collector current = gain × base current. Emitter current = both together.",
    "For a change of the base voltage: ten times for each 0.06 V.",
    "Thickness: the losses go as its square, as long as they are small.",
  ],
  say: {
    ask: "A transistor turns a weak signal into a strong one. Where does the extra energy come from?",
    points: ["From the supply, which drives the current through the collector", "The base voltage only sets how high the hill is", "A small change of it changes the number of climbers a lot", "It works like a tap on a water pipe"],
    model: "It comes from the supply, the battery or the power adapter. That is what drives the large current through the collector. The weak signal only changes the voltage on the base a little, and so the height of the hill that the electrons have to climb. A small change there lets many more or many fewer get across. The transistor is a tap that opens and closes quickly. It does not make the water.",
  },
  step: "Over the hill and down",
  before: { lesson: "brownian-motion", what: "the random walk: twice as far takes four times as many steps" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.pick(["count", "count", "collector", "collector", "base", "energy"] as const);
      if (kind === "energy") {
        const [device, out] = r.pick([["A baby monitor", "sound"], ["A small amplifier for a guitar", "sound"], ["A phone", "radio waves"], ["A small radio", "sound"]] as const), inp = r.pick([0.01, 0.02, 0.05, 0.1]), big = r.pick([20, 50, 80, 100, 200]);
        return {
          question: `${device} takes in a signal of ${num(inp)} mW and gives out ${big} mW, with a transistor in between. Where do the ${big} mW come from?`,
          right: { text: "From its battery", value: "battery", why: "The battery drives the large current. The transistor only sets how much of it passes at each moment." },
          wrong: [
            { text: "From the transistor, which turns a small current into a large one", value: "transistor", why: "It has no store of energy and uses up nothing. Without a battery nothing comes out, however strong the signal is.", mistake: "makes-energy" },
            { text: "From the signal, whose energy is multiplied", value: "signal", why: `Energy cannot be multiplied. The signal brings ${num(inp)} mW, and that is all it can give.`, mistake: "makes-energy" },
          ],
          solution: [`The signal brings only ${num(inp)} mW, so it cannot pay for ${big}.`, "The transistor is like a tap. A small voltage on the base sets how much current runs from emitter to collector.", `This current is driven by the battery. So the battery pays for all the ${out}, and for some warmth as well.`],
          sense: "That is why a louder amplifier empties its battery faster, though the signal is the same.",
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
            { value: (total - lost) / total, why: "That is the share that gets across. The base current is made of the lost ones, so compare with them.", mistake: "stopped-early", work: [`${num(total - lost)} ÷ ${num(total)} = ${num((total - lost) / total)}`] },
            { value: total - lost, why: `That is how many arrive for ${lost} lost ones. The question asks for how many arrive for each one.`, mistake: "stopped-early", work: [`${num(total)} − ${lost} = ${num(total - lost)}`] },
            { value: lost / (total - lost), why: "You divided the other way around. The collector current is the large one.", mistake: "upside-down", work: [`${lost} ÷ ${num(total - lost)} = ${num(lost / (total - lost))}`] },
            { value: lost, why: "That is the number of lost electrons, not a comparison.", mistake: "stopped-early" },
          ],
          typed: { unit: "times", hint: "Which electrons make the collector current, and which must be made up for by the base?" },
          solution: [`Of ${num(total)} electrons ${num(total - lost)} reach the collector.`, lost === 1 ? "The other one falls into a hole of the base, and the base has to bring in a new hole. That is the base current." : `The other ${lost} fall into holes of the base, and the base has to bring in new holes. That is the base current.`, `${num(total - lost)} ÷ ${lost} = ${num(gain, 4)}.`],
          sense: "Usual transistors have a gain between about 20 and 1,000.",
          proof: () => { let [far, near] = [0, 0]; for (let i = 1; i <= total * 10; i++) if (i % total < lost) near++; else far++; return far / near; },
        });
      }
      const g = r.pick([50, 80, 100, 120, 150, 200, 250, 300]), ib = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), ic = g * ib, load = r.pick(["a small motor", "a bright LED", "a relay", "a loudspeaker", "a little fan"]);
      if (ic > 60) return null;
      if (kind === "collector") return asked(r, {
        question: `${who} lets ${num(ib)} mA flow into the base of a transistor with a gain of ${g}. How much current does it let through to ${load} at the collector, in mA?`,
        right: { value: ic, why: `The gain says how many times larger the collector current is: ${g} × ${num(ib)} = ${num(ic)} mA.` },
        wrong: [
          { value: ib / g, why: "You divided. The collector carries the large current, not the small one.", mistake: "upside-down", work: [`${num(ib)} ÷ ${g} = ${num(ib / g)} mA`] },
          { value: g, why: "That is the gain, a plain number. It still has to be multiplied by the base current.", mistake: "stopped-early" },
          { value: ic * 1000, why: "The digits are right, but this is in millionths of an ampere. In milliamperes it is a thousand times less.", mistake: "units-mixed", work: [`${g} × ${num(ib * 1000)} = ${num(ic * 1000)} millionths of an ampere`] },
        ],
        typed: { unit: "mA", hint: "For each charge that the base brings in, how many reach the collector?" },
        solution: [`For each electron that the base has to make up for, ${g} get across to the collector.`, `So the collector current is ${g} × ${num(ib)} = ${num(ic)} mA.`],
        sense: `The emitter carries both together, ${num(ic + ib, 5)} mA.`,
        proof: () => { let sum = 0; for (let i = 0; i < g; i++) sum += ib; return sum; },
      });
      return asked(r, {
        question: `${capital(load)} needs ${num(ic)} mA. ${who} wants to switch it with a transistor whose gain is ${g}. How much current must at least go into the base, in mA?`,
        right: { value: ib, why: `The base current is ${g} times smaller than the collector current: ${num(ic)} ÷ ${g} = ${num(ib)} mA.` },
        wrong: [
          { value: ic * g, why: "You multiplied. The base needs the small current. That is what the transistor is for.", mistake: "upside-down", work: [`${num(ic)} × ${g} = ${num(ic * g)} mA`] },
          { value: ic, why: "Then the transistor would be of no use. Only the electrons that are lost have to be made up for at the base.", mistake: "one-part-only" },
          { value: ib / 1000, why: "The digits are right, but this is in amperes. In milliamperes it is a thousand times larger.", mistake: "units-mixed", work: [`${num(ic / 1000)} A ÷ ${g} = ${num(ib / 1000)} A`] },
        ],
        typed: { unit: "mA", hint: "Which of the two currents is the large one? The gain is the ratio." },
        solution: [`Gain = collector current ÷ base current.`, `So the base current is ${num(ic)} ÷ ${g} = ${num(ib)} mA.`],
        sense: "The chip of a small computer can deliver a few milliamperes at most, so without a transistor it could not drive such a thing.",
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
            question: `A transistor amplifies the base current ${g} times. Of every 1,000 electrons that leave the emitter, how many never reach the collector?`,
            right: { value: miss, why: `For each one lost ${g} arrive, so it is one in ${g + 1}: 1,000 ÷ ${g + 1} = ${num(miss)}.` },
            wrong: [
              { value: g, why: "That is the gain. It tells how many arrive for each lost one, not how many are lost.", mistake: "stopped-early" },
              { value: 1000 - miss, why: "That is how many arrive. The question asks for the lost ones.", mistake: "stopped-early", work: [`1,000 − ${num(miss)} = ${num(1000 - miss)}`] },
              { value: 1000 - g, why: "The gain is no share of the 1,000. It compares the arrivals with the losses.", mistake: "one-part-only", work: [`1,000 − ${g} = ${1000 - g}`] },
              { value: g / 1000, why: "You divided the other way around. A larger gain means fewer lost ones.", mistake: "upside-down", work: [`${g} ÷ 1,000 = ${num(g / 1000)}`] },
            ],
            typed: { unit: "electrons", hint: `Take one lost electron together with the ${g} that arrive. How many are that?` },
            solution: [`The gain is arrivals ÷ losses. So with one lost electron go ${g} that arrive.`, `Together these are ${g + 1} electrons from the emitter, and one of them is lost.`, `Of 1,000 that makes 1,000 ÷ ${g + 1} = ${num(miss)}.`],
            sense: `Check: ${num(1000 - miss, 5)} ÷ ${num(miss, 4)} is about ${g}.`,
            proof: () => solve((x) => (1000 - x) / x - g, 0.01, 900),
          });
        }
        return asked(r, {
          question: `In a transistor ${num(share)}% of the electrons from the emitter reach the collector. The others end up in the current of the base. By what factor is the base current amplified?`,
          right: { value: gain, why: `${num(share)} arrive for ${num(lost)} lost ones: ${num(share)} ÷ ${num(lost)} = ${num(gain)}.` },
          wrong: [
            { value: share, why: "That is the share that arrives. To get the gain, compare it with the share that is lost.", mistake: "stopped-early" },
            { value: share / 100, why: "That is the collector current compared with the emitter current. The gain compares it with the base current.", mistake: "stopped-early", work: [`${num(share)} ÷ 100 = ${num(share / 100)}`] },
            { value: lost / share, why: "You divided the other way around. The collector current is much larger than the base current.", mistake: "upside-down", work: [`${num(lost)} ÷ ${num(share)} = ${num(lost / share)}`] },
          ],
          typed: { unit: "times", hint: "Out of 100 electrons, how many go to the collector and how many to the base?" },
          solution: [`Take 100 electrons from the emitter. ${num(share)} reach the collector.`, `The other 100 − ${num(share)} = ${num(lost)} are lost, and the base has to make up for them.`, `So for each part at the base there are ${num(share)} ÷ ${num(lost)} = ${num(gain)} at the collector.`],
          sense: "A tiny change in the share changes the gain a lot, because what is lost is so little. That is why no two transistors have quite the same gain.",
          proof: () => solve((g) => (100 * g) / (g + 1) - share, 1, 100000),
        });
      }
      if (kind === "emitter") {
        const ib = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1, 0.2]), g = r.pick([19, 24, 29, 39, 49, 59, 74, 99, 124, 149, 199, 249]), ie = round(ib * (g + 1), 5), what = r.chance(0.5);
        return asked(r, {
          question: what ? `${num(ie)} mA flow out of the emitter of a transistor, and ${num(ib)} mA flow into its base. The rest comes from the collector. How large is its gain?` : `A transistor has a gain of ${g}. The current at its emitter is ${num(ie)} mA. How large is the current into its base, in mA?`,
          right: { value: what ? g : ib, why: what ? `The collector carries ${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA, and ${num(ie - ib, 5)} ÷ ${num(ib)} = ${g}.` : `Of ${g + 1} parts at the emitter one goes to the base: ${num(ie)} ÷ ${g + 1} = ${num(ib)} mA.` },
          wrong: what
            ? [
                { value: ie - ib, why: "That is the collector current in mA. The gain is how many times larger it is than the base current.", mistake: "stopped-early", work: [`${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA`] },
                { value: (ie - ib) / ie, why: "You compared with the emitter current. The gain compares with the base current.", mistake: "one-part-only", work: [`${num(ie - ib, 5)} ÷ ${num(ie)} = ${num((ie - ib) / ie)}`] },
                { value: ib / (ie - ib), why: "You divided the other way around. The gain says how many times larger the collector current is.", mistake: "upside-down", work: [`${num(ib)} ÷ ${num(ie - ib, 5)} = ${num(ib / (ie - ib))}`] },
              ]
            : [
                { value: ie * g, why: "You multiplied. The base current is the small one.", mistake: "upside-down", work: [`${num(ie)} × ${g} = ${num(ie * g)} mA`] },
                { value: ie - ib, why: "That is the current at the collector.", mistake: "stopped-early", work: [`${num(ie - ib, 5)} mA`] },
                { value: ib / 1000, why: "Three places got lost. The emitter current was in milliamperes, and so is the answer.", mistake: "units-mixed" },
              ],
          typed: { unit: what ? "times" : "mA", hint: "What flows out at the emitter came in at two places." },
          solution: what
            ? ["What flows out at the emitter has come in through the collector and through the base.", `So the collector carries ${num(ie)} − ${num(ib)} = ${num(ie - ib, 5)} mA.`, `Gain = ${num(ie - ib, 5)} ÷ ${num(ib)} = ${g}.`]
            : ["The emitter carries the collector current and the base current together.", `For each part at the base there are ${g} parts at the collector, so ${g + 1} parts at the emitter.`, `One part is ${num(ie)} ÷ ${g + 1} = ${num(ib)} mA.`],
          sense: "Emitter and collector carry nearly the same current. Only the small base current makes the difference.",
          proof: () => (what ? solve((x) => ib + x * ib - ie, 0, 10000) : solve((x) => x + g * x - ie, 0, 1000)),
        });
      }
      const dV = r.pick([-0.06, -0.04, -0.03, -0.02, -0.01, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.08]), I = r.pick([0.2, 0.5, 1, 2, 3, 4, 5, 10]), f = Math.exp(dV / KT), value = I * f, more = dV > 0, base = r.pick([0.6, 0.62, 0.64, 0.65, 0.66]);
      return asked(r, {
        question: `At ${num(base)} volts between base and emitter the collector current of a transistor is ${num(I)} mA. The voltage is changed to ${num(base + dV)} volts. How large is the collector current now, in mA? (k T/q is 0.0259 volts.)`,
        right: { value, why: `The hill has become ${num(Math.abs(dV))} V ${more ? "lower" : "higher"}. So e^(${more ? "" : "−"}${num(Math.abs(dV) / KT)}) = ${num(f)} times as many climb it: ${num(value)} mA.` },
        wrong: [
          { value: (I * (base + dV)) / base, why: "You let the current grow evenly with the voltage. But the number that climbs goes with the power of e.", mistake: "grows-evenly", work: [`${num(I)} × ${num(base + dV)} ÷ ${num(base)} = ${num((I * (base + dV)) / base)} mA`] },
          { value: I / f, why: `The change went in the wrong way around. ${more ? "More" : "Less"} voltage on the base makes the hill ${more ? "lower" : "higher"}.`, mistake: "lost-direction", work: [`${num(I)} ÷ ${num(f)} = ${num(I / f)} mA`] },
          { value: I * (1 + dV / KT), why: "You used the exponent itself as the change. The power of e is still missing.", mistake: "grows-evenly", work: [`${num(I)} × (1 ${more ? "+" : "−"} ${num(Math.abs(dV) / KT)}) = ${num(I * (1 + dV / KT))} mA`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "mA", hint: "By how much has the hill changed, and how many times as many get up now?" },
        solution: [`The electrons have to climb the hill between emitter and base. It is now ${num(Math.abs(dV))} V ${more ? "lower" : "higher"}.`, `q V/(k T) = ${num(Math.abs(dV))} ÷ 0.0259 = ${num(Math.abs(dV) / KT)}, so e^(${more ? "" : "−"}${num(Math.abs(dV) / KT)}) = ${num(f)} times as many get up.`, `Nearly all of them reach the collector: ${num(I)} × ${num(f)} = ${num(value)} mA.`],
        sense: "0.06 volts would make a factor of ten. So a few hundredths of a volt are enough to steer such a current.",
        proof: () => I * lowered(dV, KT),
      });
    }
    const story = r.pick(["thin", "thin", "both", "amplifier"] as const);
    if (story === "thin") {
      const part = r.pick([8, 9, 10, 12, 14, 15, 16, 18, 20, 25, 30]), ask = r.pick(["gain", "scale", "scale"] as const);
      if (ask === "gain") {
        const lost = 0.5 / part ** 2, value = 1 / lost;
        return asked(r, {
          question: `In a base an electron wanders a distance L on average before it is lost. Now the base is ${part} times thinner than L. For a thin base the share that is lost is ½ (w/L)². How many electrons get across for each one that is lost?`,
          right: { value: value - 1, why: `Lost is ½ ÷ ${part}² = 1/${num(value)}. So one of ${num(value)} is lost and ${num(value - 1)} get across.` },
          wrong: [
            { value: 2 * part, why: "The thickness came in only once. On a random walk it counts twice: a longer way, and more turning back.", mistake: "counts-twice", work: [`½ × 1/${part} = 1/${2 * part}`] },
            { value: part * part, why: "The ½ is missing. Only half as many are lost as the square alone would say.", mistake: "one-part-only", work: [`${part}² = ${part * part}`] },
            { value: lost * 100, why: "That is the share that is lost, in percent. The question asks how many get across for each lost one.", mistake: "stopped-early", work: [`½ ÷ ${part}² = ${num(lost * 100)}%`] },
          ],
          typed: { unit: "electrons", hint: `Put w/L = 1/${part} into the rule. One lost out of how many is that?` },
          solution: [`w/L = 1/${part}, and squared that is 1/${part * part}.`, `Lost: ½ × 1/${part * part} = 1/${num(value)}.`, `So of ${num(value)} electrons one is lost, and ${num(value - 1)} get across for it.`],
          sense: "This would be the gain if nothing else were lost. In modern transistors holes that slip into the emitter are the larger loss.",
          proof: () => { const s = across(1 / part); return s / (1 - s); },
        });
      }
      const thinner = r.chance(0.65), g = r.pick(thinner ? [40, 50, 60, 75, 80, 90, 100, 120, 150, 200] : [120, 150, 180, 200, 240, 250, 300, 360, 400, 450, 500, 600]), k = r.pick([2, 3, 4, 5]), value = thinner ? g * k * k : g / k / k;
      // Somebody may count the lost one in: 1 of g + 1. Both ways must lead to the same answer within what counts as right.
      if (value > 1000 || Math.abs(((g + 1) * value) / g - 1 - value) > 0.025 * value) return null;
      return asked(r, {
        question: `In a transistor with a thin base nearly the whole base current makes up for electrons that are lost in the base. For each lost one ${g} get across. A new one is built with a base ${k === 2 ? (thinner ? "half as thick" : "twice as thick") : `${k} times ${thinner ? "thinner" : "thicker"}`}, and all else equal. About how many get across there for each lost one?`,
        right: { value, why: `An electron is ${k} × ${k} = ${k * k} times ${thinner ? "shorter" : "longer"} in the base, so ${k * k} times ${thinner ? "fewer" : "more"} are lost. The gain becomes ${thinner ? `${g} × ${k * k}` : `${g} ÷ ${k * k}`} = ${num(value)}.` },
        wrong: [
          { value: thinner ? g * k : g / k, why: "You let the losses go evenly with the thickness. But an electron wanders at random, and so the time goes with the square of the way.", mistake: "counts-twice", work: [`${g} ${thinner ? "×" : "÷"} ${k} = ${num(thinner ? g * k : g / k)}`] },
          { value: thinner ? g / k / k : g * k * k, why: `It went the wrong way around. In a ${thinner ? "thinner" : "thicker"} base ${thinner ? "fewer" : "more"} electrons are lost, so the gain must ${thinner ? "grow" : "shrink"}.`, mistake: "upside-down", work: [`${g} ${thinner ? "÷" : "×"} ${k * k} = ${num(thinner ? g / k / k : g * k * k)}`] },
          { value: g, why: "Then the thickness would not matter. But the longer an electron is in the base, the greater the chance that it falls into a hole.", mistake: "one-part-only" },
          { value: thinner ? g * k ** 3 : g / k ** 3, why: "You took the third power, as for a volume. The electrons only have to cross the base in one direction.", mistake: "counts-twice", work: [`${k}³ = ${k ** 3}`] },
        ],
        typed: { unit: "electrons", hint: "On a random walk, how much longer does twice the way take?" },
        solution: [`Nothing pushes the electrons inside the base, so they wander at random. For a way ${k} times ${thinner ? "shorter" : "longer"} they need ${k * k} times ${thinner ? "fewer" : "more"} steps.`, `At every moment the risk of being lost is the same. So ${k * k} times ${thinner ? "fewer" : "more"} are lost.`, `Nearly all get across, before and after. So for each lost one there are ${g} ${thinner ? "×" : "÷"} ${k * k} = ${num(value)}.`],
        sense: value > 300 ? "In a real transistor holes that slip into the emitter would then set the limit, so the gain might stay lower." : "That is a gain that real transistors have.",
        proof: () => { const w = solve((x) => { const s = across(x, 400); return s / (1 - s) - g; }, 0.005, 1.5), s = across(thinner ? w / k : w * k, 400); return s / (1 - s); },
      });
    }
    if (story === "both") {
      const total = r.pick([1000, 2000, 5000]), lost = r.pick([1, 2, 3, 4, 5, 6]), slip = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), arrive = total - lost, gain = arrive / (lost + slip);
      if (gain > 900) return null;
      return asked(r, {
        question: `In a transistor ${num(total)} electrons climb from the emitter into the base, and ${lost === 1 ? "1 of them is" : `${lost} of them are`} lost there. In the same time ${slip} holes climb the other way, from the base into the emitter. How large is the gain?`,
        right: { value: gain, why: `The base has to bring in ${lost} + ${slip} = ${lost + slip} holes, and ${num(arrive)} electrons reach the collector. ${num(arrive)} ÷ ${lost + slip} = ${num(gain)}.` },
        wrong: [
          { value: arrive / lost, why: `You left out the ${slip} holes that slip into the emitter. The base must bring in new ones for them too.`, mistake: "one-part-only", work: [`${num(arrive)} ÷ ${lost} = ${num(arrive / lost)}`] },
          { value: arrive / slip, why: `You left out the ${lost === 1 ? "electron that is" : "electrons that are"} lost in the base. ${lost === 1 ? "It uses up a hole" : "Each of them uses up a hole"} as well.`, mistake: "one-part-only", work: [`${num(arrive)} ÷ ${slip} = ${num(arrive / slip)}`] },
          { value: (total - lost - slip) / total, why: "That is a share. The gain compares the collector current with the base current.", mistake: "stopped-early" },
          { value: arrive / Math.abs(slip - lost || 0.5), why: "You took the one from the other. But both use up holes of the base, so they add.", mistake: "lost-direction", work: [`${num(arrive)} ÷ ${Math.abs(slip - lost)}`] },
        ].filter((w, i) => i !== 3 || slip !== lost),
        typed: { unit: "times", hint: "For what must the base bring in new holes? There are two things." },
        solution: [`${num(total)} − ${lost} = ${num(arrive)} electrons reach the collector.`, `The base loses holes in two ways: ${lost} ${lost === 1 ? "is" : "are"} filled by ${lost === 1 ? "an electron" : "electrons"}, and ${slip} climb into the emitter.`, `So it has to bring in ${lost + slip} new ones. That is the base current.`, `Gain = ${num(arrive)} ÷ ${lost + slip} = ${num(gain)}.`],
        sense: "To keep the second loss small, the emitter gets far more foreign atoms than the base. Then many electrons and only a few holes cross the same hill.",
        proof: () => 1 / (lost / arrive + slip / arrive),
      });
    }
    const I = r.pick([0.2, 0.5, 1, 2, 4, 5]), kOhm = r.pick([0.5, 1, 2, 3, 5, 10]), mV = r.pick([0.2, 0.5, 1, 2]), drop = I * kOhm, change = drop * (Math.exp(mV / 1000 / KT) - 1), who = r.pick(PEOPLE);
    if (drop > 10 || drop < 1) return null;
    return asked(r, {
      question: `${who} builds an amplifier. ${num(I)} mA flow through a transistor and through a resistor of ${num(kOhm * 1000)} ohms at its collector, so ${num(drop)} V lie across the resistor. A microphone raises the voltage of the base by ${num(mV)} mV. By how many mV does the voltage across the resistor grow? (k T/q is 25.9 mV.)`,
      right: { value: change * 1000, why: `The current grows by the factor e^(${num(mV)} ÷ 25.9) = ${num(1 + change / drop, 4)}, so by ${num((100 * change) / drop)}%. That share of ${num(drop)} V is ${num(change * 1000)} mV.` },
      wrong: [
        { value: mV, why: "Then nothing would be amplified. The base sets how large the current is, and this makes the voltage at the resistor.", mistake: "one-part-only" },
        { value: (change / drop) * 100, why: "That is by how many percent the current grows. The voltage at the resistor is still missing.", mistake: "stopped-early", work: [`e^(${num(mV)} ÷ 25.9) − 1 = ${num((change / drop) * 100)}%`] },
        { value: ((drop * mV) / 650) * 1000, why: "You let the current grow evenly with the whole voltage on the base, about 0.65 V. But the hill works through the power of e, and that reacts much more strongly.", mistake: "grows-evenly", work: [`${num(mV)} mV of 650 mV is ${num((100 * mV) / 650)}%`, `that share of ${num(drop)} V is ${num(((drop * mV) / 650) * 1000)} mV`] },
        { value: change, why: "This is in volts. In millivolts the number is a thousand times larger.", mistake: "units-mixed", work: [`${num(change / drop)} × ${num(drop)} V = ${num(change)} V`] },
      ],
      typed: { unit: "mV", hint: "First: by what share does the current grow when the hill gets this much lower? Then the voltage at the resistor grows by the same share." },
      solution: [`The hill gets ${num(mV)} mV lower. So e^(${num(mV)} ÷ 25.9) = ${num(1 + change / drop, 4)} times as many electrons climb it.`, `The current grows by ${num((100 * change) / drop)}%, and the voltage across the resistor, current × resistance, by the same share.`, `${num(change / drop)} × ${num(drop * 1000)} mV = ${num(change * 1000)} mV.`],
      sense: `The signal has become ${num((change * 1000) / mV, 2)} times larger. The energy for that comes from the supply that drives the ${num(I)} mA.`,
      proof: () => { const more = I * lowered(mV / 1000, KT); return (more - I) * kOhm * 1000; },
    });
  },
};

export const coach: LessonCoach = {
  lesson: "semiconductors", mistakes, ideas: [fullOrFree, lightGap, steadyProduct, donorHydrogen, hall, junctionHill, diode, transistor],
  questions: {
    // There is no lack of electrons in diamond. Why does it not conduct?
    "11yg9mc": {
      idea: "full-or-free", level: 1, options: [{ mistake: "looks-at-electrons" }, null, { mistake: "looks-at-electrons" }],
      solution: ["In any crystal the electrons run through the whole of it as waves. So “stuck” is not the answer, for diamond either.", "Now count. Each wave holds two electrons, and in diamond the outer electrons fill the lower bands exactly, to the last place.", "In a full band as many run left as right, and their currents cancel. A push cannot change that, for every place is taken.", "The next free place lies 5.5 eV higher. Heat at room temperature brings about 0.026 eV, so hardly any electron ever gets there."],
      sense: "Copper has only one loose electron for each atom, fewer than diamond, and it conducts splendidly. Its band is half full. So it is the free places that count.",
    },
    // The gap of silicon is 1.12 eV. What is the longest wavelength that can lift an electron across?
    "1m6z40o": {
      idea: "light-gap", level: 1,
      typed: [
        { value: 1388.8, why: "You multiplied 1,240 by 1.12. Then a wider gap would be crossed by longer waves, but these have the weaker photons.", mistake: "upside-down", work: ["1,240 × 1.12 = 1,389"] },
        { value: 0.000903, why: "You divided the gap by 1,240. The rule is energy = 1,240 ÷ wavelength, so the wavelength is 1,240 ÷ energy.", mistake: "upside-down", work: ["1.12 ÷ 1,240 = 0.0009"] },
        { value: 553.6, why: "You let two photons share the gap, or counted it once for the electron and once for the hole. One photon must pay it all alone.", mistake: "pooled-photons", work: ["1,240 ÷ (2 × 1.12) = 554"] },
        { value: 1.107, why: "The digits are right, but this is in thousandths of a millimeter. The box asks for nanometers.", mistake: "units-mixed", work: ["1.24 ÷ 1.12 = 1.107"] },
      ],
      solution: ["To lift an electron, a photon must bring at least 1.12 eV.", "The longer the wave, the less a photon brings. So the longest wave that works is the one that brings exactly 1.12 eV.", "1,240 ÷ wavelength = 1.12, so the wavelength is 1,240 ÷ 1.12 = 1,107 nm."],
      sense: "Red light ends at about 700 nm, so this is infrared. It fits: silicon swallows all visible light and looks dark.",
    },
    // What is a hole?
    "12wiodv": {
      idea: "full-or-free", level: 1, options: [{ mistake: "hole-is-a-thing" }, null, { mistake: "hole-is-a-thing" }],
      solution: ["Begin with a full band. It carries no current, and with the nuclei the crystal is neutral.", "Take one electron away. One plus charge is left over, so the empty place counts as +q.", "The electrons beside it can now move up into the empty place, one after the other. So it wanders, and always the opposite way from them.", "Seen from outside, that is one plus charge that moves. But it is only what all the other electrons of the band do together."],
      sense: "It cannot leave the crystal, just as a bubble cannot leave the water. That shows that it is no particle of its own.",
    },
    // In germanium ε is 16, and take an effective mass of 0.12. How strongly is the fifth electron held?
    ip3847: {
      idea: "donor-hydrogen", level: 2,
      typed: [
        { value: 102, why: "You divided by ε only once. The weaker force also lets the electron move farther out, and there it is weaker once more.", mistake: "counts-twice", work: ["13.6 × 0.12 ÷ 16 = 0.102 eV"] },
        { value: 53.1, why: "The mass is left out. A lighter electron spreads out farther and is held less.", mistake: "one-part-only", work: ["13.6 ÷ 16² = 0.0531 eV"] },
        { value: 0.006375, why: "This is right in electronvolts. The box asks for thousandths of them.", mistake: "units-mixed", work: ["13.6 × 0.12 ÷ 16² = 0.0064 eV"] },
        { value: 443, why: "You divided by the mass. But a lighter electron is held more weakly, not more strongly.", mistake: "upside-down", work: ["13.6 ÷ 0.12 ÷ 16² = 0.443 eV"] },
      ],
      solution: ["The fifth electron and the one plus charge too many are like hydrogen, which is held with 13.6 eV.", "The electron acts as if it had 0.12 times its mass. That counts once: 13.6 × 0.12 = 1.632 eV.", "The force is 16 times weaker. That counts twice, for the pull itself and for the larger distance: 1.632 ÷ 256 = 0.0064 eV.", "In thousandths of an eV that is 6.4."],
      sense: "Heat at room temperature brings about 26 thousandths of an eV. So the electron comes off at once, and even in liquid nitrogen most of them are free.",
    },
    // You put phosphorus into silicon, and it becomes n-type. Is the piece of silicon now negatively charged?
    bttye1: {
      idea: "steady-product", level: 1, options: [{ mistake: "letter-is-charge" }, { mistake: "letter-is-charge" }, null],
      solution: ["A phosphorus atom has 15 electrons and 15 protons. It is neutral.", "A silicon atom has 14 of each. So with phosphorus one electron comes in, and one proton as well.", "The electron may leave its atom and wander off, but it stays in the crystal. The proton stays where it is, as a fixed plus.", "The sum of all charges is zero, before and after. The n says only which charges are free to move."],
      sense: "It has to be so: you added neutral atoms to a neutral crystal.",
    },
    // You add 10¹⁵ donors to each cubic centimeter. How many thousand holes are left there?
    "11v9io5": {
      idea: "steady-product", level: 2,
      typed: [
        { value: 1e7, why: "You left the holes at 10¹⁰. But now there are 100 thousand times as many electrons, so each hole meets one much sooner and vanishes.", mistake: "others-stay", work: ["10¹⁰ holes = 10 million thousand"] },
        { value: 1e5, why: "10⁵ is the number of holes. In thousands, as the box asks, that is 100.", mistake: "units-mixed", work: ["10²⁰ ÷ 10¹⁵ = 10⁵"] },
        { value: 1e12, why: "That is the number of donors, counted in thousands. It is also the number of electrons, but the question asks for the holes.", mistake: "stopped-early", work: ["10¹⁵ = 10¹² thousand"] },
        { value: 200, why: "You took both kinds of the pure crystal together. The product is the one times the other, 10¹⁰ × 10¹⁰.", mistake: "counts-twice", work: ["2 × 10²⁰ ÷ 10¹⁵ = 2 × 10⁵"] },
      ],
      solution: ["In the pure crystal the product of electrons and holes is 10¹⁰ × 10¹⁰ = 10²⁰. It depends only on the crystal and its temperature.", "Each donor gives one electron. Beside 10¹⁵ of them the 10¹⁰ from heat do not count, so there are about 10¹⁵ electrons.", "The product must still be 10²⁰. So there are 10²⁰ ÷ 10¹⁵ = 10⁵ holes.", "That is 100 thousand."],
      sense: "Electrons became 100 thousand times more, and holes 100 thousand times fewer. What the one gains, the other loses.",
    },
    // A strip of doped silicon is 0.1 mm thick. How many millivolts is the sideways voltage?
    g17qva: {
      idea: "hall", level: 2,
      typed: [
        { value: 0.00625, why: "This is right in volts. The box asks for millivolts, and there are a thousand of them in a volt.", mistake: "units-mixed", work: ["10⁻⁴ ÷ 0.016 = 0.00625 V"] },
        { value: 6250, why: "The current went in as 1 ampere. It is 1 milliampere, a thousandth of that.", mistake: "units-mixed", work: ["1 × 0.1 ÷ 0.016 = 6.25 V"] },
        { value: 0.000625, why: "The thickness is missing, and the rest was read in millivolts. In a thin strip the same current has fewer carriers, so they must go faster.", mistake: "one-part-only", work: ["10⁻⁴ ÷ (10²¹ × 1.6 × 10⁻¹⁹) = 6.25 × 10⁻⁷ V"] },
        { value: 160, why: "The formula turned over. More current must give more voltage, so it stands above the line.", mistake: "upside-down", work: ["0.016 ÷ 10⁻⁴ = 160"] },
      ],
      solution: ["The magnet pushes the electrons to one edge until the piled-up charge pushes back just as hard. That gives: voltage = current × field ÷ (N q × thickness).", "First everything in amperes and meters: 1 mA = 0.001 A, and 0.1 mm = 10⁻⁴ m.", "Above: 0.001 × 0.1 = 10⁻⁴.", "Below: 10²¹ × 1.6 × 10⁻¹⁹ × 10⁻⁴ = 0.016.", "10⁻⁴ ÷ 0.016 = 0.00625 V, and that is 6.25 mV."],
      sense: "A few thousandths of a volt: small, but any cheap voltmeter shows it. A sensor with fewer carriers would give more.",
    },
    // In a strip, the edge to which the carriers are pushed becomes negative. What do you know?
    "1dxb3vo": {
      idea: "hall", level: 1, options: [{ mistake: "lost-direction" }, { mistake: "one-part-only" }, null],
      solution: ["The field pushes the carriers to one edge, and there they gather.", "They bring their own charge along. If they are negative, the edge becomes negative.", "Plus charges would be pushed to the same edge, for they run the other way and have the other sign. But they would make it positive.", "Here it is negative, so the current is mostly carried by electrons."],
      sense: "It is one of the few experiments that can tell the two apart. A lamp glows in the same way with either.",
    },
    // Holes are 10¹² times rarer on the n side than on the p side. How high is the hill?
    jcdpnp: {
      idea: "junction-hill", level: 1,
      typed: [
        { value: 0.0595, why: "That is the hill for a single factor of ten. Here there are twelve of them, one on top of the other.", mistake: "stopped-early" },
        { value: 7.14, why: "You counted each factor of ten as ten. The number 10¹² has 12 of them.", mistake: "grows-evenly", work: ["120 × 0.0595 = 7.14 V"] },
        { value: 0.311, why: "You used 0.0259 volts, which is k T/q. That makes them only 2.7 times rarer. A factor of ten needs 0.0595.", mistake: "one-part-only", work: ["12 × 0.0259 = 0.311 V"] },
        { value: 0.7735, why: "You counted the digits. A 1 with twelve zeros has 13 digits, but it is only 12 factors of ten.", mistake: "counts-twice", work: ["13 × 0.0595 = 0.77 V"] },
      ],
      solution: ["10¹² is ten times ten times ten and so on, twelve times.", "Each time the holes get ten times rarer, the hill must rise by 0.0595 volts.", "These steps lie on top of each other: 12 × 0.0595 = 0.714 V."],
      sense: "The gap of silicon is 1.12 eV, and the hill stays below that. So a good half volt is what one expects.",
    },
    // There are 0.7 volts inside the junction. You connect a wire through a small lamp. Does it glow?
    "106loee": {
      idea: "junction-hill", level: 2, options: [null, { mistake: "hill-is-battery" }, { mistake: "hill-is-battery" }],
      solution: ["The hill grew until as many charges climb it as roll down. It is there because it stops the flow.", "Now close the loop with a wire. Where the metal touches the crystal, charges wander over too, until a step of voltage stops them.", "Go once around the loop and add all steps. In balance the sum is zero, so nothing drives a current.", "If the lamp did glow, it would get its energy from a crystal in which nothing is used up. That cannot be."],
      sense: "With light on the junction, or one contact warmer than the other, it is no longer in balance. Then a current does flow, and the energy comes from the light or the heat.",
    },
    // You heat one end of a p-type rod. What charge does the cold end get?
    "1wuxh2g": {
      idea: "full-or-free", level: 2, options: [{ mistake: "hole-is-a-thing" }, null, { mistake: "one-part-only" }],
      solution: ["In a p-type rod nearly all the free charges are holes, and a hole counts as plus.", "At the hot end they are livelier. So more of them wander from the hot end to the cold end than back.", "The cold end gets too many plus charges and the hot end too few. The rod as a whole stays neutral.", "The field of these charges soon stops the drift, and a steady voltage is left."],
      sense: "In an n-type rod it is the other way around. So a hot needle and a voltmeter can tell the two apart.",
    },
    // You put 0.1 volts on a diode in the easy direction. The current is how many times I₀?
    gmrm6t: {
      idea: "diode", level: 2,
      typed: [
        { value: 3.86, why: "That is only the exponent. The current goes with e to this power.", mistake: "grows-evenly", work: ["0.1 ÷ 0.0259 = 3.86"] },
        { value: 0.979, why: "That is the current the hard way, with the battery turned around. The easy way the exponent is positive.", mistake: "lost-direction", work: ["1 − e^(−3.86) = 0.98"] },
        { value: 7244, why: "You raised ten to this power. The formula has e, which is 2.718.", mistake: "one-part-only", work: ["10 to the power 3.86 is about 7,240"] },
        { value: 2.86, why: "You took the 1 from the exponent. First comes the power of e, and then the 1 is taken away.", mistake: "one-part-only", work: ["3.86 − 1 = 2.86"] },
      ],
      solution: ["The easy way: plus on the p side, so the hill gets lower and more holes climb it.", "The exponent is q V/(k T) = 0.1 ÷ 0.0259 = 3.86.", "Climbers: e^(3.86) = 47.5 times I₀.", "One I₀ still rolls down on the other side. So 47.5 − 1 = 46.5 times I₀ are left."],
      sense: "0.12 volts would make a hundred times as many climbers, 0.06 volts ten times. With 0.1 volts it must lie between, and it does.",
    },
    // A transistor lets out 99 of every 100 electrons at the far side, and 1 at the base. How many times is the base current amplified?
    cdi4um: {
      idea: "transistor", level: 1,
      typed: [
        { value: 0.99, why: "That is the share that gets across. To see how much the base current is amplified, compare the 99 with the 1.", mistake: "stopped-early", work: ["99 ÷ 100 = 0.99"] },
        { value: 0.0101, why: "You divided the other way around. The collector carries the large current.", mistake: "upside-down", work: ["1 ÷ 99 = 0.0101"] },
        { value: 9900, why: "You took percent of a share that was already counted out of a hundred. 99 arrive and 1 is lost, and that is all.", mistake: "counts-twice", work: ["99 × 100 = 9,900"] },
      ],
      solution: ["Take 100 electrons that leave the emitter. 99 of them reach the collector.", "One is lost in the base, and the base must make up for it. So for these 100 electrons the base current is 1.", "The collector current is 99 times that: 99 ÷ 1 = 99."],
      sense: "If 995 of 1,000 got across, it would be 995 to 5, so 199. A little less loss makes a great difference.",
    },
    // What does a transistor do?
    eos9mq: {
      idea: "transistor", level: 1, options: [null, { mistake: "makes-energy" }, { mistake: "makes-energy" }],
      solution: ["Between emitter and base there is a hill for the electrons. The voltage on the base sets its height.", "Lower it by 0.06 volts, and ten times as many get over. Nearly all of them cross the thin base and fall down to the collector.", "So a small signal at the base rules a large current. The energy for that current comes from the supply."],
      sense: "Think of a tap: a light turn of the hand, and a strong stream. But without pressure in the pipe nothing comes out.",
    },
  },
};
