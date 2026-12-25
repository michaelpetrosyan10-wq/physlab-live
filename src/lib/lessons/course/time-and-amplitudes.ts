import type { Of, Part, Spot } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/** A place, so far from another and turned by so many degrees against the clock. */
const reach = (r: number, degrees: number, [x, y]: [number, number] = [0, 0]): [number, number] => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
const steps = (count: number): number[] => [...Array(count).keys()];
/** Little clock hands along a line, one length apart. Each is turned by `turn` against the one before. */
const row = (count: number, y: number, first: number, turn: number, look: Pick<Part, "tone" | "name">): Part[] => [
  { line: [[-0.3, y], [count - 0.2, y]], tone: "quiet", weight: "thin", name: look.name },
  ...steps(count).flatMap((n): Part[] => [{ arrow: [[n, y], reach(0.86, first + turn * n, [n, y])], weight: "thin", ...look }, { dot: [n, y], size: 0.6, name: look.name }]),
];

/** Two arrows and their sum on a sheet of paper, and the whole sheet turned. */
const sheet = (turned: number): Of<"free"> => {
  const at = (x: number, y: number) => reach(Math.hypot(x, y), (Math.atan2(y, x) * 180) / Math.PI + turned);
  return { kind: "free", shows: turned ? `The same sheet, turned by ${Math.abs(turned)} degrees with everything on it` : "A sheet of paper with two arrows, tip to tail, and their sum", parts: [
    { line: [at(-2, -1.6), at(2, -1.6), at(2, 1.6), at(-2, 1.6)], closed: true, weight: "thin", tone: "quiet", fill: true, name: "sheet" },
    { arrow: [at(-1.5, -0.75), at(0.9, -0.75)], tone: "blue", name: "way 1" }, { arrow: [at(0.9, -0.75), at(1.35, 1.2)], tone: "gold", name: "way 2" }, { arrow: [at(-1.5, -0.75), at(1.35, 1.2)], tone: "orange", name: "sum" },
    { text: "1", at: at(-0.3, -1.12), tone: "blue", name: "way 1" }, { text: "2", at: at(1.55, 0.1), tone: "gold", name: "way 2" }, { text: "sum", at: at(-0.65, 0.65), tone: "orange", name: "sum" },
  ] };
};

/** What is left of a fading hand after it has turned so many degrees. */
const fade = (degrees: number) => Math.exp(-degrees / 520);

/** A clock face with the slow hand and the fast one. With `bows` it shows how far each has turned from the top. */
const face = (x: number, slow: number, fast: number, says: string, bows = false): Part[] => {
  const beside = slow === fast ? 0.07 : 0;
  const hand = (degrees: number, off: number): Spot[] => { const from = reach(off, degrees + 90, [x, 0]); return [from, reach(1, degrees, from)]; };
  return [{ circle: [x, 0], r: 1.12, tone: "quiet", weight: "thin" }, { arrow: hand(slow, beside), tone: "blue", name: "slow" }, { arrow: hand(fast, -beside), tone: "orange", name: "fast" }, { dot: [x, 0], size: 0.7 }, { text: says, at: [x, -1.5] },
    ...(bows ? [{ line: [[x, 0], [x, 1.12]], dash: true, tone: "quiet", weight: "thin" }, { arc: [x, 0], r: 0.72, from: 90, to: slow + 12, tip: true, tone: "blue", weight: "thin", name: "slow" }, { arc: [x, 0], r: 0.42, from: 90, to: fast + 20, tip: true, tone: "orange", weight: "thin", name: "fast" }] as Part[] : [])];
};

