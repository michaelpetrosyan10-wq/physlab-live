/** The coach for "Electromagnetism". See README.md in the folder above. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "evenly", habit: "scaling", name: "Forgot the square of the distance",
    thinking: "Twice as far, so half as strong. A lot of things in life work that way, so it's the natural first guess for a force too.",
    why: [
      "Hold a flashlight 1 m from a wall and look at the bright patch. At 2 m the same light covers a patch that's twice as wide and twice as high, which is 4 times the area. So each spot gets a quarter of the light, not half.",
      "A charge does the same thing in every direction. Imagine a ball around it. The area of the ball grows as the square of the distance, and the field gets spread that much thinner.",
    ],
    fix: "First ask how many times as far it is, then square that number. Three times as far means 9 times weaker, and half as far means 4 times stronger.",
    always: "Square the distance factor before you divide.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Your digits came out right, so it looked finished. But somewhere along the way a power of ten slipped, or a unit never got converted, and nothing in the digits warns you about that.",
    why: [
      "Using a centimeter as if it were a meter looks like a small slip, but once you square it, you're off by 100 × 100 = 10,000. That's the difference between an apple and a car.",
      "With powers of ten, you add the exponents when you multiply, so 10⁻⁶ × 10⁻⁶ is 10⁻¹² and not 10⁻⁶. A millionth of a millionth is a lot less than a millionth.",
    ],
    fix: "Before you calculate anything, write every number in meters, seconds and coulombs, with its power of ten next to it.",
    always: "Convert to meters and coulombs first, then calculate.",
  },
  {
    id: "like-electric", habit: "names", name: "Treated a magnetic field like an electric one",
    thinking: "An electric field pushes a charge along its arrows, even a charge at rest. A magnetic field is drawn with arrows too, and magnets do pull on nails that are lying still, so it makes sense to expect the same rule.",
    why: [
      "Hold a strong magnet near a charged balloon that hangs still. The balloon is drawn to it no more than to a spoon, whichever pole you use. Magnets do pull nails, but that's because the electrons in iron act like tiny magnets themselves.",
      "Old televisions sent a beam of electrons through magnetic coils. The beam bent sideways, at right angles to the field and never along it, and that's how it was steered across the screen to draw the picture.",
    ],
    fix: "Ask two things: is the charge moving, and is it moving across the field? If so, there's a push at right angles to both. If not, there's none.",
    always: "E pushes along its arrow. B pushes sideways, and only on a charge moving across it.",
  },
  {
    id: "forgot-minus", habit: "direction", name: "Right idea, opposite direction",
    thinking: "You did the hard part. What decides between one direction and the opposite one is something small at the end: the sign of a charge, the minus in a law, or where your hand starts. That's easy to lose.",
    why: [
      "Send a proton and an electron side by side into the same magnet, and they bend to opposite sides. You can see it in cloud chamber photos, where two tracks start at one point and curl in opposite directions.",
      "The right-hand rule gives the push on a plus charge, and only if your fingers start along the velocity and curl toward the field. Start with the field instead, and your thumb points the wrong way. For a minus charge, the push is reversed once more.",
    ],
    fix: "Point your fingers along the velocity and curl them toward the field. Your thumb shows the push on a plus charge. Then look for minus signs, and reverse the answer once for each one.",
    always: "Find the line first, then which way along it, and count every minus.",
  },
  {
    id: "quiet-means-nothing", habit: "everyday", name: "Took quiet to mean empty",
    thinking: "You never feel an electric push from a stone, a glass of water or the Moon. So it seems that there's no electricity in them, or that it's weak, or that it doesn't reach very far.",
    why: [
      "Run a comb through dry hair and hold it over some bits of paper. They jump up against the pull of the whole Earth, and all you did was move fewer than one electron in a billion.",
      "So the charges were there all along, in enormous amounts. When two equally strong teams pull on a rope, it doesn't move either. Quiet can mean that nothing is there, or that two huge things cancel.",
    ],
    fix: "Ask whether something is missing or whether it cancels. In ordinary matter it cancels, almost perfectly.",
    always: "Quiet can mean balanced, not empty.",
  },
  {
    id: "solid-and-heavy", habit: "picture", name: "Pictured atoms as hard, heavy stuff",
    thinking: "Things feel solid and heavy, so you looked for the reason in what you know from daily life, in hard stuff that fills the space, or in weight. For anything you do in a kitchen, that picture works fine.",
    why: [
      "If an atom were as wide as a stadium, its nucleus would be a pea in the middle, and the rest would be a thin cloud of electrons. Fast particles fly through gold foil almost as if nothing were there.",
      "And gravity? The whole Earth pulls down on a nail, and a small magnet lifts it anyway. Between two atoms, gravity is weaker than the electric force by a factor with more than 30 zeros.",
    ],
    fix: "Ask which charges get close to each other and how they push. Then add the quantum rule that electrons resist being squeezed.",
    always: "Hard means that electrons push back.",
  },
  {
    id: "only-a-part", habit: "part", name: "Counted only part of it",
    thinking: "You looked at one part and got it right: one charge, one wall of the box, one of two fields, or one number in a product. It's often the biggest or closest part, so it seems to settle the question.",
    why: [
      "Think of a room with several doors. If twenty people leave through one of them, you still don't know whether the room is emptying. You have to count at every door, and anyone coming in counts as negative.",
      "Charges and pushes work the same way. The strongest one doesn't decide the result by itself, because all the others count too.",
    ],
    fix: "List all the charges, all the walls or all the pushes, give each one its sign, and add them up at the end.",
    always: "Check every door before you say what leaves.",
  },
  {
    id: "two-questions-as-one", habit: "names", name: "Treated two questions as one",
    thinking: "Something moves or it doesn't. If it moves, it seems that it should also get out somewhere, and if nothing gets out, it seems that nothing is going on at all.",
    why: [
      "Stir a cup of tea. The tea goes around and around, and the cup stays just as full, so there's plenty of circling and nothing flowing out.",
      "Now picture a lawn sprinkler shooting water straight out in all directions. There's plenty flowing out and nothing circling. Neither one tells you about the other, so each needs its own test.",
    ],
    fix: "Ask twice. For the flux, go over the closed surface and see what crosses it. For the circulation, walk around the loop and see what helps you along.",
    always: "Does it flow out? Does it go around? Two questions, two answers.",
  },
  {
    id: "field-for-change", habit: "change", name: "Looked at the field instead of its change",
    thinking: "A strong magnet should have a strong effect and a weak one a weak effect. So the size of the field, or of the flux, looks like the thing that counts.",
    why: [
      "Put the strongest magnet you can find inside a coil with a small lamp. The lamp stays dark for hours, even days. Now pull the magnet out quickly, and the lamp flashes.",
      "It has to be that way. If a magnet at rest could drive a current, it would light the lamp forever for free. The energy comes from the hand that moves the magnet.",
    ],
    fix: "Find the flux before and after, take the difference and divide by the time. A steady flux gives you nothing, no matter how large it is.",
    always: "Don't ask how much flux there is. Ask how fast it's changing.",
  },
  {
    id: "one-way-push", habit: "viewpoint", name: "Thought the push goes only one way",
    thinking: "One of the two seems to be doing something to the other: the wire turns the needle, the magnet pulls the nail. So it looks as if whatever does the pushing stays out of it.",
    why: [
      "Put a magnet on one toy boat and a piece of iron on another, and float them in a tub. Both of them move, and they meet somewhere in between, because the iron pulls on the magnet just as hard.",
      "It has to be that way. If only one of them were pushed, momentum would appear out of nothing. You could bolt them both to a cart, and it would drive off by itself.",
    ],
    fix: "For every push, write down its partner: same strength, opposite direction, on the other object.",
    always: "Whatever pushes gets pushed back.",
  },
  {
    id: "current-means-charged", habit: "names", name: "Mixed up current and charge",
    thinking: "There's electricity in the wire, so it seems that the wire must be charged. In everyday talk, current, charge and electricity are nearly the same word.",
    why: [
      "Hold bits of paper near a wire that runs from a battery to a small lamp. Nothing jumps, even though a current is flowing. Hold them near a rubbed comb and they do jump, even though nothing is flowing.",
      "In a wire, the electrons drift past atoms that carry just as much plus charge, so every piece of the wire adds up to zero. It's like a crowd moving through a hall. People keep walking, but the hall stays just as full.",
    ],
    fix: "Ask two separate questions. Is there more of one kind than the other? That's charge. Is one kind moving past the other? That's current.",
    always: "Charge is a surplus. Current is motion.",
  },
  {
    id: "wave-needs-help", habit: "everyday", name: "Thought a wave needs a material or a push",
    thinking: "Waves on a lake need water, sound needs air, and a swing dies down when nobody pushes it. So it seems that light should also need something to shake, or someone to keep it going.",
    why: [
      "Between the stars there's about one atom in every thimble of space. If light needed something to shake, the night sky would be black. And when a star burns out while its light is on the way, the light arrives all the same.",
      "The fields don't need any material, because each one makes the other. A changing B makes E, and a changing E makes B, right there in empty space.",
    ],
    fix: "Ask what each field does to the other at the place where the wave is now. The source only gets it started.",
    always: "A changing B makes E, and a changing E makes B. That's all light needs.",
  },
  {
    id: "same-for-all", habit: "viewpoint", name: "Forgot to ask who's looking",
    thinking: "You worked out what's there for one person and gave the same answer for the other. After all, it seems that a field should either be there or not, no matter who's looking.",
    why: [
      "Someone walks through a train with a cup of coffee. A passenger says the cup is moving at 1 m/s, and you on the platform say 31. Nobody's wrong, because speed isn't a property of the cup alone.",
      "Magnetic fields come from moving charges. A charge that's at rest for you is moving for someone who runs past, so that person finds a magnetic field and you don't. The two of you find different mixtures of E and B.",
    ],
    fix: "Say who's looking first, then ask how the charge moves for that one person.",
    always: "At rest for whom? Moving for whom?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "You found a number along the way that took some work, and it looked like the goal. But the question asks for something that comes after it.",
    why: [
      "This happens most in long chains: first a square, then a flux, then a rate, then a voltage. Each one comes out as a perfectly good number.",
      "The unit gives it away. A flux is in tesla times square meters, and it only turns into volts once you divide by a time. If your unit doesn't fit the question, there's a step missing.",
    ],
    fix: "Say your number out loud with its unit and what it means, then read the last sentence of the question again.",
    always: "Number, unit, meaning. Then check it against the question.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but they went together the wrong way. Maybe you multiplied where you should divide, added where the rule multiplies, or used one number in place of another. With tiny powers of ten, that's hard to spot.",
    why: [
      "Try an extreme case. If the field disappears ten times as fast, should the voltage grow or shrink? Or let one of two charges be zero. Then there's no push at all, so multiplying them works and adding them can't. Your formula has to agree with common sense.",
      "Units help too. Newtons per coulomb divided by tesla gives you meters per second. Multiply them instead, and you get something nobody has a name for.",
    ],
    fix: "Before you calculate, say it in words: more of this gives more, or less, of that. Then see whether your formula agrees.",
    always: "Make one number huge, or zero, and see where the answer goes.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "You worked with the sizes and left out which way the arrows point. That's fine when they all point the same way, and in everyday sums it's nearly always fine.",
    why: [
      "Two people push a wardrobe with 100 N each. From the same side that's 200 N, and from opposite sides it's nothing. At right angles to each other they make 141 N, along the diagonal between them.",
      "So the sizes alone don't tell you the result. The fields of several charges add as arrows too, and that's why they can cancel.",
    ],
    fix: "Draw the arrows. Along one line, add them with their signs. At a right angle, use the Pythagorean theorem. If one is at a slant, take only the part that counts.",
    always: "Draw it first. Sizes only add when the arrows point the same way.",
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
    ["charged balloons", "thousandths of a newton", [1.2, 1.8, 2.4, 3.6, 4.5, 7.2, 9, 12], 50], ["charged oil drops", "billionths of a newton", [1.2, 1.8, 2.4, 3.6, 7.2, 14.4], 50], ["charged grains of dust", "billionths of a newton", [2.4, 3.6, 4.5, 7.2, 9, 12], 50],
  ] as const), F = r.pick(sizes), pull = r.chance(0.4), verb = pull ? "attract" : "repel";
  if (r.chance(0.6)) {
    const n = r.pick([2, 3, 4, 5, 6, 10]), nearer = r.chance(0.4), value = nearer ? F * n * n : F / (n * n), words = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 10: "a tenth" }[n];
    if (value > most || (N !== "N" && [value, F / n].includes(1))) return null;
    return {
      question: `Two ${things} ${verb} each other with a force of ${F} ${N}. You move them to ${nearer ? `${words} of the distance` : `${n} times the distance`}. What is the force now?`,
      right: { value, why: `The distance changes by a factor of ${n}, so the force changes by a factor of ${n} × ${n} = ${n * n}: ${F} ${nearer ? "×" : "/"} ${n * n} = ${num(value)} ${N}.` },
      wrong: [
        { value: nearer ? F * n : F / n, why: `You ${nearer ? "multiplied" : "divided"} by ${n} only once. The distance is squared, so the factor goes in twice.`, mistake: "evenly", work: [`${F} ${nearer ? "×" : "/"} ${n} = ${num(nearer ? F * n : F / n)} ${N}`] },
        { value: nearer ? F / (n * n) : F * n * n, why: `That's the wrong direction. ${nearer ? "Closer together, the force is stronger." : "Farther apart, the force is weaker."}`, mistake: "upside-down", work: [`${F} ${nearer ? "/" : "×"} ${n * n} = ${num(nearer ? F / (n * n) : F * n * n)} ${N}`] },
        { value: n * n, why: `${n * n} is the factor. Now use it on the ${F} ${N}.`, mistake: "stopped-early", work: [`${n} × ${n} = ${n * n}`] },
      ],
      typed: { unit: N, hint: "Only the distance has changed. What happens to its square?" },
      solution: [`Only the distance has changed, so you can compare instead of starting over.`, `The distance is ${nearer ? `${words} of what it was` : `${n} times as large`}, so its square is ${nearer ? `1/${n * n}` : `${n * n} times`} as large.`, `The force is divided by r², so now it's ${F} ${nearer ? "×" : "/"} ${n * n} = ${num(value)} ${N}.`],
      sense: nearer ? "Closer means stronger, and it grows quickly. That's why chemistry only happens when atoms nearly touch." : "Farther apart means weaker, but the force never quite reaches zero.",
      proof: () => { const q = Math.sqrt(F / K); return pushOf(q, q, nearer ? 1 / n : n); },
    };
  }
  const a = r.pick([2, 3, 4, 5]), b = r.pick([1, 2, 3]), value = F * a * b;
  if (value > most) return null;
  return {
    question: `Two ${things} ${verb} each other with a force of ${F} ${N}. ${b === 1 ? `Now ${things === "charges" ? "one of them" : "the charge of one of them"} is made ${a} times as large` : `Now one charge is made ${a} times and the other ${b} times as large`}, and the distance stays the same. What is the force now?`,
    right: { value, why: `The force grows with each charge, so it's ${b === 1 ? `${a}` : `${a} × ${b} = ${a * b}`} times as strong: ${F} × ${a * b} = ${num(value)} ${N}.` },
    wrong: [
      { value: F * a * a * b * b, why: "You squared the factor. The distance is squared in the rule, but each charge comes in only once.", mistake: "upside-down", work: [`${a * b} × ${a * b} = ${a * a * b * b}`, `${F} × ${a * a * b * b} = ${num(F * a * a * b * b)} ${N}`] },
      ...(b > 1 ? [{ value: F * (a + b), why: "You added the two factors. In the rule, the charges are multiplied.", mistake: "upside-down", work: [`${a} + ${b} = ${a + b}`, `${F} × ${a + b} = ${num(F * (a + b))} ${N}`] }, { value: F * a, why: "You counted only one of the two charges.", mistake: "only-a-part", work: [`${F} × ${a} = ${num(F * a)} ${N}`] }] : []),
      { value: F, why: `The distance hasn't changed, but the ${b === 1 ? "charge has" : "charges have"}. The force grows with each charge.`, mistake: "only-a-part", work: ["Same distance, same force"] },
    ],
    typed: { unit: N, hint: "In k q₁ q₂ / r², each charge appears once, on top." },
    solution: ["In the rule k q₁ q₂ / r², both charges are on top, and each one appears once.", `So the force becomes ${b === 1 ? `${a}` : `${a} × ${b} = ${a * b}`} times as strong.`, `${F} × ${a * b} = ${num(value)} ${N}.`],
    sense: `Think of a charge ${a} times as large as ${a} small ones sitting side by side. Each one gets its own push.`,
    proof: () => { let sum = 0; for (let i = 0; i < a * b; i++) sum += F; return sum; },
  };
}

/** Two charges, a distance, one formula, with all its powers of ten. */
function coulombOnce(r: Random): Made | null {
  if (r.chance(0.35)) {
    const [pair, z1, z2, dist, scale] = r.pick([["Two protons in a nucleus", 1, 1, [2, 3, 4, 5], -15], ["An electron and the nucleus of a hydrogen atom", 1, 1, [5.3], -11], ["A sodium ion and the chlorine ion next to it in a grain of salt, each with one unit of charge,", 1, 1, [2.8], -10], ["A helium nucleus with 2 units of charge and a gold nucleus with 79", 2, 79, [5, 6, 8], -14], ["A magnesium ion and the oxygen ion next to it in magnesia, each with 2 units of charge,", 2, 2, [2.1], -10]] as const);
    const d = r.pick(dist), R = d * 10 ** scale, F = (K * z1 * z2 * QE * QE) / (R * R), pow = String(scale).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]), out = scale < -13 ? 1 : 1e-9, unit = out === 1 ? "N" : "billionths of a newton";
    const top = z1 * z2 * QE * QE;
    return {
      question: `${pair} are about ${d} × 10${pow} m apart. One unit of charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹. How strong is the electric force between them${out === 1 ? "" : ", in billionths of a newton"}?`,
      right: { value: F / out, why: `The charges multiply to ${num(top)}, and the distance squared is ${num(R * R)}. So F = 9 × 10⁹ × ${num(top)} / ${under(R * R)} = ${num(F)} N.` },
      wrong: [
        { value: (K * top) / R / out, why: "You didn't square the distance.", mistake: "evenly", work: [`9 × 10⁹ × ${num(top)} / (${d} × 10${pow}) = ${num((K * top) / R)} N`] },
        ...(z1 * z2 > 1 ? [{ value: F / (z1 * z2) / out, why: `That would be right for one unit of charge on each. Here there are ${z1} and ${z2}.`, mistake: "only-a-part", work: [`${num(F, 4)} / ${z1 * z2} = ${num(F / (z1 * z2))} N`] }] : []),
        { value: (F * d) / out, why: `You squared the power of ten in the distance but not the ${d} in front of it.`, mistake: "only-a-part", work: [`${num(top)} / (${d} × ${num(10 ** (2 * scale))}) = ${num(top / (d * 10 ** (2 * scale)))}`] },
        { value: (F / out) * 10, why: "One power of ten slipped away. When you divide, you subtract the exponents, and subtracting a negative one means adding.", mistake: "units-slip" },
      ],
      typed: { unit, hint: "First multiply the charges, then square the distance. Keep the digits and the powers of ten apart." },
      solution: [`Multiply the charges: ${z1 * z2 === 1 ? "" : `${z1} × ${z2} × `}(1.6 × 10⁻¹⁹)² = ${num(top)}.`, `Square the distance: (${d} × 10${pow})² = ${num(R * R)}.`, `Divide: ${num(top)} / ${under(R * R)} = ${num(top / (R * R))}.`, `Multiply by k: 9 × 10⁹ × ${num(top / (R * R))} = ${num(F)} N${out === 1 ? "" : `, which is ${num(F / out)} billionths of a newton`}.`],
      sense: out === 1 ? `That's the weight of ${num(F / g, 2)} kg, acting on something far too small to see. ${z2 === 79 ? "Around 1910, pushes like this threw helium nuclei back from a gold foil, and that's how the nucleus was discovered." : "Only the strong nuclear force can hold out against it."}` : "It sounds tiny, but so is what it acts on. A free electron would shoot off with an unimaginable acceleration.",
      proof: () => pushOf(z1 * QE, z2 * QE, R) / out,
    };
  }
  const q1 = r.pick([0.1, 0.2, 0.3, 0.5, 1, 2, 3]), q2 = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), cm = r.pick([5, 10, 15, 20, 30, 40, 50]), R = cm / 100, F = (K * q1 * q2 * 1e-12) / (R * R);
  if (F < 0.01 || F > 12) return null;
  const things = r.pick(["Two small metal balls", "Two foam balls wrapped in foil", "Two charged balloons", "Two small spheres on glass rods"]);
  return {
    question: `${things} carry charges of ${q1} and ${q2} millionths of a coulomb, both plus. Their centers are ${cm} cm apart. How hard do they push each other away? Take k = 9 × 10⁹.`,
    right: { value: F, why: `9 × 10⁹ × ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ / ${R}² = ${num(F)} N.` },
    wrong: [
      { value: (K * q1 * q2 * 1e-12) / R, why: "You didn't square the distance.", mistake: "evenly", work: [`${num(K * q1 * q2 * 1e-12)} / ${R} = ${num((K * q1 * q2 * 1e-12) / R)} N`] },
      { value: F / 1e4, why: `You used ${cm}, the number of centimeters. But k is made for meters, and ${cm} cm is ${R} m.`, mistake: "units-slip", work: [`${num(K * q1 * q2 * 1e-12)} / ${cm}² = ${num(F / 1e4)} N`] },
      { value: K * q1 * q2 * 1e-12, why: "That's k times the two charges. You still have to divide by the distance squared.", mistake: "stopped-early", work: [`9 × 10⁹ × ${num(q1 * q2)} × 10⁻¹² = ${num(K * q1 * q2 * 1e-12)}`] },
      { value: (K * (q1 + q2) * 1e-6) / (R * R), why: "You added the charges. The rule multiplies them.", mistake: "upside-down", work: [`${q1} + ${q2} = ${num(q1 + q2)}`] },
    ],
    typed: { unit: "N", hint: "Convert the distance to meters first. A millionth of a coulomb is 10⁻⁶ C." },
    solution: [`Convert first: ${cm} cm = ${R} m, and squared that's ${num(R * R)}.`, `Multiply the charges: ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ = ${num(q1 * q2)} × 10⁻¹².`, `Multiply by k: 9 × 10⁹ × ${num(q1 * q2)} × 10⁻¹² = ${num(K * q1 * q2 * 1e-12)}.`, `Divide by the distance squared: ${num(K * q1 * q2 * 1e-12)} / ${under(R * R)} = ${num(F)} N.`],
    sense: `A small apple weighs about 1 N. ${F > 3 ? "That takes a lot of charge on things this small, and sparks would soon fly." : "So even a few millionths of a coulomb give a push that's easy to measure."}`,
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
      question: `A ${who} of ${m} g can slide without friction on an upright glass thread. Another one just like it is fixed at the bottom of the thread. Each carries ${q} millionths of a coulomb of plus charge. How many centimeters above the lower one does the upper one float?`,
      right: { value: cm, why: `The push has to equal the weight, ${num(w)} N. So k q² / r² = ${num(w)}, which gives r² = ${num((K * Q * Q) / w)} and r = ${num(R)} m.` },
      wrong: [
        { value: ((K * Q * Q) / w) * 100, why: "That's r², not r. You still need to take the square root.", mistake: "stopped-early", work: [`${num(K * Q * Q)} / ${under(w)} = ${num((K * Q * Q) / w)}`] },
        { value: Math.sqrt((K * Q * Q) / (m * 1e-3)) * 100, why: `You used the ${m} g as if that were a force. The weight is mass times 9.8.`, mistake: "units-slip", work: [`√(${num(K * Q * Q)} / ${under(m * 1e-3)}) = ${num(Math.sqrt((K * Q * Q) / (m * 1e-3)))} m`] },
        { value: Math.sqrt((K * Q * Q) / (m * g)) * 100, why: "You used the grams as if they were kilograms. A gram is a thousandth of a kilogram.", mistake: "units-slip", work: [`√(${num(K * Q * Q)} / ${under(m * g)}) = ${num(Math.sqrt((K * Q * Q) / (m * g)))} m`] },
      ],
      typed: { unit: "cm", hint: "It floats where the electric push up equals the weight down. Solve that for r." },
      solution: [`The weight is ${num(m * 1e-3)} × 9.8 = ${num(w)} N, pointing down.`, `It floats where the push up is just as strong: k q² / r² = ${num(w)}.`, `k q² = 9 × 10⁹ × (${num(Q)})² = ${num(K * Q * Q)}, so r² = ${num(K * Q * Q)} / ${under(w)} = ${num((K * Q * Q) / w)}.`, `Take the square root: r = ${num(R)} m, or ${num(cm)} cm.`],
      sense: "Push it down a little and it springs back up, because closer means stronger. Lift it a little and it sinks back. So it really does stay at this height.",
      proof: () => 100 * solve((x) => pushOf(Q, Q, x) - w, 0.001, 5),
    };
  }
  if (kind === 1) {
    const n = r.pick([2, 3, 4, 9, 16, 25]), d = r.pick([6, 9, 12, 15, 20, 24, 30, 36, 40]), x = d / (1 + Math.sqrt(n));
    return {
      question: `Two plus charges sit ${d} cm apart. The right one is ${n} times as large as the left one. Somewhere on the line between them, a third charge would feel no force at all. How far is that place from the left one, in centimeters?`,
      right: { value: x, why: `The two pushes cancel where the right charge is √${n} = ${num(Math.sqrt(n))} times as far away as the left one. So the ${d} cm are split 1 to ${num(Math.sqrt(n))}.` },
      wrong: [
        { value: d / (1 + n), why: `You split the distance 1 to ${n}. But at ${n} times the distance, the push of the large charge would be ${n * n} times weaker, not ${n} times.`, mistake: "evenly", work: [`${d} / (1 + ${n}) = ${num(d / (1 + n))} cm`] },
        { value: d - x, why: "That's the distance from the larger charge. The balance point is closer to the small one.", mistake: "stopped-early", work: [`${d} − ${num(x)} = ${num(d - x)} cm`] },
        { value: d / 2, why: "Halfway between them the distances are equal, but the charges aren't, so the larger one wins there.", mistake: "only-a-part", work: [`${d} / 2 = ${num(d / 2)} cm`] },
      ],
      typed: { unit: "cm", hint: "Call the distances a and b. The pushes cancel when 1 / a² equals the larger charge over b²." },
      solution: [`Between the charges, the two pushes point in opposite directions. They cancel where 1 / a² = ${n} / b².`, `So b² = ${n} a², and b = ${num(Math.sqrt(n))} a.`, `Together, a + b = ${d} cm, so ${num(1 + Math.sqrt(n))} a = ${d}.`, `a = ${num(x)} cm from the smaller charge.`],
      sense: `Check the pushes: 1 / ${num(x, 4)}² = ${num(1 / x ** 2)} and ${n} / ${num(d - x, 4)}² = ${num(n / (d - x) ** 2)}. It doesn't matter how large the third charge is, or what sign it has.`,
      proof: () => solve((a) => n / (d - a) ** 2 - 1 / a ** 2, d * 0.01, d * 0.99),
    };
  }
  const [a, b] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [8, 15], [2, 2], [5, 5]] as const), scale = r.pick([0.1, 0.05, 0.02]), A = round(a * scale), B = round(b * scale), near = r.chance(0.5), n = near ? 2 : 1;
  const q = near ? `Then the charge on the right is moved to half its distance. How strong is the total push now?` : "How strong is the total push?", big = Math.hypot(A * n * n, B);
  return {
    question: `A small charged ${who} hangs in a frame. A charge on its right pushes it to the left with ${A} N, and a charge below it pushes it up with ${B} N. ${q}`,
    right: { value: big, why: `${near ? `At half the distance the first push is 4 × ${A} = ${num(4 * A)} N. ` : ""}The two pushes are at right angles: √(${num(A * n * n)}² + ${B}²) = ${num(big)} N.` },
    wrong: [
      { value: A * n * n + B, why: "You added the sizes. The two pushes are at right angles, so the total is smaller than their sum.", mistake: "arrows-as-numbers", work: [`${num(A * n * n)} + ${B} = ${num(A * n * n + B)} N`] },
      ...(near ? [{ value: Math.hypot(2 * A, B), why: "Half the distance doesn't double the push. It makes it 4 times as strong.", mistake: "evenly", work: [`√(${num(2 * A)}² + ${B}²) = ${num(Math.hypot(2 * A, B))} N`] }, { value: Math.hypot(A, B), why: "That was the total before the charge was moved.", mistake: "stopped-early", work: [`√(${A}² + ${B}²) = ${num(Math.hypot(A, B))} N`] }] : []),
      { value: Math.max(A * n * n, B), why: "That's only the stronger of the two. The other one is pushing too.", mistake: "only-a-part", work: [`The stronger one wins: ${num(Math.max(A * n * n, B))} N`] },
    ],
    typed: { unit: "N", hint: "Each charge pushes as if the other weren't there. Then add the two arrows." },
    solution: ["Each charge pushes as if it were alone, which is called superposition. Then you add the two pushes as arrows.", near ? `Only the first one has changed. Half the distance means 4 times the push: 4 × ${A} = ${num(4 * A)} N to the left.` : `One push is ${A} N to the left, and the other is ${B} N up.`, `They're at right angles, so use the Pythagorean theorem: ${num(A * n * n)}² + ${B}² = ${num((A * n * n) ** 2 + B * B, 4)}.`, `The square root is ${num(big)} N, pointing up and to the left.`],
    sense: `It's more than the larger push, ${num(Math.max(A * n * n, B))} N, and less than the sum, ${num(A * n * n + B)} N.`,
    proof: () => { const ang = Math.atan2(B, A * n * n); return A * n * n * Math.cos(ang) + B * Math.sin(ang); },
  };
}

