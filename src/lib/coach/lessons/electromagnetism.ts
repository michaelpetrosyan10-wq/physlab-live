/** The coach for "Electromagnetism". See README.md in the folder above. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "evenly", habit: "scaling", name: "Let it fall off evenly",
    thinking: "Twice as far, half as strong. Many things in life go that way, so it is the first guess for a force too.",
    why: [
      "Hold a lamp 1 m from a wall and look at the bright patch. At 2 m the same light covers a patch twice as wide and twice as high. That is 4 times the area, so each spot gets a quarter, not a half.",
      "A charge does the same in all directions. The skin of a ball around it grows with the square of the distance, and what goes through it is spread that thin.",
    ],
    fix: "Turn the distance into a factor first, then square it. Three times as far means 9 times as weak, and half as far means 4 times as strong.",
    always: "Square the distance factor before you divide.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The digits came out right, so the work looks done. But centimeters, millionths or powers of ten went along unturned, and k is made for meters and coulombs only.",
    why: [
      "A centimeter for a meter looks small. In a square it makes a factor of 10,000, for 100 × 100. That is the difference between an apple and a truck.",
      "With powers of ten the exponents are added when you multiply: 10⁻⁶ × 10⁻⁶ is 10⁻¹², not 10⁻⁶. One millionth of a millionth is much less than a millionth.",
    ],
    fix: "Before the first calculation write every number in meters, seconds and coulombs, with its power of ten beside it.",
    always: "First turn all into meters and coulombs, then calculate.",
  },
  {
    id: "like-electric", habit: "names", name: "Gave the magnet the rule of the electric field",
    thinking: "An electric field pushes a charge along its arrow, even when the charge is at rest. A magnetic field is drawn with arrows too, and magnets do pull iron nails that lie still. So the same rule seems to fit.",
    why: [
      "Bring a strong magnet near a charged balloon that hangs still. The balloon is drawn to it no more than to a plain spoon, and it makes no difference which pole you hold out. Magnets pull nails because the atoms of iron are magnets themselves, with electrons that move inside.",
      "In an old television a beam of electrons flew through magnetic coils. The beam bent to the side, at right angles to the field, never along it. That is how the picture was painted.",
    ],
    fix: "Ask two things: does the charge move, and does it move across the field? Only then is there a push, and it is at right angles to both.",
    always: "E pushes along. B pushes sideways, and only what moves across it.",
  },
  {
    id: "forgot-minus", habit: "direction", name: "Ended up on the opposite side",
    thinking: "You found the line, and that was the hard part. On which of its two sides the answer lies hangs on something small at the end: the sign of a charge, the minus in a law, or where the hand begins. Such a thing slips away easily.",
    why: [
      "A proton and an electron that fly side by side into the same magnet bend to opposite sides. You can see it in cloud chamber pictures, where two curls start at one point and wind in opposite ways.",
      "The hand rule gives the push on a plus charge, and only if the fingers begin along the velocity and curl toward the field. Begin with the field, and the thumb points the other way. For a minus charge the push is turned around once more.",
    ],
    fix: "Fingers along the velocity, curl toward the field, read the thumb. That is the push on a plus charge. Then look for every minus, and turn the answer around once for each.",
    always: "First the line, then the side. Count every minus.",
  },
  {
    id: "quiet-means-nothing", habit: "everyday", name: "Took quiet for empty",
    thinking: "You never feel an electric push from a stone, a glass of water or the Moon. So it seems that there is no electricity in them, or only a weak one, or one that does not reach far.",
    why: [
      "Comb dry hair and hold the comb over bits of paper. They jump up against the pull of the whole Earth. Yet you moved fewer than one electron in a billion.",
      "So the charges were there all along, in enormous amounts. Two teams that pull a rope with the same huge strength do not move it either. Quiet can mean that nothing is there, or that two huge things cancel.",
    ],
    fix: "Ask whether something is missing or whether it cancels. In ordinary matter it cancels, to an incredible accuracy.",
    always: "Quiet may mean balanced, not absent.",
  },
  {
    id: "solid-and-heavy", habit: "picture", name: "Trusted the picture of hard, heavy stuff",
    thinking: "Things feel solid and heavy. So you look for the reason in what you know from daily life: in hard stuff that fills the space, or in weight. In a kitchen that is quite enough.",
    why: [
      "If an atom were as wide as a stadium, its nucleus would be a pea in the middle, and all the rest a thin cloud of electrons. Fast particles shoot through thin gold foil as if hardly anything were there.",
      "And gravity? The whole Earth pulls on a nail, and a small magnet lifts it anyway. Between two atoms gravity is weaker still by a factor with more than 30 zeros.",
    ],
    fix: "Ask which charges come close to each other and how they push. Then add the quantum rule that electrons resist being squeezed.",
    always: "Hard means: electrons push back.",
  },
  {
    id: "only-a-part", habit: "part", name: "Counted only a part",
    thinking: "You looked at one part and got it right: one charge, one wall of the box, one of two fields, one number of a product. It is often the largest or the nearest part, so it seems to settle the matter.",
    why: [
      "Think of a room with several doors. If twenty people leave through one of them, you still do not know whether the room gets emptier. You have to count at every door, and those who come in count as minus.",
      "It is the same with charges and pushes. The strongest one does not decide alone. All of them together do.",
    ],
    fix: "Make a list of all charges, all walls or all pushes, give each its sign, and add them up at the end.",
    always: "Go through all the doors before you say what leaves.",
  },
  {
    id: "two-questions-as-one", habit: "names", name: "Took two questions for one",
    thinking: "Something moves or it does not. If it moves, it seems that it must also get out somewhere, and if nothing gets out, there seems to be nothing going on at all.",
    why: [
      "Stir a cup of tea. The tea goes around and around, and the cup stays just as full. So there is a lot of going around and no going out.",
      "Now think of a lawn sprinkler that shoots straight out in all directions. A lot goes out, and nothing goes around. The two have nothing to do with each other, so each needs its own test.",
    ],
    fix: "Ask twice. For the flux, walk over the closed surface and look what crosses it. For the circulation, walk along a loop and look what helps you along.",
    always: "Does it leave? Does it go around? Two questions, two answers.",
  },
  {
    id: "field-for-change", habit: "change", name: "Took the field for its change",
    thinking: "A strong magnet should have a strong effect, and a weak one a weak effect. So the size of the field, or of the flux, looks like the thing that counts.",
    why: [
      "Lay the strongest magnet you can find inside a coil with a small lamp. The lamp stays dark, for hours and days. Pull the magnet out quickly, and the lamp flashes.",
      "It has to be so. If a magnet at rest could drive a current, it would light the lamp forever without anyone paying. The energy comes from the hand that moves it.",
    ],
    fix: "Work out the flux before and after, take the difference and divide by the time. A steady flux gives nothing, however large it is.",
    always: "Not how much flux, but how fast it changes.",
  },
  {
    id: "one-way-push", habit: "viewpoint", name: "Let the push go only one way",
    thinking: "One of the two seems to be the doer and the other the one it is done to: the wire turns the needle, the magnet pulls the nail. The doer itself seems to stay out of it.",
    why: [
      "Put a magnet on one toy boat and a piece of iron on another, and let both float in a tub. The two boats meet in the middle. The iron pulls the magnet just as hard.",
      "It must be so. If only one of them were pushed, momentum would appear out of nothing. You could bolt both to one cart, and it would drive off by itself.",
    ],
    fix: "For every push write down its partner: the same strength, the other direction, on the other thing.",
    always: "Who pushes is pushed.",
  },
  {
    id: "current-means-charged", habit: "names", name: "Took a current for a charge",
    thinking: "Electricity is in the wire, so the wire must be charged. In daily talk current, charge and electricity are nearly the same word.",
    why: [
      "Hold bits of paper near a wire that runs from a battery to a small lamp. Nothing jumps, though a current flows. Hold them near a rubbed comb, and they jump, though nothing flows.",
      "In a wire the electrons drift past atoms that carry just as much plus. In every piece of the wire the sum is zero. It is like a crowd that walks through a hall: people move, and the hall is as full as before.",
    ],
    fix: "Ask separately: is there more of one kind than of the other? That is charge. Does one kind move past the other? That is current.",
    always: "Charge is a surplus. Current is a motion.",
  },
  {
    id: "wave-needs-help", habit: "everyday", name: "Thought a wave needs stuff or a pusher",
    thinking: "Waves on a lake need water, and sound needs air. A swing dies away when nobody pushes. So light, too, should need something that shakes, or somebody who keeps it going.",
    why: [
      "Between the stars there is about one atom in each thimble of space. If light needed stuff to shake, the night sky would be black. And a star can burn out while its light is still on the way. The light arrives all the same.",
      "For the fields no stuff is needed, because each one makes the other. A changing B makes E, and a changing E makes B, right there in empty space.",
    ],
    fix: "Ask what each field does to the other in the very place where they are. The source only starts the wave.",
    always: "Changing B makes E, changing E makes B. That is all light needs.",
  },
  {
    id: "same-for-all", habit: "viewpoint", name: "Forgot to ask who is looking",
    thinking: "You settled what is there for one person and gave the same answer to the other. A field seems to be a thing that is there or is not, whoever looks at it.",
    why: [
      "Somebody walks through a train and spills no coffee. For a passenger the cup moves at 1 m/s, for you on the platform at 31. Nobody is wrong. Speed is not a property of the cup alone.",
      "The magnetic part of a field hangs on speed. A charge that rests for you moves for someone who runs past, and a moving charge has a magnetic field. So the two must find different mixtures of E and B.",
    ],
    fix: "Name the observer first, then ask how the charge moves for this one person.",
    always: "At rest for whom? Moving for whom?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "You found a number on the way that was hard to get, and it looked like the goal. But the question asks for something that comes after it.",
    why: [
      "It happens most in chains: first a square, then a flux, then a rate, then a voltage. Each of them comes out as a neat number.",
      "The unit tells. A flux is in tesla times square meters. Only when it is divided by a time does it become volts. If the unit does not fit the question, a step is missing.",
    ],
    fix: "Say your number out loud with its unit and its meaning, and then read the last sentence of the question again.",
    always: "Number, unit, meaning. Then compare with the question.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then put them together the wrong way: multiplied where a division belongs, added where the rule multiplies, or took one number in the place of another. With small powers of ten nobody sees it at a glance.",
    why: [
      "Try an extreme. Let the field vanish ten times as quickly. Should the voltage grow or shrink? Or let one of two charges be zero. Then nothing pushes any more, so their product is right and their sum cannot be. Your formula must give the same answer as your common sense.",
      "The units help too. Newtons per coulomb divided by tesla gives meters per second. Multiplied, they give nothing that has a name.",
    ],
    fix: "Before you calculate, say in words: more of this gives more, or less, of that. Then see whether your formula does it.",
    always: "Make one number huge, or zero, and see where the answer goes.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "You worked with the sizes and left out where the arrows point. When all of them lie along one line and point the same way, that is right, and so it is in most sums of daily life.",
    why: [
      "Two people push a wardrobe with 100 N each. From the same side that makes 200 N. From opposite sides it makes nothing. At a right angle it makes 141 N, along the slanted line between them.",
      "So the sizes alone do not say what comes out. Fields from several charges add as arrows too, and that is why they can cancel.",
    ],
    fix: "Draw the arrows. Along one line add them with signs. At a right angle use Pythagoras. For a slant take only the part that counts.",
    always: "Draw it first. Sizes add only along one line.",
  },
];

/** A number below a line. With a power of ten it needs brackets, or a pocket calculator divides by the first part only. */
const under = (x: number, digits = 3) => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
const K = 9e9, E0 = 8.85e-12, QE = 1.6e-19, C = 3e8;
/** The force between two charges at rest, found from the energy: how it changes with the distance. */
const pushOf = (q1: number, q2: number, r: number) => -slope((x) => (K * q1 * q2) / x, r, r * 1e-4);

/** Same charges, another distance, or other charges. Nothing has to be put into the formula. */
function compareForces(r: Random): Made | null {
  // A grain of dust cannot hold the charge for a newton, so each thing gets forces of its own size.
  const [things, N, sizes, most] = r.pick([
    ["charged balls", "N", [0.2, 0.4, 0.6, 0.9, 1.2, 1.8, 2.4], 10], ["small charged spheres", "N", [0.2, 0.4, 0.6, 0.9, 1.2, 1.8, 2.4], 10], ["charges", "N", [3.6, 4.5, 7.2, 9, 12, 14.4, 18, 36], 100],
    ["charged balloons", "thousandths of a newton", [1.2, 1.8, 2.4, 3.6, 4.5, 7.2, 9, 12], 50], ["charged drops of oil", "billionths of a newton", [1.2, 1.8, 2.4, 3.6, 7.2, 14.4], 50], ["charged grains of dust", "billionths of a newton", [2.4, 3.6, 4.5, 7.2, 9, 12], 50],
  ] as const), F = r.pick(sizes), pull = r.chance(0.4), verb = pull ? "attract" : "repel";
  if (r.chance(0.6)) {
    const n = r.pick([2, 3, 4, 5, 6, 10]), nearer = r.chance(0.4), value = nearer ? F * n * n : F / (n * n), words = { 2: "a half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 10: "a tenth" }[n];
    if (value > most || (N !== "N" && [value, F / n].includes(1))) return null;
    return {
      question: `Two ${things} ${verb} each other with ${F} ${N}. You move them to ${nearer ? `${words} of the distance` : `${n} times the distance`}. What is the force now?`,
      right: { value, why: `The distance changes by a factor of ${n}, so the force changes by ${n} × ${n} = ${n * n}: ${F} ${nearer ? "×" : "/"} ${n * n} = ${num(value)} ${N}.` },
      wrong: [
        { value: nearer ? F * n : F / n, why: `You ${nearer ? "multiplied" : "divided"} by ${n} only once. The force goes with the square of the distance.`, mistake: "evenly", work: [`${F} ${nearer ? "×" : "/"} ${n} = ${num(nearer ? F * n : F / n)} ${N}`] },
        { value: nearer ? F / (n * n) : F * n * n, why: `That goes the wrong way. ${nearer ? "Closer together the force is stronger." : "Farther apart the force is weaker."}`, mistake: "upside-down", work: [`${F} ${nearer ? "/" : "×"} ${n * n} = ${num(nearer ? F / (n * n) : F * n * n)} ${N}`] },
        { value: n * n, why: `${n * n} is the factor. Now use it on the ${F} ${N}.`, mistake: "stopped-early", work: [`${n} × ${n} = ${n * n}`] },
      ],
      typed: { unit: N, hint: "Only the distance has changed. What does its square do?" },
      solution: [`Nothing has changed but the distance, so compare instead of calculating anew.`, `The distance is ${nearer ? `${words} of what it was` : `${n} times as large`}, so its square is ${nearer ? `1/${n * n}` : `${n * n} times`} as large.`, `The force has r² below the line: ${F} ${nearer ? "×" : "/"} ${n * n} = ${num(value)} ${N}.`],
      sense: nearer ? "Closer means stronger, and it grows quickly. That is why chemistry happens only when atoms nearly touch." : "Farther means weaker, but it never quite ends.",
      proof: () => { const q = Math.sqrt(F / K); return pushOf(q, q, nearer ? 1 / n : n); },
    };
  }
  const a = r.pick([2, 3, 4, 5]), b = r.pick([1, 2, 3]), value = F * a * b;
  if (value > most) return null;
  return {
    question: `Two ${things} ${verb} each other with ${F} ${N}. ${b === 1 ? `Now ${things === "charges" ? "one of them" : "the charge of one of them"} is made ${a} times as large` : `Now one charge is made ${a} times and the other ${b} times as large`}, at the same distance. What is the force now?`,
    right: { value, why: `The force grows with each charge: ${b === 1 ? `${a}` : `${a} × ${b} = ${a * b}`} times as much, so ${F} × ${a * b} = ${num(value)} ${N}.` },
    wrong: [
      { value: F * a * a * b * b, why: "You squared the factor. The distance comes in with its square, but each charge comes in only once.", mistake: "upside-down", work: [`${a * b} × ${a * b} = ${a * a * b * b}`, `${F} × ${a * a * b * b} = ${num(F * a * a * b * b)} ${N}`] },
      ...(b > 1 ? [{ value: F * (a + b), why: "You added the two factors. In the rule the charges are multiplied.", mistake: "upside-down", work: [`${a} + ${b} = ${a + b}`, `${F} × ${a + b} = ${num(F * (a + b))} ${N}`] }, { value: F * a, why: "You counted only one of the two charges.", mistake: "only-a-part", work: [`${F} × ${a} = ${num(F * a)} ${N}`] }] : []),
      { value: F, why: `The distance has not changed, but the ${b === 1 ? "charge has" : "charges have"}. The force grows with each charge.`, mistake: "only-a-part", work: ["Same distance, same force"] },
    ],
    typed: { unit: N, hint: "In k q₁ q₂ / r² each charge stands once, above the line." },
    solution: ["In the rule k q₁ q₂ / r² both charges stand above the line, each one once.", `So the force becomes ${b === 1 ? `${a}` : `${a} × ${b} = ${a * b}`} times as large.`, `${F} × ${a * b} = ${num(value)} ${N}.`],
    sense: `Think of a charge ${a} times as large as ${a} small ones side by side. Each of them gets its own push.`,
    proof: () => { let sum = 0; for (let i = 0; i < a * b; i++) sum += F; return sum; },
  };
}

/** Two charges, a distance, one formula, with all its powers of ten. */
function coulombOnce(r: Random): Made | null {
  if (r.chance(0.35)) {
    const [pair, z1, z2, dist, scale] = r.pick([["Two protons in a nucleus", 1, 1, [2, 3, 4, 5], -15], ["An electron and the nucleus of a hydrogen atom", 1, 1, [5.3], -11], ["The sodium and the chlorine ion in a grain of salt, each with one unit of charge,", 1, 1, [2.8], -10], ["A helium nucleus with 2 units of charge and a gold nucleus with 79", 2, 79, [5, 6, 8], -14], ["The magnesium and the oxygen ion in magnesia, each with 2 units of charge,", 2, 2, [2.1], -10]] as const);
    const d = r.pick(dist), R = d * 10 ** scale, F = (K * z1 * z2 * QE * QE) / (R * R), pow = String(scale).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]), out = scale < -13 ? 1 : 1e-9, unit = out === 1 ? "N" : "billionths of a newton";
    const top = z1 * z2 * QE * QE;
    return {
      question: `${pair} are about ${d} × 10${pow} m apart. One unit of charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹. How large is the electric force between them${out === 1 ? "" : ", in billionths of a newton"}?`,
      right: { value: F / out, why: `The charges multiplied give ${num(top)}, the distance squared ${num(R * R)}. So F = 9 × 10⁹ × ${num(top)} / ${under(R * R)} = ${num(F)} N.` },
      wrong: [
        { value: (K * top) / R / out, why: "The distance was not squared.", mistake: "evenly", work: [`9 × 10⁹ × ${num(top)} / (${d} × 10${pow}) = ${num((K * top) / R)} N`] },
        ...(z1 * z2 > 1 ? [{ value: F / (z1 * z2) / out, why: `That would be right for one unit of charge on each. Here there are ${z1} and ${z2}.`, mistake: "only-a-part", work: [`${num(F, 4)} / ${z1 * z2} = ${num(F / (z1 * z2))} N`] }] : []),
        { value: (F * d) / out, why: `You squared the power of ten in the distance but not the ${d} in front of it.`, mistake: "only-a-part", work: [`${num(top)} / (${d} × ${num(10 ** (2 * scale))}) = ${num(top / (d * 10 ** (2 * scale)))}`] },
        { value: (F / out) * 10, why: "One power of ten slipped away. When you divide, the exponents are subtracted, and minus a minus is plus.", mistake: "units-slip" },
      ],
      typed: { unit, hint: "First the product of the charges, then the square of the distance. Treat digits and powers of ten separately." },
      solution: [`The charges multiplied: ${z1 * z2 === 1 ? "" : `${z1} × ${z2} × `}(1.6 × 10⁻¹⁹)² = ${num(top)}.`, `The distance squared: (${d} × 10${pow})² = ${num(R * R)}.`, `Divide: ${num(top)} / ${under(R * R)} = ${num(top / (R * R))}.`, `Times k: 9 × 10⁹ × ${num(top / (R * R))} = ${num(F)} N${out === 1 ? "" : `, which is ${num(F / out)} billionths of a newton`}.`],
      sense: out === 1 ? `That is the weight of ${num(F / g, 2)} kg, acting on a thing far too small to see. ${z2 === 79 ? "Such pushes threw helium nuclei back from a gold foil around 1910. That is how the nucleus was found." : "Only the strong nuclear force can stand up to it."}` : "It sounds tiny, but the electron or ion is tiny too. It would give a free electron an unimaginable acceleration.",
      proof: () => pushOf(z1 * QE, z2 * QE, R) / out,
    };
  }
  const q1 = r.pick([0.1, 0.2, 0.3, 0.5, 1, 2, 3]), q2 = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), cm = r.pick([5, 10, 15, 20, 30, 40, 50]), R = cm / 100, F = (K * q1 * q2 * 1e-12) / (R * R);
  if (F < 0.01 || F > 12) return null;
  const things = r.pick(["Two small metal balls", "Two foam balls wrapped in foil", "Two charged balloons", "Two small spheres on glass rods"]);
  return {
    question: `${things} carry ${q1} and ${q2} millionths of a coulomb, both plus. Their centers are ${cm} cm apart. How hard do they push each other away? Take k = 9 × 10⁹.`,
    right: { value: F, why: `9 × 10⁹ × ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ / ${R}² = ${num(F)} N.` },
    wrong: [
      { value: (K * q1 * q2 * 1e-12) / R, why: "The distance was not squared.", mistake: "evenly", work: [`${num(K * q1 * q2 * 1e-12)} / ${R} = ${num((K * q1 * q2 * 1e-12) / R)} N`] },
      { value: F / 1e4, why: `You put in ${cm}, the centimeters. The k is made for meters, and ${cm} cm is ${R} m.`, mistake: "units-slip", work: [`${num(K * q1 * q2 * 1e-12)} / ${cm}² = ${num(F / 1e4)} N`] },
      { value: K * q1 * q2 * 1e-12, why: "That is k times the two charges. The square of the distance still has to go below it.", mistake: "stopped-early", work: [`9 × 10⁹ × ${num(q1 * q2)} × 10⁻¹² = ${num(K * q1 * q2 * 1e-12)}`] },
      { value: (K * (q1 + q2) * 1e-6) / (R * R), why: "You added the charges. The rule multiplies them.", mistake: "upside-down", work: [`${q1} + ${q2} = ${num(q1 + q2)}`] },
    ],
    typed: { unit: "N", hint: "Turn the distance into meters first. A millionth of a coulomb is 10⁻⁶ C." },
    solution: [`Meters first: ${cm} cm = ${R} m, and its square is ${num(R * R)}.`, `The charges multiplied: ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ = ${num(q1 * q2)} × 10⁻¹².`, `Times k: 9 × 10⁹ × ${num(q1 * q2)} × 10⁻¹² = ${num(K * q1 * q2 * 1e-12)}.`, `Divide by the square of the distance: ${num(K * q1 * q2 * 1e-12)} / ${under(R * R)} = ${num(F)} N.`],
    sense: `An apple weighs about 1 N. ${F > 3 ? "So these are strongly charged balls. Sparks would soon fly." : "So this is a force you can feel, from a charge far too small to see."}`,
    proof: () => pushOf(q1 * 1e-6, q2 * 1e-6, R),
  };
}