/** Light that is thrown back inside a glass prism, alone or with a second prism close behind the slanted side. */
const prisms = (two: boolean): Of<"free"> => ({ kind: "free", shows: two ? "The same prism with a second one very close to its slanted side. Most of the light is still thrown back, and a little crosses the gap and goes straight on" : "A glass prism. Light comes in level from the left, meets the slanted side from within and is thrown back completely, straight down", parts: [
  { line: [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass" },
  ...(two ? [{ line: [[-1.32, 1.68], [1.68, -1.32], [1.68, 1.68]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass 2" } as Part] : [{ text: "air", at: [0.9, 0.9] } as Part]),
  { arrow: [[-2.4, 0], [0, 0], [0, -2.4]], tone: "orange", name: "light" }, ...(two ? [{ arrow: [[0, 0], [2.5, 0]], tone: "orange", weight: "thin", name: "through" } as Part] : []),
] });

/** The angle by which the crests lean in the drawing, far more than in the text. */
const LEAN = (20 * Math.PI) / 180;
/** A place on the level circle around the field. */
const level = (r: number, degrees: number): Spot => [...reach(r, degrees), 0];

export const LESSON = lesson("time-and-amplitudes", "Amplitudes in time", "What does an atom do when it does nothing?", "Learn how energy sets the rhythm of every quantum state, why moving things are waves, how particles leak through walls, and where force comes from.", 94, [
  read("A hidden clock",
    "An atom at rest with a definite energy simply sits there. (Definite means: whenever you measure it, you get the same one value.) Come back tomorrow and nothing about it has changed. Is anything going on at all?",
    "Quantum mechanics says yes. Remember that every chance comes from an amplitude, a complex number you can draw as an arrow, and that the chance is the arrow's length squared. For an atom with energy E, the arrow keeps the same length but turns steadily, like the hand of a clock. More energy means faster turning.",
    "That is the one new rule of this lesson. First we write it down exactly. Then we find out how much follows from it: waves of matter, leaking through walls, even F = m a."),
  read("The rule in symbols",
    "In symbols the amplitude is",
    "a e^(−i E t/ħ)",
    "You have met e^(iθ): it is an arrow of length 1, turned by the angle θ. Here the angle is E t/ħ, and t is the time. So after a time t the arrow has turned through the angle E t/ħ. Twice the time, twice the angle. The minus sign only says which way we agree to call it turning. In the sketch it turns the way the hands of a clock do.",
    { kind: "free", shows: "An arrow that starts flat to the right and has turned clockwise. Its tip stays on a circle", points: { O: [0, 0], start: [2, 0], now: reach(2, -65) }, parts: [
      { circle: "O", r: 2, dash: true, tone: "quiet" }, { arrow: "O start", dash: true, tone: "blue", label: "at the start", side: "above" }, { arrow: "O now", tone: "orange", weight: "thick", label: "a", side: "left" },
      { arc: "O", r: 0.95, from: 0, to: -62, tip: true, tone: "purple", label: "E t/ħ", name: "angle" }, { dot: "O" },
    ] },
    "The letter ħ (say “h bar”) is Planck's constant h divided by 2π, about 1.05 × 10⁻³⁴ joule seconds. E times t is in joule seconds too. So the units cancel, and what is left is a plain number, as an angle in radians must be.",
    "And a is some fixed number. It sets the length of the arrow. The other factor has length 1, so it turns the arrow and does not stretch it: the tip stays on the dotted circle."),
  read("Can you see the hand?",
    "Can you see the hand? No. The chance is the square of the length, |a|², the same at every moment. (The two bars mean the length of the arrow.)",
    "Nor can you see it by asking something else, for example where in the atom the electron is. The amplitude for that is a e^(−i E t/ħ) times one more factor, which says how much of the electron is at that place and does not depend on time. So this arrow turns too, and its length stays.",
    "A state like this, in which nothing you could measure ever changes, is called a stationary state. So a state with a definite energy and a state in which nothing visible happens are one and the same thing. (Is it true the other way around as well? Soon you will mix two energies, and see that something starts to swing.)"),
  ask("What do we mean by a stationary state?", 2, [["The electron in it stands still", "An electron in an atom has plenty of energy of motion. Stationary is about the chances, not about the electron."], ["The atom is as cold as it can be", "Temperature is not the point. An atom in a high energy level can be in a stationary state too."], ["Nothing you could measure changes with time", "Right. Only the hidden hand turns, and its length stays the same."]]),
  read("How fast does it turn?",
    "In one second the hand turns through the angle E/ħ. One full turn is the angle 2π, so divide by that. And ħ is h/2π, so the 2π cancels. The hand goes around E/h times a second.",
    "Which energy should we put in? All of it, including the energy m c² that a thing has just by existing. For a single electron at rest, m c² divided by h gives about 1.2 × 10²⁰ turns a second. An atom that has been raised to a higher level has a little more energy, so its hand turns a little faster.",
    "Energies in an atom are so small that we count them in electronvolts, eV. One eV is the energy an electron gains when 1 volt pushes it, 1.6 × 10⁻¹⁹ joules. In this unit h is 4.14 × 10⁻¹⁵ eV s, and ħ is 6.58 × 10⁻¹⁶ eV s."),
  work("Where do we count from?", [
    "Now a worry. In the lessons on energy we were free to choose where zero is. Does that choice change the turning? It does. But does it change a chance?",
    "Say something can happen in two ways, with the energies E₁ and E₂. Each way has an arrow, 1 and 2 in the sketch, and the chance is the square of the length of their sum. Now add the same amount B to every energy in the problem.",
    { kind: "pair", names: ["Without B", "With B"], left: sheet(0), right: sheet(-40) }], [
    ["e^(−i(E₁ + B)t/ħ) = e^(−i E₁ t/ħ) × e^(−i B t/ħ)", "When powers of e are multiplied, the powers add. So the new arrow is the old arrow times an extra factor."],
    ["Every arrow gets the factor e^(−i B t/ħ)", "It is the same B for every energy, so it is the same factor for all of them. Then it can be taken out of their sum."],
    ["The sum turns, but its length stays", "The factor has length 1. Look at the arrows and their sum on the sheet of paper. The factor turns the whole sheet, and nothing on it gets longer or shorter.", "What does an arrow of length 1 do to the sum, when you multiply by it?", point("left", "+right")],
  ], "Square, and the extra factor drops out. No chance changes. So you may still put zero where you like. Only differences of energy can be seen."),
  read("One atom, two energies",
    "So let us look at an atom that has two energies. Can that be? You know it from spin. An electron that points sideways is neither up nor down. It has an amplitude for each. In the same way, an atom can have an amplitude to be found in its lowest level and another to be found one level higher.",
    "Now each of the two arrows turns with its own energy, the orange one faster than the blue one. At one moment the two hands point the same way. A little later the faster one is half a turn ahead, and they point opposite ways. (The two bows show how far each has turned by then.) Then they are together again.",
    { kind: "free", alt: "Three clock faces, one after another, each with a slower blue hand and a faster orange one. Now both point straight up. Later the blue one has turned through a third of the face and the orange one through five sixths of it, half a turn more, and they point opposite ways. Later still they point the same way again.", shows: "Three clock faces", parts: [...face(0, 90, 90, "now"), ...face(2.9, -30, -210, "later", true), ...face(5.8, -150, -150, "later still")] },
    "To notice this, we need a question in which both arrows have a say. For a spin it would be: does it point sideways? For our atom it is: do we find it in the mixture that has equal shares of both, with both hands together? (That may sound made up. But “is the electron on the left side of the atom?” is a question of the same kind.)"),
  work("How the chance swings", ["The atom has equal shares of the energies E₁ and E₂. So each arrow is 1/√2 long, because the square of that is a half. The mixture we ask for has 1/√2 of each as well. In the sketch both hands began on the dotted line.",
    { kind: "free", shows: "Two clock hands that both began at the right. The slower one has turned some way clockwise, and the faster one farther", points: { O: [0, 0] }, parts: [
      { line: ["O", [2.3, 0]], dash: true, tone: "quiet", name: "start" }, { arrow: ["O", reach(2, -40)], tone: "blue", name: "slow" }, { arrow: ["O", reach(2, -115)], tone: "orange", name: "fast" }, { dot: "O" },
      { arc: "O", r: 1.35, from: 0, to: -37, tip: true, tone: "blue", label: "E₁ t/ħ", name: "slow angle" }, { arc: "O", r: 0.6, from: 0, to: -109, tip: true, tone: "orange", label: "E₂ t/ħ", name: "fast angle" },
      { arc: "O", r: 2.2, from: -40, to: -115, tone: "purple", weight: "thick", label: "(E₂ − E₁) t/ħ", name: "between" },
    ] }], [
    ["Each way: 1/√2 × 1/√2 = ½", "There are two ways to the mixture we ask for, by the lower energy and by the higher one. On each way the atom has the amplitude 1/√2 to be in this level, and the level has 1/√2 to be found in the mixture. One after the other means multiply."],
    ["Hands together: ½ + ½ = 1, so the chance is 1", "Two ways to the same end: add the arrows, then square."],
    ["Half a turn apart: ½ − ½ = 0, so the chance is 0", "Now they point opposite ways and cancel.", "And when the faster hand is half a turn ahead?"],
    ["Angle between the hands: (E₂ − E₁) t/ħ", "It is what the faster hand has turned, E₂ t/ħ, less what the slower one has turned, E₁ t/ħ: the purple bow.", point("slow angle", "fast angle", "+between")],
    ["Time for one swing = h ÷ (E₂ − E₁)", "One swing is over when the angle between them has grown to 2π. Then they are together again. Solve (E₂ − E₁) t/ħ = 2π for t, and remember that 2π ħ is h.", point("between")],
  ], "So the chance swings (energy difference) ÷ h times a second. If the shares are not equal, one arrow is longer than the other. They never cancel fully, and the swing is smaller."),
  graph("Two hands at once", "Now put an atom in a mixture of two energies and ask, moment by moment: what is the chance of finding it in the mixture with equal shares and both hands together? Change the energy difference, then the shares.", "twohands", "Two hands that turn at different rates are now together, now opposite, and the chance swings up and down. The bigger the difference, the faster. With no difference, or with only one energy in the mixture, nothing changes at all. Everything you have ever seen happen comes from energies that differ."),
  number("Two states of an atom differ by 2 eV in energy. The mixture swings (energy difference) ÷ h times a second, with h = 4.14 × 10⁻¹⁵ eV s. How long is one swing, in units of 10⁻¹⁵ seconds?", 2.07, "× 10⁻¹⁵ s", "The time for one swing is h ÷ (energy difference).", "4.14 ÷ 2 = 2.07. This is also the time for one shake of the light that the atom sends out when it falls from one level to the other. Now you see why light carries the energy difference: that is the rhythm at which the atom is really changing."),
  read("An atom does not grow tired",
    "I kept something quiet. An atom in a high level does not stay there. Sooner or later it sends out light and drops. So the chance to find it still up there falls with time, and the arrow cannot keep its length.",
    "How does it fall? An atom does not grow tired. One that has been up for a long time is just as likely to drop in the next moment as one that has just arrived. So in equal times an equal share of the atoms is lost. If a tenth is lost in each step, then 0.9 of them are left, then 0.81, then 0.729. What is multiplied by the same number again and again is a power of e, as in the lesson “Numbers that turn”: 0.9 is e^(−0.105), and after two steps the power is twice that.",
    "The chance to be still up is therefore e^(−t/τ), where τ (tau) is the average life. At t = 0 it is 1: all of them are up. At t = τ it is e^(−1) = 0.37. So after one average life, 37 atoms in 100 are left.",
    "Why must the average life stand there? If one atom in a hundred drops each second, an atom lasts 100 seconds on average. And e^(−1/100) is 0.99: after one second one in a hundred is gone."),
  read("A hand that shrinks",
    "The arrow is the square root of that in length. Which number, times itself, gives e^(−t/τ)? The powers add, so each factor takes half of the power: e^(−t/2τ). Now put the turning and the shrinking together:",
    "a e^(−i E t/ħ) e^(−t/2τ)",
    "The first power of e has length 1 and turns the arrow. The second has no i in it, so it only makes the arrow shorter. The tip of the hand no longer walks around the dotted circle. It winds inward along a spiral.",
    { kind: "free", shows: "A hand that turns clockwise and grows shorter. Its tip begins on a circle and winds inward along a spiral", points: { O: [0, 0], start: [2, 0], now: reach(2 * fade(400), -400) }, parts: [
      { circle: "O", r: 2, dash: true, tone: "quiet" }, { line: steps(100).map((n) => reach(2 * fade(10 * n), -10 * n)), smooth: true, tone: "blue", name: "spiral" },
      { arrow: "O start", dash: true, tone: "gold", name: "start" }, { text: "start", at: [2.5, 0], tone: "gold", name: "start" }, { arrow: "O now", tone: "orange", weight: "thick", label: "later", side: "below" }, { dot: "O" },
    ] }),
  work("A complex energy", ["You can write this in one piece if you let the energy be a complex number, E − iħ/(2τ). It sounds wild. So let us put it in place of E in the old formula, e^(−i E t/ħ), and see what the power becomes."], [
    ["−i × (E − iħ/(2τ)) × t/ħ", "This is the old power, −i E t/ħ, with the complex number in the place of E. Now multiply the bracket out, piece by piece."],
    ["First part: −i E t/ħ", "It gives the turning, as before."],
    ["Second part: (−i) × (−iħ/(2τ)) × t/ħ = −t/2τ", "Here two i's meet, and −i times −i is −1. The ħ on top cancels the ħ below. So no i is left there, only the shrinking.", "What is −i times −i?"],
  ], "It is just what we had. A complex energy is nothing stranger than that: a hand that turns and grows shorter. The real part says how fast it turns, the imaginary part how fast it fades."),
  read("Is there still one energy?",
    "But is there still one definite energy? Not quite. A rhythm that dies away after a while is not one pure rhythm, just as a note cut short has no exact pitch.",
    { kind: "free", shows: "Two long clock hands that have drifted 57 degrees apart, and between them a short one", alt: "Three clock hands from one point. The blue one and the gold one never fade, and their tips stay on a dotted circle. They have drifted apart by the angle ΔE t/ħ, here 57 degrees. Between them points the orange hand of our atom, which has become short.", points: { O: [0, 0] }, parts: [
      { arc: "O", r: 2, from: 5, to: 175, dash: true, tone: "quiet", name: "circle" }, { arrow: ["O", reach(2, 118.6)], tone: "blue", name: "one" }, { arrow: ["O", reach(2, 61.4)], tone: "gold", name: "other" }, { arrow: ["O", reach(0.8, 90)], tone: "orange", weight: "thick", name: "atom" }, { dot: "O" },
      { arc: "O", r: 2.2, from: 118.6, to: 61.4, tone: "purple", weight: "thick", label: "ΔE t/ħ", side: "above", name: "between" }, { text: "our atom", at: [0, -0.3], tone: "orange", name: "atom" },
    ] },
    "How large is the blur? Take two hands that never fade, with energies that differ by a small amount ΔE, the blue and the gold one in the sketch. Which of the two agrees with our atom? To tell, you must wait until they have drifted apart by an angle of about 1, which is 57°. At a much smaller angle they still look alike. The angle between them is ΔE t/ħ, the purple bow. But you cannot wait much longer than τ, because then our atom's arrow, the orange one, is nearly gone. So if ΔE τ/ħ is less than about 1, nobody can say which is right. The energy is blurred by about ħ/τ.",
    "You can see it: the light sent out has a color with a small width. Strictly speaking, only a state that lasts forever is stationary. The lowest state of an atom is one. The others are nearly so, as the next number shows."),
  number("Sodium atoms in a yellow street lamp stay in their upper level for about 16 billionths of a second. With ħ = 6.58 × 10⁻¹⁶ eV s, how blurred is that energy, ħ/τ, in units of 10⁻⁸ eV?", 4.11, "× 10⁻⁸ eV", "Divide 6.58 × 10⁻¹⁶ by 1.6 × 10⁻⁸.", "4.11 × 10⁻⁸ eV. The light itself carries 2.1 eV, so the blur is 1 part in 50 million. In that short life the hand of the light has gone around some 8 million times. That is why we may usually treat such a state as if it had an exact energy."),
  read("Now let it move",
    "How does the amplitude look for an atom that moves? We do not need a new law. Relativity will tell us.",
    "So far we asked only when. Now we also ask where: what is the amplitude to find the atom at the place x at a certain time? There is one for each place. So picture a little clock hand at every point along a line.",
    "Ride along with the atom. For you it is at rest, so its hand turns with your time t′ (t prime). The amplitude is e^(−i E₀ t′/ħ), where E₀ = m c². It is the same everywhere in space. (Exactly at rest means that the momentum is exactly zero. Then the uncertainty principle says that nothing at all is known about the place, so no place can differ from another.) Think of a long row of little clock hands, all pointing the same way at the same moment."),
  read("The row flies past",
    "Now stand by the track while the row flies past with speed v. In the lesson on special relativity we found that moving clocks do not agree with each other: the ones farther ahead lag behind. The rule is",
    "t′ = (t − v x/c²)/√(1 − v²/c²)",
    "Here t is your time, x is the place along the track, and t′ is what the clock shows that is there just then. (There we wrote T for t′.) The piece v x/c² is the lag: the larger x is, the more is taken away.",
    "So at one moment of your time, the hands farther along point in other directions. One points up, the next leans a little, the next a little more, until one points down, and farther on up again. A row of hands, each turned a bit more than its neighbor, is a wave! Draw only how high the tip of each hand reaches, as in the lowest row, and you see the crests and valleys.",
    { kind: "free", shows: "Three rows", alt: "Three rows. Above, riding along: thirteen clock hands that all point straight up. In the middle, the same row seen from the track as it flies past to the right with speed v: the first hand points up, and each one is turned by an eighth of a turn against the one before, so that the fifth points down and the ninth up again. Below, how high the tip of each hand reaches: it makes a wave with crests at the first and the ninth hand.", parts: [
      ...row(13, 0, 90, 0, { tone: "blue", name: "rest" }), { text: "riding along", at: [2, 1.45], tone: "blue", name: "rest" },
      ...row(13, -3.3, 90, 45, { tone: "orange", name: "moving" }), { text: "from the track", at: [2.3, -1.85], tone: "orange", name: "moving" }, { arrow: [[8.6, -1.85], [10.4, -1.85]], label: "v", side: "right", name: "moving" },
      { line: [[-0.3, -5.6], [12.8, -5.6]], tone: "quiet", weight: "thin", name: "wave" }, { line: steps(121).map((n) => [n / 10, -5.6 + 0.86 * Math.cos((n * Math.PI) / 40)]), tone: "gold", name: "wave" }, ...steps(13).map((n): Part => ({ dot: [n, -5.6 + 0.86 * Math.cos((n * Math.PI) / 4)], size: 0.7, name: "wave" })),
    ] }),
  work("From the clocks to the wave", ["What exactly does the hand at the place x show? It has turned through the angle E₀ t′/ħ. We put in the rule for t′, and see what stands in front of your own t and x."], [
    ["E₀ t′/ħ = m c² (t − v x/c²)/(ħ √(1 − v²/c²))", "We wrote m c² for E₀. Now multiply the bracket out. That gives one piece with t and one piece with x. (The ħ below both can wait.)"],
    ["In front of t: m c²/√(1 − v²/c²) = E", "In the lesson on special relativity this was the whole energy of a moving thing."],
    ["In front of x: m v/√(1 − v²/c²) = p", "It is m c² times v/c², over the same root. The c² cancels, and what is left is the momentum of a moving thing.", "The second piece is m c² × v x/c², over the root. What cancels, and what is left in front of x?"],
    ["Angle turned: (E t − p x)/ħ", "Put the two pieces together. The minus sign is the lag of the clocks ahead."],
    ["amplitude = e^(−i(E t − p x)/ħ)", "Put the angle back into the power of e. Everything falls into place."],
  ], "In words: the hand turns with time at a rate set by the energy, and it turns with distance at a rate set by the momentum. (An excited atom has more energy inside, so its m is a hair bigger. That energy is already counted.)"),
  read("Everyone agrees on the hand",
    "Look once more at E t − p x. In the lesson on space-time we met such products: time parts multiplied, minus space parts multiplied, and every observer finds the same number. Here it could not be otherwise. At one place and one moment the hand points one way, whoever flies past.",
    "But moving clocks run slow. Does that fit? E is larger than m c², so the hands that you see at one fixed place turn faster than at rest. Yet it is a new hand at every moment, for they fly past. Follow one single hand instead. It is at x = v t. Put that in, with the two formulas for E and p, and E t − p x becomes m (c² − v²) t/√(1 − v²/c²), and that is m c² t × √(1 − v²/c²). This one runs slow, as it should.",
    "We will often need one half of this wave alone. Stay at one place, and only time counts: e^(−i E t/ħ), our old rule. Stop the clock and walk along the row, and only distance counts: e^(i p x/ħ). (Two minus signs have made a plus.)"),
  work("The wave of a particle", ["Stop the clock and walk along the wave. How far must you go until the hand has made one full turn? That distance is the wavelength λ (lambda).",
    { kind: "free", shows: "Two rows", alt: "Two rows of clock hands. In the first, for the momentum p, each hand is turned by an eighth of a turn against the one before, and after eight steps, marked λ, a hand points like the first one again. In the second, for 2p, each is turned by a quarter, and it takes four steps, half of λ.", parts: [
      ...row(13, 0, 90, 45, { tone: "orange", name: "row" }), { span: [[0, 0], [8, 0]], away: -24, label: "λ", tone: "ink", name: "λ" },
      ...row(13, -4.4, 90, 90, { tone: "blue", name: "twice" }), { span: [[0, -4.4], [4, -4.4]], away: -24, label: "λ/2", tone: "ink", name: "twice" }, { text: "p", at: [-1.2, 0], tone: "orange", name: "row" }, { text: "2p", at: [-1.2, -4.4], tone: "blue", name: "twice" },
    ] }], [
    ["p λ/ħ = 2π", "In e^(i p x/ħ) the angle is p x/ħ. After the distance λ it must be once around, 2π. At the end of the bar the hand points like the first one again.", point("row", "λ")],
    ["λ = h/p", "Solve for λ: it is 2π ħ divided by p. And 2π ħ is h."],
    ["Twice the momentum, half the wavelength", "The p is below the line. An electron at one percent of the speed of light has a wave 0.24 nanometers long, about the size of an atom. At two percent it is 0.12. (A nanometer, nm, is a billionth of a meter.)", "What happens to the wave if the particle flies twice as fast?", point("λ", "+twice")],
  ], "That is the wavelength Louis de Broglie proposed in 1924, found by the same road. The faster the particle, the shorter the wave."),
  read("Where is it?",
    "Notice that the arrow has the same length everywhere, and so the chance is the same everywhere too. A particle with one exact momentum is equally likely to be found anywhere. That is the uncertainty principle in its most extreme form.",
    "And it was true of the atom we began with. If it is exactly at rest, we have no idea where it is. A real atom in a box is only very nearly at rest."),
  work("How fast do the crests run?", ["Follow a crest, that is, a place where the hand always points the same way. In the sketch it is the orange hand, the one that points up. How far does the crest move in one second?",
    { kind: "free", shows: "Two rows", alt: "Two rows of clock hands along the same line. In the upper one, marked now, the second hand points up and stands out. In the lower one, one second later, every hand has turned clockwise at its own place, and the hand that points up is three places farther to the right. That distance is E/p.", parts: [
      ...row(9, 0, 45, 45, { tone: "blue", name: "now" }), { arrow: [[1, 0], [1, 0.86]], weight: "thick", tone: "orange", name: "now, crest" }, { text: "now", at: [-1.2, 0], name: "now" },
      ...row(9, -3.1, -90, 45, { tone: "blue", name: "later" }), { arrow: [[4, -3.1], [4, -2.24]], weight: "thick", tone: "orange", name: "later, moved" }, { text: "1 second\nlater", at: [-1.65, -3.1], name: "later" },
      { line: [[1, -0.25], [1, -1.75]], dash: true, tone: "quiet", weight: "thin", name: "moved" }, { arrow: [[1, -1.75], [4, -1.75]], tone: "purple", name: "moved" }, { text: "E/p", at: [2.4, -1.18], tone: "purple", name: "moved" },
    ] }], [
    ["On a crest E t − p x keeps its value", "The direction of the hand depends on this number and on nothing else.", point("crest")],
    ["In one second E t grows by E, so x must grow by E/p", "Only if p x grows by E as well does the difference stay the same. So the crest runs at the speed E/p. (No hand has left its place. Each has turned, and now another one points up.)", "One second later E t has grown by E. What must x do, so that E t − p x stays the same?", point("now", "crest", "+later", "+moved")],
    ["E/p = m c²/(m v) = c²/v", "Divide the two formulas we just found. The root stands in both and cancels, and so does the mass."],
  ], "A particle has v less than c, so c²/v is more than the speed of light! At half the speed of light, for example, the crests run at twice the speed of light. Should we worry?"),
  read("The crests bring no news",
    "No. An endless even wave carries no news. It has always been there, and one crest is like the next.",
    "To say “the particle is about here” you must add waves of slightly different momentum, so that they make a lump: in one place they are in step, as on the dotted line in the middle of the sketch, and farther out they cancel.",
    { kind: "waves", rows: [6, 7, 8, 9, 10].map((waves) => ({ waves, high: 0.42, late: 360 * (((waves / 2 - 0.25) % 1)), tone: "blue" as const, name: "waves" })), sum: "sum", also: [{ line: [[5, 0.7], [5, -6.9]], dash: true, tone: "purple", name: "middle" }], alt: "Five waves drawn one below the other, each a little shorter than the one above. In the middle, on a dotted line, all five have a crest. Below them their sum: a high lump in the middle, and only small ripples toward both edges." },
    "In the lesson on beats we saw that a lump moves at the slope of the curve of energy against momentum. That is: let the momentum grow by a tiny bit dp, see how much the energy grows, and divide by dp. Let us do it once more. We will need this slope again when we look for the force."),
  work("How fast does the lump go?", ["For a slow particle the energy is m c² + p²/2m. The second part is the energy of motion ½ m v², written with p = m v."], [
    ["m c² does not grow", "It is the same for every p."],
    ["p² grows by 2 p dp", "(p + dp)² is p² + 2 p dp + dp². The last piece is tiny times tiny. With p = 1 and dp = 0.01 it is 0.0001, against 0.02 for the middle piece. So we leave it out."],
    ["The slope of the energy is 2 p/2m = p/m", "Divide the growth by dp, and by the 2m below p²."],
    ["p/m = v", "That is just v, since p is m v.", "And what is p/m, for a slow particle?"],
  ], "The lump goes at the speed of the particle, as it should."),
  ask("The crests of a particle's wave run faster than light. Why does that not break relativity?", 1, [["Because the wave is not real, only a trick", "The wave has effects you can measure, such as stripes. The point is what the crests can carry."], ["Because the crests carry nothing. The lump, where the particle can be found, moves at the ordinary speed v", "Right. The two speeds multiply to c², so when one is below the speed of light, the other must be above it."], ["Because it happens only at very small distances", "It is so at all distances. No rule makes small distances an exception."]]),
  read("Put it on a hill",
    "So far the particle was free. Now let an electron fly about inside a hollow metal box, and charge the box up. Inside there is no electric field, so nothing pushes the electron. (The charges sit on the outside of the metal, and inside their pushes cancel.) But it has a potential energy V there: the work it took to bring it in from far away, against the push of the charged box.",
    "Does the hand care? Yes, it turns with the total energy: E = p²/2m + V, if we leave out the constant m c². The rule said all the energy, and V is a part of it. An experiment will soon confirm it.",
    "As long as the electron stays in the box, every arrow gets the same extra turning, e^(−i V t/ħ), and nothing visible changes. It is the amount B from before. That is as it should be: no force, no effect."),
  read("One rhythm everywhere",
    "Now put two such boxes with different V side by side, with a hole from one to the other. We look at a steady situation, where no chance changes with time. Think of a stream of electrons that never stops.",
    "Look at two neighboring hands, one just before the border and one just behind it. If they turned at different rates, they would drift out of step: together now, half a turn apart later. Where the two sides add up now they would cancel later, and the chances would change. So the hand must turn at the same rate on both sides of the border.",
    "The same rate means the same E. So p²/2m + V is the same on both sides. You know that sentence. It is the conservation of energy, and here it comes out as: a steady wave has one frequency everywhere.",
    "(If somebody changes V while the particle is inside, the rate changes too. Then its energy is not conserved, and whoever changed V has paid the difference.)"),
  work("Up a step", ["Where V is higher, less is left for p²/2m. So p must be smaller, and the wave gets longer. By how much? Take an electron with 9 eV of kinetic energy, and let it climb a step of 5 eV. In the sketch the ground is V, low in the first box and 5 eV higher in the second. The dotted line E is the whole energy of the electron, the same on both sides.",
    { kind: "free", shows: "A level ground with a step up to the right. A dotted line for the whole energy E runs level above both. Over the ground there is room for 9 eV, over the step only for 4 eV. A wave above it is longer over the step", parts: [
      { ground: [[-9.5, 0], [0, 0], [0, 5], [10, 5]], name: "step" }, { line: [[-9.5, 9], [10, 9]], dash: true, tone: "purple", name: "E" }, { text: "E", at: [10.9, 9], tone: "purple", name: "E" },
      { arrow: [[-6, 0], [-6, 9]], both: true, tone: "blue", label: "9 eV", side: "right" }, { arrow: [[1.4, 0], [1.4, 5]], both: true, tone: "ink", label: "5 eV", side: "right" }, { arrow: [[6, 5], [6, 9]], both: true, tone: "orange", label: "4 eV", side: "right" },
      { curve: "11.4 + cos(1.5707963 x)", from: -9.5, to: 0, tone: "blue", name: "wave" }, { span: [[-4, 12.4], [0, 12.4]], away: 10, label: "λ", tone: "blue", side: "above", name: "wave" },
      { curve: "11.4 + cos(1.0471976 x)", from: 0, to: 10, tone: "orange", name: "longer" }, { span: [[0, 12.4], [6, 12.4]], away: 10, label: "1.5 λ", tone: "orange", side: "above", name: "longer" },
    ] }], [
    ["It has 4 eV left", "The total stays the same. V has gone up by 5 eV, so the kinetic energy has gone down by 5 eV.", point("9 eV", "5 eV", "+4 eV", "E")],
    ["p² is 4/9 of what it was", "The kinetic energy is p²/2m, and 2m stays as it is. So p² shrinks by the same factor as the kinetic energy."],
    ["p is √(4/9), two thirds of what it was", "Because ⅔ × ⅔ is 4/9.", "If p² is 4/9 of what it was, what is p?"],
    ["λ is 1.5 times as long", "λ is h/p, with p below the line. Two thirds of the momentum make three halves of the wavelength.", point("wave", "+longer")],
  ], "On top the hand turns in time just as fast as before. But you must walk 1.5 times as far to see it go around once."),
  read("Even gravity turns the hand",
    "In 1975 this was seen even with gravity. Neutrons were sent along two paths, one a few centimeters higher than the other, and then brought together again.",
    "Up there a neutron has the extra potential energy m g h, where h is here the height. So its wave is a little longer, and over the same distance its hand turns a little less. The two waves got out of step by about the amount that the energy m g h demands, and later experiments made the match much closer. So the hand does count potential energy."),
  graph("Climb a step", "An electron with 2 eV of kinetic energy comes from the left and meets a step up. Raise the step slowly from 0 to 1.9 eV. Then go on, past 2 eV.", "hillstep", "The wave on top grows longer as less kinetic energy is left. It grows taller too, because a slow particle spends more time in each place. Above 2 eV a ball could not get up there at all. The wave does not stop dead at the edge. It dies away smoothly, the faster the higher the step. By the way, some of the wave is also thrown back by a step it could climb. A ball never does that."),
  number("An electron with 4 eV of kinetic energy climbs a step of 3 eV. How many times longer is its wave on top than it was below?", 2, "times", "How much kinetic energy is left? The momentum goes with its square root, and λ = h/p.", "1 eV is left, a quarter of what it had. So the momentum is half as large, and the wave is twice as long. In time nothing has changed: the hand turns at the same rate E/ħ below and on top."),
  read("Less than nothing",
    "What happened beyond 2 eV? There V is bigger than E. The kinetic energy p²/2m is what is left, E − V. With E = 2 eV and V = 3 eV that is −1 eV. So p² would have to be negative.",
    "In ordinary mechanics that means: impossible, go home. A ball stops where its energy of motion is used up, and rolls back. But we work with complex numbers, and they have a square root for it. So let us put it into the wave e^(i p x/ħ) and see what it does."),
  work("A hand that only shrinks with distance", ["Here V − E is an ordinary positive number, the energy that is missing. The row of hands in the sketch is the wave e^(i p x/ħ) with an ordinary p: from place to place the hand turns. What becomes of it now?",
    { kind: "free", shows: "Two rows", alt: "Two rows of clock hands along a line. In the upper one, for an ordinary p, all hands have the same length, and each is turned by an eighth of a turn against the one before. In the lower one, for p = i q, all hands point straight up, and each is shorter than the one before.", parts: [
      ...row(13, 0, 90, 45, { tone: "blue", name: "turns" }), { text: "ordinary p: it turns", at: [3.3, 1.5], tone: "blue", name: "turns" },
      { line: [[-0.3, -3.1], [12.8, -3.1]], tone: "quiet", weight: "thin", name: "shrinks" }, ...steps(13).flatMap((n): Part[] => [{ arrow: [[n, -3.1], [n, -3.1 + 0.86 * Math.exp(-0.17 * n)]], weight: "thin", tone: "orange", name: "shrinks" }, { dot: [n, -3.1], size: 0.6, name: "shrinks" }]), { text: "p = i q: it only shrinks", at: [7.4, -1.6], tone: "orange", name: "shrinks" },
    ] }], [
    ["p² = −2m(V − E)", "Solve p²/2m + V = E for p². First take V to the other side, then multiply by 2m."],
    ["p = i q, where q = √(2m(V − E))", "q is an ordinary number, the root of a positive one. And the square of i q is −q².", "Call the root of 2m(V − E) q. Which number has the square −q²?"],
    ["i p x/ħ = i × i q x/ħ = −q x/ħ", "Put i q in the place of p. Two i's meet and make −1."],
    ["e^(i p x/ħ) becomes e^(−q x/ħ)", "No i is left in the power, so nothing turns any more with x. In the lower row every hand points the same way, and is shorter than the one before.", point("+shrinks")],
  ], "In words: the hand no longer turns with distance, it only shrinks. (With time it turns as before, for E is still the same.) The more energy is missing, the faster it shrinks. (The other root, p = −i q, gives a wave that grows and grows. Deep inside a forbidden region that cannot be.)"),
  read("Through the wall",
    "Now make the forbidden region thin, a wall and not an endless plateau. The amplitude shrinks inside, but it is not yet zero on the far side. There V is low again, and p is an ordinary number again. So there it can turn into a running wave again, with the short arrow that is left. Every now and then the particle is found beyond a wall it could not climb. This is tunneling.",
    { kind: "barrier", energy: 0.6667, wide: 0.5, labels: { wall: "V", energy: "E", width: "w" } },
    "In the sketch the wave runs along the dotted line of its energy E, which is lower than the wall V.",
    "How often? On the way through a wall of width w the arrow has shrunk by the factor e^(−q w/ħ). The chance is the square of that. So for a thick enough wall it is roughly",
    "e^(−2 q w/ħ)",
    "The 2 comes from squaring. (The exact formula has a number in front, but the exponential does nearly all the work.)"),
  work("One try in seven", ["Put in numbers. For an electron that lacks 1 eV, q/ħ is 5.1 for each nanometer. Let the wall be 0.2 nanometers thick, about one layer of atoms."], [
    ["2 q w/ħ = 2 × 5.1 × 0.2, about 2", "This is the power, without its minus sign."],
    ["e^(−2) = 0.14", "It is 1 divided by e², and e² is about 7.4. So one try in seven gets through."],
    ["Twice as thick: 0.14 × 0.14 = 0.02", "The exponent doubles, and e^(−4) is e^(−2) × e^(−2). So the chance is not halved but squared: one try in fifty.", "Now make the wall twice as thick. Is the chance half as large?"],
  ], "Each new layer lets through the same share of what is left."),
  work("Going deeper: where the 5.1 comes from", ["We want q/ħ, with q = √(2m(V − E)). The electron has the mass 9.11 × 10⁻³¹ kg, and it lacks 1 eV, which is 1.6 × 10⁻¹⁹ joules."], [
    ["2 × 9.11 × 10⁻³¹ × 1.6 × 10⁻¹⁹ = 2.9 × 10⁻⁴⁹", "This is q²."],
    ["q = √(29 × 10⁻⁵⁰) = 5.4 × 10⁻²⁵ kg m/s", "An even power of ten is easy to halve, so write 29 × 10⁻⁵⁰. The root of 29 is 5.4."],
    ["q/ħ = 5.4 × 10⁻²⁵ ÷ (1.05 × 10⁻³⁴) = 5.1 × 10⁹ per meter", "That is 5.1 for each nanometer."],
  ], "For another missing energy you only need its root. With 4 eV missing, q is twice as large."),
  read("Light leaks too",
    "Light does the same thing. In a glass prism it can be thrown back completely by the inner surface. For that light the air behind the glass is a forbidden region, in which its field only dies away.",
    "Bring a second prism very close, without touching. Now the forbidden region is a thin wall, and some light crosses the gap, along the thin line on the right.",
    { kind: "pair", names: ["One prism", "With a second"], left: prisms(false), right: prisms(true) }),
  graph("How thick is too thick?", "Change how high the barrier is above the electron's energy, and see what the thickness does.", "tunnel", "With 1 eV missing, each 0.22 nanometers of extra thickness cuts the chance tenfold. With 4 or 5 eV missing, as for the electrons in a metal, about 0.1 nanometers is enough to do it. That is less than the width of an atom."),
  number("In a tunneling microscope the current through the gap drops tenfold for every 0.1 nm of extra distance. The tip is pulled back by 0.3 nm. How many times smaller is the current now?", 1000, "times", "0.3 nm is three steps of 0.1 nm. Each step divides by 10.", "10 × 10 × 10 = 1,000. So a tip gliding over a surface feels a bump of a hundredth of the size of an atom. That is how we can map surfaces atom by atom, with a tip that itself ends in a single atom."),
  read("Why uranium is still here",
    "A uranium nucleus can throw out an alpha particle, a tight group of two protons and two neutrons. It comes out with about 4.2 MeV of energy (millions of electronvolts).",
    "But here is a puzzle. Outside the nucleus the alpha is pushed away by electric repulsion, plus against plus. So its potential energy rises as it comes closer, and close to the nucleus that hill is nearly 30 MeV high. Behind it lies a deep pit, where the strong pull of the nucleus wins. The dotted line in the sketch is the energy of the alpha.",
    { kind: "curves", x: [0, 80], y: [-8, 32], names: ["distance from the center", "energy"], curves: [{ of: "step(x - 9) (259 / (x + 0.0001) + 60) - 60", tone: "gold", name: "hill" }], land: true, levels: [{ y: 4.2, name: "E", tone: "purple", from: 0, to: 80 }], also: [{ text: "4.2 MeV", at: [90.5, 4.2], tone: "purple", name: "E" },
      { text: "pit", at: [4.4, -4.6], name: "pit" }, { text: "nearly 30 MeV", at: [28, 28.6], name: "top" }, { dot: [4.4, 4.2], tone: "orange", size: 1.8, name: "alpha" }, { arrow: [[66, 7.4], [78, 7.4]], tone: "orange", label: "alpha", name: "alpha" },
    ], alt: "A graph of the energy of an alpha particle against its distance from the center of the nucleus. Inside there is a deep pit. At its edge stands a steep wall, nearly 30 MeV high, and from there a hill slopes down farther and farther out. A dotted level line at 4.2 MeV, the energy of the alpha, starts in the pit, runs through the hill and comes out of it far away." },
    "If the alpha had come over the top, it would have rolled down the whole hill outside. It would have come down with 30. How did it get out with 4?"),
  work("Billions of years", ["It went through. Picture the alpha inside, hitting the wall again and again. How long will it take? Powers of ten will do."], [
    ["About 10²¹ hits a second", "The alpha moves at some 10⁷ meters a second, and the nucleus is only about 10⁻¹⁴ meters across. Divide the speed by the distance."],
    ["Chance at each hit: about 1 in 10³⁸", "This is our e^(−2 q w/ħ). The hill is not equally high everywhere, so one cuts it into thin slices and adds up their powers. The sum is about −87."],
    ["10³⁸ ÷ 10²¹ = 10¹⁷ seconds", "One hit in 10³⁸ gets through, and there are 10²¹ hits in each second.", "How many seconds until one hit succeeds, on average?"],
    ["About 3 × 10⁹ years", "A year has about 3 × 10⁷ seconds. So it takes some billions of years."],
  ], "Half of all uranium-238 is gone after 4.5 billion years, about the age of the Earth. That is why there is still some in the ground."),
  read("Twice the energy",
    "One kind of polonium sends out alphas with 8.8 MeV instead of 4.2, about twice as much. For them the forbidden stretch is much thinner, because the hill falls below 8.8 MeV much closer to the nucleus than it falls below 4.2. And less of the hill stands above them. So the power of e comes to about −34 instead of −87.",
    "That does not sound like much. But e^(−34) is about 1 in 10¹⁵, and no longer 1 in 10³⁸. This polonium lasts less than a millionth of a second.",
    "The energy changes by a factor of two, and the lifetime by a factor of more than 10²³! Only an exponential can do that. When George Gamow, and separately Ronald Gurney and Edward Condon, explained this in 1928, it was the first time quantum mechanics had reached inside the nucleus."),
  work("Going deeper: the hill in five slices", ["Where does the 87 for uranium come from? Let us add it up. Nuclei are measured in femtometers, fm. One is 10⁻¹⁵ meters. Let the hill begin 9 fm from the center.",
    { kind: "curves", x: [0, 70], y: [0, 32], names: ["r in fm", "MeV"], curves: [{ of: "259 / x", from: 9, to: 70, tone: "gold", name: "hill" }], levels: [{ y: 4.2, name: "E", tone: "purple" }], marks: [{ x: 9, name: "begin", drop: ["9", "29"] }, { x: 61.67, name: "end", drop: ["62", ""] }], also: [
      { text: "4.2", at: [-4, 4.2], tone: "purple", name: "E" }, { line: [[9, 4.2], [9, 28.78]], tone: "gold", name: "hill" },
      ...([[9, 20, "35"], [20, 30, "22"], [30, 40, "16"], [40, 50, "11"], [50, 62, "7"]] as const).flatMap(([a, b, says], i): Part[] => {
        const top = 518 / (a + b), name = i ? "slices" : "slice 1";
        return [{ line: [[a, 4.2], [b, 4.2], [b, top], [a, top]], closed: true, fill: true, weight: "thin", tone: i ? "blue" : "orange", name }, { text: says, at: [(a + b) / 2, 2], tone: i ? "blue" : "orange", name }];
      }),
    ], alt: "A graph of the hill, 259 divided by r. It begins 9 fm from the center, 29 MeV high, and has come down to 4.2 MeV at 62 fm. Between the hill and the level line at 4.2 MeV stand five slices, from 9 to 20, 30, 40, 50 and 62 fm, each as high as the hill in its middle. Below them stand their powers: 35, 22, 16, 11 and 7." }], [
    ["The hill is 259/r MeV high, with r in fm", "Two single charges that repel each other have 1.44 MeV at 1 fm, and 1.44/r at r. The alpha has 2 charges, and the rest of the uranium has 90. And 2 × 90 × 1.44 is 259.", point("hill")],
    ["The forbidden stretch goes from 9 to 62 fm", "At 9 fm the hill is 259 ÷ 9 high, about 29 MeV. It has come down to 4.2 MeV where r is 259 ÷ 4.2, about 62.", "Where does the forbidden stretch end?", point("begin", "+end", "E")],
    ["With 1 MeV missing, 2 q/ħ is 0.87 for each fm", "For an electron that lacks 1 eV, q/ħ was 5.1 for each nanometer, a million fm. An alpha is 7,300 times as heavy, and a million times as much is missing. q goes with the root of both together, so it is 85,000 times as large. That makes 0.436 for each fm, and twice that is 0.87."],
    ["First slice, 9 to 20 fm: 0.87 × 3.7 × 11 = 35", "In the middle, at 14.5 fm, the hill is 17.9 MeV high. So 13.7 MeV are missing. We need the root of that, 3.7, and the slice is 11 fm wide.", point("+slice 1", "hill")],
    ["Up to 30, 40, 50 and 62 fm: 22, 16, 11 and 7", "The same for four more slices. Farther out less energy is missing, so they count for less and less.", point("+slices")],
    ["35 + 22 + 16 + 11 + 7 = 91", "Each slice cuts the chance by its own power of e. When powers of e are multiplied, the powers add.", point("slice 1", "slices")],
  ], "So five coarse slices give about 90. Let the hill begin 1 fm farther out, and it is 4 less. Nobody can say to a femtometer where it begins, and the 87 that fits the lifetime lies in between. When polonium throws out its alpha, 82 charges stay behind. With 8.8 MeV the forbidden stretch goes only from 9 to 27 fm, and the same sum gives about 33."),
  ask("Alpha particles leave uranium with 4.2 MeV, though the hill around the nucleus is nearly 30 MeV high. What does that show?", 0, [["They did not go over the top, but leaked through the barrier", "Right. If they had gone over the top, the hill would have pushed them down the far side to nearly 30 MeV."], ["They borrowed the missing energy and lost it again outside", "No measurement ever finds an extra 25 MeV. The energy is 4.2 MeV all along. The wave just does not vanish where V is bigger than E."], ["Most of their energy went into heat inside the nucleus", "Nothing is lost on the way. The alpha had only 4.2 MeV to begin with, which is why it takes so long to get out."]]),
  read("Where does force come from?",
    "A thrown ball does not look like a wave, and it obeys F = m a. If the wave is the deeper story, F = m a must be hidden in it. Let us look for it.",
    "Send a wide wave to the right (its crests are the blue lines in the sketch), through a region where V is higher at the top than at the bottom, by a small amount ΔV over the height D. A ball that flies through here would be pushed down, toward low V, and its path would bend, as the dotted line does. Will the wave bend too, and by the same amount?",
    { kind: "free", shows: "A region where the potential energy V is higher at the top than at the bottom. From the left comes a wide wave with upright crests. A dotted path of a ball enters level and bends down", parts: [
      { line: [[0, 0], [5.4, 0], [5.4, 3], [0, 3]], closed: true, fill: true, tone: "gold", weight: "none", name: "region" }, ...steps(5).map((n): Part => ({ line: [[-2.75 + 0.55 * n, 0.15], [-2.75 + 0.55 * n, 2.85]], tone: "blue", name: "crests" })),
      { arrow: [[-3.3, 1.5], [0.7, 1.5]], tone: "orange", weight: "thick", name: "way" }, { line: steps(21).map((n) => [0.9 + 0.23 * n, 1.5 - 0.0125 * (0.23 * n) ** 2 * 3.4]), dash: true, tone: "ink", name: "ball" }, { dot: [5.5, 0.6], size: 1.5, name: "ball" },
      { text: "V higher by ΔV", at: [2.7, 2.62], name: "high" }, { text: "V lower", at: [2.7, 0.32], name: "low" }, { span: [[5.4, 0], [5.4, 3]], away: -30, label: "D", side: "right", name: "D" },
    ] },
    "We find out in three moves. First: how far does the wave at the top fall behind? Second: how much do the crests lean because of that? Third: how much sideways momentum is that?"),
  work("The top falls behind", ["The wave is steady, so E is the same at the top and at the bottom. The wave runs along for a distance L."], [
    ["At the top p²/2m is smaller by ΔV", "There V is higher by ΔV, and the sum p²/2m + V must stay the same."],
    ["So p is smaller by ΔV/v", "For the lump we found the slope of p²/2m. It is p/m, which is v. So when p drops a little, p²/2m drops by v times as much. For a drop of ΔV, p must drop by ΔV/v.", "The slope of p²/2m is v. How much must p drop, so that p²/2m drops by ΔV?"],
    ["Over the distance L the hand turns by ΔV L/(v ħ) less", "In e^(i p x/ħ) the angle after the distance L is p L/ħ. Put the drop ΔV/v in the place of p."],
  ], "So the wave at the top is a little longer, and its hand has turned less than at the bottom. That was the first move."),
  read("The crests lean over",
    "A crest is a line of places where all the hands point the same way. In the sketch these are the blue lines, with their hands up. At the start it stands upright.",
    "Now look at it after the distance L. At the top the hand (the purple one) has not turned so far yet. To find one that points the same way as at the bottom, you must go a bit farther on. So the upper end of the crest is ahead of the lower end.",
    { kind: "free", shows: "Five crests, drawn as lines from bottom to top, with a clock hand at each end. All these hands point up. The first crest is upright, and each next one leans a little more to the right. Straight above the lower end of the last crest stands a hand that is still a quarter of a turn behind. An arrow square to the last crest points to the right and a little down", parts: [
      ...steps(5).flatMap((n): Part[] => [{ line: steps(7).map((k) => [(1.6 * n) / (1 - 0.0625 * (k / 6)), 0.4 * k]), tone: "blue", weight: "thick", name: "crests" }, ...([[1.6 * n, -0.85], [(1.6 * n) / 0.9375, 2.62]] as [number, number][]).map((at): Part => ({ arrow: [at, reach(0.62, 90, at)], weight: "thin", tone: "blue", name: "hands" }))]),
      { line: [[6.4, 0], [6.4, 3.6]], dash: true, tone: "quiet", name: "behind" }, { arrow: [[6.4, 3.6], [7.02, 3.6]], weight: "thin", tone: "purple", name: "behind" },
      { arrow: [reach(0.1, -10, [6.6, 1.2]), reach(1.9, -10, [6.6, 1.2])], tone: "orange", weight: "thick", name: "way" }, { span: [[0, -0.85], [6.4, -0.85]], away: -20, label: "L", side: "below", name: "L" },
      { text: "V higher", at: [2.4, 3.6], name: "high" }, { text: "V lower", at: [7.9, -0.55], name: "low" },
    ] },
    "Then the crests no longer stand upright. They are tilted, like a row of marchers in which one end takes longer steps. A wave runs at right angles to its crests, so the whole wave bends down, toward low V, along the orange arrow. That is the way the ball goes too. But by how much?"),
  work("Force comes out", ["The second move and the third. At the top the hand is behind by the angle ΔV L/(v ħ). The top is D above the bottom.",
    { kind: "free", shows: "On the left a crest that leans: its top is ahead of its lower end. On the right the arrow of the momentum p, turned down by the same angle, and the short piece that its tip has moved sideways", points: { B: [0, 0], T: [0, 3], C: [3 * Math.tan(LEAN), 3], O: [2.6, 2.5], P: [6, 2.5], Q: [2.6 + 3.4 * Math.cos(LEAN), 2.5 - 3.4 * Math.sin(LEAN)] }, rough: "The angle is drawn much too large.", parts: [
      { line: "B T", dash: true, tone: "quiet", label: "D", side: "left", name: "D" }, { line: "B C", tone: "blue", weight: "thick", name: "crest" }, { arrow: "T C", tone: "purple", label: "ΔV L/(v p)", side: "above", name: "ahead" }, { angle: "T B C", tone: "ink", name: "lean" },
      { arrow: "O P", dash: true, tone: "quiet", name: "before" }, { arrow: "O Q", tone: "orange", weight: "thick", label: "p", side: "below", name: "p" }, { angle: "P O Q", tone: "ink", name: "turned" }, { arrow: "P Q", tone: "green", label: "sideways", side: "right", name: "sideways" },
    ] }], [
    ["Top end ahead by ΔV L/(v ħ) ÷ (p/ħ) = ΔV L/(v p)", "The hand turns through p/ħ for each meter. To make up for the missing angle, the crest at the top must sit farther ahead by that angle divided by p/ħ. The ħ cancels.", point("+ahead", "crest")],
    ["The crest leans by the angle ΔV L/(v p D)", "A small angle is the way over divided by the height. A pole 1 meter high whose top is 1 centimeter over leans by 0.01 radians.", point("ahead", "D", "crest", "+lean")],
    ["The wave has turned down by the same angle", "It runs at right angles to its crests. Tilt the one, and the other tilts as much, like two edges of a book.", point("lean", "+before", "+p", "+turned")],
    ["Sideways momentum = p × angle = ΔV L/(v D)", "Turn the arrow of the momentum by a small angle, and its tip moves sideways by its length p times the angle.", point("+sideways", "p", "turned")],
    ["Sideways momentum = (ΔV/D) × (L/v)", "Sort the letters. L/v is the time it took. And ΔV/D is how steeply the potential energy rises, and that is the force. (To go up by D against a force F costs the energy F × D. So F is ΔV divided by D.)", "What is L/v? And what is ΔV/D?"],
  ], "So the momentum gained is force times time, which is Newton's law! F = m a says the same: the change of m v in each second is F. And ħ has canceled. That is why nobody needed to know about it for so long."),
  read("What we put in",
    "Notice what we put in: not the force, but the potential energy. The hands know only energies. Force is what comes out when the waves are short.",
    "Where did we use that they are short? We gave the wave at each height a p of its own, as if V stayed the same there. That is fair only if V hardly changes from one crest to the next. For a thrown ball the wave is some 10⁻³⁴ meters long, and no hill in the world changes over so short a distance.",
    "(For magnetic forces it goes the same way, with the vector potential doing the turning. We worked that out in the lesson “A field behind the field”, and the old push q v B came out.)"),
  ask("When does a particle's wave behave just like a ball obeying F = m a?", 1, [["When the particle moves almost at the speed of light", "Speed is not the test. Slow balls obey F = m a very well."], ["When the potential energy changes only slightly over one wavelength", "Right. Then the wave bends gently and its lumps follow Newton's path. When V jumps within a wavelength, you see reflections and tunneling instead."], ["Only when h is exactly zero", "h is what it is. It is enough that the wavelength is very small compared with the hills and valleys it runs through."]]),
  read("A spin that turns",
    "Here is one more use of the hidden hands. A particle with spin one half is a small magnet. In a magnetic field B, pointing up, it has the energy −μB if its spin points up and +μB if it points down, where μ (mu) says how strong the magnet is. (It takes work to turn a magnet against the field, just as with a compass needle.)",
    "Those are its two stationary states. Point the spin along the field and nothing happens: there is only one hand, and one hand alone nobody can see.",
    "Now point it sideways. A sideways spin is an equal mixture of up and down, each with amplitude 1/√2. That is our atom with two energies once more. So something will swing. What is it?"),
  work("Two hands, opposite ways", ["We start with a sideways spin and wait for a time t. What is the chance of finding it still pointing along its first direction?",
    { kind: "arrows", arrows: [{ label: "hand of up", name: "up", size: 0.5, angle: 48, tone: "blue" }, { label: "hand of down", name: "down", size: 0.5, angle: -48, tone: "gold" }], sum: "cos(μB t/ħ)", between: [{ of: ["up", "sum"], label: "" }, { of: ["down", "sum"], label: "" }], also: [{ text: "μB t/ħ", at: [0.23, 0.078], name: "angle" }, { text: "μB t/ħ", at: [0.23, -0.078], name: "angle" }] }], [
    ["The hand of up: e^(i μB t/ħ). The hand of down: e^(−i μB t/ħ)", "Put the energies −μB and +μB into e^(−i E t/ħ). For up, minus times minus is plus. So the two hands turn in opposite directions, through the angle μB t/ħ.", point("up", "down", "angle")],
    ["Each way: 1/√2 × 1/√2 = ½", "By up or by down, each way carries 1/√2 going in and 1/√2 coming out, and that makes a half, as it did for our atom.", point("up", "down")],
    ["Sum: ½ (e^(i μB t/ħ) + e^(−i μB t/ħ)) = cos(μB t/ħ)", "The parts up and down cancel. The parts across are a cosine each. So together two cosines, and half of that is one.", "The two arrows are mirror images, one turned up and one turned down by the same angle. What is left when you add them?", point("up", "down", "+sum")],
    ["Chance: cos²(μB t/ħ)", "Square it. At the start the angle is 0 and the chance is 1."],
    ["Pointing exactly the other way: sin²(μB t/ħ)", "Along any line a spin one half has only two answers. So this is the rest."],
  ], "So the chance goes from 1 down to 0 and up again, over and over. When it is 0, the spin points the other way for certain."),
  read("How fast does the spin turn?",
    "In the lesson on spin one half we found that a spin turned sideways through an angle θ has the chance cos²(θ/2). Compare that with cos²(μB t/ħ). So θ/2 is μB t/ħ, and this spin has turned through θ = 2μB t/ħ. In the sketch that is the purple bow around the field B.",
    { kind: "free", shows: "A magnetic field that points straight up, and a spin that lies level. It has turned around the field, along a circle, clockwise as seen from above", view: { turn: 0, lift: 32 }, points: { O: [0, 0, 0] }, parts: [
      { circle: "O", r: 2, around: [0, 0, 1], dash: true, tone: "quiet" }, { arrow: ["O", [0, 0, 2.1]], tone: "blue", label: "B", side: "right" }, { arrow: ["O", level(2, -20)], dash: true, tone: "gold", label: "at the start", name: "start" }, { arrow: ["O", level(2, -130)], tone: "orange", weight: "thick", label: "now" },
      { arc: "O", r: 1.05, from: -20, to: -126, around: [0, 0, 1], tip: true, tone: "purple", label: "2μB t/ħ", side: "below", name: "angle" }, { dot: "O" },
    ] },
    "That grows evenly with time. The spin goes around the field at a steady rate, just like a leaning top goes around the vertical. The old picture of a turning top comes out of two hands that you cannot see.",
    "Even the rate is the old one. In the lesson on magnetism in matter, a spinning magnet in a field went around at the rate μB/J, where J is its spin. Put in J = ħ/2 for a spin one half. Dividing by a half doubles, and there it is: 2μB/ħ."),
  read("Waiting is turning",
    "From cos² alone you could also think that the spin swings to and fro, like a pendulum. Does it really go around? Compare it with the last lesson. There we turned the machine about the vertical by φ, and the two arrows turned by φ/2 in opposite directions. Here nobody touched the machine. We only waited in a field, and got the same thing with φ = 2μB t/ħ. The two arrows say all there is to say about a spin. So it does what it does in a real turn: around and around, always the same way.",
    "So for a spin, time in a magnetic field is a turn about the direction of the field. That is how the neutrons in the last lesson were given their full turn."),
  graph("Watch muons turn", "A muon is like a heavy electron. It lives about 2.2 millionths of a second. Muons made in the decay of other particles, called pions, arrive with their spins lined up. Stop them in a block between the poles of a magnet, with the field at right angles to the spins. When a positive muon dies it throws out a positron, mostly in the direction its spin points. Put one counter on the side toward which the spins point at first, and change the field. What will the clicks do as time goes on?", "muonturn", "Without a field the clicks just die away. With a field they rise and fall as the spins sweep past the counter like the beam of a lighthouse. In a formula, the clicks go as e^(−t/τ) (1 + a cos(2μB t/ħ)), where a says how strongly the positrons prefer the direction of the spin. The first factor is the muons that are left. The second is 1 + a when the spins point at the counter and 1 − a when they point away. In the graph a is one third. Counting the humps tells you how fast the muons turn, and so how strong their magnet is. This was first done in 1957. Today the same trick is used the other way around, to feel the tiny magnetic fields inside materials."),
  number("The spin of a muon goes around 135.5 million times a second for each tesla of field. The humps in the counter come 0.5 millionths of a second apart. How strong is the field, in thousandths of a tesla?", 14.76, "thousandths of a tesla", "First find the turns per second: 1 ÷ 0.0000005. Then divide by 135.5 million.", "2 million ÷ 135.5 million = 0.01476 tesla."),
  read("What we have, and what we do not", "Look at how much came from one rule: an amplitude with energy E turns at the rate E/ħ. Waves of matter, conservation of energy, tunneling, Newton's law and the turning of a spin are all in it.", "Can we explain the rule itself? No. We used it for light, and it turned out to hold for electrons, atoms and nuclei too. Nobody knows why energy and turning should be the same thing. And nobody has seen a hand point anywhere. We see only how two of them differ.", "So far each state just turned by itself. In the next lesson the states begin to feed one another."),
], ["The amplitude of a state with energy E turns as e^(−i E t/ħ). Its length, and so every chance, stays the same.", "If a state decays with the average life τ, its arrow also shrinks, and its energy is blurred by about ħ/τ.", "Everything that changes comes from differences between energies.", "A moving particle has the amplitude e^(−i(E t − p x)/ħ), a wave with λ = h/p. In steady conditions it turns at one rate everywhere, and that is conservation of energy.", "Where V is bigger than E the wave dies away but does not vanish, so particles tunnel. Tiny changes in the barrier matter enormously.", "Where V changes slowly, waves bend just as F = m a says.", "In a magnetic field a sideways spin goes around at the rate 2μB/ħ."]);