/** Charge in one gram of iron: its electrons alone, in coulombs. */
const IRON = 45000;
/** How many electrons make a charge, and how small a share of all of them that is. */
function countElectrons(r: Random, level: 1 | 2 | 3): Made {
  if (level === 1) {
    const n = r.pick([1, 2, 3, 4, 5, 6, 8]), p = r.pick([8, 9, 10, 11, 12]), N = n * 10 ** p, [thing, verb] = r.pick([["A balloon is rubbed on wool and picks up", "minus"], ["A comb runs through dry hair and picks up", "minus"], ["A glass rod is rubbed with silk and loses", "plus"], ["You walk across a carpet in dry air, and your body picks up", "minus"]] as const);
    const unit = p < 10 ? 1e-12 : 1e-9, word = p < 10 ? "trillionths" : "billionths", value = (N * QE) / unit;
    return {
      question: `${thing} ${n === 1 ? "" : `${n} × `}10${"⁸ ⁹ ¹⁰ ¹¹ ¹²".split(" ")[p - 8]} electrons. Each electron carries 1.6 × 10⁻¹⁹ C. How large is the charge now, in ${word} of a coulomb, leaving out the sign?`,
      right: { value, why: `${num(N)} × 1.6 × 10⁻¹⁹ = ${num(N * QE)} C. It's ${verb}, because electrons are minus and ${verb === "plus" ? "some of them are gone" : "now there are extra ones"}.` },
      wrong: [
        { value: 1.6 * n, why: "The digits alone don't give you the size. You also have to combine the powers of ten and compare them with the unit.", mistake: "units-slip", work: [`${n} × 1.6 = ${num(1.6 * n)}`] },
        { value: value / 10, why: "One power of ten slipped away. When you multiply, you add the exponents.", mistake: "units-slip" },
        { value: value / 1000, why: `That would be right for a unit a thousand times as large. The question asks for ${word} of a coulomb, and one of those is 10${p < 10 ? "⁻¹²" : "⁻⁹"} C.`, mistake: "units-slip" },
      ],
      typed: { unit: `${word} of a coulomb`, hint: `Multiply first. Then see how many times 10${p < 10 ? "⁻¹²" : "⁻⁹"} goes into it.` },
      solution: [`Every electron brings 1.6 × 10⁻¹⁹ C, so multiply: ${num(N)} × 1.6 × 10⁻¹⁹ = ${num(N * QE)} C.`, `In ${word} of a coulomb, each of them 10${p < 10 ? "⁻¹²" : "⁻⁹"} C, that's ${num(value)}.`],
      sense: "That's a lot of electrons, and still a tiny charge. Every gram of ordinary matter contains about 3 × 10²³ electrons.",
      proof: () => { const pairs = N / 1e6; let sum = 0; for (let i = 0; i < 1000; i++) sum += (pairs / 1000) * 1e6 * QE; return sum / unit; },
    };
  }
  if (level === 2) {
    const grams = r.pick([1, 2, 5, 10, 20, 50]), micro = r.pick([0.1, 0.2, 0.5, 1, 2]), thing = grams < 3 ? "paper clip" : grams < 15 ? "coin" : "spoon", all = grams * IRON, share = all / (micro * 1e-6), tiny = micro === 1 ? "1 millionth" : `${micro} millionths`;
    return {
      question: `The electrons in a steel ${thing} of ${many(grams, "gram")} carry ${num(all)} coulombs of minus charge, and its nuclei carry just as much plus. You add electrons until little sparks fly, at a surplus of ${tiny} of a coulomb. How many billion electrons were already there for each extra one?`,
      right: { value: share / 1e9, why: `${num(all)} / (${micro} × 10⁻⁶) = ${num(share)}. So there's one extra electron for every ${num(share)} that were there.` },
      wrong: [
        { value: share / 1e15, why: `The surplus is ${tiny} of a coulomb. The factor of 10⁻⁶ got lost.`, mistake: "units-slip", work: [`${num(all)} / ${micro} = ${num(all / micro)}`] },
        { value: micro * 1e-6 * all, why: "You multiplied. To see how many times one fits into the other, divide.", mistake: "upside-down", work: [`${num(all)} × ${micro} × 10⁻⁶ = ${num(all * micro * 1e-6)}`] },
        { value: share / 1e10, why: "One power of ten slipped away.", mistake: "units-slip" },
      ],
      typed: { unit: "billion", hint: "How many times does the small surplus fit into the whole charge?" },
      solution: [`Together, the electrons carry ${num(all)} C. The surplus is ${micro} × 10⁻⁶ C.`, `Divide the whole charge by the surplus: ${num(all)} / (${micro} × 10⁻⁶) = ${num(share)}.`, `So there's one extra electron for every ${num(share)}. In billions, that's ${num(share / 1e9)}.`],
      sense: "Such a tiny upset is enough for sparks. That shows how strong the force is, and how finely balanced ordinary things are.",
      proof: () => solve((x) => all / (x * 1e9) - micro * 1e-6, 1e-3, 1e12),
    };
  }
  const m = r.pick([0.1, 0.2, 0.5, 1, 2, 3, 5, 10, 20, 50]), G = 6.67e-11, q = m * Math.sqrt(G / K), pair = r.pick(m >= 5 && m <= 20 ? ["Two iron balls", "Two stones", "Two buckets of water"] : ["Two iron balls", "Two lead balls", "Two stones"]);
  return {
    question: `${pair} of ${m} kg each float far from everything else and pull on each other by gravity. How much charge would each one need, in trillionths of a coulomb (10⁻¹² C), for the electric push to just cancel that pull? Take G = 6.67 × 10⁻¹¹ and k = 9 × 10⁹.`,
    right: { value: q * 1e12, why: `The distance drops out: k q² = G m². So q = m √(G / k) = ${m} × 8.61 × 10⁻¹¹ = ${num(q)} C.` },
    wrong: [
      { value: q * q * 1e12, why: "That's q², not q. You still need to take the square root.", mistake: "stopped-early", work: [`G m² / k = ${num(q * q)}`] },
      { value: q * 1e13, why: "One power of ten slipped away. The square root of 10⁻²⁰ is 10⁻¹⁰.", mistake: "units-slip" },
      { value: m * Math.sqrt(K / G), why: "The fraction is upside down. Gravity is the weak one, so a tiny charge has to be enough.", mistake: "upside-down", work: [`${m} × √(k / G) = ${num(m * Math.sqrt(K / G))}`] },
    ],
    typed: { unit: "trillionths of a coulomb", hint: "Set k q² / r² equal to G m² / r². What happens to the distance?" },
    solution: ["Both forces fall off as the square of the distance: k q² / r² = G m² / r². So the distance drops out.", `q² = (G / k) m², and √(G / k) = √(6.67 × 10⁻¹¹ / (9 × 10⁹)) = 8.61 × 10⁻¹¹.`, `q = 8.61 × 10⁻¹¹ × ${m} = ${num(q)} C, which is ${num(q * 1e12)} trillionths of a coulomb.`],
    sense: `That's only about ${num(round(q / QE, 2))} electrons out of some 10²³ in every gram. So where gravity rules, as it does between planets, the charges must be balanced better than anyone could ever set them by hand.`,
    proof: () => 1e12 * solve((x) => pushOf(x, x, 1) - G * m * m, 0, m * 1e-9),
  };
}