/** Floating on a charge, the place where nothing pulls, and two pushes at a right angle. */
function coulombStretch(r: Random): Made | null {
  const kind = r.int(0, 2), who = r.pick(["bead", "foam ball", "ball of foil", "plastic ball"]);
  if (kind === 0) {
    const m = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), q = r.pick([0.02, 0.05, 0.1, 0.2, 0.3]), Q = q * 1e-6, w = m * 1e-3 * g, R = Math.sqrt((K * Q * Q) / w), cm = R * 100;
    if (cm < 2 || cm > 60) return null;
    return {
      question: `A ${who} of ${m} g slides on an upright glass thread, without friction. Under it, at the foot of the thread, sits another one like it. Each carries ${q} millionths of a coulomb of plus charge. How many centimeters above the lower one does the upper one float?`,
      right: { value: cm, why: `The push must equal the weight, ${num(w)} N. From k q² / r² = ${num(w)} comes r² = ${num((K * Q * Q) / w)}, so r = ${num(R)} m.` },
      wrong: [
        { value: ((K * Q * Q) / w) * 100, why: "That is r², not r. The square root is still missing.", mistake: "stopped-early", work: [`${num(K * Q * Q)} / ${under(w)} = ${num((K * Q * Q) / w)}`] },
        { value: Math.sqrt((K * Q * Q) / (m * 1e-3)) * 100, why: `You put in the ${m} g as if they were a force. The weight is mass times 9.8.`, mistake: "units-slip", work: [`√(${num(K * Q * Q)} / ${under(m * 1e-3)}) = ${num(Math.sqrt((K * Q * Q) / (m * 1e-3)))} m`] },
        { value: Math.sqrt((K * Q * Q) / (m * g)) * 100, why: "The grams went in as kilograms. A gram is a thousandth of a kilogram.", mistake: "units-slip", work: [`√(${num(K * Q * Q)} / ${under(m * g)}) = ${num(Math.sqrt((K * Q * Q) / (m * g)))} m`] },
      ],
      typed: { unit: "cm", hint: "It floats where the electric push up is as large as the weight down. Solve that for r." },
      solution: [`The weight is ${num(m * 1e-3)} × 9.8 = ${num(w)} N, downward.`, `It floats where the push up is just as large: k q² / r² = ${num(w)}.`, `k q² = 9 × 10⁹ × (${num(Q)})² = ${num(K * Q * Q)}, so r² = ${num(K * Q * Q)} / ${under(w)} = ${num((K * Q * Q) / w)}.`, `The root is r = ${num(R)} m, or ${num(cm)} cm.`],
      sense: "Push it down a little and it springs back up, because closer means stronger. Lift it, and it sinks back. So it really floats at this height.",
      proof: () => 100 * solve((x) => pushOf(Q, Q, x) - w, 0.001, 5),
    };
  }
  if (kind === 1) {
    const n = r.pick([2, 3, 4, 9, 16, 25]), d = r.pick([6, 9, 12, 15, 20, 24, 30, 36, 40]), x = d / (1 + Math.sqrt(n));
    return {
      question: `Two plus charges sit ${d} cm apart. The right one is ${n} times as large as the left one. Somewhere on the line between them a third charge would feel no force at all. How far from the left one is that place, in centimeters?`,
      right: { value: x, why: `The two pushes cancel where the right one is √${n} = ${num(Math.sqrt(n))} times as far away as the left one. So the ${d} cm are split 1 to ${num(Math.sqrt(n))}.` },
      wrong: [
        { value: d / (1 + n), why: `You split the distance 1 to ${n}. But with ${n} times the distance the large charge would be ${n * n} times weaker, not ${n} times.`, mistake: "evenly", work: [`${d} / (1 + ${n}) = ${num(d / (1 + n))} cm`] },
        { value: d - x, why: "That is the distance from the larger charge. The quiet place lies closer to the small one.", mistake: "stopped-early", work: [`${d} − ${num(x)} = ${num(d - x)} cm`] },
        { value: d / 2, why: "Halfway the distances are equal, but the charges are not. There the larger one wins.", mistake: "only-a-part", work: [`${d} / 2 = ${num(d / 2)} cm`] },
      ],
      typed: { unit: "cm", hint: "Call the distances a and b. The pushes cancel when 1 / a² equals the larger charge over b²." },
      solution: [`Between them the two pushes point against each other. They cancel where 1 / a² = ${n} / b².`, `So b² = ${n} a², and b = ${num(Math.sqrt(n))} a.`, `Together a + b = ${d} cm, so ${num(1 + Math.sqrt(n))} a = ${d}.`, `a = ${num(x)} cm from the smaller charge.`],
      sense: `Check the pushes: 1 / ${num(x, 4)}² = ${num(1 / x ** 2)} and ${n} / ${num(d - x, 4)}² = ${num(n / (d - x) ** 2)}. It does not matter how large the third charge is, or which sign it has.`,
      proof: () => solve((a) => n / (d - a) ** 2 - 1 / a ** 2, d * 0.01, d * 0.99),
    };
  }
  const [a, b] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [8, 15], [2, 2], [5, 5]] as const), scale = r.pick([0.1, 0.05, 0.02]), A = round(a * scale), B = round(b * scale), near = r.chance(0.5), n = near ? 2 : 1;
  const q = near ? `The charge on the right is then moved to half its distance. How strong is the total push now?` : "How strong is the total push?", big = Math.hypot(A * n * n, B);
  return {
    question: `A small charged ${who} hangs in the corner of a frame. A charge to the right of it pushes it to the left with ${A} N, and a charge below it pushes it up with ${B} N. ${q}`,
    right: { value: big, why: `${near ? `At half the distance the first push is 4 × ${A} = ${num(4 * A)} N. ` : ""}The two are at a right angle: √(${num(A * n * n)}² + ${B}²) = ${num(big)} N.` },
    wrong: [
      { value: A * n * n + B, why: "You added the sizes. The two pushes stand at a right angle, so the total is smaller than their sum.", mistake: "arrows-as-numbers", work: [`${num(A * n * n)} + ${B} = ${num(A * n * n + B)} N`] },
      ...(near ? [{ value: Math.hypot(2 * A, B), why: "Half the distance does not double the push, it makes it 4 times as strong.", mistake: "evenly", work: [`√(${num(2 * A)}² + ${B}²) = ${num(Math.hypot(2 * A, B))} N`] }, { value: Math.hypot(A, B), why: "That was the total before the charge was moved.", mistake: "stopped-early", work: [`√(${A}² + ${B}²) = ${num(Math.hypot(A, B))} N`] }] : []),
      { value: Math.max(A * n * n, B), why: "That is only the stronger of the two. The other one is there as well.", mistake: "only-a-part", work: [`The stronger one wins: ${num(Math.max(A * n * n, B))} N`] },
    ],
    typed: { unit: "N", hint: "Each charge pushes as if the other were not there. Then add the two arrows." },
    solution: ["Each charge pushes as if it were alone. That is superposition. The two pushes are then added as arrows.", near ? `Only the first has changed. Half the distance means 4 times the push: 4 × ${A} = ${num(4 * A)} N to the left.` : `One points to the left with ${A} N, the other up with ${B} N.`, `They stand at a right angle, so use Pythagoras: ${num(A * n * n)}² + ${B}² = ${num((A * n * n) ** 2 + B * B, 4)}.`, `The root is ${num(big)} N, along the slanted line up and to the left.`],
    sense: `It is more than the larger one, ${num(Math.max(A * n * n, B))} N, and less than the sum, ${num(A * n * n + B)} N.`,
    proof: () => { const ang = Math.atan2(B, A * n * n); return A * n * n * Math.cos(ang) + B * Math.sin(ang); },
  };
}

/** Charge in one gram of iron: its electrons alone, in coulombs. */
const IRON = 45000;
/** How many electrons make a charge, and how small a share of all of them that is. */
function countElectrons(r: Random, level: 1 | 2 | 3): Made {
  if (level === 1) {
    const n = r.pick([1, 2, 3, 4, 5, 6, 8]), p = r.pick([8, 9, 10, 11, 12]), N = n * 10 ** p, [thing, verb] = r.pick([["A balloon is rubbed on wool and picks up", "minus"], ["A comb runs through dry hair and takes up", "minus"], ["A glass rod is rubbed with silk and loses", "plus"], ["You walk over a carpet in dry air, and your body takes up", "minus"]] as const);
    const unit = p < 10 ? 1e-12 : 1e-9, word = p < 10 ? "trillionths" : "billionths", value = (N * QE) / unit;
    return {
      question: `${thing} ${n === 1 ? "" : `${n} × `}10${"⁸ ⁹ ¹⁰ ¹¹ ¹²".split(" ")[p - 8]} electrons. Each electron has a charge of 1.6 × 10⁻¹⁹ C in size. How large is the charge now, in ${word} of a coulomb, leaving out the sign?`,
      right: { value, why: `${num(N)} × 1.6 × 10⁻¹⁹ = ${num(N * QE)} C. It is ${verb}, because electrons are minus and ${verb === "plus" ? "some of them are gone" : "there are too many of them"}.` },
      wrong: [
        { value: 1.6 * n, why: "The digits alone do not make the size. The powers of ten have to be put together and compared with the unit.", mistake: "units-slip", work: [`${n} × 1.6 = ${num(1.6 * n)}`] },
        { value: value / 10, why: "One power of ten slipped away. When you multiply, the exponents are added.", mistake: "units-slip" },
        { value: value / 1000, why: `That would be the number for a unit a thousand times as large. One of the ${word} of a coulomb is 10${p < 10 ? "⁻¹²" : "⁻⁹"} C.`, mistake: "units-slip" },
      ],
      typed: { unit: `${word} of a coulomb`, hint: `Multiply. Then see how many times 10${p < 10 ? "⁻¹²" : "⁻⁹"} is in it.` },
      solution: [`Every electron brings 1.6 × 10⁻¹⁹ C, so multiply: ${num(N)} × 1.6 × 10⁻¹⁹ = ${num(N * QE)} C.`, `One of the ${word} is 10${p < 10 ? "⁻¹²" : "⁻⁹"} C, so that is ${num(value)} of them.`],
      sense: "So many electrons, and still a tiny charge. In each gram of ordinary matter there are about 3 × 10²³ of them.",
      proof: () => { const pairs = N / 1e6; let sum = 0; for (let i = 0; i < 1000; i++) sum += (pairs / 1000) * 1e6 * QE; return sum / unit; },
    };
  }
  if (level === 2) {
    const grams = r.pick([1, 2, 5, 10, 20, 50]), micro = r.pick([0.1, 0.2, 0.5, 1, 2]), thing = grams < 3 ? "paper clip" : grams < 15 ? "coin" : "spoon", all = grams * IRON, share = all / (micro * 1e-6), tiny = micro === 1 ? "1 millionth" : `${micro} millionths`;
    return {
      question: `The electrons in a steel ${thing} of ${many(grams, "gram")} carry ${num(all)} coulombs of minus charge, and its nuclei just as much plus. You charge it until little sparks fly. That is a surplus of ${tiny} of a coulomb. One electron in how many is then too much, in billions?`,
      right: { value: share / 1e9, why: `${num(all)} / (${micro} × 10⁻⁶) = ${num(share)}. So there is one extra electron for every ${num(share)}.` },
      wrong: [
        { value: share / 1e15, why: `The surplus is ${tiny} of a coulomb. The factor 10⁻⁶ went missing.`, mistake: "units-slip", work: [`${num(all)} / ${micro} = ${num(all / micro)}`] },
        { value: micro * 1e-6 * all, why: "You multiplied. To see how many times the one fits into the other, divide.", mistake: "upside-down", work: [`${num(all)} × ${micro} × 10⁻⁶ = ${num(all * micro * 1e-6)}`] },
        { value: share / 1e10, why: "One power of ten slipped away on the way.", mistake: "units-slip" },
      ],
      typed: { unit: "billion", hint: "How many times does the small surplus fit into the whole charge?" },
      solution: [`All the electrons together: ${num(all)} C. The surplus: ${micro} × 10⁻⁶ C.`, `Divide the whole by the surplus: ${num(all)} / (${micro} × 10⁻⁶) = ${num(share)}.`, `So one electron in ${num(share)} is too much. In billions that is ${num(share / 1e9)}.`],
      sense: "Such a tiny upset already makes sparks. It shows how strong the force is, and how fine the balance is in things that do nothing.",
      proof: () => solve((x) => all / (x * 1e9) - micro * 1e-6, 1e-3, 1e12),
    };
  }
  const m = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 5, 10, 20, 50]), G = 6.67e-11, q = m * Math.sqrt(G / K), pair = r.pick(m >= 5 && m <= 20 ? ["Two iron balls", "Two stones", "Two buckets of water"] : ["Two iron balls", "Two lead balls", "Two stones"]);
  return {
    question: `${pair} of ${m} kg each float far from everything else and pull each other by gravity. How much charge would each of them need, in trillionths of a coulomb (10⁻¹² C), so that the electric push just cancels the pull? Take G = 6.67 × 10⁻¹¹ and k = 9 × 10⁹.`,
    right: { value: q * 1e12, why: `The distance drops out: k q² = G m². So q = m √(G / k) = ${m} × 8.61 × 10⁻¹¹ = ${num(q)} C.` },
    wrong: [
      { value: q * q * 1e12, why: "That is q², not q. The root has to be taken.", mistake: "stopped-early", work: [`G m² / k = ${num(q * q)}`] },
      { value: q * 1e13, why: "One power of ten slipped away. The root of 10⁻²⁰ is 10⁻¹⁰.", mistake: "units-slip" },
      { value: m * Math.sqrt(K / G), why: "The fraction is upside down. Gravity is the weak one, so a tiny charge must do.", mistake: "upside-down", work: [`${m} × √(k / G) = ${num(m * Math.sqrt(K / G))}`] },
    ],
    typed: { unit: "trillionths of a coulomb", hint: "Set k q² / r² equal to G m² / r². What happens to the distance?" },
    solution: ["Both forces fall off with the square of the distance: k q² / r² = G m² / r². So the distance drops out.", `q² = (G / k) m², and √(G / k) = √(6.67 × 10⁻¹¹ / (9 × 10⁹)) = 8.61 × 10⁻¹¹.`, `q = 8.61 × 10⁻¹¹ × ${m} = ${num(q)} C, which is ${num(q * 1e12)} trillionths of a coulomb.`],
    sense: `That is only about ${num(round(q / QE, 2))} electrons out of some 10²³ in every gram. So where gravity rules, as between planets, the charges must be balanced better than anyone could ever set them by hand.`,
    proof: () => 1e12 * solve((x) => pushOf(x, x, 1) - G * m * m, 0, m * 1e-9),
  };
}

