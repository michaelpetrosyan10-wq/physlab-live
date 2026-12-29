/** Iron: the current on a magnet's skin, H and B, the loop, the gap, the Curie temperature, and what holds the atoms in line. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num as plain, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "h-is-b", habit: "names", name: "Took H and B for one thing",
    thinking: "Both are called the magnetic field, both are arrows, and in air they always go together. So it feels as if what happens to one must happen to the other, or it gets hard to say which of the two has the iron in it.",
    why: [
      "Wind 100 turns around a wooden ring and 100 around an iron one of the same size, and send 1 ampere through both. Once around inside each ring you have gone around 100 ampere-turns. So H is the same in both. A small second coil shows that B in the iron is perhaps a thousand times larger.",
      "Their units differ too. H is in amperes per meter and counts what you pay for. B is in teslas and is what really pushes on a moving charge. The iron gives its share to B for nothing.",
    ],
    fix: "Ask of each number: is this what my coil does, or what is really there, atoms included? The first is H, the second is B.",
    always: "H is my coil's effort. B is the real field, atoms included.",
  },
  {
    id: "no-wire-nothing", habit: "limits", name: "No current in the wires, so nothing there",
    thinking: "In most problems about magnetic fields a wire makes the field. So when no wire carries a current, it seems that nothing can be left.",
    why: [
      "A refrigerator magnet has no battery, and it holds a postcard for years. The currents are there all the same: tiny ones in every atom, which never run down.",
      "It is the same with H. The rule says only that its sum around a closed path is zero when no wire carries a current. Walk once around a hill, 50 m up and 50 m down. The sum is zero, and yet you were climbing or going down all the time.",
    ],
    fix: "Count the atoms as well as the wires. And read a zero sum as what it is: plus and minus parts that cancel.",
    always: "Zero in total does not mean zero everywhere.",
  },
  {
    id: "always-cancel", habit: "limits", name: "Neighbors always cancel",
    thinking: "In an evenly magnetized piece the tiny currents of neighbors cancel everywhere inside. The picture is so handy that it is easy to keep it when the magnetization is no longer even.",
    why: [
      "Let five people push on a door from one side and five from the other. It stays. Send two of them home from one side. The rest still push against each other, but now a push of two people is left over.",
      "So it is with the currents. Where a strong region touches a weaker one, more current runs one way than comes back the other way. The outer skin is the extreme case: the neighbor there is air, and nothing comes back at all.",
    ],
    fix: "Take the weaker one away from the stronger one. Only equal neighbors leave nothing.",
    always: "Equal neighbors cancel. Unequal ones leave their difference.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "You had the right pieces, and lost which way one of them goes. That is easy here, because nearly everything has a direction: M points along the magnet, its current runs around it, and H can even stand against B.",
    why: [
      "Lay your right hand around a magnetized rod, with the thumb along M. Your fingers show the current: around the rod, never along it and never out of it. If it ran along the rod, charge would pile up at the ends, and a magnet gives nobody a shock.",
      "Things that point opposite ways count with opposite signs. Walk 10 steps east and 10 steps west, and you are where you began, not 20 steps away.",
    ],
    fix: "Draw an arrow for each thing before you add. Choose one way as plus, and use your right hand for the current around M.",
    always: "Thumb along M, fingers along the current. Backward counts as minus.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One number in the question stands out, and you worked with that. Another piece belongs to the rule as well, but it is quiet and easy to pass over: a second stretch of the path, the coil's own share, the volume, the shape, or the other neighbor.",
    why: [
      "Walk once around inside an electromagnet: 1 meter through iron, then 2 cm through air. The short piece looks as if it could be left out. In truth it takes 99 percent of the ampere-turns.",
      "You cannot tell by looking which piece is the small one. You see it only when all of them are written down side by side.",
    ],
    fix: "Write the whole rule first, with every piece in it. Only then decide what is small enough to leave out.",
    always: "Write down every piece first, then drop the small ones.",
  },
  {
    id: "half-loop", habit: "part", name: "Measured the loop from its middle",
    thinking: "The loop reaches out to a certain number on the right, and that number looks like its width. The zero of the graph is in the middle, and we are used to measuring from zero.",
    why: [
      "Draw a square loop on squared paper, from −2 to +2 across and from −3 to +3 up. Count the little squares inside: 24. But 2 × 3 is only 6, the quarter at the upper right.",
      "On every trip the iron goes through all four corners, those on the minus side too, and it pays on both upright sides.",
    ],
    fix: "Take the whole width, from the left edge to the right edge, and the whole height. For a loop that lies evenly around zero that is twice each number.",
    always: "From −50 to +50 is 100 wide, not 50.",
  },
  {
    id: "unit-slipped", habit: "units", name: "Let a unit slip",
    thinking: "Your way of doing it is right. But this lesson jumps between millions of amperes per meter, a constant in millionths, gaps in millimeters and times in minutes, and one such step is quickly lost.",
    why: [
      "A field can be checked against what people can build. The strongest steady magnets in the world reach about 45 teslas, and a refrigerator magnet has less than a tenth of one. If a rod of steel comes out at a million teslas, a unit has slipped.",
      "Ampere-turns can be checked too. The coils of a laboratory have from a few hundred to some hundred thousand. Tens of millions, or a hundredth of one, cannot be right.",
    ],
    fix: "Before you begin, turn millimeters into meters and minutes into seconds, and write the millionths as a power of ten. A million times a millionth is 1.",
    always: "Meters and seconds first. Strong magnets have about 1 tesla.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. For a coil in air that is right, and in weak fields even iron seems to follow it. So it feels safe to go on like that.",
    why: [
      "A dry sponge takes the first cup of water easily, and the second. Then it is full, and all that you pour on it runs off. Iron is full when every atom points the same way. Its atoms can add 2.15 teslas and not more.",
      "So if a small coil on an iron ring comes out at 12 teslas, a number such as 5,000 was used where it no longer holds. The order of the atoms does not follow the temperature evenly either: it stays nearly whole for a long time, and then it collapses.",
    ],
    fix: "Compare with the most that the atoms can give. Near that, only the coil's own small share still grows.",
    always: "Iron is full at about 2 teslas. Check every B against that.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Counted the temperature from the wrong place",
    thinking: "The temperatures are given, so you worked with them, or with the step from one to the other. But for this rule a different thing counts: how far each one lies above the Curie temperature.",
    why: [
      "Walk toward the edge of a cliff in the fog. What matters is not how far you have come from home, and not how long your last step was. It is how many steps are left to the edge.",
      "Nickel shows it. Go from 628 K to 629 K, and on the thermometer hardly anything has changed. But its Curie temperature is 627 K. The distance above it went from 1 to 2 degrees, and the response falls to half.",
    ],
    fix: "Take the Curie temperature away from every temperature first. Then work only with these distances.",
    always: "First subtract the Curie temperature from each temperature.",
  },
  {
    id: "heat-has-aim", habit: "everyday", name: "Thought that heat pushes one way",
    thinking: "Heat is energy, and energy gets things done. So it seems that heating a magnet must do something definite to it, such as charge it up, turn it around or break it for good.",
    why: [
      "Shake a box of matches that all lie one way. They never come out in better order, and never all turned around. They come out as a mess. Heat is just such a shaking.",
      "There is no direction in it. Something that does not know left from right cannot choose a direction for the atoms.",
    ],
    fix: "Read heat as shaking. It can only work against order. When it is gone, order can come back, but nobody tells it which way.",
    always: "Heat shakes. It mixes directions and never chooses one.",
  },
  {
    id: "something-added", habit: "picture", name: "Took magnetism for a stuff",
    thinking: "It is natural to picture magnetism as a stuff: something that flows into a nail, sits in the ends of a magnet, and can be shared out, used up or lost. With water, paint or electric charge it really is like that.",
    why: [
      "Magnetize a hundred nails with one magnet, one after the other. The magnet is as strong as before, and no nail has gained any weight.",
      "And a nail that never met a magnet jumps to one at once. Its atoms were magnets all the time, in regions that pointed every which way.",
    ],
    fix: "Ask which regions grew or turned, not what went in or came out.",
    always: "Magnetizing sorts what is already there. Nothing goes in.",
  },
  {
    id: "empty-no-field", habit: "everyday", name: "No iron there, so no field there",
    thinking: "The iron makes the field, so where there is no iron there seems to be nothing to make it. A gap, a crack or a hole looks like a break in a pipe.",
    why: [
      "Hold a nail a finger's breadth from a strong magnet. There is only air in between, and still you feel the pull. The field is in the air.",
      "And field lines of B never end. What comes up to a narrow cut on one side has to go on to the other side.",
    ],
    fix: "Ask which atoms and which wires are around the place, not what is in it.",
    always: "Fields live in empty space too. Lines of B never stop.",
  },
  {
    id: "wrong-hole", habit: "picture", name: "Used the rule for another shape of hole",
    thinking: "You remembered that the atoms' share of the field in a hole depends on the hole, and took one of the three rules. They look alike, and nothing in the formula says for which shape it was made.",
    why: [
      "Every hole has a current around its wall that takes away what the missing atoms gave. A needle-shaped hole along M is nearly all wall, so the whole share of the atoms is taken away. A flat crack across M has hardly any wall, so nothing is.",
      "A round hole lies in between, and a third of the atoms' share is left. So from the smallest field to the largest the order must be needle, ball, crack.",
    ],
    fix: "Look at the hole along M. A lot of wall in that direction takes away a lot.",
    always: "The needle keeps nothing of M, the ball a third, the crack all.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then multiplied where you should divide, or put one number into the place of another. A formula turns over easily, above all one with a tiny constant in it.",
    why: [
      "Make one number much larger and ask what should happen. A gap twice as wide must need more ampere-turns, not fewer. If your way gives fewer, something is turned over.",
      "Or try a case that you know. Iron with M = 1,710,000 A/m must come out at 2.15 teslas. If you divide 1.71 by 1.257 you get 1.36, so multiplying is the right way.",
    ],
    fix: "Before you trust a formula, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Say the unit of your number aloud, and you hear it. Joules in each cubic meter are not yet watts. Amperes on each meter are not yet ampere-turns.",
      "The same 300 joules in each cubic meter can belong to the core of a phone charger or to that of a power station. So 300 cannot be the answer to how much heat either of them makes.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "magnetism-holds", habit: "cause", name: "Thought that magnetism holds the atoms in line",
    thinking: "Two bar magnets on a table snap together. So it seems natural that the small magnets inside iron line each other up in the same way. For twenty years nobody could offer a better reason.",
    why: [
      "Do the sum for iron. At the place of one atom the field of all the others is about 0.7 tesla. That can hold it in line against heat up to about 1 degree above absolute zero. But a nail lies in your kitchen at 293 K, and within each region it is in nearly perfect order.",
      "So something about a thousand times stronger must be at work. It is electric. Electrons with the same spin keep out of each other's way, and that saves electric energy.",
    ],
    fix: "The magnetic forces between atoms are real but feeble. The order comes from electric forces, together with a rule of quantum physics.",
    always: "Electric forces keep iron's order. Magnetism is far too weak.",
  },
];

/**
 * Four digits, as many as the key has: with three, a result that is used again on the next line would no longer give what is written there.
 * Millions in words, 1.65 million: they meet the millionths of the constant all the time.
 */
const num = (x: number, digits = 4): string => {
  const large = Math.abs(x) >= 999999.5 && Math.abs(x) < 1e9, value = large ? x / 1e6 : x, exact = Number.isInteger(value) || Math.abs(round(value, 4) - value) < 1e-10 * Math.abs(value);
  const shown = round(value, exact ? 12 : digits);
  return (Math.abs(shown) >= 1e-4 && Math.abs(shown) < 1e-3 ? String(shown).replace("-", "−") : plain(shown, digits)) + (large ? " million" : "");
};
/** 1/(ε₀ c²), as the lesson uses it. */
const K = 1.257e-6;
/** One Bohr magneton in 1 tesla, counted in kelvins of heat. */
const BOHR = 0.672;
const AM = "A/m";

/** The field in the middle of a round tube of current, by adding up its thin rings. `skin` amperes run around each meter, from height a to b, in radii. */
const rings = (skin: number, a: number, b: number, strips = 6000): number => {
  // Rings close to the middle count most, so walk in equal steps of angle: height = tan of it.
  return area((w) => (K * skin * Math.cos(w)) / 2, Math.atan(a), Math.atan(b), strips);
};
/** What is left of the field of M in a hole shaped like a can `tall` radii high on each side: the skin of the hole takes the rest away. */
const inCan = (H: number, M: number, tall: number) => K * (H + M) - rings(M, -tall, tall);
/** The same for a ball: its skin is a stack of rings that get narrower toward the ends. */
const inBall = (H: number, M: number) => K * (H + M) - area((w) => (K * M * Math.sin(w) ** 3) / 2, 0, Math.PI);

/** Energy lost in one trip around a loop with square corners, for one cubic meter: walk around it and add up H × (change of B). */
const trip = (h: number, b: number): number => {
  const corners = [[-h, -b], [h, -b], [h, b], [-h, b], [-h, -b]] as const;
  let sum = 0;
  for (let i = 0; i < 4; i++) for (let k = 0; k < 100; k++) {
    const [h1, b1] = corners[i], [h2, b2] = corners[i + 1];
    sum += (h1 + ((k + 0.5) / 100) * (h2 - h1)) * ((b2 - b1) / 100);
  }
  return sum;
};
/** Watts that a supply delivers to a real coil on this core: voltage times current, all through one cycle. */
const supply = (h: number, b: number, volume: number, each: number): number => {
  const N = 120, S = 0.004, long = volume / S, dt = 1 / each / 400;
  let joules = 0;
  // A quarter of the cycle for each side of the loop.
  for (let i = 0; i < 400; i++) {
    const side = Math.floor(i / 100), part = ((i % 100) + 0.5) / 100;
    const H = [h * (2 * part - 1), h, h * (1 - 2 * part), -h][side], rate = [0, (2 * b) / (100 * dt), 0, (-2 * b) / (100 * dt)][side];
    joules += N * S * rate * ((H * long) / N) * dt;
  }
  return joules * each;
};

/** The response above the Curie temperature, by adding up the echo: a little order, the order that this brings, and so on. */
const echo = (T: number, Tc: number): number => {
  let sum = 0, share = Tc / T;
  for (let i = 0; i < 20000 && share > 1e-9; i++) { sum += share; share *= Tc / T; }
  return sum;
};

/** Magnets with the range of M they can have, in thousands of A/m. */
const RODS = [["steel", 40, 120], ["Alnico", 60, 95], ["cobalt", 50, 140], ["nickel", 15, 48], ["ferrite", 16, 34], ["neodymium", 80, 110]] as const;
/** Curie temperatures in kelvins. */
const CURIE = [["nickel", 627], ["iron", 1043], ["cobalt", 1388], ["gadolinium", 293], ["magnetite", 858]] as const;