const balance = fromCases({
  1: [
    (r) => {
      const [one, two] = r.pick([["the Earth", "the Moon"], ["the Sun", "the Earth"], ["Jupiter", "its moon Io"], ["two stars", ""], ["our galaxy", "the Andromeda galaxy"]] as const), both = two ? `${one} and ${two}` : one;
      return {
        question: `Between two protons, the electric force is about 10³⁶ times as strong as gravity. ${capital(both)} are full of protons. So why is it gravity, and not electricity, that holds them together?`,
        right: ["Their plus and minus charges balance almost exactly", "So the electric pushes and pulls cancel. There's no negative mass, so for gravity every bit of matter just adds to the pull."],
        wrong: [["Over such distances electricity dies away, and gravity doesn't", "Both fall off as the square of the distance, so going farther away doesn't favor either one.", "quiet-means-nothing"], ["Bodies that large contain no charges, only mass", "All matter is made of charges, down to the last atom. They cancel, but they're there.", "quiet-means-nothing"]],
        solution: ["Compare how the two forces add up.", "Every bit of mass pulls on every other bit. There's no negative mass, so the pulls only add.", "Charge comes in two kinds, and each atom has as much plus in its nucleus as minus in its electrons.", "From far away, the push of one kind cancels the pull of the other, and gravity is what's left."],
        sense: "The weakest of the forces rules the sky, because it's the only one that can't be canceled.",
        because: "Upset the balance just a little, and electricity would win at once. One extra electron in a billion billion would already match gravity.",
      };
    },
    (r) => {
      const [thing, seen] = r.pick([["A glass of water", "stands quietly on the table"], ["A gold ring", "lies in a drawer"], ["A stone", "lies on the path"], ["Your hand", "rests on your knee"]] as const);
      return {
        question: `${thing} ${seen}, and you don't notice any electric force. What can you say about the charges in it?`,
        right: ["There are huge amounts, but they balance", "Every atom in it has charges of both kinds. All you could notice is the difference, and that's nearly zero."],
        wrong: [["There are none, or you'd feel them", "You only feel a surplus of one kind. Every atom has plus and minus in it.", "quiet-means-nothing"], ["There are a few, but they're too weak to notice", "There are a lot, and they're strong. The electrons in one gram alone carry about 50,000 coulombs.", "quiet-means-nothing"]],
        solution: ["All matter is made of atoms, and every atom has a plus nucleus and minus electrons.", "Wherever the plus pushes, the minus pulls, so from outside the two cancel.", "So quiet means balanced. The charges themselves are there in enormous amounts."],
        sense: "Take one electron in a million out of two paper clips a meter apart, and they'd push each other with the weight of a freight train.",
        because: "Rub something with a cloth, and it starts to attract dust. You haven't made any charge, only moved a little of what was there.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["A comb is pulled through dry hair", "the comb has minus charge"], ["A balloon is rubbed on a sweater", "the balloon has minus charge"], ["A plastic ruler is rubbed with wool", "the ruler has minus charge"]] as const);
      return {
        question: `${a}, and afterward ${b}. What happened?`,
        right: ["Electrons moved over to it", "Rubbing never makes charge, it only moves it. So the other side is now plus by the same amount."],
        wrong: [["Rubbing made new minus charge", "Nobody has ever seen one kind of charge being made alone. What one side gains, the other has lost.", "only-a-part"], ["Its protons were rubbed off", "The protons sit deep inside the nuclei. Only the electrons on the outside can change places.", "solid-and-heavy"]],
        solution: ["Before the rubbing, both things are balanced.", "Where they touch, some electrons move to the side that holds them more strongly.", "That side now has too many electrons, so it's minus. The other side has too few, so it's plus.", "Together, they're as balanced as before."],
        sense: "That's why your hair stands up after combing. Every hair is missing a few electrons, so they're all plus and push each other away.",
        because: "Bring the two back together, and they attract each other and become neutral again. If new charge had been made, some would be left over.",
      };
    },
  ],
  2: [
    (r) => {
      const story = r.pick(["You lean on a wall, and your hand doesn't sink into it. What really holds it back?", "A book lies on a table and doesn't fall through. What really holds it up?", "You stand on a floor, even though its atoms are nearly empty. What really holds you up?", "A hammer hits a nail and doesn't pass through it. What really stops the hammer?"]);
      return {
        question: story,
        right: ["The electrons on both sides resist being squeezed together", "Up close, plus and minus no longer cancel perfectly, so the electrons repel. A quantum rule also keeps them from crowding together."],
        wrong: [["The atoms are hard little balls that fill up all the space", "An atom is nearly empty, just a tiny nucleus and a thin cloud. Hardness is a push, not a kind of stuff.", "solid-and-heavy"], ["Gravity keeps the atoms of the solid thing in their places", "Between atoms, gravity is weaker than electricity by a factor with more than 30 zeros. It plays no part here.", "solid-and-heavy"]],
        solution: ["Go down to the atoms. Each one is a tiny nucleus with a thin cloud of electrons.", "From far away an atom is neutral. When two clouds come very close, their electrons push each other away.", "A quantum rule adds to that. Electrons won't go into the same state, so squeezing them together costs energy.", "This push grows quickly as the atoms get closer, and it stops hands, books, feet and hammers."],
        sense: "So whenever you touch something, you're really being held off by electric and quantum pushes.",
        because: "Neutrinos don't feel the electric force, and they fly right through tables, walls and the whole Earth. Without that push, you'd fall through too.",
      };
    },
    (r) => {
      const [nuc, Z] = r.pick([["iron", 26], ["gold", 79], ["lead", 82], ["silver", 47]] as const);
      return {
        question: `The nucleus of ${nuc} has ${Z} protons packed together, all of them plus. Why doesn't it fly apart?`,
        right: ["At that distance the nuclear force is stronger", "It beats the electric push there. It holds protons and neutrons alike, but only when they nearly touch."],
        wrong: [["The electrons around it hold it together from outside", "They're ten thousand times farther out, and they pull equally from all sides, so they can't hold anything together.", "only-a-part"], ["At such small distances like charges no longer repel", "They repel more strongly than anywhere else. Two protons that touch push each other with about 60 N.", "quiet-means-nothing"]],
        solution: ["The protons do push each other away, and very hard, because they're so close.", "So there must be another force that's stronger at this distance, and that's the nuclear force.", "It only reaches the nearest neighbors. Neutrons help, because they hold on to the others without pushing anyone away.", "In a very large nucleus the long-range push starts to win. That's why no nucleus beyond lead is truly stable."],
        sense: "When uranium splits, most of the energy that comes out is electric energy that was stored in its nucleus.",
        because: "Radium shoots out bare helium nuclei, with no electrons around them, and they hold together just fine.",
      };
    },
    (r) => {
      const atom = r.pick(["a hydrogen atom", "a helium atom", "any atom"]);
      return {
        question: `In ${atom}, the plus nucleus pulls on the minus ${atom === "a hydrogen atom" ? "electron" : "electrons"}. Why ${atom === "a hydrogen atom" ? "doesn't the electron" : "don't they"} just fall in and stay there?`,
        right: ["Squeezing an electron into less space costs energy", "Quantum mechanics says that in a smaller space it has to move faster. At some point that costs more than the fall gives back, and that's what sets the size of the atom."],
        wrong: [["The electric force gets weak close to the nucleus", "It gets stronger and stronger the closer you come, so a weak pull can't be what stops the electron.", "quiet-means-nothing"], ["The nucleus is hard, and the electron bounces off it", "There's nothing solid in the way. In fact, an electron is found inside the nucleus now and then.", "solid-and-heavy"]],
        solution: ["The electric force alone would let it fall in, because the pull only gets stronger.", "But quantum mechanics says that the smaller the space for an electron, the faster it has to move.", "So squeezing it closer costs energy of motion. At some size, that costs just as much as the pull gives back.", "That's the size of the atom, about 10⁻¹⁰ m."],
        sense: "However cold you make it, an atom keeps its size, because there's no way to take this motion out of it.",
        because: "All the hydrogen atoms in the universe are the same size. If an electron could orbit at any distance and fall in whenever it liked, you'd find atoms of every size.",
      };
    },
  ],
  3: [
    (r) => {
      const [charged, light] = r.pick([["A rubbed comb", "bits of paper"], ["A charged balloon", "a wall and sticks to it"], ["A rubbed plastic rod", "a thin stream of water, which bends toward it"]] as const);
      return {
        question: `${charged} attracts ${light}. The thing it pulls on is neutral. How can a charge pull on something neutral?`,
        right: ["Its charges shift a little, so the opposite kind is nearer", "Closer counts for more, so the pull on the near kind beats the push on the far kind. A small pull is left over."],
        wrong: [["It can't really be neutral, because then nothing would happen", "It has as much plus as minus. Something still happens, because the two are no longer at the same distance.", "quiet-means-nothing"], ["Electrons jump over and give it the opposite charge", "If they jumped, both would soon have the same sign and push each other away. That does happen sometimes, a moment later.", "only-a-part"]],
        solution: ["A neutral thing has as much plus as minus in it.", "The charge outside pulls on one kind and pushes the other, so each atom gets stretched a little.", "Now the opposite kind is a little nearer. The force falls off as the square of the distance, so the pull on the near kind is stronger than the push on the far kind.", "What's left is always a pull, whatever sign the charged thing has."],
        sense: "Leftover forces like this between neutral atoms also make glue stick and hold water together in drops.",
        because: "If you reverse the sign of the charged thing, the other kind comes nearer instead. The near kind is still the opposite one, so it's a pull again, and that's what you see when you try it.",
      };
    },
    (r) => {
      const [what, part] = r.pick([["Most of the energy from splitting uranium shows up", "as the motion of two pieces flying off"], ["When a uranium nucleus splits, its two halves shoot off", "at a few percent of the speed of light"]] as const);
      return {
        question: `${what} ${part}. Which force drove them apart?`,
        right: ["The electric push between their protons", "Once the nucleus stretches too far, the short-range nuclear force lets go, and all those protons push the halves apart."],
        wrong: [["The nuclear force, because it's the strongest", "It pulls, and only between neighbors. It was holding the nucleus together, so it can't be what threw the pieces apart.", "only-a-part"], ["The impact of the neutron that came in", "A slow neutron brings hardly any energy. It sets off the splitting but doesn't supply the energy for it.", "one-way-push"]],
        solution: ["In a uranium nucleus there are 92 protons, and every one pushes on all the others.", "The nuclear force holds them, but only from neighbor to neighbor, so the balance is close.", "A neutron comes in and sets the nucleus wobbling like a drop. If it stretches too far, the waist between the halves breaks.", "Now two pieces with about 46 protons each are almost touching, and their electric push drives them apart."],
        sense: "So a nuclear power plant mostly runs on old electric energy, stored when heavy nuclei were made, long before the Earth existed.",
        because: "The energy fits. Two pieces with 46 protons each, 1.7 × 10⁻¹⁴ m apart, have about 180 million electron volts of electric energy. That's close to what's measured.",
      };
    },
    (r) => {
      const part = r.pick(["a millionth of a billionth", "a millionth of a millionth", "a billionth"]);
      return {
        question: `Suppose the electron's charge were larger than the proton's by only ${part}. What would we notice first?`,
        right: ["Planets and stars would repel in spite of their gravity", "Every atom would have a tiny surplus of minus, and all those surpluses would add up, just like mass does."],
        wrong: [["Nothing, because a difference that small can't matter", "For one atom it's tiny, but nothing could cancel it anymore, and the electric force is 10³⁶ times as strong as gravity.", "quiet-means-nothing"], ["Only single atoms would behave a little differently", "A single atom would hardly notice. It gets strong because it adds up over all the atoms.", "only-a-part"]],
        solution: ["Every atom would be slightly minus, and nothing could balance it.", "So the surplus would add up over all the atoms in a body, just as their mass does.", "The electric force between two protons is 10³⁶ times as strong as gravity. If only a fraction s of each charge is left over, that shrinks by s times s.", `Even with ${part}, it still beats gravity. A fraction of about 10⁻¹⁸ is enough to balance it.`],
        sense: "Experiments show that the two charges agree to about one part in 10²¹. Nobody knows for sure why.",
        because: "Planets orbit the Sun just as gravity says they should, to many digits. So the balance has to be better than this, and experiments with atoms confirm it.",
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
    right: { text: capital(straight(right)), value: right, why: `Point your fingers ${v} and curl them ${B}, and your thumb points ${hand}. ${plus ? "The charge is plus, so that's the push." : "The charge is minus, so the push is the other way."}` },
    wrong: [
      { text: capital(straight(OPPOSITE[right])), value: OPPOSITE[right], why: plus ? "That's the opposite direction, where a minus charge would go. Make sure your fingers start along the velocity and curl toward the field." : "That's where your thumb points, and a proton would go there. For a minus charge it's reversed.", mistake: "forgot-minus", work: [plus ? "I curled from the field to the velocity." : `Fingers ${v}, curl ${B}, thumb ${hand}`] },
      { text: `${capital(straight(B))}, along the field`, value: B, why: "An electric field would push a plus charge that way. The magnetic push is never along B.", mistake: "like-electric" },
      { text: `${capital(straight(OPPOSITE[v]))}, against its motion`, value: OPPOSITE[v], why: "The magnetic push never speeds a charge up or slows it down, because it's always at right angles to the motion.", mistake: "like-electric" },
    ],
    solution: ["The push has to be at right angles to both the velocity and the field. That leaves two directions, and your hand picks one.", `Right hand: point your fingers ${v}, curl them ${B}, and your thumb points ${hand}. That's v × B.`, plus ? `The charge is plus, so the push is along v × B: ${right}.` : `The charge is minus, so the push is opposite to v × B: ${right}.`],
    sense: "Reverse just one of the three, the velocity, the field or the sign of the charge, and the push reverses too. Reverse two, and it stays the same.",
    proof: () => ALL.find((w) => { const [a, b, c] = [WAYS[v], WAYS[B], WAYS[w]], volume = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); return volume === (plus ? 1 : -1); })!,
  };
}

/** How strong is the push, and how large the circle? */
function pushSize(r: Random, level: 1 | 2 | 3): Made | null {
  if (level === 3) {
    const [name, m, q] = r.pick([["proton", 1.67e-27, 1], ["electron", 9.11e-31, 1], ["helium nucleus", 6.64e-27, 2], ["sodium ion", 3.82e-26, 1]] as const), v = r.pick([1, 2, 3, 4, 5]) * (name === "electron" ? 1e7 : name === "sodium ion" ? 1e5 : 1e6), B = r.pick(name === "electron" ? [0.001, 0.002, 0.005, 0.01] : [0.1, 0.2, 0.5, 1, 1.5]), R = (m * v) / (q * QE * B), cm = R * 100;
    if (cm < 1 || cm > 300) return null;
    return {
      question: `${name === "electron" ? "An" : "A"} ${name} flies at ${num(v)} m/s straight across a magnetic field of ${B} tesla. It has a mass of ${num(m)} kg and a charge of ${q === 1 ? "" : "2 × "}1.6 × 10⁻¹⁹ C. The sideways push bends its path into a circle. What is the radius, in centimeters?`,
      right: { value: cm, why: `The push q v B has to be the m v² / r that a circle needs, so r = m v / (q B) = ${num(R)} m.` },
      wrong: [
        { value: R, why: "That's the radius in meters. The question asks for centimeters.", mistake: "units-slip", work: [`r = ${num(R)} m`] },
        ...(q > 1 ? [{ value: cm * q, why: "A helium nucleus carries two units of charge, so it's pushed twice as hard.", mistake: "only-a-part", work: ["r = m v / (1.6 × 10⁻¹⁹ × B)"] }] : []),
        { value: 100 / R, why: "The fraction is upside down. A stronger field has to give a tighter circle, and a heavier or faster particle a wider one.", mistake: "upside-down", work: [`q B / (m v) = ${num(1 / R)}`] },
      ],
      typed: { unit: "cm", hint: "The push q v B points toward the center, so it has to equal m v² / r." },
      solution: ["The push is always at right angles to the motion, so the speed stays the same and the path bends evenly into a circle.", "The force toward the center has to be m v² / r, and here it's q v B.", "Setting m v² / r = q v B gives r = m v / (q B).", `m v = ${num(m * v)}, and q B = ${num(q * QE * B)}. So r = ${num(R)} m, which is ${num(cm)} cm.`],
      sense: "The particle leaves at exactly the speed it came in with. A steady magnet can never speed a charge up, only turn it.",
      proof: () => { const push = q * QE * v * B, turnRate = push / (m * v); return (v / turnRate) * 100; },
    };
  }
  const v = r.pick([1, 2, 3, 4, 5, 6, 8]) * 1e6, B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 1, 1.5, 3]), angle = level === 1 ? 90 : r.pick([30, 90]), part = angle === 90 ? 1 : 0.5, F = QE * v * B * part, unit = 1e-15, who = r.pick(["proton", "electron"]);
  return {
    question: `${who === "electron" ? "An" : "A"} ${who} flies at ${num(v / 1e6)} million meters per second ${angle === 90 ? "straight across" : "at an angle of 30° to"} a magnetic field of ${B} tesla. The size of its charge is 1.6 × 10⁻¹⁹ C. How strong is the push, in units of 10⁻¹⁵ N?`,
    right: { value: F / unit, why: `q v B${angle === 90 ? "" : " × ½"} = ${num(F)} N.${angle === 90 ? "" : " At 30°, only half of the field is at right angles to the path."}` },
    wrong: [
      ...(angle === 30 ? [{ value: F / unit / part, why: "You used the whole field. Only the part at right angles to the path counts, and at 30° that's half.", mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${num(v)} × ${B} = ${num(F / part)} N`] }] : []),
      { value: F / unit / B, why: `You left out the field of ${B} tesla.`, mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${num(v)}${angle === 90 ? "" : " × ½"} = ${num(F / B)}`] },
      { value: (QE * v * part) / B / unit, why: "You divided by the field. A stronger field pushes harder, so you multiply by it.", mistake: "upside-down", work: [`${num(QE * v * part)} / ${B} = ${num((QE * v * part) / B)}`] },
      { value: F / unit / 10, why: "One power of ten slipped away. Add up the exponents one at a time.", mistake: "units-slip" },
    ],
    typed: { unit: "× 10⁻¹⁵ N", hint: `Charge times speed times ${angle === 90 ? "the field" : "the part of the field at right angles to the path"}.` },
    solution: [angle === 90 ? "It flies straight across the field, so all of B counts." : "Only the part of B at right angles to the path counts. At 30° that's half of it, because sin 30° = 0.5.", `The push is q v B: 1.6 × 10⁻¹⁹ × ${num(v)} × ${B}${angle === 90 ? "" : " × 0.5"} = ${num(F)} N.`, `In units of 10⁻¹⁵ N, that's ${num(F / unit)}.`],
    sense: `That sounds like nothing. But the particle's weight is only about ${who === "proton" ? "1.6 × 10⁻²⁶" : "9 × 10⁻³⁰"} N, so you can forget about gravity here.`,
    proof: () => { const a = (angle * Math.PI) / 180, c = cross([v, 0, 0], [B * Math.cos(a), B * Math.sin(a), 0]); return (QE * Math.hypot(...c)) / unit; },
  };
}

const feelsOrNot = fromCases({
  1: [
    (r) => {
      const [thing, field, right] = r.pick([["A charged balloon hangs still", "next to a strong horseshoe magnet", "the balloon"], ["A single electron sits at rest", "between the poles of a large magnet", "the electron"], ["A charged grain of dust lies still", "inside a coil with a strong steady current", "the grain"]] as const);
      return {
        question: `${thing} ${field}. What force does the magnetic field put on ${right}?`,
        right: ["None", "The push is q times v times the part of the field across the path, and v is zero."],
        wrong: [["A pull toward the north pole", "Iron is pulled to a pole because its atoms are magnets themselves. A charge at rest isn't a magnet.", "like-electric"], ["A steady push to the side", "A moving charge would be pushed sideways. This one isn't moving, so there's no push at all.", "like-electric"]],
        solution: ["The magnetic part of the force is q v × B.", "The charge is at rest, so v = 0.", "That makes the whole product zero, however strong the field is."],
        sense: "An electric field would push it right away. So you can tell the two fields apart by putting a charge there at rest and watching.",
        because: "If a charge at rest were pushed sideways, which side would it go to? Nothing about the field prefers one side over the other. Only the motion of a charge picks one out.",
      };
    },
    (r) => {
      const way = r.pick(ALL), who = r.pick(["A proton", "An electron", "A calcium ion"]), against = r.chance(0.5);
      return {
        question: `${who} flies ${straight(way)}. The magnetic field points ${straight(against ? OPPOSITE[way] : way)}, ${against ? "exactly opposite to the motion" : "exactly along the motion"}. What does the field do?`,
        right: ["Nothing. It flies straight on at the same speed", "Only the part of B at right angles to the path counts, and here there is none."],
        wrong: [[against ? "It slows the particle down" : "It speeds the particle up", "A magnetic field never pushes along the motion or against it.", "like-electric"], ["It bends the path into a circle", "For that, part of the field would have to be across the path. Here all of it is along the line of flight.", "only-a-part"]],
        solution: ["The push is q times v times the part of B at right angles to the path.", "The field is along the line of flight, so that part is zero.", "There's no push at all, so it goes straight on at the same speed."],
        sense: "In nature, charges from the Sun slide along the Earth's field lines toward the poles, where they make the northern lights.",
        because: "The push would have to be at right angles to v and to B. Since both lie along one line, every direction around it is as good as any other, so nothing could pick one out.",
      };
    },
    (r) => {
      const [stuff, how] = r.pick([["A beam of electrons in a glass tube", "bends to the side"], ["A stream of protons", "bends into a curve"], ["A stream of plus ions in a vacuum pipe", "swings around in an arc"]] as const);
      return {
        question: `${stuff} ${how} when a magnet is held near it. Did the magnet make the charges faster?`,
        right: ["No, it only turned them", "The push is always at right angles to the motion, so it does no work."],
        wrong: [["Yes, because a force always makes things faster", "Only a force with a part along the motion does that. The pull that keeps a planet in a circular orbit doesn't speed it up either.", "like-electric"], ["No, it made them slower, like a brake", "A push from the side neither speeds them up nor slows them down.", "like-electric"]],
        solution: ["The magnetic push is at right angles to the velocity at every moment.", "Work is the force along the path times the distance, and there's no force along the path.", "So the energy of motion stays the same, and so does the speed. Only the direction changes."],
        sense: "To speed particles up, accelerators use electric fields. Their magnets only guide the particles around.",
        because: "Where the field is uniform, the curve is part of a circle, with the same radius all the way. If the speed were growing, the circle would get wider and wider.",
      };
    },
  ],
  2: [], 3: [],
});

/** An electric and a magnetic field that hold each other in check: which way must the magnet point? */
function crossedFields(r: Random): Made {
  const v = r.pick(ALL), E = r.pick(ALL.filter((w) => w !== v && w !== OPPOSITE[v])), right = wayOf(cross(WAYS[v], WAYS[E])), minus = r.chance(0.5), who = minus ? r.pick(["an electron", "a chlorine ion with minus charge"]) : r.pick(["a proton", "a helium nucleus with plus charge"]);
  return {
    question: `${capital(who)} needs to fly straight ${v} through a gap. An electric field there points ${straight(E)}. Which way does a magnetic field have to point for the two pushes to cancel?`,
    right: { text: capital(straight(right)), value: right, why: `Then v × B points ${OPPOSITE[E]}, directly against E. The sign of the charge reverses both pushes, so it doesn't matter.` },
    wrong: [
      { text: capital(straight(OPPOSITE[right])), value: OPPOSITE[right], why: `Then v × B points ${E}, the same way as E, so the two pushes would help each other.`, mistake: "forgot-minus", work: [`Fingers ${v}, curl ${OPPOSITE[right]}, thumb ${E}`] },
      { text: `${capital(straight(OPPOSITE[E]))}, against the electric field`, value: OPPOSITE[E], why: "A magnetic field doesn't push along its own arrow. To push against E, it has to be at right angles to E.", mistake: "like-electric" },
      { text: `${capital(straight(E))}, along the electric field`, value: E, why: "Then the magnetic push would be at right angles to the electric one, and the two could never cancel.", mistake: "like-electric" },
    ],
    solution: [`On a plus charge, the electric push points ${E}, so the magnetic push has to point ${OPPOSITE[E]}.`, `B has to be at right angles to the path and to that push. That leaves ${right} and ${OPPOSITE[right]}.`, `Try ${right}: point your fingers ${v}, curl them ${right}, and your thumb points ${OPPOSITE[E]}. That's what we need.`, minus ? "The charge here is minus, so both pushes are reversed, and they still cancel." : "For a minus charge both pushes would be reversed, and they'd still cancel."],
    sense: "This is the speed filter from the lesson. It lets one speed through, whatever the charge or the mass.",
    proof: () => ALL.find((w) => cross(WAYS[v], WAYS[w]).every((c, i) => c + WAYS[E][i] === 0))!,
  };
}

/** The filter: q E against q v B. */
function filterOnce(r: Random): Made {
  const v = r.pick([50, 80, 100, 150, 200, 250, 300, 400, 500, 600, 800]), B = r.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), E = round(v * 1000 * B), ask = r.int(0, 2), ion = r.pick(["protons", "helium nuclei", "sodium ions", "electrons", "lithium ions"]);
  const head = `In a speed filter, an electric and a magnetic field push ${ion} in opposite directions.`;
  if (ask === 0) return {
    question: `${head} E is ${num(E)} N/C and B is ${B} tesla. At what speed do they go straight through, in kilometers per second?`,
    right: { value: v, why: `The pushes cancel at v = E / B = ${num(E)} / ${B} = ${num(v * 1000)} m/s, which is ${v} km/s.` },
    wrong: [
      { value: v * 1000, why: "That's the speed in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: [`${num(E)} / ${B} = ${num(v * 1000)} m/s`] },
      { value: (E * B) / 1000, why: "You multiplied. A stronger magnet has to let slower particles through, so you divide by B.", mistake: "upside-down", work: [`${num(E)} × ${B} = ${num(E * B)}`] },
      { value: v * 10, why: `One power of ten slipped away. Dividing by ${B} is the same as multiplying by ${num(1 / B)}.`, mistake: "units-slip" },
    ],
    typed: { unit: "km/s", hint: "Straight through means that q E equals q v B. The charge cancels." },
    solution: ["They go straight when the two pushes are equal: q E = q v B.", "The charge is on both sides, so it cancels.", `v = E / B = ${num(E)} / ${B} = ${num(v * 1000)} m/s, or ${v} km/s.`],
    sense: `Slower particles feel less of the magnet and bend toward the electric side, and faster ones bend the other way. Light is ${num(3e5 / v, 2)} times as fast.`,
    proof: () => solve((x) => E - x * 1000 * B, 0, 1e5),
  };
  const wantB = ask === 1, value = wantB ? B : E;
  return {
    question: `${head} Only the ones moving at ${v} km/s should go straight through. ${wantB ? `The electric field is ${num(E)} N/C. How strong must the magnetic field be, in tesla?` : `The magnetic field is ${B} tesla. How strong must the electric field be, in newtons per coulomb?`}`,
    right: { value, why: wantB ? `E = v B, so B = ${num(E)} / ${under(v * 1000)} = ${B} tesla.` : `E = v B = ${num(v * 1000)} × ${B} = ${num(E)} N/C.` },
    wrong: [
      { value: wantB ? E / v : v * B, why: `You used ${v}, the kilometers per second. In E = v B, the speed has to be in meters per second: ${num(v * 1000)}.`, mistake: "units-slip", work: [wantB ? `${num(E)} / ${v} = ${num(E / v)}` : `${v} × ${B} = ${num(v * B)}`] },
      { value: wantB ? (v * 1000) / E : (v * 1000) / B, why: wantB ? "The fraction is upside down. A stronger electric field needs a stronger magnet." : "You divided. A stronger magnet needs a stronger electric field to balance it, so multiply.", mistake: "upside-down", work: [wantB ? `${num(v * 1000)} / ${under(E)} = ${num((v * 1000) / E)}` : `${num(v * 1000)} / ${B} = ${num((v * 1000) / B)}`] },
      { value: value / 10, why: "One power of ten slipped away.", mistake: "units-slip" },
    ],
    typed: { unit: wantB ? "tesla" : "N/C", hint: "Straight through means E = v B, with the speed in meters per second." },
    solution: ["Straight through means equal pushes: q E = q v B, so E = v B.", `In meters per second, the speed is ${num(v * 1000)}.`, wantB ? `B = E / v = ${num(E)} / ${under(v * 1000)} = ${B} tesla.` : `E = v B = ${num(v * 1000)} × ${B} = ${num(E)} N/C.`],
    sense: wantB ? `The Earth's field is about 0.00005 tesla, and a hospital scanner has 1.5 or 3. You can make ${B} tesla with a coil around an iron core.` : `Two metal plates a centimeter apart give you this field with ${num(E / 100)} volts between them.`,
    proof: () => (wantB ? solve((x) => v * 1000 * x - E, 0, 100) : solve((x) => x - v * 1000 * B, 0, 1e7)),
  };
}
/** What is left over for a particle at the wrong speed. */
function filterRest(r: Random): Made | null {
  const E = r.pick([10000, 20000, 24000, 30000, 40000]), B = r.pick([0.05, 0.1, 0.15, 0.2]), v = r.pick([50, 100, 150, 200, 250, 300, 400, 500]) * 1000, q = r.pick([1, 2]), net = q * QE * (v * B - E), unit = 1e-15, who = q === 1 ? "A proton" : "A helium nucleus with 2 units of charge";
  if (Math.abs(net) < 0.4e-15) return null;
  const down = net > 0;
  return {
    question: `In a gap, an electric field of ${num(E)} N/C pushes plus charges up, while a magnetic field of ${B} tesla pushes them down. ${who} comes through at ${num(v / 1000)} km/s. How strong is the push that's left over, in units of 10⁻¹⁵ N? One unit of charge is 1.6 × 10⁻¹⁹ C.`,
    right: { value: Math.abs(net) / unit, why: `Up: q E = ${num(q * QE * E)} N. Down: q v B = ${num(q * QE * v * B)} N. The difference points ${down ? "down" : "up"}.` },
    wrong: [
      { value: (q * QE * (v * B + E)) / unit, why: "You added the two. They push in opposite directions, so take the difference.", mistake: "arrows-as-numbers", work: [`${num((q * QE * E) / unit)} + ${num((q * QE * v * B) / unit)} = ${num((q * QE * (v * B + E)) / unit)}`] },
      { value: (q * QE * v * B) / unit, why: "That's the magnetic push alone. The electric field is pushing too.", mistake: "only-a-part", work: [`q v B = ${num(q * QE * v * B)} N`] },
      { value: (q * QE * E) / unit, why: "That's the electric push alone. The magnet pushes against it.", mistake: "only-a-part", work: [`q E = ${num(q * QE * E)} N`] },
      ...(q === 2 ? [{ value: Math.abs(net) / unit / 2, why: "A helium nucleus carries two units of charge, so both pushes are twice as strong.", mistake: "only-a-part", work: ["1.6 × 10⁻¹⁹ instead of 3.2 × 10⁻¹⁹"] }] : []),
    ],
    typed: { unit: "× 10⁻¹⁵ N", hint: "Work out both pushes. They point in opposite directions." },
    solution: [`The charge is ${q === 1 ? "1.6 × 10⁻¹⁹" : "2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹"} C.`, `Up: q E = ${num(q * QE * E)} N, at every speed.`, `Down: q v B = ${num(q * QE)} × ${num(v)} × ${B} = ${num(q * QE * v * B)} N.`, `What's left is ${num(Math.abs(net) / unit)} × 10⁻¹⁵ N, pointing ${down ? "down" : "up"}.`],
    sense: `The filter lets ${num(E / B / 1000)} km/s through. This particle is ${down ? "faster, so the magnet wins" : "slower, so the electric field wins"}.`,
    proof: () => { const side = cross([v, 0, 0], [0, 0, B]); return (q * QE * Math.abs(E + side[1])) / unit; },
  };
}
/** After the filter: a circle that tells the mass. And a filter whose electric field comes from two plates. */
function filterStretch(r: Random): Made | null {
  if (r.chance(0.5)) {
    const [name, u] = r.pick([["carbon", 12], ["neon", 20], ["neon", 22], ["magnesium", 24], ["silicon", 28], ["argon", 40], ["krypton", 84], ["lithium", 7]] as const), B = r.pick([0.1, 0.2, 0.25, 0.5]), E = r.pick([10000, 20000, 30000, 40000, 50000]), v = E / B, B2 = r.pick([0.3, 0.4, 0.5, 0.8, 1]), m = u * 1.66e-27, R = (m * v) / (QE * B2), cm = R * 100;
    if (cm < 1 || cm > 90) return null;
    return {
      question: `Ions of ${name} with one unit of charge (1.6 × 10⁻¹⁹ C) come through a speed filter with E = ${num(E)} N/C and B = ${B} tesla. After that there's only a magnetic field of ${B2} tesla, straight across their path, and they fly in a circle with a radius of ${num(cm, 4)} cm. What is the mass of one ion, in units of 1.66 × 10⁻²⁷ kg?`,
      right: { value: u, why: `The filter gives v = ${num(E)} / ${B} = ${num(v)} m/s. From the circle, m = q B r / v = ${num(m)} kg.` },
      wrong: [
        { value: (QE * B * R) / v / 1.66e-27, why: `You used the filter's ${B} tesla for the circle, but the field there is ${B2} tesla.`, mistake: "only-a-part", work: [`1.6 × 10⁻¹⁹ × ${B} × ${num(R)} / ${under(v)} = ${num((QE * B * R) / v)} kg`] },
        { value: u * 100, why: "You used the radius in centimeters. It has to be in meters.", mistake: "units-slip" },
        { value: m * 1e26, why: "That's the mass in kilograms without its power of ten. You still have to divide it by the unit in the question.", mistake: "stopped-early", work: [`m = ${num(m)} kg`] },
      ],
      typed: { unit: "units", hint: "The filter gives you the speed, E / B. Then use r = m v / (q B) for the circle and solve for m." },
      solution: [`In the filter, the pushes cancel at v = E / B = ${num(E)} / ${B} = ${num(v)} m/s.`, `In the second field, the push bends the path: q v B = m v² / r, so m = q B r / v.`, `m = 1.6 × 10⁻¹⁹ × ${B2} × ${num(R, 4)} / ${under(v)} = ${num(m)} kg.`, `Divided by 1.66 × 10⁻²⁷ kg, that's ${u} units.`],
      sense: `That's ${name}. ${name === "neon" ? "Neon has atoms of 20 units and atoms of 22. They were told apart with electric and magnetic fields between 1912 and 1920." : "Labs weigh atoms this way to find out what a sample is made of."}`,
      proof: () => solve((x) => (x * 1.66e-27 * v) / (QE * B2) - R, 0.1, 500),
    };
  }
  const v = r.pick([100, 200, 300, 400, 500]) * 1000, B = r.pick([0.02, 0.05, 0.08, 0.1]), mm = r.pick([4, 5, 8, 10, 20]), V = v * B * (mm / 1000);
  if (V > 1500) return null;
  return {
    question: `A speed filter should let ions through at ${num(v / 1000)} km/s. Its magnet gives ${B} tesla. The electric field comes from two flat plates ${mm} mm apart, and between the plates the field is the voltage divided by the distance. How many volts do you need?`,
    right: { value: V, why: `E = v B = ${num(v * B)} N/C, and the voltage is E times the distance: ${num(v * B)} × ${mm / 1000} = ${num(V)} V.` },
    wrong: [
      { value: v * B, why: "That's the electric field. The voltage is the field times the distance between the plates.", mistake: "stopped-early", work: [`${num(v)} × ${B} = ${num(v * B)} N/C`] },
      { value: V * 1000, why: `You used the ${mm} mm as if they were meters.`, mistake: "units-slip", work: [`${num(v * B)} × ${mm} = ${num(v * B * mm)}`] },
      { value: (v * B) / (mm / 1000), why: "You divided by the distance. The field is voltage over distance, so the voltage is field times distance.", mistake: "upside-down", work: [`${num(v * B)} / ${mm / 1000} = ${num((v * B) / (mm / 1000))}`] },
    ],
    typed: { unit: "V", hint: "First find the electric field that balances the magnet, E = v B. Then turn it into a voltage." },
    solution: [`To go straight, they need E = v B = ${num(v)} × ${B} = ${num(v * B)} N/C.`, "Between two plates the field is the voltage divided by the distance.", `So the voltage is ${num(v * B)} × ${mm / 1000} m = ${num(V)} V.`],
    sense: "If the plates are closer, you need less voltage for the same field. But if the gap is too narrow, slow and fast ions have no room to separate.",
    proof: () => solve((x) => x / (mm / 1000) - v * B, 0, 1e5),
  };
}

/** Fields that flow out, go around, do both or neither. */
type Flow = [story: string, out: -1 | 0 | 1, around: 0 | 1, because: string];
const FLOWS: Flow[] = [
  ["A lawn sprinkler sends water straight out in all directions. Take a loop around it, and a closed surface around it", 1, 0, "Water leaves on all sides, and nothing goes around."],
  ["Tea goes around in a stirred cup. Take a circle around the middle of the cup, and a closed surface around all of the tea", 0, 1, "The tea goes with you all the way around, and none of it leaves the cup."],
  ["A uniform wind blows over a field. Take a rectangle on the ground, and a closed box standing in the wind", 0, 0, "What helps you on the way out holds you back on the way home, and whatever enters the front of the box leaves through the back."],
  ["Water flows evenly along a straight, wide channel. Take a loop in the water, and a closed cage hanging in it", 0, 0, "The flow is the same everywhere, so it cancels around every loop and over every closed surface."],
  ["A fan in a closed room keeps the air circling around its axis. Take a loop around the axis, and the walls of the room as the closed surface", 0, 1, "The air goes around with the fan, and none of it gets through the walls."],
  ["A smoke bomb in still air puffs out smoke evenly on all sides. Take a loop around it, and a closed surface around it", 1, 0, "More smoke leaves the surface than enters it, because the source is inside. Nothing goes around."],
];
const FIELDS: Flow[] = [
  ["Look at the electric field of a single plus charge at rest. Take a loop around it, and a ball around it", 1, 0, "By law 1 there's a flux, because there's a charge inside. By law 2 there's no circulation, because no B is changing."],
  ["Look at the magnetic field of a long straight wire with a steady current. Take a loop around the wire, and a closed tube around a piece of it", 0, 1, "By law 4, B goes around the current. By law 3, no B ever flows out of a closed surface."],
  ["Look at the magnetic field of a bar magnet inside a closed box. Take a loop in the empty air beside the magnet, and the box", 0, 0, "No B flows out of any closed surface. And no current or changing E goes through the loop."],
  ["Look at the electric field around a coil whose current is growing, so its B is growing too. There are no charges nearby. Take a loop around the coil, and a closed surface around it", 0, 1, "By law 2, the changing B makes E go around. With no charge inside, there's no flux."],
  ["Look at the electric field of a plus and an equal minus charge, both at rest inside a closed surface. Take that surface, and any loop near them", 0, 0, "The charges inside add up to zero, so what flows out of the plus flows into the minus. And nothing is changing, so nothing goes around."],
  ["Look at the electric field of a minus charge at rest. Take a loop around it, and a ball around it", -1, 0, "The arrows point inward, so the flux out is negative. No B is changing, so nothing goes around."],
];
function twoTests(r: Random, level: 1 | 2 | 3): Made {
  const [story, out, around, because] = r.pick(level === 1 ? FLOWS : FIELDS), way = r.chance(0.5);
  const say = (o: number, a: number) => (o ? `There's a flux ${o < 0 ? "into" : "out of"} the surface, ` : "There's no total flux, ") + (a ? (o ? "and also a circulation" : "but there's a circulation") : o ? "but no circulation" : "and no circulation");
  const others = [[1, 0], [0, 1], [0, 0], [1, 1]].filter(([o, a]) => !(o === Math.abs(out) && a === around)), sign = out < 0 ? -1 : 1;
  const picked = [...others.filter(([o, a]) => (o === Math.abs(out)) !== (a === around)), ...others.filter(([o, a]) => o !== Math.abs(out) && a !== around)].slice(0, 3);
  return {
    question: `${story}. ${way ? "What do you get for the flux and the circulation?" : "Ask both questions: does it flow out, and does it go around? What do you find?"}`,
    right: { text: say(out, around), value: `${out ? 1 : 0}${around}`, why: because },
    wrong: picked.map(([o, a]) => ({
      text: say(o * sign, a), value: `${o}${a}`, mistake: o !== Math.abs(out) && a !== around ? "two-questions-as-one" : o === a ? "two-questions-as-one" : "only-a-part",
      why: o !== Math.abs(out) ? (out ? "Count over the whole closed surface. More leaves than enters, or the other way around, so the total isn't zero." : "Some may flow out in one place, but just as much comes in somewhere else, or nothing crosses at all.") : around ? "Walk along the loop. The arrow points your way at every step, and nothing takes that back." : "Walk around the whole loop. What helps you in one place holds you back in another, or the arrow only crosses your path.",
    })),
    solution: ["First question, for the closed surface: does more flow out than in?", "Second question, for the loop: on your way around, does the arrow help you more than it holds you back?", because, `So: ${say(out, around).charAt(0).toLowerCase()}${say(out, around).slice(1)}.`],
    sense: "All four combinations are possible. That's why you need both questions for each field, and why there are four laws.",
    proof: "Imagine arrows drawn at a hundred places on the surface and the loop, and add up only the parts that count. Where they come in opposite pairs, the sum is zero. Only a source inside, or something going around, leaves anything over.",
  };
}

/** Flux through a hoop, circulation around a cup. */
function sumOnce(r: Random): Made {
  if (r.chance(0.55)) {
    const v = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), a = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), tilt = r.pick([0, 60, 60]), c = tilt ? 0.5 : 1, flow = v * a * c, [what, name] = r.pick([["Wind blows", "a window"], ["Water flows", "the opening of a net"], ["Air streams", "a hoop"]] as const);
    return {
      question: `${what} at ${v} m/s through ${name} of ${a} m². ${tilt ? "The opening is tilted, so the direction straight through it makes an angle of 60° with the flow (cos 60° = 0.5)." : "It goes straight through."} How large is the flux, in cubic meters per second?`,
      right: { value: flow, why: `${v}${tilt ? " × 0.5" : ""} × ${a} = ${num(flow)} cubic meters each second.` },
      wrong: [
        ...(tilt ? [{ value: v * a, why: "You used the whole speed. Only the part straight through the opening counts.", mistake: "arrows-as-numbers", work: [`${v} × ${a} = ${num(v * a)}`] }, { value: v * a * 0.866, why: "You used the part along the opening. That part slides past and carries nothing through.", mistake: "upside-down", work: [`${v} × 0.866 × ${a} = ${num(v * a * 0.866)}`] }] : [{ value: v / a, why: "You divided. A larger opening lets more through, so you multiply by the area.", mistake: "upside-down", work: [`${v} / ${a} = ${num(v / a)}`] }]),
        { value: v * c, why: `That's the speed${tilt ? " straight through" : ""}. The flux is that times the area.`, mistake: "stopped-early", work: [tilt ? `${v} × 0.5 = ${num(v * c)}` : `${v} m/s`] },
      ],
      typed: { unit: "m³/s", hint: "Flux is the part of the arrow straight through, times the area." },
      solution: [tilt ? `The part of the speed straight through the opening is ${v} × 0.5 = ${num(v * c)} m/s.` : `The full ${v} m/s goes straight through.`, `In one second, a column ${num(v * c)} m long passes through ${a} m², so its volume is ${num(v * c)} × ${a} = ${num(flow)} m³.`],
      sense: "In an electric field nothing really flows, but you do the same sum with E in place of the speed.",
      proof: () => area(() => v * Math.cos((tilt * Math.PI) / 180), 0, a),
    };
  }
  const [liquid, wide] = r.pick([["Tea in a cup", [2, 2.5, 3, 4]], ["Soup in a pot", [5, 6, 8, 10, 12]], ["Water in a bowl", [4, 5, 6, 8, 10]], ["Paint in a bucket", [5, 8, 10, 12]], ["Dough in a large mixing bowl", [10, 12, 15, 20]]] as const), cm = r.pick(wide), v = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), R = cm / 100, circ = v * 2 * Math.PI * R;
  return {
    question: `${liquid} is stirred until it goes around at ${v} m/s at a distance of ${cm} cm from the middle. How large is the circulation around a circle with that radius, in m²/s?`,
    right: { value: circ, why: `It moves along with you all the way: ${v} × 2π × ${R} = ${num(circ)}.` },
    wrong: [
      { value: v * R, why: "You only used the radius. The full circle is 2π times as long.", mistake: "only-a-part", work: [`${v} × ${R} = ${num(v * R)}`] },
      { value: v * Math.PI * R * R, why: "You multiplied by the area. Circulation belongs to a path, so you need the length of the path.", mistake: "two-questions-as-one", work: [`${v} × π × ${R}² = ${num(v * Math.PI * R * R)}`] },
      { value: circ * 100, why: `You have to convert the ${cm} cm to meters.`, mistake: "units-slip", work: [`${v} × 2π × ${cm} = ${num(circ * 100)}`] },
    ],
    typed: { unit: "m²/s", hint: "Take the part of the arrow along the path, times the length of the path." },
    solution: [`Walk once around the circle. The flow is along your path everywhere, so the full ${v} m/s counts.`, `The length of the path is 2π × ${R} = ${num(2 * Math.PI * R)} m.`, `Circulation: ${v} × ${num(2 * Math.PI * R)} = ${num(circ)} m²/s.`],
    sense: "Walk around the other way, and you get the same number with a minus sign. In a uniform flow you'd get zero.",
    proof: () => { let sum = 0; for (let i = 0; i < 360; i++) { const a = (i * Math.PI) / 180, step = (Math.PI / 180) * R; sum += (-v * Math.sin(a) * -Math.sin(a) + v * Math.cos(a) * Math.cos(a)) * step; } return sum; },
  };
}