const balance = fromCases({
  1: [
    (r) => {
      const [one, two] = r.pick([["the Earth", "the Moon"], ["the Sun", "the Earth"], ["Jupiter", "its moon Io"], ["two stars", ""], ["our galaxy", "the galaxy in Andromeda"]] as const), both = two ? `${one} and ${two}` : one;
      return {
        question: `Between two protons the electric force is about 10³⁶ times as strong as gravity. ${capital(both)} are full of protons. Why does gravity, and not electricity, hold them together?`,
        right: ["Their plus and minus charges balance almost exactly", "So the electric pushes and pulls cancel. Mass has only one sign, so gravity adds up from every bit of matter. Charge has two."],
        wrong: [["At such distances electricity has died away, and gravity has not", "Both fall off with the square of the distance, so distance changes nothing between the two.", "quiet-means-nothing"], ["There are no charges in such large bodies, only mass", "All matter is made of charges, down to the last atom. They cancel, but they are there.", "quiet-means-nothing"]],
        solution: ["Compare how the two forces add up.", "Every bit of mass pulls every other bit. There is no minus mass, so the pulls only add.", "Charges come in two kinds. Each atom has as much plus in its nucleus as minus in its electrons.", "From far away an atom pushes with one kind and pulls with the other, and the two cancel. Gravity is what is left."],
        sense: "The weakest of the forces rules the sky, because it is the only one that cannot be cancelled.",
        because: "Upset the balance only a little, and electricity would win at once. One electron too many in a billion billion would already match gravity.",
      };
    },
    (r) => {
      const [thing, seen] = r.pick([["A glass of water", "stands quietly on the table"], ["A gold ring", "lies in a drawer"], ["A stone", "lies on the path"], ["Your hand", "rests on your knee"]] as const);
      return {
        question: `${thing} ${seen}, and no electric force can be noticed. What can you say about the charges in it?`,
        right: ["There are huge amounts, but they balance", "Every atom in it consists of charges of both kinds. What you notice is only the difference, and that is nearly zero."],
        wrong: [["There are none, or one would feel them", "One feels only a surplus of one kind. Every atom holds plus and minus.", "quiet-means-nothing"], ["There are a few, but too weak to notice", "They are many, and strong. In one gram the electrons alone carry about 50,000 coulombs.", "quiet-means-nothing"]],
        solution: ["All matter is made of atoms, and each atom of a plus nucleus and minus electrons.", "Plus pushes where minus pulls. From outside the two cancel.", "So quiet means balanced. The charges themselves are there in enormous amounts."],
        sense: "If one electron in a million were missing in two paper clips a meter apart, the push between them would equal the weight of a freight train.",
        because: "Rub it with a cloth, and it begins to pull bits of dust. You have not made any charge, only moved a little of what was there.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["A comb is pulled through dry hair", "the comb is minus"], ["A balloon is rubbed on a sweater", "the balloon is minus"], ["A plastic ruler is rubbed with wool", "the ruler is minus"]] as const);
      return {
        question: `${a}, and afterward ${b}. What has happened?`,
        right: ["Electrons have moved over to it", "Charge is never made by rubbing. It only changes places. So the other side is now plus by as much."],
        wrong: [["Rubbing has made new minus charge", "Nobody has ever seen a lone charge being made. What the one side gains, the other has lost.", "only-a-part"], ["Its protons have been rubbed off", "The protons sit deep in the nuclei. Only the electrons on the outside can change places.", "solid-and-heavy"]],
        solution: ["Before rubbing both things are balanced.", "Where they touch, some electrons go over to the side that holds them more strongly.", "That side has now too many electrons and is minus. The other side has too few and is plus.", "Together they are as balanced as before."],
        sense: "That is why hair stands up after combing: every hair is short of a few electrons, so all of them are plus and push each other away.",
        because: "Bring the two back together, and they pull each other and grow quiet again. If new charge had been made, something would be left over.",
      };
    },
  ],
  2: [
    (r) => {
      const story = r.pick(["You lean on a wall, and your hand does not sink into it. What really holds the hand back?", "A book lies on a table and does not fall through. What really holds it up?", "You stand on a floor, though its atoms are nearly empty. What really holds you up?", "A hammer comes down on a nail and does not pass through it. What really stops the hammer?"]);
      return {
        question: story,
        right: ["The electrons of the two resist being squeezed together", "When surfaces come close, plus and minus no longer cancel perfectly, and the electrons repel. And by a quantum rule they do not let themselves be crowded."],
        wrong: [["The atoms are hard little balls that fill the space", "An atom is nearly empty: a tiny nucleus and a thin cloud. Hardness is a push, not a stuff.", "solid-and-heavy"], ["Gravity keeps the atoms of the solid thing in their places", "Between atoms gravity is weaker than electricity by more than 30 zeros. It has no part in this.", "solid-and-heavy"]],
        solution: ["Go down to the atoms. Each is a tiny nucleus with a thin cloud of electrons.", "From afar an atom is neutral. When two clouds come very close, their electrons push each other away.", "A quantum rule adds to this: electrons do not go into the same state, and squeezing them costs energy.", "This push grows quickly as they come nearer, and holds up you, the book or the hammer."],
        sense: "So touching something always means being held off by electric and quantum pushes, a tiny gap away.",
        because: "Neutrinos do not feel the electric force, and they fly through tables, walls and the whole Earth. Without that push you would fall through too.",
      };
    },
    (r) => {
      const [nuc, Z] = r.pick([["iron", 26], ["gold", 79], ["lead", 82], ["silver", 47]] as const);
      return {
        question: `In the nucleus of ${nuc}, ${Z} protons sit packed together, all plus. Why does it not fly apart?`,
        right: ["At such a small distance the nuclear force is stronger", "It beats the electric push there. It holds protons and neutrons alike, but only when they nearly touch."],
        wrong: [["The electrons around the nucleus hold it together from outside", "They are ten thousand times farther out, and they pull equally on all sides. That cannot hold anything together.", "only-a-part"], ["At such small distances like charges no longer repel", "They repel more strongly than anywhere else: with about 60 N for two protons that touch.", "quiet-means-nothing"]],
        solution: ["The protons do push each other, and very hard, because they are so close.", "So there must be another force that is stronger at this distance. It is the nuclear force.", "It reaches only to the nearest neighbors. The neutrons help: they hold on to others and push nobody.", "In a very large nucleus the far-reaching push begins to win. That is why there are no stable nuclei beyond lead and bismuth."],
        sense: "The electric energy stored in heavy nuclei is what comes out when uranium splits.",
        because: "Neutrons and protons stick together in small groups even without any electrons around, as the helium nuclei that fly out of radium show.",
      };
    },
    (r) => {
      const atom = r.pick(["a hydrogen atom", "a helium atom", "any atom"]);
      return {
        question: `In ${atom} the plus nucleus pulls ${atom === "a hydrogen atom" ? "the" : "every"} minus electron. Why does ${atom === "a hydrogen atom" ? "the electron not just fall" : "none of them just fall"} in and stay there?`,
        right: ["Squeezing an electron into less space costs energy", "This is quantum mechanics: shut into a smaller space, it must move faster. At some point that costs more than the fall gives. The atom has the size at which the pull and this resistance balance."],
        wrong: [["The electric force gets weak close to the nucleus", "It gets stronger and stronger, with the square of the distance. The pull is not what stops it.", "quiet-means-nothing"], ["The nucleus is hard, and the electron bounces off", "Nothing solid is in the way. In fact an electron is now and then found inside the nucleus.", "solid-and-heavy"]],
        solution: ["The electric rule alone would let it fall in, for the pull only gets stronger.", "Quantum mechanics adds something: the smaller the space for an electron, the faster it must move.", "So squeezing it closer costs energy of motion. At some size this costs just as much as the pull gains.", "That is the size of the atom, about 10⁻¹⁰ m."],
        sense: "No matter how cold you make it, an atom keeps its size. There is no way to take this motion out of it.",
        because: "All hydrogen atoms in the universe have the same size. An electron that could circle and fall in as it pleases would give atoms of every size.",
      };
    },
  ],
  3: [
    (r) => {
      const [charged, light] = r.pick([["A rubbed comb", "bits of paper"], ["A charged balloon", "a wall, and sticks to it"], ["A rubbed plastic rod", "a thin stream of water, which bends toward it"]] as const);
      return {
        question: `${charged} pulls ${light}. The thing that is pulled is neutral. How can a charge pull something neutral?`,
        right: ["Its own charges shift: the opposite kind comes nearer", "Near counts more than far, so the pull on the near kind is stronger than the push on the far kind. A small pull is left over."],
        wrong: [["It cannot really be neutral, or nothing would happen", "It has as much plus as minus, and still something happens, because the two are not at the same distance any more.", "quiet-means-nothing"], ["Electrons jump over and make it opposite", "If they jumped, both would soon have the same sign and push each other away. That does happen now and then, a moment later.", "only-a-part"]],
        solution: ["In a neutral thing plus and minus are equal in amount.", "The charge outside pulls on one kind and pushes the other. Each atom is stretched a little.", "Now the opposite kind is a little nearer. The force falls off with the square of the distance, so the near kind is pulled more than the far kind is pushed.", "What is left is always a pull, whatever sign the charged thing has."],
        sense: "The same leftovers between neutral atoms make glue stick and water hold together in drops.",
        because: "Turn the sign of the charged thing around, and the other kind comes nearer instead. Again the near one is the opposite kind, and again it is a pull. That is what one sees.",
      };
    },
    (r) => {
      const [what, part] = r.pick([["Most of the energy from splitting uranium shows up", "as motion of the two pieces that fly apart"], ["When a uranium nucleus splits, its two halves race apart", "with a few percent of the speed of light"]] as const);
      return {
        question: `${what} ${part}. Which force has driven them?`,
        right: ["The electric push between their protons", "Once the nucleus has stretched, the short nuclear force lets go, and the push of all those protons is left."],
        wrong: [["The nuclear force, for it is the strongest", "It pulls, and only between neighbors. It has held the nucleus together until now. It cannot throw the pieces apart.", "only-a-part"], ["The blow of the neutron that came in", "A slow neutron brings hardly any energy. It sets off the splitting and does not pay for it.", "one-way-push"]],
        solution: ["In a uranium nucleus 92 protons push each other, all with all.", "The nuclear force holds them, but only from neighbor to neighbor. The balance is close.", "A neutron comes in and sets the drop wobbling. If it stretches too far, the neck between the halves lets go.", "Now two lumps, each with about 46 protons, are left nearly touching. Their electric push drives them apart."],
        sense: "So a nuclear power station runs mostly on old electric energy, stored when the heavy nuclei were made in dying stars.",
        because: "The energy fits. Two charges of 46 units, 1.7 × 10⁻¹⁴ m apart, have about 180 million electron volts of electric energy. That is close to what is measured.",
      };
    },
    (r) => {
      const part = r.pick(["a millionth of a billionth", "a millionth of a millionth", "a billionth"]);
      return {
        question: `Suppose the charge of the electron were larger than that of the proton by only ${part}. What would we notice first?`,
        right: ["Planets and stars would repel in spite of their gravity", "Every atom would have a tiny surplus of minus, and all of them would add up, just as mass does."],
        wrong: [["Nothing, for a difference as small as that cannot matter", "Per atom it is tiny. But it could not cancel any more, and the electric force is stronger than gravity by a factor of 10³⁶.", "quiet-means-nothing"], ["Only single atoms would behave a little differently", "A single atom would hardly notice. It is the adding up over all atoms that makes it so strong.", "only-a-part"]],
        solution: ["Now every atom would be a little minus, and nothing could balance it.", "So the surplus would add up over all atoms of a body, as their mass does.", "The electric force between two protons is 10³⁶ times gravity. For two whole atoms a surplus of a share s counts with s times s.", `Even for ${part} this beats gravity. A share of about 10⁻¹⁸ is enough to balance it.`],
        sense: "Measurements say that the two charges agree to about one part in 10²¹. Nobody knows for certain why.",
        because: "Planets do go around the Sun as gravity demands, to many digits. So the balance has to be better than this, and experiments with atoms confirm it.",
      };
    },
  ],
});

type Arrow = [east: number, north: number, up: number];
const WAYS = { east: [1, 0, 0], west: [-1, 0, 0], north: [0, 1, 0], south: [0, -1, 0], up: [0, 0, 1], down: [0, 0, -1] } as const satisfies Record<string, Arrow>;
type Way = keyof typeof WAYS;
const ALL = Object.keys(WAYS) as Way[], OPPOSITE: Record<Way, Way> = { east: "west", west: "east", north: "south", south: "north", up: "down", down: "up" };
const cross = (a: readonly number[], b: readonly number[]): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const wayOf = (a: readonly number[]): Way => ALL.find((w) => WAYS[w].every((c, i) => c === a[i]))!;
const straight = (w: Way) => (w === "up" || w === "down" ? `straight ${w}` : w);
const PLUS = [["A proton", "the proton"], ["A helium nucleus, which has plus charge,", "the nucleus"], ["A sodium ion, which has plus charge,", "the ion"], ["A positron, which has plus charge,", "the positron"]] as const, MINUS = [["An electron, which has minus charge,", "the electron"], ["A chlorine ion, which has minus charge,", "the ion"], ["A muon with minus charge", "the muon"]] as const;

/** Which way is a moving charge pushed? */
function whichWay(r: Random, level: 1 | 2 | 3): Made {
  const plus = level === 1 || r.chance(0.35), [who, it] = plus ? r.pick(PLUS) : r.pick(MINUS), v = r.pick(ALL), B = r.pick(ALL.filter((w) => w !== v && w !== OPPOSITE[v])), hand = wayOf(cross(WAYS[v], WAYS[B])), right = plus ? hand : OPPOSITE[hand];
  return {
    question: `${who} flies ${straight(v)}. The magnetic field points ${straight(B)}. Which way is ${it} pushed?`,
    right: { text: capital(straight(right)), value: right, why: `Fingers ${v}, curl them ${B}: the thumb points ${hand}. ${plus ? "The charge is plus, so that is the push." : "The charge is minus, so the push is the other way."}` },
    wrong: [
      { text: capital(straight(OPPOSITE[right])), value: OPPOSITE[right], why: plus ? "That is the opposite side. A minus charge would go there. Check that the fingers point along the velocity first and curl toward the field." : "That is where the thumb points, and a proton would go there. For a minus charge it turns around.", mistake: "forgot-minus", work: [plus ? "I curled from the field to the velocity." : `Fingers ${v}, curl ${B}, thumb ${hand}`] },
      { text: `${capital(straight(B))}, along the field`, value: B, why: "That is how an electric field acts on a plus charge. The magnetic push is never along B.", mistake: "like-electric" },
      { text: `${capital(straight(OPPOSITE[v]))}, against its motion`, value: OPPOSITE[v], why: "The magnetic push never slows down or speeds up. It is always at a right angle to the motion.", mistake: "like-electric" },
    ],
    solution: ["The push must be at right angles to the velocity and to the field. That leaves two directions, and the hand picks one.", `Right hand, fingers ${v}. Curl them toward ${B}. The thumb points ${hand}. That is v × B.`, plus ? `The charge is plus, so the push goes along v × B: ${right}.` : `The charge is minus, so the push goes against v × B: ${right}.`],
    sense: "Change just one of the three, the velocity, the field or the sign of the charge, and the push turns around. Change two, and it stays.",
    proof: () => ALL.find((w) => { const [a, b, c] = [WAYS[v], WAYS[B], WAYS[w]], volume = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); return volume === (plus ? 1 : -1); })!,
  };
}

/** How strong is the push, and how large the circle? */
function pushSize(r: Random, level: 1 | 2 | 3): Made | null {
  if (level === 3) {
    const [name, m, q] = r.pick([["proton", 1.67e-27, 1], ["electron", 9.11e-31, 1], ["helium nucleus", 6.64e-27, 2], ["sodium ion", 3.82e-26, 1]] as const), v = r.pick([1, 2, 3, 4, 5]) * (name === "electron" ? 1e7 : name === "sodium ion" ? 1e5 : 1e6), B = r.pick(name === "electron" ? [0.001, 0.002, 0.005, 0.01] : [0.1, 0.2, 0.5, 1, 1.5]), R = (m * v) / (q * QE * B), cm = R * 100;
    if (cm < 1 || cm > 300) return null;
    return {
      question: `${name === "electron" ? "An" : "A"} ${name} flies at ${num(v)} m/s straight across a magnetic field of ${B} tesla. It has a mass of ${num(m)} kg and a charge of ${q === 1 ? "" : "2 × "}1.6 × 10⁻¹⁹ C. The sideways push bends its path into a circle. How large is the radius, in centimeters?`,
      right: { value: cm, why: `The push q v B has to supply m v² / r. So r = m v / (q B) = ${num(R)} m.` },
      wrong: [
        { value: R, why: "That is the radius in meters. The question asks for centimeters.", mistake: "units-slip", work: [`r = ${num(R)} m`] },
        ...(q > 1 ? [{ value: cm * q, why: "The helium nucleus carries two units of charge, so it is pushed twice as hard.", mistake: "only-a-part", work: ["r = m v / (1.6 × 10⁻¹⁹ × B)"] }] : []),
        { value: 100 / R, why: "The fraction is upside down. A stronger field must give a tighter circle, and a heavier or faster particle a wider one.", mistake: "upside-down", work: [`q B / (m v) = ${num(1 / R)}`] },
      ],
      typed: { unit: "cm", hint: "The push q v B is the force toward the center, and that has to be m v² / r." },
      solution: ["The push is always sideways, at right angles to the motion. So the speed stays the same, and the path bends evenly: a circle.", "The force toward the center must be m v² / r, and here it is q v B.", "m v² / r = q v B gives r = m v / (q B).", `m v = ${num(m * v)}, and q B = ${num(q * QE * B)}. So r = ${num(R)} m, which is ${num(cm)} cm.`],
      sense: "The speed comes out exactly as it went in. A steady magnet alone can never make a charge faster, only turn it.",
      proof: () => { const push = q * QE * v * B, turnRate = push / (m * v); return (v / turnRate) * 100; },
    };
  }
  const v = r.pick([1, 2, 3, 4, 5, 6, 8]) * 1e6, B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 1, 1.5, 3]), angle = level === 1 ? 90 : r.pick([30, 90]), part = angle === 90 ? 1 : 0.5, F = QE * v * B * part, unit = 1e-15, who = r.pick(["proton", "electron"]);
  return {
    question: `${who === "electron" ? "An" : "A"} ${who} flies at ${num(v / 1e6)} million meters per second ${angle === 90 ? "straight across" : "at an angle of 30° to"} a magnetic field of ${B} tesla. Its charge has the size 1.6 × 10⁻¹⁹ C. How strong is the push, in units of 10⁻¹⁵ N?`,
    right: { value: F / unit, why: `q v B${angle === 90 ? "" : " × ½"} = ${num(F)} N.${angle === 90 ? "" : " At 30° only half of the field stands across the path."}` },
    wrong: [
      ...(angle === 30 ? [{ value: F / unit / part, why: "You took the whole field. Only the part of it that stands across the path counts, and at 30° that is half.", mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${num(v)} × ${B} = ${num(F / part)} N`] }] : []),
      { value: F / unit / B, why: `The field of ${B} tesla is missing.`, mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${num(v)}${angle === 90 ? "" : " × ½"} = ${num(F / B)}`] },
      { value: (QE * v * part) / B / unit, why: "You divided by the field. A stronger field pushes harder, so it multiplies.", mistake: "upside-down", work: [`${num(QE * v * part)} / ${B} = ${num((QE * v * part) / B)}`] },
      { value: F / unit / 10, why: "One power of ten slipped away. Add the exponents one by one.", mistake: "units-slip" },
    ],
    typed: { unit: "× 10⁻¹⁵ N", hint: `Charge times speed times ${angle === 90 ? "the field" : "the part of the field that stands across the path"}.` },
    solution: [angle === 90 ? "It flies straight across the field, so all of B counts." : "Only the part of B across the path counts. At 30° that is half of it: sin 30° = 0.5.", `The push is q v B: 1.6 × 10⁻¹⁹ × ${num(v)} × ${B}${angle === 90 ? "" : " × 0.5"} = ${num(F)} N.`, `In units of 10⁻¹⁵ N that is ${num(F / unit)}.`],
    sense: `It sounds like nothing. But its weight is only about ${who === "proton" ? "1.6 × 10⁻²⁶" : "9 × 10⁻³⁰"} N, so gravity can be forgotten here.`,
    proof: () => { const a = (angle * Math.PI) / 180, c = cross([v, 0, 0], [B * Math.cos(a), B * Math.sin(a), 0]); return (QE * Math.hypot(...c)) / unit; },
  };
}

const feelsOrNot = fromCases({
  1: [
    (r) => {
      const [thing, field, right] = r.pick([["A charged balloon hangs still", "next to a strong horseshoe magnet", "the balloon"], ["A single electron sits at rest", "between the poles of a large magnet", "the electron"], ["A charged grain of dust lies still", "inside a coil with a strong steady current", "the grain"]] as const);
      return {
        question: `${thing} ${field}. What force does the magnetic field put on ${right}?`,
        right: ["None", "The push is q times v times the field across the path, and v is zero."],
        wrong: [["A pull toward the north pole", "Iron is pulled to a pole, because its atoms are magnets themselves. A charge at rest is not.", "like-electric"], ["A steady push to the side", "It would come to the side if there were a motion. Without motion there is no push at all.", "like-electric"]],
        solution: ["The magnetic part of the force is q v × B.", "The charge is at rest, so v = 0.", "Then the whole product is zero, however strong the field is."],
        sense: "An electric field would push it at once. That is how one tells the two fields apart: put a charge there at rest and watch.",
        because: "If a magnet at rest pushed a charge at rest, it would have to choose a side. Nothing around prefers one side of the field to the other. Only the motion of the charge does.",
      };
    },
    (r) => {
      const way = r.pick(ALL), who = r.pick(["A proton", "An electron", "A calcium ion"]), against = r.chance(0.5);
      return {
        question: `${who} flies ${straight(way)}. The magnetic field points ${straight(against ? OPPOSITE[way] : way)}, ${against ? "just against the motion" : "just along the motion"}. What does the field do?`,
        right: ["Nothing. It flies straight on at the same speed", "Only the part of B that stands across the path counts, and here there is none."],
        wrong: [[against ? "It slows the particle down" : "It makes the particle faster", "A magnetic field never pushes along or against the motion.", "like-electric"], ["It bends the path into a circle", "For that a part of the field has to stand across the path. Here it lies along it.", "only-a-part"]],
        solution: ["The push is q times v times the part of B that is straight across the path.", "The field lies along the line of flight, so this part is zero.", "No push at all: it goes straight on at the same speed."],
        sense: "In nature, charges from the Sun slide along the Earth's field lines to the poles. There they make the northern lights.",
        because: "The push would have to be at right angles to v and to B. Since both lie on one line, every direction around it is as good as any other, and none is chosen.",
      };
    },
    (r) => {
      const [stuff, how] = r.pick([["A beam of electrons in a glass tube", "bends to the side"], ["A stream of protons", "bends into a curve"], ["A stream of plus ions in a vacuum pipe", "swings around in an arc"]] as const);
      return {
        question: `${stuff} ${how} when a magnet is held near it. Has the magnet made the charges faster?`,
        right: ["No. It has only turned them", "The push is always at a right angle to the motion, so it does no work."],
        wrong: [["Yes, for a force always makes things faster", "Only a force with a part along the motion does. The pull that keeps the Moon on its circle does not make it faster either.", "like-electric"], ["No, it has made them slower, like a brake", "A push from the side neither helps nor holds back.", "like-electric"]],
        solution: ["The magnetic push is at right angles to the velocity at every moment.", "Work is force along the way times the way. Along the way there is no force.", "So the energy of motion stays the same, and with it the speed. Only the direction changes."],
        sense: "To make particles faster, accelerators use electric fields. The magnets are there only to guide them around.",
        because: "Watch the curve in the magnet: it is a circle with the same radius all along. A growing speed would make it wider and wider.",
      };
    },
  ],
  2: [], 3: [],
});

/** An electric and a magnetic field that hold each other in check: which way must the magnet point? */
function crossedFields(r: Random): Made {
  const v = r.pick(ALL), E = r.pick(ALL.filter((w) => w !== v && w !== OPPOSITE[v])), right = wayOf(cross(WAYS[v], WAYS[E])), minus = r.chance(0.5), who = minus ? r.pick(["an electron", "a chlorine ion with minus charge"]) : r.pick(["a proton", "a helium nucleus with plus charge"]);
  return {
    question: `${capital(who)} is to fly straight ${v} through a gap. An electric field there points ${straight(E)}. Which way must a magnetic field point, so that the two pushes cancel?`,
    right: { text: capital(straight(right)), value: right, why: `Then v × B points ${OPPOSITE[E]}, just against E. The sign of the charge turns both pushes around, so it does not matter.` },
    wrong: [
      { text: capital(straight(OPPOSITE[right])), value: OPPOSITE[right], why: `Then v × B points ${E}, the same way as E. The two pushes would help each other.`, mistake: "forgot-minus", work: [`Fingers ${v}, curl ${OPPOSITE[right]}, thumb ${E}`] },
      { text: `${capital(straight(OPPOSITE[E]))}, against the electric field`, value: OPPOSITE[E], why: "A magnetic field does not push along its own arrow. To push against E it has to stand at a right angle to E.", mistake: "like-electric" },
      { text: `${capital(straight(E))}, along the electric field`, value: E, why: "Then the magnetic push would be at a right angle to the electric one, and the two could never cancel.", mistake: "like-electric" },
    ],
    solution: [`For a plus charge the electric push goes ${E}. So the magnetic push must go ${OPPOSITE[E]}.`, `B has to stand at right angles to the flight and to that push. That leaves ${right} and ${OPPOSITE[right]}.`, `Try ${right}: fingers ${v}, curl them ${right}, and the thumb points ${OPPOSITE[E]}. That is what we need.`, minus ? "Here the charge is minus. Both pushes turn around, and they still cancel." : "For a minus charge both pushes would turn around, and they would still cancel."],
    sense: "This is the speed filter of the lesson. It lets through one speed, for every charge and every mass.",
    proof: () => ALL.find((w) => cross(WAYS[v], WAYS[w]).every((c, i) => c + WAYS[E][i] === 0))!,
  };
}