const ideas: Idea[] = [
  {
    id: "skin-current", name: "A magnet is a coil in disguise",
    spot: "A magnetized piece with no wire around it, its M, and a question about its field, or about the current that runs around it.",
    teach: [
      "Think of a town where every block of houses has its own guard, and all guards walk around their blocks the same way. Stand in a street between two blocks. One guard comes toward you, the other walks away. On the whole nothing moves along this street. Only on the road around the town is there nobody on the other side. Seen from the air, one single stream goes around the whole town.",
      "The guards are the atoms, each a tiny loop of current. The stream around the town is the current on the magnet's skin. M says how large it is. With M = 1,000,000 A/m, a million amperes run around each meter of the length, or 10,000 around each centimeter.",
      "From here on the magnet is a coil. A long coil with a million ampere-turns on each meter has a field of 1,000,000 × 1.257 millionths = 1.26 teslas, and so has the long rod. A flat disc is like a coil with hardly any length. It can have the same M, and still much less field in its middle.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil has 1,000 turns on each meter and carries 2 A. So 2,000 A run around each meter, just as around a rod with M = 2,000 A/m. Multiply 2,000 by 1.257 millionths before you look. Then make the coil shorter and shorter. Does the field in the middle stay the same?",
      saw: "The endless coil gives 2.51 millitesla, as you worked out. At a length of 20 cm the middle still has 2.46. At 4 cm, as long as it is wide, it has only 1.78. So B = M/(ε₀ c²) belongs to long rods. A flat magnet with the same M makes less.",
    },
    plan: [
      "Read M as a current: so many amperes run around each meter of the magnet's length.",
      "For a piece of length d multiply: I = M d, with d in meters.",
      "Look at the shape. A long rod is a long coil, so B = M/(ε₀ c²), which means M × 1.257 millionths.",
      "The end of a long rod has half of that. A thin disc is a single loop of current.",
      "Compare with 1 tesla. Strong magnets come out near it.",
    ],
    say: {
      ask: "There is no battery in a refrigerator magnet. How can a current run around it?",
      points: ["Each atom is a tiny loop of current that never runs down", "Inside, neighbors run opposite ways and cancel", "At the skin nobody cancels them", "Together that is like one current around the magnet, without a wire and without heat"],
      model: "Every atom in it is a tiny loop of current that never runs down. Where two atoms touch, their currents run opposite ways and cancel. At the skin there is no neighbor, so there the currents are left over, and together they act like one large current around the magnet. No electron travels all the way around, so there is no wire, no battery and no heat.",
    },
    step: "Tiny loops make one big current",
    before: { lesson: "magnets-and-coils", what: "the field inside a long coil, and why a magnet is a coil in disguise" },
    make: (r, level): Made | null => {
      const [stuff, low, high] = r.pick(RODS), M = r.int(low, high) * 10000, inside = K * M;
      if (level === 1) {
        const kind = r.int(0, 2), where = r.pick(["lies in a drawer", "stands on a workbench", "hangs on a thread", "is part of a guitar pickup", "sits in an old meter"]);
        if (kind === 0) return {
          question: `A long, thin ${stuff} magnet ${where}. It is magnetized along its length with M = ${num(M)} A/m. How strong is B in the middle of its inside?`,
          right: { value: inside, why: `Its skin acts like a long coil with ${num(M)} ampere-turns on each meter: ${num(M)} × 1.257 millionths = ${num(inside)} T.` },
          wrong: [
            { value: M / 1e6 / 1.257, why: "You divided by the 1.257. For a coil the field is the ampere-turns on each meter times this number.", mistake: "upside-down", work: [`${num(M / 1e6)} / 1.257 = ${num(M / 1e6 / 1.257)}`] },
            { value: inside / 2, why: "That is the field at the flat end, where only one half of the rod is there to help. In the middle both halves count.", mistake: "one-part-only", work: [`${num(inside)} / 2 = ${num(inside / 2)} T`] },
            { value: 0, why: "No wire carries a current, but every atom does. At the skin these tiny currents are left over.", mistake: "no-wire-nothing", work: ["No battery, no current, no field"] },
            { value: M * 1.257, why: "The constant is 1.257 millionths, not 1.257.", mistake: "unit-slipped", work: [`${num(M)} × 1.257 = ${num(M * 1.257)}`] },
          ],
          typed: { unit: "T", hint: "The rod acts like a long coil. M says how many amperes run around each meter of it. Multiply by 1.257 millionths." },
          solution: [`M = ${num(M)} A/m means that ${num(M)} A run around each meter of the rod.`, "That is a long coil without a wire. Inside a long coil B is the ampere-turns on each meter, times 1.257 millionths.", `${num(M)} × 1.257 millionths = ${num(inside)} T.`],
          sense: "Iron full to the brim would give 2.15 T, so a magnet must come out below that.",
          proof: () => rings(M, -400, 400),
        };
        if (kind === 1) {
          const B = round(inside, 2);
          return {
            question: `Deep inside a long, thin ${stuff} magnet B is ${num(B)} T. No coil is near. How large is its magnetization M?`,
            right: { value: B / K, why: `B = M × 1.257 millionths, so M = ${num(B)} / 1.257 millionths = ${num(B / K)} A/m.` },
            wrong: [
              { value: B / 1.257, why: "You divided by 1.257, but the constant is 1.257 millionths. The answer is a million times larger.", mistake: "unit-slipped", work: [`${num(B)} / 1.257 = ${num(B / 1.257)}`] },
              { value: B * 1.257e6, why: "You multiplied. But B is M times the constant, so to get back to M you have to divide.", mistake: "upside-down", work: [`${num(B)} × 1.257 million = ${num(B * 1.257e6)}`] },
              { value: B * K, why: "You multiplied by the constant once more. B already has it inside.", mistake: "upside-down", work: [`${num(B)} × 1.257 millionths = ${num(B * K)}`] },
            ],
            typed: { unit: AM, hint: "B = M × 1.257 millionths for a long rod. Turn that around." },
            solution: ["Without a coil the whole field comes from the lined-up atoms. In a long rod B = M/(ε₀ c²), which is M × 1.257 millionths.", `So M = ${num(B)} / 1.257 millionths.`, `${num(B)} / 1.257 = ${num(B / 1.257)}, and that many millions is ${num(B / K)} A/m.`],
            sense: "Permanent magnets and magnetized metals have some hundred thousand to 1.7 million A/m.",
            proof: () => B / rings(1, -400, 400),
          };
        }
        const cm = r.pick([1, 2, 2.5, 3, 4, 5, 8]), I = (M * cm) / 100;
        return {
          question: `${capital(an(stuff))} magnet has M = ${num(M)} A/m along its length. How large is the current that acts around ${cm === 1 ? "1 centimeter" : `${cm} centimeters`} of its length?`,
          right: { value: I, why: `Each meter has ${num(M)} A, and ${cm} cm is ${num(cm / 100)} m: ${num(M)} × ${num(cm / 100)} = ${num(I)} A.` },
          wrong: [
            { value: M, why: "That is the current around a whole meter. The question is about a short piece.", mistake: "stopped-early", work: [`M = ${num(M)}`] },
            { value: M * cm, why: "You put in centimeters. M counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(M)} × ${cm} = ${num(M * cm)}`] },
            { value: (M / cm) * 100, why: "You divided by the length. But a longer piece must carry more current around it, not less.", mistake: "upside-down", work: [`${num(M)} / ${num(cm / 100)} = ${num((M / cm) * 100)}`] },
          ],
          typed: { unit: "A", hint: "M is the current around each meter of the length. How many meters are there?" },
          solution: ["M is a current for each meter of length: I = M d.", `Here d = ${cm} cm = ${num(cm / 100)} m.`, `I = ${num(M)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "No house could supply such a current through a wire. The atoms carry it for nothing.",
          // The slice is a magnet of strength M × volume. A loop around it with the same strength is current × area.
          proof: () => { const face = 3e-4; let strength = 0; for (let i = 0; i < 1000; i++) strength += (M * face * cm) / 100 / 1000; return strength / face; },
        };
      }
      if (level === 2) {
        const mm = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), all = (M * mm) / 1000, turns = r.chance(0.5), wide = r.pick([10, 15, 20, 25, 30, 40]);
        const N = r.pick([50, 100, 200, 250, 400, 500]), amps = r.pick([0.5, 1, 2, 2.5, 4, 5]), answer = turns ? all / amps : all / N;
        if (turns ? !Number.isInteger(answer) || answer > 40000 : answer < 0.5 || answer > 300) return null;
        const both = turns ? amps : N;
        return {
          question: `A round ${stuff} magnet is ${wide} mm across and ${mm} mm thick, with M = ${num(M)} A/m through its thickness. You want to replace it by a coil of the same size and shape ${turns ? `whose thin wire carries ${many(amps, "ampere")}. How many turns does it need` : `with ${N} turns. What current does it need`} to act like the magnet?`,
          right: { value: answer, why: `Around the rim run ${num(M)} × ${num(mm / 1000)} = ${num(all)} A. The coil must have as many ampere-turns: ${num(all)} / ${both} = ${num(answer)}.` },
          wrong: [
            { value: all, why: `${num(all)} A is the whole current around the rim. ${turns ? "Each turn of your coil carries only a part of it." : "Your coil sends the same current around many times."}`, mistake: "stopped-early", work: [`${num(M)} × ${num(mm / 1000)} = ${num(all)}`] },
            { value: M / both, why: `You left out the thickness. M is the current around a whole meter, and this magnet is only ${mm} mm thick.`, mistake: "one-part-only", work: [`${num(M)} / ${both} = ${num(M / both)}`] },
            { value: (M * mm) / both, why: "You put in millimeters. M counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(M)} × ${mm} / ${both} = ${num((M * mm) / both)}`] },
            { value: all * both, why: turns ? "You multiplied by the current. But the stronger the current, the fewer turns you need." : "You multiplied by the turns. But the more turns, the smaller the current can be.", mistake: "upside-down", work: [`${num(all)} × ${both} = ${num(all * both)}`] },
          ],
          typed: { unit: turns ? "turns" : "A", hint: "First find the current around the rim: M times the thickness in meters. The coil needs as many ampere-turns." },
          solution: [`The atoms leave a current on the rim: ${num(M)} A on each meter of thickness.`, `The magnet is ${num(mm / 1000)} m thick, so ${num(M)} × ${num(mm / 1000)} = ${num(all)} A run around it.`, `The coil must send as much around the same rim: turns × current = ${num(all)} ampere-turns.`, `${num(all)} / ${both} = ${num(answer)} ${turns ? "turns" : "A"}. The width of ${wide} mm does not matter, because both are equally wide.`],
          sense: all > 1500 ? "A coil of that size would be too hot to touch within a minute. The magnet does it for years and stays cool." : "Such a small coil would get warm. The magnet does it for years and stays cool.",
          // Compare the strengths of the two magnets instead: M × volume against turns × current × area, both added up in rings.
          proof: () => { const R = wide / 2000, volume = area((x) => (2 * Math.PI * x * mm) / 1000, 0, R, 500), face = area((x) => 2 * Math.PI * x, 0, R, 500); return solve((q) => q * both * face - M * volume, 0, 1e6); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const mm = r.pick([0.5, 1, 1.5, 2, 3]), wide = r.pick([12, 15, 18, 20, 25, 30, 40, 50]);
        if (mm / wide > 0.1) return null;
        const I = (M * mm) / 1000, a = wide / 2000, B = (K * I) / (2 * a);
        return {
          question: `A thin ${stuff} disc is ${num(mm)} mm thick and ${wide} mm across, with M = ${num(M)} A/m through its thickness. It is so flat that its rim acts like a single loop of current, and in the middle of a loop with radius a the field is I/(2 a) × 1.257 millionths. How strong is B in the middle of the disc?`,
          right: { value: B, why: `Around the rim run ${num(M)} × ${num(mm / 1000)} = ${num(I)} A. With a = ${num(a)} m the loop gives ${num(I)} / ${num(2 * a)} × 1.257 millionths = ${num(B)} T.` },
          wrong: [
            { value: inside, why: "That is the rule for a long rod. There the current goes around all along the length. Here it has only a thin rim to run on.", mistake: "one-part-only", work: [`${num(M)} × 1.257 millionths = ${num(inside)} T`] },
            { value: B / 2, why: `You put the whole width of ${wide} mm where the radius belongs.`, mistake: "upside-down", work: [`${num(I)} / (2 × ${num(2 * a)}) × 1.257 millionths = ${num(B / 2)} T`] },
            { value: I, why: `${num(I)} A is the current around the rim. One step is left: the field that it makes in the middle.`, mistake: "stopped-early", work: [`${num(M)} × ${num(mm / 1000)} = ${num(I)}`] },
            { value: B / 1000, why: "Millimeters and meters got mixed on the way, so the field came out a thousand times too small.", mistake: "unit-slipped", work: [`${num(I)} / ${wide} × 1.257 millionths = ${num(B / 1000)}`] },
          ],
          typed: { unit: "T", hint: "Two steps. First the current around the rim, I = M × thickness in meters. Then the field in the middle of that loop." },
          solution: [`The current around the rim is I = M d = ${num(M)} × ${num(mm / 1000)} = ${num(I)} A.`, `The radius is half of ${wide} mm, so a = ${num(a)} m and 2 a = ${num(2 * a)} m.`, `In the middle of the loop B = ${num(I)} / ${num(2 * a)} × 1.257 millionths = ${num(B)} T.`, `A long rod with the same M would have ${num(inside)} T.`],
          sense: "A flat magnet is a coil with hardly any length. That is why thin magnets are weak in their middle, however good the material is.",
          proof: () => rings(M, -mm / wide, mm / wide),
        };
      }
      if (kind === 1) {
        const B = round(inside / 2, 2), cm = r.pick([1, 2, 5, 10]), I = ((2 * B) / K) * (cm / 100);
        return {
          question: `You hold a field meter against the flat end of a very long ${stuff} magnet, magnetized along its length, and read ${num(B)} T. How large is the current that acts around ${cm === 1 ? "each centimeter" : `every ${cm} cm`} of its length?`,
          right: { value: I, why: `At the end only one half of the rod helps, so inside there are ${num(2 * B)} T. That needs M = ${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)} A/m, and on ${cm} cm ${num(I)} A.` },
          wrong: [
            { value: I / 2, why: "You took the reading for the field inside. The end of a long coil has only half of that, because the rod goes on to one side only.", mistake: "one-part-only", work: [`${num(B)} / 1.257 millionths = ${num(B / K)}`, `${num(B / K)} × ${num(cm / 100)} = ${num(I / 2)} A`] },
            { value: (2 * B) / K, why: "That is M, the current around a whole meter.", mistake: "stopped-early", work: [`${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)}`] },
            { value: I / 4, why: "You halved the reading where you should double it. The field inside is larger than at the end.", mistake: "upside-down", work: [`${num(B)} / 2 = ${num(B / 2)} T`, `${num(B / 2)} / 1.257 millionths × ${num(cm / 100)} = ${num(I / 4)} A`] },
          ],
          typed: { unit: "A", hint: "A long rod is a long coil. How does the field at the end of a long coil compare with the field in its middle?" },
          solution: ["The rod acts like a long coil. In your mind, put a second such rod against the end where you measure. Then you would be in the middle, and each half gives the same.", `So the field deep inside is twice the reading: 2 × ${num(B)} = ${num(2 * B)} T.`, `M = ${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)} A/m.`, `On ${cm} cm of length that is ${num((2 * B) / K)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "No house could supply such a current through a wire. The atoms carry it for nothing.",
          proof: () => (B / rings(1, 0, 4000)) * (cm / 100),
        };
      }
      const [other, l2, h2] = r.pick(RODS), M2 = r.int(l2, h2) * 10000;
      if (other === stuff) return null;
      const against = r.chance(0.35), s = against ? -1 : 1;
      return {
        question: `A long ${stuff} rod with M = ${num(M)} A/m fits snugly into a long ${other} tube with M = ${num(M2)} A/m. Both are magnetized along the axis, ${against ? "in opposite directions" : "the same way"}. How strong is B in the middle of the inner rod?`,
        right: { value: inside, why: `The tube has two skins, one outside and one inside, with equal currents that run opposite ways. In its bore they cancel. The rod's own ${num(M)} × 1.257 millionths = ${num(inside)} T are left.` },
        wrong: [
          { value: Math.abs(M + s * M2) * K, why: "You counted the outer skin of the tube. Its inner skin carries the same current the other way around, and in the bore the two cancel.", mistake: "one-part-only", work: [`${num(M)} ${against ? "−" : "+"} ${num(M2)} = ${num(M + s * M2)} A/m`, `Times 1.257 millionths, that is ${num(Math.abs(M + s * M2) * K)} T.`] },
          { value: Math.abs(M - s * M2) * K, why: "You counted only the inner skin of the tube. Its outer skin goes around you as well, and the two cancel.", mistake: "one-part-only", work: [`${num(M)} ${against ? "+" : "−"} ${num(M2)} = ${num(M - s * M2)} A/m`, `Times 1.257 millionths, that is ${num(Math.abs(M - s * M2) * K)} T.`] },
          { value: M2 * K, why: "That is the field inside the wall of the tube. The question is about the rod.", mistake: "stopped-early", work: [`${num(M2)} × 1.257 millionths = ${num(M2 * K)} T`] },
        ],
        typed: { unit: "T", hint: "Draw the skin currents: one around the rod, and two on the tube, outside and inside. Which way does each of them run?" },
        solution: [`The rod has a current of ${num(M)} A on each meter around its skin.`, `The tube has ${num(M2)} A on each meter around its outer skin. Around its inner skin, where its atoms also end, the same amount runs the other way.`, "Seen from the bore, these two are long coils with opposite currents, one around the other. In the middle their fields cancel.", `Only the rod's own current is left: ${num(M)} × 1.257 millionths = ${num(inside)} T.`],
        sense: "Take the rod out, and there is no field in the bore at all, though it lies in the middle of a strong magnet.",
        proof: () => rings(M, -400, 400) + rings(s * M2, -300, 300) - rings(s * M2, -400, 400),
      };
    },
  },
  {
    id: "leftover-current", name: "What is left over inside",
    spot: "The magnetization changes from place to place: two pieces side by side, M that falls off across a block, or a formula with ∂M in it.",
    teach: [
      "Two people stand on either side of a fence, and each passes buckets along it, one to the north, the other to the south. If both pass 9 buckets a minute, on the whole nothing travels along the fence. If one passes 9 and the other 6, then 3 buckets a minute go north. Nobody planned that. It is what is left when two unequal things nearly cancel.",
      "Now with a magnet. The left part has M = 900,000 A/m, the right part 600,000, both upward. On each meter of the seam 900,000 A run one way and 600,000 come back. So 300,000 are left over. If M falls little by little instead, over 3 cm, the same 300,000 A are spread over those 3 cm. That makes 10 million on each square meter, or 10 A on each square millimeter.",
      "So the current inside is as large as M changes in each meter sideways. Sideways is important. Put a weaker piece on top of a stronger one, both magnetized upward. Their currents go around at different heights and never run along one another. So nothing is left over. That is what j_y = ∂M_x/∂z − ∂M_z/∂x says: each part of M counts only where it changes across its own direction.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "Take the height of this hill for M, pointing up, in a long block, and the distance for the way across the block. M is strongest in the middle. Where is the leftover current largest: in the middle, partway to the side, or far out? The second curve tells how fast M changes.",
      saw: "In the middle M is largest, and nothing is left over, because there neighbors are equal. The change is steepest partway down each side, and there the current is largest. The curve has opposite signs left and right. So on the left the current comes toward you, and on the right it runs away from you.",
    },
    plan: [
      "Sketch the arrows of M, and find where they change from one place to the next.",
      "Ask whether the change goes across the arrows. A change along the arrows leaves nothing over.",
      "Take the difference of the two neighbors, with signs if the arrows point opposite ways.",
      "At a sharp seam that difference is the current on each meter. If M changes slowly, divide by the distance.",
      "Direction: thumb along M, fingers along the current. The stronger side wins at the seam.",
    ],
    say: {
      ask: "If every atom's current runs in a closed little circle, how can there be a current through the middle of a magnet?",
      points: ["Between two atoms their currents run opposite ways", "If the two are equally strong, nothing is left", "If one is stronger, the difference is left over", "So a current appears where M changes sideways, though no electron travels far"],
      model: "Every atom only runs its own little circle. But between two atoms the current of the one goes up while that of the other comes down. If the left one is stronger, the two do not cancel, and a bit is left over. Add this up along the whole seam and it acts like a real current, though no single electron has traveled along it.",
    },
    step: "How much is left over?",
    before: { lesson: "flux-and-circulation", what: "what the curl of a field is: how much is left when you go once around a tiny square" },
    make: (r, level): Made | null => {
      const [stuff, low, high] = r.pick(RODS), M1 = r.int(low, high) * 10000;
      if (level === 1) {
        const M2 = r.int(low, high) * 10000, against = r.chance(0.35), cm = r.pick([1, 2, 3, 5, 10]), d = cm / 100, s = against ? -1 : 1, left = M1 - s * M2;
        if (Math.abs(left) < 0.12 * M1) return null;
        const flat = Math.abs(left) * d, up = Math.max(M1, M2), low1 = Math.min(M1, M2), wrongSum = Math.abs(M1 + s * M2) * d;
        return {
          question: `Two square ${stuff} bars stand side by side and touch along one face. The left one has M = ${num(M1)} A/m, the right one ${num(M2)} A/m. ${against ? "The left one is magnetized upward, the right one downward" : "Both are magnetized upward"}. How large is the current that is left over along ${cm === 1 ? "each centimeter" : `${cm} cm`} of the height of the seam?`,
          right: { value: flat, why: against ? `Opposite magnets have currents that run the same way along the seam, so they add: ${num(M1)} + ${num(M2)} = ${num(left)} A on each meter, which is ${num(flat)} A on ${cm} cm.` : `Along the seam the two currents run opposite ways: ${num(up)} − ${num(low1)} = ${num(Math.abs(left))} A on each meter, which is ${num(flat)} A on ${cm} cm.` },
          wrong: [
            { value: wrongSum, why: against ? "You took the difference. That is right for bars that point the same way. Turn one over, and its current turns around too." : "You added the two. That would be right if they pointed opposite ways. Here the currents at the seam run against each other.", mistake: "lost-direction", work: [against ? `${num(up)} − ${num(low1)} = ${num(up - low1)} A/m` : `${num(M1)} + ${num(M2)} = ${num(M1 + M2)} A/m`, `Times ${num(d)} m, that is ${num(wrongSum)} A.`] },
            { value: 0, why: against ? "They would cancel if both bars pointed the same way and were equally strong. Here they even help each other." : "They would cancel only if both bars were equally strong.", mistake: "always-cancel", work: ["Neighbors cancel: 0"] },
            { value: Math.abs(left), why: `That is the current along a whole meter of the seam. The question asks for ${cm} cm.`, mistake: "stopped-early", work: [against ? `${num(M1)} + ${num(M2)} = ${num(left)}` : `${num(up)} − ${num(low1)} = ${num(up - low1)}`] },
            { value: M1 * d, why: "That is the current of the left bar alone. The right one runs along the same seam.", mistake: "one-part-only", work: [`${num(M1)} × ${num(d)} = ${num(M1 * d)} A`] },
          ],
          typed: { unit: "A", hint: `Sketch the current around each bar with your right hand, thumb along M. Do the two run ${against ? "against each other or together" : "together or against each other"} at the seam?` },
          solution: [`Around each meter of the left bar run ${num(M1)} A, and around the right one ${num(M2)} A.`, against ? "Seen from above, the left one goes around counterclockwise and the right one clockwise. At the seam both run the same way, so they add up." : "Seen from above, both go around counterclockwise. At the seam the left one runs away from you and the right one toward you, so the smaller one is taken away.", `That leaves ${against ? `${num(M1)} + ${num(M2)}` : `${num(up)} − ${num(low1)}`} = ${num(Math.abs(left))} A on each meter.`, `On ${cm} cm of height it is ${num(Math.abs(left))} × ${num(d)} = ${num(flat)} A.`],
          sense: against ? "Between two regions of iron that point opposite ways it is just like this. The leftover current there is twice that of each region." : "If the right bar were not there at all, all of the left one's current would be left. That is the ordinary skin of a magnet.",
          // Let M change over smoothly within a thin layer, and add up the current in the layer.
          proof: () => Math.abs(area((x) => -slope((q) => (M1 + s * M2) / 2 + ((s * M2 - M1) / 2) * Math.tanh(q), x, 1e-4), -20, 20, 1000)) * d,
        };
      }
      if (level === 2) {
        const M2 = r.int(0, high - 1) * 10000, mm = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), drop = M1 - M2, j = drop / (mm / 1000) / 1e6;
        if (drop < 0.15 * M1 || drop % 50000 !== 0 || j < 1) return null;
        const why = r.pick(["was heated on one side", "was held against a strong magnet with one side only", "has cooled unevenly", ...(["steel", "cobalt", "nickel"].includes(stuff) ? ["was hammered on one side"] : [])]);
        return {
          question: `${capital(an(stuff))} block ${why}. Now it is magnetized unevenly. M points upward everywhere, but it falls evenly from ${num(M1)} A/m at the left face to ${M2 === 0 ? "zero" : `${num(M2)} A/m`} at the right face, ${mm} mm away. How many amperes run through each square millimeter inside?`,
          right: { value: j, why: `M changes by ${num(drop)} A/m over ${num(mm / 1000)} m. That is ${num(drop / (mm / 1000))} A on each square meter, and a square meter has a million square millimeters: ${num(j)} A.` },
          wrong: [
            { value: M1 / (mm / 1000) / 1e6, why: "You divided the strong side alone. What counts is how much M changes on the way.", mistake: "one-part-only", work: [`${num(M1)} / ${num(mm / 1000)} / 1,000,000 = ${num(M1 / (mm / 1000) / 1e6)} A`] },
            { value: 0, why: "The tiny currents cancel only between equal neighbors. Here each one is a little weaker than the one on its left.", mistake: "always-cancel", work: ["Inside, all neighbors cancel: 0"] },
            { value: drop / (mm / 1000), why: "That is the current through a whole square meter. A square millimeter is a millionth of that.", mistake: "unit-slipped", work: [`${num(drop)} / ${num(mm / 1000)} = ${num(drop / (mm / 1000))}`] },
            { value: (drop * (mm / 1000)) / 1e6, why: "You multiplied by the distance. But the same change over a longer way makes each step smaller, and so the current.", mistake: "upside-down", work: [`${num(drop)} × ${num(mm / 1000)} / 1,000,000 = ${num((drop * (mm / 1000)) / 1e6)} A`] },
          ],
          typed: { unit: "A/mm²", hint: "The current through each square meter is the change of M in each meter sideways. Then go from square meters to square millimeters." },
          solution: ["Cut the block into thin upright slices in your mind. Each slice has a current around it, and each is a little weaker than its left neighbor. So a bit is left over at every cut.", `From face to face M changes by ${num(M1)} − ${num(M2)} = ${num(drop)} A/m, over ${num(mm / 1000)} m.`, `In each meter sideways that is ${num(drop)} / ${num(mm / 1000)} = ${num(drop / (mm / 1000))}, and this is the current through each square meter.`, `Divide by a million for a square millimeter: ${num(j)} A.`],
          sense: "The copper cables in a house carry about 6 A on each square millimeter and get warm. This current makes no heat at all.",
          // Count the leftovers of 1,000 slices, for a block 1 m high, and share them out over the area.
          proof: () => { const slices = 1000, at = (i: number) => M1 - (drop * (i + 0.5)) / slices; let left = 0; for (let i = 0; i + 1 < slices; i++) left += at(i) - at(i + 1); return left / (((slices - 1) / slices) * mm * 1000); },
        };
      }
      if (r.chance(0.5)) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 20]), part = r.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), rr = round(R * part, 4), share = part * part, cm = r.pick([1, 2, 5]), all = (M1 * cm) / 100, I = all * share;
        return {
          question: `A long ${stuff} rod has a radius of ${R} mm. M points along the axis. It is ${num(M1)} A/m in the middle and falls off as M = ${num(M1)} (1 − r²/R²), so that it is zero at the skin. How large is the current that circles inside the inner ${num(rr)} mm, on ${cm} cm of the length?`,
          right: { value: I, why: `Going out from the axis, M falls from ${num(M1)} to ${num(M1 * (1 - share))} A/m. The difference, ${num(M1 * share)} A on each meter, is what circles in there. On ${cm} cm that is ${num(I)} A.` },
          wrong: [
            { value: all * (1 - share), why: `That is the current that circles farther out, between ${num(rr)} mm and the skin. The larger the inner part, the more current must circle in it.`, mistake: "upside-down", work: [`${num(M1)} × (1 − ${num(share)}) = ${num(M1 * (1 - share))} A/m`, `${num(M1 * (1 - share))} × ${num(cm / 100)} = ${num(all * (1 - share))} A`] },
            { value: all, why: "That is all the current from the axis to the skin. Only a part of it circles within the inner part.", mistake: "one-part-only", work: [`${num(M1)} × ${num(cm / 100)} = ${num(all)} A`] },
            { value: 0, why: "It would be zero if M were the same everywhere inside. But M falls off, so each ring of atoms is a little weaker than the one inside it.", mistake: "always-cancel", work: ["There is current only on the skin: 0 inside"] },
          ],
          typed: { unit: "A", hint: "The current between two circles, on each meter of length, is the difference of M between them. How large is M on the axis, and how large at the edge of the inner part?" },
          solution: ["Going outward, each thin ring of atoms is a little weaker than the one before. The difference is left over as a current around the axis.", `So between the axis and r the current on each meter is M(0) − M(r). At r = ${num(rr)} mm, r²/R² is ${num(share)}, and M(r) = ${num(M1)} × ${num(1 - share)} = ${num(M1 * (1 - share), 5)} A/m.`, `The difference is ${num(M1)} − ${num(M1 * (1 - share), 5)} = ${num(M1 * share)} A on each meter.`, `On ${cm} cm that is ${num(M1 * share)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "There is no current on the skin of this rod, because M is zero there already. All of it is spread through the inside.",
          proof: () => (area((x) => -slope((q) => M1 * (1 - (q / R) ** 2), x), 0, rr, 500) * cm) / 100,
        };
      }
      const a = r.not(-9, 9, [0]), c = r.not(-9, 9, [0]), b = r.not(-9, 9, [0]), e = r.not(-9, 9, [0]), j = a - c;
      if (j === 0 || a + c === 0 || Math.abs(c) === Math.abs(a) || b + a === c || b - e === 0 || Math.abs(b - e) === Math.abs(j)) return null;
      const lead = (k: number, name: string) => `${k < 0 ? "−" : ""}${Math.abs(k) === 1 ? "" : `${Math.abs(k)} `}${name}`, then = (k: number, name: string) => `${k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : `${Math.abs(k)} `}${name}`;
      const say = (n: number) => `j_y = ${num(n)}`, less = (p: number, q: number) => `${num(p)} − ${q < 0 ? `(${num(q)})` : num(q)}`;
      return {
        question: `Inside a magnet M_x = ${lead(a, "z")} ${then(b, "x")} and M_z = ${lead(c, "x")} ${then(e, "z")}, all in fitting units. What is the hidden current j_y = ∂M_x/∂z − ∂M_z/∂x?`,
        right: { text: say(j), value: j, why: `M_x changes by ${num(a)} for each step along z, and M_z by ${num(c)} for each step along x. So j_y = ${less(a, c)} = ${num(j)}.` },
        wrong: [
          { text: say(-j), value: -j, why: "The two terms changed places. The change of M_x along z comes first, and that of M_z along x is taken away from it.", mistake: "lost-direction", work: [`${less(c, a)} = ${num(-j)}`] },
          { text: say(a + c), value: a + c, why: "You added the two. There is a minus between them, because the currents of the two pairs of neighbors run opposite ways.", mistake: "lost-direction", work: [`${num(a)} + ${c < 0 ? `(${num(c)})` : num(c)} = ${num(a + c)}`] },
          { text: say(b - e), value: b - e, why: "You took the changes along M's own direction, M_x along x and M_z along z. Those leave nothing over.", mistake: "one-part-only", work: [`${less(b, e)} = ${num(b - e)}`] },
          { text: say(a), value: a, why: "That is only the first term. M_z changes sideways as well.", mistake: "one-part-only", work: [`∂M_x/∂z = ${num(a)}`] },
        ],
        solution: ["Read each term in words. ∂M_x/∂z asks: how much does the part along x change when I take one step along z? Keep x fixed meanwhile.", `In M_x only the ${lead(a, "z")} changes then, by ${num(a)} for each step. The ${lead(b, "x")} stays as it is.`, `∂M_z/∂x in the same way: one step along x changes M_z by ${num(c)}. The ${lead(e, "z")} stays.`, `j_y = ${less(a, c)} = ${num(j)}.`],
        sense: `The numbers ${num(b)} and ${num(e)} never come in. They say how M changes along its own direction, and there the tiny loops do not touch side by side.`,
        // Once around a small square in the plane of z and x: along z first, then along x, then back.
        proof: () => {
          const Mx = (x: number, z: number) => a * z + b * x, Mz = (x: number, z: number) => c * x + e * z, w = 0.01, x0 = 0.3, z0 = 0.7, go = (f: (t: number) => number) => area(f, 0, w, 20);
          return (go((t) => Mz(x0, z0 + t)) + go((t) => Mx(x0 + t, z0 + w)) - go((t) => Mz(x0 + w, z0 + t)) - go((t) => Mx(x0 + t, z0))) / (w * w);
        },
      };
    },
  },
  {
    id: "h-bookkeeping", name: "H counts the coil, B is what there is",
    spot: "A coil on a core or a ring, with turns, a current and a length. H, B or M is asked, or iron is compared with wood.",
    teach: [
      "Imagine a household with two notebooks. In one you write only what you earn yourself. In the other stands what is really in the house, with the gifts of a rich aunt. H is the first notebook: your turns, your amperes. B is the second. The aunt is the iron.",
      "Take a ring half a meter around, with 100 turns and 0.5 A. Walk once around inside it, and you have gone around 50 ampere-turns. Spread over half a meter that is H = 100 A/m. It is the same in a ring of wood, of iron or of cheese. In wood B is 100 × 1.257 millionths, about a ten-thousandth of a tesla. In good iron the atoms add an M of perhaps 500,000 A/m. Then B = (100 + 500,000) × 1.257 millionths = 0.63 T.",
      "So the iron multiplied the field by about 5,000. This number is the relative permeability. It is a handy word for what happened here, and no law. When every atom is in line, M stands at its greatest value, and more of your own current adds only its own small share.",
    ],
    see: {
      demo: { plot: "gapmagnet" },
      guess: "Look only at the curve “What the iron does”. At H = 300 A/m it stands at about 1.3 T. Now go ten times as far, to 3,000 A/m. Will B be ten times as large?",
      saw: "It goes from 1.3 T to only 1.7 T. In the first 300 A/m three quarters of this iron came into line. By 1,000 A/m the last quarter has followed, and then there is nobody left to line up.",
    },
    plan: [
      "Find H first: turns times current, divided by the length once around. The core does not matter.",
      "Ask what the atoms add. That is M, or a factor when the field is weak.",
      "B = (H + M) × 1.257 millionths. With a factor: B = factor × H × 1.257 millionths.",
      "Check that B is not beyond what the atoms can give, about 2 T for iron.",
    ],
    say: {
      ask: "Why do physicists need H at all, when B is the field that really pushes?",
      points: ["B comes from the wires and from the atoms together", "The current in the wires can be read off a meter, the atoms' currents cannot", "H is made so that around a closed path it counts only the wires", "In a closed ring it gives you one part of B at once, and what is left is the iron's"],
      model: "B is the real field, but it has two makers, my coil and the atoms. I can read the current in my coil off a meter, and nobody can read off the currents of the atoms. H is made so that once around a closed path it counts only my own ampere-turns. So in a closed ring I know H at once. Then I measure B, and what B has beyond that must come from the iron.",
    },
    step: "A bookkeeping field called H",
    before: { lesson: "dielectrics", what: "the same trick with electric fields: move the hidden charges to the other side of the equation" },
    make: (r, level): Made | null => {
      const cm = r.pick([20, 25, 30, 40, 50, 60, 80]), l = cm / 100, N = r.pick([50, 80, 100, 150, 200, 250, 300, 400, 500]), I = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), H = (N * I) / l;
      const [stuff, factors, top] = r.pick([["soft iron", [1000, 2000, 3000, 4000, 5000], 1.2], ["ferrite", [1500, 2000, 2500, 3000], 0.35], ["nickel", [100, 200, 300, 500], 0.4], ["permalloy", [10000, 20000, 50000], 0.7], ["silicon steel", [2000, 4000, 6000, 7000], 1.2]] as const), k = r.pick(factors), B = k * H * K;
      const walk = (h: number) => area(() => h, 0, l, 200);
      if (level === 1) {
        if (!Number.isInteger(H) || H < 10) return null;
        const kind = r.int(0, 2), ring = `A ring of ${stuff} is ${cm} cm around`, extra = `The core makes the field ${num(k)} times stronger than wood would.`;
        if (kind === 0) return {
          question: `${ring}. It carries ${N} turns of wire with ${many(I, "ampere")}. ${extra} How large is H in the core?`,
          right: { value: H, why: `H counts only the coil: ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. The core has no say in it.` },
          wrong: [
            { value: H * k, why: `You put the ${num(k)} into H. The extra field of the atoms is in B. H is the same as in a wooden ring.`, mistake: "h-is-b", work: [`${N} × ${num(I)} / ${num(l)} = ${num(H)}`, `${num(H)} × ${num(k)} = ${num(H * k)}`] },
            { value: N * I, why: `${num(N * I)} ampere-turns is the sum of H all the way around. Share it out over the ${num(l)} m.`, mistake: "stopped-early", work: [`${N} × ${num(I)} = ${num(N * I)}`] },
            { value: N * I * l, why: "You multiplied by the length. But on a longer ring the same ampere-turns are spread more thinly.", mistake: "upside-down", work: [`${N} × ${num(I)} × ${num(l)} = ${num(N * I * l)}`] },
            { value: I / l, why: "Every turn counts anew. The path around the ring passes through the coil's loops, all of them.", mistake: "one-part-only", work: [`${num(I)} / ${num(l)} = ${num(I / l)}`] },
          ],
          typed: { unit: AM, hint: "Walk once around inside the ring and add up H. What do you get? Then divide by the length of the way." },
          solution: [`Once around inside the ring H adds up to the ampere-turns: ${N} × ${num(I)} = ${num(N * I)}.`, `H is the same all the way, and the way is ${num(l)} m. So H = ${num(N * I)} / ${num(l)} = ${num(H)} A/m.`, `The ${num(k)} belongs to B. It is not needed here.`],
          sense: "Take the core out and put in a wooden one, and the meter for the current shows the same. So H is the same too.",
          proof: () => solve((h) => walk(h) - N * I, 0, 1e6),
        };
        const turns = kind === 2;
        return {
          question: `${ring}. ${turns ? `The wire can carry ${many(I, "ampere")}. How many turns` : `It carries ${N} turns. What current`} do you need for H = ${num(H)} A/m in the core? ${extra}`,
          right: { value: turns ? N : I, why: `Once around you need ${num(H)} × ${num(l)} = ${num(N * I)} ampere-turns. ${turns ? `With ${num(I)} A that takes ${N} turns.` : `With ${N} turns that takes ${num(I)} A.`}` },
          wrong: [
            { value: (turns ? N : I) / k, why: `You let the core help by its ${num(k)} times. It helps with B. H has to come from the coil alone.`, mistake: "h-is-b", work: [`${num(N * I)} / ${turns ? num(I) : N} = ${turns ? N : num(I)}`, `${turns ? N : num(I)} / ${num(k)} = ${num((turns ? N : I) / k)}`] },
            { value: turns ? H / I : H / N, why: `You left out the length. ${num(H)} A/m are needed on every meter, and the ring has only ${num(l)} m.`, mistake: "one-part-only", work: [`${num(H)} / ${turns ? num(I) : N} = ${num(turns ? H / I : H / N)}`] },
            { value: N * I, why: "That is the number of ampere-turns, current and turns multiplied. One step is left.", mistake: "stopped-early", work: [`${num(H)} × ${num(l)} = ${num(N * I)}`] },
            { value: (turns ? H / I : H / N) / l, why: "You divided by the length. But a longer ring needs more ampere-turns, not fewer.", mistake: "upside-down", work: [`${num(H)} / ${num(l)} / ${turns ? num(I) : N} = ${num((turns ? H / I : H / N) / l)}`] },
          ],
          typed: { unit: turns ? "turns" : "A", hint: "H times the way around gives the ampere-turns that the coil must have." },
          solution: [`Once around, H adds up to ${num(H)} × ${num(l)} = ${num(H * l)} ampere-turns.`, `So turns × current = ${num(H * l)}. ${num(H * l)} / ${turns ? num(I) : N} = ${turns ? `${N} turns` : `${num(I)} A`}.`, "The core only decides how large B becomes at this H."],
          sense: "Wood, iron or air: the coil has to do this much in every case.",
          proof: () => solve((q) => walk(H) - q * (turns ? I : N), 0, 1e6),
        };
      }
      if (level === 2) {
        if (B > top || B < 0.02 || H < 5) return null;
        if (r.chance(0.55)) return {
          question: `A ${stuff} ring is ${cm} cm around, with ${N} turns that carry ${many(I, "ampere")}. In such a weak field the core has a relative permeability of ${num(k)}. How strong is B in it?`,
          right: { value: B, why: `H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. In wood that would be ${num(H * K)} T, and the core makes it ${num(k)} times as much: ${num(B)} T.` },
          wrong: [
            { value: H * K, why: "That is B in a wooden ring. The atoms of the core have not been counted.", mistake: "one-part-only", work: [`${num(H)} × 1.257 millionths = ${num(H * K)} T`] },
            { value: H * k, why: `You multiplied H by ${num(k)}, and that is not in teslas yet. The constant 1.257 millionths is missing.`, mistake: "h-is-b", work: [`${num(H)} × ${num(k)} = ${num(H * k)}`] },
            { value: B * l, why: `You left out the length of ${num(l)} m. H is the ampere-turns on each meter.`, mistake: "one-part-only", work: [`${N} × ${num(I)} = ${num(N * I)}`, `${num(N * I)} × ${num(k)} × 1.257 millionths = ${num(B * l)} T`] },
            { value: B * l * l, why: "You multiplied by the length instead of dividing. The same coil on a longer ring makes a weaker field.", mistake: "upside-down", work: [`${num(N * I)} × ${num(l)} = ${num(N * I * l)}`, `${num(N * I * l)} × ${num(k)} × 1.257 millionths = ${num(B * l * l)} T`] },
          ],
          typed: { unit: "T", hint: "First H from the coil, then B = factor × H × 1.257 millionths." },
          solution: [`H comes from the coil alone: ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m.`, `In a wooden ring B would be ${num(H)} × 1.257 millionths = ${num(H * K)} T.`, `The atoms line up and make it ${num(k)} times as strong: ${num(H * K)} × ${num(k)} = ${num(B)} T.`],
          sense: `Only one part in ${num(k)} of this field is the coil's own. All the rest comes from the atoms that it has lined up.`,
          // Skin current instead: the atoms carry (k − 1) H around each meter, and the coil adds its own H.
          proof: () => rings((k - 1) * H, -400, 400) + rings(H, -400, 400),
        };
        const seen = round(B, 2), M = seen / K - H, factor = seen / (K * H);
        return {
          question: `You test a ring of ${stuff}. It is ${cm} cm around and has ${N} turns. When you send ${many(I, "ampere")} through them, a second coil shows that B has risen from zero to ${num(seen)} T. How many times stronger is that than in a wooden ring with the same coil and current?`,
          right: { value: factor, why: `H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. In wood that makes ${num(H * K)} T, and ${num(seen)} T is ${num(factor)} times as much.` },
          wrong: [
            { value: 1, why: "H would be the same in both rings, and that is what the coil decides. B also has the lined-up atoms in it.", mistake: "h-is-b", work: ["Same coil, same current, same field"] },
            { value: seen / H, why: "You divided B by H. They are in different units, so this is no plain number yet. Turn H into the field it makes in wood first.", mistake: "h-is-b", work: [`${num(seen)} / ${num(H)} = ${num(seen / H)}`] },
            { value: factor / l, why: `You used ${num(N * I)} ampere-turns for H. They are spread over ${num(l)} m, so H is larger.`, mistake: "one-part-only", work: [`${N} × ${num(I)} = ${num(N * I)}`, `${num(seen)} / (${num(N * I)} × 1.257 millionths) = ${num(factor / l)}`] },
            { value: 1 / factor, why: "You divided the wrong way around. The iron makes the field larger.", mistake: "upside-down", work: [`Wood ${num(H * K)} T, iron ${num(seen)} T: ${num(1 / factor)}`.replace("iron", stuff)] },
          ],
          typed: { unit: "times", hint: "Work out H from the coil, then the B that wood would have, H × 1.257 millionths. Then compare." },
          solution: [`The coil gives H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m, with any core.`, `Wood has no atoms that line up, so there B = ${num(H)} × 1.257 millionths = ${num(H * K)} T.`, `The ${stuff} shows ${num(seen)} T. That is ${num(factor)} times as much.`],
          sense: "This number, the relative permeability, is some hundreds for nickel, some thousands for good iron, and even more for the best alloys.",
          proof: () => (rings(M, -400, 400) + rings(H, -400, 400)) / rings(H, -400, 400),
        };
      }
      if (r.chance(0.55)) {
        // The last number is the weakest H that really brings nearly all of this material into line.
        const [core, Ms, facts, least] = r.pick([["soft iron", 1710000, [2000, 3000, 5000], 50000], ["cobalt", 1420000, [200, 250], 100000], ["nickel", 490000, [200, 300, 500], 10000], ["permalloy", 850000, [20000, 50000], 1000], ["ferrite", 350000, [1500, 2000, 3000], 2000]] as const);
        // Weak enough at first for the factor to hold, and so strong afterwards that it fails.
        const fits = [...facts].flatMap((f) => [5, 10, 20, 50, 100, 200].flatMap((weak) => [50, 100, 200, 400, 500, 1000].map((times) => ({ f, weak, times })))).filter((c) => c.f * c.weak <= 0.3 * Ms && c.f * c.weak * c.times >= 1.5 * (c.weak * c.times + Ms) && c.weak * c.times >= least && c.weak * c.times <= 200000);
        const { f, weak, times } = r.pick(fits), strong = weak * times, B1 = f * weak * K, naive = B1 * times, now = K * (strong + Ms);
        return {
          question: `A ring of ${core} with a coil has H = ${weak} A/m in it, and B is ${num(B1)} T. Now the current is turned up ${num(times)} times. That is enough to line up every atom, and then M is ${num(Ms)} A/m. How strong is B?`,
          right: { value: now, why: `H grows to ${num(strong)} A/m, but M stops at ${num(Ms)}. So B = ${num(strong + Ms)} × 1.257 millionths = ${num(now)} T.` },
          wrong: [
            { value: naive, why: `You let B grow ${num(times)} times along with the current. But there are only so many atoms to line up.`, mistake: "grows-evenly", work: [`${num(B1)} × ${num(times)} = ${num(naive)} T`] },
            { value: K * strong, why: "That is only the coil's own share. The lined-up atoms are still there.", mistake: "one-part-only", work: [`${num(strong)} × 1.257 millionths = ${num(K * strong)} T`] },
            { value: B1 + K * strong, why: "You added the coil's new share to the old field. But the atoms have gone on lining up as well, until none was left.", mistake: "one-part-only", work: [`${num(B1)} + ${num(K * strong)} = ${num(B1 + K * strong)} T`] },
            { value: Ms + strong, why: "That is H + M in amperes per meter. For teslas multiply by 1.257 millionths.", mistake: "stopped-early", work: [`${num(strong)} + ${num(Ms)} = ${num(Ms + strong)}`] },
          ],
          typed: { unit: "T", hint: "Find H and M separately for the strong current. H grows with the current. M cannot go beyond full order. Then B = (H + M) × 1.257 millionths." },
          solution: [`H belongs to the coil, so it does grow ${num(times)} times: ${weak} × ${num(times)} = ${num(strong)} A/m.`, `M belongs to the atoms. When all are lined up it is ${num(Ms)} A/m, and no current brings it higher.`, `H + M = ${num(strong)} + ${num(Ms)} = ${num(strong + Ms)} A/m.`, `B = ${num(strong + Ms)} × 1.257 millionths = ${num(now)} T.`],
          sense: `The ${num(times)} times stronger current gave only ${num(now / B1, 2)} times the field. This is what saturation means.`,
          proof: () => rings(strong, -500, 500) + rings(Ms, -400, 400),
        };
      }
      const L0 = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), fac = r.pick([500, 800, 1000, 2000, 3000]), amps = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), L = (L0 / 1000) * fac, U = (L * amps * amps) / 2;
      return {
        question: `A coil on a wooden ring has an inductance of ${num(L0)} millihenries. You wind the same coil on an iron ring of the same size. At ${num(amps)} A this iron is still far from full, and it makes ${num(fac)} times the flux. How much energy is in the coil then, in thousandths of a joule (mJ)?`,
        right: { value: U * 1000, why: `The same current makes ${num(fac)} times the flux, so L is ${num(fac)} times ${num(L0)} mH, which is ${num(L)} H. Then ½ L I² = ${num(U * 1000)} mJ.` },
        wrong: [
          { value: (U * 1000) / fac, why: "That is the energy with the wooden ring. The iron multiplies the flux, and so the inductance.", mistake: "one-part-only", work: [`½ × ${num(L0)} × ${num(amps)}² = ${num((U * 1000) / fac)} mJ`] },
          { value: U * 2000, why: "The half is missing. The current grows from zero, and on average only half of it is there while the energy goes in.", mistake: "one-part-only", work: [`${num(L)} × ${num(amps)}² = ${num(U * 2)} J`] },
          { value: (L * amps * 1000) / 2, why: "The current counts twice: it is what flows, and it also makes the flux that it has to flow against. So it has to be squared.", mistake: "one-part-only", work: [`½ × ${num(L)} × ${num(amps)} = ${num((L * amps) / 2)}`] },
          { value: L * 1000, why: "That is the new inductance in millihenries. One step is left, the energy.", mistake: "stopped-early", work: [`${num(L0)} × ${num(fac)} = ${num(L * 1000)}`] },
        ],
        typed: { unit: "mJ", hint: "Inductance is flux for each ampere. How many times larger is it with the iron? Then use ½ L I²." },
        solution: ["Inductance says how much flux an ampere makes. With the iron it is more flux for the same ampere.", `L = ${num(fac)} × ${num(L0)} mH = ${num(L * 1000)} mH = ${num(L)} H.`, `Energy = ½ L I² = ½ × ${num(L)} × ${num(amps)}² = ${num(U)} J, which is ${num(U * 1000)} mJ.`],
        sense: `The wooden ring would hold ${num(fac)} times less. But the bargain ends when the iron is full, so this holds only for weak currents.`,
        // Turn the current up in small steps, and add up voltage × current × time, which is I × (change of flux).
        proof: () => area((i) => i * L, 0, amps, 400) * 1000,
      };
    },
  },
  {
    id: "loop-area", name: "The loop's area is the bill",
    spot: "Iron goes around its loop again and again, in a transformer or a motor, and heat is asked. Or the loop's limits in H and B are given.",
    teach: [
      "Push a heavy crate across a rough floor to the right, and then back to the left. It stands where it began. Have you got your work back? No. You paid on the way there and you paid on the way back, and the floor is warm.",
      "Iron's magnetism drags like that crate. To push B up through 3 teslas against a stubborn H of 50 A/m costs 50 × 3 = 150 joules in each cubic meter. Now turn the coil around and push B down through the same 3 teslas. The iron resists again, and that costs another 150. Together 300. On the graph this is the width of the loop, 100, times its height, 3. The bill of one trip is the area inside.",
      "One trip is cheap. But a transformer makes 50 or 60 of them in a second, day and night. So the watts are the area, times the volume of the iron, times the trips in each second. How many turns the coil has does not come in at all.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Read off the heat in each trip around. Now move the second slider, how gently the curve bends, from 50 to 400. The loop leans over and looks quite different. Will the heat change? Then make the backward H twice as large.",
      saw: "Leaning over does not change the area at all: with 150 A/m it stays at 1,020 J. Twice the backward H makes the loop twice as wide, and the bill twice as large, 2,040 J.",
    },
    plan: [
      "Find the whole width of the loop in H and its whole height in B, from edge to edge.",
      "For a loop with square corners multiply them. That is the heat of one trip for each cubic meter.",
      "Multiply by the volume of the iron in cubic meters: joules in each trip.",
      "Multiply by the trips in each second: watts.",
      "If time, cost or warming is asked, go on from the watts.",
    ],
    say: {
      ask: "Why does the iron in a transformer get warm even when nobody uses the electricity?",
      points: ["The current goes back and forth, so the iron is magnetized one way and then the other all the time", "Turning the magnetism over takes work each time", "You get back less than you paid", "The rest, the area of the loop, stays in the iron as heat"],
      model: "The supply goes back and forth 50 or 60 times a second, and the iron has to follow, whether anybody uses the electricity or not. It is stubborn: to turn its magnetism over the coil has to do work, and it does not get all of it back. What is missing after a trip is the area of the loop, and that stays in the iron as heat.",
    },
    step: "The area is the bill",
    before: { lesson: "inductance", what: "the voltage in a coil when the flux changes, and the work that a supply does against it" },
    make: (r, level): Made | null => {
      const [stuff, stubborn] = r.pick([["silicon steel", [15, 20, 25, 30, 40, 50, 60]], ["soft iron", [20, 25, 30, 40, 50, 60, 80, 100]], ["old iron sheet", [60, 80, 100, 120, 150, 200]], ["carbon steel", [1000, 2000, 3000, 4000]]] as const);
      const h = r.pick(level === 1 ? stubborn : [15, 20, 25, 30, 40, 50, 60, 80, 100]), b = r.pick([1, 1.2, 1.4, 1.5, 1.6]), once = 4 * h * b;
      const [what, volumes, rates] = r.pick([["the transformer of a doorbell", [0.0001, 0.0002], [50, 60]], ["the transformer of a welding set", [0.002, 0.003, 0.004], [50, 60]], ["a transformer on board an airplane", [0.0005, 0.001, 0.002], [400]], ["a village transformer", [0.05, 0.08, 0.1], [50, 60]], ["the transformer of an old electric train", [0.1, 0.15, 0.2], [25]], ["the core of a large motor", [0.02, 0.03, 0.04], [50, 60]], ["the transformer of a hospital", [0.2, 0.25, 0.3], [50, 60]]] as const), V = r.pick(volumes), f = r.pick(rates), P = once * V * f;
      const range = `from −${num(h)} to +${num(h)} A/m in H and from −${num(b)} to +${num(b)} T in B`;
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `A piece of ${stuff} has a loop with square corners. It reaches ${range}. How much heat does one trip around the loop make in each cubic meter?`,
          right: { value: once, why: `The loop is ${num(2 * h)} A/m wide and ${num(2 * b)} T high. Its area is ${num(2 * h)} × ${num(2 * b)} = ${num(once)} J.` },
          wrong: [
            { value: h * b, why: "You measured from the middle. That is only one quarter of the loop, the one at the upper right.", mistake: "half-loop", work: [`${num(h)} × ${num(b)} = ${num(h * b)} J`] },
            { value: 2 * h * b, why: "One side was taken whole and the other only from the middle. That is half of the loop.", mistake: "half-loop", work: [`${num(2 * h)} × ${num(b)} = ${num(2 * h * b)} J`] },
            { value: h / b, why: "You divided. A higher loop has more area and costs more, not less.", mistake: "upside-down", work: [`${num(h)} / ${num(b)} = ${num(h / b)}`] },
          ],
          typed: { unit: "J", hint: "How wide is the loop from its left edge to its right edge? And how high from bottom to top?" },
          solution: [`Width: from −${num(h)} to +${num(h)} A/m is ${num(2 * h)} A/m.`, `Height: from −${num(b)} to +${num(b)} T is ${num(2 * b)} T.`, `Area: ${num(2 * h)} × ${num(2 * b)} = ${num(once)} J in each cubic meter. (Amperes per meter times teslas are joules per cubic meter.)`],
          sense: "A cubic meter of iron weighs almost 8 tons, so one trip hardly warms it. It is the number of trips that counts.",
          proof: () => trip(h, b),
        };
        const trips = f, lost = r.pick([40, 60, 100, 150, 200, 300, 500, 800, 1200]), W = lost * V * trips;
        return {
          question: `The core of ${what.replace(/^the core of /, "")} loses ${num(lost)} J in each cubic meter of iron on every trip around its loop. It has ${many(V * 1000, "liter")} of iron and makes ${trips} trips each second. (1,000 liters are a cubic meter.) How many watts of heat is that?`,
          right: { value: W, why: `${num(lost)} × ${num(V)} m³ = ${num(lost * V)} J in each trip, and ${trips} trips a second make ${num(W)} W.` },
          wrong: [
            { value: lost * V, why: `That is the heat of one trip. There are ${trips} of them in each second.`, mistake: "stopped-early", work: [`${num(lost)} × ${num(V)} = ${num(lost * V)}`] },
            { value: lost * trips, why: "That would be a whole cubic meter of iron. The volume has been left out.", mistake: "one-part-only", work: [`${num(lost)} × ${trips} = ${num(lost * trips)} W`] },
            { value: W * 1000, why: "You put in liters. The loss is given for a cubic meter, which is 1,000 liters.", mistake: "unit-slipped", work: [`${num(lost)} × ${num(V * 1000)} × ${trips} = ${num(W * 1000)} W`] },
            { value: (lost * V) / trips, why: "You divided by the trips. But more trips in a second make more heat.", mistake: "upside-down", work: [`${num(lost * V)} / ${trips} = ${num((lost * V) / trips)}`] },
          ],
          typed: { unit: "W", hint: "First the heat of one trip in this much iron. Turn liters into cubic meters." },
          solution: [`${many(V * 1000, "liter")} ${V === 0.001 ? "is" : "are"} ${num(V)} m³.`, `One trip makes ${num(lost)} × ${num(V)} = ${num(lost * V)} J in this iron.`, `In one second there are ${trips} trips: ${num(lost * V)} × ${trips} = ${num(W)} J each second, which is ${num(W)} W.`],
          sense: W < 1 ? "You would hardly feel that this core is warm." : W < 30 ? "That is about what a small lamp takes." : W < 150 ? "That is about what an old light bulb takes." : W < 1500 ? "That is about what a small electric heater gives." : "That is as much as several electric heaters give. It would pay to look for better iron.",
          proof: () => supply(lost / 4, 1, V, trips),
        };
      }
      if (level === 2) return {
        question: `The iron in ${what} goes around a loop with nearly square corners, ${range}. There are ${num(V)} cubic meters of it, and the supply makes ${f} cycles a second. How many watts turn into heat?`,
        right: { value: P, why: `The area is ${2 * h} × ${num(2 * b)} = ${num(once)} J for each cubic meter. Times ${num(V)} m³ and ${f} trips a second that is ${num(P)} W.` },
        wrong: [
          { value: P / 4, why: "You measured width and height from the middle, and got only one quarter of the loop.", mistake: "half-loop", work: [`${h} × ${num(b)} = ${num(h * b)}`, `${num(h * b)} × ${num(V)} × ${f} = ${num(P / 4)} W`] },
          { value: P / 2, why: "You took one of the two whole, and the other only from the middle.", mistake: "half-loop", work: [`${2 * h} × ${num(b)} = ${num(2 * h * b)}`, `${num(2 * h * b)} × ${num(V)} × ${f} = ${num(P / 2)} W`] },
          { value: once * V, why: `That is the heat of one trip, in joules. There are ${f} trips in each second.`, mistake: "stopped-early", work: [`${num(once)} × ${num(V)} = ${num(once * V)}`] },
          { value: once * f, why: "That would be a full cubic meter of iron. The volume has been left out.", mistake: "one-part-only", work: [`${num(once)} × ${f} = ${num(once * f)} W`] },
        ],
        typed: { unit: "W", hint: "Width of the loop times its height, both from edge to edge. Then the volume, then the trips in each second." },
        solution: [`The loop is ${2 * h} A/m wide and ${num(2 * b)} T high.`, `Its area is ${2 * h} × ${num(2 * b)} = ${num(once)} J in each cubic meter, for one trip.`, `In ${num(V)} m³ that is ${num(once * V)} J in each trip.`, `${f} trips a second: ${num(once * V)} × ${f} = ${num(P)} W.`],
        sense: "This is only the first of two bills. The changing field also drives currents around in the iron, and they make heat as well. Thin sheets keep that second bill small.",
        proof: () => supply(h, b, V, f),
      };
      const kind = r.int(0, 2);
      if (kind === 0) {
        const min = r.pick([5, 10, 15, 20, 30]), heat = 460, dense = 7700, rise = (once * f * min * 60) / (heat * dense);
        if (rise < 0.5 || rise > 300) return null;
        return {
          question: `An iron core goes around a loop with square corners, ${range}, ${f} times a second. Each cubic meter of iron is ${num(dense)} kg, and a kilogram needs ${heat} J for each degree. If no heat could get away, how much warmer would the core be after ${min} minutes?`,
          right: { value: rise, why: `Each cubic meter gets ${num(once)} × ${f} = ${num(once * f)} J a second, and it needs ${num(dense * heat)} J for one degree. In ${num(min * 60)} seconds that makes ${num(rise)} degrees.` },
          wrong: [
            { value: rise / 4, why: "You measured the loop from its middle. The whole area is four times as large.", mistake: "half-loop", work: [`${h} × ${num(b)} = ${num(h * b)} J`, `${num(h * b)} × ${f} × ${num(min * 60)} / ${num(dense * heat)} = ${num(rise / 4)} degrees`] },
            { value: rise / 60, why: `You put in ${min} for the time. There are ${f} trips in each second, so the time has to be in seconds.`, mistake: "unit-slipped", work: [`${num(once * f)} × ${min} / ${num(dense * heat)} = ${num(rise / 60)} degrees`] },
            { value: rise / f, why: `The ${f} trips in each second were left out.`, mistake: "one-part-only", work: [`${num(once)} × ${num(min * 60)} / ${num(dense * heat)} = ${num(rise / f)} degrees`] },
            { value: (once * f) / (heat * dense), why: "That is how much warmer it gets in one second.", mistake: "stopped-early", work: [`${num(once * f)} / ${num(dense * heat)} = ${num((once * f) / (heat * dense))}`] },
          ],
          typed: { unit: "degrees", hint: "Look at one cubic meter. How many joules come in each second? And how many does it need to get one degree warmer?" },
          solution: ["The size of the core is not given, and it is not needed: twice the iron gets twice the heat and needs twice as much. So look at one cubic meter.", `One trip leaves ${2 * h} × ${num(2 * b)} = ${num(once)} J in it, and ${f} trips a second leave ${num(once * f)} J each second.`, `To warm it by one degree takes ${num(dense)} × ${heat} = ${num(dense * heat)} J.`, `In ${min} minutes, ${num(min * 60)} seconds, there come ${num(once * f)} × ${num(min * 60)} = ${num(once * f * min * 60)} J.`, `${num(once * f * min * 60)} / ${num(dense * heat)} = ${num(rise)} degrees.`],
          sense: `Real cores do give heat away, to the air or to oil. They get warmer only until as much goes out as comes in. ${rise > 40 ? "This one needs fins, oil or a fan, or its insulation would soon burn." : "This one stays harmless."}`,
          // Warm a core of 3 liters, second by second.
          proof: () => { const watts = supply(h, b, 0.003, f); let T = 0; for (let s = 0; s < min * 60; s++) T += watts / (0.003 * dense * heat); return T; },
        };
      }
      if (kind === 1) {
        const allowed = r.pick([2, 5, 10, 20, 50, 100, 200, 500]), most = allowed / (4 * b * V * f);
        if (most < 5 || most > 200) return null;
        return {
          question: `You choose the iron for ${what}. It has ${num(V)} cubic meters, and B will swing between −${num(b)} and +${num(b)} T, ${f} times a second. The loops of the iron on offer have nearly square corners. At most ${allowed} W may turn into heat. How large may the backward H be that brings B to zero?`,
          right: { value: most, why: `Each trip may cost ${num(allowed / f)} J, or ${num(allowed / f / V)} J for each cubic meter. Divided by the height ${num(2 * b)} T that is a width of ${num(2 * most)} A/m, half of it on each side: ${num(most)} A/m.` },
          wrong: [
            { value: 2 * most, why: "That is the whole width of the loop, from the left edge to the right one. The backward H reaches only from zero to one edge.", mistake: "stopped-early", work: [`${num(allowed / f / V)} / ${num(2 * b)} = ${num(2 * most)}`] },
            { value: 4 * most, why: `You took the height only from zero to ${num(b)} T, and the width whole.`, mistake: "half-loop", work: [`${num(allowed / f / V)} / ${num(b)} = ${num(4 * most)}`] },
            { value: most * f, why: `The ${allowed} W are for a whole second. In it there are ${f} trips.`, mistake: "one-part-only", work: [`${allowed} / ${num(V)} / ${num(4 * b)} = ${num(most * f)}`] },
          ],
          typed: { unit: AM, hint: "Go backward from the watts: joules in one trip, then for each cubic meter. That is the area of the loop. Its height is known." },
          solution: [`Backward from the heat: ${allowed} W in ${f} trips a second is ${num(allowed / f)} J in each trip.`, `For each cubic meter that is ${num(allowed / f)} / ${num(V)} = ${num(allowed / f / V)} J. This is the largest area the loop may have.`, `The loop is ${num(2 * b)} T high, so it may be ${num(allowed / f / V)} / ${num(2 * b)} = ${num(2 * most)} A/m wide.`, `It lies evenly around zero, so the edge is at ${num(most)} A/m.`],
          sense: most > 40 ? "Ordinary silicon steel is good enough for that." : "That takes good iron. The best silicon steel comes down to a few A/m.",
          proof: () => solve((q) => supply(q, b, V, f) - allowed, 0, 5000),
        };
      }
      // Only machines that are switched on all year.
      if (/welding|airplane|train/.test(what)) return null;
      const better = r.pick([5, 8, 10, 20, 25, 40]), P2 = 4 * better * b * V * f, year = ((P - P2) * 8760) / 1000;
      if (better > 0.6 * h) return null;
      return {
        question: `The iron in ${what} is replaced. The old loop, with nearly square corners, reached ${range}. The new iron needs only ±${better} A/m for the same B. There are ${num(V)} cubic meters of iron, and ${f} trips a second, all year long (8,760 hours). How many kilowatt-hours does that save in a year?`,
        right: { value: year, why: `The old iron makes ${num(P)} W and the new one ${num(P2)} W. The difference, ${num(P - P2)} W, saves ${num(year)} kWh in 8,760 hours.` },
        wrong: [
          { value: year / 4, why: "You measured the loops from the middle. Each has four times that area.", mistake: "half-loop", work: [`(${h} − ${better}) × ${num(b)} × ${num(V)} × ${f} = ${num((P - P2) / 4)} W`, `${num((P - P2) / 4)} × 8,760 / 1,000 = ${num(year / 4)} kWh`] },
          { value: (P * 8760) / 1000, why: "That is all that the old iron lost. The new one loses something too.", mistake: "one-part-only", work: [`${num(P)} × 8,760 / 1,000 = ${num((P * 8760) / 1000)} kWh`] },
          { value: year * 1000, why: "Watts times hours are watt-hours. A kilowatt-hour is a thousand of them.", mistake: "unit-slipped", work: [`${num(P - P2)} × 8,760 = ${num(year * 1000)}`] },
          { value: P - P2, why: "That is how many watts are saved. The question is about a whole year.", mistake: "stopped-early", work: [`${num(P)} − ${num(P2)} = ${num(P - P2)}`] },
        ],
        typed: { unit: "kWh", hint: "Work out the watts for both, or at once for the difference. A thousand watts for one hour are a kilowatt-hour." },
        solution: [`Old: ${2 * h} × ${num(2 * b)} = ${num(once)} J for each cubic meter and trip. Times ${num(V)} and ${f}, that is ${num(P)} W.`, `New: ${2 * better} × ${num(2 * b)} = ${num(4 * better * b)} J, which makes ${num(P2)} W.`, `Saved: ${num(P)} − ${num(P2)} = ${num(P - P2)} W, all the time.`, `In 8,760 hours: ${num(P - P2)} × 8,760 = ${num(year * 1000)} watt-hours = ${num(year)} kWh.`],
        sense: year < 100 ? "A household uses a few thousand of them in a year, so this is little. But think of how many such small transformers there are." : "For comparison: a household uses a few thousand of them in a year.",
        proof: () => ((supply(h, b, V, f) - supply(better, b, V, f)) * 365 * 24) / 1000,
      };
    },
  },
  {
    id: "once-around", name: "Once around, through iron and gap",
    spot: "An iron ring or horseshoe with a gap in it: with a coil, an electromagnet; without one, a permanent magnet.",
    teach: [
      "Think of a trip on a fixed budget. A coil with 16,000 ampere-turns gives you 16,000 to spend on one walk around. The way through good iron is nearly free: perhaps 200 for a whole meter. Crossing air is terribly expensive. At 1 tesla it costs almost 800 for every millimeter. So a gap of 20 mm takes 15,900, and the meter of iron is small change.",
      "Why does B set the price in the air? Lines of B never end. What fills the iron must cross the gap too, so B is the same in both. But in the air no atoms help. The coil alone must supply H = B/(1.257 millionths) there, on every meter of the gap.",
      "Now take the coil away. The budget is zero, and the gap still has its price. The books can only balance if the steel pays with a minus sign: H in it points backward, against B. It is the larger, the wider the gap and the shorter the steel. A steel that cannot stand it loses its magnetism.",
    ],
    see: {
      demo: { plot: "gapmagnet" },
      guess: "16,000 ampere-turns and a gap of 20 mm give 0.99 T. What if you double the gap to 40 mm? And what if you go back to 20 mm and halve the current instead, to 8,000? Guess both before you try.",
      saw: "Both give 0.50 T. As long as the iron is not full, only one thing counts: how many ampere-turns there are for each millimeter of the gap. Now try 20,000 and 12 mm. By that rule it would be 2.1 T, but the iron is full, and you get 1.7.",
    },
    plan: [
      "Draw the closed path: through the iron, across the gap, and back to the start.",
      "In the gap H = B/(1.257 millionths). Multiply by the width of the gap in meters.",
      "In the iron multiply its H by its length. Good iron needs so little that you may often leave it out.",
      "The sum is the ampere-turns of the coil, N I. With no coil it is zero, and then H in the iron is negative.",
      "Check that B stays below about 2 T, or the iron is full.",
    ],
    say: {
      ask: "Why do people put a small iron bar across the ends of a horseshoe magnet before they store it?",
      points: ["There is no coil, so H adds up to zero once around", "In the open gap H points along B, so in the steel it must point backward", "That backward H slowly weakens the magnet", "The iron bar closes the gap, and then nothing is left that has to be balanced"],
      model: "Without a coil, H must add up to zero once around. In the open gap it is large and points along B. So inside the steel it has to point backward, and that works at undoing the magnet all the time. The bar closes the gap with iron, where H is nearly nothing. Then there is hardly any backward H in the steel either, and the magnet keeps its strength.",
    },
    step: "Building an electromagnet",
    before: { lesson: "magnetostatics", what: "the law that once around a closed loop counts the current through it" },
    make: (r, level): Made | null => {
      const what = r.pick(["An electromagnet for bending an electron beam", "A lifting magnet", "The magnet of a school laboratory", "A magnet for testing materials", "A small C-shaped electromagnet"]), who = r.pick(PEOPLE);
      const mm = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), g = mm / 1000, B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]), Hgap = B / K, NI = Hgap * g;
      /** Adds up H along the path in small pieces: the iron first, then the gap. */
      const walk = (inIron: number, l1: number, inGap: number, l2: number) => { let sum = 0; const n = 500; for (let i = 0; i < n; i++) sum += inIron * (l1 / n) + inGap * (l2 / n); return sum; };
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `${what} has a gap of ${mm} mm. You want ${num(B)} T in it. The iron is good, and what it needs can be left out. How many ampere-turns must the coil have?`,
          right: { value: NI, why: `In the gap H = ${num(B)} / 1.257 millionths = ${num(Hgap, 4)} A/m, and it has to last for ${num(g)} m: ${num(NI)} ampere-turns.` },
          wrong: [
            { value: Hgap, why: `That is H, the ampere-turns for a whole meter of gap. This one is only ${mm} mm wide.`, mistake: "stopped-early", work: [`${num(B)} / 1.257 millionths = ${num(Hgap)}`] },
            { value: Hgap * mm, why: "You put in millimeters. H counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(Hgap)} × ${mm} = ${num(Hgap * mm)}`] },
            { value: Hgap / g, why: "You divided by the width. But a wider gap needs more ampere-turns, not fewer.", mistake: "upside-down", work: [`${num(Hgap)} / ${num(g)} = ${num(Hgap / g)}`] },
            { value: B * K * g, why: "You multiplied B by the constant. H in air is B divided by 1.257 millionths.", mistake: "upside-down", work: [`${num(B)} × 1.257 millionths × ${num(g)} = ${num(B * K * g)}`] },
          ],
          typed: { unit: "ampere-turns", hint: "In air H = B/(1.257 millionths). Multiply by the width of the gap in meters." },
          solution: ["Once around, H adds up to the ampere-turns of the coil. The iron takes almost nothing, so all of them are for the gap.", `In the gap there are no atoms to help: H = ${num(B)} / 1.257 millionths = ${num(Hgap, 4)} A/m.`, `The gap is ${num(g)} m wide: ${num(Hgap, 4)} × ${num(g)} = ${num(NI)} ampere-turns.`],
          sense: `With ${many(5, "ampere")} that is ${num(NI / 5, 2)} turns. That can be wound by hand or by a machine.`,
          proof: () => solve((q) => K * (q / g) - B, 0, 1e6),
        };
        const N = r.pick([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 2000]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), field = (K * N * I) / g;
        if (field < 0.05 || field > 1.4) return null;
        return {
          question: `${who} winds ${num(N)} turns on an iron ring with a gap of ${mm} mm and sends ${many(I, "ampere")} through them. The iron is good, and what it needs can be left out. How strong is B in the gap?`,
          right: { value: field, why: `All ${num(N * I)} ampere-turns go into the gap: H = ${num(N * I)} / ${num(g)} = ${num((N * I) / g)} A/m, and B = ${num(field)} T.` },
          wrong: [
            { value: (N * I) / g, why: "That is H in the gap, in amperes per meter. For B multiply by 1.257 millionths.", mistake: "stopped-early", work: [`${num(N * I)} / ${num(g)} = ${num((N * I) / g)}`] },
            { value: 0, why: "The gap holds no iron, but it holds field. What comes to its one side goes across to the other.", mistake: "empty-no-field", work: ["No iron, no field: 0"] },
            { value: field / N, why: "That is the field of a single turn. Every turn sends the current around the iron once more.", mistake: "one-part-only", work: [`${num(I)} / ${num(g)} × 1.257 millionths = ${num(field / N)} T`] },
            { value: field / 1000, why: "The width went in as millimeters. In meters it is a thousand times smaller, and the field a thousand times larger.", mistake: "unit-slipped", work: [`${num(N * I)} / ${mm} × 1.257 millionths = ${num(field / 1000)} T`] },
          ],
          typed: { unit: "T", hint: "All the ampere-turns are spent on crossing the gap. How many are there for each meter of it?" },
          solution: [`The coil has ${num(N)} × ${num(I)} = ${num(N * I)} ampere-turns, and nearly all are spent on the gap.`, `The gap is ${num(g)} m wide, so there H = ${num(N * I)} / ${num(g)} = ${num((N * I) / g)} A/m.`, `In air B = H × 1.257 millionths = ${num(field)} T.`],
          sense: "Below 1.5 T the iron is not yet full, so leaving it out was fair.",
          proof: () => solve((b) => walk(0, 1, b / K, g) - N * I, 0, 50),
        };
      }
      if (level === 2) {
        const l1 = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), [b, h1] = r.pick([[1, 300], [1.2, 600], [1.3, 900], [1.4, 1500], [1.5, 2500], [1.55, 3500], [1.6, 4500]] as const), hg = b / K, iron = h1 * l1, air = hg * g, all = iron + air, N = r.pick([100, 200, 250, 400, 500, 800, 1000]), I = all / N;
        if (iron < 0.09 * all || I > 60 || I < 0.3) return null;
        return {
          question: `${what} has an iron path of ${num(l1)} m and a gap of ${mm} mm. For ${num(b)} T the measured curve of this iron says H = ${num(h1)} A/m. The coil has ${num(N)} turns. What current gives ${num(b)} T in the gap?`,
          right: { value: I, why: `The iron takes ${num(h1)} × ${num(l1)} = ${num(iron)} ampere-turns and the gap ${num(air, 4)}. Together ${num(all, 4)}, and with ${num(N)} turns that is ${num(I)} A.` },
          wrong: [
            { value: air / N, why: `You left out the iron. So close to being full it is no longer free: it takes ${num((100 * iron) / all, 2)} percent of the ampere-turns.`, mistake: "one-part-only", work: [`${num(air)} / ${num(N)} = ${num(air / N)} A`] },
            { value: iron / N, why: "You left out the gap. It is short, but the air costs far more on each meter than the iron.", mistake: "one-part-only", work: [`${num(iron)} / ${num(N)} = ${num(iron / N)} A`] },
            { value: (h1 * (l1 + g)) / N, why: "You used the H of the iron in the gap as well. B is the same in both. H is not: in the air no atoms help.", mistake: "h-is-b", work: [`${num(h1)} × ${num(l1 + g, 4)} / ${num(N)} = ${num((h1 * (l1 + g)) / N)} A`] },
            { value: all, why: "That is the number of ampere-turns. Share it out over the turns.", mistake: "stopped-early", work: [`${num(iron)} + ${num(air, 4)} = ${num(all, 4)}`] },
          ],
          typed: { unit: "A", hint: "Once around: H in the iron times its length, plus H in the gap times its width. That is N I." },
          solution: [`Iron: H₁ l₁ = ${num(h1)} × ${num(l1)} = ${num(iron)} ampere-turns.`, `Gap: B is the same there, but without atoms H₂ = ${num(b)} / 1.257 millionths = ${num(hg, 4)} A/m. On ${num(g)} m that is ${num(air, 4)}.`, `Once around: ${num(iron)} + ${num(air, 4)} = ${num(all, 4)} ampere-turns.`, `With ${num(N)} turns: ${num(all, 4)} / ${num(N)} = ${num(I)} A.`],
          sense: `${num(l1)} m of iron cost ${num(iron)}, and ${mm} mm of air cost ${num(air)}. Air is far more expensive.`,
          proof: () => solve((q) => walk(h1, l1, b / K, g) - q * N, 0, 1e4),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cm = r.pick([10, 15, 20, 25, 30, 40]), l1 = cm / 100, [steel, hc] = r.pick([["old carbon steel", 4000], ["cobalt steel", 20000], ["Alnico", 50000], ["Alnico", 120000], ["ferrite", 200000], ["ferrite", 250000]] as const), gap = r.pick([2, 3, 4, 5, 8, 10, 15, 20, 30]), most = (hc * K * l1) / (gap / 1000);
        if (most > (steel === "ferrite" ? 0.35 : 1) || most < 0.004 || gap > cm * 2) return null;
        return {
          question: `A horseshoe magnet of ${steel} is ${cm} cm long, measured along the metal, and has a gap of ${gap} mm. There is no coil. The material loses its magnetism when H in it reaches −${num(hc)} A/m. Which field B in the gap can it never get beyond?`,
          right: { value: most, why: `Without a coil H₁ l₁ + H₂ l₂ = 0. With H₁ = −${num(hc)} the gap can have H₂ = ${num(hc)} × ${num(l1)} / ${num(gap / 1000)} = ${num((hc * l1) / (gap / 1000))} A/m, and B = ${num(most)} T.` },
          wrong: [
            { value: hc * K, why: "You put the same H into the gap as into the steel. Along the path it is H times length that must balance, and the two lengths are very different.", mistake: "one-part-only", work: [`${num(hc)} × 1.257 millionths = ${num(hc * K)} T`] },
            { value: (hc * K * (gap / 1000)) / l1, why: "The two lengths changed places. A longer magnet with a narrower gap can keep up more, not less.", mistake: "upside-down", work: [`${num(hc)} × ${num(gap / 1000)} / ${num(l1)} = ${num((hc * (gap / 1000)) / l1)} A/m`, `Times 1.257 millionths, that is ${num((hc * K * (gap / 1000)) / l1)} T.`] },
            { value: 0, why: "No current flows in a wire, so H adds up to zero once around. But it is not zero everywhere: plus in the gap, minus in the steel.", mistake: "no-wire-nothing", work: ["N I = 0, so H = 0 and B = 0"] },
            { value: (hc * l1) / (gap / 1000), why: "That is H in the gap. For B multiply by 1.257 millionths.", mistake: "stopped-early", work: [`${num(hc)} × ${num(l1)} / ${num(gap / 1000)} = ${num((hc * l1) / (gap / 1000))}`] },
          ],
          typed: { unit: "T", hint: "Once around H adds up to zero. The gap gives a plus part, the metal a minus part. How large can the minus part get?" },
          solution: ["No coil, so once around H₁ l₁ + H₂ l₂ = 0.", `The metal can stand at most H₁ = −${num(hc)} A/m. On ${num(l1)} m that is −${num(hc * l1)}.`, `The gap may then use up +${num(hc * l1)}, on ${num(gap / 1000)} m: H₂ = ${num((hc * l1) / (gap / 1000))} A/m.`, `In the gap there is only air, so B = ${num((hc * l1) / (gap / 1000))} × 1.257 millionths = ${num(most)} T.`],
          sense: `This is a border, and a real magnet stays below it, for its B begins to fall before H gets that far. ${hc < 10000 ? "Old steel gives up so easily that such magnets had to be long, with a narrow gap." : "Close the gap with a piece of iron, and the magnet has nothing to fight against."}`,
          proof: () => solve((b) => walk(-hc, l1, b / K, gap / 1000), 0, 100),
        };
      }
      if (kind === 1) {
        const l1 = r.pick([0.8, 1, 1.2, 1.5, 2]), wide = r.pick([10, 12, 15, 20, 25]), w = wide / 1000, amps = r.pick([25000, 30000, 40000, 50000, 60000, 80000]), [core, Ms] = r.pick([["iron", 1710000], ["cobalt iron", 1900000], ["nickel", 490000]] as const), plain = (K * amps) / w, true_ = (K * (amps + Ms * l1)) / (l1 + w), h1 = true_ / K - Ms;
        if (plain < 1.3 * true_ || h1 < 10000) return null;
        return {
          question: `An electromagnet has ${an(core)} path of ${num(l1)} m, a gap of ${wide} mm and ${num(amps)} ampere-turns. That is so much that all the atoms are lined up: M = ${num(Ms)} A/m in the metal. How strong is B? (It is the same in metal and gap.)`,
          right: { value: true_, why: `In the metal H₁ = B/K − M, with K for 1.257 millionths, and in the gap H₂ = B/K. Once around: B/K × ${num(l1 + w, 4)} − ${num(Ms)} × ${num(l1)} = ${num(amps)}. That gives B = ${num(true_)} T.` },
          wrong: [
            { value: plain, why: "You spent all ampere-turns on the gap, as if the metal were still nearly free. But it is full. From here on it needs as much H for each further tesla as air does.", mistake: "grows-evenly", work: [`${num(amps)} / ${num(w)} × 1.257 millionths = ${num(plain)} T`] },
            { value: (K * amps) / (l1 + w), why: "You treated the metal like air. It is full, but its lined-up atoms still give their whole share.", mistake: "one-part-only", work: [`${num(amps)} / ${num(l1 + w, 4)} × 1.257 millionths = ${num((K * amps) / (l1 + w))} T`] },
            { value: K * (Ms + amps / w), why: "You added the coil's field in the gap to that of the atoms, as if each could have all the ampere-turns for itself. The metal takes a share of them.", mistake: "one-part-only", work: [`${num(Ms)} + ${num(amps / w)} = ${num(Ms + amps / w)} A/m`, `Times 1.257 millionths, that is ${num(K * (Ms + amps / w))} T.`] },
          ],
          typed: { unit: "T", hint: "Write H in the metal as B/(1.257 millionths) − M, with the M of full order. Then H₁ l₁ + H₂ l₂ = N I has only one unknown, B." },
          solution: ["Write K for the 1.257 millionths. In the gap H₂ = B/K. In the metal H₁ = B/K − M, because the atoms give the share M.", `Once around: (B/K − ${num(Ms)}) × ${num(l1)} + B/K × ${num(w)} = ${num(amps)}.`, `Collect B/K: B/K × ${num(l1 + w, 4)} = ${num(amps)} + ${num(Ms * l1)} = ${num(amps + Ms * l1, 4)}.`, `B/K = ${num((amps + Ms * l1) / (l1 + w), 4)} A/m, and B = ${num(true_)} T.`, `Check: in the metal H₁ = ${num(true_ / K, 5)} − ${num(Ms)}, about ${num(h1, 2)} A/m. It is above zero, so the metal is indeed pushed to its limit.`],
          sense: `The easy rule would have promised ${num(plain)} T. Beyond full order the metal no longer multiplies anything.`,
          proof: () => solve((b) => walk(b / K - Ms, l1, b / K, w) - amps, 0, 100),
        };
      }
      const factor = r.pick([500, 800, 1000, 2000, 4000]), l1 = r.pick([0.3, 0.4, 0.5, 0.8, 1, 1.2]), tiny = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), g2 = tiny / 1000, b0 = r.pick([0.6, 0.8, 1, 1.1]), closed = b0 / K / factor * l1, drop = closed / (l1 / factor + g2) * K, share = l1 / factor / g2;
      if (share < 0.1 || share > 4) return null;
      return {
        question: `A closed ring of soft iron, ${num(l1)} m around, has ${num(b0)} T in it. Its relative permeability is ${num(factor)} here. Now somebody saws a slit ${num(tiny)} mm wide across it, with the coil and the current as before. What is B then? Take the permeability as unchanged.`,
        right: { value: drop, why: `The slit costs as much as ${num(tiny)} mm × ${num(factor)} = ${num(g2 * factor)} m of iron. So the ring acts as if it were ${num(l1 + g2 * factor)} m long, and B falls to ${num(b0)} × ${num(l1)} / ${num(l1 + g2 * factor)} = ${num(drop)} T.` },
        wrong: [
          { value: b0, why: "Such a thin slit looks like nothing. But H in air is as many times larger as the permeability says, so the slit takes a good part of the ampere-turns.", mistake: "one-part-only", work: [`${num(tiny)} mm is nothing beside ${num(l1)} m: B stays ${num(b0)} T`] },
          { value: 0, why: "The slit holds no iron, but lines of B cross it all the same.", mistake: "empty-no-field", work: ["The ring is cut, so no field gets through"] },
          { value: (b0 * l1) / (g2 * factor), why: "You spent all the ampere-turns on the slit. Here the iron's own share is not small.", mistake: "one-part-only", work: [`${num(b0)} × ${num(l1)} / ${num(g2 * factor)} = ${num((b0 * l1) / (g2 * factor))} T`] },
        ],
        typed: { unit: "T", hint: "The ampere-turns stay the same. How long a piece of iron costs as much as the slit?" },
        solution: ["The ampere-turns have not changed. What changes is what they must be spent on.", `In iron H is ${num(factor)} times smaller than in air for the same B. So the slit costs as much as ${num(factor)} × ${num(tiny)} mm = ${num(tiny * factor)} mm of iron, which is ${num(g2 * factor)} m.`, `Before, they had to last for ${num(l1)} m of iron. Now it is as if there were ${num(l1)} + ${num(g2 * factor)} = ${num(l1 + g2 * factor)} m.`, `B goes down in the same measure: ${num(b0)} × ${num(l1)} / ${num(l1 + g2 * factor)} = ${num(drop)} T.`],
        sense: "This is why a transformer is built from closed rings, and why its sheets are pressed together so tightly.",
        proof: () => solve((b) => walk(b / K / factor, l1, b / K, g2) - (b0 / K / factor) * l1, 0, 10),
      };
    },
  },
  {
    id: "feeds-itself", name: "Order that feeds itself",
    spot: "A Curie temperature is given, and the question is about the response just above it, or about how much is lined up just below it.",
    teach: [
      "Whisper into a microphone that stands near its own loudspeaker. The loudspeaker gives back a part of your whisper, the microphone hears that too, and so on. If each round returns a half, you get 1 + ½ + ¼ and so on, which adds up to 2 whispers. If it returns nine tenths, you get 10. If it returns all of it, the thing howls by itself, and nobody has to whisper any more.",
      "The atoms do this with order. An outside field lines up a few of them. These push on their neighbors and line up a further share, T_c/T of the first, and so on. At twice the Curie temperature that share is a half, and the response is doubled. At T_c itself the share is 1. That is the howl. Below T_c no outside field is needed.",
      "Add up all the rounds, and you get T/(T − T_c). Heat alone, by Curie's law, gave 1/T. Multiply the two, and T drops out: the response goes as 1/(T − T_c). So only the distance above T_c counts. Twice as far above, half the response.",
      "A howl does not grow forever, for a loudspeaker has a loudest tone. Iron has one too, all atoms in line. How far it gets is where the two curves cross: heat allows tanh x, and the neighbors need (T/T_c) x.",
    ],
    see: {
      demo: { plot: "selfalign" },
      guess: "Set the outside field to 0.02 and the temperature to 1.4, which is 0.4 above the Curie temperature. Read off how much is lined up. Then go to 1.2, half as far above. Will the share grow a little, or double?",
      saw: "It doubles, from 5% to 10%, though the temperature fell by only a seventh. At 1.6 it is 3%. Very close to 1 the rule bends off, because then many atoms are lined up and there are fewer left to add.",
    },
    plan: [
      "Take the Curie temperature away from every temperature first.",
      "Above it: the response goes as 1 over this distance. Twice the distance, half the response.",
      "Below it: the share lined up is where tanh x meets (T/T_c) x. So T/T_c = share / x.",
      "Check the direction: closer to T_c from above, more response. Closer to T_c from below, less order.",
    ],
    say: {
      ask: "Why does iron line up by itself below 770 °C, when nobody tells the atoms which way to point?",
      points: ["A few atoms that agree by chance push on their neighbors", "The neighbors join, and that makes the push stronger", "Heat keeps breaking the order", "Below the Curie temperature the push wins, and any small chance grows"],
      model: "There are always a few atoms that happen to agree. They push on their neighbors to agree as well, and each one that joins makes the push stronger. Heat works against it by shaking them. Above 770 degrees heat wins, and every small group falls apart again. Below, each group brings in more than it loses, so it grows until nearly all agree. Which way they point is left to chance.",
    },
    step: "The Curie temperature",
    before: { lesson: "paramagnetism", what: "Curie's law, and how tanh x says what share heat allows to line up" },
    make: (r, level): Made | null => {
      /** Up to here the metal stays the same kind of crystal: iron changes its crystal at 1,185 K, the others melt or change later. */
      const [metal, Tc] = r.pick(CURIE), top = { nickel: 1700, iron: 1185, cobalt: 1740, gadolinium: 1500, magnetite: 1850 }[metal], distances = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150];
      if (level === 1) {
        const d1 = r.pick(distances), d2 = r.pick(distances), first = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 24, 30]), second = (first * d1) / d2, celsius = r.chance(0.4) && metal !== "magnetite", tc = celsius ? { nickel: 355, iron: 770, cobalt: 1115, gadolinium: 20, magnetite: 585 }[metal] : Tc, unit = celsius ? "°C" : "K", zero = celsius ? 273 : 0;
        if (d1 === d2 || Tc + Math.max(d1, d2) > top || Math.max(d1 / d2, d2 / d1) < 1.5 || round(second, 3) !== round(second, 6)) return null;
        const T1 = tc + d1, T2 = tc + d2, step = Math.abs(d2 - d1);
        return {
          question: `${capital(metal)} loses its order at ${num(tc)} ${unit}. At ${num(T1)} ${unit} its response M/H is ${num(first)} thousandths. How many thousandths is it at ${num(T2)} ${unit}, in the simple picture?`,
          right: { value: second, why: `The distance above ${num(tc)} ${unit} goes from ${d1} to ${d2} degrees. The response goes the other way: ${num(first)} × ${d1} / ${d2} = ${num(second)}.` },
          wrong: [
            { value: (first * (T1 + zero)) / (T2 + zero), why: "You used the whole temperature, as in Curie's law for salts. Here the atoms help each other, and only the distance above the Curie temperature counts.", mistake: "wrong-zero", work: [`${num(first)} × ${num(T1 + zero)} / ${num(T2 + zero)} = ${num((first * (T1 + zero)) / (T2 + zero))}`] },
            { value: (first * d2) / d1, why: `You turned the rule over. ${d2 > d1 ? "Farther above" : "Closer to"} the Curie temperature the response must be ${d2 > d1 ? "smaller" : "larger"}.`, mistake: "upside-down", work: [`${num(first)} × ${d2} / ${d1} = ${num((first * d2) / d1)}`] },
            { value: (first * d1) / step, why: `${step} degrees is the step between the two measurements. What counts is how far each one lies above ${num(tc)} ${unit}.`, mistake: "wrong-zero", work: [`${num(T2)} − ${num(T1)} = ${num(T2 - T1)} degrees`, `${num(first)} × ${d1} / ${step} = ${num((first * d1) / step)}`] },
          ],
          typed: { unit: "thousandths", hint: `How many degrees above ${num(tc)} ${unit} is each of the two temperatures?` },
          solution: [`Above the Curie temperature the response goes as 1/(T − T_c).`, `The first measurement is ${num(T1)} − ${num(tc)} = ${d1} degrees above it, and the second ${num(T2)} − ${num(tc)} = ${d2} degrees.`, `The distance changes by a factor of ${d2}/${d1}, so the response changes by ${d1}/${d2}: ${num(first)} × ${d1} / ${d2} = ${num(second)} thousandths.`],
          sense: celsius ? "Degrees Celsius are fine here, because only differences of temperature come in." : `A plain salt goes by the whole temperature, and its response would have changed only from ${num(first)} to ${num((first * T1) / T2)}.`,
          proof: () => (first * echo(T2 + zero, tc + zero)) / echo(T1 + zero, tc + zero),
        };
      }
      if (level === 2) {
        const alloy = r.chance(0.5) ? "a new alloy" : r.pick(["a nickel alloy", "a magnetic oxide", "a cobalt compound", "a chromium compound"]);
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 6]), d = r.pick([5, 10, 12, 15, 20, 25, 30, 40]), step = d * (k - 1), T1 = 10 * r.int(35, 95), first = r.pick([2, 3, 5]) * k;
          return {
            question: `Somebody measures the response of ${alloy} above its Curie temperature, which is not known yet. At ${T1} K it is ${first} thousandths, and at ${T1 + step} K it is ${first / k} thousandths. In the simple picture, how many degrees below the first measurement does the Curie temperature lie?`,
            right: { value: d, why: `The response fell to 1/${k}, so the distance above T_c became ${k} times as large. The step of ${step} degrees is ${k === 2 ? "one more distance" : `${k - 1} more distances`} like the first, which is ${d} degrees.` },
            wrong: [
              { value: step / k, why: `You divided the step by ${k}. But the first distance was there before, so the step adds only ${k - 1} more of them.`, mistake: "one-part-only", work: [`${step} / ${k} = ${num(step / k)}`] },
              { value: step, why: `${step} degrees is the step between the two measurements. The question is how far the first one lies above T_c.`, mistake: "wrong-zero", work: [`${T1 + step} − ${T1} = ${step}`] },
              { value: step * (k - 1), why: "You multiplied where you should divide. The first distance is only a part of the step.", mistake: "upside-down", work: [`${step} × ${k - 1} = ${step * (k - 1)}`] },
              { value: T1 / k, why: "You worked with the whole temperature. The rule counts from the Curie temperature, not from absolute zero.", mistake: "wrong-zero", work: [`${T1} / ${k} = ${num(T1 / k)}`] },
            ],
            typed: { unit: "degrees", hint: "Call the first distance above the Curie temperature d. How large is the second one, counted in d?" },
            solution: [`Call the first distance above T_c by the letter d. The second measurement is at d + ${step}.`, `The response goes as 1 over the distance. It fell to 1/${k}, so the second distance is ${k} times the first: d + ${step} = ${k} d.`, `Take one d away on both sides: ${step} = ${k - 1 === 1 ? "" : `${k - 1} `}d, so d = ${d} degrees.`, `The Curie temperature is ${T1} − ${d} = ${T1 - d} K.`],
            sense: "People really find Curie temperatures this way: they plot 1 over the response, get a straight line, and see where it reaches zero.",
            proof: () => T1 - solve((c) => echo(T1, c) / echo(T1 + step, c) - k, T1 - step * 1.6, T1 - d * 0.3),
          };
        }
        const k = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([5, 10, 15, 20, 25, 30, 40]), T1 = Tc + d, up = d * (k - 1);
        if (up > 300 || Tc + k * d > top) return null;
        return {
          question: `The Curie temperature of ${metal} is ${num(Tc)} K. A sample is at ${num(T1)} K, a little above it. By how many degrees must you warm it, so that its response to a weak field falls to 1/${k}?`,
          right: { value: up, why: `It is ${d} degrees above T_c now and must get to ${k} × ${d} = ${k * d} degrees above. That is ${up} degrees more.` },
          wrong: [
            { value: k * d, why: `${k * d} degrees is how far above T_c it must be in the end. It is ${d} degrees above already.`, mistake: "stopped-early", work: [`${k} × ${d} = ${k * d}`] },
            { value: T1 * (k - 1), why: "You made the whole temperature larger, counted from absolute zero. For Curie's law that would be right. Here the distance above T_c counts.", mistake: "wrong-zero", work: [`${num(T1)} × ${k} = ${num(T1 * k)} K`, `${num(T1 * k)} − ${num(T1)} = ${num(T1 * (k - 1))} degrees`] },
            { value: d / k, why: `You divided. But for a weaker response it must get farther away from T_c, ${k} times as far.`, mistake: "upside-down", work: [`${d} / ${k} = ${num(d / k)}`] },
          ],
          typed: { unit: "degrees", hint: `How far above ${num(Tc)} K is it now? How far must it be, for 1/${k} of the response?` },
          solution: [`Now it is ${num(T1)} − ${num(Tc)} = ${d} degrees above the Curie temperature.`, `The response goes as 1 over this distance. For 1/${k} of it the distance must be ${k} times as large: ${k * d} degrees.`, `So warm it by ${k * d} − ${d} = ${up} degrees.`],
          sense: `For a plain salt, without help from the neighbors, the whole temperature would have to go up ${k} times.`,
          proof: () => solve((t) => echo(T1 + t, Tc) - echo(T1, Tc) / k, 0.01, 3000),
        };
      }
      if (r.chance(0.5)) {
        const x = r.pick([0.5493, 0.6184, 0.6931, 0.7753, 0.8673, 0.973, 1.0986, 1.2562, 1.4722, 1.8318]), share = round(Math.tanh(x), 2), T = (Tc * share) / x, X = num(x), pct = num(100 * share);
        return {
          question: `At what temperature has ${metal}, with a Curie temperature of ${num(Tc)} K, still ${pct}% of its atoms' magnetism lined up in each region, with no field from outside? (Heat allows the share tanh x, and tanh ${X} = ${num(share)}. The neighbors need the share (T/T_c) x.)`,
          right: { value: T, why: `Where the two curves cross, ${num(share)} = (T/T_c) × ${X}. So T = ${num(Tc)} × ${num(share)} / ${X} = ${num(T)} K.` },
          wrong: [
            { value: Tc * share, why: `You let order and temperature go together evenly, ${pct}% for ${pct}%. But the order holds on for a long time and then falls quickly.`, mistake: "grows-evenly", work: [`${num(Tc)} × ${num(share)} = ${num(Tc * share)} K`] },
            { value: Tc * (1 - share), why: `You let ${num(100 - 100 * share)}% of the way to T_c use up ${num(100 - 100 * share)}% of the order. It does not go down along a straight line.`, mistake: "grows-evenly", work: [`${num(Tc)} × ${num(1 - share)} = ${num(Tc * (1 - share))} K`] },
            { value: Tc / x, why: `The share ${num(share)} was left out. The straight line has to reach it at x = ${X}, so its steepness is ${num(share)} / ${X}.`, mistake: "one-part-only", work: [`${num(Tc)} / ${X} = ${num(Tc / x)} K`] },
            { value: (Tc * x) / share, why: `That comes out above ${num(Tc)} K, where nothing lines up by itself. The fraction is upside down.`, mistake: "upside-down", work: [`${num(Tc)} × ${X} / ${num(share)} = ${num((Tc * x) / share)} K`] },
          ],
          typed: { unit: "K", hint: "At the true state both curves give the same share. Write down share = (T/T_c) x, and put in the two numbers that you know." },
          solution: [`The true state is where both curves give the same share, ${num(share)}.`, `Heat allows ${num(share)} at x = ${X}, because tanh ${X} = ${num(share)}.`, `The neighbors' line must pass through the same point: ${num(share)} = (T/T_c) × ${X}. So T/T_c = ${num(share)} / ${X} = ${num(share / x)}.`, `T = ${num(Tc)} × ${num(share / x)} = ${num(T)} K.`],
          sense: `It must be below ${num(Tc)} K, and it is. ${share > 0.65 ? `Most of the order is still there, though ${num(100 * (share / x), 2)}% of the way to T_c is done.` : "So close to T_c the order is falling fast."}`,
          // Begin with full order at each temperature, and let heat and neighbors settle it round by round.
          proof: () => solve((t) => { let m = 1; for (let i = 0; i < 500; i++) m = Math.tanh(m / t); return share - m; }, 0.05, 0.9999) * Tc,
        };
      }
      const d = r.pick([20, 25, 30, 40, 50, 60, 75, 80, 100, 125, 150, 200, 250, 300]), T = Tc + d, factor = T / d;
      if (T > top || factor < 1.5) return null;
      return {
        question: `Above its Curie temperature of ${num(Tc)} K, ${metal} is only weakly magnetic, but its atoms still help each other. How many times larger is its response at ${num(T)} K than it would be without this help? (Without it, the response would be T_c/(λ T), and with it, it is T_c/(λ (T − T_c)).)`,
        right: { value: factor, why: `Divide the two: T/(T − T_c) = ${num(T)} / ${d} = ${num(factor)}.` },
        wrong: [
          { value: Tc / d, why: "That counts only what the neighbors add. The order that the outside field makes by itself, the first round, belongs to it too.", mistake: "one-part-only", work: [`${num(Tc)} / ${d} = ${num(Tc / d)}`] },
          { value: T / Tc, why: "You compared the temperature with T_c by dividing. What counts is the distance between them.", mistake: "wrong-zero", work: [`${num(T)} / ${num(Tc)} = ${num(T / Tc)}`] },
          { value: d / T, why: "That is the fraction upside down. Help makes the response larger, so it must be more than 1.", mistake: "upside-down", work: [`${d} / ${num(T)} = ${num(d / T)}`] },
        ],
        typed: { unit: "times", hint: "Divide the response with help by the one without. λ and T_c drop out. Which two temperatures are left?" },
        solution: ["With help: T_c/(λ (T − T_c)). Without: T_c/(λ T).", "Divide the first by the second. T_c and λ stand in both and drop out, and T/(T − T_c) is left.", `T − T_c = ${num(T)} − ${num(Tc)} = ${d} degrees.`, `${num(T)} / ${d} = ${num(factor)}.`],
        sense: `As an echo: each round of order brings ${num(Tc / T, 2)} of itself again. The closer that is to 1, the longer the echo goes on.`,
        proof: () => echo(T, Tc) / (Tc / T),
      };
    },
  },
  {
    id: "hole-and-push", name: "What one atom feels",
    spot: "A hole or a crack in a magnet and the field in it. Or the question whether magnetic forces could hold the atoms in line, and up to what temperature.",
    teach: [
      "Cut a piece out of something, and you lose what that piece did. This settles every hole. Take the field in the full iron. Take away the field that the missing piece used to make at that spot. What is left is the field in the hole.",
      "A long needle, magnetized along its length, is a long coil. In its middle it makes the whole share of M. Cut it out, and this share is gone: only H is left. A flat slice, magnetized through its thickness, is a coil of hardly any length and makes almost nothing. Cut it out, and the full H + M is still there. A ball makes two thirds of M's share in its middle, so a third is left: H + M/3.",
      "An atom sits in a place like a ball. In iron at full order M gives 2.2 teslas, and a third of that is 0.73. Is this much? One electron's magnet in 1 tesla can hold out against heat only up to about two thirds of a degree above absolute zero. An iron atom counts as 2.2 of them: 2.2 × 0.73 × 0.672 = 1.1 K. But iron keeps its order up to 1,043 K. So the neighbors do help each other, and magnetism is not how they do it.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil is 4 cm wide, and 2,000 A run around each meter of it, just as around a piece of a magnet with M = 2,000 A/m. Cut such a piece out of a very large block, and what it gave in its middle is missing there. Make the coil 40 cm long, a needle, and then 4 cm, as long as it is wide. How much of the endless coil's 2.51 mT is left in the hole each time?",
      saw: "The needle gives 2.50 of the 2.51 mT, so in its hole hardly anything is left. The short piece gives 1.78, so 0.73 is left, 29 percent. A ball is much like that short piece, and there it is a third. A thin slice would give almost nothing, so nearly all would be left in the crack.",
    },
    plan: [
      "For a hole: ask which part of M's share it leaves. Needle along M none, ball a third, flat crack across M all.",
      "Add H, which every hole leaves as it is. Then multiply by 1.257 millionths.",
      "For the temperature: magnet of one atom in Bohr magnetons, times the field in tesla, times 0.672 K.",
      "Compare with the real Curie temperature. The gap between the two is the work of the exchange effect.",
    ],
    say: {
      ask: "If the atoms of iron are magnets, why is it wrong to say that they line up because magnets attract each other?",
      points: ["The magnetic field of the neighbors at an atom can be worked out", "It could keep order only up to about 1 degree above absolute zero", "Iron keeps its order up to 770 °C", "So a push about a thousand times stronger is at work, and it is electric"],
      model: "They do push on each other as magnets, but far too weakly. The field of all the neighbors at one atom is about 0.7 tesla. Heat would beat that at 1 degree above absolute zero, and iron keeps its order up to about a thousand. The real reason is electric: electrons with the same spin stay out of each other's way, and that saves a lot of electric energy.",
    },
    step: "What field does an atom sit in?",
    before: { lesson: "inside-dielectrics", what: "the field in a round hole in an insulator, and where the third comes from" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const M = r.int(8, 34) * 50000, H = r.pick([20000, 30000, 40000, 50000, 80000, 100000, 150000, 200000]);
        const holes = [["a thin hole, like a needle, along the direction of M", 0, "The hole is nearly all wall. The current on its wall takes away the whole share of the atoms."], ["a small round hole", 1 / 3, "The wall of a round hole takes away two thirds of the atoms' share, and a third is left."], ["a flat, narrow crack straight across M", 1, "Lines of B go right across a flat crack. It has almost no wall, so nothing is taken away."]] as const;
        const [hole, part, reason] = r.pick(holes), value = K * (H + part * M), [thing, act] = r.pick([["A magnetized rod lies in a coil", "drills"], ["A bar of iron lies in a coil", "makes"], ["A block of steel sits in a strong coil", "cuts"]] as const), who = r.pick(PEOPLE);
        const others = holes.filter((h) => h[1] !== part);
        return {
          question: `${thing}. In it M is ${num(M)} A/m, and H is ${num(H)} A/m the same way. In thought, ${who} ${act} ${hole}, far from the ends. How strong is B in the middle of it?`,
          right: { value, why: `${reason} That leaves ${part === 0 ? num(H) : part === 1 ? `${num(H)} + ${num(M)}` : `${num(H)} + ${num(M)} / 3`} = ${num(H + part * M)} A/m, times 1.257 millionths.`.replace(/leaves ([\d,]+) = \1/, "leaves $1") },
          wrong: [
            ...others.map(([, p]) => ({ value: K * (H + p * M), why: `${p === 0 ? "That is the field in a needle-shaped hole along M, where nothing of the atoms' share is left." : p === 1 ? "That is the field in the full material, and in a flat crack across M." : "That is the field in a round hole, where a third of the atoms' share is left."}`, mistake: "wrong-hole", work: [`${num(H)} + ${num(p * M)} = ${num(H + p * M)} A/m`, `Times 1.257 millionths, that is ${num(K * (H + p * M))} T.`] })),
            { value: 0, why: "There are no atoms in the hole, but those around it still make a field there, and so does the coil.", mistake: "empty-no-field", work: ["Nothing in it, so no field"] },
          ],
          typed: { unit: "T", hint: "What did the missing piece give at that spot? Take that away from (H + M) × 1.257 millionths." },
          solution: [`In the full material B = (H + M) × 1.257 millionths = ${num(K * (H + M))} T.`, `${reason}`, `So H and ${part === 0 ? "nothing of M" : part === 1 ? "all of M" : "a third of M"} are left: ${num(H)} + ${num(part * M)} = ${num(H + part * M)} A/m.`, `Times 1.257 millionths: ${num(value)} T.`],
          sense: "The order is always the same: the needle has the smallest field, the round hole comes next, and the crack has the largest.",
          proof: () => (part === 0 ? inCan(H, M, 4000) : part === 1 ? inCan(H, M, 0.0005) : inBall(H, M)),
        };
      }
      // Magnet of one atom in Bohr magnetons, M in the cold, and the true Curie temperature.
      const real = [["iron", 2.2, 1740000, 1043], ["nickel", 0.6, 510000, 627], ["cobalt", 1.7, 1450000, 1388], ["gadolinium", 7.6, 2120000, 293], ["europium oxide", 6.9, 1910000, 69], ["chromium dioxide", 2, 650000, 390], ["terbium", 9.3, 2710000, 220], ["dysprosium", 10.2, 3000000, 88], ["the Heusler alloy of copper, manganese and aluminum", 4.1, 720000, 630]] as const;
      const made = r.chance(0.55), [name, p, M, Tc] = made ? ["a new alloy", r.pick([0.8, 1.2, 1.5, 1.8, 2, 2.5, 3, 3.5, 4]), r.int(8, 38) * 50000, 10 * r.int(12, 95)] as const : r.pick(real);
      // So many atoms in a cubic meter would be needed for this M. Real solids have between about 1.5 and 9.5 × 10²⁸.
      const crowd = M / (p * 9.274e-24);
      if (made && (crowd < 1.5e28 || crowd > 9.5e28)) return null;
      const third = (K * M) / 3, T = p * third * BOHR, atom = name === "chromium dioxide" ? "each chromium atom" : name.startsWith("the Heusler") ? "each manganese atom" : name === "europium oxide" ? "each europium atom" : "each atom";
      const lost = (field: (m: number) => number) => solve((t) => slope((m) => Math.tanh((p * 9.274e-24 * field(m)) / (1.381e-23 * t)), 0, 1e-6) - 1, 1e-3, 1e8);
      if (level === 2) return {
        question: `In ${name} ${atom} has a magnet of ${num(p)} Bohr magnetons. At full order M is ${num(M)} A/m, and the order lasts up to ${num(Tc)} K. Now suppose the atoms held each other in line only by plain magnetism, each one feeling the field of a round hole, with no H. Up to about what temperature would the order last then? (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: T, why: `The field in a round hole is ${num(M)} / 3 × 1.257 millionths = ${num(third)} T. Then ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K.` },
        wrong: [
          { value: 3 * T, why: "You used the full field of M. In a round hole only a third of it is left.", mistake: "wrong-hole", work: [`${num(M)} × 1.257 millionths = ${num(3 * third)} T`, `${num(p)} × ${num(3 * third)} × 0.672 = ${num(3 * T)} K`] },
          { value: third * BOHR, why: `That is for one Bohr magneton. ${capital(atom)} has ${num(p)} of them.`, mistake: "one-part-only", work: [`${num(third)} × 0.672 = ${num(third * BOHR)} K`] },
          { value: Tc, why: `${num(Tc)} K is where the order really ends. The question is how far magnetism alone would bring it, and that is far less.`, mistake: "magnetism-holds", work: [`Its Curie temperature is ${num(Tc)} K.`] },
          { value: third, why: "That is the field at the atom, in tesla. Two steps are left: the atom's own magnet and the heat it is worth.", mistake: "stopped-early", work: [`${num(M)} / 3 × 1.257 millionths = ${num(third)}`] },
        ],
        typed: { unit: "K", hint: "First the field in a round hole: a third of M, times 1.257 millionths. Then atom's magnet × field × 0.672 K." },
        solution: [`The other atoms make the field of a round hole: M/3 × 1.257 millionths = ${num(third)} T.`, `The atom's magnet in this field is worth ${num(p)} × ${num(third)} = ${num(p * third)} Bohr magnetons times tesla.`, `Each of these is worth 0.672 K of heat: ${num(p * third)} × 0.672 = ${num(T)} K.`, `The order really lasts up to ${num(Tc)} K.`],
        sense: "In no material can plain magnetism do more than a few degrees above absolute zero.",
        proof: () => { const ball = inBall(0, M); return lost((m) => ball * m); },
      };
      const need = Tc / (p * BOHR);
      if (r.chance(0.5)) return {
        question: `${capital(name)} keeps its order up to ${num(Tc)} K, and ${atom} has a magnet of ${num(p)} Bohr magnetons. How strong would a field have to be to hold the atoms in line that well? (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: need, why: `${num(p)} Bohr magnetons in 1 T are worth ${num(p * BOHR)} K. For ${num(Tc)} K you need ${num(Tc)} / ${num(p * BOHR)} = ${num(need)} T.` },
        wrong: [
          { value: Tc / BOHR, why: `That would be for an atom with one Bohr magneton. This one has ${num(p)}.`, mistake: "one-part-only", work: [`${num(Tc)} / 0.672 = ${num(Tc / BOHR)} T`] },
          { value: Tc / p, why: "You took one Bohr magneton in 1 tesla for a whole kelvin. It is worth only 0.672 K, so more field is needed.", mistake: "one-part-only", work: [`${num(Tc)} / ${num(p)} = ${num(Tc / p)} T`] },
          { value: (Tc * p) * BOHR, why: "You multiplied. But a stronger magnet needs less field for the same effect, so its size belongs below the line.", mistake: "upside-down", work: [`${num(Tc)} × ${num(p)} × 0.672 = ${num(Tc * p * BOHR)}`] },
          { value: (Tc * BOHR) / p, why: "The 0.672 went to the wrong side. If 1 tesla is worth less than a kelvin, you need more teslas than kelvins.", mistake: "upside-down", work: [`${num(Tc)} × 0.672 / ${num(p)} = ${num((Tc * BOHR) / p)}`] },
        ],
        typed: { unit: "T", hint: "How many kelvins is this atom worth in 1 tesla? How many teslas do you need for the Curie temperature?" },
        solution: ["The order ends where the heat is worth as much as the push at full order: T_c = magnet × field × 0.672 K.", `In 1 T this atom is worth ${num(p)} × 0.672 = ${num(p * BOHR)} K.`, `So the field would have to be ${num(Tc)} / ${num(p * BOHR)} = ${num(need)} T.`],
        sense: `${made ? "The magnets of the neighbors make a field of less than 1 T at an atom." : `The magnets of the neighbors make a field of only ${num(third, 2)} T at an atom.`}${need > 45 ? " Even the strongest steady magnets that people can build stop at about 45 T." : ""} So this push is no magnetic field. It is electric and only acts as if it were one.`,
        // Try fields one after the other: for each, find by halving where a self-made order would end.
        proof: () => solve((b) => lost((m) => b * m) - Tc, 1, 1e4),
      };
      const times = Tc / T;
      return {
        question: `In ${name} ${atom} has a magnet of ${num(p)} Bohr magnetons, M at full order is ${num(M)} A/m, and the order lasts up to ${num(Tc)} K. How many times stronger is the real push between the atoms than plain magnetism could be? Take the field of a round hole for an atom. (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: times, why: `Plain magnetism would keep order up to ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K. The real ${num(Tc)} K are ${num(times)} times as much.` },
        wrong: [
          { value: times / 3, why: "You gave the atom the full field of M. In a round hole only a third of it is left.", mistake: "wrong-hole", work: [`${num(p)} × ${num(3 * third)} × 0.672 = ${num(3 * T)} K`, `${num(Tc)} / ${num(3 * T)} = ${num(times / 3)}`] },
          { value: times * p, why: `You counted one Bohr magneton for the atom. It has ${num(p)}.`, mistake: "one-part-only", work: [`${num(third)} × 0.672 = ${num(T / p)} K`, `${num(Tc)} / ${num(T / p)} = ${num(times * p)}`] },
          { value: T, why: `${num(T)} K is how far plain magnetism would get. Now compare it with the real ${num(Tc)} K.`, mistake: "stopped-early", work: [`${num(p)} × ${num(third)} × 0.672 = ${num(T)}`] },
          { value: 1, why: "It would be 1 if the atoms held each other by their magnetism. Do the sum, and you see that this gets only a few degrees above absolute zero.", mistake: "magnetism-holds", work: ["They are magnets, so magnetism holds them: once"] },
        ],
        typed: { unit: "times", hint: "First work out up to what temperature plain magnetism would keep order. Then compare it with the real one." },
        solution: [`The field of the other atoms in a round hole is M/3 × 1.257 millionths = ${num(third)} T.`, `It is worth ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K. So plain magnetism would lose against heat there.`, `The order really lasts up to ${num(Tc)} K, and the temperature goes with the strength of the push.`, `${num(Tc)} / ${num(T)} = ${num(times)} times.`],
        sense: "The rest is the exchange effect: electric forces, together with the rule that electrons with the same spin keep apart.",
        proof: () => { const ball = inBall(0, M); return solve((q) => lost((m) => q * ball * m) - Tc, 0.1, 1e5); },
      };
    },
  },
  {
    id: "hidden-order", name: "The magnet that was there all along", concept: true,
    spot: "Something is magnetized, heated, knocked, cut or cooled, and the question is what happens to its magnetism, or why.",
    teach: [
      "Picture a stadium where everybody holds up an arrow. In each block all arrows point the same way, but every block has chosen a way of its own. From an airplane you see no direction at all. An ordinary nail is such a stadium. Each block, too small to see, is as strongly magnetized as iron can be. From outside it all cancels.",
      "So a magnet that comes near does not have to win over the atoms one by one. At the border between two blocks a few rows change over to the block that already points the right way, then a few more. That takes very little. In soft iron the borders go back afterwards. In hard steel they get stuck, and you have a permanent magnet.",
      "There are two ways to spoil it. Shake the borders loose, with a hammer or some heat, and the blocks go back to cancelling. Or heat it above the Curie temperature, and the order within each block is gone too. When it cools, that order comes back by itself. But each block chooses its own way again. The atoms were never harmed, not for a moment.",
    ],
    see: {
      demo: { plot: "curie" },
      guess: "Iron on your table is at 293 K, and its Curie temperature is 1,043 K. That is 0.28 on this axis. How much of the magnetism is lined up inside each region there: a little, about half, or nearly all? Then find 0.9 on the axis.",
      saw: "At 0.28 nearly all of it is lined up: more than 99 percent on this curve, and about 98 in real iron. That is so in every nail and in every iron pan. At 0.9 it is still about half. All the rest goes in the last tenth before 1.",
    },
    plan: [
      "Ask first: is it above or below the Curie temperature? Above it there is no order at all.",
      "Below it every region is fully magnetized. So ask what the regions do: do they cancel, or does one way win?",
      "Did something move their borders, such as a field, a knock or some heat? And do they go back?",
      "Never look for something that went in or came out. The atoms are always magnets.",
    ],
    say: {
      ask: "A friend says: \"This screwdriver has taken up magnetism from the magnet.\" What do you answer?",
      points: ["The atoms of the screwdriver were magnets before", "They were lined up in regions that cancelled", "The magnet made the regions that point its way grow", "In hard steel the borders got stuck, and the magnet itself lost nothing"],
      model: "Nothing went from the magnet into the screwdriver, and the magnet is as strong as before. The screwdriver was full of magnetism all the time, but in small regions that pointed different ways and cancelled. The magnet made those grow that pointed its way. In hard steel the borders got stuck there, so one direction keeps the upper hand.",
    },
    step: "Then why isn't every nail a magnet?",
    make: fromCases({
      1: [
        (r) => {
          const who = r.pick(PEOPLE), [thing, count] = r.pick([["nails", 50], ["sewing needles", 100], ["screwdrivers", 20], ["steel pins", 200], ["paper clips", 80]] as const);
          return {
            question: `${who} strokes ${count} ${thing} with the same strong magnet, one after the other. All of them become weak magnets. What about the strong magnet afterwards?`,
            right: ["It is as strong as before, because it gave nothing away", "It only made regions grow that were in the steel already."],
            wrong: [["It is weaker, because it had to share its magnetism", "Magnetism is not a stuff that can be shared out. Each piece had its own all the time.", "something-added"], [`It has lost a little for each of the ${count} pieces`, "Nothing goes over, not even a little. Otherwise the magnets in a factory would soon be used up.", "something-added"]],
            solution: [`In each of the ${thing} the atoms are magnets, lined up in small regions that cancel.`, "The strong magnet makes those regions grow that point its way. They are paid for with the work of the hand that pulls the pieces off again.", "Its own regions stay as they are. So it is as strong as before."],
            sense: "A magnet on a kitchen wall can hold knives for years and does not wear out.",
            because: `Weigh the magnet and the ${thing} before and after: the scale shows no difference. Nothing has gone from the one to the others.`,
          };
        },
        (r) => {
          const [fire, hot] = r.pick([["a campfire", 900], ["the flame of a gas burner", 1000], ["a pottery kiln", 950], ["a blacksmith's fire", 1100]] as const), thing = r.pick(["an iron nail", "an iron key", "a piece of iron wire", "an iron washer"]);
          return {
            question: `${capital(thing)} lies in ${fire} until it is ${num(hot)} °C hot. While it glows, a magnet on a long iron-free handle is brought close. What happens?`,
            right: ["Nothing you could notice", "Above 770 °C the atoms of iron no longer agree. What is left is a response thousands of times weaker."],
            wrong: [["It is pulled harder than when cold", "Heat shakes the atoms out of line. It never helps them to agree.", "heat-has-aim"], ["It is pushed away", "Heat does not turn the atoms around. It mixes their directions, and a mixture has no side to push with.", "heat-has-aim"]],
            solution: ["Iron follows a magnet so eagerly because its atoms agree by themselves in every region.", `They do so only below the Curie temperature, 770 °C. At ${num(hot)} °C the order is gone.`, "Without order there are no regions that could grow, so the magnet hardly finds anything to hold."],
            sense: "Blacksmiths use this. When the steel no longer sticks to a magnet, they know how hot it is.",
            because: "Let it cool, and below 770 °C it jumps to the magnet again. So the iron itself was never changed, only its order.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["nail", "nail"], ["iron key", "iron key"], ["iron hook", "paper clip"], ["iron bolt", "iron nut"], ["sewing needle", "pin"]] as const);
          return {
            question: `The atoms in ${an(a)} are magnets, and at room temperature they are almost perfectly lined up by themselves. Why does ${an(a)} from the drawer not pull at ${a === b ? "another one" : an(b)}?`,
            right: ["It is divided into small regions that cancel outside", "Inside each region the order is perfect. But the regions point different ways."],
            wrong: [["Its atoms only become magnets when a magnet touches them", "They are magnets all the time. A magnet only decides which regions get larger.", "something-added"], ["At room temperature the heat has mixed the atoms completely", "That takes 770 °C. At room temperature about 98 percent of the order is there, within each region.", "heat-has-aim"]],
            solution: ["Below 770 °C the atoms of iron line up by themselves, so each small region is as strongly magnetized as can be.", "But one region points this way and the next one that way.", "From outside their fields cancel, and that saves the energy which a big outside field would cost."],
            sense: "The same piece jumps to a magnet at once. A thing without any magnets in it would not.",
            because: "Fine magnetic dust on a polished piece gathers along thin lines. Those are the borders between the regions, and one can see them under a microscope.",
          };
        },
        (r) => {
          const [thing, tool] = r.pick([["bar magnet", "a saw"], ["magnetized needle", "a pair of pliers"], ["magnetized knitting needle", "wire cutters"], ["long flat magnet", "a fine metal saw"]] as const);
          return {
            question: `A ${thing} is cut through the middle with ${tool}. What are the two pieces?`,
            right: ["Two shorter magnets, each with a north and a south pole", "The regions in each piece still point the same way, and where a magnetized piece ends it has a pole."],
            wrong: [["One piece with only a north pole and one with only a south pole", "The poles are not things that sit in the ends. A pole is where the lined-up atoms stop, and now they stop at the cut as well.", "something-added"], ["Two pieces without magnetism, because the circle is broken", "Lines of B go across a cut without trouble, and the atoms on both sides are lined up as before.", "empty-no-field"]],
            solution: [`In a ${thing} the regions along the whole length point mostly the same way.`, "The cut changes nothing about that. It only makes two new ends.", "An end of a magnetized piece is a pole. So each half has two of them."],
            sense: "Go on cutting down to a single atom, and it is still a magnet with two poles.",
            because: "Think of each piece as a coil with the current on its skin. Cut a coil in two, and you have two coils, not two halves of a pole.",
          };
        },
        (r) => {
          const [place, temp] = r.pick([["on a summer day of 30 °C", 30], ["in a cup of tea at 60 °C", 60], ["on a warm heater at 45 °C", 45], ["in a car in the sun at 50 °C", 50]] as const);
          return {
            question: `Gadolinium is a metal with a Curie temperature of about 20 °C. In a refrigerator a piece of it sticks to a magnet. What does it do ${place}?`,
            right: ["It hardly sticks any more, because its order is gone", `${temp} °C is above its Curie temperature. Its atoms no longer line up by themselves, and only a weak pull is left.`],
            wrong: [["It sticks even better, because warmth stirs its atoms", "More shaking means less order. The pull comes from order.", "heat-has-aim"], ["It has become an ordinary metal for good", "Its atoms are still magnets. Cool it below 20 °C, and it sticks again.", "something-added"]],
            solution: ["Every ferromagnet has its own Curie temperature. For iron it is 770 °C, for gadolinium about 20 °C.", `${temp} °C is above that, so the order that the atoms make by themselves is gone.`, "A magnet still lines up a small part of them, so a weak pull remains."],
            sense: "Iron does the same thing. You only have to heat it until it glows.",
            because: "Put it back into the refrigerator, and it sticks as before. What comes and goes with the temperature is order, not the atoms.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, way] = r.pick([["A steel magnet", "in a very hot oven"], ["An iron horseshoe magnet", "in a blacksmith's fire"], ["A steel compass needle", "over a gas flame"], ["The steel magnet of an old telephone", "in a kiln"]] as const), hot = r.pick([800, 850, 900]);
          return {
            question: `${thing} is heated to ${hot} °C ${way}, and then cools down slowly, far from other magnets and shielded from the Earth's field. What do you have in the end?`,
            right: ["A piece of steel whose magnetized regions cancel", "Below 770 °C the atoms agree again, so every region is fully magnetized. But nothing tells the regions which way to choose."],
            wrong: [["The same magnet as before, because the order comes back", "The order within each region does come back. The common direction of all regions does not.", "heat-has-aim"], ["A piece of steel whose atoms are no longer magnets", "Every atom has its spinning electrons as before. Heat only mixed their directions.", "something-added"]],
            solution: [`At ${hot} °C the steel is above 770 °C, so all order is gone.`, "On the way down the atoms begin to agree again at 770 °C, first here, then there, each group on a direction of its own.", "So every region is magnetized as strongly as before, and the regions cancel. Outside there is hardly any field."],
            sense: "Bring a strong magnet near it afterwards, and it becomes a magnet again. Nothing was lost for good.",
            because: "If the old direction came back, something in the steel would have to remember it. But above the Curie temperature every trace of a direction has been shaken away.",
          };
        },
        (r) => {
          const metal = r.pick([["nickel", 355, "a candle"], ["nickel", 355, "a small gas flame"], ["gadolinium", 20, "a cup of hot water"]] as const);
          return {
            question: `A small piece of ${metal[0]} hangs on a thin wire like a pendulum, and a magnet holds it off to one side. ${capital(metal[2])} is put just under the place where it hangs. (${capital(metal[0])} loses its order at about ${metal[1]} °C.) What do you see?`,
            right: ["It drops away and is caught again, over and over", `Above ${metal[1]} °C the magnet cannot hold it. Away from the heat it cools, and its atoms line up again.`],
            wrong: [["It drops away once and then hangs down for good", "Its atoms are not spoiled. As soon as it is cooler they agree again, and it can be caught.", "something-added"], ["The magnet holds it more firmly the hotter it gets", "Heat breaks the order that the magnet needs. The pull gets weaker, and near the Curie temperature it breaks down.", "heat-has-aim"]],
            solution: [`Below ${metal[1]} °C the metal is ferromagnetic, and the magnet holds it.`, "The heat brings it above that temperature. The order is gone, the pull breaks down, and it swings away.", "Out there it cools below the Curie temperature. The order is back, and as it swings close, the magnet catches it again."],
            sense: "People have built little motors that run on just this. Heat goes in, motion comes out.",
            because: "The metal passes its Curie temperature in both directions, and what heat mixes, cooling lets sort itself again. So the game can go on for as long as the heat lasts.",
          };
        },
        (r) => {
          const [soft, hard] = r.pick([["The soft iron core of a doorbell's coil", "a steel screwdriver"], ["The soft iron of a relay", "the steel needle of a compass"], ["The soft iron of a lifting magnet in a scrapyard", "a magnetized steel file"], ["The soft iron core in a school kit", "a steel knitting needle"]] as const);
          return {
            question: `${soft} lets go as soon as the current is off. But ${hard}, once it has been in a strong coil, stays a magnet. What is the difference between the two?`,
            right: ["In hard steel the borders of the regions get stuck", "Both were full of magnetized regions all along. In soft iron the borders between them move back freely, and the regions cancel again."],
            wrong: [["The hard steel took up more magnetism from the coil", "Neither took anything up. The coil only moved the borders of regions that were there already.", "something-added"], ["The atoms of soft iron are magnets only while a current flows", "They are always magnets. Without a current their regions go back to cancelling.", "no-wire-nothing"]],
            solution: ["The coil makes the regions grow that point its way, in both materials.", "In pure soft iron the borders slide easily. When the current is off they slide back, and the regions cancel again.", "Hard steel is full of small obstacles. The borders hang on them, and the regions keep the size that the coil gave them."],
            sense: "So a doorbell needs soft iron and a compass needs hard steel. Exchange them, and neither works.",
            because: "Tap the magnetized steel hard a few times, and it loses much of its strength. The knocks free the borders. Soft iron needs no knocks.",
          };
        },
        (r) => {
          const field = r.pick(["a coil that makes a thousandth of a tesla", "a weak coil, a thousandth of a tesla"]), salt = r.pick(["a crystal of copper sulfate", "a paramagnetic salt", "a piece of a manganese salt"]);
          return {
            question: `In ${field}, a closed ring of soft iron becomes magnetized to more than half of the most there can be. In ${salt} the same field lines up less than a hundred-thousandth. Both have atoms that are small magnets. Why is it so easy with iron?`,
            right: ["The iron's atoms were lined up already, region by region", "Only the borders between the regions had to move. The field does not have to win against the heat, atom by atom. That has been done by the push between neighbors."],
            wrong: [["The atoms of iron are magnets a hundred thousand times stronger", "An iron atom counts about two electron magnets, and an atom of the salt from one to five. That is no great difference.", "something-added"], ["Magnetism between the iron atoms is so strong that it takes over", "The magnetic push between the atoms is far too weak for that. What holds them in line is electric.", "magnetism-holds"]],
            solution: ["In the salt every atom stands alone. The field has to line them up against the heat, and at room temperature heat wins by far.", "In iron the neighbors hold each other in line. Within a region the order is nearly perfect before the coil is switched on.", "So the coil only moves the borders between the regions. In soft iron that takes hardly any field."],
            sense: "It is the difference between turning every single leaf and opening a door.",
            because: "Heat the iron above 770 °C, where the regions are gone, and it responds thousands of times more weakly. So it was the regions that made it easy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, use] = r.pick([["a steel screwdriver", "to pick up a screw"], ["a pair of steel scissors", "to pick up a pin"], ["a steel sewing needle", "for a compass"]] as const);
          return {
            question: `${who} strokes ${thing} several times with a magnet, always in the same direction, ${use}. Why always in the same direction?`,
            right: ["So that the same regions grow with each stroke", "Each stroke pushes their borders a little farther. Going back and forth would push them one way and then the other."],
            wrong: [["So that more magnetism flows into the steel", "Nothing flows in. The steel had all its magnetism before the first stroke.", "something-added"], ["So that the rubbing warms the atoms into line", "Warmth shakes the atoms and can only disturb their order. It has no direction.", "heat-has-aim"]],
            solution: ["The steel is full of regions that cancel. The end of the magnet makes those grow that point along its field.", "In hard steel the borders move in small jumps from obstacle to obstacle, and stay there.", "Each stroke in the same direction brings more of them over. A stroke backward would undo a part of it."],
            sense: "After some twenty strokes there is hardly any gain. By then the borders are where this magnet can bring them.",
            because: "Stroke it in the other direction afterwards, and it first gets weaker and then becomes a magnet with its poles exchanged.",
          };
        },
      ],
      3: [
        (r) => {
          const hot = r.pick([150, 160, 180, 200]), who = r.pick(PEOPLE);
          return {
            question: `${who} heats a neodymium magnet to ${hot} °C, which is well below its Curie temperature of about 310 °C, and lets it cool. It is now much weaker. What happened?`,
            right: ["Some regions came loose and turned against the others", "The heat loosened what held them in place. The order within each region was never lost. Only the balance between the regions changed."],
            wrong: [["The atoms lost their order and did not find it again", `At ${hot} °C the atoms of a region still agree for the most part. That order ends only at about 310 °C, and it comes back by itself anyway.`, "heat-has-aim"], ["Some of the magnetism has left the metal with the heat", "Magnetism is no stuff that could leave. Every region is as strongly magnetized as before.", "something-added"]],
            solution: [`${hot} °C is below 310 °C, so inside each region most of the order is still there.`, "But a magnet works only because its regions are held in a state where one direction wins.", "Heat loosens this hold. Here and there a region turns over, so that the field outside gets smaller. That means toward cancelling.", "After cooling the regions are fully magnetized again, but now some of them stand against the others."],
            sense: "This is why the makers of magnets name a highest working temperature far below the Curie temperature. For simple neodymium magnets it is about 80 °C.",
            because: "Put it into a strong coil without heating it again, and its old strength is back. So neither its atoms nor their order were damaged.",
          };
        },
        (r) => {
          const [where, what] = r.pick([["On the floor of an ocean", "stripes of old lava"], ["On the slope of a volcano", "layers of old lava"], ["In an old river valley", "sheets of basalt, one on top of the other"]] as const);
          return {
            question: `${where} there are ${what}. Lava contains magnetite, which orders itself below 585 °C. The lava cooled in the field of the Earth. Some of these rocks are magnetized along today's field, and others exactly against it. What does that tell us?`,
            right: ["When those others cooled, the Earth's field pointed the other way", "On cooling, the regions take the direction of the field that is there at that moment, and later they are stuck."],
            wrong: [["Heat had turned their magnetism around before they cooled", "Heat mixes directions and never chooses one. The choice came from the field outside.", "heat-has-aim"], ["Today's field has slowly turned them around since then", "A weak field cannot move borders that are stuck in cold rock. And if it could, it would turn them along itself and not against.", "lost-direction"]],
            solution: ["Hot lava is above the Curie temperature of magnetite, so it holds no direction at all.", "As it cools through 585 °C, the atoms order themselves. Even a weak field is enough to tip the choice its way at that moment.", "In the cold rock the direction is stuck for millions of years.", "So each layer has kept the direction of the Earth's field from the time when it cooled."],
            sense: "The Earth's field has turned over hundreds of times. The last time was about 780,000 years ago.",
            because: "Rocks of the same age from all over the world agree with one another. If each had turned around by chance, they would not.",
          };
        },
        (r) => {
          const metal = r.pick([["iron", 770], ["nickel", 355], ["cobalt", 1115]] as const);
          return {
            question: `${capital(an(metal[0]))} rod gets the same amount of heat every second, and a thermometer shows how fast it warms up. As it comes close to ${num(metal[1])} °C, it warms more and more slowly. Just above that temperature it suddenly goes faster again. Why?`,
            right: [`Up to ${num(metal[1])} °C a part of the heat breaks the magnetic order`, "Order has less energy than disorder. Whoever breaks it has to pay, and most of the price is due near the Curie temperature. Above it no order is left to break."],
            wrong: [[`Up to ${num(metal[1])} °C a part of the heat turns the magnetism around`, "Heat does not turn the magnetism around. It breaks the agreement of the atoms, and above that temperature there is none left to break.", "heat-has-aim"], ["The magnetism leaves the rod and takes heat along with it", "Nothing leaves the rod. The heat stays in it, as the energy of spins that no longer agree.", "something-added"]],
            solution: ["Atoms that agree have less energy than atoms that do not. So breaking the order costs energy.", "Far below the Curie temperature the order hardly changes with each degree. Close to it, it falls steeply, so each degree costs much more.", `At ${num(metal[1])} °C the order is gone. From here on all the heat goes into warming, so the thermometer rises faster.`],
            sense: "So you can find the Curie temperature with a heater and a thermometer, without any magnet.",
            because: "On cooling the same thing happens the other way around: near that temperature the rod gives off extra heat and cools more slowly for a while.",
          };
        },
        (r) => {
          const metal = r.pick([["nickel", "0.1", 627], ["iron", "1", 1043], ["cobalt", "0.7", 1388]] as const);
          return {
            question: `The atoms of ${metal[0]} feel each other's magnetic fields. A calculation says that this alone could keep them in line only up to about ${metal[1]} K. In fact ${metal[0]} keeps its order up to ${num(metal[2])} K. What must we conclude?`,
            right: ["Something much stronger than magnetism holds the atoms in line", "It is the exchange effect: electrons with the same spin keep apart, and that saves electric energy."],
            wrong: [["The magnetic fields between atoms are much stronger than the calculation says", "They can be worked out from the size of the atomic magnets and their distances, both well known. No error of a thousand times hides there.", "magnetism-holds"], ["The metal's own heat helps to line them up", "Heat only disturbs order. It is what the push between the atoms has to win against.", "heat-has-aim"]],
            solution: ["The size of each atomic magnet and the distance between the atoms are known, so the magnetic push can be calculated.", `It would lose against the heat above ${metal[1]} K.`, `The order lasts up to ${num(metal[2])} K, so the real push must be stronger by a factor of a thousand or more.`, "Only electric forces are that strong between atoms. With the rule that equal spins keep apart, they make neighbors agree."],
            sense: "So magnetism is not what makes a magnet. It is only what you notice of it from outside.",
            because: "If magnetism did it, the metal gadolinium would beat them all, for its atoms are more than three times as strong magnets as those of iron. In fact it loses its order at 20 °C already, long before iron, nickel and cobalt.",
          };
        },
        (r) => {
          const [first, second] = r.pick([["north", "south"], ["east", "west"], ["left", "right"]] as const);
          return {
            question: `A tiny grain of iron, so small that it is one single region, is heated above 770 °C and cooled again, in a place without any field. This is done many times. How is it magnetized afterwards?`.replace("many times", r.pick(["many times", "a hundred times", "a thousand times"])),
            right: [`Fully, each time, but as often to the ${first} as to the ${second}`, "Below 770 °C the neighbors make each other agree. Which way they agree on is decided by chance."],
            wrong: [[`Fully, and to the ${first}, as it was at the beginning`, "Above 770 °C every trace of the old direction is shaken away. Nothing is left that could remember it.", "heat-has-aim"], ["Not at all, because no field tells it which way to point", "It needs no field. A few atoms that agree by chance pull all the others along.", "no-wire-nothing"]],
            solution: ["Above the Curie temperature there is no order, so nothing remembers the direction from before.", "On cooling, the state without order cannot last. The smallest chance group that agrees draws in its neighbors.", "So the grain ends fully magnetized. No direction is better than its opposite, so both come up equally often."],
            sense: "It is like a pencil that stands on its tip. It will surely fall, and nobody can say to which side.",
            because: `The curve and the line of the lesson look the same when ${first} and ${second} change places. So they cannot prefer one of the two.`,
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "ferromagnetism", mistakes, ideas,
  questions: {
    // Fully magnetized iron at room temperature has M = 1.71 million amperes per meter.
    "13h5brz": {
      idea: "skin-current", level: 1,
      typed: [
        { value: 1.36, why: "You divided by 1.257. The rod is a long coil, and for a coil the field is the ampere-turns on each meter times this number.", mistake: "upside-down", work: ["1.71 / 1.257 = 1.36"] },
        { value: 2150000, why: "The constant is 1.257 millionths, not 1.257. A million times a millionth is 1, so the two powers cancel.", mistake: "unit-slipped", work: ["1,710,000 × 1.257 = 2,150,000"] },
        { value: 1.075, why: "That is the field at the flat end of the rod, where only one half helps. Inside a long rod both halves do.", mistake: "one-part-only", work: ["2.15 / 2 = 1.075 T"] },
        { value: 0, why: "There is no wire and no battery, but every atom carries a tiny current. On the skin of the rod these are left over.", mistake: "no-wire-nothing", work: ["No current in a wire, so no field"] },
      ],
      solution: ["M = 1,710,000 A/m means that the atoms leave a current of 1,710,000 A around each meter of the rod.", "So the rod is a long coil with 1,710,000 ampere-turns on each meter.", "In a long coil B is that number times 1.257 millionths: 1.71 × 1.257 = 2.15 T. The million and the millionth cancel."],
      sense: "This is the most that iron's own atoms can do. It is why electromagnets with iron get hard to push much beyond 2 teslas.",
    },
    // Now let the magnetization be uneven. In a block it points upward everywhere, but it is strong on the left side and weaker on the right.
    "68jgaz": {
      idea: "leftover-current", level: 1, options: [{ mistake: "always-cancel" }, null, { mistake: "lost-direction", work: ["M is strong on the left and weak on the right.", "So something flows from left to right and out."] }],
      solution: ["Look at the wall between two neighbors. On it the left atom's current runs one way, and the right atom's current the other way.", "If both are equally strong, nothing is left. Here the left one is a little stronger, so a little is left over.", "This happens at every wall, so a current runs through the inside. On each square meter it is as large as M changes in each meter sideways."],
      sense: "Take the extreme case: M drops to nothing at once. Then all of the current is left, and that is the skin current of a magnet.",
    },
    // A ring of iron has a coil wound all the way around it. A second ring, of wood, has the same coil and the same current.
    glyh84: {
      idea: "h-bookkeeping", level: 2, options: [{ mistake: "h-is-b", work: ["Iron makes the field stronger.", "H and B are both the field, so both are larger."] }, { mistake: "h-is-b" }, null],
      solution: ["Walk once around inside each ring and add up H. You get the ampere-turns of the coil. They are the same for both rings, so H is the same.", "B is made by the coil and by the atoms. B = (H + M)/(ε₀ c²).", "In wood M is as good as zero. In iron the atoms line up, and M is hundreds or thousands of times as large as H. So B is much larger there."],
      sense: "The meter for the current shows the same for both rings, and H is only that reading in another unit. It cannot know what is inside the coil.",
    },
    // A transformer core of 0.01 cubic meters has a nearly square loop.
    "1tpyub5": {
      idea: "loop-area", level: 2,
      typed: [
        { value: 37.5, why: "You measured the loop from its middle, 50 wide and 1.5 high. That is only a quarter of it.", mistake: "half-loop", work: ["50 × 1.5 = 75 J", "75 × 0.01 × 50 = 37.5 W"] },
        { value: 75, why: "You took one side whole and the other only from the middle. That is half of the loop.", mistake: "half-loop", work: ["100 × 1.5 = 150 J", "150 × 0.01 × 50 = 75 W"] },
        { value: 3, why: "3 J is the heat of one trip. There are 50 trips in each second.", mistake: "stopped-early", work: ["100 × 3 × 0.01 = 3"] },
        { value: 300, why: "300 J is the heat of one trip in a whole cubic meter. The volume and the 50 trips are still missing.", mistake: "stopped-early", work: ["100 × 3 = 300"] },
        { value: 15000, why: "That would be a whole cubic meter of iron. This core has a hundredth of that.", mistake: "one-part-only", work: ["300 × 50 = 15,000 W"] },
      ],
      solution: ["The loop is 100 A/m wide, from −50 to +50, and 3 T high, from −1.5 to +1.5.", "Its area is 100 × 3 = 300 J for each cubic meter and each trip.", "In 0.01 cubic meters that is 3 J in each trip.", "50 trips a second make 3 × 50 = 150 J each second, which is 150 W."],
      sense: "The core weighs about 77 kg, and 150 W is a little more than the heat of a person at rest. It can get rid of that through its surface.",
    },
    // You want 1 tesla in a gap of 0.02 m. Neglect the iron.
    vfoy11: {
      idea: "once-around", level: 1,
      typed: [
        { value: 796000, why: "That is H in the gap, the ampere-turns for a whole meter of air. This gap is 0.02 m wide.", mistake: "stopped-early", work: ["1 / 0.000001257 = 796,000"] },
        { value: 15920000, why: "The gap went in as 20 mm. H counts amperes on each meter, so use 0.02 m.", mistake: "unit-slipped", work: ["796,000 × 20 = 15,920,000"] },
        { value: 39800000, why: "You divided by the width. But a wider gap needs more ampere-turns, not fewer.", mistake: "upside-down", work: ["796,000 / 0.02 = 39,800,000"] },
        { value: 0.0159, why: "You used 1.257 for the constant. It is 1.257 millionths, so the answer is a million times larger.", mistake: "unit-slipped", work: ["0.02 / 1.257 = 0.0159"] },
      ],
      solution: ["Once around, H adds up to N I. The iron takes almost nothing, so all of it is for the gap: N I = H₂ l₂.", "In the gap there is only air, so H₂ = 1 / 0.000001257 = 796,000 A/m.", "The gap is 0.02 m wide: 796,000 × 0.02 = 15,920, so about 15,900 ampere-turns."],
      sense: "With 10 amperes that is 1,590 turns, a coil as large as a cake. Such magnets stand in many laboratories.",
    },
    // Now switch the current off, so that N I is zero. The iron remembers, and there is still some B across the gap.
    "6k74nf": {
      idea: "once-around", level: 3, options: [{ mistake: "no-wire-nothing", work: ["N I = 0, so H = 0 everywhere"] }, { mistake: "h-is-b", work: ["B points forward in the iron, and H goes with B."] }, null],
      solution: ["The rule holds with no current too: H₁ l₁ + H₂ l₂ = N I = 0.", "In the gap there is only air, so H₂ = ε₀ c² B. There is a B, so H₂ is not zero, and it points along B.", "The two parts must cancel. So H₁ in the iron has to be negative: it points backward, against B."],
      sense: "It has to be a small number, since the iron is long and the gap short. But in soft iron even a small backward H is enough to undo the magnet.",
    },
    // Nickel loses its order at 627 K. In this simple picture its response M/H at 647 K comes out as 12 thousandths.
    oxk7ao: {
      idea: "feeds-itself", level: 1,
      typed: [
        { value: 10.98, why: "You used the whole temperature, as in Curie's law for a salt. Here the atoms help each other, and only the distance above 627 K counts.", mistake: "wrong-zero", work: ["12 × 647 / 707 = 10.98"] },
        { value: 48, why: "You turned the rule over. Farther above the Curie temperature the response gets smaller.", mistake: "upside-down", work: ["12 × 80 / 20 = 48"] },
        { value: 4, why: "60 degrees is the step between the two measurements. What counts is that 707 K lies 80 degrees above 627 K.", mistake: "wrong-zero", work: ["707 − 647 = 60", "12 × 20 / 60 = 4"] },
        { value: 80, why: "80 degrees is how far 707 K lies above the Curie temperature. Compare it with the 20 degrees from before.", mistake: "stopped-early", work: ["707 − 627 = 80"] },
      ],
      solution: ["Above the Curie temperature the response goes as 1/(T − T_c).", "647 K lies 20 degrees above 627 K, and 707 K lies 80 degrees above it. That is 4 times as far.", "So the response is a quarter: 12 / 4 = 3 thousandths."],
      sense: "It falls fast, though the temperature itself went up by less than a tenth. Close to T_c the atoms help each other a lot, and that help fades quickly.",
    },
    // You heat a magnet until it glows bright orange.
    h25nac: {
      idea: "hidden-order", level: 1, options: [{ mistake: "heat-has-aim" }, null, { mistake: "heat-has-aim" }],
      solution: ["Heat shakes the atoms. The hotter it is, the harder it is for them to agree.", "Iron that glows bright orange is far above 770 °C, its Curie temperature. There the order is gone altogether.", "When it cools, the atoms agree again, region by region. But the regions do not agree on one direction, so hardly any magnet is left."],
      sense: "Shaking a box of sorted matches never sorts them better, and it does not turn them all around either.",
    },
    // A magnetized rod is sawn straight through, and the two pieces are held a hair's breadth apart.
    "1eyxrbv": {
      idea: "hole-and-push", level: 1, options: [{ mistake: "empty-no-field" }, { mistake: "wrong-hole", work: ["In a hole a third is left."] }, null],
      solution: ["Lines of B never end. What comes up to the cut on one side must go on across it.", "The crack is flat and narrow, so the lines have no room to spread out to the sides. All of them cross.", "So B in the crack is the same as in the iron next to it. (H is another matter: in the crack it is much larger, for there M is missing.)"],
      sense: "Pull the pieces far apart, and the lines do spread out. Then the field between them gets weak.",
    },
    // Could the neighbors talk by plain magnetic forces, with λ = ⅓?
    "1myf44b": {
      idea: "hole-and-push", level: 2,
      typed: [
        { value: 0.491, why: "That is for one Bohr magneton. An iron atom has 2.2 of them.", mistake: "one-part-only", work: ["0.73 × 0.672 = 0.491 K"] },
        { value: 1.606, why: "That is the atom's magnet times the field. Each Bohr magneton in 1 tesla is worth 0.672 K, and that is still missing.", mistake: "stopped-early", work: ["2.2 × 0.73 = 1.606"] },
        { value: 2.39, why: "You divided by the 0.672. It says how many kelvins one Bohr magneton in 1 tesla is worth, so it has to be multiplied.", mistake: "upside-down", work: ["2.2 × 0.73 / 0.672 = 2.39"] },
        { value: 3.24, why: "You gave the atom the full field of a flat crack. For the place of an atom the third is right, and the 0.73 tesla have it in them already.", mistake: "wrong-hole", work: ["3 × 0.73 = 2.19 T", "2.2 × 2.19 × 0.672 = 3.24 K"] },
        { value: 1043, why: "That is iron's true Curie temperature. The question is how far plain magnetism alone would get.", mistake: "magnetism-holds", work: ["770 °C is 1,043 K."] },
      ],
      solution: ["The order lasts until the heat is worth as much as the push that one atom feels at full order.", "The push: 2.2 Bohr magnetons in a field of 0.73 tesla make 2.2 × 0.73 = 1.606.", "Each Bohr magneton in 1 tesla is worth 0.672 K: 1.606 × 0.672 = 1.08 K."],
      sense: "Iron is magnetic at 1,043 K, about a thousand times that. So the atoms are held in line by something else, and it is electric.",
    },
    // What changes when you magnetize a nail?
    uvuld1: {
      idea: "hidden-order", level: 1, options: [null, { mistake: "something-added" }, { mistake: "something-added" }],
      solution: ["At room temperature the atoms of a nail are nearly all lined up already, within small regions.", "These regions point different ways, so outside they cancel, and the nail seems not to be magnetic.", "A magnet makes the regions grow that point its way, and turns others. Nothing goes in. The regions only stop cancelling."],
      sense: "That is why it takes so little. A weak magnet does in a moment what would be hopeless if every atom had to be lined up against the heat.",
    },
  },
};