/** Which charges count, and what comes through the last wall. */
function boxOfCharges(r: Random): Made | null {
  const inside = [r.pick([2, 3, 4, 5, 6, 8]), -r.pick([1, 2, 3, 4, 5, 6])], outside = r.pick([2, 3, 4, 5, 6, 7, 9]), total = inside[0] + inside[1];
  if (total === 0) return null;
  const flux = (q: number) => (q * 1e-9) / E0, value = flux(total);
  return {
    question: `A closed box holds two charges, +${inside[0]} and −${-inside[1]} billionths of a coulomb. A third one, +${outside} billionths, sits just outside. How large is the flux of E out of the box? Take ε₀ = 8.85 × 10⁻¹².`,
    right: { value, why: `Only the charge inside counts. In billionths of a coulomb it's ${inside[0]} − ${-inside[1]} = ${num(total)}. Divided by ε₀, that's ${num(value)}.` },
    wrong: [
      { value: flux(total + outside), why: "You counted the charge outside. Its field goes into the box on one side and comes out again on the other, so it adds nothing.", mistake: "two-questions-as-one", work: [`${num(total)} + ${outside} = ${num(total + outside)}`, `${num(total + outside)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(flux(total + outside))}`] },
      { value: flux(inside[0] - inside[1]), why: "You added the sizes. Field flows into the minus charge, so its flux counts as negative.", mistake: "forgot-minus", work: [`${inside[0]} + ${-inside[1]} = ${inside[0] - inside[1]}`] },
      { value: flux(inside[0]), why: "That's the plus charge alone. The minus charge is inside too, and it counts as negative.", mistake: "only-a-part", work: [`${inside[0]} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(flux(inside[0]))}`] },
    ],
    typed: { unit: "N·m²/C", hint: "Law 1 asks for the charge inside, with its sign. What about the one outside?" },
    solution: ["Law 1: the flux of E out of a closed surface is the charge inside, divided by ε₀.", `In billionths of a coulomb, the charge inside is ${inside[0]} − ${-inside[1]} = ${num(total)}.`, "The charge outside changes what goes through each wall. But over the whole box, whatever enters also leaves.", `${num(total)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num(value)}.`],
    sense: `${total > 0 ? "It's positive, so more field leaves the box than enters it." : "It's negative, so more field enters the box than leaves it, because the minus charge is the larger one."} Move the charges around inside, and the total stays the same.`,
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
      question: `Wind blows to the east over flat land. Its speed is ${low} m/s close to the ground and ${high} m/s at a height of ${h} m. Take an upright rectangle, ${L} m long in the direction of the wind and ${h} m high, with its bottom side on the ground. How large is the circulation around it, in m²/s?`,
      right: { value, why: `The top gives ${high} × ${L} = ${num(high * L)}, and the bottom, where the wind is against you, takes back ${low} × ${L} = ${num(low * L)}. The vertical sides give nothing. ${num(high * L)} − ${num(low * L)} = ${num(value)}.` },
      wrong: [
        { value: (high + low) * L, why: "You added top and bottom. But as you go around, the wind helps you on one and holds you back on the other.", mistake: "arrows-as-numbers", work: [`${num(high * L)} + ${num(low * L)} = ${num((high + low) * L)}`] },
        { value: high * L, why: "That's the top side alone. The bottom side takes part of it back.", mistake: "only-a-part", work: [`${high} × ${L} = ${num(high * L)}`] },
        { value: (high - low) * L * h, why: "You multiplied by the area. Circulation is the part of the arrow along the path, times the length of the path.", mistake: "two-questions-as-one", work: [`${high - low} × ${L} × ${h} = ${num((high - low) * L * h)}`] },
      ],
      typed: { unit: "m²/s", hint: "Walk around all four sides, with the wind on top and against it at the bottom. Which sides give nothing?" },
      solution: [`Start along the top, with the wind: ${high} × ${L} = ${num(high * L)}.`, "Down the side, the wind blows across your path and gives nothing.", `Back along the ground, against the wind: −${low} × ${L} = −${num(low * L)}.`, `Up the other side, nothing again. In total that's ${num(high * L)} − ${num(low * L)} = ${num(value)} m²/s.`],
      sense: "You don't see anything circling here, but there's still a circulation. A light paddle wheel in this wind would turn, because its top is pushed harder than its bottom.",
      proof: () => { const wind = (y: number) => low + ((high - low) * y) / h; return area(() => wind(h), 0, L, 200) - area(() => wind(0), 0, L, 200); },
    };
  }
  if (kind === 1) {
    const q = r.pick([1, 2, 5, 10, 20, 50, 100]), cm = r.pick([10, 20, 30, 50, 100, 200]), R = cm / 100, E = (q * 1e-9) / (4 * Math.PI * E0 * R * R);
    return {
      question: `A small ball carries ${q} × 10⁻⁹ C. Imagine a larger ball around it with a radius of ${cm} cm, and use law 1 to find the electric field at that distance, in N/C. Take ε₀ = 8.85 × 10⁻¹². A ball has a surface area of 4π r².`,
      right: { value: E, why: `The flux is ${num((q * 1e-9) / E0)}, and the area is ${num(4 * Math.PI * R * R)} m². Dividing gives ${num(E)} N/C.` },
      wrong: [
        { value: (q * 1e-9) / E0, why: "That's the flux through the whole ball. The field is the flux per square meter.", mistake: "stopped-early", work: [`${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0)}`] },
        { value: (q * 1e-9) / (Math.PI * E0 * R * R), why: "π r² is the area of a flat disk. The surface of a ball is four times as large.", mistake: "only-a-part", work: [`π × ${R}² = ${num(Math.PI * R * R)} m²`] },
        { value: (q * 1e-9) / (4 * Math.PI * E0 * R), why: "You didn't square the radius.", mistake: "evenly", work: [`4π × ${R} = ${num(4 * Math.PI * R)}`] },
      ],
      typed: { unit: "N/C", hint: "Flux is field times area, because the field is equally strong all over the ball. And the flux is q / ε₀." },
      solution: ["No direction is special, so E points straight out and is equally strong all over the imagined ball.", `The flux is E times the area, and by law 1 it's q / ε₀ = ${num((q * 1e-9) / E0)}.`, `The area is 4π × ${R}² = ${num(4 * Math.PI * R * R)} m².`, `E = ${num((q * 1e-9) / E0)} / ${under(4 * Math.PI * R * R)} = ${num(E)} N/C.`],
      sense: `It's the old rule k q / r² again, with k = 1 / (4π ε₀). ${E > 3e6 ? "Air would already spark in a field like that." : "Air begins to spark at about 3 million N/C."}`,
      proof: () => slope((x) => (-K * q * 1e-9) / x, R, R * 1e-4),
    };
  }
  const q = r.pick([1.5, 3, 6, 9, 12, 18, 24, 30]), n = r.pick([6, 6, 8]), value = (q * 1e-9) / E0 / n, body = n === 6 ? "a cube" : "a regular solid with eight equal faces";
  return {
    question: `A charge of ${q} billionths of a coulomb sits exactly in the middle of ${body}. How large is the flux of E out through just one of its faces? Take ε₀ = 8.85 × 10⁻¹².`,
    right: { value, why: `All the faces are alike, so each one gets ${n === 6 ? "a sixth" : "an eighth"} of q / ε₀ = ${num((q * 1e-9) / E0, 4)}.` },
    wrong: [
      { value: (q * 1e-9) / E0, why: `That's the flux through all ${n === 6 ? "six" : "eight"} faces together.`, mistake: "stopped-early", work: [`${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0, 4)}`] },
      { value: (q * 1e-9) / E0 / 4, why: `You divided it among four faces. ${n === 6 ? "The top and bottom are faces too." : "There are eight of them."}`, mistake: "only-a-part", work: [`${num((q * 1e-9) / E0, 4)} / 4 = ${num((q * 1e-9) / E0 / 4, 4)}`] },
      { value: ((q * 1e-9) / E0) * n, why: "You multiplied. One face can only get part of the whole flux.", mistake: "upside-down", work: [`${num((q * 1e-9) / E0, 4)} × ${n} = ${num(((q * 1e-9) / E0) * n, 4)}`] },
    ],
    typed: { unit: "N·m²/C", hint: "What is the flux through the whole surface? And why must every face get the same share?" },
    solution: ["Law 1 gives the flux through the whole closed surface: q / ε₀.", `${q} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((q * 1e-9) / E0, 4)}.`, `The charge is in the middle and all ${n} faces are alike, so no face can get more than another.`, `So each one gets ${num((q * 1e-9) / E0, 4)} / ${n} = ${num(value, 4)}.`],
    sense: "Adding up the slanted arrows over one face would be hard work. Symmetry does it in one line.",
    proof: n === 6
      ? () => area((x) => area((y) => (K * q * 1e-9 * 0.5) / (x * x + y * y + 0.25) ** 1.5, -0.5, 0.5, 60), -0.5, 0.5, 60)
      : () => { const d = 1 / Math.sqrt(3); let sum = 0; const N = 60; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = (i + 0.5) / N, v = ((j + 0.5) / N) * (1 - u), w = 1 - u - v, da = ((1 - u) / (N * N)) * Math.sqrt(3); sum += (K * q * 1e-9 * d * da) / (u * u + v * v + w * w) ** 1.5; } return sum; },
  };
}