/** The filter: q E against q v B. */
function filterOnce(r: Random): Made {
  const v = r.pick([50, 80, 100, 150, 200, 250, 300, 400, 500, 600, 800]), B = r.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), E = round(v * 1000 * B), ask = r.int(0, 2), ion = r.pick(["protons", "helium nuclei", "sodium ions", "electrons", "lithium ions"]);
  const head = `In a speed filter an electric and a magnetic field push ${ion} in opposite directions.`;
  if (ask === 0) return {
    question: `${head} E is ${num(E)} N/C and B is ${B} tesla. At which speed do they go straight through, in kilometers per second?`,
    right: { value: v, why: `The pushes cancel at v = E / B = ${num(E)} / ${B} = ${num(v * 1000)} m/s, which is ${v} km/s.` },
    wrong: [
      { value: v * 1000, why: "That is the speed in meters per second. The question asks for kilometers.", mistake: "units-slip", work: [`${num(E)} / ${B} = ${num(v * 1000)} m/s`] },
      { value: (E * B) / 1000, why: "You multiplied. A stronger magnet must let slower particles through, so B belongs below the line.", mistake: "upside-down", work: [`${num(E)} × ${B} = ${num(E * B)}`] },
      { value: v * 10, why: `One power of ten slipped away. To divide by ${B} is the same as to multiply by ${num(1 / B)}.`, mistake: "units-slip" },
    ],
    typed: { unit: "km/s", hint: "Straight through means that q E equals q v B. The charge drops out." },
    solution: ["They go straight when the two pushes are equal: q E = q v B.", "The charge stands on both sides and drops out.", `v = E / B = ${num(E)} / ${B} = ${num(v * 1000)} m/s, or ${v} km/s.`],
    sense: `Slower ones feel less of the magnet and bend toward the electric side, faster ones to the other. Light is ${num(3e5 / v, 2)} times as fast.`,
    proof: () => solve((x) => E - x * 1000 * B, 0, 1e5),
  };
  const wantB = ask === 1, value = wantB ? B : E;
  return {
    question: `${head} It is to let only those with ${v} km/s go straight through. ${wantB ? `The electric field is ${num(E)} N/C. How strong must the magnetic field be, in tesla?` : `The magnetic field is ${B} tesla. How strong must the electric field be, in newtons per coulomb?`}`,
    right: { value, why: wantB ? `E = v B, so B = ${num(E)} / ${under(v * 1000)} = ${B} tesla.` : `E = v B = ${num(v * 1000)} × ${B} = ${num(E)} N/C.` },
    wrong: [
      { value: wantB ? E / v : v * B, why: `You put in ${v}, the kilometers. In E = v B the speed is in meters per second: ${num(v * 1000)}.`, mistake: "units-slip", work: [wantB ? `${num(E)} / ${v} = ${num(E / v)}` : `${v} × ${B} = ${num(v * B)}`] },
      { value: wantB ? (v * 1000) / E : (v * 1000) / B, why: wantB ? "The fraction is upside down. A stronger electric field needs a stronger magnet." : "You divided. A stronger magnet needs a stronger electric field to balance it, so multiply.", mistake: "upside-down", work: [wantB ? `${num(v * 1000)} / ${under(E)} = ${num((v * 1000) / E)}` : `${num(v * 1000)} / ${B} = ${num((v * 1000) / B)}`] },
      { value: value / 10, why: "One power of ten slipped away.", mistake: "units-slip" },
    ],
    typed: { unit: wantB ? "tesla" : "N/C", hint: "Straight through means E = v B, with the speed in meters per second." },
    solution: ["Straight through means equal pushes: q E = q v B, so E = v B.", `The speed in meters per second is ${num(v * 1000)}.`, wantB ? `B = E / v = ${num(E)} / ${under(v * 1000)} = ${B} tesla.` : `E = v B = ${num(v * 1000)} × ${B} = ${num(E)} N/C.`],
    sense: wantB ? `The Earth's field is about 0.00005 tesla, a hospital scanner has 1.5 to 3. ${B} tesla is easy to make with a coil.` : `Two metal plates a centimeter apart give this field when ${num(E / 100)} volts are between them.`,
    proof: () => (wantB ? solve((x) => v * 1000 * x - E, 0, 100) : solve((x) => x - v * 1000 * B, 0, 1e7)),
  };
}
/** What is left over for a particle at the wrong speed. */
function filterRest(r: Random): Made | null {
  const E = r.pick([10000, 20000, 24000, 30000, 40000]), B = r.pick([0.05, 0.1, 0.15, 0.2]), v = r.pick([50, 100, 150, 200, 250, 300, 400, 500]) * 1000, q = r.pick([1, 2]), net = q * QE * (v * B - E), unit = 1e-15, who = q === 1 ? "A proton" : "A helium nucleus with 2 units of charge";
  if (Math.abs(net) < 0.4e-15) return null;
  const down = net > 0;
  return {
    question: `In a gap an electric field of ${num(E)} N/C pushes plus charges up, and a magnetic field of ${B} tesla pushes them down. ${who} comes through at ${num(v / 1000)} km/s. How strong is the push that is left, in units of 10⁻¹⁵ N? One unit of charge is 1.6 × 10⁻¹⁹ C.`,
    right: { value: Math.abs(net) / unit, why: `Up: q E = ${num(q * QE * E)} N. Down: q v B = ${num(q * QE * v * B)} N. The difference points ${down ? "down" : "up"}.` },
    wrong: [
      { value: (q * QE * (v * B + E)) / unit, why: "You added the two. They push in opposite directions, so take the difference.", mistake: "arrows-as-numbers", work: [`${num((q * QE * E) / unit)} + ${num((q * QE * v * B) / unit)} = ${num((q * QE * (v * B + E)) / unit)}`] },
      { value: (q * QE * v * B) / unit, why: "That is the magnetic push alone. The electric field pushes too.", mistake: "only-a-part", work: [`q v B = ${num(q * QE * v * B)} N`] },
      { value: (q * QE * E) / unit, why: "That is the electric push alone. The magnet pushes against it.", mistake: "only-a-part", work: [`q E = ${num(q * QE * E)} N`] },
      ...(q === 2 ? [{ value: Math.abs(net) / unit / 2, why: "The helium nucleus carries two units of charge, so both pushes are twice as large.", mistake: "only-a-part", work: ["1.6 × 10⁻¹⁹ instead of 3.2 × 10⁻¹⁹"] }] : []),
    ],
    typed: { unit: "× 10⁻¹⁵ N", hint: "Work out both pushes. They point against each other." },
    solution: [`The charge is ${q === 1 ? "1.6 × 10⁻¹⁹" : "2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹"} C.`, `Up: q E = ${num(q * QE * E)} N, at every speed.`, `Down: q v B = ${num(q * QE)} × ${num(v)} × ${B} = ${num(q * QE * v * B)} N.`, `What is left is ${num(Math.abs(net) / unit)} × 10⁻¹⁵ N, and it points ${down ? "down" : "up"}.`],
    sense: `The filter lets ${num(E / B / 1000)} km/s through. This one is ${down ? "faster, so the magnet wins" : "slower, so the electric field wins"}.`,
    proof: () => { const side = cross([v, 0, 0], [0, 0, B]); return (q * QE * Math.abs(E + side[1])) / unit; },
  };
}
/** After the filter: a circle that tells the mass. And a filter whose electric field comes from two plates. */
function filterStretch(r: Random): Made | null {
  if (r.chance(0.5)) {
    const [name, u] = r.pick([["carbon", 12], ["neon", 20], ["neon", 22], ["magnesium", 24], ["silicon", 28], ["argon", 40], ["krypton", 84], ["lithium", 7]] as const), B = r.pick([0.1, 0.2, 0.25, 0.5]), E = r.pick([10000, 20000, 30000, 40000, 50000]), v = E / B, B2 = r.pick([0.3, 0.4, 0.5, 0.8, 1]), m = u * 1.66e-27, R = (m * v) / (QE * B2), cm = R * 100;
    if (cm < 1 || cm > 90) return null;
    return {
      question: `Ions of ${name} with one unit of charge (1.6 × 10⁻¹⁹ C) come through a speed filter with E = ${num(E)} N/C and B = ${B} tesla. Then only a magnetic field of ${B2} tesla is left, straight across their path, and they fly in a circle with a radius of ${num(cm, 4)} cm. What is the mass of one ion, in units of 1.66 × 10⁻²⁷ kg?`,
      right: { value: u, why: `The filter gives v = ${num(E)} / ${B} = ${num(v)} m/s. The circle gives m = q B r / v = ${num(m)} kg.` },
      wrong: [
        { value: (QE * B * R) / v / 1.66e-27, why: `You used the ${B} tesla of the filter for the circle. There it is ${B2} tesla.`, mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${B} × ${num(R)} / ${under(v)} = ${num((QE * B * R) / v)} kg`] },
        { value: u * 100, why: "The radius went in as centimeters. It has to be in meters.", mistake: "units-slip" },
        { value: m * 1e26, why: "That is the mass in kilograms, with its power of ten left out. Divide it by the unit that was asked for.", mistake: "stopped-early", work: [`m = ${num(m)} kg`] },
      ],
      typed: { unit: "units", hint: "First the speed from the filter, E / B. Then r = m v / (q B) for the circle, solved for m." },
      solution: [`In the filter the pushes cancel at v = E / B = ${num(E)} / ${B} = ${num(v)} m/s.`, `In the second field the push bends the path: q v B = m v² / r, so m = q B r / v.`, `m = 1.6 × 10⁻¹⁹ × ${B2} × ${num(R, 4)} / ${under(v)} = ${num(m)} kg.`, `Divided by 1.66 × 10⁻²⁷ kg that is ${u} units.`],
      sense: `That is ${name}. ${name === "neon" ? "Neon has atoms of 20 and of 22 units. They were told apart with electric and magnetic fields between 1912 and 1920." : "Laboratories weigh atoms in just this way, and find how much of each kind is in a sample."}`,
      proof: () => solve((x) => (x * 1.66e-27 * v) / (QE * B2) - R, 0.1, 500),
    };
  }
  const v = r.pick([100, 200, 300, 400, 500]) * 1000, B = r.pick([0.02, 0.05, 0.08, 0.1]), mm = r.pick([4, 5, 8, 10, 20]), V = v * B * (mm / 1000);
  if (V > 1500) return null;
  return {
    question: `A speed filter is to pass ions with ${num(v / 1000)} km/s. Its magnet gives ${B} tesla. The electric field comes from two flat plates ${mm} mm apart, and between plates the field is the voltage divided by the distance. How many volts are needed?`,
    right: { value: V, why: `E = v B = ${num(v * B)} N/C, and the voltage is E times the distance: ${num(v * B)} × ${mm / 1000} = ${num(V)} V.` },
    wrong: [
      { value: v * B, why: "That is the electric field. The voltage is the field times the distance of the plates.", mistake: "stopped-early", work: [`${num(v)} × ${B} = ${num(v * B)} N/C`] },
      { value: V * 1000, why: `The ${mm} mm went in as meters.`, mistake: "units-slip", work: [`${num(v * B)} × ${mm} = ${num(v * B * mm)}`] },
      { value: (v * B) / (mm / 1000), why: "You divided by the distance. The field is voltage over distance, so the voltage is field times distance.", mistake: "upside-down", work: [`${num(v * B)} / ${mm / 1000} = ${num((v * B) / (mm / 1000))}`] },
    ],
    typed: { unit: "V", hint: "First the electric field that balances the magnet, E = v B. Then turn it into a voltage." },
    solution: [`For straight flight E = v B = ${num(v)} × ${B} = ${num(v * B)} N/C.`, "Between two plates the field is the voltage divided by the distance.", `So the voltage is ${num(v * B)} × ${mm / 1000} m = ${num(V)} V.`],
    sense: "Closer plates need less voltage for the same field. In a gap that is too narrow, though, slow and fast ones have no room to be sorted out.",
    proof: () => solve((x) => x / (mm / 1000) - v * B, 0, 1e5),
  };
}

/** Fields that flow out, go around, do both or neither. */
type Flow = [story: string, out: -1 | 0 | 1, around: 0 | 1, because: string];
const FLOWS: Flow[] = [
  ["A lawn sprinkler sends water straight out in all directions. Take a ring and a closed skin around it", 1, 0, "The water leaves on all sides, and nothing goes around."],
  ["Tea goes around in a stirred cup. Take a circle around the middle of the cup, and as a closed surface the skin of all the tea", 0, 1, "The tea goes with you all the way around, and none of it leaves the cup."],
  ["An even wind blows over a field. Take a rectangle on the ground, and a box standing in the wind", 0, 0, "What helps you on the way out holds you back on the way home, and what enters the box in front leaves it behind."],
  ["Water runs evenly along a straight wide channel. Take a loop in the water, and a closed cage that hangs in it", 0, 0, "The stream is the same everywhere, so it cancels over every closed path and every closed surface."],
  ["A fan in a closed room keeps the air going around its axis. Take a loop around the axis, and the walls of the room as a closed surface", 0, 1, "Air goes around with the fan, and none gets through the walls."],
  ["Smoke puffs out evenly to all sides from a smoke bomb in still air. Take a loop around it, and a closed skin around it", 1, 0, "More smoke leaves the skin than enters it, for the source is inside. Nothing goes around."],
];
const FIELDS: Flow[] = [
  ["The electric field of a single plus charge at rest. Take a ball around it, and a loop around the charge", 1, 0, "By law 1 there is a flux, because a charge is inside. By law 2 there is no circulation, because no B is changing."],
  ["The magnetic field of a long straight wire with a steady current. Take a loop around the wire, and a closed tube around a piece of it", 0, 1, "By law 4 B goes around the current. By law 3 no B ever flows out of a closed surface."],
  ["The magnetic field of a bar magnet, all of it inside a closed box. Take a loop in empty air that goes around nothing, and the box", 0, 0, "No B flows out of any closed surface. And the loop has no current and no changing E inside it."],
  ["The electric field around a coil in which the current grows, so its B grows too. No charges are near. Take a loop around the coil, and a closed surface around it", 0, 1, "By law 2 the changing B makes E go around. Without a charge inside there is no flux."],
  ["The electric field of a plus and an equal minus charge, both inside a closed surface. Take the surface, and any loop near them", 0, 0, "The charges inside add up to zero, so what flows out of the plus flows into the minus. And nothing is changing."],
  ["The electric field of a minus charge at rest. Take a ball around it, and a loop around the charge", -1, 0, "The arrows point inward, so the flux out is below zero. No B is changing, so nothing goes around."],
];
function twoTests(r: Random, level: 1 | 2 | 3): Made {
  const [story, out, around, because] = r.pick(level === 1 ? FLOWS : FIELDS), way = r.chance(0.5);
  const say = (o: number, a: number) => (o ? `There is a flux ${o < 0 ? "into" : "out of"} the surface, ` : "There is no flux in total, ") + (a ? (o ? "and also a circulation" : "but there is a circulation") : o ? "but no circulation" : "and no circulation");
  const others = [[1, 0], [0, 1], [0, 0], [1, 1]].filter(([o, a]) => !(o === Math.abs(out) && a === around)), sign = out < 0 ? -1 : 1;
  const picked = [...others.filter(([o, a]) => (o === Math.abs(out)) !== (a === around)), ...others.filter(([o, a]) => o !== Math.abs(out) && a !== around)].slice(0, 3);
  return {
    question: `${story}. ${way ? "What do you find for the two sums?" : "Ask the two questions: does it flow out, and does it go around? What comes out?"}`,
    right: { text: say(out, around), value: `${out ? 1 : 0}${around}`, why: because },
    wrong: picked.map(([o, a]) => ({
      text: say(o * sign, a), value: `${o}${a}`, mistake: o !== Math.abs(out) && a !== around ? "two-questions-as-one" : o === a ? "two-questions-as-one" : "only-a-part",
      why: o !== Math.abs(out) ? (out ? "Count over the whole closed surface: more leaves than enters, or the other way around. That is not zero." : "Some may pass outward at one place. But just as much comes in at another, or nothing passes at all.") : around ? "Walk along the loop: it goes with you all the way. Nothing takes that back." : "Walk along the whole loop. What helps you at one place is taken back at another, or it only crosses your path.",
    })),
    solution: ["First question, for the closed surface: does more go out than in?", "Second question, for the loop: on the way around, does the arrow help you more than it hinders you?", because, `So: ${say(out, around).charAt(0).toLowerCase()}${say(out, around).slice(1)}.`],
    sense: "All four mixtures are possible. That is why the laws need two questions for each field, and there are four laws.",
    proof: "Imagine the arrows drawn at a hundred places on the surface and on the loop, and add up only the parts that count. Everywhere the arrows are the same or opposite in pairs, the sum vanishes, and only a source inside or a whirl leaves something over.",
  };
}

/** Flux through a hoop, circulation around a cup. */
function sumOnce(r: Random): Made {
  if (r.chance(0.55)) {
    const v = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), a = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), tilt = r.pick([0, 60, 60]), c = tilt ? 0.5 : 1, flow = v * a * c, [what, name] = r.pick([["Wind blows", "a window"], ["Water flows", "the opening of a net"], ["Air streams", "a hoop"]] as const);
    return {
      question: `${what} at ${v} m/s through ${name} of ${a} m². ${tilt ? "The opening is tilted: the direction straight through it makes an angle of 60° with the stream (cos 60° = 0.5)." : "It streams straight through."} How large is the flux, in cubic meters per second?`,
      right: { value: flow, why: `${v}${tilt ? " × 0.5" : ""} × ${a} = ${num(flow)} cubic meters each second.` },
      wrong: [
        ...(tilt ? [{ value: v * a, why: "You took the whole speed. Only the part of it straight through the opening counts.", mistake: "arrows-as-numbers", work: [`${v} × ${a} = ${num(v * a)}`] }, { value: v * a * 0.866, why: "You used the part along the opening. That part slides past and brings nothing through.", mistake: "upside-down", work: [`${v} × 0.866 × ${a} = ${num(v * a * 0.866)}`] }] : [{ value: v / a, why: "You divided. A larger opening lets more through, so the area multiplies.", mistake: "upside-down", work: [`${v} / ${a} = ${num(v / a)}`] }]),
        { value: v * c, why: `That is the speed${tilt ? " straight through" : ""}. The flux is this times the area.`, mistake: "stopped-early", work: [tilt ? `${v} × 0.5 = ${num(v * c)}` : `${v} m/s`] },
      ],
      typed: { unit: "m³/s", hint: "Flux is the part of the arrow straight through, times the area." },
      solution: [tilt ? `The part of the speed straight through the opening is ${v} × 0.5 = ${num(v * c)} m/s.` : `All of the ${v} m/s goes straight through.`, `In one second a column of ${num(v * c)} m passes. With ${a} m² that is ${num(v * c)} × ${a} = ${num(flow)} m³.`],
      sense: "In an electric field nothing really flows, but the same sum is done with E in place of the speed.",
      proof: () => area(() => v * Math.cos((tilt * Math.PI) / 180), 0, a),
    };
  }
  const [liquid, wide] = r.pick([["Tea in a cup", [2, 2.5, 3, 4]], ["Soup in a pot", [5, 6, 8, 10, 12]], ["Water in a bowl", [4, 5, 6, 8, 10]], ["Paint in a bucket", [5, 8, 10, 12]], ["Dough in a large mixing bowl", [10, 12, 15, 20]]] as const), cm = r.pick(wide), v = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), R = cm / 100, circ = v * 2 * Math.PI * R;
  return {
    question: `${liquid} is stirred until it goes around at ${v} m/s at a distance of ${cm} cm from the middle. How large is the circulation around a circle with this radius, in m²/s?`,
    right: { value: circ, why: `The liquid goes with you all the way: ${v} × 2π × ${R} = ${num(circ)}.` },
    wrong: [
      { value: v * R, why: "You took only the radius. The way around is 2π times as long.", mistake: "only-a-part", work: [`${v} × ${R} = ${num(v * R)}`] },
      { value: v * Math.PI * R * R, why: "You multiplied by the area. A circulation belongs to a path, so it needs the length of the way around.", mistake: "two-questions-as-one", work: [`${v} × π × ${R}² = ${num(v * Math.PI * R * R)}`] },
      { value: circ * 100, why: `The ${cm} cm have to be turned into meters.`, mistake: "units-slip", work: [`${v} × 2π × ${cm} = ${num(circ * 100)}`] },
    ],
    typed: { unit: "m²/s", hint: "The part of the arrow along the path, times the length of the path." },
    solution: [`Walk once around the circle. The liquid points along your step everywhere, so all of its ${v} m/s counts.`, `The way around is 2π × ${R} = ${num(2 * Math.PI * R)} m.`, `Circulation: ${v} × ${num(2 * Math.PI * R)} = ${num(circ)} m²/s.`],
    sense: "Walk the other way around, and the same number comes out with a minus sign. In an even stream it would be zero.",
    proof: () => { let sum = 0; for (let i = 0; i < 360; i++) { const a = (i * Math.PI) / 180, step = (Math.PI / 180) * R; sum += (-v * Math.sin(a) * -Math.sin(a) + v * Math.cos(a) * Math.cos(a)) * step; } return sum; },
  };
}

/** Which charges count, and what comes through the last wall. */
function boxOfCharges(r: Random): Made | null {
  const inside = [r.pick([2, 3, 4, 5, 6, 8]), -r.pick([1, 2, 3, 4, 5, 6])], outside = r.pick([2, 3, 4, 5, 6, 7, 9]), total = inside[0] + inside[1];
  if (total === 0) return null;
  const flux = (q: number) => (q * 1e-9) / E0, value = flux(total);
  return {
    question: `A closed box holds a charge of +${inside[0]} and one of −${-inside[1]} billionths of a coulomb. Just outside sits another one of +${outside} billionths. How large is the flux of E out of the box? Take ε₀ = 8.85 × 10⁻¹².`,
    right: { value, why: `Only the charge inside counts: ${inside[0]} − ${-inside[1]} = ${num(total)} billionths. Divided by ε₀ that is ${num(value)}.` },
    wrong: [
      { value: flux(total + outside), why: "You counted the charge outside. Its field goes into the box on one side and out again on the other, so it adds nothing.", mistake: "two-questions-as-one", work: [`${num(total)} + ${outside} = ${num(total + outside)}`, `${num(total + outside)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(flux(total + outside))}`] },
      { value: flux(inside[0] - inside[1]), why: "You added the sizes. The minus charge takes field in, so its flux counts as minus.", mistake: "forgot-minus", work: [`${inside[0]} + ${-inside[1]} = ${inside[0] - inside[1]}`] },
      { value: flux(inside[0]), why: "That is the plus charge alone. The minus charge inside swallows a part of its field.", mistake: "only-a-part", work: [`${inside[0]} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(flux(inside[0]))}`] },
    ],
    typed: { unit: "N·m²/C", hint: "Law 1 asks for the charge inside, with its sign. What about the one outside?" },
    solution: ["Law 1: the flux of E out of a closed surface is the charge inside, divided by ε₀.", `Inside there are ${inside[0]} − ${-inside[1]} = ${num(total)} billionths of a coulomb.`, "The charge outside bends the field and changes what goes through each single wall. But over the whole box what enters also leaves.", `${num(total)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(value)}.`],
    sense: `${total > 0 ? "It is plus: more field leaves the box than enters it." : "It is minus: more field enters the box than leaves it, because the minus charge is the larger one."} Move the charges around inside, and the total stays the same.`,
    proof: () => {
      // Add up the field of the three charges over a ball around the box, whose radius is 1 and which leaves the third one outside.
      const at = [[0.3, inside[0]], [-0.2, inside[1]], [2, outside]];
      return area((c) => at.reduce((sum, [z, q]) => { const d2 = 1 + z * z - 2 * z * c; return sum + (q * 1e-9 * (1 - z * c)) / (4 * Math.PI * E0 * d2 ** 1.5); }, 0) * 2 * Math.PI, -1, 1);
    },
  };
}

/** Wind that is not the same everywhere, the field of a ball, and one wall of a cube. */
function sumStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const low = r.pick([1, 2, 3, 4]), high = low + r.pick([1, 2, 3, 4, 5]), L = r.pick([10, 20, 30, 50, 100]), h = r.pick([2, 5, 8]), value = (high - low) * L;
    return {
      question: `Wind blows to the east over flat land, everywhere straight ahead. Close to the ground it has ${low} m/s, and ${h} m higher ${high} m/s. Take an upright rectangle, ${L} m along the wind and ${h} m high, with its lower side on the ground. How large is the circulation around it, in m²/s?`,
      right: { value, why: `Along the top ${high} × ${L} = ${num(high * L)}, along the bottom against you ${low} × ${L} = ${num(low * L)}. The upright sides give nothing. ${num(high * L)} − ${num(low * L)} = ${num(value)}.` },
      wrong: [
        { value: (high + low) * L, why: "You added top and bottom. But on the way around you go with the wind on one and against it on the other.", mistake: "arrows-as-numbers", work: [`${num(high * L)} + ${num(low * L)} = ${num((high + low) * L)}`] },
        { value: high * L, why: "That is the top side alone. The bottom side takes a part of it back.", mistake: "only-a-part", work: [`${high} × ${L} = ${num(high * L)}`] },
        { value: (high - low) * L * h, why: "You multiplied by the area. A circulation is an arrow times the length of a path.", mistake: "two-questions-as-one", work: [`${high - low} × ${L} × ${h} = ${num((high - low) * L * h)}`] },
      ],
      typed: { unit: "m²/s", hint: "Walk along all four sides, with the wind on top and against it at the bottom. Which sides give nothing?" },
      solution: [`Start along the top, with the wind: ${high} × ${L} = ${num(high * L)}.`, "Down the side: the wind blows across your path and gives nothing.", `Back along the ground, against the wind: −${low} × ${L} = −${num(low * L)}.`, `Up the other side: nothing. Together ${num(high * L)} − ${num(low * L)} = ${num(value)} m²/s.`],
      sense: "No whirl can be seen anywhere, and still there is a circulation. A light paddle wheel in this wind would turn, because its top is pushed harder than its bottom.",
      proof: () => { const wind = (y: number) => low + ((high - low) * y) / h; return area(() => wind(h), 0, L, 200) - area(() => wind(0), 0, L, 200); },
    };
  }
  if (kind === 1) {
    const q = r.pick([1, 2, 5, 10, 20, 50, 100]), cm = r.pick([10, 20, 30, 50, 100, 200]), R = cm / 100, E = (q * 1e-9) / (4 * Math.PI * E0 * R * R);
    return {
      question: `A small ball carries ${q} billionths of a coulomb. Use law 1 with an imagined ball of ${cm} cm radius around it to find the electric field at that distance, in N/C. Take ε₀ = 8.85 × 10⁻¹². The skin of a ball has the area 4π r².`,
      right: { value: E, why: `The flux is ${num((q * 1e-9) / E0)}, and the skin has ${num(4 * Math.PI * R * R)} m². Divided, that is ${num(E)} N/C.` },
      wrong: [
        { value: (q * 1e-9) / E0, why: "That is the flux through the whole skin. The field is the flux for each square meter.", mistake: "stopped-early", work: [`${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0)}`] },
        { value: (q * 1e-9) / (Math.PI * E0 * R * R), why: "π r² is the area of a flat circle. The skin of a ball is four times as large.", mistake: "only-a-part", work: [`π × ${R}² = ${num(Math.PI * R * R)} m²`] },
        { value: (q * 1e-9) / (4 * Math.PI * E0 * R), why: "The radius was not squared.", mistake: "evenly", work: [`4π × ${R} = ${num(4 * Math.PI * R)}`] },
      ],
      typed: { unit: "N/C", hint: "Flux = field times area, because the field is equally strong all over the ball. And the flux is q / ε₀." },
      solution: ["No direction is special, so E points straight out and is equally strong all over the imagined ball.", `The flux is E times the skin, and by law 1 it is q / ε₀ = ${num((q * 1e-9) / E0)}.`, `The skin has 4π × ${R}² = ${num(4 * Math.PI * R * R)} m².`, `E = ${num((q * 1e-9) / E0)} / ${under(4 * Math.PI * R * R)} = ${num(E)} N/C.`],
      sense: `It is the old rule k q / r² once more, with k = 1 / (4π ε₀). ${E > 3e6 ? "Air would already spark at such a field." : "Air begins to spark at about 3 million N/C."}`,
      proof: () => slope((x) => (-K * q * 1e-9) / x, R, R * 1e-4),
    };
  }
  const q = r.pick([1.5, 3, 6, 9, 12, 18, 24, 30]), n = r.pick([6, 6, 8]), value = (q * 1e-9) / E0 / n, body = n === 6 ? "a cube" : "a regular solid with eight equal faces";
  return {
    question: `A charge of ${q} billionths of a coulomb sits exactly in the middle of ${body}. How large is the flux of E out through just one of its faces? Take ε₀ = 8.85 × 10⁻¹².`,
    right: { value, why: `All faces are alike, so each gets the same share of q / ε₀ = ${num((q * 1e-9) / E0, 4)}, ${n === 6 ? "a sixth" : "an eighth"} of it.` },
    wrong: [
      { value: (q * 1e-9) / E0, why: `That is the flux through all ${n === 6 ? "six" : "eight"} faces together.`, mistake: "stopped-early", work: [`${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0, 4)}`] },
      { value: (q * 1e-9) / E0 / 4, why: `You shared it among four faces. ${n === 6 ? "Top and bottom are faces too." : "There are eight of them."}`, mistake: "only-a-part", work: [`${num((q * 1e-9) / E0, 4)} / 4 = ${num((q * 1e-9) / E0 / 4, 4)}`] },
      { value: ((q * 1e-9) / E0) * n, why: "You multiplied. One face can only get a part of the whole flux.", mistake: "upside-down", work: [`${num((q * 1e-9) / E0, 4)} × ${n} = ${num(((q * 1e-9) / E0) * n, 4)}`] },
    ],
    typed: { unit: "N·m²/C", hint: "What is the flux through the whole skin? And why must all faces get the same?" },
    solution: ["Law 1 gives the flux through the whole closed surface: q / ε₀.", `${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0, 4)}.`, `The charge is in the middle and all ${n} faces are alike. No face has a reason to get more than another.`, `So each one gets ${num((q * 1e-9) / E0, 4)} / ${n} = ${num(value, 4)}.`],
    sense: "To add up the slanted arrows over one face would be hard work. Symmetry does it in one line.",
    proof: n === 6
      ? () => area((x) => area((y) => (K * q * 1e-9 * 0.5) / (x * x + y * y + 0.25) ** 1.5, -0.5, 0.5, 60), -0.5, 0.5, 60)
      : () => { const d = 1 / Math.sqrt(3); let sum = 0; const N = 60; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = (i + 0.5) / N, v = ((j + 0.5) / N) * (1 - u), w = 1 - u - v, da = ((1 - u) / (N * N)) * Math.sqrt(3); sum += (K * q * 1e-9 * d * da) / (u * u + v * v + w * w) ** 1.5; } return sum; },
  };
}

const boxStories = fromCases({
  1: [],
  2: [
    (r) => {
      const [where, wall] = r.pick([["Its south pole nearly touches the left wall", "left"], ["Its north pole nearly touches the top", "upper"], ["It lies close to one corner", "nearest"], ["It is cut in half, and the two halves lie at opposite ends", "left"]] as const), thing = r.pick(["wooden box", "cardboard box", "plastic crate"]);
      return {
        question: `A closed ${thing} holds a strong bar magnet. ${where}. How large is the flux of B out of the whole box?`,
        right: ["Zero", "By law 3 as much B comes in as goes out, wherever the magnet lies, whole or in pieces."],
        wrong: [[`Not zero, for the field through the ${wall} wall is much the strongest`, "That is one wall. The others together bring exactly as much the other way.", "only-a-part"], ["Zero only if the magnet lies in the middle and has both poles", "It has both poles always. Even each half of a cut magnet has a north and a south pole. And the place does not matter.", "only-a-part"]],
        solution: ["Law 3: the flux of B out of any closed surface is zero.", "The lines of B have no ends. They leave the magnet on one side, come back on the other and run on inside it.", "Every line that leaves the box somewhere has to come back in somewhere else.", "So moving or cutting the magnet changes the share of each wall and never the sum."],
        sense: "A box with a flux other than zero would hold a lone magnetic pole. People have looked for one everywhere and found none.",
        because: "Cut a magnet as small as you like, and each piece still has two poles. If a lone pole could be had, this is where it would have turned up.",
      };
    },
    (r) => {
      const [near, far] = r.pick([["Close to its left wall, but outside, sits a strong plus charge", "Inside there is nothing but air"], ["Two large minus charges stand right beside it", "The box itself is empty"], ["It hangs between two charged metal plates", "Inside there is nothing but air"]] as const);
      return {
        question: `A closed cardboard box has no charge in it. ${near}. ${far}. What is the flux of E out of the box?`,
        right: ["Zero, though there is a field inside", "What enters on one side leaves on the other. Law 1 counts only charge inside."],
        wrong: [["Not zero, because a strong field goes through its walls", "It does go through, in and out again. In the sum over all walls the two cancel.", "only-a-part"], ["Zero, because the field cannot get into the box", "It can. Cardboard does not stop it. No flux in total does not mean no field.", "two-questions-as-one"]],
        solution: ["Law 1: the flux out of a closed surface is the charge inside divided by ε₀.", "There is no charge inside, so the flux is zero.", "That says nothing about the field itself. It goes in through some walls and comes out through others."],
        sense: "It is like a net in a river. Water rushes through it all the time, and still the net does not get emptier or fuller.",
        because: "Lines of E begin only on plus and end only on minus charges. Inside the box there are none, so each line that comes in must go out again.",
      };
    },
  ],
  3: [],
});

/** A flux of B that changes: how large is the voltage around the loop? */
function fluxVoltage(r: Random, level: 1 | 2 | 3): Made | null {
  if (level === 1) {
    const B = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5]), A = r.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.5]), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 2]), V = (B * A) / t, off = r.chance(0.5);
    if (V > 20 || V < 0.001) return null;
    return {
      question: `A loop of wire surrounds ${A} m². A magnetic field goes straight through it. ${off ? `It is ${B} tesla strong and is switched off evenly in ${t} seconds` : `It grows evenly from zero to ${B} tesla in ${t} seconds`}. How large is the circulation of E around the loop, in volts, leaving out the sign?`,
      right: { value: V, why: `The flux changes by ${B} × ${A} = ${num(B * A)}, and ${num(B * A)} / ${t} = ${num(V)} V.` },
      wrong: [
        { value: B * A, why: "That is the flux. What counts is how much of it comes or goes each second, so divide by the time.", mistake: "stopped-early", work: [`${B} × ${A} = ${num(B * A)}`] },
        { value: B / t, why: "That is how fast the field changes. The loop catches it over its whole area, so the area belongs in it too.", mistake: "only-a-part", work: [`${B} / ${t} = ${num(B / t)}`] },
        { value: B * A * t, why: "You multiplied by the time. But a slower change must give a smaller voltage.", mistake: "upside-down", work: [`${B} × ${A} × ${t} = ${num(B * A * t)}`] },
      ],
      typed: { unit: "V", hint: "First the flux, field times area. Then ask how much of it changes in each second." },
      solution: [`${off ? "At the start" : "At the end"} the flux of B through the loop is ${B} × ${A} = ${num(B * A)}, and ${off ? "at the end" : "at the start"} it is zero.`, `This change takes ${t} seconds: ${num(B * A)} / ${t} = ${num(V)}.`, `By law 2 that is the circulation of E: ${num(V)} V.`],
      sense: `It is the work on one coulomb carried once around. With ${V < 0.3 ? "a hundred turns of wire you would get a hundred times as much" : "a second turn of wire you would get twice as much"}.`,
      proof: () => slope((s) => (off ? B * (1 - s / t) : (B * s) / t) * A, t / 2) * (off ? -1 : 1),
    };
  }
  if (level === 2) {
    const B1 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), B2 = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.9, 1.2]), cm2 = r.pick([10, 20, 40, 50, 80, 100]), A = cm2 / 1e4, N = r.pick([10, 20, 50, 100, 200, 500]), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), dB = Math.abs(B2 - B1), V = (N * dB * A) / t;
    if (dB < 0.05 || V < 0.005 || V > 60) return null;
    return {
      question: `A coil has ${N} turns, each around ${cm2} cm². The magnetic field straight through it changes evenly from ${B1} to ${B2} tesla in ${t} seconds. How large is the voltage between the ends of the coil, leaving out the sign?`,
      right: { value: V, why: `For one turn (${num(Math.max(B1, B2))} − ${num(Math.min(B1, B2))}) × ${A} / ${t} = ${num(V / N)} V, and ${N} turns add up to ${num(V)} V.` },
      wrong: [
        { value: V / N, why: `That is the voltage of a single turn. The ${N} turns come one after the other, so their voltages add.`, mistake: "only-a-part", work: [`${num(dB)} × ${A} / ${t} = ${num(V / N)} V`] },
        { value: (N * B2 * A) / t, why: `You used the field at the end. There was a field of ${B1} tesla before, and only the change counts.`, mistake: "field-for-change", work: [`${N} × ${B2} × ${A} / ${t} = ${num((N * B2 * A) / t)} V`] },
        { value: V * 1e4, why: `The ${cm2} cm² went in as square meters. A square meter has 10,000 square centimeters.`, mistake: "units-slip", work: [`${cm2} instead of ${A}`] },
        { value: N * dB * A, why: "That is the change of flux through all turns. Divide it by the time.", mistake: "stopped-early", work: [`${N} × ${num(dB)} × ${A} = ${num(N * dB * A)}`] },
      ],
      typed: { unit: "V", hint: "Only the change of the field counts. Turn cm² into m², and remember all the turns." },
      solution: [`The area in square meters: ${cm2} cm² = ${A} m².`, `The field changes by ${num(dB)} tesla, so the flux through one turn changes by ${num(dB)} × ${A} = ${num(dB * A)}.`, `Each second that is ${num(dB * A)} / ${t} = ${num(V / N)}, so one turn gives ${num(V / N)} V.`, `${N} turns in a row give ${N} × ${num(V / N)} = ${num(V)} V.`],
      sense: "How strong the field was at the start and at the end does not matter, only the difference. A field a hundred times stronger that stays the same gives nothing.",
      proof: () => { let sum = 0; const flux = (s: number) => (B1 + ((B2 - B1) * s) / t) * A; for (let i = 0; i < N; i++) sum += (flux(t) - flux(0)) / t; return Math.abs(sum); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([0.5, 1, 2, 3, 4, 5, 10]), cm = r.pick([10, 20, 30, 40, 50]), B = r.pick([0.1, 0.2, 0.5, 0.8, 1, 1.5]), l = cm / 100, V = B * l * v;
    return {
      question: `A square wire loop with sides of ${cm} cm is pushed at ${v} m/s straight into the gap of a big magnet with ${B} tesla. While only its front part is inside the field, how large is the voltage around the loop?`,
      right: { value: V, why: `Each second the field covers ${l} × ${v} = ${num(l * v)} m² more of the loop. Times ${B} tesla that is ${num(V)} V.` },
      wrong: [
        { value: B * l * l, why: "That is the flux when the whole loop is inside. The question is how fast the flux grows on the way in.", mistake: "field-for-change", work: [`${B} × ${l}² = ${num(B * l * l)}`] },
        { value: B * l * l * v, why: "You multiplied the whole area by the speed. In one second the field covers the width of the loop times the way it moves.", mistake: "upside-down", work: [`${B} × ${l}² × ${v} = ${num(B * l * l * v)}`] },
        { value: V * 100, why: "The centimeters went in as meters.", mistake: "units-slip", work: [`${B} × ${cm} × ${v} = ${num(V * 100)}`] },
      ],
      typed: { unit: "V", hint: "How much more of the loop's area is inside the field after one second?" },
      solution: ["The field stays the same, but the flux through the loop grows, because more and more of the loop is inside.", `In one second it moves on by ${v} m, so ${l} × ${v} = ${num(l * v)} m² are added.`, `The flux grows by ${B} × ${num(l * v)} = ${num(V)} each second. That is ${num(V)} V.`],
      sense: "Once the whole loop is inside, the flux no longer changes, and the voltage is gone, though it still moves through a strong field.",
      proof: () => slope((time) => B * l * Math.min(l, v * time), l / (2 * v)),
    };
  }
  if (kind === 1) {
    const cm2 = r.pick([20, 50, 100, 200, 300]), A = cm2 / 1e4, B = r.pick([0.1, 0.2, 0.3, 0.5]), N = r.pick([50, 100, 200, 400]), turns = r.pick([5, 10, 25, 50]), quarter = 1 / turns / 4, V = (N * B * A) / quarter;
    if (V > 400 || V < 0.2) return null;
    return {
      question: `The coil of a small generator has ${N} turns of ${cm2} cm² each and turns ${turns} times a second in a field of ${B} tesla. In a quarter turn it goes from standing straight across the field to edge-on. How large is the average voltage during this quarter turn?`,
      right: { value: V, why: `In 1 / ${4 * turns} = ${num(quarter)} s the flux through each turn drops from ${num(B * A)} to zero: ${N} × ${num(B * A)} / ${under(quarter)} = ${num(V)} V.` },
      wrong: [
        { value: V / 4, why: `You divided by the time of a whole turn. A quarter turn takes only ${num(quarter)} s.`, mistake: "only-a-part", work: [`${N} × ${num(B * A)} / ${under(1 / turns)} = ${num(V / 4)}`] },
        { value: V / N, why: `That is the voltage of one turn of wire. There are ${N} in a row.`, mistake: "only-a-part", work: [`${num(B * A)} / ${under(quarter)} = ${num(V / N)}`] },
        { value: N * B * A, why: "That is the flux through all turns together. How fast it disappears is what counts.", mistake: "field-for-change", work: [`${N} × ${B} × ${A} = ${num(N * B * A)}`] },
      ],
      typed: { unit: "V", hint: "What is the flux at the start of the quarter turn, and what at its end? How long does it take?" },
      solution: [`Straight across the field the flux through one turn is ${B} × ${A} = ${num(B * A)}. Edge-on it is zero.`, `One whole turn takes 1 / ${turns} s, a quarter of it ${num(quarter)} s.`, `So the flux drops by ${num(B * A)} / ${under(quarter)} = ${num(B * A / quarter)} each second, on average. That is the voltage of one turn.`, `${N} turns give ${N} × ${num(B * A / quarter)} = ${num(V)} V.`],
      sense: "The field itself never changes here. It is enough that the loop turns away from it. All power stations work this way.",
      proof: () => (area((s) => N * B * A * 2 * Math.PI * turns * Math.sin(2 * Math.PI * turns * s), 0, quarter)) / quarter,
    };
  }
  const I = r.pick([0.5, 1, 2, 3, 5]), cm = r.pick([5, 10, 15, 20]), side = cm / 100, rate = I / (E0 * side * side);
  return {
    question: `A current of ${I} A runs onto a square metal plate with sides of ${cm} cm. Across a narrow gap stands a second plate. The electric field between them grows. How fast, in millions of millions (10¹²) of N/C each second? By law 4 the change of the flux of E in the gap must equal the current divided by ε₀ = 8.85 × 10⁻¹².`,
    right: { value: rate / 1e12, why: `The flux grows by ${I} / ε₀ = ${num(I / E0)} each second. Spread over ${num(side * side)} m² that is ${num(rate)} N/C each second.` },
    wrong: [
      { value: I / E0 / 1e12, why: "That is the change of the flux. The field is the flux for each square meter.", mistake: "stopped-early", work: [`${I} / (8.85 × 10⁻¹²) = ${num(I / E0)}`] },
      { value: ((I / E0) * side * side) / 1e12, why: "You multiplied by the area. On a larger plate the same charge is spread thinner, so the field grows more slowly.", mistake: "upside-down", work: [`${num(I / E0)} × ${num(side * side)} = ${num((I / E0) * side * side)}`] },
      { value: rate / 1e16, why: `The ${cm} cm have to be turned into meters before you square them.`, mistake: "units-slip", work: [`${cm} × ${cm} = ${cm * cm}`] },
    ],
    typed: { unit: "× 10¹² N/C per second", hint: "Charge on the plate over ε₀ is the flux in the gap. By how much does the charge grow each second?" },
    solution: [`Each second ${I} C more sits on the plate, for that is what ${I} A means.`, `By law 1 the flux of E in the gap is the charge over ε₀. So it grows by ${I} / (8.85 × 10⁻¹²) = ${num(I / E0)} each second.`, `The field is the flux divided by the area of ${side} × ${side} = ${num(side * side)} m²: ${num(rate)} N/C each second.`],
    sense: `Air sparks at about 3 million N/C, so with air in the gap this can go on for only about ${num(round(3e12 / rate, 2))} millionths of a second. Still, in this short time the gap makes the same B around it as the wire does. This was Maxwell's missing piece.`,
    proof: () => slope((t) => (4 * Math.PI * K * I * t) / (side * side), 1) / 1e12,
  };
}