const boxStories = fromCases({
  1: [],
  2: [
    (r) => {
      const [where, wall] = r.pick([["Its south pole nearly touches the left wall", "left"], ["Its north pole nearly touches the top", "upper"], ["It lies close to one corner", "nearest"], ["It's cut in half, and the two halves lie at opposite ends", "left"]] as const), thing = r.pick(["wooden box", "cardboard box", "plastic crate"]);
      return {
        question: `A closed ${thing} holds a strong bar magnet. ${where}. How large is the flux of B out of the whole box?`,
        right: ["Zero", "By law 3, as much B comes in as goes out, wherever the magnet lies, whole or in pieces."],
        wrong: [[`Not zero, because the field through the ${wall} wall is the strongest`, "That's one wall. Together, the others carry exactly as much the other way.", "only-a-part"], ["Zero only if the magnet lies in the middle and has both poles", "A magnet always has both poles, and so does each half of a cut one. And it doesn't matter where it lies.", "only-a-part"]],
        solution: ["Law 3: the flux of B out of any closed surface is zero.", "Magnetic field lines have no ends. They leave the magnet on one side, come back on the other and run on inside it.", "Every line that leaves the box somewhere has to come back in somewhere else.", "So moving or cutting the magnet changes what each wall gets, but never the total."],
        sense: "If the flux weren't zero, the box would hold a lone magnetic pole. People have looked for one everywhere and never found it.",
        because: "Cut a magnet as small as you like, and each piece still has two poles. If you could get a lone pole, this is where it would have turned up.",
      };
    },
    (r) => {
      const [near, far] = r.pick([["Close to its left wall, but outside, sits a strong plus charge", "Inside there is nothing but air"], ["Two large minus charges stand right beside it", "The box itself is empty"], ["It hangs between two charged metal plates", "Inside there is nothing but air"]] as const);
      return {
        question: `A closed cardboard box has no charge in it. ${near}. ${far}. What is the flux of E out of the box?`,
        right: ["Zero, even though there's a field inside", "Whatever enters on one side leaves on another. Law 1 only counts charge inside."],
        wrong: [["Not zero, because a strong field goes through its walls", "It does go through, in and out again. When you add up all the walls, the two cancel.", "only-a-part"], ["Zero, because the field can't get into the box", "It can, because cardboard doesn't stop it. Zero total flux doesn't mean zero field.", "two-questions-as-one"]],
        solution: ["Law 1: the flux out of a closed surface is the charge inside divided by ε₀.", "There's no charge inside, so the flux is zero.", "That says nothing about the field itself, which goes in through some walls and comes out through others."],
        sense: "It's like a net in a river. Water rushes through it all the time, but the amount inside the net never changes.",
        because: "With charges at rest, lines of E only start on plus and end on minus. There's no charge inside the box, so each line that comes in has to go out again.",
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
      question: `A loop of wire surrounds ${A} m². A magnetic field goes straight through it. ${off ? `It's ${B} tesla strong and is switched off evenly in ${t} seconds` : `It grows evenly from zero to ${B} tesla in ${t} seconds`}. How large is the circulation of E around the loop, in volts, leaving out the sign?`,
      right: { value: V, why: `The flux changes by ${B} × ${A} = ${num(B * A)}, and ${num(B * A)} / ${t} = ${num(V)} V.` },
      wrong: [
        { value: B * A, why: "That's the flux. What counts is how much it changes each second, so divide by the time.", mistake: "stopped-early", work: [`${B} × ${A} = ${num(B * A)}`] },
        { value: B / t, why: "That's how fast the field changes. The flux also depends on the area of the loop, so that has to go in too.", mistake: "only-a-part", work: [`${B} / ${t} = ${num(B / t)}`] },
        { value: B * A * t, why: "You multiplied by the time. But a slower change has to give a smaller voltage.", mistake: "upside-down", work: [`${B} × ${A} × ${t} = ${num(B * A * t)}`] },
      ],
      typed: { unit: "V", hint: "Find the flux first, field times area. Then ask how much it changes each second." },
      solution: [`${off ? "At the start" : "At the end"} the flux of B through the loop is ${B} × ${A} = ${num(B * A)}, and ${off ? "at the end" : "at the start"} it's zero.`, `That change takes ${t} seconds: ${num(B * A)} / ${t} = ${num(V)}.`, `By law 2, that's the circulation of E: ${num(V)} V.`],
      sense: `That's the work done on one coulomb carried once around. With ${V < 0.3 ? "a hundred turns of wire you'd get a hundred times as much" : "a second turn of wire you'd get twice as much"}.`,
      proof: () => slope((s) => (off ? B * (1 - s / t) : (B * s) / t) * A, t / 2) * (off ? -1 : 1),
    };
  }
  if (level === 2) {
    const B1 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), B2 = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.9, 1.2]), cm2 = r.pick([10, 20, 40, 50, 80, 100]), A = cm2 / 1e4, N = r.pick([10, 20, 50, 100, 200, 500]), t = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), dB = Math.abs(B2 - B1), V = (N * dB * A) / t;
    if (dB < 0.05 || V < 0.005 || V > 60) return null;
    return {
      question: `A coil has ${N} turns of ${cm2} cm² each. The magnetic field straight through it changes evenly from ${B1} to ${B2} tesla in ${t} seconds. How large is the voltage between the ends of the coil, leaving out the sign?`,
      right: { value: V, why: `One turn gives (${num(Math.max(B1, B2))} − ${num(Math.min(B1, B2))}) × ${A} / ${t} = ${num(V / N)} V, and ${N} turns add up to ${num(V)} V.` },
      wrong: [
        { value: V / N, why: `That's the voltage of a single turn. The ${N} turns are connected one after the other, so their voltages add.`, mistake: "only-a-part", work: [`${num(dB)} × ${A} / ${t} = ${num(V / N)} V`] },
        { value: (N * B2 * A) / t, why: `You used the field at the end. But there was already a field of ${B1} tesla, and only the change counts.`, mistake: "field-for-change", work: [`${N} × ${B2} × ${A} / ${t} = ${num((N * B2 * A) / t)} V`] },
        { value: V * 1e4, why: `You used ${cm2} cm² as if that were square meters. A square meter has 10,000 square centimeters.`, mistake: "units-slip", work: [`${cm2} instead of ${A}`] },
        { value: N * dB * A, why: "That's the change in flux through all the turns. Divide it by the time.", mistake: "stopped-early", work: [`${N} × ${num(dB)} × ${A} = ${num(N * dB * A)}`] },
      ],
      typed: { unit: "V", hint: "Only the change in the field counts. Convert cm² to m², and don't forget all the turns." },
      solution: [`Convert the area: ${cm2} cm² = ${A} m².`, `The field changes by ${num(dB)} tesla, so the flux through one turn changes by ${num(dB)} × ${A} = ${num(dB * A)}.`, `Each second, that's ${num(dB * A)} / ${t} = ${num(V / N)}, so one turn gives ${num(V / N)} V.`, `${N} turns in a row give ${N} × ${num(V / N)} = ${num(V)} V.`],
      sense: "It doesn't matter how strong the field was at the start or the end, only how much it changed. A field a hundred times stronger that stays the same gives you nothing.",
      proof: () => { let sum = 0; const flux = (s: number) => (B1 + ((B2 - B1) * s) / t) * A; for (let i = 0; i < N; i++) sum += (flux(t) - flux(0)) / t; return Math.abs(sum); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([0.5, 1, 2, 3, 4, 5, 10]), cm = r.pick([10, 20, 30, 40, 50]), B = r.pick([0.1, 0.2, 0.5, 0.8, 1, 1.5]), l = cm / 100, V = B * l * v;
    return {
      question: `A square wire loop with sides of ${cm} cm is pushed at ${v} m/s straight into the gap of a big magnet with ${B} tesla. While only its front part is in the field, how large is the voltage around the loop?`,
      right: { value: V, why: `Each second, the field covers ${l} × ${v} = ${num(l * v)} m² more of the loop. Times ${B} tesla, that's ${num(V)} V.` },
      wrong: [
        { value: B * l * l, why: "That's the flux once the whole loop is inside. What you need is how fast the flux grows on the way in.", mistake: "field-for-change", work: [`${B} × ${l}² = ${num(B * l * l)}`] },
        { value: B * l * l * v, why: "You multiplied the whole area by the speed. The new area in one second is the width of the loop times the distance it moves.", mistake: "upside-down", work: [`${B} × ${l}² × ${v} = ${num(B * l * l * v)}`] },
        { value: V * 100, why: "You used the centimeters as if they were meters.", mistake: "units-slip", work: [`${B} × ${cm} × ${v} = ${num(V * 100)}`] },
      ],
      typed: { unit: "V", hint: "How much more of the loop is inside the field after one second?" },
      solution: ["The field stays the same, but the flux grows, because more and more of the loop is inside.", `In one second it moves ${v} m, which adds ${l} × ${v} = ${num(l * v)} m².`, `The flux grows by ${B} × ${num(l * v)} = ${num(V)} each second, so the voltage is ${num(V)} V.`],
      sense: "Once the whole loop is inside, the flux stops changing and the voltage is gone, even though the loop is still moving through a strong field.",
      proof: () => slope((time) => B * l * Math.min(l, v * time), l / (2 * v)),
    };
  }
  if (kind === 1) {
    const cm2 = r.pick([20, 50, 100, 200, 300]), A = cm2 / 1e4, B = r.pick([0.1, 0.2, 0.3, 0.5]), N = r.pick([50, 100, 200, 400]), turns = r.pick([5, 10, 25, 50]), quarter = 1 / turns / 4, V = (N * B * A) / quarter;
    if (V > 400 || V < 0.2) return null;
    return {
      question: `The coil of a small generator has ${N} turns of ${cm2} cm² each and spins ${turns} times a second in a field of ${B} tesla. In a quarter of a rotation it goes from facing straight into the field to edge-on. How large is the average voltage during that time?`,
      right: { value: V, why: `In 1 / ${4 * turns} = ${num(quarter)} s, the flux through each turn drops from ${num(B * A)} to zero: ${N} × ${num(B * A)} / ${under(quarter)} = ${num(V)} V.` },
      wrong: [
        { value: V / 4, why: `You divided by the time of a whole rotation. A quarter of one takes only ${num(quarter)} s.`, mistake: "only-a-part", work: [`${N} × ${num(B * A)} / ${under(1 / turns)} = ${num(V / 4)}`] },
        { value: V / N, why: `That's the voltage of one turn of wire. There are ${N} in a row.`, mistake: "only-a-part", work: [`${num(B * A)} / ${under(quarter)} = ${num(V / N)}`] },
        { value: N * B * A, why: "That's the flux through all the turns together. What counts is how fast it disappears.", mistake: "field-for-change", work: [`${N} × ${B} × ${A} = ${num(N * B * A)}`] },
      ],
      typed: { unit: "V", hint: "What is the flux at the start of the quarter rotation, and what is it at the end? How long does that take?" },
      solution: [`Facing the field, the flux through one turn is ${B} × ${A} = ${num(B * A)}. Edge-on it's zero.`, `A whole rotation takes 1 / ${turns} s, so a quarter takes ${num(quarter)} s.`, `So on average the flux drops by ${num(B * A)} / ${under(quarter)} = ${num(B * A / quarter)} each second, and that's the voltage of one turn.`, `${N} turns give ${N} × ${num(B * A / quarter)} = ${num(V)} V.`],
      sense: "The field itself never changes here. It's enough that the loop turns away from it, and that's how nearly all power plants make electricity.",
      proof: () => (area((s) => N * B * A * 2 * Math.PI * turns * Math.sin(2 * Math.PI * turns * s), 0, quarter)) / quarter,
    };
  }
  const I = r.pick([0.5, 1, 2, 3, 5]), cm = r.pick([5, 10, 15, 20]), side = cm / 100, rate = I / (E0 * side * side);
  return {
    question: `A current of ${I} A runs onto a square metal plate with sides of ${cm} cm. There's a second plate across a narrow gap, and the electric field between them grows. How fast does it grow, in millions of millions (10¹²) of N/C each second? By law 4, the flux of E in the gap has to grow at a rate equal to the current divided by ε₀ = 8.85 × 10⁻¹².`,
    right: { value: rate / 1e12, why: `The flux grows by ${I} / ε₀ = ${num(I / E0)} each second. Spread over ${num(side * side)} m², that's ${num(rate)} N/C each second.` },
    wrong: [
      { value: I / E0 / 1e12, why: "That's how fast the flux grows. The field is the flux per square meter.", mistake: "stopped-early", work: [`${I} / (8.85 × 10⁻¹²) = ${num(I / E0)}`] },
      { value: ((I / E0) * side * side) / 1e12, why: "You multiplied by the area. On a larger plate the same charge is spread thinner, so the field grows more slowly.", mistake: "upside-down", work: [`${num(I / E0)} × ${num(side * side)} = ${num((I / E0) * side * side)}`] },
      { value: rate / 1e16, why: `You have to convert the ${cm} cm to meters before you square it.`, mistake: "units-slip", work: [`${cm} × ${cm} = ${cm * cm}`] },
    ],
    typed: { unit: "× 10¹² N/C per second", hint: "The flux in the gap is the charge on the plate over ε₀. How much does that charge grow each second?" },
    solution: [`Each second, ${I} C more lands on the plate, because that's what ${I} A means.`, `By law 1, the flux of E in the gap is the charge over ε₀, so it grows by ${I} / (8.85 × 10⁻¹²) = ${num(I / E0)} each second.`, `The field is the flux divided by the area of ${side} × ${side} = ${num(side * side)} m²: ${num(rate)} N/C each second.`],
    sense: `Air sparks at about 3 million N/C, so with air in the gap this can only go on for about ${num(round(3e12 / rate, 2))} millionths of a second. But in that short time, the changing field makes the same B around the gap as the current makes around the wire. That's Maxwell's missing piece.`,
    proof: () => slope((t) => (4 * Math.PI * K * I * t) / (side * side), 1) / 1e12,
  };
}

const changeStories = fromCases({
  1: [
    (r) => {
      const [strong, weak] = r.pick([["a strong magnet that has been lying in the coil for an hour", "a weak magnet that's just being pulled out"], ["a huge steady field of 5 tesla through the loop", "a field of 0.01 tesla that's being switched off"], ["a coil lying still in the strong, steady field of a hospital scanner", "the same coil while it's being carried out of the scanner"]] as const);
      return {
        question: `Compare two cases: ${strong}, and ${weak}. In which one is there a voltage around the wire?`,
        right: ["Only in the second", "Only a changing flux makes E go around. A steady one gives nothing, however large it is."],
        wrong: [["In both, but more in the first", "The first case has more field, but the law doesn't ask about that. It only asks how fast the flux is changing.", "field-for-change"], ["Only in the first", "It's true that the field in the second case is getting weaker. But that means the flux is changing, and that's what counts.", "field-for-change"]],
        solution: ["Law 2 says that the circulation of E depends on how fast the flux of B changes.", "In the first case the flux is always the same, so its rate of change is zero, and so is the voltage.", "In the second case the flux is shrinking, and as long as it does, there's a voltage."],
        sense: "If steady magnets made currents, a magnet in a drawer could light a lamp for years for free.",
        because: "Energy has to come from somewhere. In the second case, someone moves or switches something and supplies it. In the first case, nobody does anything.",
      };
    },
  ],
  2: [
    (r) => {
      const grows = r.chance(0.5), up = r.chance(0.5), plusWay = grows ? -1 : 1, seen = up ? plusWay : -plusWay, name = (s: number) => (s > 0 ? "Counterclockwise" : "Clockwise");
      return {
        question: `A magnetic field points straight ${up ? "up" : "down"} through a flat loop on the table, and it's getting ${grows ? "stronger" : "weaker"}. Seen from above, which way around the loop does E push plus charges?`,
        right: [name(seen), `With your thumb ${up ? "up" : "down"}, ${up ? "counterclockwise" : "clockwise"} counts as positive. ${grows ? "The flux grows, and the minus in the law reverses that." : "The flux shrinks, so its rate is negative, and the minus in the law makes it positive again."}`],
        wrong: [[name(-seen), "A minus sign got lost. The law has one, and a field that gets weaker brings in a second.", "forgot-minus"], ["Neither way, because E points along the field", "E doesn't follow B here. It goes around it in circles, like water around a drain.", "like-electric"]],
        solution: [`Point your right thumb along B, ${up ? "up" : "down"}. Your fingers curl ${up ? "counterclockwise" : "clockwise"}, seen from above. Call that way positive.`, `The flux ${grows ? "grows, so its rate of change is positive" : "shrinks, so its rate of change is negative"}.`, `Law 2 has a minus sign, so the circulation is ${grows ? "negative" : "positive"}.`, `So E pushes ${name(seen).toLowerCase()}.`],
        sense: `The current this drives makes a field of its own, which points ${grows ? "against the growing one" : "the same way as the fading one"}. It always works against the change.`,
        because: `If the current helped the change instead, a tiny start would grow without end, and you'd get energy from nothing. So it has to ${grows ? "hold back a field that grows" : "hold on to a field that fades"}.`,
      };
    },
  ],
  3: [],
});

/** How small is the magnetic part of the force between two charges that fly side by side? */
function crumb(r: Random): Made {
  const [what, v, note] = r.pick([["the electrons that drift through a copper wire", r.pick([5e-5, 1e-4, 2e-4, 2.5e-4]), "We only notice this crumb because plus and minus cancel so perfectly in the wire. It still runs every electric motor."], ["two protons in the beam of a small accelerator", r.pick([4e6, 6e6, 9e6, 1.5e7]), "The magnetic pull is there, but it's still tiny."], ["two electrons in an old television tube", r.pick([6e7, 7.5e7, 9e7]), "At speeds like this, you can't ignore the magnetic part anymore."], ["two electrons in an electron microscope", r.pick([1.5e8, 1.8e8, 2.1e8]), "Here the pull takes back a good part of the push. Close to the speed of light, almost none of the push would be left."], ["two protons in the wind from the Sun", r.pick([3.5e5, 4.5e5, 6e5]), "You'd never notice it next to the electric push."]] as const), value = (v / C) ** 2;
  return {
    question: `Two equal charges fly side by side at the same speed. You see an electric push and a magnetic pull, and the pull is v² / c² times the push. For ${what}, the speed is ${num(v)} m/s. What fraction of the push is the pull? Take c = 3 × 10⁸ m/s.`,
    right: { text: num(value), value, why: `v / c = ${num(v / C)}, and its square is ${num(value)}.` },
    wrong: [
      { text: num(v / C), value: v / C, why: "The square is missing. The speed goes in once to make B and once more to feel it, so it comes in twice.", mistake: "stopped-early", work: [`${num(v)} / (3 × 10⁸) = ${num(v / C)}`] },
      { text: num((C / v) ** 2), value: (C / v) ** 2, why: "The fraction is upside down. The magnetic part is the small one, so the answer has to be below 1.", mistake: "upside-down", work: [`(3 × 10⁸ / ${under(v)})² = ${num((C / v) ** 2)}`] },
      { text: num(value * 10), value: value * 10, why: "One power of ten slipped away. When you square a power of ten, its exponent doubles.", mistake: "units-slip" },
    ],
    solution: [`v / c = ${num(v)} / (3 × 10⁸) = ${num(v / C)}.`, `Squared, that's ${num(value)}.`, `So the magnetic pull is ${num(value)} times the electric push.`],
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
      const [thing, place, someone, them] = r.pick([["a charged balloon", "lies on a table", "a friend", "your friend"], ["a charged ball", "rests on a glass stand", "a cyclist", "the cyclist"], ["a rubbed comb", "lies on a bench", "someone in a train", "that person"]] as const), charge = `${thing} that ${place}`, ask = r.int(0, 2), who = r.pick(PEOPLE);
      const [q, right, why, w1, y1] = ([
        [`You stand beside ${charge}. ${capital(someone)} moves past at a steady speed. What does ${them} find around the charge?`, "An electric and a magnetic field", "For someone moving past, the charge is in motion, and a charge in motion is a current.", "Only an electric field, just like you", "For you the charge is at rest. For someone moving past, it's moving, and moving charges have B around them."],
        [`You stand beside ${charge}, and so does ${who}. Nobody moves. What do the two of you find around the charge?`, "Only an electric field", "The charge is at rest for both of you. Without motion there's no current, so there's no B.", "An electric and a magnetic field, since there's a charge", "A charge at rest only makes E. To have a B, it would have to be moving for you."],
        [`${capital(thing)} is carried past you in a van, and ${who} sits beside it. What does ${who} find around the charge?`, "Only an electric field", `For ${who} the charge isn't moving. It rides along.`, "An electric and a magnetic field, because the charge is moving", `It's moving for you on the road. For ${who} in the van it's at rest, so there's no B.`],
      ] as const)[ask];
      return {
        question: q, right: [right, why], wrong: [[w1, y1, "same-for-all"], ["No field at all", "The charge pushes on other charges no matter who's looking. So everyone finds at least an electric field.", "same-for-all"]],
        solution: ["Say who's looking, and ask how the charge moves for that person.", ask === 0 ? "For someone moving past, the charge moves the other way." : "For this person, the charge is at rest.", ask === 0 ? "A moving charge is a current, and B goes around every current. E is there as well." : "A charge at rest has E around it and no B."],
        sense: "The mixture of E and B depends on who's looking. What the charges end up doing doesn't.",
        because: "Test it by putting a second charge of the same kind at rest beside the first. Everyone has to agree that the two fly apart. They can still explain the push differently, with E alone or with E and B.",
      };
    },
    (r) => {
      const [doer, sees] = r.pick([["A strong current in a thick cable turns a compass needle", "the cable"], ["A magnet pulls on a wire with a current, and the wire jumps", "the magnet"], ["A coil with a current turns a small magnet beside it", "the coil"], ["A big magnet pushes a thin foil with a current to the side", "the big magnet"]] as const);
      return {
        question: `${doer}. What happens to ${sees} itself?`,
        right: ["It's pushed back just as hard", "Every push has a partner, just as strong and in the opposite direction. Otherwise momentum would come from nowhere."],
        wrong: [["Nothing, because it's doing the pushing", "Whatever pushes gets pushed back. If it's heavy or fixed in place, you just don't see it.", "one-way-push"], ["It's pushed back, but more weakly, since it's larger", "The two pushes are equal. The larger one just gains less speed from the same push.", "one-way-push"]],
        solution: ["The two act on each other through their fields, and each one sits in the other's field.", "If only one of them were pushed, the total momentum would change by itself.", `So ${sees} gets the same push, in the opposite direction.`],
        sense: "You can feel this in an electric motor. Hold the shaft still, and the housing tries to turn the other way.",
        because: "Hang both of them on threads, and both swing out. The light one moves more, but only because it's light.",
      };
    },
  ],
  2: [
    (r) => {
      const same = r.chance(0.5), [a, b] = r.pick([["Two strips of foil hang close side by side", "strip"], ["Two long wires run side by side", "wire"], ["Two flexible cables lie next to each other on a smooth floor", "cable"]] as const), I = r.pick([5, 10, 20, 50]);
      return {
        question: `${a}. A current of ${I} A runs through each, ${same ? "both in the same direction" : "in opposite directions"}. There's no magnet nearby. What do they do?`,
        right: [same ? "They pull each other closer" : "They push each other apart", `Each one lies in the other's magnetic field. Currents ${same ? "in the same direction attract" : "in opposite directions repel"}.`],
        wrong: [[same ? "They push each other apart" : "They pull each other closer", `${same ? "Charges of the same kind" : "Charges of opposite kinds"} do that when they're at rest. For currents it's the other way around: the same direction attracts, and opposite directions repel.`, "current-means-charged"], ["They do nothing to each other", "It's true that each one is neutral. But the moving charges in one make a field, and the moving charges in the other feel it. You don't need a magnet.", "current-means-charged"]],
        solution: ["The current in the first one makes a magnetic field that goes around it (law 4).", `The charges in the second ${b} move through this field, so they're pushed sideways: q v × B.`, `Use your right hand twice, once for B and once for the push. For currents ${same ? "in the same direction, the push points toward the other" : "in opposite directions, the push points away from the other"}.`, "The other one gets the same push back."],
        sense: "In a coil, all the turns carry the current the same way, so they press together. In very strong magnets this force can crush the wire.",
        because: "Two like charges flying side by side feel a magnetic pull on top of their electric push. In a wire, the atoms cancel the push, and the pull is left. Reverse one of the motions, and the pull becomes a push.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["A magnet is pushed toward a coil that rests on the table", "The coil is pushed toward the magnet, which stays at rest"], ["A magnet falls through a copper ring", "The ring is thrown upward past the magnet at the same speed"]] as const);
      return {
        question: `Case one: ${first.charAt(0).toLowerCase()}${first.slice(1)}. Case two: ${second.charAt(0).toLowerCase()}${second.slice(1)}. The two approach each other at the same speed in both cases. How do the currents compare?`,
        right: ["Both cases give the same current", "Only their motion relative to each other counts. It can't matter which one we say is at rest."],
        wrong: [["Only case one gives a current", "It's true that no E goes around in case two. But the charges in the wire are moving through B, so v × B pushes them. That's a different explanation for the same current.", "same-for-all"], ["Case two gives the weaker current", "Then you could find out which one is really at rest, and no experiment has ever been able to do that.", "same-for-all"]],
        solution: ["Case one: the magnet moves, so the field at the wire changes. That makes E go around, and E drives the charges.", "Case two: the magnet and its field stay put, but the charges in the wire move through B and get pushed.", "Someone riding along with the magnet sees case one as case two, and both have to find the same current.", "So these are two descriptions of the same thing."],
        sense: "Einstein opened his first paper on relativity, in 1905, with exactly this puzzle.",
        because: "In both cases the flux through the wire grows by the same amount in the same time, and that's all the law for the voltage asks about.",
      };
    },
    (r) => {
      const battery = r.chance(0.6), magnet = !battery || r.chance(0.5), both = battery && magnet, [way, other] = r.pick([["out of the gap", "deeper into the gap"], ["deeper into the gap", "out of the gap"]] as const);
      const done = both ? "the battery and the magnet are both turned around" : battery ? "the battery is turned around, so the current runs the other way" : "the magnet is turned around, so its poles change places";
      return {
        question: `A strip of foil hangs between the poles of a magnet. When a battery sends a current through it, it jumps ${way}. Now ${done}, and the current is switched on again. What does the foil do?`,
        right: [`It jumps ${both ? way : other}, just as strongly`, both ? "The push depends on v and on B. Both are reversed, and the two reversals cancel." : "The push depends on v and on B. One of them is reversed, so the push is reversed too."],
        wrong: [[`It jumps ${both ? other : way}, just as strongly`, both ? "That's what one reversal would do. Here both the current and the field are reversed." : "The strength is the same, but the direction isn't, because one of the two arrows in v × B is reversed.", "forgot-minus"], ["It swings over to the nearer pole and stays there", "Foil isn't iron, so no pole pulls on it. The push is at right angles to the field, and the field runs from pole to pole.", "like-electric"]],
        solution: ["The electrons in the foil move across the field, so each one is pushed by q v × B, and they drag the foil along.", `${both ? "Turning the battery reverses v, and turning the magnet reverses B" : battery ? "Turning the battery reverses v" : "Turning the magnet reverses B"}.`, both ? "Two reversals in a product cancel." : "One reversal in a product reverses the push.", `So the foil jumps ${both ? way : other}.`],
        sense: "A motor uses this. The current in its coil is reversed every half turn, so that the push always helps it along.",
        because: both ? "Imagine giving the whole setup half a turn around the line the foil jumps along. Now the current runs the other way and the poles have changed places, but the jump still points the same way. And turning everything together can't change what happens." : "The push has to be at right angles to the current and to the field, so there are only two possible ways: out or in. If the reversed setup gave the same one, the push wouldn't depend on the direction of the current or the field at all.",
      };
    },
    (r) => {
      const [charge, where] = r.pick([["a charged ball", "on a post beside the road"], ["a charged balloon", "tied to a fence"], ["a charged oil drop", "floating at rest in the air"]] as const);
      return {
        question: `At the same speed, two cyclists pass ${charge} ${where}, one riding north and one riding south. You stand beside it. What do the three of you find?`,
        right: ["You find only E. The cyclists find E and opposite B", "For one cyclist the charge moves south, and for the other it moves north. Opposite currents have opposite B."],
        wrong: [["All three find E and the same B", "For you the charge is at rest, so there's no B. And for the two cyclists it moves in opposite directions.", "same-for-all"], ["All three find only E, because the charge doesn't move", "It doesn't move for you. But it runs past each cyclist, and that's a current.", "same-for-all"]],
        solution: ["For each person, ask how the charge moves.", "For you it's at rest, so there's E and no B.", "For the cyclist riding north, the charge moves south, and for the other one it moves north. Each of them finds a current, with B around it.", "The two currents run in opposite directions, so B at any place is opposite too."],
        sense: "At the speed of a bicycle, this B is far too weak to measure. For particles near the speed of light, its push rivals that of E.",
        because: "Turn the whole scene half a turn around a vertical line through the charge, and one cyclist becomes the other. Just above the charge, B points sideways, so the half turn reverses it.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), obj = r.pick(["charged balls", "protons", "charged drops"]);
      return {
        question: `Two equal ${obj} fly past you side by side. You say that they repel electrically, and that as two parallel currents they also attract a little. ${who} flies along with them and sees them at rest. What does ${who} say?`,
        right: ["There's only an electric push, and we're still both right", `For ${who} nothing is moving, so there's no B. You still agree on where they end up, once you allow for how motion changes clocks and lengths.`],
        wrong: [["There's a magnetic pull too, since a force can't depend on who's looking", "How it splits into electric and magnetic does depend on that. For someone flying along, the charges aren't moving.", "same-for-all"], [`They must drift apart faster for ${who}, so one of us is wrong`, `They do drift apart a little faster on ${who}'s clock. But that clock and yours run differently, by exactly that amount.`, "same-for-all"]],
        solution: [`${who} sees two charges at rest. There's E and no B, so there's only the electric push.`, "You see two moving charges. Each one makes a B and moves through the other's. That gives a small pull, v² / c² times the push.", "So for you they drift apart a little more slowly.", "But moving clocks run slow by exactly that amount, so both descriptions lead to the same events."],
        sense: "E and B are two sides of one thing. How it splits depends on how you're moving, the way a stick's shadow depends on where you hold the lamp.",
        because: `Suppose the two charges hit two bells. Whether a bell rings is a plain fact, so you and ${who} have to agree on it. Both stories must lead to the same ending.`,
      };
    },
    (r) => {
      const mm = r.pick([0.05, 0.1, 0.2]);
      return {
        question: `In a copper wire, the electrons drift at only ${mm} mm per second. The magnetic pull between two such wires is an unbelievably small fraction of the electric push between their electrons. How can we notice it at all?`,
        right: ["The plus charge of the atoms cancels the electric push", "The wire as a whole is neutral. So the tiny magnetic part is all that's left, and an enormous number of electrons add to it."],
        wrong: [["The electrons get much faster in a strong current", "Even in a strong current they crawl along. It's strong because there are so many of them.", "current-means-charged"], ["The wire carries extra electrons, and they add to the pull", "It doesn't carry extra ones. If it did, their electric push would drown out the pull at once.", "current-means-charged"]],
        solution: ["The magnetic part is about v² / c² times the electric part. For such a slow drift, that's a decimal with about 25 zeros after the point.", "But the plus charge of the atoms cancels the electric part.", "It can't cancel the magnetic part, because the plus charges stand still.", "What's left is that crumb, times an enormous number of electrons. That's enough to run a train."],
        sense: "If plus and minus were out of balance by even a tiny fraction, the electric force would be far larger.",
        because: "Two beams of electrons in empty space, with no atoms around, do push each other apart. In two wires the same electrons give you a pull. The atoms make the difference.",
      };
    },
    (r) => {
      const [cut, more] = r.pick([["A bar magnet has no battery and no wire", "a bar magnet"], ["A fridge magnet lies in a drawer for years", "the fridge magnet"], ["A compass needle is a magnet without any current from outside", "the needle"]] as const);
      return {
        question: `By law 4, a steady B goes around currents. ${cut}. Where does the field of ${more} come from?`,
        right: ["From the lined-up spins of its electrons", "Each electron is a tiny magnet because of its spin. In most materials they point every way and cancel. In a magnet, huge numbers line up and add."],
        wrong: [["From magnetic charge sitting at its two ends", "Cut it, and each half has two poles again. Nobody has ever found a lone pole.", "like-electric"], ["From electric charge that was rubbed onto it", "A charge at rest gives an electric field and no B. And a magnet doesn't pick up bits of paper.", "current-means-charged"]],
        solution: ["Look for something inside that acts like a current that never stops.", "Every electron has a property called spin, which makes it a tiny magnet.", "In iron, neighbors like to line up, and large groups of them point the same way.", "Together, they act like one coil around the whole bar."],
        sense: "Heat the magnet until it glows, and the order is lost. Once it has cooled down far from other magnets, it hardly pulls at all.",
        because: "A coil of the same shape with a steady current gives the same field outside, in every detail. So something in the bar must act like a current going around.",
      };
    },
  ],
});

/** Radar: the time of an echo tells how far away something is. */
function echoDistance(r: Random): Made {
  const [thing, wait, unit, per] = r.pick([["the Moon", [2.5, 2.6, 2.7], "seconds", 1], ["the planet Venus", [280, 400, 600], "seconds", 1], ["an asteroid passing the Earth", [4, 12, 20, 30], "seconds", 1], ["an airplane", [80, 120, 200, 300], "millionths of a second", 1e-6], ["a ship on the horizon", [100, 130, 160], "millionths of a second", 1e-6], ["a rain cloud", [150, 400, 600, 900], "millionths of a second", 1e-6]] as const);
  const n = r.pick(wait), t = n * per, km = (C * t) / 2 / 1000, big = km >= 1e5, out = big ? 1e6 : 1, unitOut = big ? "million km" : "km", say = (x: number) => `${num(x / out)} ${unitOut}`;
  return {
    question: `A radar sends a short radio pulse to ${thing}. The echo comes back after ${num(n)} ${unit}. Radio waves travel at 3 × 10⁸ m/s, which is 300,000 km/s. How far away is it, in ${big ? "millions of kilometers" : "kilometers"}?`,
    right: { value: km / out, why: `In that time the pulse travels 300,000 × ${num(t)} = ${num(2 * km)} km, there and back. Half of that is the distance: ${say(km)}.` },
    wrong: [
      { value: (2 * km) / out, why: "That's the whole trip of the pulse, there and back. The distance is half of it.", mistake: "stopped-early", work: [`300,000 × ${num(t)} = ${num(2 * km)} km`] },
      { value: (4 * km) / out, why: "You doubled it. But the time already covers the trip there and the trip back, so the distance is half of what the pulse traveled.", mistake: "upside-down", work: [`2 × 300,000 × ${num(t)} = ${num(4 * km)} km`] },
      { value: (km / out) * 1000, why: "That's a thousand times too much. With the speed in meters per second you get meters, and a kilometer is 1,000 of them.", mistake: "units-slip" },
    ],
    typed: { unit: unitOut, hint: "How far does the pulse travel in that time? And what part of that is the distance?" },
    solution: [`The pulse was on its way for ${num(n)} ${unit}${per === 1 ? "" : `, or ${num(t)} s`}.`, `In that time it traveled 300,000 × ${num(t)} = ${num(2 * km)} km.`, `That's there and back, so the distance is ${num(2 * km)} / 2 = ${num(km)} km${big ? `, or ${say(km)}` : ""}.`],
    sense: thing === "the Moon" ? "That fits, because the Moon is between 0.36 and 0.41 million km away. With flashes of laser light, this distance has been measured to within a few millimeters." : "The pulse needs no wire and no air. Its fields keep making each other all the way there and back, always at the same speed.",
    proof: () => { const step = t / 1000; let gone = 0, clock = 0; while (clock < t / 2 - step / 2) { gone += C * step; clock += step; } return gone / 1000 / out; },
  };
}