const changeStories = fromCases({
  1: [
    (r) => {
      const [strong, weak] = r.pick([["a strong magnet that has been lying in the coil for an hour", "a weak magnet that is just being pulled out"], ["a huge steady field of 5 tesla through the loop", "a field of 0.01 tesla that is being switched off"], ["a coil that lies still in the strong steady field of a hospital scanner", "the same coil while it is carried out of the scanner"]] as const);
      return {
        question: `Compare two cases: ${strong}, and ${weak}. In which one is there a voltage around the wire?`,
        right: ["Only in the second", "Only a flux that changes makes E go around. A steady one gives nothing, however large it is."],
        wrong: [["In both, but more in the first", "There is more field in the first. But the size of the field is not in the law. Only how fast the flux changes is.", "field-for-change"], ["Only in the first", "In the second the field gets less, that is true. But just while it does, the flux changes, and that is what counts.", "field-for-change"]],
        solution: ["Law 2: the circulation of E is the rate of change of the flux of B.", "In the first case the flux is the same all the time. Its rate of change is zero, and so is the voltage.", "In the second case the flux gets smaller. As long as it does, there is a voltage."],
        sense: "If steady magnets made currents, a magnet in a drawer could light a lamp for years for nothing.",
        because: "Energy has to come from somewhere. In the second case somebody moves or switches something and pays for it. In the first case nobody does anything.",
      };
    },
  ],
  2: [
    (r) => {
      const grows = r.chance(0.5), up = r.chance(0.5), plusWay = grows ? -1 : 1, seen = up ? plusWay : -plusWay, name = (s: number) => (s > 0 ? "Against the clock" : "With the clock");
      return {
        question: `A magnetic field points straight ${up ? "up" : "down"} through a flat loop on the table, and it is getting ${grows ? "stronger" : "weaker"}. Seen from above, which way around does E push the charges in the loop, for plus charges?`,
        right: [name(seen), `With the thumb ${up ? "up" : "down"}, the way ${up ? "against" : "with"} the clock counts as plus. ${grows ? "The flux grows, and the minus in the law turns it around." : "The flux shrinks, so its rate is minus, and with the minus in the law that makes plus."}`],
        wrong: [[name(-seen), "One minus sign got lost. The law has one, and a field that gets weaker brings a second one.", "forgot-minus"], ["Neither way, for E points along the field", "E does not follow B here. It goes around it in circles, like water around a drain.", "like-electric"]],
        solution: [`Point the right thumb along B, ${up ? "up" : "down"}. The fingers curl ${up ? "against" : "with"} the clock, seen from above. Call that way plus.`, `The flux ${grows ? "grows, so its rate of change is plus" : "shrinks, so its rate of change is minus"}.`, `Law 2 has a minus sign: the circulation is ${grows ? "minus" : "plus"}.`, `So E pushes ${name(seen).toLowerCase()}.`],
        sense: `The current that this drives makes a field of its own, and that field points ${grows ? "against the growing one" : "the same way as the fading one"}. It always works against the change.`,
        because: `If the current helped the change instead, a tiny start would make itself grow without end, and energy would come from nothing. So it has to ${grows ? "hold back a field that grows" : "hold on to a field that fades"}.`,
      };
    },
  ],
  3: [],
});