/** Fields take their time: what arrives now has left long ago. */
function onTheWay(r: Random, level: 1 | 2 | 3): Made {
  if (level === 2 && r.chance(0.5)) return echoDistance(r);
  if (level < 3) {
    const [from, to, d, unit, per] = r.pick([["the Moon", "the Earth", 3.84e8, "seconds", 1], ["the Sun", "the Earth", 1.5e11, "minutes", 60], ["Mars, when it's close,", "the Earth", 6e10, "minutes", 60], ["Jupiter", "the Earth", 6.3e11, "minutes", 60], ["Saturn", "the Earth", 1.2e12, "minutes", 60], ["Neptune", "the Earth", 4.35e12, "hours", 3600], ["a TV satellite", "your roof", 3.6e7, "seconds", 1], ["a radio tower 60 km away", "your radio", 6e4, "millionths of a second", 1e-6], ["the space probe Voyager 1", "the Earth", 2.5e13, "hours", 3600]] as const), back = level === 2, t = (d * (back ? 2 : 1)) / C / per;
    return {
      question: back ? `You send a radio wave to ${from} and wait for the echo, or for an answer that's sent back right away. The distance is ${num(d)} m, and radio waves travel at 3 × 10⁸ m/s. How long do you wait, in ${unit}?` : `A signal leaves ${from} and travels to ${to}, ${num(d)} m through ${d > 1e6 ? "empty space" : "the air"}, at 3 × 10⁸ m/s. How long does it take, in ${unit}?`,
      right: { value: t, why: `${back ? "There and back, that's 2 × " : ""}${num(d)} m / (3 × 10⁸ m/s) = ${num(t * per)} seconds${per === 1 ? "" : `, or ${num(t)} ${unit}`}.` },
      wrong: [
        ...(back ? [{ value: t / 2, why: "That's only the way there. The answer has to come back too.", mistake: "only-a-part", work: [`${num(d)} / (3 × 10⁸) = ${num((t / 2) * per)} s`] }] : []),
        ...(per === 1 ? [] : [{ value: t * per, why: `That's in seconds. The question asks for ${unit}.`, mistake: "units-slip", work: [`${num(t * per)} s`] }]),
        { value: 1 / t, why: "The fraction is upside down. A longer distance has to take longer.", mistake: "upside-down" },
        { value: t * 10, why: "One power of ten slipped away. When you divide powers of ten, you subtract the exponents.", mistake: "units-slip" },
      ],
      typed: { unit, hint: `Distance divided by speed.${back ? " Remember the way back." : ""}${per === 1 ? "" : ` Then turn the seconds into ${unit}.`}` },
      solution: [`The distance is ${back ? "there and back, 2 × " : ""}${num(d)} m${back ? ` = ${num(2 * d)} m` : ""}.`, `Time is distance divided by speed: ${num(d * (back ? 2 : 1))} / (3 × 10⁸) = ${num(t * per)} seconds.`, ...(per === 1 ? ["Along the way it needs no source and no material. Its changing B makes E, and its changing E makes B."] : [`In ${unit}, that's ${num(t)}.`])],
      sense: "So a field never tells you what's happening over there right now. It tells you what the charges were doing that long ago.",
      proof: () => { const step = d / 1000; let time = 0; for (let i = 0; i < (back ? 2000 : 1000); i++) time += step / C; return time / per; },
    };
  }
  const [name, f, u, per] = r.pick([["A radio station sends at", r.pick([88, 95, 100, 104]), "MHz", 1e6], ["A microwave oven uses waves of", 2.45, "GHz", 1e9], ["A phone talks to its cell tower at", r.pick([0.8, 1.8, 2.6, 3.5]), "GHz", 1e9], ["A small radar sends waves of", r.pick([10, 24, 77]), "GHz", 1e9], ["A transmitter for submarines works at", r.pick([15, 20, 25]), "kHz", 1e3]] as const);
  const hz = f * per, wave = C / hz, big = wave >= 1000 ? 1000 : wave >= 0.5 ? 1 : 0.01, unit = big === 1000 ? "km" : big === 1 ? "m" : "cm", quarter = r.chance(0.5), value = (quarter ? wave / 4 : wave) / big;
  return {
    question: `${name} ${f} ${u}, so its fields go through ${num(hz)} full cycles each second. ${quarter ? "At one moment, E is strongest at some place. How far ahead along the wave is the nearest place where E is zero at that same moment" : "At one moment, E is strongest at some place. How far ahead along the wave is the next place where E is just as strong and points the same way"}? The wave travels at 3 × 10⁸ m/s. Give the answer in ${unit}.`,
    right: { value, why: `During one cycle the wave travels 3 × 10⁸ / ${under(hz)} = ${num(wave)} m. ${quarter ? "From strongest to zero is a quarter of that." : "That's the distance from one crest to the next."}` },
    wrong: [
      { value: quarter ? wave / big : wave / 2 / big, why: quarter ? "That's the distance from one crest to the next. From strongest to zero is only a quarter of a cycle." : "Half a wave ahead, E is just as strong, but it points the other way.", mistake: quarter ? "stopped-early" : "forgot-minus", work: [`3 × 10⁸ / ${under(hz)} = ${num(wave)} m${quarter ? "" : `, half of it ${num(wave / 2)} m`}`] },
      { value: quarter ? wave / 2 / big : wave / 4 / big, why: quarter ? "Half a wave ahead, E is at its strongest again, but it points the other way. The zero is halfway to that place." : "A quarter of a wave ahead, E is zero.", mistake: "stopped-early" },
      { value: hz / C / big, why: "The fraction is upside down. Faster cycles have to give shorter waves.", mistake: "upside-down", work: [`${num(hz)} / (3 × 10⁸) = ${num(hz / C)}`] },
      { value: value * 10, why: "One power of ten slipped away.", mistake: "units-slip" },
    ],
    typed: { unit, hint: "How far does the wave travel while the field goes through one cycle?" },
    solution: [`One cycle takes 1 / ${under(hz)} seconds.`, `In that time the wave travels 3 × 10⁸ / ${under(hz)} = ${num(wave)} m, so its pattern repeats every ${num(wave)} m.`, quarter ? `From strongest to zero is a quarter of a cycle: ${num(wave / 4)} m${big === 1 ? "" : `, which is ${num(value)} ${unit}`}.` : `That's how far it is to the next place where E is as strong and points the same way${big === 1 ? "" : `: ${num(value)} ${unit}`}.`],
    sense: "A changing E makes B and a changing B makes E, a little farther on each time. So the whole pattern moves ahead by one wavelength in every cycle.",
    proof: () => { const E = (x: number) => Math.cos((2 * Math.PI * hz * x) / C), step = wave / 4000; let x = step; if (quarter) { while (E(x) > 0) x += step; return x / big; } while (E(x) <= E(x - step)) x += step; while (E(x + step) > E(x)) x += step; return x / big; },
  };
}