/** How small is the magnetic part of the force between two charges that fly side by side? */
function crumb(r: Random): Made {
  const [what, v, note] = r.pick([["the electrons that drift through a copper wire", r.pick([5e-5, 1e-4, 2e-4, 2.5e-4]), "Only because plus and minus cancel so perfectly in the wire can we notice such a crumb. It runs every electric motor."], ["two protons in a beam of a small accelerator", r.pick([4e6, 6e6, 9e6, 1.5e7]), "The magnetic pull is there, and still tiny."], ["two electrons in an old television tube", r.pick([6e7, 7.5e7, 9e7]), "At such speeds the magnetic part can no longer be forgotten."], ["two electrons in an electron microscope", r.pick([1.5e8, 1.8e8, 2.1e8]), "Here the pull takes back a good part of the push. Close to the speed of light almost nothing of the push would be left."], ["two protons in the wind from the Sun", r.pick([3.5e5, 4.5e5, 6e5]), "Nobody would notice it beside the electric push."]] as const), value = (v / C) ** 2;
  return {
    question: `Two equal charges fly side by side at the same speed. You see an electric push and a magnetic pull, and the pull is v² / c² of the push. For ${what} the speed is ${num(v)} m/s. How large is this share? Take c = 3 × 10⁸ m/s.`,
    right: { text: num(value), value, why: `v / c = ${num(v / C)}, and its square is ${num(value)}.` },
    wrong: [
      { text: num(v / C), value: v / C, why: "The square is missing. The pull needs one speed to make B and another one to feel it, so the speed comes in twice.", mistake: "stopped-early", work: [`${num(v)} / (3 × 10⁸) = ${num(v / C)}`] },
      { text: num((C / v) ** 2), value: (C / v) ** 2, why: "The fraction is upside down. The magnetic part is the small one, so the share is below 1.", mistake: "upside-down", work: [`(3 × 10⁸ / ${under(v)})² = ${num((C / v) ** 2)}`] },
      { text: num(value * 10), value: value * 10, why: "One power of ten slipped away. When you square a power of ten, its exponent doubles.", mistake: "units-slip" },
    ],
    solution: [`v / c = ${num(v)} / (3 × 10⁸) = ${num(v / C)}.`, `Squared that is ${num(value)}.`, `So the magnetic pull is ${num(value)} of the electric push.`],
    sense: note,
    proof: () => {
      // The B of one charge at the other, by law 4 (B = v E / c²), and then q v B against q E.
      const field = 1000, magnetic = (v * field) / (C * C);
      return (v * magnetic) / field;
    },
  };
}

const movingMakesB = fromCases({
  1: [
    (r) => {
      const [thing, place, someone, them] = r.pick([["a charged balloon", "lies on a table", "a friend", "your friend"], ["a charged ball", "rests on a glass stand", "a cyclist", "the cyclist"], ["a rubbed comb", "lies on a bench", "someone in a train", "this person"]] as const), charge = `${thing} that ${place}`, ask = r.int(0, 2), who = r.pick(PEOPLE);
      const [q, right, why, w1, y1] = ([
        [`You stand beside ${charge}. ${capital(someone)} moves past both of you, steadily. What does ${them} find around the charge?`, "An electric and a magnetic field", "For someone who moves past, the charge is in motion, and a charge in motion is a current.", "Only an electric field, as you do", "For you the charge is at rest. For the one who passes it moves, and moving charges have B around them."],
        [`You stand beside ${charge}, and so does ${who}. Nobody moves. What do the two of you find around the charge?`, "Only an electric field", "The charge is at rest for both of you. No motion, no current, no B.", "An electric and a magnetic field, since there is a charge", "A charge at rest makes only E. For B it would have to move, seen by you."],
        [`${capital(thing)} is carried past you in a van. ${who} sits in the van beside it. What does ${who} find around the charge?`, "Only an electric field", `For ${who} the charge does not move. It rides along.`, "An electric and a magnetic field, for the charge is moving", `It moves for you on the road. For ${who} in the van it is at rest, and there is no B.`],
      ] as const)[ask];
      return {
        question: q, right: [right, why], wrong: [[w1, y1, "same-for-all"], ["No field at all", "The charge pushes other charges, whoever looks. So everyone finds at least an electric field.", "same-for-all"]],
        solution: ["Name the one who looks, and ask how the charge moves for this person.", ask === 0 ? "Seen by the one who passes, the charge moves the other way." : "For this person the charge is at rest.", ask === 0 ? "A moving charge is a current, and B goes around every current. E is there as well." : "A charge at rest has E around it and no B."],
        sense: "The mixture of E and B depends on who looks. What the charges do in the end does not.",
        because: "Test it with a second charge at rest beside the first one. Everyone must agree that the two fly apart. How they explain the push, with E alone or with E and B, may differ.",
      };
    },
    (r) => {
      const [doer, sees] = r.pick([["A strong current in a thick cable turns the needle of a compass", "the cable"], ["A magnet pulls on a wire with a current, and the wire jumps", "the magnet"], ["A coil with a current turns a small magnet beside it", "the coil"], ["A big magnet pushes a thin foil with a current to the side", "the big magnet"]] as const);
      return {
        question: `${doer}. What happens to ${sees} itself?`,
        right: ["It is pushed back just as hard", "Every push has a partner of the same strength the other way. Otherwise momentum would come from nowhere."],
        wrong: [["Nothing, for it does the pushing", "Whoever pushes is pushed. A heavy or fixed thing only does not show it.", "one-way-push"], ["It is pushed back, but more weakly, since it is larger", "The two pushes are equal. The larger thing only gains less speed from the same push.", "one-way-push"]],
        solution: ["The two act on each other through their fields. Each one sits in the field of the other.", "If only one of them were pushed, the total momentum would change by itself.", `So ${sees} gets the same push, in the other direction.`],
        sense: "In an electric motor you feel it: hold the shaft, and the housing wants to turn the other way.",
        because: "Hang both on threads, and both swing out. The light one moves more, and that is only because it is light.",
      };
    },
  ],
  2: [
    (r) => {
      const same = r.chance(0.5), [a, b] = r.pick([["Two strips of foil hang close side by side", "strip"], ["Two long wires run side by side", "wire"], ["Two flexible cables lie next to each other on a smooth floor", "cable"]] as const), I = r.pick([5, 10, 20, 50]);
      return {
        question: `${a}. A current of ${I} A runs through each, ${same ? "both in the same direction" : "in opposite directions"}. No magnet is near. What do they do?`,
        right: [same ? "They pull each other closer" : "They push each other apart", `Each lies in the magnetic field of the other. Currents ${same ? "the same way attract" : "in opposite directions repel"}.`],
        wrong: [[same ? "They push each other apart" : "They pull each other closer", `${same ? "Charges of the same kind" : "Charges of opposite kinds"} do that when they are at rest. For currents it is the other way around: the same way attracts, and opposite ways repel.`, "current-means-charged"], ["They do nothing to each other", "Each of them is neutral, that is true. But the moving charges in one make a field, and the moving charges in the other feel it. No magnet is needed.", "current-means-charged"]],
        solution: ["The current in the first makes a magnetic field that goes around it (law 4).", `The charges in the second ${b} move through this field, so they are pushed sideways: q v × B.`, `Take the right hand twice, once for B and once for the push. For currents ${same ? "the same way it points toward the other" : "in opposite directions it points away from the other"}.`, "The other one gets the same push back."],
        sense: "In a coil all the turns carry the current the same way, so they press together. In very strong magnets this force can crush the wire.",
        because: "Two charges that fly side by side feel a magnetic pull on top of their electric push. In a wire the push is cancelled by the atoms, and the pull is left. Turn one motion around, and the sign turns too.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["A magnet is pushed toward a coil that rests on the table", "The coil is pushed toward the magnet, which rests"], ["A magnet falls through a copper ring", "The ring is thrown upward past the magnet at the same speed"]] as const);
      return {
        question: `Case one: ${first.charAt(0).toLowerCase()}${first.slice(1)}. Case two: ${second.charAt(0).toLowerCase()}${second.slice(1)}. In both cases they approach each other equally fast. How do the currents compare?`,
        right: ["Both cases give the same current", "Only the motion of one against the other counts. It cannot matter which of them we call at rest."],
        wrong: [["Only case one gives a current", "In case two no E goes around, that is true. But the charges in the wire move through B and are pushed by v × B. Another story, and the same current.", "same-for-all"], ["Case two gives the weaker current", "Then one could find out who is really at rest. No experiment has ever shown such a thing.", "same-for-all"]],
        solution: ["Case one: the magnet moves, so the field at the wire changes. An E goes around and drives the charges.", "Case two: the magnet rests and its field stays as it is, but the charges in the wire move through B and are pushed.", "Someone who rides along with the magnet sees case one as case two. Both must find the same current.", "So the two stories are two views of one thing."],
        sense: "Einstein began his first paper on relativity in 1905 with exactly this puzzle.",
        because: "The flux through the wire grows by the same amount in the same time in both cases. The law for the voltage asks for nothing else.",
      };
    },
    (r) => {
      const battery = r.chance(0.6), magnet = !battery || r.chance(0.5), both = battery && magnet, [way, other] = r.pick([["out of the gap", "deeper into the gap"], ["deeper into the gap", "out of the gap"]] as const);
      const done = both ? "the battery and the magnet are both turned around" : battery ? "the battery is turned around, so the current runs the other way" : "the magnet is turned around, so its poles change places";
      return {
        question: `A strip of foil hangs between the poles of a magnet. When a battery sends a current through it, it jumps ${way}. Now ${done}, and the current is switched on again. What does the foil do?`,
        right: [`It jumps ${both ? way : other}, just as strongly`, both ? "The push has v and B in it. Both are reversed, and two reversals cancel." : "The push has v and B in it. One of them is reversed, so the push is too."],
        wrong: [[`It jumps ${both ? other : way}, just as strongly`, both ? "One reversal would do that. Here both the current and the field are turned around." : "The strength is the same, but the direction is not: one of the two arrows in v × B has been reversed.", "forgot-minus"], ["It swings over to the nearer pole and stays there", "Foil is not iron, so no pole pulls it. The push on a current is at right angles to the field, and the field runs from pole to pole.", "like-electric"]],
        solution: ["The electrons in the foil move across the field, so each is pushed by q v × B, and they take the foil with them.", `${both ? "Turning the battery reverses v, and turning the magnet reverses B" : battery ? "Turning the battery reverses v" : "Turning the magnet reverses B"}.`, both ? "Two reversals in the product cancel." : "One reversal in the product turns the push around.", `So the foil jumps ${both ? way : other}.`],
        sense: "A motor uses this. Its coil gets the current turned around at every half turn, so that the push always helps it along.",
        because: both ? "Take the whole setup and give it half a turn around the line along which the foil jumps. Now the current runs the other way and the poles have changed places, but the jump still points along that line as before. And a turn cannot change what happens." : "The push has to be at right angles to the current and to the field, so only two ways are open: out or in. If the reversed setup gave the same way, the push would not depend on the direction of the current or the field at all.",
      };
    },
    (r) => {
      const [charge, where] = r.pick([["a charged ball", "on a post beside the road"], ["a charged balloon", "tied to a fence"], ["a charged drop of oil", "that floats at rest in the air"]] as const);
      return {
        question: `Two cyclists pass ${charge} ${where} at the same speed, one to the north and one to the south. You stand beside it. What do the three of you find?`,
        right: ["You find only E. The cyclists find E and opposite B", "Seen by the one, the charge moves south, and seen by the other, north. Opposite currents have opposite B."],
        wrong: [["All three find E and the same B", "For you the charge is at rest, so there is no B. And for the two cyclists it moves in opposite directions.", "same-for-all"], ["All three find only E, for the charge does not move", "It does not move for you. For each cyclist it runs past, and that is a current.", "same-for-all"]],
        solution: ["Ask for each one how the charge moves.", "For you it is at rest: E and no B.", "For the cyclist who goes north the charge comes south, and for the other one it comes north. Each finds a current, and B around it.", "The two currents run opposite ways, so the B arrows at any place are opposite too."],
        sense: "At the speed of a bicycle this B is far too weak to measure. For particles near the speed of light its push rivals that of E.",
        because: "Whatever B is for the one cyclist, a mirror between the two turns the one story into the other, and in a mirror the turning around the path is reversed.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), obj = r.pick(["charged balls", "protons", "charged drops"]);
      return {
        question: `Two equal ${obj} fly side by side past you. You say: they repel electrically, and as two currents the same way they also attract a little. ${who} flies along with them and sees them at rest. What does ${who} say?`,
        right: ["There is only an electric push, and still we are both right", `For ${who} nothing moves, so there is no B. In the end you agree on where they go. Clocks and lengths differ between you two, and with that all fits together.`],
        wrong: [["There is a magnetic pull too, for a force cannot depend on who looks", "Its split into electric and magnetic does depend on it. For someone who flies along, the charges have no speed.", "same-for-all"], [`They must drift apart faster for ${who}, so one of us is wrong`, `They do drift apart a little faster on ${who}'s clock. But that clock and yours run differently, and by just this amount.`, "same-for-all"]],
        solution: [`${who} sees two charges at rest. There is E and no B, so only the electric push.`, "You see two moving charges. Each makes a B, and each moves through the B of the other. That gives a small pull, v² / c² of the push.", "So for you they drift apart a little more slowly.", "Moving clocks run slower by just this amount. Both descriptions lead to the same events."],
        sense: "E and B are two sides of one thing. How it splits depends on how you move, much as a stick casts another shadow for each place of the lamp.",
        because: `Suppose the two hit two bells. Whether a bell rings is a plain fact, and you and ${who} have to agree on it. So the different stories must lead to the same ending.`,
      };
    },
    (r) => {
      const mm = r.pick([0.05, 0.1, 0.2]);
      return {
        question: `In a copper wire the electrons drift at only ${mm} mm each second. The magnetic pull between two such wires is an unbelievably small share of the electric push between the electrons. Why can we notice it at all?`,
        right: ["The plus charge of the atoms cancels the electric push", "The wire is neutral as a whole. So the tiny magnetic part is all that is left, and an enormous number of electrons share in it."],
        wrong: [["The electrons get much faster in a strong current", "Even in a strong current they crawl along. What makes the current strong is their number.", "current-means-charged"], ["The wire carries a surplus of electrons, and that adds to the pull", "It has no surplus. And if it had one, the electric push would drown the pull at once.", "current-means-charged"]],
        solution: ["The magnetic part is about v² / c² of the electric part. For such a slow drift that is a number with some 25 zeros behind the point.", "But the plus charges of the atoms cancel the electric part of the electrons.", "The plus charges stand still, so they do not cancel the magnetic part.", "What is left is the crumb, times an enormous number of electrons. That is enough to run a train."],
        sense: "Upset the balance of plus and minus by a tiny share, and the electric force would be the larger one by far.",
        because: "Two beams of electrons in empty space, without any atoms, do push each other apart. In the wire, with the same electrons, one finds a pull. The atoms make the difference.",
      };
    },
    (r) => {
      const [cut, more] = r.pick([["A bar magnet has no battery and no wire", "a bar magnet"], ["A fridge magnet lies in a drawer for years", "the fridge magnet"], ["The needle of a compass is a magnet without any current from outside", "the needle"]] as const);
      return {
        question: `By law 4 steady B goes around currents. ${cut}. Where does the field of ${more} come from?`,
        right: ["From the lined-up spins of its electrons", "Each electron is a tiny magnet by its spin. In other stuff they point every way and cancel. In a magnet great numbers of them line up and help each other."],
        wrong: [["From magnetic charge that sits on its two ends", "Cut it, and each half has two poles again. Lone poles have never been found.", "like-electric"], ["From electric charge that was rubbed onto it", "Charge at rest gives an electric field, no B. And a magnet does not lift bits of paper.", "current-means-charged"]],
        solution: ["Look for something that goes around without ever stopping.", "In the atoms electrons circle, and each electron has a spin of its own. Each is a tiny magnet.", "In iron neighbors like to line up, and large groups point the same way.", "All together they act like one coil around the whole bar."],
        sense: "Heat the magnet until it glows, and the order is lost. When it has cooled again far from other magnets, it hardly pulls any more.",
        because: "A coil of the same shape with a steady current gives the same field outside, down to the finest detail. So something in the bar must go around like a current.",
      };
    },
  ],
});

/** Radar: the time of an echo tells how far away something is. */
function echoDistance(r: Random): Made {
  const [thing, wait, unit, per] = r.pick([["the Moon", [2.5, 2.6, 2.7], "seconds", 1], ["the planet Venus", [280, 400, 600], "seconds", 1], ["a rock that passes the Earth", [4, 12, 20, 30], "seconds", 1], ["an airplane", [80, 120, 200, 300], "millionths of a second", 1e-6], ["a ship on the horizon", [100, 130, 160], "millionths of a second", 1e-6], ["a rain cloud", [150, 400, 600, 900], "millionths of a second", 1e-6]] as const);
  const n = r.pick(wait), t = n * per, km = (C * t) / 2 / 1000, big = km >= 1e5, out = big ? 1e6 : 1, unitOut = big ? "million km" : "km", say = (x: number) => `${num(x / out)} ${unitOut}`;
  return {
    question: `A radar sends a short radio pulse to ${thing}. The echo comes back after ${num(n)} ${unit}. Radio waves run at 3 × 10⁸ m/s, which is 300,000 km/s. How far away is it, in ${big ? "millions of kilometers" : "kilometers"}?`,
    right: { value: km / out, why: `In that time the pulse runs 300,000 × ${num(t)} = ${num(2 * km)} km, there and back. Half of it is the distance: ${say(km)}.` },
    wrong: [
      { value: (2 * km) / out, why: "That is the whole way of the pulse, there and back. The distance is half of it.", mistake: "stopped-early", work: [`300,000 × ${num(t)} = ${num(2 * km)} km`] },
      { value: (4 * km) / out, why: "You doubled the way. The time already holds the way there and the way back, so the distance is half of what the pulse has run.", mistake: "upside-down", work: [`2 × 300,000 × ${num(t)} = ${num(4 * km)} km`] },
      { value: (km / out) * 1000, why: "That is a thousand times too much. The speed in meters per second gives meters, and a kilometer has 1,000 of them.", mistake: "units-slip" },
    ],
    typed: { unit: unitOut, hint: "How far does the pulse run in that time? And what part of this way is the distance?" },
    solution: [`The pulse was on its way for ${num(n)} ${unit}${per === 1 ? "" : `, or ${num(t)} s`}.`, `In this time it ran 300,000 × ${num(t)} = ${num(2 * km)} km.`, `That is there and back. So the distance is ${num(2 * km)} / 2 = ${num(km)} km${big ? `, or ${say(km)}` : ""}.`],
    sense: thing === "the Moon" ? "That fits: the Moon is between 0.36 and 0.41 million km away. With flashes of laser light this distance is known to a few millimeters." : "The pulse needs no wire and no air. Its fields make each other on the whole way there and back, and they always do it at the same speed.",
    proof: () => { const step = t / 1000; let gone = 0, clock = 0; while (clock < t / 2 - step / 2) { gone += C * step; clock += step; } return gone / 1000 / out; },
  };
}

/** Fields take their time: what arrives now has left long ago. */
function onTheWay(r: Random, level: 1 | 2 | 3): Made {
  if (level === 2 && r.chance(0.5)) return echoDistance(r);
  if (level < 3) {
    const [from, to, d, unit, per] = r.pick([["the Moon", "the Earth", 3.84e8, "seconds", 1], ["the Sun", "the Earth", 1.5e11, "minutes", 60], ["Mars, when it is close,", "the Earth", 6e10, "minutes", 60], ["Jupiter", "the Earth", 6.3e11, "minutes", 60], ["Saturn", "the Earth", 1.2e12, "minutes", 60], ["Neptune", "the Earth", 4.35e12, "hours", 3600], ["a satellite for television", "your roof", 3.6e7, "seconds", 1], ["a radio mast 60 km away", "your radio", 6e4, "millionths of a second", 1e-6], ["the space probe Voyager 1", "the Earth", 2.5e13, "hours", 3600]] as const), back = level === 2, t = (d * (back ? 2 : 1)) / C / per;
    return {
      question: back ? `You send a radio wave to ${from} and wait for the echo or an answer that is sent back at once. The distance is ${num(d)} m, and radio waves move at 3 × 10⁸ m/s. How long do you wait, in ${unit}?` : `A signal starts at ${from} and runs to ${to}, ${num(d)} m through ${d > 1e6 ? "empty space" : "the air"}, at 3 × 10⁸ m/s. How long is it on its way, in ${unit}?`,
      right: { value: t, why: `${back ? "There and back that is 2 × " : ""}${num(d)} m / (3 × 10⁸ m/s) = ${num(t * per)} seconds${per === 1 ? "" : `, or ${num(t)} ${unit}`}.` },
      wrong: [
        ...(back ? [{ value: t / 2, why: "That is the way there. The answer has to come back as well.", mistake: "only-a-part", work: [`${num(d)} / (3 × 10⁸) = ${num((t / 2) * per)} s`] }] : []),
        ...(per === 1 ? [] : [{ value: t * per, why: `That is in seconds. The question asks for ${unit}.`, mistake: "units-slip", work: [`${num(t * per)} s`] }]),
        { value: 1 / t, why: "The fraction is upside down. A longer way must take longer.", mistake: "upside-down" },
        { value: t * 10, why: "One power of ten slipped away. When you divide powers of ten, subtract the exponents.", mistake: "units-slip" },
      ],
      typed: { unit, hint: `Way divided by speed.${back ? " Think of the way back." : ""}${per === 1 ? "" : ` Then turn the seconds into ${unit}.`}` },
      solution: [`The way is ${back ? "there and back, 2 × " : ""}${num(d)} m${back ? ` = ${num(2 * d)} m` : ""}.`, `Time is way divided by speed: ${num(d * (back ? 2 : 1))} / (3 × 10⁸) = ${num(t * per)} seconds.`, ...(per === 1 ? ["On its way it needs no source and no stuff. Its changing B makes E, and its changing E makes B."] : [`In ${unit} that is ${num(t)}.`])],
      sense: "So a field is never the news of now. What reaches you tells what the charges over there did that long ago.",
      proof: () => { const step = d / 1000; let time = 0; for (let i = 0; i < (back ? 2000 : 1000); i++) time += step / C; return time / per; },
    };
  }
  const [name, f, u, per] = r.pick([["A radio station sends at", r.pick([88, 95, 100, 104]), "MHz", 1e6], ["A kitchen oven works with waves of", 2.45, "GHz", 1e9], ["A phone talks to its mast at", r.pick([0.8, 1.8, 2.6, 3.5]), "GHz", 1e9], ["A small radar sends waves of", r.pick([10, 24, 77]), "GHz", 1e9], ["A transmitter for submarines works at", r.pick([15, 20, 25]), "kHz", 1e3]] as const);
  const hz = f * per, wave = C / hz, big = wave >= 1000 ? 1000 : wave >= 0.5 ? 1 : 0.01, unit = big === 1000 ? "km" : big === 1 ? "m" : "cm", quarter = r.chance(0.5), value = (quarter ? wave / 4 : wave) / big;
  return {
    question: `${name} ${f} ${u}: its fields go through ${num(hz)} full cycles each second. ${quarter ? "At some moment E is strongest at one place. How far ahead along the wave is E zero at that same moment, the nearest such place" : "At some moment E is strongest at one place. How far ahead along the wave is the next place where E is just as strong in the same direction"}? The wave runs at 3 × 10⁸ m/s. Give the answer in ${unit}.`,
    right: { value, why: `During one cycle the wave runs 3 × 10⁸ / ${under(hz)} = ${num(wave)} m. ${quarter ? "From strongest to zero is a quarter of that." : "That is the distance from one crest to the next."}` },
    wrong: [
      { value: quarter ? wave / big : wave / 2 / big, why: quarter ? "That is the way from one crest to the next. From strongest to zero is only a quarter of a cycle." : "Half a wave ahead E is just as strong, but it points the other way.", mistake: quarter ? "stopped-early" : "forgot-minus", work: [`3 × 10⁸ / ${under(hz)} = ${num(wave)} m${quarter ? "" : `, half of it ${num(wave / 2)} m`}`] },
      { value: quarter ? wave / 2 / big : wave / 4 / big, why: quarter ? "Half a wave ahead E is strongest again, only the other way around. Zero lies halfway to that." : "A quarter of a wave ahead E is zero.", mistake: "stopped-early" },
      { value: hz / C / big, why: "The fraction is upside down. Faster cycles must give shorter waves.", mistake: "upside-down", work: [`${num(hz)} / (3 × 10⁸) = ${num(hz / C)}`] },
      { value: value * 10, why: "One power of ten slipped away.", mistake: "units-slip" },
    ],
    typed: { unit, hint: "How far does the wave run while the field goes through one cycle?" },
    solution: [`One cycle takes 1 / ${under(hz)} seconds.`, `In this time the wave runs 3 × 10⁸ / ${under(hz)} = ${num(wave)} m. So its pattern repeats after ${num(wave)} m.`, quarter ? `From strongest to zero is a quarter of a cycle: ${num(wave / 4)} m${big === 1 ? "" : `, which is ${num(value)} ${unit}`}.` : `That is the next place where E is as strong in the same direction${big === 1 ? "" : `: ${num(value)} ${unit}`}.`],
    sense: "Where E changes fastest in time, it makes the B for the next moment, and B does the same for E. So the whole pattern moves on, by one wavelength in every cycle.",
    proof: () => { const E = (x: number) => Math.cos((2 * Math.PI * hz * x) / C), step = wave / 4000; let x = step; if (quarter) { while (E(x) > 0) x += step; return x / big; } while (E(x) <= E(x - step)) x += step; while (E(x + step) > E(x)) x += step; return x / big; },
  };
}

const runsOn = fromCases({
  1: [
    (r) => {
      const [what, where] = r.pick([["The light of a star", "has crossed empty space for four years"], ["A radio message", "has been on its way from a space probe for hours"], ["The flash of an exploding star", "has traveled among the stars for a thousand years"], ["The light of the Sun", "is halfway to the Earth"]] as const);
      return {
        question: `${what} ${where}, far from any charge. What keeps it going?`,
        right: ["Its changing B makes E, and its changing E makes B", "Laws 2 and 4 work in empty space too, without any charge or current. Each field renews the other."],
        wrong: [["The source, which goes on pushing it from behind", "Once a wave is on its way it no longer needs its source. That may have gone out in the meantime.", "wave-needs-help"], ["A thin stuff in space that passes the shaking on", "People looked for such a stuff, the ether, with great care. Nobody has found any, and the four laws do not need it.", "wave-needs-help"]],
        solution: ["Look at what is there: no charges, no currents, no stuff. Only the fields.", "Law 2: where B changes, E goes around. Law 4: where E changes, B goes around.", "Both change in a wave. So each one makes the other, a little farther on each time."],
        sense: "The speed at which this works comes out of the laws, and it is the speed of light. That is how Maxwell found out what light is.",
        because: "Take away one of the two rules, and the chain breaks: a changing B would make an E that makes nothing more. Before Maxwell added his piece to law 4, nobody could explain a wave without charges.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, d, field] = r.pick([["the Sun suddenly went out", "8 minutes", "light"], ["a charge one light-second away were given a sudden shake", "1 second", "electric field"], ["the star Sirius exploded tonight", "almost 9 years", "light"]] as const);
      return {
        question: `Suppose ${event}. When would the ${field} here with us change?`,
        right: [`After ${d}, when the news gets here`, `Until then everything here is as before. The fields here depend only on the fields close by a moment ago. The news has to run the whole way, at the speed of light.`],
        wrong: [["At once, since the field belongs to its source", "The field on the way does not know yet what has happened. It exists on its own.", "wave-needs-help"], ["At once, but weaker because of the distance", "The distance makes it weaker, that is right. But it also makes it late.", "only-a-part"]],
        solution: ["What happens at one place depends only on the fields there and just beside it.", "A change spreads from neighbor to neighbor, at the speed of light.", `For this distance that takes ${d}.`, "So what we receive now was sent that long ago."],
        sense: "That is why we call a field real. It carries energy and news on its own, even when its source is gone.",
        because: "If the news came at once, one could send messages without any delay to every place. All measurements with radio waves to space probes show the delay, to the last fraction of a second.",
      };
    },
    (r) => {
      const [thing, out] = r.pick([["a strong steady current in a straight wire", "a steady B around it"], ["a charged ball at rest", "a steady E around it"], ["a big magnet that lies still", "a steady B around it"]] as const), other = thing.includes("ball") ? "a charged ball that is shaken up and down" : thing.includes("wire") ? "the same wire with a current that goes back and forth" : "the same magnet when it is spun quickly end over end";
      return {
        question: `Which of the two sends waves out into space: ${thing}, or ${other}?`,
        right: ["Only the second", "Only changing fields can make each other and run away. Steady ones stay with their source."],
        wrong: [["Both of them", `Both have a field. But the first has only ${out}, and nothing in it changes, so nothing new is made, and nothing runs away.`, "field-for-change"], ["Only the first", "Its field is always at full strength, but it stays where it is. For a wave the fields have to change.", "field-for-change"]],
        solution: [`The first one makes ${out}. It is the same now and tomorrow.`, "Laws 2 and 4 say: only a change of one field makes the other.", `In the second case ${thing.includes("magnet") ? "the poles change places all the time" : "the charges get faster and slower all the time"}, so the fields around change too.`, `The changing E and B feed each other and run off. ${thing.includes("magnet") ? "Some dead stars are huge spinning magnets, and they slow down because the waves carry their energy away" : "That is how an antenna works"}.`],
        sense: "It is like a boat at rest on a lake and one that rocks. Only the second one sends out waves.",
        because: "A wave carries energy away. A steady current or a charge at rest would have to pay for it forever, and nothing about them gets less.",
      };
    },
  ],
  3: [
    () => ({
      question: "A current runs onto a metal plate, across a gap from a second plate. Take a loop around the wire. A flat soap film over the loop is pierced by the wire. A film that bulges out through the gap is not pierced by any current. How can law 4 give the same B around the loop for both films?",
      right: ["In the gap E grows, and its change counts just like the current", "The charge on the plate grows by I each second, so by law 1 the flux of E grows by I / ε₀. That is just what the current gives."],
      wrong: [["Some charge does jump across the gap all the time", "No charge crosses it. A compass beside the gap swings all the same, for the current is not the only thing in law 4.", "only-a-part"], ["It cannot, so B is weaker around the gap than around the wire", "One and the same loop can have only one circulation. Measured, B around the gap is just as strong.", "only-a-part"]],
      solution: ["Law 4 has two parts: the current through the film, and the change of the flux of E through it.", "Flat film: the current I goes through, and E there hardly matters. It gives I / ε₀.", "Bulging film: no current, but the plate's charge Q makes a flux Q / ε₀ in the gap. Q grows by I each second, so this gives I / ε₀ as well.", "Same loop, same answer. Without the second part the law would contradict itself."],
      sense: "This was the piece that Maxwell added. With it, changing fields could make each other, and light was explained.",
      because: "Bulge the film slowly from the one shape to the other. Nothing at the rim changes, so the answer must not jump at the moment when the film slips off the wire.",
    }),
    (r) => {
      const [drop, left] = r.pick([["a changing B makes E (law 2)", "a changing E would make B, and that B would make nothing more"], ["a changing E makes B (law 4)", "a changing B would make E, and that E would make nothing more"]] as const);
      return {
        question: `Suppose one rule were missing in nature: that ${drop}. All the rest stayed as it is. What would happen to light?`,
        right: ["There would be none, for no wave could go on", `The chain would break after one step: ${left}.`],
        wrong: [["It would be only half as strong", "The two fields do not share the work like two lamps. Each one needs the other to exist at all far from its source.", "only-a-part"], ["Nothing, for it would run on once it had started", "That holds for a ball without friction. A wave has to be made anew at each place, and for this both rules are needed.", "only-a-part"]],
        solution: ["In empty space there are no charges and no currents. A field there can come only from a change of the other field.", `Without this rule ${left}.`, "The pattern could not renew itself a little farther on, and nothing would leave the neighborhood of the charges.", "So there would be no light, no radio and no warmth from the Sun."],
        sense: "Before the 1860s people knew only one of the two rules. The other was found with a pencil, before anyone had seen its effect.",
        because: "Try to write a wave with E alone. Wherever E changes from place to place in a wave, it goes around small loops, and that must come with a changing B. One without the other does not fit the laws.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "two-charges", name: "The force between two charges",
    spot: "Two or three charges sit still, and a force or a distance is asked for.",
    teach: [
      "Think of a lawn sprinkler that sends out the same amount of water each second in all directions. Close by, a square plate catches a lot. Twice as far away the same water is spread over an area twice as wide and twice as high, so the plate catches a quarter. At three times the distance it catches a ninth.",
      "The electric force thins out in the same way. That is where r² below the line comes from. And above the line stand both charges, because every bit of the one pushes every bit of the other. Twice as many bits on one side make twice as many pushes.",
      "Take 4 N at some distance. Twice as far: 1 N. Half as far: 16 N. One charge three times as large: 12 N. For such questions you need no k at all.",
      "You need k only when nothing is given to compare with. Then meters and coulombs are a must. k is a very large number, 9 × 10⁹, and usual charges are millionths of a coulomb. The two make up for each other.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Follow the curve of the point. Set the distance to 2, then to 3. By how much has the field dropped each time? Then compare it with the long wire.",
      saw: "For the point 0.250 is left at 2 and 0.111 at 3, so a quarter and a ninth. For a long wire it is a half and a third, because the field can spread only in two directions there. The rule about the square belongs to a point or a ball.",
    },
    plan: [
      "Is there something to compare with? Then use factors only.",
      "The distance factor is squared and divides. Each charge factor multiplies once.",
      "Otherwise turn everything into meters and coulombs, and put it into k q₁ q₂ / r².",
      "Work with the digits and the powers of ten separately.",
      "With more than two charges: find each push alone, then add them as arrows.",
    ],
    say: {
      ask: "Why does the force drop to a quarter, and not to a half, when two charges are moved twice as far apart?",
      points: ["The charge acts in all directions of space", "At twice the distance the same total is spread over a larger ball", "The skin of a ball twice as wide has four times the area", "So each spot gets a quarter"],
      model: "Whatever goes out from a charge goes out in all directions. Think of a ball around it. At twice the distance the ball is twice as wide, and its skin has four times the area. The same total is spread over four times as much skin, so each spot on it gets only a quarter. That is why the distance comes in with its square.",
    },
    step: "Work one through: two charged balls",
    before: { lesson: "gravity", what: "a force that falls off with the square of the distance" },
    make: (r, level) => (level === 1 ? compareForces : level === 2 ? coulombOnce : coulombStretch)(r),
  },
  {
    id: "hidden-balance", name: "Strong, but balanced", concept: true,
    spot: "The question is why electricity is noticed or not noticed, why matter is solid, or why atoms and nuclei hold together.",
    teach: [
      "Two teams of a thousand people each pull on a rope, and the rope does not move. Someone who sees only the knot in the middle would say: nobody is pulling here. Yet a single person who lets go would move the whole thing. Ordinary matter is like this. It is full of plus and minus, pulling and pushing with incredible strength, and all we see is the knot.",
      "How strong the teams are, you see when the balance is upset. A rubbed balloon has perhaps one electron too many for every million million. That is enough to hold it on the wall against the whole Earth.",
      "The balance is good only from far away. When two atoms nearly touch, a plus here is closer to a minus there, and something is left over. These leftovers make glue, steel and all of chemistry.",
      "Two things are not explained by electricity at all. That an electron does not fall into the nucleus, and does not let itself be crowded, is quantum mechanics. And that the protons in a nucleus stay together is the work of the nuclear force, strong and very short.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "Here an opposite pair, a plus and a minus side by side, is compared with a single charge. Set the distance to 4, then to 10. How much of the single charge's field is left for the pair each time?",
      saw: "At 4 the single charge gives 0.250 and the pair 0.129, about half. At 10 it is 0.040 and 0.008, only a fifth. The farther away you are, the better the two cancel. That is why atoms are strong neighbors and quiet from afar.",
    },
    plan: [
      "Ask whether something is missing or whether two things cancel.",
      "From far away: compare the totals of plus and minus. Up close: compare distances.",
      "Remember which adds up. Mass always, charge only if there is a surplus.",
      "For the size of atoms think of quantum mechanics, for nuclei of the short nuclear force.",
    ],
    say: {
      ask: "If electric forces are so incredibly strong, why do I not feel them all the time?",
      points: ["Everything contains both kinds of charge", "In ordinary matter they balance almost perfectly", "So pushes and pulls cancel from a distance", "But you do feel them whenever you touch something"],
      model: "Everything around me is made of plus and minus charges in equal amounts. For each push there is a pull just as strong, so from a distance nothing is left. Only when the balance is upset a little, as with a rubbed balloon, do I notice something. But in a way I feel them all the time: when I touch a table, it is the electrons that push back.",
    },
    step: "How fine is the balance?",
    make: (r, level) => (r.chance(0.35) ? countElectrons(r, level) : balance(r, level)),
  },
  {
    id: "sideways-push", name: "The sideways push", concept: true,
    spot: "A charge meets a magnetic field, at rest or in motion, and you want to know whether, where or how hard it is pushed.",
    teach: [
      "Think of a dog on a leash that always pulls you exactly to the side, never forward and never back. You walk at your usual speed, but your path keeps bending. That is what a magnetic field does to a moving charge. And it is a strange dog: when you stand still, it does not pull at all, and the faster you walk, the harder it pulls.",
      "Which side? Use your right hand. Point the fingers where the charge goes, and curl them toward where the field points. The thumb shows the push on a plus charge. For a minus charge it is the opposite side.",
      "How hard? Charge times speed times field, q v B, if the charge flies straight across the field. If it flies at a slant, only the part of the field that stands across the path counts. If it flies along the field, there is no push.",
      "Since the push is always sideways, the speed never changes. In an even field the path bends evenly, and that makes a circle, or a corkscrew if some of the motion is along the field.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "A proton at 5 million m/s flies in a field of 1 tesla. The graph shows the radius of its circle. If you double the field, what happens to the radius? And if you double the speed? Guess first.",
      saw: "At 1 tesla the radius is about 5.2 cm, at 2 tesla half of that. Twice the speed makes the circle twice as large. The time for one round stays the same, 65.6 ns in 1 tesla, because the faster proton has a longer way.",
    },
    plan: [
      "Does the charge move? If not, B does nothing.",
      "How much of B stands across the path? Only that part counts.",
      "Right hand: fingers along v, curl toward B, thumb is the push on a plus charge.",
      "Is the charge minus? Then turn the push around.",
      "The size is q v B. The speed never changes, only the direction.",
    ],
    say: {
      ask: "A magnet pushes hard on a flying electron. Why does the electron not get faster?",
      points: ["The push is always at right angles to the motion", "A force does work only along the motion", "Without work the energy of motion stays the same", "So only the direction changes"],
      model: "To make something faster, a force has to push at least a little in the direction of the motion. The magnetic push never does. It is always exactly sideways. So it does no work, and the electron keeps its energy and its speed. What it can do is bend the path, and in an even field that gives a circle.",
    },
    step: "Which way does it push?",
    before: { lesson: "vectors", what: "the cross product and the right-hand rule" },
    make: (r, level) => (level === 1 ? (r.chance(0.4) ? whichWay(r, 1) : r.chance(0.35) ? pushSize(r, 1) : feelsOrNot(r, 1)) : level === 2 ? (r.chance(0.6) ? whichWay : pushSize)(r, 2) : r.chance(0.55) ? pushSize(r, 3) : crossedFields(r)),
  },
  {
    id: "speed-filter", name: "Two pushes in balance",
    spot: "An electric and a magnetic field act on the same moving charge, and something goes straight through or is left over.",
    teach: [
      "Imagine a boat that is to cross a harbor in a straight line. A steady wind pushes it to the left, always equally hard. A keel gives a push to the right that grows with the speed of the boat. If it goes slowly, the wind wins. If it goes fast, the keel wins. At just one speed the two are equal, and the boat goes straight.",
      "In the filter the electric field is the wind: its push q E does not ask for the speed. The magnet is the keel: its push q v B grows with the speed. Equal pushes mean E = v B, so the speed that passes is E / B.",
      "Look at what has dropped out: the charge, its sign and the mass. A heavy ion and a light electron at the same speed both go straight. So the filter sorts by speed and by nothing else.",
      "Behind it you can put a second magnet without an electric field. Now all have the same speed, and the heavier ones make wider circles. That is how atoms are weighed.",
    ],
    see: {
      demo: { plot: "speedpick" },
      guess: "Set the electric field to 30 and the magnetic field to 0.1. Which speed goes straight through? Then double the magnetic field. Does the filter now pass faster or slower protons?",
      saw: "With 30 and 0.1 it is 300 km/s, with 0.2 tesla 150 km/s. A stronger magnet needs less speed for the same push. The electric push stays level all along the graph, while the magnetic one grows in a straight line, so they meet at one place only.",
    },
    plan: [
      "Write down both pushes, q E and q v B, and which way each one points.",
      "Straight through: set them equal. The charge drops out, and v = E / B.",
      "Not straight: take the difference, and say which one wins.",
      "Speeds in meters per second, fields in N/C and tesla.",
      "In a magnet alone the radius is m v / (q B).",
    ],
    say: {
      ask: "Why does the filter work for light and heavy, plus and minus particles alike?",
      points: ["Both pushes grow with the charge, so it drops out", "For a minus charge both pushes turn around", "When the two cancel, nothing has to be moved, so the mass does not matter", "Only the speed decides, because only the magnetic push depends on it"],
      model: "Both pushes have the charge in them, so if one of them doubles, the other does too. If the charge is minus, both turn around. And when they cancel, there is no force left, so it does not matter how heavy the particle is. What is left is the speed: the magnetic push grows with it, and the electric one does not. So there is just one speed at which they are equal.",
    },
    step: "Why only one speed goes straight",
    make: (r, level) => (level === 1 ? filterOnce : level === 2 ? filterRest : filterStretch)(r),
  },
  {
    id: "out-and-around", name: "Out of a surface, around a loop", concept: true,
    spot: "The words flux or circulation turn up, or a box, a ball or a loop is drawn in a field.",
    teach: [
      "Stand in a doorway in a crowd. You can ask two quite different things. First: do more people leave the building than come in? For that you must count at all doors, not only at yours. Second: if you walk once around the block, does the crowd carry you along, or does it hold you back? For that you must walk the whole way and not only one street.",
      "The first question is the flux out of a closed surface. Take only the part of the arrow that goes straight through, times the area, and count what comes in as minus. The second is the circulation around a loop: take only the part of the arrow along your step, times the length of the way.",
      "One can be zero without the other. In a stirred cup nothing leaves and all goes around. From a sprinkler all leaves and nothing goes around.",
      "In the electric field the flux tells you how much charge is inside, and charges outside do not matter at all. In the magnetic field it is always zero, because nobody has ever found a lone pole.",
    ],
    see: {
      demo: { plot: "hoopflow" },
      guess: "Set the wind to 6 m/s, the area to 2 m² and the tilt to 60°. The full flow is 12. How much is left at 60°? Then set the tilt to 120° and guess again.",
      saw: "At 60° it is 6.0, just half. At 120° it is −6.0: the air now comes in from the other side, and that counts as minus. This is why the flux out of a closed box in an even wind is zero. What the front counts as minus, the back counts as plus.",
    },
    plan: [
      "Which question is it: out of a closed surface, or around a closed loop?",
      "Take only the part of the arrow that counts: straight through, or along the step.",
      "Go over all walls or all sides, and give minus to what comes in or holds you back.",
      "For E, the flux is the charge inside divided by ε₀. For B it is zero.",
      "Look for symmetry: equal walls get equal shares.",
    ],
    say: {
      ask: "How can a field go through all the walls of a box and still have no flux out of it?",
      points: ["The flux counts all walls together", "What comes in is counted as minus", "With no charge inside, all that comes in goes out again", "So the sum is zero, though each wall alone has a flux"],
      model: "Think of a net in a river. Water streams through it all the time, but as much goes out as comes in. The flux out of a closed surface is a sum over the whole skin, with minus for what enters. If there is no source inside, everything that enters must leave. So each wall may have a large flux, and still the sum is zero.",
    },
    step: "First question: does it flow out?",
    make: (r, level) => (level === 1 ? (r.chance(0.5) ? twoTests(r, 1) : sumOnce(r)) : level === 2 ? (r.chance(0.35) ? twoTests(r, 2) : r.chance(0.5) ? boxOfCharges(r) : boxStories(r, 2)) : sumStretch(r)),
  },
  {
    id: "changing-flux", name: "Change makes the other field", concept: true,
    spot: "A flux grows, shrinks or is switched off, a coil or a magnet moves, or a plate is being charged.",
    teach: [
      "Think of a bank account and your mood. A large sum that has lain there for years does nothing to you. What you feel is the change: money coming in or going out. A coil is like that. It does not care how much flux it has. It notices only how fast the flux comes or goes.",
      "Work it out in three steps. Flux before: field times area. Flux after. Then the difference, divided by the time. Say it goes from 0.5 tesla on 0.02 m² to nothing in 0.1 seconds. The flux drops by 0.01, and 0.01 / 0.1 is 0.1 volts for each turn of the wire.",
      "The flux can change in three ways: the field changes, the loop gets into or out of the field, or it turns. The law does not ask which.",
      "The other way around it works too. A flux of E that changes makes B go around. That is the case between two plates that are being charged. No charge crosses the gap, and still there is a B around it, just as around the wire.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A small magnet flies through a coil. When it is right in the middle, the field through the coil is largest. What is the voltage at that moment? Guess, look at time 0, and then make the magnet faster.",
      saw: "In the middle the voltage is zero, because there the flux has stopped growing and has not begun to fall. It is highest on the way in and on the way out, with opposite signs. At 1.5 m/s the peak is 0.086 V. At 3 m/s it is twice as high and over in half the time.",
    },
    plan: [
      "Find the flux at the start: the part of B straight through, times the area in square meters.",
      "Find the flux at the end, and take the difference.",
      "Divide by the time it takes.",
      "Multiply by the number of turns.",
      "For the direction: thumb along B, fingers are plus. Then mind the minus in the law.",
    ],
    say: {
      ask: "Why does a magnet that lies in a coil give no current, while a moving one does?",
      points: ["The voltage comes from the change of the flux, not from the flux", "A magnet at rest keeps the flux the same", "When it moves, the flux grows or shrinks", "The energy comes from the hand that moves it"],
      model: "What drives the charges around is a flux of B that changes. When the magnet lies still, the flux is large but always the same, so nothing drives them. When I pull it out, the flux gets smaller, and as long as it does, there is a voltage. It also fits with energy: the current has to be paid for, and I pay for it by pulling. A magnet at rest pays nothing.",
    },
    step: "Work one through: a field that grows",
    make: (r, level) => (level < 3 && r.chance(level === 1 ? 0.2 : 0.35) ? changeStories(r, level) : fluxVoltage(r, level)),
  },
  {
    id: "moving-makes-b", name: "Whatever moves makes B", concept: true,
    spot: "A current meets a magnet or another current, or two people who move differently look at the same charge.",
    teach: [
      "Hold a lamp behind a stick, and its shadow falls on the wall. Move the lamp, and the shadow gets longer or shorter. The stick has not changed. The fields E and B are like two shadows of one thing, on two walls. How large each one is depends on how you move.",
      "A charge that rests for you has only E. Let it move, and there is also a B that goes around its path. A current is many moving charges, so every current has a B around it, whether the wire is of iron or of copper.",
      "And B acts on whatever moves. So two currents feel each other. The same way they pull, in opposite ways they push. A magnet is no exception: in its iron countless electrons turn in step.",
      "Always remember the partner. If a current turns a magnet, the magnet pushes the wire just as hard. That is the whole secret of a motor.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0. That is what you find beside a charge at rest. The curves show what somebody finds who moves past. At which speed is there no B? Then look at half the speed of light.",
      saw: "Only at speed 0 is B zero. At 0.5 of the speed of light it is −0.58, and E has grown to 1.15. To the other side B has the opposite sign. E² − B² is 1.00 for everyone. So the parts change with the observer, and a certain combination does not.",
    },
    plan: [
      "Who is looking, and how does the charge move for this person?",
      "Moving charge or current: there is a B around it.",
      "Does something else move in this B, a charge or a current? Then it is pushed.",
      "Add the partner: the same push, the other way, on the other thing.",
      "A wire with a current is neutral. The pull or push is magnetic.",
    ],
    say: {
      ask: "Two people look at the same charge. One finds a magnetic field, the other does not. How can both be right?",
      points: ["Speed depends on who looks", "A moving charge has a B around it, one at rest has none", "So the split into E and B depends on the observer", "What really happens to the charges is the same for both"],
      model: "A magnetic field belongs to moving charges, and moving always means: moving for somebody. If I stand beside the charge, it is at rest for me, and I find only an electric field. For a friend who runs past, it moves, and so there is also a magnetic field. Both of us use the same laws, and both predict the same things about where the charges go. Only the mixture of E and B is different.",
    },
    step: "Sideways to whom?",
    before: { lesson: "special-relativity", what: "how clocks and lengths differ for people who move differently" },
    make: (r, level) => (level === 3 && r.chance(0.4) ? crumb(r) : movingMakesB(r, level)),
  },
  {
    id: "fields-run-on", name: "Fields that run by themselves", concept: true,
    spot: "Light or radio waves travel through empty space, or something changes far away and the question is when and how it is noticed here.",
    teach: [
      "Two people cross a swamp with only two planks. They stand on the first and lay the second in front of it. Then they step over, pull up the first and lay it ahead again. So they get across, though there is no path, and nobody on the shore has to help. In a wave of light E and B do this for each other: each one is laid down by the other, a little farther on.",
      "Where B changes, there is an E around it. This E is new, so it is changing, and it makes a B around itself, a little farther on. And so on. No charge is needed on the way, no stuff, and no push from behind.",
      "How fast does it go? The laws hold two numbers, one for the strength of electricity and one for that of magnetism. Together they fix the speed: 300 million meters per second. It was known already, as the speed of light.",
      "So a field can live on when its source has long gone. And it is always late: from the Sun by 8 minutes, from the nearest star by 4 years. What acts on you here and now is only the field here and now.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "Leave the frequency at 100 MHz. The wave repeats every 3 meters. Let the time run from 0 to 10 nanoseconds. How far will the pattern have moved? Then double the frequency. Will it run faster?",
      saw: "In 10 nanoseconds it moves on by 3 meters, one whole wave, and looks as at the start. With 200 MHz the wave is only 1.5 meters long, but it still moves 3 meters in 10 nanoseconds. E and B rise and fall together all the way, and all waves run at one speed.",
    },
    plan: [
      "Are there charges or currents at the place in question? If not, only laws 2 and 4 are at work.",
      "Does something change? Steady fields stay with their source and send nothing.",
      "How far is it? The time is the way divided by 3 × 10⁸ m/s.",
      "For a wave: in one cycle it moves on by one wavelength.",
    ],
    say: {
      ask: "Sound needs air. Why does light need nothing at all?",
      points: ["Sound is a shaking of the air itself", "In light it is the fields that change", "A changing B makes E, and a changing E makes B", "They renew each other in empty space, so no stuff is needed"],
      model: "Sound is nothing but air that is pushed and pushes on. Without air there is nothing to push. Light is made of fields. In empty space a magnetic field that changes makes an electric one, and an electric field that changes makes a magnetic one. So they keep making each other, always a little farther on. They bring along all they need, and nothing else has to be there.",
    },
    step: "The missing piece",
    make: (r, level) => (r.chance(level === 1 ? 0.6 : 0.45) ? onTheWay(r, level) : runsOn(r, level)),
  },
];

export const coach: LessonCoach = {
  lesson: "electromagnetism",
  mistakes,
  ideas,
  questions: {
    // Two charges repel with 12 N. You move them to twice the distance.
    mhjqn1: {
      idea: "two-charges", level: 1,
      typed: [
        { value: 6, why: "You divided by 2 only once. The force goes with the square of the distance.", mistake: "evenly", work: ["12 / 2 = 6 N"] },
        { value: 48, why: "Farther apart the force gets weaker, not stronger. The 4 belongs below the line.", mistake: "upside-down", work: ["12 × 4 = 48 N"] },
        { value: 4, why: "4 is the factor, for 2 × 2. Now divide the 12 N by it.", mistake: "stopped-early", work: ["2 × 2 = 4"] },
        { value: 24, why: "Twice the distance does not mean twice the force. It falls off, and with the square.", mistake: "upside-down", work: ["12 × 2 = 24 N"] },
      ],
      solution: ["Only the distance has changed, so compare. There is no need for k or for the charges.", "The distance is 2 times as large, so its square is 4 times as large.", "The square stands below the line, so the force is 4 times as small: 12 / 4 = 3 N."],
      sense: "Move them apart once more by a factor of 2, and 0.75 N is left. It gets weak quickly but never quite stops.",
    },
    // The two clips lie 1 meter apart, each with 0.045 coulombs too much.
    l2a4h3: {
      idea: "two-charges", level: 2,
      typed: [
        { value: 405, why: "You used 0.045 only once. Both clips carry this charge, so it comes in twice.", mistake: "only-a-part", work: ["9 × 10⁹ × 0.045 = 4.05 × 10⁸ N"] },
        { value: 0.002025, why: "That is the square of the charge. It still has to be multiplied by k.", mistake: "stopped-early", work: ["0.045 × 0.045 = 0.002025"] },
        { value: 810, why: "You added the two charges. The rule multiplies them.", mistake: "upside-down", work: ["0.045 + 0.045 = 0.09", "9 × 10⁹ × 0.09 = 8.1 × 10⁸ N"] },
        { value: 1.82, why: "One power of ten slipped away. 0.045 × 0.045 is 0.002025, or 2.025 × 10⁻³.", mistake: "units-slip" },
      ],
      solution: ["The two charges are equal, so q₁ q₂ is 0.045 × 0.045 = 0.002025.", "The distance is 1 m, and its square is 1. So it changes nothing.", "F = 9 × 10⁹ × 0.002025 = 1.82 × 10⁷ N.", "In millions of newtons that is 18.2."],
      sense: "That is the weight of about 1,900 tons, a heavy freight train. Only one electron in a million is missing from two paper clips.",
    },
    // If electric forces are so strong, why does gravity rule the planets?
    jtaniq: {
      idea: "hidden-balance", level: 1, options: [{ mistake: "quiet-means-nothing" }, null, { mistake: "quiet-means-nothing" }],
      solution: ["Compare how the two forces fall off: both with the square of the distance. So distance favors neither of them.", "Compare how they add up. Mass has only one sign, so every bit pulls and nothing cancels.", "Charge has two signs. A planet has as many electrons as protons, so pushes and pulls cancel almost completely.", "What is left over in the end is gravity, the weakest of all."],
      sense: "Two protons alone in space would fly apart. There the electric push wins by a factor of 10³⁶.",
    },
    // Two protons in a nucleus sit about 2 × 10⁻¹⁵ m apart.
    "768il": {
      idea: "two-charges", level: 2,
      typed: [
        { value: 5.76, why: "One power of ten slipped away. 10⁻³⁸ divided by 10⁻³⁰ is 10⁻⁸, so the quotient is 0.64 × 10⁻⁸.", mistake: "units-slip" },
        { value: 230.4, why: "You left out the 2 in the distance when you squared it. (2 × 10⁻¹⁵)² is 4 × 10⁻³⁰.", mistake: "only-a-part", work: ["2.56 × 10⁻³⁸ / 10⁻³⁰ = 2.56 × 10⁻⁸", "9 × 10⁹ × 2.56 × 10⁻⁸ = 230 N"] },
        { value: 115.2, why: "You squared the power of ten in the distance but not the 2 in front.", mistake: "only-a-part", work: ["2.56 × 10⁻³⁸ / (2 × 10⁻³⁰) = 1.28 × 10⁻⁸", "9 × 10⁹ × 1.28 × 10⁻⁸ = 115 N"] },
        { value: 36, why: "The charge has to be squared with its digits: 1.6 × 1.6 = 2.56, not 1.6.", mistake: "only-a-part", work: ["9 × 10⁹ × 1.6 × 10⁻³⁸ / (4 × 10⁻³⁰) = 36 N"] },
      ],
      solution: ["Square the charge: (1.6 × 10⁻¹⁹)² = 2.56 × 10⁻³⁸.", "Square the distance: (2 × 10⁻¹⁵)² = 4 × 10⁻³⁰. The 2 is squared as well.", "Divide: 2.56 / 4 = 0.64, and 10⁻³⁸ / 10⁻³⁰ = 10⁻⁸. Together 6.4 × 10⁻⁹.", "Times k: 9 × 10⁹ × 6.4 × 10⁻⁹ = 57.6 N."],
      sense: "It is enough to hold up a 6 kg bag, on a single proton. So the nuclear force that holds them must be stronger still.",
    },
    // Why can't you push your hand through a table?
    "1174aih": {
      idea: "hidden-balance", level: 2, options: [{ mistake: "solid-and-heavy" }, { mistake: "solid-and-heavy" }, null],
      solution: ["Go down to the atoms. Each is a tiny nucleus with a thin cloud of electrons, and nearly all of it is empty.", "From far away plus and minus cancel. When the clouds of hand and table nearly touch, they no longer do, and the electrons push each other away.", "And electrons do not let themselves be crowded into the same state. That is a quantum rule.", "Both together make a push that grows quickly as you press. That is what you feel as hard."],
      sense: "If the emptiness of atoms decided, you could walk through walls. The push decides, not the amount of stuff.",
    },
    // An electron flies north. The magnetic field points straight up.
    "14jx2eb": {
      idea: "sideways-push", level: 2, options: [{ mistake: "like-electric" }, null, { mistake: "forgot-minus", work: ["Fingers north, curl them up: the thumb points east."] }],
      solution: ["The push is at right angles to north and to up. That leaves east and west.", "Right hand: fingers north, curl them up. The thumb points east. That is v × B.", "The electron is minus, so the push goes the other way: west."],
      sense: "A proton in its place would bend to the east. In a cloud chamber one sees just that: two tracks that curl to opposite sides.",
    },
    // In such a filter E is 24,000 N/C and B is 0.08 tesla.
    j91e4j: {
      idea: "speed-filter", level: 1,
      typed: [
        { value: 300000, why: "That is the speed in meters per second. The question asks for kilometers.", mistake: "units-slip", work: ["24,000 / 0.08 = 300,000 m/s"] },
        { value: 1.92, why: "You multiplied. A stronger magnet has to let slower ones through, so B belongs below the line.", mistake: "upside-down", work: ["24,000 × 0.08 = 1,920"] },
        { value: 30, why: "One power of ten slipped away. Dividing by 0.08 is the same as multiplying by 12.5.", mistake: "units-slip" },
      ],
      solution: ["Straight through means that the two pushes are equal: q E = q v B.", "The charge drops out, and v = E / B.", "24,000 / 0.08 = 300,000 m/s.", "Divided by 1,000 that is 300 km/s."],
      sense: "That is a thousandth of the speed of light, about 25 times as fast as a space probe leaving the Earth. For a proton it is quite usual.",
    },
    // A charge sits at rest next to a strong magnet.
    "1hrwdqv": {
      idea: "sideways-push", level: 1, options: [null, { mistake: "like-electric" }, { mistake: "like-electric" }],
      solution: ["The magnetic part of the force is q v × B.", "The charge is at rest, so v is zero, and so is the product.", "It does not matter how strong the magnet is."],
      sense: "Give the charge a shove, and at once it feels a push to the side. An electric field would have pushed it from the start.",
    },
    // A closed, airtight box holds a fan.
    teax60: {
      idea: "out-and-around", level: 1, options: [{ mistake: "two-questions-as-one", work: ["Nothing leaves, so nothing is going on."] }, { mistake: "two-questions-as-one", work: ["The air moves, so it must get out."] }, null],
      solution: ["First question: does air leave through the closed surface? The box is airtight, so nothing goes in or out. The flux is zero.", "Second question: walk around the axis of the fan. The air goes with you on the whole way.", "So the circulation there is not zero.", "Two questions, two separate answers."],
      sense: "It is the same with tea in a cup. It goes around, and the cup stays just as full.",
    },
    // A closed wooden box holds a strong bar magnet.
    t9t7nw: {
      idea: "out-and-around", level: 2, options: [{ mistake: "only-a-part", work: ["The strongest wall decides."] }, null, { mistake: "only-a-part" }],
      solution: ["Law 3: the flux of B out of any closed surface is zero.", "Near the north pole a lot of field goes out through the right wall.", "But the lines of B have no ends. They come back to the south pole, and on the way they enter through the other walls.", "Out counts as plus and in as minus. The sum over all walls is zero, wherever the magnet lies."],
      sense: "A box with more going out than coming in would hold a lone north pole. Nobody has ever found one.",
    },
    // A wire loop surrounds 0.02 square meters.
    "7fzlrf": {
      idea: "changing-flux", level: 1,
      typed: [
        { value: 0.01, why: "That is the flux. What counts is how much of it disappears in each second, so divide by the 0.1 s.", mistake: "stopped-early", work: ["0.5 × 0.02 = 0.01"] },
        { value: 5, why: "That is how fast the field itself changes. The loop catches it only over its 0.02 m².", mistake: "only-a-part", work: ["0.5 / 0.1 = 5"] },
        { value: 0.001, why: "You multiplied by the time. If the field goes away faster, the voltage must be larger.", mistake: "upside-down", work: ["0.5 × 0.02 × 0.1 = 0.001"] },
      ],
      solution: ["The flux at the start is field times area: 0.5 × 0.02 = 0.01. At the end it is zero.", "It disappears in 0.1 seconds, so it changes by 0.01 / 0.1 = 0.1 each second.", "By law 2 that is the circulation of E around the loop: 0.1 V."],
      sense: "A tenth of a volt for one turn. Switch it off ten times as fast, and it is 1 V. That is why a coil can give a spark when its current is cut off.",
    },
    // A current in a wire makes a nearby magnet turn.
    "13z80xg": {
      idea: "moving-makes-b", level: 1, options: [null, { mistake: "one-way-push" }, { mistake: "current-means-charged" }],
      solution: ["The current makes a B around the wire, and this B turns the magnet.", "The magnet has a field of its own, and the moving charges in the wire sit in it. So they are pushed too.", "The two pushes are equal and opposite. Otherwise momentum would appear from nowhere.", "The wire need not be magnetic, and it need not be charged. Its electrons move, and that is enough."],
      sense: "You do not see the wire jump, because it is stiff and fixed. A loose strip of foil jumps at once.",
    },
    // The light of a star has crossed empty space for years.
    "15gxut9": {
      idea: "fields-run-on", level: 1, options: [{ mistake: "wave-needs-help" }, { mistake: "wave-needs-help" }, null],
      solution: ["Look at what is there in empty space: no charge, no current, no stuff. Only E and B.", "Law 2: where B changes, an E goes around it.", "Law 4: where E changes, a B goes around it.", "So each one makes the other anew, a little farther on every time. That is all the wave needs."],
      sense: "The star may have gone out while its light was on the way. For the light that makes no difference.",
    },
    // You stand still beside a charge that is also standing still. A friend runs past.
    "1h6xvkx": {
      idea: "moving-makes-b", level: 2, options: [{ mistake: "same-for-all", work: ["I see only E, so there is only E."] }, null, { mistake: "same-for-all" }],
      solution: ["For you the charge is at rest. You find E and no B.", "For your friend, the charge moves the other way. A moving charge is a current.", "There is a B around every current. So your friend finds E and B.", "Both of you are right. How the field splits depends on the one who looks."],
      sense: "At running speed the B is far too weak to measure. In a wire with a current it is the same effect, only with an enormous number of charges.",
    },
  },
};