const runsOn = fromCases({
  1: [
    (r) => {
      const [what, where] = r.pick([["The light of a star", "has crossed empty space for four years"], ["A radio message", "has been on its way from a space probe for hours"], ["The flash of an exploding star", "has traveled among the stars for a thousand years"], ["The light of the Sun", "is halfway to the Earth"]] as const);
      return {
        question: `${what} ${where}, far from any charge. What keeps it going?`,
        right: ["Its changing B makes E, and its changing E makes B", "Laws 2 and 4 work in empty space too, without any charge or current. Each field keeps renewing the other."],
        wrong: [["The source, which keeps pushing it from behind", "Once a wave is on its way, it doesn't need its source anymore. The source may even have gone out by now.", "wave-needs-help"], ["A thin material in space that passes the shaking along", "People looked hard for such a material, which they called the ether. Nobody has ever found it, and the four laws don't need it.", "wave-needs-help"]],
        solution: ["Look at what's there: no charges, no currents, no material, just the fields.", "Law 2: where B changes, E goes around. Law 4: where E changes, B goes around.", "In a wave both are changing, so each one makes the other, a little farther on each time."],
        sense: "The laws also tell you how fast this goes, and it comes out as the speed of light. That's how Maxwell realized what light is.",
        because: "Take away one of the two rules, and the chain breaks, because a changing B would make an E that makes nothing more. Before Maxwell added his piece to law 4, nobody could explain a wave without charges.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, d, field] = r.pick([["the Sun suddenly went out", "8 minutes", "light"], ["a charge one light-second away were given a sudden shake", "1 second", "electric field"], ["the star Sirius exploded tonight", "almost 9 years", "light"]] as const);
      return {
        question: `Suppose ${event}. When would the ${field} here change?`,
        right: [`After ${d}, when the news gets here`, `Until then, everything here stays the same. The fields here depend only on what the fields close by were doing a moment ago, so the news has to travel the whole way at the speed of light.`],
        wrong: [["At once, since the field belongs to its source", "The field along the way exists on its own, and nothing there has changed yet.", "wave-needs-help"], ["At once, but weaker because of the distance", "It's true that distance makes it weaker. But distance also makes it late.", "only-a-part"]],
        solution: ["What happens at one place depends only on the fields there and right next to it.", "A change spreads from neighbor to neighbor, at the speed of light.", `For this distance, that takes ${d}.`, "So what we receive now was sent that long ago."],
        sense: "That's why we call a field real. It carries energy and news on its own, even when its source is gone.",
        because: "If the news arrived at once, you could send messages anywhere without delay. Radio contact with space probes always shows the delay, down to a tiny fraction of a second.",
      };
    },
    (r) => {
      const [thing, out] = r.pick([["a strong steady current in a straight wire", "a steady B around it"], ["a charged ball at rest", "a steady E around it"], ["a big magnet that lies still", "a steady B around it"]] as const), other = thing.includes("ball") ? "a charged ball that is shaken up and down" : thing.includes("wire") ? "the same wire with a current that goes back and forth" : "the same magnet when it is spun quickly end over end";
      return {
        question: `Which of these two sends waves out into space: ${thing}, or ${other}?`,
        right: ["Only the second", "Only changing fields can make each other and travel away. Steady ones stay with their source."],
        wrong: [["Both of them", `Both have a field. But the first has only ${out}, and nothing about it changes, so it makes nothing new and nothing travels away.`, "field-for-change"], ["Only the first", "Its field is always at full strength, but it stays where it is. To make a wave, the fields have to change.", "field-for-change"]],
        solution: [`The first one makes ${out}, the same today and tomorrow.`, "Laws 2 and 4 say that only a change in one field makes the other.", `In the second case ${thing.includes("magnet") ? "the poles keep changing places" : "the charges keep speeding up and slowing down"}, so the fields change too.`, `The changing E and B keep each other going and travel off. ${thing.includes("magnet") ? "Some dead stars are huge spinning magnets, and they slow down because the waves carry their energy away" : "That's how an antenna works"}.`],
        sense: "It's like a boat lying still on a lake and one that's rocking. Only the rocking one sends out waves.",
        because: "A wave carries energy away. Something that never changes would have to supply that energy forever, and nothing about it is running down.",
      };
    },
  ],
  3: [
    () => ({
      question: "A current runs onto a metal plate, and there's a second plate across a narrow gap. Draw a loop around the wire. If you stretch a flat film across the loop, the wire goes through it. If the film bulges out into the gap instead, no current goes through it. How can law 4 give the same B around the loop for both films?",
      right: ["E grows in the gap, and that counts just like the current", "The charge on the plate grows by I each second, so by law 1 the flux of E grows by I / ε₀. That's exactly what the current gives."],
      wrong: [["Some charge does jump across the gap all the time", "No charge crosses it. A compass beside the gap swings anyway, because the current isn't the only thing in law 4.", "only-a-part"], ["It can't, so B is weaker around the gap than around the wire", "One loop can only have one circulation. When you measure it, B around the gap is just as strong.", "only-a-part"]],
      solution: ["Law 4 has two parts: the current through the film, and the rate of change of the flux of E through it.", "Flat film: the current I goes through, and E hardly matters there. That gives I / ε₀.", "Bulging film: there's no current, but the plate's charge Q makes a flux Q / ε₀ in the gap. Q grows by I each second, so this gives I / ε₀ too.", "Same loop, same answer. Without the second part, the law would contradict itself."],
      sense: "This is the piece that Maxwell added. With it, changing fields could make each other, and that explained light.",
      because: "Slowly bulge the film from one shape into the other. Nothing changes at the rim, so the answer can't suddenly jump when the film slips off the wire.",
    }),
    (r) => {
      const [drop, left] = r.pick([["a changing B makes E (law 2)", "a changing E would make B, and that B would make nothing more"], ["a changing E makes B (law 4)", "a changing B would make E, and that E would make nothing more"]] as const);
      return {
        question: `Suppose one rule were missing from nature, the one that says ${drop}, and everything else stayed the same. What would happen to light?`,
        right: ["There would be none, because no wave could keep going", `The chain would break after one step: ${left}.`],
        wrong: [["It would only be half as strong", "The two fields don't share the work like two lamps. Far from the source, neither one can exist without the other.", "only-a-part"], ["Nothing, because it would keep going once it had started", "That's true of a ball without friction. A wave has to be made again at each new place, and that takes both rules.", "only-a-part"]],
        solution: ["In empty space there are no charges and no currents, so a field there can only come from a change in the other field.", `Without this rule, ${left}.`, "The pattern couldn't renew itself a little farther on, and nothing would get far from the charges.", "So there'd be no light, no radio and no warmth from the Sun."],
        sense: "Before the 1860s, people only knew one of the two rules. Maxwell found the other one with a pencil, before anyone had seen its effect.",
        because: "Try to write down a wave with E alone. Wherever E changes from place to place in a wave, it goes around small loops, and law 2 says that takes a changing B. You can't have one without the other.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "two-charges", name: "The force between two charges",
    spot: "Two or three charges sit still, and you need to find a force or a distance.",
    teach: [
      "Think of a can of spray paint. A short puff at a card close by puts a lot of paint on it. Twice as far away, the same puff spreads over an area twice as wide and twice as high, so the card catches a quarter as much. At three times the distance it catches a ninth.",
      "The electric force thins out in the same way, and that's why you divide by r². The charges multiply, because every bit of one pushes on every bit of the other. Twice as many bits on one side make twice as many pushes.",
      "Say the force is 4 N at some distance. Twice as far apart it's 1 N, and half as far apart it's 16 N. If you make one charge three times as large instead, it's 12 N. You don't need k for any of that.",
      "You only need k when there's nothing to compare with, and then you have to use meters and coulombs. k is a huge number, 9 × 10⁹, but charges are usually millionths of a coulomb, so the force comes out at an ordinary size.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Follow the curve for the point. Set the distance to 2, then to 3. How much of the field is left each time? Then compare it with the long wire.",
      saw: "For the point, 0.250 is left at 2 and 0.111 at 3, which is a quarter and a ninth. For a long wire it's a half and a third, because there the field can only spread out in two directions. The square belongs to a point or a ball.",
    },
    plan: [
      "Is there something to compare with? Then you only need factors.",
      "Square the distance factor and divide by it. Multiply by each charge factor once.",
      "If not, convert everything to meters and coulombs and use k q₁ q₂ / r².",
      "Handle the digits and the powers of ten separately.",
      "With more than two charges, find each push on its own, then add them as arrows.",
    ],
    say: {
      ask: "Why does the force drop to a quarter, and not to a half, when you move two charges twice as far apart?",
      points: ["The charge acts in all directions", "At twice the distance, the same total is spread over a larger ball", "A ball twice as wide has four times the surface area", "So each spot gets a quarter"],
      model: "Whatever goes out from a charge goes out in all directions, so think of a ball around it. At twice the distance the ball is twice as wide, and its surface has four times the area. The same total is spread over four times as much surface, so each spot only gets a quarter. That's why the distance is squared.",
    },
    step: "Work one through: two charged balls",
    before: { lesson: "gravity", what: "a force that falls off as the square of the distance" },
    make: (r, level) => (level === 1 ? compareForces : level === 2 ? coulombOnce : coulombStretch)(r),
  },
  {
    id: "hidden-balance", name: "Strong, but balanced", concept: true,
    spot: "The question is why we do or don't notice electricity, why matter is solid, or what holds atoms and nuclei together.",
    teach: [
      "Two teams of a thousand people each pull on a rope, and the rope doesn't move. If you could only see the knot in the middle, you'd say that nobody was pulling. But if a few people on one side let go, the whole thing would start to move. Ordinary matter is like that. It's full of plus and minus charges, pushing and pulling incredibly hard, and all we see is the knot.",
      "You only find out how strong the teams are when you upset the balance. A rubbed balloon has perhaps one extra electron for every million million, and that's enough to hold it on the wall against the pull of the whole Earth.",
      "The balance is only good from far away. When two atoms nearly touch, a plus in one is closer to a minus in the other, and something is left over. These leftovers are behind glue, steel and all of chemistry.",
      "Electricity can't explain everything here, though. It takes quantum mechanics to keep the electron from falling into the nucleus, and to keep electrons from crowding together. And the protons in a nucleus stay together because of the nuclear force, which is very strong but has a very short reach.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "Here a pair, a plus and a minus side by side, is compared with a single charge. Set the distance to 4, then to 10. What fraction of the single charge's field does the pair still have each time?",
      saw: "At 4, the single charge gives 0.250 and the pair gives 0.129, about half. At 10 it's 0.040 and 0.008, only a fifth. The farther away you are, the better the two cancel. That's why atoms can push and pull hard up close, and you notice nothing from far away.",
    },
    plan: [
      "Ask whether something is missing or whether two things cancel.",
      "From far away, compare the totals of plus and minus. Up close, compare distances.",
      "Ask what adds up. Mass always does, but charge only does if there's a surplus.",
      "For the size of atoms, think of quantum mechanics. For nuclei, think of the short-range nuclear force.",
    ],
    say: {
      ask: "If electric forces are so incredibly strong, why don't I feel them all the time?",
      points: ["Everything contains both kinds of charge", "In ordinary matter they balance almost perfectly", "So from a distance the pushes and pulls cancel", "But you do feel them whenever you touch something"],
      model: "Everything around you is made of plus and minus charges in equal amounts. For every push there's a pull that's just as strong, so from a distance nothing is left. You only notice something when the balance is upset a little, as with a rubbed balloon. But in a way you feel them all the time, because when you touch a table, it's the electrons that push back.",
    },
    step: "How fine is the balance?",
    make: (r, level) => (r.chance(0.35) ? countElectrons(r, level) : balance(r, level)),
  },
  {
    id: "sideways-push", name: "The sideways push", concept: true,
    spot: "A charge meets a magnetic field, at rest or moving, and you want to know whether it's pushed, which way and how hard.",
    teach: [
      "Imagine a dog on a leash that always pulls you exactly sideways, never forward and never back. You keep walking at your usual speed, but your path keeps bending. That's what a magnetic field does to a moving charge. And it's a strange dog, because it doesn't pull at all when you stand still, and the faster you walk, the harder it pulls.",
      "To find out which side, use your right hand. Point your fingers the way the charge is going, and curl them toward the way the field points. Your thumb shows the push on a plus charge. For a minus charge it's the opposite way.",
      "How hard is the push? If the charge flies straight across the field, it's charge times speed times field, q v B. If it flies at an angle, only the part of the field at right angles to its path counts. And if it flies along the field, there's no push.",
      "Since the push is always sideways, the speed never changes. In a uniform field the path bends evenly, which makes a circle, or a corkscrew if the charge is also moving along the field.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "A proton is flying at 5 million m/s in a field of 1 tesla, and the graph shows the radius of its circle. What happens to the radius if you double the field? And if you double the speed? Guess first.",
      saw: "At 1 tesla the radius is about 5.2 cm, and at 2 tesla it's half of that. Twice the speed makes the circle twice as large. The time for one orbit stays the same, 65.6 ns at 1 tesla, because the faster proton has farther to go.",
    },
    plan: [
      "Is the charge moving? If not, B does nothing.",
      "How much of B is at right angles to the path? Only that part counts.",
      "Right hand: fingers along v, curl toward B, and your thumb shows the push on a plus charge.",
      "Is the charge minus? Then reverse the push.",
      "The size is q v B. The speed never changes, only the direction.",
    ],
    say: {
      ask: "A magnet pushes hard on a flying electron. Why doesn't the electron speed up?",
      points: ["The push is always at right angles to the motion", "A force only does work along the motion", "Without work, the energy of motion stays the same", "So only the direction changes"],
      model: "To speed something up, a force has to push at least a little in the direction it's moving. The magnetic push never does, because it's always exactly sideways. So it does no work, and the electron keeps its energy and its speed. All the push can do is bend the path, and in a uniform field that gives a circle.",
    },
    step: "Which way does it push?",
    before: { lesson: "vectors", what: "the cross product and the right-hand rule" },
    make: (r, level) => (level === 1 ? (r.chance(0.4) ? whichWay(r, 1) : r.chance(0.35) ? pushSize(r, 1) : feelsOrNot(r, 1)) : level === 2 ? (r.chance(0.6) ? whichWay : pushSize)(r, 2) : r.chance(0.55) ? pushSize(r, 3) : crossedFields(r)),
  },
  {
    id: "speed-filter", name: "Two pushes in balance",
    spot: "An electric and a magnetic field act on the same moving charge, and either it goes straight through or some push is left over.",
    teach: [
      "Imagine a boat that has to cross a harbor in a straight line. A steady wind pushes it to the left, always equally hard. Its keel pushes it to the right, and that push grows with the speed of the boat. If the boat goes slowly, the wind wins. If it goes fast, the keel wins. At exactly one speed the two are equal, and the boat goes straight.",
      "In the filter, the electric field is the wind, because its push q E is the same at any speed. The magnet is the keel, because its push q v B grows with the speed. When the pushes are equal, E = v B, so the speed that gets through is E / B.",
      "Look at what dropped out: the charge, its sign and the mass. A heavy ion and a light electron at the same speed both go straight through, so the filter sorts by speed and nothing else.",
      "You can put a second magnet behind the filter, without an electric field. Now all the ions have the same speed, and if they carry the same charge, the heavier ones make wider circles. That's how atoms are weighed.",
    ],
    see: {
      demo: { plot: "speedpick" },
      guess: "Set the electric field to 30 and the magnetic field to 0.1. What speed goes straight through? Then double the magnetic field. Does the filter now pass faster or slower protons?",
      saw: "With 30 and 0.1 it's 300 km/s, and with 0.2 tesla it's 150 km/s. A stronger magnet needs less speed for the same push. In the graph, the electric push stays level while the magnetic one rises in a straight line, so they only meet at one speed.",
    },
    plan: [
      "Write down both pushes, q E and q v B, and which way each one points.",
      "Going straight through? Set them equal. The charge cancels, and v = E / B.",
      "Not straight? Take the difference, and say which one wins.",
      "Use meters per second for the speed, and N/C and tesla for the fields.",
      "With only a magnetic field, the radius is m v / (q B).",
    ],
    say: {
      ask: "Why does the filter work the same for light and heavy particles, and for plus and minus ones?",
      points: ["Both pushes grow with the charge, so it cancels", "For a minus charge, both pushes are reversed", "When the two cancel there's no force left, so the mass doesn't matter", "Only the speed decides, because only the magnetic push depends on it"],
      model: "Both pushes have the charge in them, so if one doubles, the other does too. If the charge is minus, both are reversed. And when they cancel, there's no force left, so it doesn't matter how heavy the particle is. That leaves the speed. The magnetic push grows with it and the electric one doesn't, so there's only one speed at which they're equal.",
    },
    step: "Why only one speed goes straight",
    make: (r, level) => (level === 1 ? filterOnce : level === 2 ? filterRest : filterStretch)(r),
  },
  {
    id: "out-and-around", name: "Out of a surface, around a loop", concept: true,
    spot: "You see the words flux or circulation, or there's a box, a ball or a loop in a field.",
    teach: [
      "Picture a crowd moving through a building and the streets around it. You can ask two very different things. First, do more people leave the building than come in? To find out, you have to count at every door, not just one. Second, if you walk once around the block, does the crowd carry you along or hold you back? To find out, you have to walk the whole way, not just one street.",
      "The first question is the flux out of a closed surface. Take only the part of the arrow that goes straight through, multiply by the area, and count whatever comes in as negative. The second is the circulation around a loop. Take only the part of the arrow along your path, and multiply by the length of the path.",
      "One can be zero without the other. In a stirred cup nothing leaves and everything goes around. From a sprinkler everything leaves and nothing goes around.",
      "For an electric field, the flux tells you how much charge is inside, and charges outside don't matter at all. For a magnetic field it's always zero, because nobody has ever found a lone pole.",
    ],
    see: {
      demo: { plot: "hoopflow" },
      guess: "Set the wind to 6 m/s, the area to 2 m² and the tilt to 60°. With no tilt the flow is 12. How much is left at 60°? Then set the tilt to 120° and guess again.",
      saw: "At 60° it's 6.0, exactly half. At 120° it's −6.0, because the air now comes in from the other side, and that counts as negative. That's why the flux out of a closed box in a uniform wind is zero. Whatever counts as negative at the front counts as positive at the back.",
    },
    plan: [
      "Which question is it: out of a closed surface, or around a closed loop?",
      "Take only the part of the arrow that counts: straight through, or along the path.",
      "Go over all the walls or all the sides, and count whatever comes in or holds you back as negative.",
      "For E, the flux is the charge inside divided by ε₀. For B, it's zero.",
      "Look for symmetry, because equal walls get equal shares.",
    ],
    say: {
      ask: "How can a field go through every wall of a box and still have no flux out of it?",
      points: ["The flux counts all the walls together", "What comes in counts as negative", "With no charge inside, whatever comes in goes out again", "So the total is zero, even though each wall alone has a flux"],
      model: "Think of a net in a river. Water streams through it all the time, but as much goes out as comes in. The flux out of a closed surface is a sum over the whole surface, and whatever enters counts as negative. If there's no source inside, everything that enters has to leave. So each wall can have a large flux, and the total is still zero.",
    },
    step: "First question: does it flow out?",
    make: (r, level) => (level === 1 ? (r.chance(0.5) ? twoTests(r, 1) : sumOnce(r)) : level === 2 ? (r.chance(0.35) ? twoTests(r, 2) : r.chance(0.5) ? boxOfCharges(r) : boxStories(r, 2)) : sumStretch(r)),
  },
  {
    id: "changing-flux", name: "Change makes the other field", concept: true,
    spot: "A flux grows, shrinks or is switched off, a coil or a magnet moves, or a metal plate is being charged.",
    teach: [
      "Think of how you feel about your bank account. Money that has been sitting there for years doesn't do much to your mood. What you notice is the change, when money comes in or goes out. A coil is like that. It doesn't care how much flux it has, only how fast the flux comes or goes.",
      "You can work it out in three steps. Find the flux before, which is field times area. Find the flux after. Then take the difference and divide by the time. Say 0.5 tesla goes through 0.02 m² and drops to nothing in 0.1 seconds. The flux drops by 0.01, and 0.01 / 0.1 gives 0.1 volts for each turn of the wire.",
      "There are three ways to change the flux. The field can change, the loop can move into or out of the field, or the loop can turn. The law doesn't care which.",
      "It works the other way around too: a changing flux of E makes B go around. That's what happens between two plates while they're being charged. No charge crosses the gap, and still there's a B around it, just like the one around the wire.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A small magnet flies through a coil. The field through the coil is strongest when the magnet is right in the middle. What's the voltage at that moment? Make a guess, look at time 0, and then make the magnet faster.",
      saw: "In the middle the voltage is zero, because the flux has stopped growing and hasn't started to fall yet. It's highest on the way in and on the way out, with opposite signs. At 1.5 m/s the peak is 0.086 V. At 3 m/s it's twice as high and over in half the time.",
    },
    plan: [
      "Find the flux at the start: the part of B straight through, times the area in square meters.",
      "Find the flux at the end, and take the difference.",
      "Divide by the time it takes.",
      "Multiply by the number of turns.",
      "For the direction, point your thumb along B, and your fingers curl the positive way. Then remember the minus in the law.",
    ],
    say: {
      ask: "Why does a magnet lying in a coil give no current, while a moving one does?",
      points: ["The voltage comes from the change in the flux, not from the flux", "A magnet at rest keeps the flux the same", "When it moves, the flux grows or shrinks", "The energy comes from the hand that moves it"],
      model: "What drives the charges around is a changing flux of B. While the magnet lies still, the flux may be large, but it stays the same, so nothing drives them. When you pull the magnet out, the flux shrinks, and as long as it's shrinking, there's a voltage. That fits with energy too. The current has to get its energy from somewhere, and it gets it from your pull. A magnet at rest doesn't supply any.",
    },
    step: "Work one through: a field that grows",
    make: (r, level) => (level < 3 && r.chance(level === 1 ? 0.2 : 0.35) ? changeStories(r, level) : fluxVoltage(r, level)),
  },
  {
    id: "moving-makes-b", name: "Moving charges make B", concept: true,
    spot: "A current meets a magnet or another current, or two people who are moving differently look at the same charge.",
    teach: [
      "Hold a stick in front of a lamp, and it throws a shadow on the wall. Move the lamp, and the shadow gets longer or shorter, but the stick hasn't changed. E and B are like two shadows of one thing, on two different walls. How large each one is depends on how you're moving.",
      "A charge that's at rest for you only has an E. If it's moving, it also has a B that goes around its path. A current is a lot of moving charges, so there's a B around every current, whether the wire is iron or copper.",
      "B also pushes on other moving charges, so two currents feel each other. In the same direction they attract, and in opposite directions they repel. A magnet is no exception, because the spins of all its lined-up electrons act together like one big current.",
      "And always remember the partner. If a current turns a magnet, the magnet pushes on the wire just as hard. That's how a motor works.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0, which is what you find beside a charge at rest. The curves show what someone moving past finds. At what speed is there no B? Then look at half the speed of light.",
      saw: "B is only zero at speed 0. At 0.5 of the speed of light it's −0.58, and E has grown to 1.15. If you move the other way, B has the opposite sign. E² − B² is 1.00 for everyone, so the parts change with the observer, but this combination doesn't.",
    },
    plan: [
      "Who's looking, and how does the charge move for that person?",
      "If there's a moving charge or a current, there's a B around it.",
      "Is something else moving in this B, a charge or a current? Then it's pushed.",
      "Add the partner: the same push, in the opposite direction, on the other object.",
      "A wire with a current is neutral, so any push or pull on it is magnetic.",
    ],
    say: {
      ask: "Two people look at the same charge. One finds a magnetic field and the other doesn't. How can they both be right?",
      points: ["Speed depends on who's looking", "A moving charge has a B around it, and one at rest has none", "So the split into E and B depends on the observer", "What really happens to the charges is the same for both"],
      model: "Magnetic fields belong to moving charges, and moving always means moving for somebody. If I stand beside the charge, it's at rest for me, and I only find an electric field. For a friend running past, it's moving, so there's a magnetic field too. We both use the same laws, and we both predict the same thing about where the charges go. Only the mixture of E and B is different.",
    },
    step: "Sideways to whom?",
    before: { lesson: "special-relativity", what: "how clocks and lengths differ for people who move differently" },
    make: (r, level) => (level === 3 && r.chance(0.4) ? crumb(r) : movingMakesB(r, level)),
  },
  {
    id: "fields-run-on", name: "Fields that travel on their own", concept: true,
    spot: "Light or radio waves travel through empty space, or something changes far away and you want to know when and how we'd notice it here.",
    teach: [
      "Two people are crossing a swamp with only two planks. They stand on the first and lay the second one in front of it. Then they step over, pull up the first and lay it ahead again. That way they get across without a path, and nobody on shore has to help. In a wave of light, E and B do this for each other. Each one lays down the other, a little farther on.",
      "Where B changes, there's an E around it. In a wave this E keeps changing too, so it makes a B around itself, a little farther on, and so it continues. Along the way it needs no charge, no material and no push from behind.",
      "How fast does it go? The laws contain two numbers, one for the strength of electricity and one for the strength of magnetism. Together they fix the speed at 300 million meters per second. People already knew that number, because it's the speed of light.",
      "So a field can go on when its source is long gone. And it's always late, by 8 minutes from the Sun and by 4 years from the nearest star. What acts on you here and now is only the field here and now.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "Leave the frequency at 100 MHz, where the wave repeats every 3 meters. Let the time run from 0 to 10 nanoseconds. How far will the pattern have moved? Then double the frequency. Will it travel faster?",
      saw: "In 10 nanoseconds it moves 3 meters, one whole wave, so it looks just as it did at the start. At 200 MHz the wave is only 1.5 meters long, but it still moves 3 meters in 10 nanoseconds. E and B rise and fall together all the way, and every wave travels at the same speed.",
    },
    plan: [
      "Are there charges or currents at that place? If not, only laws 2 and 4 are at work.",
      "Is something changing? Steady fields stay with their source and send nothing out.",
      "How far is it? The time is the distance divided by 3 × 10⁸ m/s.",
      "For a wave, remember that it moves ahead by one wavelength in each cycle.",
    ],
    say: {
      ask: "Sound needs air. Why doesn't light need anything?",
      points: ["Sound is the air itself shaking", "In light, it's the fields that change", "A changing B makes E, and a changing E makes B", "They renew each other in empty space, so no material is needed"],
      model: "Sound is just air pushing on the air next to it, so without air there's nothing to push. Light is made of fields. In empty space, a changing magnetic field makes an electric one, and a changing electric field makes a magnetic one. So they keep making each other, always a little farther on. They bring everything they need with them, so nothing else has to be there.",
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
        { value: 6, why: "You divided by 2 only once. The force falls off as the square of the distance, so divide by 2 twice.", mistake: "evenly", work: ["12 / 2 = 6 N"] },
        { value: 48, why: "Farther apart, the force gets weaker, not stronger. Divide by the 4 instead of multiplying.", mistake: "upside-down", work: ["12 × 4 = 48 N"] },
        { value: 4, why: "4 is the factor, from 2 × 2. Now divide the 12 N by it.", mistake: "stopped-early", work: ["2 × 2 = 4"] },
        { value: 24, why: "Twice the distance doesn't give you twice the force. The force gets weaker, and by the square.", mistake: "upside-down", work: ["12 × 2 = 24 N"] },
      ],
      solution: ["Only the distance has changed, so you can compare. You don't need k or the charges.", "The distance is 2 times as large, so its square is 4 times as large.", "The force is divided by that square, so it's 4 times weaker: 12 / 4 = 3 N."],
      sense: "Double the distance once more, and 0.75 N is left. The force gets weak quickly but never quite reaches zero.",
    },
    // The two clips lie 1 meter apart, each with 0.045 coulombs too much.
    l2a4h3: {
      idea: "two-charges", level: 2,
      typed: [
        { value: 405, why: "You used 0.045 only once. Both clips carry that charge, so it goes in twice.", mistake: "only-a-part", work: ["9 × 10⁹ × 0.045 = 4.05 × 10⁸ N"] },
        { value: 0.002025, why: "That's the charge squared. You still have to multiply it by k.", mistake: "stopped-early", work: ["0.045 × 0.045 = 0.002025"] },
        { value: 810, why: "You added the two charges. The rule multiplies them.", mistake: "upside-down", work: ["0.045 + 0.045 = 0.09", "9 × 10⁹ × 0.09 = 8.1 × 10⁸ N"] },
        { value: 1.82, why: "One power of ten slipped away. 0.045 × 0.045 is 0.002025, or 2.025 × 10⁻³.", mistake: "units-slip" },
      ],
      solution: ["The two charges are equal, so q₁ q₂ is 0.045 × 0.045 = 0.002025.", "The distance is 1 m, and 1 squared is still 1, so it changes nothing.", "F = 9 × 10⁹ × 0.002025 = 1.82 × 10⁷ N.", "In millions of newtons, that's 18.2."],
      sense: "That's the weight of about 1,900 tons, a heavy freight train. And only one electron in a million is missing from each paper clip.",
    },
    // If electric forces are so strong, why does gravity rule the planets?
    jtaniq: {
      idea: "hidden-balance", level: 1, options: [{ mistake: "quiet-means-nothing" }, null, { mistake: "quiet-means-nothing" }],
      solution: ["Compare how the two forces fall off. Both go as the square of the distance, so distance doesn't favor either one.", "Now compare how they add up. There's no negative mass, so every bit pulls and nothing cancels.", "Charge comes in two kinds. A planet has as many electrons as protons, so the pushes and pulls cancel almost completely.", "What's left is gravity, the weakest of them all."],
      sense: "Two protons alone in space would fly apart, because there the electric push wins by a factor of 10³⁶.",
    },
    // Two protons in a nucleus sit about 2 × 10⁻¹⁵ m apart.
    "768il": {
      idea: "two-charges", level: 2,
      typed: [
        { value: 5.76, why: "One power of ten slipped away. 10⁻³⁸ divided by 10⁻³⁰ is 10⁻⁸, so you get 0.64 × 10⁻⁸.", mistake: "units-slip" },
        { value: 230.4, why: "You left out the 2 when you squared the distance. (2 × 10⁻¹⁵)² is 4 × 10⁻³⁰.", mistake: "only-a-part", work: ["2.56 × 10⁻³⁸ / 10⁻³⁰ = 2.56 × 10⁻⁸", "9 × 10⁹ × 2.56 × 10⁻⁸ = 230 N"] },
        { value: 115.2, why: "You squared the power of ten in the distance but not the 2 in front of it.", mistake: "only-a-part", work: ["2.56 × 10⁻³⁸ / (2 × 10⁻³⁰) = 1.28 × 10⁻⁸", "9 × 10⁹ × 1.28 × 10⁻⁸ = 115 N"] },
        { value: 36, why: "You have to square the digits of the charge too: 1.6 × 1.6 = 2.56, not 1.6.", mistake: "only-a-part", work: ["9 × 10⁹ × 1.6 × 10⁻³⁸ / (4 × 10⁻³⁰) = 36 N"] },
      ],
      solution: ["Square the charge: (1.6 × 10⁻¹⁹)² = 2.56 × 10⁻³⁸.", "Square the distance: (2 × 10⁻¹⁵)² = 4 × 10⁻³⁰. The 2 gets squared too.", "Divide: 2.56 / 4 = 0.64, and 10⁻³⁸ / 10⁻³⁰ = 10⁻⁸. Together that's 6.4 × 10⁻⁹.", "Multiply by k: 9 × 10⁹ × 6.4 × 10⁻⁹ = 57.6 N."],
      sense: "That's enough to hold up a 6 kg bag, and it acts on a single proton. So the nuclear force that holds them together must be stronger still.",
    },
    // Why can't you push your hand through a table?
    "1174aih": {
      idea: "hidden-balance", level: 2, options: [{ mistake: "solid-and-heavy" }, { mistake: "solid-and-heavy" }, null],
      solution: ["Go down to the atoms. Each one is a tiny nucleus with a thin cloud of electrons, and nearly all of it is empty.", "From far away, plus and minus cancel. When the clouds of your hand and the table nearly touch, they no longer do, and the electrons push each other away.", "A quantum rule also keeps electrons from crowding into the same state.", "Together, that makes a push that grows quickly as you press, and that's what you feel as hard."],
      sense: "If all that counted were how empty atoms are, you could walk through walls. What stops you is the push, not the amount of stuff.",
    },
    // An electron flies north. The magnetic field points straight up.
    "14jx2eb": {
      idea: "sideways-push", level: 2, options: [{ mistake: "like-electric" }, null, { mistake: "forgot-minus", work: ["Fingers north, curl them up: the thumb points east."] }],
      solution: ["The push is at right angles to north and to up, which leaves east and west.", "Right hand: point your fingers north and curl them up. Your thumb points east, and that's v × B.", "The electron is minus, so it's pushed the other way, to the west."],
      sense: "A proton in its place would bend to the east. You can see that in a cloud chamber, where the two tracks curl to opposite sides.",
    },
    // In such a filter E is 24,000 N/C and B is 0.08 tesla.
    j91e4j: {
      idea: "speed-filter", level: 1,
      typed: [
        { value: 300000, why: "That's the speed in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: ["24,000 / 0.08 = 300,000 m/s"] },
        { value: 1.92, why: "You multiplied. A stronger magnet has to let slower particles through, so you divide by B.", mistake: "upside-down", work: ["24,000 × 0.08 = 1,920"] },
        { value: 30, why: "One power of ten slipped away. Dividing by 0.08 is the same as multiplying by 12.5.", mistake: "units-slip" },
      ],
      solution: ["To go straight through, the two pushes have to be equal: q E = q v B.", "The charge cancels, and v = E / B.", "24,000 / 0.08 = 300,000 m/s.", "Divide by 1,000, and that's 300 km/s."],
      sense: "That's a thousandth of the speed of light, and about 25 times as fast as a space probe leaving the Earth. For a proton it's nothing unusual.",
    },
    // A charge sits at rest next to a strong magnet.
    "1hrwdqv": {
      idea: "sideways-push", level: 1, options: [null, { mistake: "like-electric" }, { mistake: "like-electric" }],
      solution: ["The magnetic part of the force is q v × B.", "The charge is at rest, so v is zero, and so is the product.", "It doesn't matter how strong the magnet is."],
      sense: "Give the charge a shove across the field, and it feels a push to the side right away. An electric field would have pushed it from the start.",
    },
    // A closed, airtight box holds a fan.
    teax60: {
      idea: "out-and-around", level: 1, options: [{ mistake: "two-questions-as-one", work: ["Nothing leaves, so nothing is going on."] }, { mistake: "two-questions-as-one", work: ["The air moves, so it must get out."] }, null],
      solution: ["First question: does air leave through the closed surface? The box is airtight, so nothing goes in or out, and the flux is zero.", "Second question: walk around the axis of the fan. The air goes with you the whole way.", "So the circulation there isn't zero.", "They're two separate questions with two separate answers."],
      sense: "Stirred tea does the same thing. It goes around, and the cup stays just as full.",
    },
    // A closed wooden box holds a strong bar magnet.
    t9t7nw: {
      idea: "out-and-around", level: 2, options: [{ mistake: "only-a-part", work: ["The strongest wall decides."] }, null, { mistake: "only-a-part" }],
      solution: ["Law 3: the flux of B out of any closed surface is zero.", "Near the north pole, a lot of field goes out through the right wall.", "But magnetic field lines have no ends. They come back around to the south pole, and on the way they enter through the other walls.", "What goes out counts as positive and what comes in as negative. Over all the walls it adds up to zero, wherever the magnet lies."],
      sense: "If more went out than came in, there'd have to be a lone north pole in the box. Nobody has ever found one.",
    },
    // A wire loop surrounds 0.02 square meters.
    "7fzlrf": {
      idea: "changing-flux", level: 1,
      typed: [
        { value: 0.01, why: "That's the flux. What counts is how fast it disappears, so divide by the 0.1 s.", mistake: "stopped-early", work: ["0.5 × 0.02 = 0.01"] },
        { value: 5, why: "That's how fast the field itself changes. You still have to multiply by the loop's 0.02 m².", mistake: "only-a-part", work: ["0.5 / 0.1 = 5"] },
        { value: 0.001, why: "You multiplied by the time. If the field disappears faster, the voltage has to be larger.", mistake: "upside-down", work: ["0.5 × 0.02 × 0.1 = 0.001"] },
      ],
      solution: ["The flux at the start is field times area: 0.5 × 0.02 = 0.01. At the end it's zero.", "It disappears in 0.1 seconds, so it changes by 0.01 / 0.1 = 0.1 each second.", "By law 2, that's the circulation of E around the loop: 0.1 V."],
      sense: "That's a tenth of a volt for one turn. Switch the field off ten times as fast, and you get 1 V. That's why a coil can spark when you cut off its current.",
    },
    // A current in a wire makes a nearby magnet turn.
    "13z80xg": {
      idea: "moving-makes-b", level: 1, options: [null, { mistake: "one-way-push" }, { mistake: "current-means-charged" }],
      solution: ["The current makes a B around the wire, and that B turns the magnet.", "The magnet has a field of its own, and the moving charges in the wire are in it, so they're pushed too.", "The two pushes are equal and opposite. Otherwise momentum would appear from nowhere.", "The wire doesn't have to be magnetic or charged. Its electrons are moving, and that's enough."],
      sense: "You don't see the wire jump because it's stiff and fixed in place. A loose strip of foil jumps right away.",
    },
    // The light of a star has crossed empty space for years.
    "15gxut9": {
      idea: "fields-run-on", level: 1, options: [{ mistake: "wave-needs-help" }, { mistake: "wave-needs-help" }, null],
      solution: ["Look at what's there in empty space: no charge, no current, no material, just E and B.", "Law 2: where B changes, an E goes around it.", "Law 4: where E changes, a B goes around it.", "So each one keeps making the other, a little farther on every time. That's all the wave needs."],
      sense: "The star may have burned out while its light was on the way. That makes no difference to the light.",
    },
    // You stand still beside a charge that is also standing still. A friend runs past.
    "1h6xvkx": {
      idea: "moving-makes-b", level: 2, options: [{ mistake: "same-for-all", work: ["I see only E, so there is only E."] }, null, { mistake: "same-for-all" }],
      solution: ["For you the charge is at rest, so you find E and no B.", "For your friend, the charge is moving the other way, and a moving charge is a current.", "There's a B around every current, so your friend finds E and B.", "You're both right. How the field splits depends on who's looking."],
      sense: "At running speed, the B is far too weak to measure. Around a wire with a current it's the same effect, just with an enormous number of charges.",
    },
  },
};
