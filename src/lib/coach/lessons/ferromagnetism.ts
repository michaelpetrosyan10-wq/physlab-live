/** Iron: the current on a magnet's skin, H and B, the loop, the gap, the Curie temperature, and what holds the atoms in line. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num as plain, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "h-is-b", habit: "names", name: "Mixed up H and B",
    thinking: "Both get called the magnetic field, both are arrows, and in air they always go together. So it feels as if whatever happens to one has to happen to the other, and it's hard to say which of them has the iron in it.",
    why: [
      "Wind 100 turns around a wooden ring and 100 around an iron ring of the same size, and send 1 ampere through both. Go once around inside either ring, and 100 ampere-turns pass through your path, so H is the same in both. But a small second coil shows that B in the iron is perhaps a thousand times larger.",
      "Their units are different too. H is in amperes per meter and counts only what your own coil does. B is in teslas, and it's what really pushes on a moving charge. The iron adds its part to B for free.",
    ],
    fix: "For each number, ask whether it's what your coil does or what's really there, atoms included. The first is H and the second is B.",
    always: "H is my coil's effort. B is the real field, atoms included.",
  },
  {
    id: "no-wire-nothing", habit: "limits", name: "No current in the wires, so nothing there",
    thinking: "In most problems about magnetic fields, a wire makes the field. So when no wire carries a current, it seems that nothing can be left.",
    why: [
      "A refrigerator magnet has no battery, and it still holds up a postcard for years. There are currents in it, tiny ones in every atom, and they never run down.",
      "H can fool you in the same way. Without a current in a wire, all we know is that H adds up to zero around a closed path. If you hike over a hill, 50 m up and 50 m down, your climb adds up to zero too, but you were hardly ever on level ground.",
    ],
    fix: "Count the atoms as well as the wires. And when a sum is zero, look for plus and minus parts that cancel.",
    always: "A total of zero doesn't mean zero everywhere.",
  },
  {
    id: "always-cancel", habit: "limits", name: "Neighbors always cancel",
    thinking: "In an evenly magnetized piece, the tiny currents of neighboring atoms cancel everywhere inside. It's such a handy picture that it's easy to keep using it when the magnetization isn't even anymore.",
    why: [
      "Suppose five people push on a door from one side and five from the other, and it doesn't move. Now send two of them home from one side. The rest still push against each other, but the push of two people is left over.",
      "The currents work the same way. Where a strong region touches a weaker one, more current flows one way than comes back the other way. The outer surface is the extreme case, because there the neighbor is air and nothing comes back at all.",
    ],
    fix: "Subtract the weaker one from the stronger one. Only equal neighbors leave nothing.",
    always: "Equal neighbors cancel. Unequal ones leave their difference.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of which way it points",
    thinking: "You had the right pieces and lost track of which way one of them goes. That's easy to do here, because almost everything has a direction: M points along the magnet, its current runs around it, and H can even point against B.",
    why: [
      "Hold your right hand around a magnetized rod with your thumb along M, and your fingers show you the current. It goes around the rod, never along it or out of it. If it ran along the rod, charge would pile up at the ends, and nobody ever got a shock from a magnet.",
      "Things that point in opposite directions get opposite signs. If you walk 10 steps east and then 10 steps west, you're back where you started, not 20 steps away.",
    ],
    fix: "Before you add anything, draw an arrow for each part and choose which way counts as plus. Use your right hand for the current around M.",
    always: "Thumb along M, fingers along the current. Backward counts as minus.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One number in the question stands out, and you worked with that one. The rule has another piece that's easy to miss because nothing calls attention to it, like a second stretch of the path, the coil's own share, the volume, the shape, or the other neighbor.",
    why: [
      "Go once around inside an electromagnet, through 1 meter of iron and then 2 cm of air. The short piece looks as if you could ignore it, but it takes 99 percent of the ampere-turns.",
      "You can't tell just by looking which piece is the small one. You find out when you write them all down next to each other.",
    ],
    fix: "Write down the whole rule first, with every piece in it. Then decide what's small enough to leave out.",
    always: "Write down every piece first, then drop the small ones.",
  },
  {
    id: "half-loop", habit: "part", name: "Measured the loop from its middle",
    thinking: "The loop reaches out to a certain number on the right, and that number looks like its width. The zero of the graph is in the middle, and we're used to measuring from zero.",
    why: [
      "Draw a box-shaped loop on graph paper, from −2 to +2 across and from −3 to +3 up, and count the little squares inside. There are 24. But 2 × 3 is only 6, which is the quarter in the upper right.",
      "On every trip the iron goes through all four corners, including the ones on the minus side, and it takes work to push B both up and down.",
    ],
    fix: "Take the full width, from the left edge to the right edge, and the full height. If the loop is centered on zero, that's twice each number.",
    always: "From −50 to +50 is 100 wide, not 50.",
  },
  {
    id: "unit-slipped", habit: "units", name: "Let a unit slip",
    thinking: "Your method is right. But this lesson jumps between millions of amperes per meter, a constant in millionths, gaps in millimeters and times in minutes, and it's easy to lose one of those steps.",
    why: [
      "You can compare a field with what people can build. The strongest steady magnets in the world reach about 45 teslas, and a refrigerator magnet has less than a tenth of one. If a steel rod comes out at a million teslas, a unit slipped somewhere.",
      "You can check ampere-turns too. Laboratory coils have anywhere from a few hundred to a few hundred thousand. Tens of millions can't be right, and neither can a hundredth of one.",
    ],
    fix: "Before you start, turn millimeters into meters and minutes into seconds, and write the millionths as a power of ten. A million times a millionth is 1.",
    always: "Meters and seconds first. Strong magnets have about 1 tesla.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in step",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true for a coil in air, and in weak fields even iron seems to go along with it, so it feels safe to keep going.",
    why: [
      "A dry sponge easily soaks up the first cup of water, and the second. Then it's full, and whatever else you pour on it runs off. Iron is full, or saturated, when every atom points the same way. Its atoms can add 2.15 teslas and no more.",
      "So if a small coil on an iron ring comes out at 12 teslas, somebody used a number like 5,000 where it no longer holds. Order doesn't follow the temperature in step either. It stays nearly complete for a long time, and then it collapses.",
    ],
    fix: "Compare your result with the most the atoms can give. Once you're close to that, only the coil's own small share keeps growing.",
    always: "Iron saturates near 2 teslas. Check every B against that.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Measured the temperature from the wrong place",
    thinking: "You were given temperatures, so you worked with them, or with the step from one to the other. But this rule goes by something else, which is how far each one is above the Curie temperature.",
    why: [
      "Imagine walking toward the edge of a cliff in the fog. It doesn't matter how far you've come from home or how long your last step was. What matters is how many steps you have left.",
      "Nickel shows it. If you go from 628 K to 629 K, the thermometer hardly notices. But the Curie temperature is 627 K, so your distance above it went from 1 degree to 2, and the response drops to half.",
    ],
    fix: "Subtract the Curie temperature from every temperature first. Then work only with those distances.",
    always: "First subtract the Curie temperature from each temperature.",
  },
  {
    id: "heat-has-aim", habit: "everyday", name: "Thought heat pushes one way",
    thinking: "Heat is energy, and energy gets things done. So it seems that heating a magnet should do something definite to it, like charge it up, turn it around or break it for good.",
    why: [
      "Shake a box of matches that are all lying the same way. They never come out neater, and they never all come out turned around. They come out as a mess, and heat is that kind of shaking.",
      "There's no direction in it. Something that can't tell left from right can't choose a direction for the atoms.",
    ],
    fix: "Think of heat as shaking, which can only work against order. When it's gone, order can come back, but nothing tells it which way to point.",
    always: "Heat shakes. It mixes directions and never chooses one.",
  },
  {
    id: "something-added", habit: "picture", name: "Took magnetism for a substance",
    thinking: "It's natural to picture magnetism as something that flows into a nail, sits in the ends of a magnet, and can be shared, used up or lost. Water, paint and electric charge really do work like that.",
    why: [
      "You can magnetize a hundred nails with one magnet, one after the other. The magnet is as strong as before, and none of the nails got any heavier.",
      "And a nail that has never been near a magnet jumps to one right away. Its atoms were magnets all along, in domains that pointed every which way.",
    ],
    fix: "Ask which domains grew or turned, not what went in or came out.",
    always: "Magnetizing sorts what's already there. Nothing goes in.",
  },
  {
    id: "empty-no-field", habit: "everyday", name: "No iron there, so no field there",
    thinking: "The iron makes the field, so where there's no iron, it seems that nothing can make one. A gap, a crack or a hole looks like a break in a pipe.",
    why: [
      "Hold a nail a finger's width away from a strong magnet. There's only air in between, but you feel the pull, so the field must be there in the air.",
      "Field lines of B also never end. Whatever comes up to a narrow cut on one side has to continue on the other.",
    ],
    fix: "Ask which atoms and wires are around the place, not what's in it.",
    always: "Fields live in empty space too. Lines of B never end.",
  },
  {
    id: "wrong-hole", habit: "picture", name: "Used the rule for a different hole",
    thinking: "You remembered that the atoms' share of the field depends on the shape of the hole, and you picked one of the three rules. They look a lot alike, and nothing in the formula says which shape it's for.",
    why: [
      "Every hole has a current around its wall that takes away what the missing atoms used to give. A needle-shaped hole along M is nearly all wall, so it loses the atoms' whole share. A flat crack across M has hardly any wall, so it loses nothing.",
      "A round hole is in between, and keeps a third of the atoms' share. So from the smallest field to the largest, the order has to be needle, ball, crack.",
    ],
    fix: "Look at how far the hole's wall runs along M. The more wall, the more is taken away.",
    always: "The needle keeps nothing of M, the ball a third, the crack all.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then multiplied where you should divide, or put one number where another belongs. It's easy to turn a formula over, especially one with a tiny constant in it.",
    why: [
      "Make one of the numbers much larger and ask what should happen. A gap twice as wide has to take more ampere-turns, so if your version gives fewer, something is upside down.",
      "Or try a case you know. Iron with M = 1,710,000 A/m has to come out at 2.15 teslas. If you divide 1.71 by 1.257 you get 1.36, so it must be a multiplication.",
    ],
    fix: "Before you trust a formula, ask in words whether more of this should give more or less of that.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. But it's a number from the middle of the calculation, and after all that work it's easy to take it for the answer.",
    why: [
      "If you say the unit of your number out loud, you can hear it. Joules in each cubic meter aren't watts yet, and amperes on each meter aren't ampere-turns yet.",
      "The same 300 joules in each cubic meter could belong to the core of a phone charger or to one in a power station. So 300 can't tell you how much heat either of them makes.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "magnetism-holds", habit: "cause", name: "Thought magnetism holds the atoms in line",
    thinking: "Two bar magnets on a table snap together, so it seems natural that the tiny magnets inside iron line each other up the same way. For about twenty years, nobody could offer a better reason.",
    why: [
      "Work it out for iron. Where one atom sits, the field of all the others is about 0.7 tesla. That can hold it in line against heat up to about 1 degree above absolute zero. But a nail in your kitchen is at 293 K, and inside each domain it's in nearly perfect order.",
      "So something about a thousand times stronger must be at work, and it's electric. Electrons with the same spin stay out of each other's way, and that saves electric energy.",
    ],
    fix: "The magnetic forces between atoms are real, but they're feeble. The order comes from electric forces together with a rule of quantum mechanics.",
    always: "Electric forces keep iron in order. Magnetism is far too weak.",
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
    spot: "You have a magnetized piece with no wire around it and its M, and you're asked about its field or the current that runs around it.",
    teach: [
      "Think of a town where every block has its own guard, and all the guards walk around their blocks in the same direction. On a street between two blocks, one guard comes toward you while the other walks away, so overall nothing moves along it. Only on the road around the edge of town is there nobody on the other side. Seen from the air, a single stream goes around the whole town.",
      "The guards are the atoms, each one a tiny loop of current, and the stream around the town is the current on the magnet's surface. M tells you how large it is. If M = 1,000,000 A/m, a million amperes run around each meter of length, or 10,000 around each centimeter.",
      "From here on, the magnet is a coil. A long coil with a million ampere-turns on each meter has a field of 1,000,000 × 1.257 millionths = 1.26 teslas, and so does the long rod. But a flat disc is like a coil with hardly any length, so it has much less field in its middle, even with the same M.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil has 1,000 turns on each meter and carries 2 A, so 2,000 A run around each meter, just as in a rod with M = 2,000 A/m. Multiply 2,000 by 1.257 millionths before you look. Then make the coil shorter and shorter. Does the field in the middle stay the same?",
      saw: "The endless coil gives 2.51 millitesla, as you worked out. At a length of 20 cm there's still 2.46 in the middle, but at 4 cm, when the coil is as long as it is wide, there's only 1.78. So B = M/(ε₀ c²) is for long rods. A flat magnet with the same M makes less.",
    },
    plan: [
      "Read M as a current: that many amperes run around each meter of the magnet's length.",
      "For a piece of length d, multiply: I = M d, with d in meters.",
      "Look at the shape. A long rod is a long coil, so B = M/(ε₀ c²), which means M × 1.257 millionths.",
      "At the end of a long rod you get half of that. A thin disc is a single loop of current.",
      "Compare with 1 tesla. Strong magnets come out near it.",
    ],
    say: {
      ask: "There's no battery in a refrigerator magnet. How can a current run around it?",
      points: ["Each atom is a tiny loop of current that never runs down", "Inside, neighboring currents run opposite ways and cancel", "At the surface there's nothing to cancel them", "Together they act like one current around the magnet, with no wire and no heat"],
      model: "Every atom in it is a tiny loop of current that never runs down. Where two atoms touch, their currents run in opposite directions and cancel. At the surface there's no neighbor, so the currents there are left over, and together they act like one large current around the magnet. No electron travels all the way around, so there's no wire, no battery and no heat.",
    },
    step: "Tiny loops make one big current",
    before: { lesson: "magnets-and-coils", what: "the field inside a long coil, and why a magnet is a coil in disguise" },
    make: (r, level): Made | null => {
      const [stuff, low, high] = r.pick(RODS), M = r.int(low, high) * 10000, inside = K * M;
      if (level === 1) {
        const kind = r.int(0, 2), where = r.pick(["lies in a drawer", "is lying on a workbench", "hangs from a thread", "is part of a guitar pickup", "sits in an old meter"]);
        if (kind === 0) return {
          question: `A long, thin ${stuff} magnet ${where}. It's magnetized along its length, with M = ${num(M)} A/m. How strong is B in the middle, inside the magnet?`,
          right: { value: inside, why: `Its surface acts like a long coil with ${num(M)} ampere-turns on each meter: ${num(M)} × 1.257 millionths = ${num(inside)} T.` },
          wrong: [
            { value: M / 1e6 / 1.257, why: "You divided by 1.257. For a coil, the field is the ampere-turns on each meter times this number.", mistake: "upside-down", work: [`${num(M / 1e6)} / 1.257 = ${num(M / 1e6 / 1.257)}`] },
            { value: inside / 2, why: "That's the field at the flat end, where there's rod on only one side of you. In the middle, both halves count.", mistake: "one-part-only", work: [`${num(inside)} / 2 = ${num(inside / 2)} T`] },
            { value: 0, why: "No wire carries a current, but every atom does, and at the surface those tiny currents are left over.", mistake: "no-wire-nothing", work: ["No battery, no current, no field"] },
            { value: M * 1.257, why: "The constant is 1.257 millionths, not 1.257.", mistake: "unit-slipped", work: [`${num(M)} × 1.257 = ${num(M * 1.257)}`] },
          ],
          typed: { unit: "T", hint: "The rod acts like a long coil. M says how many amperes run around each meter of it, so multiply it by 1.257 millionths." },
          solution: [`M = ${num(M)} A/m means that ${num(M)} A run around each meter of the rod.`, "So it's a long coil without a wire. Inside a long coil, B is the ampere-turns on each meter times 1.257 millionths.", `${num(M)} × 1.257 millionths = ${num(inside)} T.`],
          sense: "Fully magnetized iron gives 2.15 T, so a magnet has to come out below that.",
          proof: () => rings(M, -400, 400),
        };
        if (kind === 1) {
          const B = round(inside, 2);
          return {
            question: `Deep inside a long, thin ${stuff} magnet, B is ${num(B)} T, and there's no coil nearby. How large is its magnetization M?`,
            right: { value: B / K, why: `B = M × 1.257 millionths, so M = ${num(B)} / 1.257 millionths = ${num(B / K)} A/m.` },
            wrong: [
              { value: B / 1.257, why: "You divided by 1.257, but the constant is 1.257 millionths, so the answer is a million times larger.", mistake: "unit-slipped", work: [`${num(B)} / 1.257 = ${num(B / 1.257)}`] },
              { value: B * 1.257e6, why: "You multiplied. But B is M times the constant, so you have to divide to get back to M.", mistake: "upside-down", work: [`${num(B)} × 1.257 million = ${num(B * 1.257e6)}`] },
              { value: B * K, why: "You multiplied by the constant again, but B already has it in there.", mistake: "upside-down", work: [`${num(B)} × 1.257 millionths = ${num(B * K)}`] },
            ],
            typed: { unit: AM, hint: "For a long rod, B = M × 1.257 millionths. Turn that around." },
            solution: ["Without a coil, the whole field comes from the lined-up atoms. In a long rod B = M/(ε₀ c²), which is M × 1.257 millionths.", `So M = ${num(B)} / 1.257 millionths.`, `${num(B)} / 1.257 = ${num(B / 1.257)}, and that many millions is ${num(B / K)} A/m.`],
            sense: "Magnets and magnetized metals have anywhere from a hundred thousand or so to 1.7 million A/m.",
            proof: () => B / rings(1, -400, 400),
          };
        }
        const cm = r.pick([1, 2, 2.5, 3, 4, 5, 8]), I = (M * cm) / 100;
        return {
          question: `${capital(an(stuff))} magnet has M = ${num(M)} A/m along its length. How large is the surface current around ${cm === 1 ? "1 centimeter" : `${cm} centimeters`} of its length?`,
          right: { value: I, why: `Each meter carries ${num(M)} A, and ${cm} cm is ${num(cm / 100)} m: ${num(M)} × ${num(cm / 100)} = ${num(I)} A.` },
          wrong: [
            { value: M, why: "That's the current around a whole meter, and the question is about a short piece.", mistake: "stopped-early", work: [`M = ${num(M)}`] },
            { value: M * cm, why: "You put in centimeters, but M counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(M)} × ${cm} = ${num(M * cm)}`] },
            { value: (M / cm) * 100, why: "You divided by the length. But a longer piece has more current around it, not less.", mistake: "upside-down", work: [`${num(M)} / ${num(cm / 100)} = ${num((M / cm) * 100)}`] },
          ],
          typed: { unit: "A", hint: "M is the current around each meter of length. How many meters do you have here?" },
          solution: ["M is the current for each meter of length, so I = M d.", `Here d = ${cm} cm = ${num(cm / 100)} m.`, `I = ${num(M)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "No house wiring could carry a current like that. The atoms do it for free.",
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
          question: `A round ${stuff} magnet is ${wide} mm across and ${mm} mm thick, with M = ${num(M)} A/m through its thickness. You want to replace it with a coil of the same size and shape ${turns ? `whose thin wire carries ${many(amps, "ampere")}. How many turns does it need` : `with ${N} turns. What current does it need`} to act like the magnet?`,
          right: { value: answer, why: `The current around the rim is ${num(M)} × ${num(mm / 1000)} = ${num(all)} A. The coil needs just as many ampere-turns: ${num(all)} / ${both} = ${num(answer)}.` },
          wrong: [
            { value: all, why: `${num(all)} A is the whole current around the rim. ${turns ? "Each turn of your coil carries only part of it." : "Your coil sends the same current around many times."}`, mistake: "stopped-early", work: [`${num(M)} × ${num(mm / 1000)} = ${num(all)}`] },
            { value: M / both, why: `You left out the thickness. M is the current around a whole meter, and this magnet is only ${mm} mm thick.`, mistake: "one-part-only", work: [`${num(M)} / ${both} = ${num(M / both)}`] },
            { value: (M * mm) / both, why: "You put in millimeters, but M counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(M)} × ${mm} / ${both} = ${num((M * mm) / both)}`] },
            { value: all * both, why: turns ? "You multiplied by the current. But the stronger the current, the fewer turns you need." : "You multiplied by the turns. But the more turns you have, the less current you need.", mistake: "upside-down", work: [`${num(all)} × ${both} = ${num(all * both)}`] },
          ],
          typed: { unit: turns ? "turns" : "A", hint: "First find the current around the rim, which is M times the thickness in meters. The coil needs just as many ampere-turns." },
          solution: [`The atoms leave a current on the rim: ${num(M)} A on each meter of thickness.`, `The magnet is ${num(mm / 1000)} m thick, so ${num(M)} × ${num(mm / 1000)} = ${num(all)} A run around it.`, `The coil has to send just as much around the same rim: turns × current = ${num(all)} ampere-turns.`, `${num(all)} / ${both} = ${num(answer)} ${turns ? "turns" : "A"}. The width of ${wide} mm doesn't matter, because the magnet and the coil are equally wide.`],
          sense: all > 1500 ? "A coil of that size would be too hot to touch within a minute. The magnet does it for years and stays cool." : "A coil that small would get warm. The magnet does it for years and stays cool.",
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
          question: `A thin ${stuff} disc is ${num(mm)} mm thick and ${wide} mm across, with M = ${num(M)} A/m through its thickness. It's so flat that its rim acts like a single loop of current, and in the middle of a loop with radius a, the field is I/(2 a) × 1.257 millionths. How strong is B in the middle of the disc?`,
          right: { value: B, why: `The current around the rim is ${num(M)} × ${num(mm / 1000)} = ${num(I)} A. With a = ${num(a)} m the loop gives ${num(I)} / ${num(2 * a)} × 1.257 millionths = ${num(B)} T.` },
          wrong: [
            { value: inside, why: "That's the rule for a long rod, where the current runs around the whole length. Here it only has a thin rim to run on.", mistake: "one-part-only", work: [`${num(M)} × 1.257 millionths = ${num(inside)} T`] },
            { value: B / 2, why: `You used the whole width of ${wide} mm where the radius belongs.`, mistake: "upside-down", work: [`${num(I)} / (2 × ${num(2 * a)}) × 1.257 millionths = ${num(B / 2)} T`] },
            { value: I, why: `${num(I)} A is the current around the rim. You still need the field it makes in the middle.`, mistake: "stopped-early", work: [`${num(M)} × ${num(mm / 1000)} = ${num(I)}`] },
            { value: B / 1000, why: "Millimeters and meters got mixed up along the way, so the field came out a thousand times too small.", mistake: "unit-slipped", work: [`${num(I)} / ${wide} × 1.257 millionths = ${num(B / 1000)}`] },
          ],
          typed: { unit: "T", hint: "It takes two steps. First find the current around the rim, I = M × thickness in meters, and then the field in the middle of that loop." },
          solution: [`The current around the rim is I = M d = ${num(M)} × ${num(mm / 1000)} = ${num(I)} A.`, `The radius is half of ${wide} mm, so a = ${num(a)} m and 2 a = ${num(2 * a)} m.`, `In the middle of the loop, B = ${num(I)} / ${num(2 * a)} × 1.257 millionths = ${num(B)} T.`, `A long rod with the same M would have ${num(inside)} T.`],
          sense: "A flat magnet is a coil with hardly any length. That's why thin magnets are weak in the middle, no matter how good the material is.",
          proof: () => rings(M, -mm / wide, mm / wide),
        };
      }
      if (kind === 1) {
        const B = round(inside / 2, 2), cm = r.pick([1, 2, 5, 10]), I = ((2 * B) / K) * (cm / 100);
        return {
          question: `You hold a field meter against the flat end of a very long ${stuff} magnet, magnetized along its length, and read ${num(B)} T. How large is the surface current around ${cm === 1 ? "each centimeter" : `every ${cm} cm`} of its length?`,
          right: { value: I, why: `At the end there's rod on only one side, so deep inside B is ${num(2 * B)} T. That takes M = ${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)} A/m, which is ${num(I)} A on ${cm} cm.` },
          wrong: [
            { value: I / 2, why: "You took your reading for the field inside. At the end of a long coil you get only half of that, because there's coil on only one side of you.", mistake: "one-part-only", work: [`${num(B)} / 1.257 millionths = ${num(B / K)}`, `${num(B / K)} × ${num(cm / 100)} = ${num(I / 2)} A`] },
            { value: (2 * B) / K, why: "That's M, the current around a whole meter.", mistake: "stopped-early", work: [`${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)}`] },
            { value: I / 4, why: "You halved the reading where you should double it. The field is stronger inside than at the end.", mistake: "upside-down", work: [`${num(B)} / 2 = ${num(B / 2)} T`, `${num(B / 2)} / 1.257 millionths × ${num(cm / 100)} = ${num(I / 4)} A`] },
          ],
          typed: { unit: "A", hint: "A long rod is a long coil. How does the field at the end of a long coil compare with the field in its middle?" },
          solution: ["The rod acts like a long coil. Imagine putting a second one just like it against the end where you're measuring. Now you're in the middle of a longer rod, and each half gives the same.", `So the field deep inside is twice your reading: 2 × ${num(B)} = ${num(2 * B)} T.`, `M = ${num(2 * B)} / 1.257 millionths = ${num((2 * B) / K)} A/m.`, `On ${cm} cm of length, that's ${num((2 * B) / K)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "No house wiring could carry a current like that. The atoms do it for free.",
          proof: () => (B / rings(1, 0, 4000)) * (cm / 100),
        };
      }
      const [other, l2, h2] = r.pick(RODS), M2 = r.int(l2, h2) * 10000;
      if (other === stuff) return null;
      const against = r.chance(0.35), s = against ? -1 : 1;
      return {
        question: `A long ${stuff} rod with M = ${num(M)} A/m fits snugly into a long ${other} tube with M = ${num(M2)} A/m. Both are magnetized along the axis, ${against ? "in opposite directions" : "the same way"}. How strong is B in the middle of the inner rod?`,
        right: { value: inside, why: `The tube has equal currents on its outer and inner surfaces, running opposite ways, and inside the tube they cancel. That leaves the rod's own ${num(M)} × 1.257 millionths = ${num(inside)} T.` },
        wrong: [
          { value: Math.abs(M + s * M2) * K, why: "You counted the tube's outer surface. Its inner surface carries the same current the other way around, and where the rod is, the two cancel.", mistake: "one-part-only", work: [`${num(M)} ${against ? "−" : "+"} ${num(M2)} = ${num(M + s * M2)} A/m`, `Times 1.257 millionths, that's ${num(Math.abs(M + s * M2) * K)} T.`] },
          { value: Math.abs(M - s * M2) * K, why: "You counted only the tube's inner surface. Its outer surface carries a current around the rod too, and the two cancel.", mistake: "one-part-only", work: [`${num(M)} ${against ? "+" : "−"} ${num(M2)} = ${num(M - s * M2)} A/m`, `Times 1.257 millionths, that's ${num(Math.abs(M - s * M2) * K)} T.`] },
          { value: M2 * K, why: "That's the field inside the wall of the tube, but the question is about the rod.", mistake: "stopped-early", work: [`${num(M2)} × 1.257 millionths = ${num(M2 * K)} T`] },
        ],
        typed: { unit: "T", hint: "Draw the surface currents: one around the rod and two on the tube, outside and inside. Which way does each of them run?" },
        solution: [`The rod has a current of ${num(M)} A on each meter around its surface.`, `The tube has ${num(M2)} A on each meter around its outer surface. Its atoms also end at the inner surface, and there the same current runs the other way.`, "So for the rod, the tube is two long coils with opposite currents, one inside the other, and their fields cancel.", `That leaves only the rod's own current: ${num(M)} × 1.257 millionths = ${num(inside)} T.`],
        sense: "If you pull the rod out, there's no field in the hollow of the tube at all, even though it has a strong magnet all around it.",
        proof: () => rings(M, -400, 400) + rings(s * M2, -300, 300) - rings(s * M2, -400, 400),
      };
    },
  },
  {
    id: "leftover-current", name: "What's left over inside",
    spot: "The magnetization changes from place to place: two pieces side by side, an M that falls off across a block, or a formula with ∂M in it.",
    teach: [
      "Two people stand on opposite sides of a fence and pass buckets along it, one to the north and the other to the south. If they both pass 9 buckets a minute, overall nothing moves along the fence. If one passes 9 and the other 6, then 3 buckets a minute go north. Nobody planned that. It's what's left when two unequal things nearly cancel.",
      "Now do it with a magnet. The left part has M = 900,000 A/m and the right part 600,000, both pointing up. On each meter of the seam, 900,000 A run one way and 600,000 come back, so 300,000 are left over. If M drops gradually instead, over 3 cm, the same 300,000 A are spread over those 3 cm. That makes 10 million on each square meter, or 10 A on each square millimeter.",
      "So the current inside is how much M changes for each meter you go sideways. Sideways matters. If you put a weaker piece on top of a stronger one, both magnetized upward, their currents circle at different heights and never run alongside each other, so nothing is left over. That's what j_y = ∂M_x/∂z − ∂M_z/∂x says: each part of M counts only where it changes across its own direction.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "Let the height of this hill be M, pointing up in a long block, and let the distance run across the block. M is strongest in the middle. Where is the leftover current largest: in the middle, partway to the side, or far out? The second curve shows how fast M changes.",
      saw: "M is largest in the middle, but nothing is left over there, because the neighbors are equal. The change is steepest partway down each side, and that's where the current is largest. The curve has opposite signs left and right, so on the left the current comes toward you and on the right it runs away from you.",
    },
    plan: [
      "Sketch the arrows of M, and find where they change from one place to the next.",
      "Ask whether M changes across the arrows. A change along the arrows leaves nothing over.",
      "Take the difference between the two neighbors, with signs if the arrows point opposite ways.",
      "At a sharp seam, that difference is the current on each meter. If M changes gradually, divide by the distance.",
      "Direction: thumb along M, fingers along the current. The stronger side wins at the seam.",
    ],
    say: {
      ask: "If every atom's current runs in a closed little circle, how can there be a current through the middle of a magnet?",
      points: ["Between two atoms, their currents run opposite ways", "If the two are equally strong, nothing is left", "If one is stronger, the difference is left over", "So there's a current where M changes sideways, even though no electron travels far"],
      model: "Every atom's current just goes around its own little circle. But between two atoms, one current goes up while the other comes down. If the left one is stronger, they don't quite cancel, and a bit is left over. Add that up along the whole seam and it acts like a real current, even though no single electron traveled along it.",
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
          question: `Two square ${stuff} bars stand side by side and touch along one face. The left one has M = ${num(M1)} A/m and the right one ${num(M2)} A/m. ${against ? "The left one is magnetized upward and the right one downward" : "Both are magnetized upward"}. How much current is left over along ${cm === 1 ? "each centimeter" : `${cm} cm`} of the height of the seam?`,
          right: { value: flat, why: against ? `The bars point opposite ways, so their currents run the same way along the seam and add up: ${num(M1)} + ${num(M2)} = ${num(left)} A on each meter, which is ${num(flat)} A on ${cm} cm.` : `Along the seam, the two currents run opposite ways: ${num(up)} − ${num(low1)} = ${num(Math.abs(left))} A on each meter, which is ${num(flat)} A on ${cm} cm.` },
          wrong: [
            { value: wrongSum, why: against ? "You took the difference. That's right for bars that point the same way. But when you turn one over, its current turns around too." : "You added the two. That would be right if the bars pointed opposite ways. Here their currents run against each other at the seam.", mistake: "lost-direction", work: [against ? `${num(up)} − ${num(low1)} = ${num(up - low1)} A/m` : `${num(M1)} + ${num(M2)} = ${num(M1 + M2)} A/m`, `Times ${num(d)} m, that's ${num(wrongSum)} A.`] },
            { value: 0, why: against ? "They'd cancel if both bars pointed the same way and were equally strong. Here the currents add up." : "They'd cancel only if both bars were equally strong.", mistake: "always-cancel", work: ["Neighbors cancel: 0"] },
            { value: Math.abs(left), why: `That's the current along a whole meter of the seam. The question asks for ${cm} cm.`, mistake: "stopped-early", work: [against ? `${num(M1)} + ${num(M2)} = ${num(left)}` : `${num(up)} − ${num(low1)} = ${num(up - low1)}`] },
            { value: M1 * d, why: "That's the current of the left bar alone, but the right one's current runs along the same seam.", mistake: "one-part-only", work: [`${num(M1)} × ${num(d)} = ${num(M1 * d)} A`] },
          ],
          typed: { unit: "A", hint: `Sketch the current around each bar with your right hand, thumb along M. Do the two run ${against ? "against each other or together" : "together or against each other"} at the seam?` },
          solution: [`${num(M1)} A run around each meter of the left bar, and ${num(M2)} A around each meter of the right one.`, against ? "Seen from above, the left current goes around counterclockwise and the right one clockwise. At the seam both run the same way, so they add up." : "Seen from above, both go around counterclockwise. At the seam, the left one runs away from you and the right one toward you, so we subtract the smaller from the larger.", `That leaves ${against ? `${num(M1)} + ${num(M2)}` : `${num(up)} − ${num(low1)}`} = ${num(Math.abs(left))} A on each meter.`, `On ${cm} cm of height, it's ${num(Math.abs(left))} × ${num(d)} = ${num(flat)} A.`],
          sense: against ? "It's the same between two domains in iron that point opposite ways. The leftover current there is twice what each domain has by itself." : "If the right bar weren't there, all of the left one's current would be left. That's the ordinary surface current of a magnet.",
          // Let M change over smoothly within a thin layer, and add up the current in the layer.
          proof: () => Math.abs(area((x) => -slope((q) => (M1 + s * M2) / 2 + ((s * M2 - M1) / 2) * Math.tanh(q), x, 1e-4), -20, 20, 1000)) * d,
        };
      }
      if (level === 2) {
        const M2 = r.int(0, high - 1) * 10000, mm = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), drop = M1 - M2, j = drop / (mm / 1000) / 1e6;
        if (drop < 0.15 * M1 || drop % 50000 !== 0 || j < 1) return null;
        const why = r.pick(["was heated on one side", "was held with only one side against a strong magnet", "cooled unevenly", ...(["steel", "cobalt", "nickel"].includes(stuff) ? ["was hammered on one side"] : [])]);
        return {
          question: `${capital(an(stuff))} block ${why}. Now M still points upward everywhere, but it drops steadily from ${num(M1)} A/m at the left face to ${M2 === 0 ? "zero" : `${num(M2)} A/m`} at the right face, ${mm} mm away. How many amperes flow through each square millimeter inside?`,
          right: { value: j, why: `M changes by ${num(drop)} A/m over ${num(mm / 1000)} m. That's ${num(drop / (mm / 1000))} A through each square meter, and a square meter is a million square millimeters: ${num(j)} A.` },
          wrong: [
            { value: M1 / (mm / 1000) / 1e6, why: "You divided the strong side's M by the distance. What counts is how much M changes along the way.", mistake: "one-part-only", work: [`${num(M1)} / ${num(mm / 1000)} / 1,000,000 = ${num(M1 / (mm / 1000) / 1e6)} A`] },
            { value: 0, why: "The tiny currents cancel only between equal neighbors. Here each one is a little weaker than the one on its left.", mistake: "always-cancel", work: ["Inside, all neighbors cancel: 0"] },
            { value: drop / (mm / 1000), why: "That's the current through a whole square meter. A square millimeter is a millionth of that.", mistake: "unit-slipped", work: [`${num(drop)} / ${num(mm / 1000)} = ${num(drop / (mm / 1000))}`] },
            { value: (drop * (mm / 1000)) / 1e6, why: "You multiplied by the distance. But if the same change is spread over a longer distance, each step is smaller, and so is the current.", mistake: "upside-down", work: [`${num(drop)} × ${num(mm / 1000)} / 1,000,000 = ${num((drop * (mm / 1000)) / 1e6)} A`] },
          ],
          typed: { unit: "A/mm²", hint: "The current through each square meter is how much M changes for each meter you go sideways. Then go from square meters to square millimeters." },
          solution: ["Imagine cutting the block into thin upright slices. Each slice has a current around it, a little weaker than its left neighbor's, so a bit is left over at every cut.", `From face to face, M changes by ${num(M1)} − ${num(M2)} = ${num(drop)} A/m, over ${num(mm / 1000)} m.`, `For each meter sideways that's ${num(drop)} / ${num(mm / 1000)} = ${num(drop / (mm / 1000))}, and this is the current through each square meter.`, `Divide by a million to get one square millimeter: ${num(j)} A.`],
          sense: "The copper wires in a house carry about 6 A on each square millimeter and get warm. This current makes no heat at all.",
          // Count the leftovers of 1,000 slices, for a block 1 m high, and share them out over the area.
          proof: () => { const slices = 1000, at = (i: number) => M1 - (drop * (i + 0.5)) / slices; let left = 0; for (let i = 0; i + 1 < slices; i++) left += at(i) - at(i + 1); return left / (((slices - 1) / slices) * mm * 1000); },
        };
      }
      if (r.chance(0.5)) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 20]), part = r.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), rr = round(R * part, 4), share = part * part, cm = r.pick([1, 2, 5]), all = (M1 * cm) / 100, I = all * share;
        return {
          question: `A long ${stuff} rod has a radius of ${R} mm. M points along the axis. It's ${num(M1)} A/m in the middle and falls off as M = ${num(M1)} (1 − r²/R²), so it's zero at the surface. How much current circles within the inner ${num(rr)} mm, on ${cm} cm of the length?`,
          right: { value: I, why: `As you go out from the axis, M falls from ${num(M1)} to ${num(M1 * (1 - share))} A/m. The difference, ${num(M1 * share)} A on each meter, is what circles in there. On ${cm} cm that's ${num(I)} A.` },
          wrong: [
            { value: all * (1 - share), why: `That's the current farther out, between ${num(rr)} mm and the surface. The larger the inner part, the more current circles in it.`, mistake: "upside-down", work: [`${num(M1)} × (1 − ${num(share)}) = ${num(M1 * (1 - share))} A/m`, `${num(M1 * (1 - share))} × ${num(cm / 100)} = ${num(all * (1 - share))} A`] },
            { value: all, why: "That's all the current from the axis to the surface. Only some of it circles within the inner part.", mistake: "one-part-only", work: [`${num(M1)} × ${num(cm / 100)} = ${num(all)} A`] },
            { value: 0, why: "It would be zero if M were the same everywhere inside. But M falls off, so each ring of atoms is a little weaker than the one inside it.", mistake: "always-cancel", work: ["There's current only on the surface: 0 inside"] },
          ],
          typed: { unit: "A", hint: "On each meter of length, the current between two circles is the difference of M between them. How large is M on the axis, and how large at the edge of the inner part?" },
          solution: ["Going outward, each thin ring of atoms is a little weaker than the one before. The difference is left over as a current around the axis.", `So between the axis and r, the current on each meter is M(0) − M(r). At r = ${num(rr)} mm, r²/R² is ${num(share)}, and M(r) = ${num(M1)} × ${num(1 - share)} = ${num(M1 * (1 - share), 5)} A/m.`, `The difference is ${num(M1)} − ${num(M1 * (1 - share), 5)} = ${num(M1 * share)} A on each meter.`, `On ${cm} cm that's ${num(M1 * share)} × ${num(cm / 100)} = ${num(I)} A.`],
          sense: "This rod has no current on its surface, because M is already zero there. All of it is spread through the inside.",
          proof: () => (area((x) => -slope((q) => M1 * (1 - (q / R) ** 2), x), 0, rr, 500) * cm) / 100,
        };
      }
      const a = r.not(-9, 9, [0]), c = r.not(-9, 9, [0]), b = r.not(-9, 9, [0]), e = r.not(-9, 9, [0]), j = a - c;
      if (j === 0 || a + c === 0 || Math.abs(c) === Math.abs(a) || b + a === c || b - e === 0 || Math.abs(b - e) === Math.abs(j)) return null;
      const lead = (k: number, name: string) => `${k < 0 ? "−" : ""}${Math.abs(k) === 1 ? "" : `${Math.abs(k)} `}${name}`, then = (k: number, name: string) => `${k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : `${Math.abs(k)} `}${name}`;
      const say = (n: number) => `j_y = ${num(n)}`, less = (p: number, q: number) => `${num(p)} − ${q < 0 ? `(${num(q)})` : num(q)}`;
      return {
        question: `Inside a magnet, M_x = ${lead(a, "z")} ${then(b, "x")} and M_z = ${lead(c, "x")} ${then(e, "z")}, in matching units. What is the hidden current j_y = ∂M_x/∂z − ∂M_z/∂x?`,
        right: { text: say(j), value: j, why: `M_x changes by ${num(a)} for each step along z, and M_z by ${num(c)} for each step along x. So j_y = ${less(a, c)} = ${num(j)}.` },
        wrong: [
          { text: say(-j), value: -j, why: "You swapped the two terms. The change of M_x along z comes first, and you subtract the change of M_z along x.", mistake: "lost-direction", work: [`${less(c, a)} = ${num(-j)}`] },
          { text: say(a + c), value: a + c, why: "You added the two. There's a minus between them, because the two pairs of neighbors leave currents that run opposite ways.", mistake: "lost-direction", work: [`${num(a)} + ${c < 0 ? `(${num(c)})` : num(c)} = ${num(a + c)}`] },
          { text: say(b - e), value: b - e, why: "You took the changes along M's own direction, M_x along x and M_z along z. Those leave nothing over.", mistake: "one-part-only", work: [`${less(b, e)} = ${num(b - e)}`] },
          { text: say(a), value: a, why: "That's only the first term. M_z changes sideways too.", mistake: "one-part-only", work: [`∂M_x/∂z = ${num(a)}`] },
        ],
        solution: ["Read each term in words. ∂M_x/∂z asks how much the part along x changes when you take one step along z and keep x fixed.", `Only the ${lead(a, "z")} in M_x changes then, by ${num(a)} for each step. The ${lead(b, "x")} stays as it is.`, `∂M_z/∂x works the same way. One step along x changes M_z by ${num(c)}, and the ${lead(e, "z")} stays.`, `j_y = ${less(a, c)} = ${num(j)}.`],
        sense: `The numbers ${num(b)} and ${num(e)} never come in. They say how M changes along its own direction, and there the tiny loops don't touch side by side.`,
        // Once around a small square in the plane of z and x: along z first, then along x, then back.
        proof: () => {
          const Mx = (x: number, z: number) => a * z + b * x, Mz = (x: number, z: number) => c * x + e * z, w = 0.01, x0 = 0.3, z0 = 0.7, go = (f: (t: number) => number) => area(f, 0, w, 20);
          return (go((t) => Mz(x0, z0 + t)) + go((t) => Mx(x0 + t, z0 + w)) - go((t) => Mz(x0 + w, z0 + t)) - go((t) => Mx(x0 + t, z0))) / (w * w);
        },
      };
    },
  },
  {
    id: "h-bookkeeping", name: "H counts the coil, B is what's there",
    spot: "There's a coil on a core or a ring, with turns, a current and a length. You're asked for H, B or M, or to compare iron with wood.",
    teach: [
      "Imagine a household that keeps two notebooks. In one you write only what you earn yourself. The other one shows what's actually in the house, including the gifts from a rich aunt. H is the first notebook, with your turns and your amperes. B is the second, and the aunt is the iron.",
      "Take a ring half a meter around, with 100 turns and 0.5 A. If you go once around inside it, 50 ampere-turns pass through your path. Spread over half a meter, that's H = 100 A/m, and it's the same in a ring of wood, iron or cheese. In wood, B is 100 × 1.257 millionths, about a ten-thousandth of a tesla. In good iron the atoms add an M of perhaps 500,000 A/m, so B = (100 + 500,000) × 1.257 millionths = 0.63 T.",
      "So the iron multiplied the field by about 5,000. That number is the relative permeability. It's a handy way to describe what happened here, but it isn't a law. Once every atom is lined up, M can't grow anymore, and more current adds only its own small share.",
    ],
    see: {
      demo: { plot: "gapmagnet" },
      guess: "Look only at the curve “What the iron does”. At H = 300 A/m it's at about 1.3 T. Now go ten times as far, to 3,000 A/m. Will B be ten times as large?",
      saw: "It goes from 1.3 T to only 1.7 T. The first 300 A/m lined up three quarters of this iron. By 1,000 A/m nearly all the rest had followed, and then there was almost nothing left to line up.",
    },
    plan: [
      "Find H first: turns times current, divided by the length once around. The core doesn't matter.",
      "Ask what the atoms add. That's M, or a factor when the field is weak.",
      "B = (H + M) × 1.257 millionths. With a factor: B = factor × H × 1.257 millionths.",
      "Check that B isn't more than the atoms can give, about 2 T for iron.",
    ],
    say: {
      ask: "Why do physicists need H at all, if B is the field that really pushes?",
      points: ["B comes from the wires and the atoms together", "You can read the current in the wires off a meter, but not the atoms' currents", "H is made so that around a closed path it counts only the wires", "In a closed ring you know H right away, and the rest of B must come from the iron"],
      model: "B is the real field, but it has two sources, my coil and the atoms. I can read my coil's current off a meter, but nobody can read off the currents of the atoms. H is made so that around a closed path it counts only my own ampere-turns, so in a closed ring I know H right away. Then I measure B, and whatever goes beyond my coil's share must come from the iron.",
    },
    step: "A bookkeeping field called H",
    before: { lesson: "dielectrics", what: "the same trick with electric fields: move the hidden charges to the other side of the equation" },
    make: (r, level): Made | null => {
      const cm = r.pick([20, 25, 30, 40, 50, 60, 80]), l = cm / 100, N = r.pick([50, 80, 100, 150, 200, 250, 300, 400, 500]), I = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), H = (N * I) / l;
      const [stuff, factors, top] = r.pick([["soft iron", [1000, 2000, 3000, 4000, 5000], 1.2], ["ferrite", [1500, 2000, 2500, 3000], 0.35], ["nickel", [100, 200, 300, 500], 0.4], ["permalloy", [10000, 20000, 50000], 0.7], ["silicon steel", [2000, 4000, 6000, 7000], 1.2]] as const), k = r.pick(factors), B = k * H * K;
      const walk = (h: number) => area(() => h, 0, l, 200);
      if (level === 1) {
        if (!Number.isInteger(H) || H < 10) return null;
        const kind = r.int(0, 2), ring = `A ring of ${stuff} is ${cm} cm around`, extra = `The core makes B ${num(k)} times stronger than wood would.`;
        if (kind === 0) return {
          question: `${ring}, with ${N} turns of wire carrying ${many(I, "ampere")}. ${extra} How large is H in the core?`,
          right: { value: H, why: `H counts only the coil: ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. The core has no effect on it.` },
          wrong: [
            { value: H * k, why: `You put the ${num(k)} into H. The atoms' extra field shows up in B, and H is the same as in a wooden ring.`, mistake: "h-is-b", work: [`${N} × ${num(I)} / ${num(l)} = ${num(H)}`, `${num(H)} × ${num(k)} = ${num(H * k)}`] },
            { value: N * I, why: `${num(N * I)} ampere-turns is what H adds up to all the way around. Spread it over the ${num(l)} m.`, mistake: "stopped-early", work: [`${N} × ${num(I)} = ${num(N * I)}`] },
            { value: N * I * l, why: "You multiplied by the length. But on a longer ring, the same ampere-turns are spread more thinly.", mistake: "upside-down", work: [`${N} × ${num(I)} × ${num(l)} = ${num(N * I * l)}`] },
            { value: I / l, why: "You left out the turns. The path around the ring goes through every loop of the coil, so each one counts.", mistake: "one-part-only", work: [`${num(I)} / ${num(l)} = ${num(I / l)}`] },
          ],
          typed: { unit: AM, hint: "Go once around inside the ring. What does H add up to? Then divide by the length of the path." },
          solution: [`Once around inside the ring, H adds up to the ampere-turns: ${N} × ${num(I)} = ${num(N * I)}.`, `H is the same all along the path, which is ${num(l)} m long. So H = ${num(N * I)} / ${num(l)} = ${num(H)} A/m.`, `The ${num(k)} belongs to B, so we don't need it here.`],
          sense: "If you swap the core for a wooden one, the current doesn't change, so H doesn't either.",
          proof: () => solve((h) => walk(h) - N * I, 0, 1e6),
        };
        const turns = kind === 2;
        return {
          question: `${ring}. ${turns ? `The wire can carry ${many(I, "ampere")}. How many turns` : `It has ${N} turns of wire. What current`} do you need to get H = ${num(H)} A/m in the core? ${extra}`,
          right: { value: turns ? N : I, why: `Once around you need ${num(H)} × ${num(l)} = ${num(N * I)} ampere-turns. ${turns ? `With ${num(I)} A that takes ${N} turns.` : `With ${N} turns that takes ${num(I)} A.`}` },
          wrong: [
            { value: (turns ? N : I) / k, why: `You counted on the core's factor of ${num(k)}. It does help with B, but H has to come from the coil alone.`, mistake: "h-is-b", work: [`${num(N * I)} / ${turns ? num(I) : N} = ${turns ? N : num(I)}`, `${turns ? N : num(I)} / ${num(k)} = ${num((turns ? N : I) / k)}`] },
            { value: turns ? H / I : H / N, why: `You left out the length. You need ${num(H)} A/m on every meter, and the ring has only ${num(l)} m.`, mistake: "one-part-only", work: [`${num(H)} / ${turns ? num(I) : N} = ${num(turns ? H / I : H / N)}`] },
            { value: N * I, why: "That's the number of ampere-turns, current times turns. You still have one step to go.", mistake: "stopped-early", work: [`${num(H)} × ${num(l)} = ${num(N * I)}`] },
            { value: (turns ? H / I : H / N) / l, why: "You divided by the length. But a longer ring needs more ampere-turns, not fewer.", mistake: "upside-down", work: [`${num(H)} / ${num(l)} / ${turns ? num(I) : N} = ${num((turns ? H / I : H / N) / l)}`] },
          ],
          typed: { unit: turns ? "turns" : "A", hint: "H times the length around the ring gives the ampere-turns the coil must have." },
          solution: [`Once around, H adds up to ${num(H)} × ${num(l)} = ${num(H * l)} ampere-turns.`, `So turns × current = ${num(H * l)}. ${num(H * l)} / ${turns ? num(I) : N} = ${turns ? `${N} turns` : `${num(I)} A`}.`, "The core only decides how large B gets at this H."],
          sense: "With wood, iron or just air inside, the coil has to do this much.",
          proof: () => solve((q) => walk(H) - q * (turns ? I : N), 0, 1e6),
        };
      }
      if (level === 2) {
        if (B > top || B < 0.02 || H < 5) return null;
        if (r.chance(0.55)) return {
          question: `A ${stuff} ring is ${cm} cm around and has ${N} turns that carry ${many(I, "ampere")}. In a field this weak, the core has a relative permeability of ${num(k)}. How strong is B in it?`,
          right: { value: B, why: `H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. In wood that would be ${num(H * K)} T, and the core makes it ${num(k)} times as much: ${num(B)} T.` },
          wrong: [
            { value: H * K, why: "That's B in a wooden ring. You still have to count the atoms of the core.", mistake: "one-part-only", work: [`${num(H)} × 1.257 millionths = ${num(H * K)} T`] },
            { value: H * k, why: `You multiplied H by ${num(k)}, but that isn't in teslas yet. It still needs the constant, 1.257 millionths.`, mistake: "h-is-b", work: [`${num(H)} × ${num(k)} = ${num(H * k)}`] },
            { value: B * l, why: `You left out the length of ${num(l)} m. H is the ampere-turns on each meter.`, mistake: "one-part-only", work: [`${N} × ${num(I)} = ${num(N * I)}`, `${num(N * I)} × ${num(k)} × 1.257 millionths = ${num(B * l)} T`] },
            { value: B * l * l, why: "You multiplied by the length instead of dividing. The same coil on a longer ring makes a weaker field.", mistake: "upside-down", work: [`${num(N * I)} × ${num(l)} = ${num(N * I * l)}`, `${num(N * I * l)} × ${num(k)} × 1.257 millionths = ${num(B * l * l)} T`] },
          ],
          typed: { unit: "T", hint: "First find H from the coil, then B = factor × H × 1.257 millionths." },
          solution: [`H comes from the coil alone: ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m.`, `In a wooden ring, B would be ${num(H)} × 1.257 millionths = ${num(H * K)} T.`, `The atoms line up and make it ${num(k)} times as strong: ${num(H * K)} × ${num(k)} = ${num(B)} T.`],
          sense: `Only one part in ${num(k)} of this field is the coil's own. The rest comes from the atoms it lined up.`,
          // Skin current instead: the atoms carry (k − 1) H around each meter, and the coil adds its own H.
          proof: () => rings((k - 1) * H, -400, 400) + rings(H, -400, 400),
        };
        const seen = round(B, 2), M = seen / K - H, factor = seen / (K * H);
        return {
          question: `You test a ring of ${stuff} that's ${cm} cm around and has ${N} turns. When you send ${many(I, "ampere")} through them, a second coil shows that B has gone from zero to ${num(seen)} T. How many times stronger is that than in a wooden ring with the same coil and current?`,
          right: { value: factor, why: `H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m. In wood that makes ${num(H * K)} T, and ${num(seen)} T is ${num(factor)} times as much.` },
          wrong: [
            { value: 1, why: "H would be the same in both rings, because only the coil decides it. But B also includes the lined-up atoms.", mistake: "h-is-b", work: ["Same coil, same current, same field"] },
            { value: seen / H, why: "You divided B by H, but they have different units, so this isn't a plain number yet. First turn H into the field it makes in wood.", mistake: "h-is-b", work: [`${num(seen)} / ${num(H)} = ${num(seen / H)}`] },
            { value: factor / l, why: `You used ${num(N * I)} ampere-turns for H. They're spread over ${num(l)} m, so H is larger.`, mistake: "one-part-only", work: [`${N} × ${num(I)} = ${num(N * I)}`, `${num(seen)} / (${num(N * I)} × 1.257 millionths) = ${num(factor / l)}`] },
            { value: 1 / factor, why: "You divided the wrong way around. The core makes the field larger.", mistake: "upside-down", work: [`Wood ${num(H * K)} T, iron ${num(seen)} T: ${num(1 / factor)}`.replace("iron", stuff)] },
          ],
          typed: { unit: "times", hint: "Work out H from the coil, then the B you'd get in wood, H × 1.257 millionths. Then compare." },
          solution: [`The coil gives H = ${N} × ${num(I)} / ${num(l)} = ${num(H)} A/m, whatever the core is.`, `Wood has no atoms that line up, so there B = ${num(H)} × 1.257 millionths = ${num(H * K)} T.`, `In the ${stuff} it's ${num(seen)} T, which is ${num(factor)} times as much.`],
          sense: "This number, the relative permeability, is a few hundred for nickel, a few thousand for good iron, and even more for the best alloys.",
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
          question: `A ring of ${core} with a coil has H = ${weak} A/m in it, and B is ${num(B1)} T. Now you make the current ${num(times)} times as strong. That's enough to line up every atom, which makes M ${num(Ms)} A/m. How strong is B?`,
          right: { value: now, why: `H grows to ${num(strong)} A/m, but M stops at ${num(Ms)}. So B = ${num(strong + Ms)} × 1.257 millionths = ${num(now)} T.` },
          wrong: [
            { value: naive, why: `You let B grow ${num(times)} times along with the current. But there are only so many atoms to line up.`, mistake: "grows-evenly", work: [`${num(B1)} × ${num(times)} = ${num(naive)} T`] },
            { value: K * strong, why: "That's only the coil's own share. The lined-up atoms are still there.", mistake: "one-part-only", work: [`${num(strong)} × 1.257 millionths = ${num(K * strong)} T`] },
            { value: B1 + K * strong, why: "You added the coil's new share to the old field. But more atoms lined up too, until there were none left.", mistake: "one-part-only", work: [`${num(B1)} + ${num(K * strong)} = ${num(B1 + K * strong)} T`] },
            { value: Ms + strong, why: "That's H + M in amperes per meter. Multiply it by 1.257 millionths to get teslas.", mistake: "stopped-early", work: [`${num(strong)} + ${num(Ms)} = ${num(Ms + strong)}`] },
          ],
          typed: { unit: "T", hint: "Find H and M separately for the strong current. H grows with the current, but M can't go beyond full order. Then B = (H + M) × 1.257 millionths." },
          solution: [`H belongs to the coil, so it does grow ${num(times)} times: ${weak} × ${num(times)} = ${num(strong)} A/m.`, `M belongs to the atoms. When they're all lined up it's ${num(Ms)} A/m, and no current can get it any higher.`, `H + M = ${num(strong)} + ${num(Ms)} = ${num(strong + Ms)} A/m.`, `B = ${num(strong + Ms)} × 1.257 millionths = ${num(now)} T.`],
          sense: `With ${num(times)} times the current, you got only ${num(now / B1, 2)} times the field. That's what saturation means.`,
          proof: () => rings(strong, -500, 500) + rings(Ms, -400, 400),
        };
      }
      const L0 = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), fac = r.pick([500, 800, 1000, 2000, 3000]), amps = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), L = (L0 / 1000) * fac, U = (L * amps * amps) / 2;
      return {
        question: `A coil on a wooden ring has an inductance of ${num(L0)} millihenries. You wind the same coil on an iron ring of the same size. At ${num(amps)} A this iron is still far from saturated, and it makes ${num(fac)} times the flux. How much energy does the coil hold then, in thousandths of a joule (mJ)?`,
        right: { value: U * 1000, why: `The same current makes ${num(fac)} times the flux, so L is ${num(fac)} times ${num(L0)} mH, which is ${num(L)} H. Then ½ L I² = ${num(U * 1000)} mJ.` },
        wrong: [
          { value: (U * 1000) / fac, why: "That's the energy with the wooden ring. The iron multiplies the flux, and with it the inductance.", mistake: "one-part-only", work: [`½ × ${num(L0)} × ${num(amps)}² = ${num((U * 1000) / fac)} mJ`] },
          { value: U * 2000, why: "The half is missing. The current grows from zero, so while the energy goes in, only half of it is there on average.", mistake: "one-part-only", work: [`${num(L)} × ${num(amps)}² = ${num(U * 2)} J`] },
          { value: (L * amps * 1000) / 2, why: "You have to square the current. Twice the current also makes twice the flux, so it takes four times the energy.", mistake: "one-part-only", work: [`½ × ${num(L)} × ${num(amps)} = ${num((L * amps) / 2)}`] },
          { value: L * 1000, why: "That's the new inductance in millihenries. You still have to find the energy.", mistake: "stopped-early", work: [`${num(L0)} × ${num(fac)} = ${num(L * 1000)}`] },
        ],
        typed: { unit: "mJ", hint: "Inductance is flux for each ampere. How many times larger does the iron make it? Then use ½ L I²." },
        solution: ["Inductance tells you how much flux an ampere makes. With the iron, the same ampere makes more.", `L = ${num(fac)} × ${num(L0)} mH = ${num(L * 1000)} mH = ${num(L)} H.`, `Energy = ½ L I² = ½ × ${num(L)} × ${num(amps)}² = ${num(U)} J, which is ${num(U * 1000)} mJ.`],
        sense: `The wooden ring would hold ${num(fac)} times less. But the iron saturates in the end, so this works only for weak currents.`,
        // Turn the current up in small steps, and add up voltage × current × time, which is I × (change of flux).
        proof: () => area((i) => i * L, 0, amps, 400) * 1000,
      };
    },
  },
  {
    id: "loop-area", name: "The loop's area is the bill",
    spot: "Iron goes around its loop again and again, in a transformer or a motor, and you're asked about heat. Or you're given how far the loop reaches in H and B.",
    teach: [
      "Push a heavy crate across a rough floor to the right, and then back to the left. It's where it started, but did you get your work back? No. You paid on the way there and again on the way back, and all of it went into warming the floor.",
      "Magnetizing iron is like dragging that crate. To push B up through 3 teslas against a stubborn H of 50 A/m costs 50 × 3 = 150 joules in each cubic meter. Now reverse the coil and push B down through the same 3 teslas. The iron resists again, and that costs another 150, for a total of 300. On the graph, that's the width of the loop, 100, times its height, 3. The bill for one trip is the area inside.",
      "One trip is cheap. But a transformer makes 50 or 60 of them every second, day and night. So the power in watts is the area, times the volume of the iron, times the trips in each second. It doesn't matter how many turns the coil has.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Read off the heat for each trip. Now move the second slider, how gently the curve bends, from 50 to 400. The loop leans over and looks quite different. Will the heat change? Then make the backward H twice as large.",
      saw: "Leaning over doesn't change the area at all. With 150 A/m it stays at 1,020 J. With twice the backward H, the loop is twice as wide and the bill is twice as large, 2,040 J.",
    },
    plan: [
      "Find the full width of the loop in H and its full height in B, from edge to edge.",
      "For a loop shaped like a box, multiply them. That's the heat of one trip in each cubic meter.",
      "Multiply by the volume of the iron in cubic meters to get the joules in each trip.",
      "Multiply by the trips in each second to get watts.",
      "If you're asked about time, cost or warming, go on from the watts.",
    ],
    say: {
      ask: "Why does the iron in a transformer get warm even when nobody is using the electricity?",
      points: ["The current goes back and forth, so the iron keeps getting magnetized one way and then the other", "Each reversal takes work", "You get back less than you paid", "The rest, the area of the loop, stays in the iron as heat"],
      model: "The supply goes back and forth 50 or 60 times a second, and the iron has to follow, whether anybody is using the electricity or not. The iron resists, so the coil has to do work to reverse its magnetism, and it doesn't get all of that work back. What's missing after each trip is the area of the loop, and it stays in the iron as heat.",
    },
    step: "The area is the bill",
    before: { lesson: "inductance", what: "the voltage in a coil when the flux changes, and the work a supply does against it" },
    make: (r, level): Made | null => {
      const [stuff, stubborn] = r.pick([["silicon steel", [15, 20, 25, 30, 40, 50, 60]], ["soft iron", [20, 25, 30, 40, 50, 60, 80, 100]], ["old iron sheet", [60, 80, 100, 120, 150, 200]], ["carbon steel", [1000, 2000, 3000, 4000]]] as const);
      const h = r.pick(level === 1 ? stubborn : [15, 20, 25, 30, 40, 50, 60, 80, 100]), b = r.pick([1, 1.2, 1.4, 1.5, 1.6]), once = 4 * h * b;
      const [what, volumes, rates] = r.pick([["a doorbell transformer", [0.0001, 0.0002], [50, 60]], ["a welding transformer", [0.002, 0.003, 0.004], [50, 60]], ["a transformer on an airplane", [0.0005, 0.001, 0.002], [400]], ["a neighborhood transformer", [0.05, 0.08, 0.1], [50, 60]], ["the transformer of an old electric train", [0.1, 0.15, 0.2], [25]], ["the core of a large motor", [0.02, 0.03, 0.04], [50, 60]], ["a hospital transformer", [0.2, 0.25, 0.3], [50, 60]]] as const), V = r.pick(volumes), f = r.pick(rates), P = once * V * f;
      const range = `from −${num(h)} to +${num(h)} A/m in H and from −${num(b)} to +${num(b)} T in B`;
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `A piece of ${stuff} has a loop shaped like a box. It goes ${range}. How much heat does one trip around the loop make in each cubic meter?`,
          right: { value: once, why: `The loop is ${num(2 * h)} A/m wide and ${num(2 * b)} T high. Its area is ${num(2 * h)} × ${num(2 * b)} = ${num(once)} J.` },
          wrong: [
            { value: h * b, why: "You measured from the middle. That gives you only a quarter of the loop, the part in the upper right.", mistake: "half-loop", work: [`${num(h)} × ${num(b)} = ${num(h * b)} J`] },
            { value: 2 * h * b, why: "You took one side in full but the other only from the middle, and that's half of the loop.", mistake: "half-loop", work: [`${num(2 * h)} × ${num(b)} = ${num(2 * h * b)} J`] },
            { value: h / b, why: "You divided. But a taller loop has more area, so it costs more, not less.", mistake: "upside-down", work: [`${num(h)} / ${num(b)} = ${num(h / b)}`] },
          ],
          typed: { unit: "J", hint: "How wide is the loop from its left edge to its right edge? And how high is it from bottom to top?" },
          solution: [`Width: from −${num(h)} to +${num(h)} A/m is ${num(2 * h)} A/m.`, `Height: from −${num(b)} to +${num(b)} T is ${num(2 * b)} T.`, `Area: ${num(2 * h)} × ${num(2 * b)} = ${num(once)} J in each cubic meter. (Amperes per meter times teslas are joules per cubic meter.)`],
          sense: "A cubic meter of iron weighs almost 8 tons, so one trip hardly warms it. It adds up because there are so many trips.",
          proof: () => trip(h, b),
        };
        const trips = f, lost = r.pick([40, 60, 100, 150, 200, 300, 500, 800, 1200]), W = lost * V * trips;
        return {
          question: `The core of ${what.replace(/^the core of /, "")} loses ${num(lost)} J in each cubic meter of iron on every trip around its loop. It has ${many(V * 1000, "liter")} of iron and makes ${trips} trips each second. (1,000 liters are a cubic meter.) How many watts of heat is that?`,
          right: { value: W, why: `${num(lost)} × ${num(V)} m³ = ${num(lost * V)} J on each trip, and ${trips} trips a second make ${num(W)} W.` },
          wrong: [
            { value: lost * V, why: `That's the heat of one trip, and there are ${trips} of them every second.`, mistake: "stopped-early", work: [`${num(lost)} × ${num(V)} = ${num(lost * V)}`] },
            { value: lost * trips, why: "That would be for a whole cubic meter of iron. You left out the volume.", mistake: "one-part-only", work: [`${num(lost)} × ${trips} = ${num(lost * trips)} W`] },
            { value: W * 1000, why: "You put in liters. The loss is given for a cubic meter, which is 1,000 liters.", mistake: "unit-slipped", work: [`${num(lost)} × ${num(V * 1000)} × ${trips} = ${num(W * 1000)} W`] },
            { value: (lost * V) / trips, why: "You divided by the trips. But more trips in a second make more heat.", mistake: "upside-down", work: [`${num(lost * V)} / ${trips} = ${num((lost * V) / trips)}`] },
          ],
          typed: { unit: "W", hint: "First find the heat of one trip in this much iron. Turn liters into cubic meters." },
          solution: [`${many(V * 1000, "liter")} ${V === 0.001 ? "is" : "are"} ${num(V)} m³.`, `One trip makes ${num(lost)} × ${num(V)} = ${num(lost * V)} J in this iron.`, `There are ${trips} trips in one second: ${num(lost * V)} × ${trips} = ${num(W)} J each second, which is ${num(W)} W.`],
          sense: W < 1 ? "You'd hardly feel that this core is warm." : W < 30 ? "That's about what a small lamp uses." : W < 150 ? "That's about what an old light bulb uses." : W < 1500 ? "That's about what a small electric heater gives off." : "That's as much as several electric heaters. It would pay to look for better iron.",
          proof: () => supply(lost / 4, 1, V, trips),
        };
      }
      if (level === 2) return {
        question: `The iron in ${what} goes around a loop shaped like a box, ${range}. There are ${num(V)} cubic meters of it, and the supply makes ${f} cycles a second. How many watts turn into heat?`,
        right: { value: P, why: `The area is ${2 * h} × ${num(2 * b)} = ${num(once)} J for each cubic meter. Times ${num(V)} m³ and ${f} trips a second, that's ${num(P)} W.` },
        wrong: [
          { value: P / 4, why: "You measured the width and the height from the middle, and that gives only a quarter of the loop.", mistake: "half-loop", work: [`${h} × ${num(b)} = ${num(h * b)}`, `${num(h * b)} × ${num(V)} × ${f} = ${num(P / 4)} W`] },
          { value: P / 2, why: "You took one side in full, but the other only from the middle.", mistake: "half-loop", work: [`${2 * h} × ${num(b)} = ${num(2 * h * b)}`, `${num(2 * h * b)} × ${num(V)} × ${f} = ${num(P / 2)} W`] },
          { value: once * V, why: `That's the heat of one trip, in joules, and there are ${f} trips every second.`, mistake: "stopped-early", work: [`${num(once)} × ${num(V)} = ${num(once * V)}`] },
          { value: once * f, why: "That would be for a full cubic meter of iron. You left out the volume.", mistake: "one-part-only", work: [`${num(once)} × ${f} = ${num(once * f)} W`] },
        ],
        typed: { unit: "W", hint: "Multiply the width of the loop by its height, both from edge to edge. Then multiply by the volume and by the trips in each second." },
        solution: [`The loop is ${2 * h} A/m wide and ${num(2 * b)} T high.`, `Its area is ${2 * h} × ${num(2 * b)} = ${num(once)} J in each cubic meter, for one trip.`, `In ${num(V)} m³ that's ${num(once * V)} J on each trip.`, `With ${f} trips a second, it's ${num(once * V)} × ${f} = ${num(P)} W.`],
        sense: "That's only part of the bill. The changing field also drives eddy currents in the iron, and they make heat too. Thin sheets keep those small.",
        proof: () => supply(h, b, V, f),
      };
      const kind = r.int(0, 2);
      if (kind === 0) {
        const min = r.pick([5, 10, 15, 20, 30]), heat = 460, dense = 7700, rise = (once * f * min * 60) / (heat * dense);
        if (rise < 0.5 || rise > 300) return null;
        return {
          question: `An iron core goes around a loop shaped like a box, ${range}, ${f} times a second. Each cubic meter of iron is ${num(dense)} kg, and a kilogram needs ${heat} J for each degree. If no heat could get away, how much warmer would the core be after ${min} minutes?`,
          right: { value: rise, why: `Each cubic meter gets ${num(once)} × ${f} = ${num(once * f)} J a second, and it needs ${num(dense * heat)} J for one degree. In ${num(min * 60)} seconds that makes ${num(rise)} degrees.` },
          wrong: [
            { value: rise / 4, why: "You measured the loop from its middle. The whole area is four times as large.", mistake: "half-loop", work: [`${h} × ${num(b)} = ${num(h * b)} J`, `${num(h * b)} × ${f} × ${num(min * 60)} / ${num(dense * heat)} = ${num(rise / 4)} degrees`] },
            { value: rise / 60, why: `You put in ${min} for the time. There are ${f} trips in each second, so the time has to be in seconds.`, mistake: "unit-slipped", work: [`${num(once * f)} × ${min} / ${num(dense * heat)} = ${num(rise / 60)} degrees`] },
            { value: rise / f, why: `You left out the ${f} trips in each second.`, mistake: "one-part-only", work: [`${num(once)} × ${num(min * 60)} / ${num(dense * heat)} = ${num(rise / f)} degrees`] },
            { value: (once * f) / (heat * dense), why: "That's how much warmer it gets in one second.", mistake: "stopped-early", work: [`${num(once * f)} / ${num(dense * heat)} = ${num((once * f) / (heat * dense))}`] },
          ],
          typed: { unit: "degrees", hint: "Look at one cubic meter. How many joules go in each second? And how many does it need to get one degree warmer?" },
          solution: ["We don't know the size of the core, and we don't need it: twice the iron gets twice the heat and needs twice as much. So look at one cubic meter.", `One trip leaves ${2 * h} × ${num(2 * b)} = ${num(once)} J in it, and ${f} trips a second leave ${num(once * f)} J each second.`, `Warming it by one degree takes ${num(dense)} × ${heat} = ${num(dense * heat)} J.`, `In ${min} minutes, or ${num(min * 60)} seconds, it gets ${num(once * f)} × ${num(min * 60)} = ${num(once * f * min * 60)} J.`, `${num(once * f * min * 60)} / ${num(dense * heat)} = ${num(rise)} degrees.`],
          sense: `Real cores do give off heat, to the air or to oil, so they only warm up until as much goes out as comes in. ${rise > 40 ? "This one needs fins, oil or a fan, or its insulation would soon burn." : "This one stays harmless."}`,
          // Warm a core of 3 liters, second by second.
          proof: () => { const watts = supply(h, b, 0.003, f); let T = 0; for (let s = 0; s < min * 60; s++) T += watts / (0.003 * dense * heat); return T; },
        };
      }
      if (kind === 1) {
        const allowed = r.pick([2, 5, 10, 20, 50, 100, 200, 500]), most = allowed / (4 * b * V * f);
        if (most < 5 || most > 200) return null;
        return {
          question: `You're choosing the iron for ${what}. It has ${num(V)} cubic meters, and B will swing between −${num(b)} and +${num(b)} T, ${f} times a second. Every iron you can buy has a loop shaped like a box. At most ${allowed} W may turn into heat. How large may the backward H be that brings B to zero?`,
          right: { value: most, why: `Each trip may cost ${num(allowed / f)} J, or ${num(allowed / f / V)} J in each cubic meter. Dividing by the height, ${num(2 * b)} T, gives a width of ${num(2 * most)} A/m. Half of it is on each side: ${num(most)} A/m.` },
          wrong: [
            { value: 2 * most, why: "That's the full width of the loop, from the left edge to the right one. The backward H only reaches from zero to one edge.", mistake: "stopped-early", work: [`${num(allowed / f / V)} / ${num(2 * b)} = ${num(2 * most)}`] },
            { value: 4 * most, why: `You took the height only from zero to ${num(b)} T, but the full width.`, mistake: "half-loop", work: [`${num(allowed / f / V)} / ${num(b)} = ${num(4 * most)}`] },
            { value: most * f, why: `The ${allowed} W are for a whole second, and there are ${f} trips in it.`, mistake: "one-part-only", work: [`${allowed} / ${num(V)} / ${num(4 * b)} = ${num(most * f)}`] },
          ],
          typed: { unit: AM, hint: "Work backward from the watts: joules in one trip, and then in each cubic meter. That's the area of the loop, and you know its height." },
          solution: [`Work backward from the heat: ${allowed} W in ${f} trips a second is ${num(allowed / f)} J on each trip.`, `In each cubic meter that's ${num(allowed / f)} / ${num(V)} = ${num(allowed / f / V)} J, which is the largest area the loop may have.`, `The loop is ${num(2 * b)} T high, so it may be ${num(allowed / f / V)} / ${num(2 * b)} = ${num(2 * most)} A/m wide.`, `It's centered on zero, so the edge is at ${num(most)} A/m.`],
          sense: most > 40 ? "Ordinary silicon steel is good enough for that." : "That takes good iron. The best silicon steel gets down to a few A/m.",
          proof: () => solve((q) => supply(q, b, V, f) - allowed, 0, 5000),
        };
      }
      // Only machines that are switched on all year.
      if (/welding|airplane|train/.test(what)) return null;
      const better = r.pick([5, 8, 10, 20, 25, 40]), P2 = 4 * better * b * V * f, year = ((P - P2) * 8760) / 1000;
      if (better > 0.6 * h) return null;
      return {
        question: `You replace the iron in ${what}. The old loop was shaped like a box, ${range}. The new iron needs only ±${better} A/m for the same B. There are ${num(V)} cubic meters of iron and ${f} trips a second, all year long (8,760 hours). How many kilowatt-hours does that save in a year?`,
        right: { value: year, why: `The old iron makes ${num(P)} W and the new one ${num(P2)} W. The difference, ${num(P - P2)} W, saves ${num(year)} kWh in 8,760 hours.` },
        wrong: [
          { value: year / 4, why: "You measured the loops from the middle. Each one has four times that area.", mistake: "half-loop", work: [`(${h} − ${better}) × ${num(b)} × ${num(V)} × ${f} = ${num((P - P2) / 4)} W`, `${num((P - P2) / 4)} × 8,760 / 1,000 = ${num(year / 4)} kWh`] },
          { value: (P * 8760) / 1000, why: "That's everything the old iron lost. But the new iron loses something too.", mistake: "one-part-only", work: [`${num(P)} × 8,760 / 1,000 = ${num((P * 8760) / 1000)} kWh`] },
          { value: year * 1000, why: "Watts times hours are watt-hours. A kilowatt-hour is a thousand of them.", mistake: "unit-slipped", work: [`${num(P - P2)} × 8,760 = ${num(year * 1000)}`] },
          { value: P - P2, why: "That's how many watts you save, but the question is about a whole year.", mistake: "stopped-early", work: [`${num(P)} − ${num(P2)} = ${num(P - P2)}`] },
        ],
        typed: { unit: "kWh", hint: "Work out the watts for both, or directly for the difference. A thousand watts for one hour is a kilowatt-hour." },
        solution: [`Old: ${2 * h} × ${num(2 * b)} = ${num(once)} J in each cubic meter on each trip. Times ${num(V)} and ${f}, that's ${num(P)} W.`, `New: ${2 * better} × ${num(2 * b)} = ${num(4 * better * b)} J, which makes ${num(P2)} W.`, `Saved: ${num(P)} − ${num(P2)} = ${num(P - P2)} W, all the time.`, `In 8,760 hours: ${num(P - P2)} × 8,760 = ${num(year * 1000)} watt-hours = ${num(year)} kWh.`],
        sense: year < 100 ? "A household uses a few thousand kilowatt-hours a year, so this isn't much. But think how many small transformers there are." : "For comparison, a household uses a few thousand kilowatt-hours a year.",
        proof: () => ((supply(h, b, V, f) - supply(better, b, V, f)) * 365 * 24) / 1000,
      };
    },
  },
  {
    id: "once-around", name: "Once around, through iron and gap",
    spot: "There's an iron ring or horseshoe with a gap in it. With a coil it's an electromagnet, and without one it's a permanent magnet.",
    teach: [
      "Think of a trip on a fixed budget. A coil with 16,000 ampere-turns gives you 16,000 to spend on going once around. Traveling through good iron is nearly free, perhaps 200 for a whole meter. But crossing air is terribly expensive. At 1 tesla it costs almost 800 for every millimeter, so a gap of 20 mm takes 15,900, and the meter of iron is small change.",
      "Why does B set the price in the air? Field lines of B never end, so whatever goes through the iron has to cross the gap too, and B is the same in both. But in the air no atoms help. The coil has to supply H = B/(1.257 millionths) all by itself there, on every meter of the gap.",
      "Now take the coil away. The budget is zero, but the gap still has its price. The books can only balance if the steel pays with a minus sign, so H in it points backward, against B. The wider the gap and the shorter the steel, the larger this backward H gets. Steel that can't withstand it loses its magnetism.",
    ],
    see: {
      demo: { plot: "gapmagnet" },
      guess: "16,000 ampere-turns and a gap of 20 mm give 0.99 T. What if you double the gap to 40 mm? And what if you go back to 20 mm and cut the current in half instead, to 8,000? Guess both before you try.",
      saw: "Both give 0.50 T. As long as the iron isn't saturated, only one thing counts: how many ampere-turns you have for each millimeter of the gap. Now try 20,000 and 12 mm. By that rule you'd get 2.1 T, but the iron saturates, and you get 1.7.",
    },
    plan: [
      "Draw the closed path: through the iron, across the gap, and back to the start.",
      "In the gap, H = B/(1.257 millionths). Multiply it by the width of the gap in meters.",
      "In the iron, multiply its H by its length. Good iron needs so little that you can often leave it out.",
      "The sum is the ampere-turns of the coil, N I. Without a coil it's zero, and then H in the iron is negative.",
      "Check that B stays below about 2 T. Otherwise the iron is saturated.",
    ],
    say: {
      ask: "Why do people put a small iron bar across the ends of a horseshoe magnet before they store it?",
      points: ["There's no coil, so H adds up to zero once around", "In the open gap H points along B, so in the steel it has to point backward", "That backward H can weaken the magnet", "The iron bar closes the gap, so there's almost nothing left to balance"],
      model: "Without a coil, H has to add up to zero once around. In the open gap it's large and points along B, so inside the steel it has to point backward, and it's always working to demagnetize the magnet. The bar closes the gap with iron, where H is close to zero. Then there's hardly any backward H in the steel either, and the magnet keeps its strength.",
    },
    step: "Building an electromagnet",
    before: { lesson: "magnetostatics", what: "the law that going once around a closed loop counts the current through it" },
    make: (r, level): Made | null => {
      const what = r.pick(["An electromagnet for bending an electron beam", "A lifting magnet", "An electromagnet in a school lab", "A magnet for testing materials", "A small C-shaped electromagnet"]), who = r.pick(PEOPLE);
      const mm = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), g = mm / 1000, B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]), Hgap = B / K, NI = Hgap * g;
      /** Adds up H along the path in small pieces: the iron first, then the gap. */
      const walk = (inIron: number, l1: number, inGap: number, l2: number) => { let sum = 0; const n = 500; for (let i = 0; i < n; i++) sum += inIron * (l1 / n) + inGap * (l2 / n); return sum; };
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `${what} has a gap of ${mm} mm, and you want ${num(B)} T in it. The iron is so good that you can ignore what it needs. How many ampere-turns must the coil have?`,
          right: { value: NI, why: `In the gap H = ${num(B)} / 1.257 millionths = ${num(Hgap, 4)} A/m. Across ${num(g)} m that takes ${num(NI)} ampere-turns.` },
          wrong: [
            { value: Hgap, why: `That's H, the ampere-turns for a whole meter of gap. This one is only ${mm} mm wide.`, mistake: "stopped-early", work: [`${num(B)} / 1.257 millionths = ${num(Hgap)}`] },
            { value: Hgap * mm, why: "You put in millimeters, but H counts amperes on each meter.", mistake: "unit-slipped", work: [`${num(Hgap)} × ${mm} = ${num(Hgap * mm)}`] },
            { value: Hgap / g, why: "You divided by the width. But a wider gap needs more ampere-turns, not fewer.", mistake: "upside-down", work: [`${num(Hgap)} / ${num(g)} = ${num(Hgap / g)}`] },
            { value: B * K * g, why: "You multiplied B by the constant. In air, H is B divided by 1.257 millionths.", mistake: "upside-down", work: [`${num(B)} × 1.257 millionths × ${num(g)} = ${num(B * K * g)}`] },
          ],
          typed: { unit: "ampere-turns", hint: "In air, H = B/(1.257 millionths). Multiply it by the width of the gap in meters." },
          solution: ["Once around, H adds up to the ampere-turns of the coil. The iron takes almost nothing, so all of them go to the gap.", `There are no atoms to help in the gap, so H = ${num(B)} / 1.257 millionths = ${num(Hgap, 4)} A/m.`, `The gap is ${num(g)} m wide: ${num(Hgap, 4)} × ${num(g)} = ${num(NI)} ampere-turns.`],
          sense: `With ${many(5, "ampere")}, that's ${num(NI / 5, 2)} turns, which you can wind by hand or with a machine.`,
          proof: () => solve((q) => K * (q / g) - B, 0, 1e6),
        };
        const N = r.pick([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 2000]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), field = (K * N * I) / g;
        if (field < 0.05 || field > 1.4) return null;
        return {
          question: `${who} winds ${num(N)} turns on an iron ring with a gap of ${mm} mm and sends ${many(I, "ampere")} through them. The iron is so good that you can ignore what it needs. How strong is B in the gap?`,
          right: { value: field, why: `All ${num(N * I)} ampere-turns go to the gap: H = ${num(N * I)} / ${num(g)} = ${num((N * I) / g)} A/m, and B = ${num(field)} T.` },
          wrong: [
            { value: (N * I) / g, why: "That's H in the gap, in amperes per meter. To get B, multiply by 1.257 millionths.", mistake: "stopped-early", work: [`${num(N * I)} / ${num(g)} = ${num((N * I) / g)}`] },
            { value: 0, why: "There's no iron in the gap, but there is a field. Whatever comes up to one side goes across to the other.", mistake: "empty-no-field", work: ["No iron, no field: 0"] },
            { value: field / N, why: "That's the field of a single turn. Every turn sends the current around the iron once more.", mistake: "one-part-only", work: [`${num(I)} / ${num(g)} × 1.257 millionths = ${num(field / N)} T`] },
            { value: field / 1000, why: "You put in the width in millimeters. In meters it's a thousand times smaller, which makes the field a thousand times larger.", mistake: "unit-slipped", work: [`${num(N * I)} / ${mm} × 1.257 millionths = ${num(field / 1000)} T`] },
          ],
          typed: { unit: "T", hint: "All the ampere-turns go into crossing the gap. How many are there for each meter of it?" },
          solution: [`The coil has ${num(N)} × ${num(I)} = ${num(N * I)} ampere-turns, and nearly all of them go to the gap.`, `The gap is ${num(g)} m wide, so H there is ${num(N * I)} / ${num(g)} = ${num((N * I) / g)} A/m.`, `In air, B = H × 1.257 millionths = ${num(field)} T.`],
          sense: "Below 1.5 T the iron isn't saturated yet, so it was fair to leave it out.",
          proof: () => solve((b) => walk(0, 1, b / K, g) - N * I, 0, 50),
        };
      }
      if (level === 2) {
        const l1 = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), [b, h1] = r.pick([[1, 300], [1.2, 600], [1.3, 900], [1.4, 1500], [1.5, 2500], [1.55, 3500], [1.6, 4500]] as const), hg = b / K, iron = h1 * l1, air = hg * g, all = iron + air, N = r.pick([100, 200, 250, 400, 500, 800, 1000]), I = all / N;
        if (iron < 0.09 * all || I > 60 || I < 0.3) return null;
        return {
          question: `${what} has an iron path of ${num(l1)} m and a gap of ${mm} mm. At ${num(b)} T, the measured curve of this iron gives H = ${num(h1)} A/m. The coil has ${num(N)} turns. What current gives ${num(b)} T in the gap?`,
          right: { value: I, why: `The iron takes ${num(h1)} × ${num(l1)} = ${num(iron)} ampere-turns and the gap ${num(air, 4)}. That's ${num(all, 4)} together, and with ${num(N)} turns it takes ${num(I)} A.` },
          wrong: [
            { value: air / N, why: `You left out the iron. At this B it's no longer free, and it takes ${num((100 * iron) / all, 2)} percent of the ampere-turns.`, mistake: "one-part-only", work: [`${num(air)} / ${num(N)} = ${num(air / N)} A`] },
            { value: iron / N, why: "You left out the gap. It's short, but each meter of air costs far more than a meter of iron.", mistake: "one-part-only", work: [`${num(iron)} / ${num(N)} = ${num(iron / N)} A`] },
            { value: (h1 * (l1 + g)) / N, why: "You used the iron's H in the gap too. B is the same in both places, but H isn't, because no atoms help in the air.", mistake: "h-is-b", work: [`${num(h1)} × ${num(l1 + g, 4)} / ${num(N)} = ${num((h1 * (l1 + g)) / N)} A`] },
            { value: all, why: "That's the number of ampere-turns. Divide it among the turns.", mistake: "stopped-early", work: [`${num(iron)} + ${num(air, 4)} = ${num(all, 4)}`] },
          ],
          typed: { unit: "A", hint: "Once around, H in the iron times its length plus H in the gap times its width gives N I." },
          solution: [`Iron: H₁ l₁ = ${num(h1)} × ${num(l1)} = ${num(iron)} ampere-turns.`, `Gap: B is the same there, but without atoms H₂ = ${num(b)} / 1.257 millionths = ${num(hg, 4)} A/m. Across ${num(g)} m that makes ${num(air, 4)}.`, `Once around: ${num(iron)} + ${num(air, 4)} = ${num(all, 4)} ampere-turns.`, `With ${num(N)} turns: ${num(all, 4)} / ${num(N)} = ${num(I)} A.`],
          sense: `${num(l1)} m of iron cost ${num(iron)} ampere-turns, and ${mm} mm of air cost ${num(air)}. Meter for meter, air is far more expensive.`,
          proof: () => solve((q) => walk(h1, l1, b / K, g) - q * N, 0, 1e4),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cm = r.pick([10, 15, 20, 25, 30, 40]), l1 = cm / 100, [steel, hc] = r.pick([["old carbon steel", 4000], ["cobalt steel", 20000], ["Alnico", 50000], ["Alnico", 120000], ["ferrite", 200000], ["ferrite", 250000]] as const), gap = r.pick([2, 3, 4, 5, 8, 10, 15, 20, 30]), most = (hc * K * l1) / (gap / 1000);
        if (most > (steel === "ferrite" ? 0.35 : 1) || most < 0.004 || gap > cm * 2) return null;
        return {
          question: `A horseshoe magnet of ${steel} is ${cm} cm long, measured along the metal, and has a gap of ${gap} mm. There's no coil. The material loses its magnetism when H in it reaches −${num(hc)} A/m. What's the highest B it could ever hold in the gap?`,
          right: { value: most, why: `Without a coil, H₁ l₁ + H₂ l₂ = 0. With H₁ = −${num(hc)}, the gap can have H₂ = ${num(hc)} × ${num(l1)} / ${num(gap / 1000)} = ${num((hc * l1) / (gap / 1000))} A/m, and B = ${num(most)} T.` },
          wrong: [
            { value: hc * K, why: "You put the same H into the gap as into the magnet. What has to balance along the path is H times length, and the two lengths are very different.", mistake: "one-part-only", work: [`${num(hc)} × 1.257 millionths = ${num(hc * K)} T`] },
            { value: (hc * K * (gap / 1000)) / l1, why: "You swapped the two lengths. A longer magnet with a narrower gap can hold more, not less.", mistake: "upside-down", work: [`${num(hc)} × ${num(gap / 1000)} / ${num(l1)} = ${num((hc * (gap / 1000)) / l1)} A/m`, `Times 1.257 millionths, that's ${num((hc * K * (gap / 1000)) / l1)} T.`] },
            { value: 0, why: "There's no current in a wire, so H adds up to zero once around. But it isn't zero everywhere: it's plus in the gap and minus in the magnet.", mistake: "no-wire-nothing", work: ["N I = 0, so H = 0 and B = 0"] },
            { value: (hc * l1) / (gap / 1000), why: "That's H in the gap. To get B, multiply by 1.257 millionths.", mistake: "stopped-early", work: [`${num(hc)} × ${num(l1)} / ${num(gap / 1000)} = ${num((hc * l1) / (gap / 1000))}`] },
          ],
          typed: { unit: "T", hint: "Once around, H adds up to zero. The gap gives a plus part and the magnet a minus part. How large can the minus part get?" },
          solution: ["There's no coil, so once around H₁ l₁ + H₂ l₂ = 0.", `The magnet can withstand at most H₁ = −${num(hc)} A/m. Over ${num(l1)} m that's −${num(hc * l1)}.`, `So the gap can use up +${num(hc * l1)} over ${num(gap / 1000)} m: H₂ = ${num((hc * l1) / (gap / 1000))} A/m.`, `There's only air in the gap, so B = ${num((hc * l1) / (gap / 1000))} × 1.257 millionths = ${num(most)} T.`],
          sense: `This is a limit, and a real magnet stays below it, because its B starts to drop before H gets that far. ${hc < 10000 ? "Old steel gives up so easily that such magnets had to be long, with a narrow gap." : "If you close the gap with a piece of iron, there's hardly any backward H left."}`,
          proof: () => solve((b) => walk(-hc, l1, b / K, gap / 1000), 0, 100),
        };
      }
      if (kind === 1) {
        const l1 = r.pick([0.8, 1, 1.2, 1.5, 2]), wide = r.pick([10, 12, 15, 20, 25]), w = wide / 1000, amps = r.pick([25000, 30000, 40000, 50000, 60000, 80000]), [core, Ms] = r.pick([["iron", 1710000], ["cobalt iron", 1900000], ["nickel", 490000]] as const), plain = (K * amps) / w, true_ = (K * (amps + Ms * l1)) / (l1 + w), h1 = true_ / K - Ms;
        if (plain < 1.3 * true_ || h1 < 10000) return null;
        return {
          question: `An electromagnet has ${an(core)} path of ${num(l1)} m, a gap of ${wide} mm and ${num(amps)} ampere-turns. That's so much that all the atoms are lined up, with M = ${num(Ms)} A/m in the metal. How strong is B? (It's the same in the metal and the gap.)`,
          right: { value: true_, why: `Let K stand for 1.257 millionths. In the metal H₁ = B/K − M, and in the gap H₂ = B/K. Once around: B/K × ${num(l1 + w, 4)} − ${num(Ms)} × ${num(l1)} = ${num(amps)}. That gives B = ${num(true_)} T.` },
          wrong: [
            { value: plain, why: "You spent all the ampere-turns on the gap, as if the metal were still nearly free. But it's saturated, so from here on each extra tesla takes as much H in the metal as in air.", mistake: "grows-evenly", work: [`${num(amps)} / ${num(w)} × 1.257 millionths = ${num(plain)} T`] },
            { value: (K * amps) / (l1 + w), why: "You treated the metal like air. It's saturated, but its lined-up atoms still give their full share.", mistake: "one-part-only", work: [`${num(amps)} / ${num(l1 + w, 4)} × 1.257 millionths = ${num((K * amps) / (l1 + w))} T`] },
            { value: K * (Ms + amps / w), why: "You added the coil's field in the gap to the field of the atoms, as if the gap got all the ampere-turns. The metal takes some of them.", mistake: "one-part-only", work: [`${num(Ms)} + ${num(amps / w)} = ${num(Ms + amps / w)} A/m`, `Times 1.257 millionths, that's ${num(K * (Ms + amps / w))} T.`] },
          ],
          typed: { unit: "T", hint: "Write H in the metal as B/(1.257 millionths) − M, with M at full order. Then H₁ l₁ + H₂ l₂ = N I has only one unknown, B." },
          solution: ["Let K stand for 1.257 millionths. In the gap H₂ = B/K. In the metal H₁ = B/K − M, because the atoms contribute M.", `Once around: (B/K − ${num(Ms)}) × ${num(l1)} + B/K × ${num(w)} = ${num(amps)}.`, `Collect the terms with B/K: B/K × ${num(l1 + w, 4)} = ${num(amps)} + ${num(Ms * l1)} = ${num(amps + Ms * l1, 4)}.`, `B/K = ${num((amps + Ms * l1) / (l1 + w), 4)} A/m, and B = ${num(true_)} T.`, `Check: in the metal H₁ = ${num(true_ / K, 5)} − ${num(Ms)}, about ${num(h1, 2)} A/m. That's a strong forward H, so the metal really is saturated.`],
          sense: `If you left out the metal, you'd expect ${num(plain)} T. But saturated metal can't multiply the coil's field anymore.`,
          proof: () => solve((b) => walk(b / K - Ms, l1, b / K, w) - amps, 0, 100),
        };
      }
      const factor = r.pick([500, 800, 1000, 2000, 4000]), l1 = r.pick([0.3, 0.4, 0.5, 0.8, 1, 1.2]), tiny = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), g2 = tiny / 1000, b0 = r.pick([0.6, 0.8, 1, 1.1]), closed = b0 / K / factor * l1, drop = closed / (l1 / factor + g2) * K, share = l1 / factor / g2;
      if (share < 0.1 || share > 4) return null;
      return {
        question: `A closed ring of soft iron, ${num(l1)} m around, has ${num(b0)} T in it, and its relative permeability is ${num(factor)}. Now somebody saws a slit ${num(tiny)} mm wide across it and leaves the coil and the current as they were. What is B then? Assume that the permeability doesn't change.`,
        right: { value: drop, why: `The slit costs as much as ${num(tiny)} mm × ${num(factor)} = ${num(g2 * factor)} m of iron. So the ring acts as if it were ${num(l1 + g2 * factor)} m around, and B drops to ${num(b0)} × ${num(l1)} / ${num(l1 + g2 * factor)} = ${num(drop)} T.` },
        wrong: [
          { value: b0, why: `A slit that thin looks like nothing. But for the same B, H in air is ${num(factor)} times what it is in this iron, so the slit takes a good part of the ampere-turns.`, mistake: "one-part-only", work: [`${num(tiny)} mm is nothing next to ${num(l1)} m: B stays ${num(b0)} T`] },
          { value: 0, why: "There's no iron in the slit, but field lines of B cross it all the same.", mistake: "empty-no-field", work: ["The ring is cut, so no field gets through"] },
          { value: (b0 * l1) / (g2 * factor), why: "You spent all the ampere-turns on the slit, but here the iron's own share isn't small.", mistake: "one-part-only", work: [`${num(b0)} × ${num(l1)} / ${num(g2 * factor)} = ${num((b0 * l1) / (g2 * factor))} T`] },
        ],
        typed: { unit: "T", hint: "The ampere-turns stay the same. How long a piece of iron would cost as much as the slit?" },
        solution: ["The ampere-turns haven't changed, but now they have more to pay for.", `For the same B, H is ${num(factor)} times smaller in the iron than in air. So the slit costs as much as ${num(factor)} × ${num(tiny)} mm = ${num(tiny * factor)} mm of iron, which is ${num(g2 * factor)} m.`, `Before, they had to cover ${num(l1)} m of iron. Now it's as if there were ${num(l1)} + ${num(g2 * factor)} = ${num(l1 + g2 * factor)} m.`, `B drops by the same factor: ${num(b0)} × ${num(l1)} / ${num(l1 + g2 * factor)} = ${num(drop)} T.`],
        sense: "This is why transformers are built with closed cores, and why the sheets are pressed together so tightly.",
        proof: () => solve((b) => walk(b / K / factor, l1, b / K, g2) - (b0 / K / factor) * l1, 0, 10),
      };
    },
  },
  {
    id: "feeds-itself", name: "Order that feeds itself",
    spot: "You're given a Curie temperature, and you're asked about the response just above it, or how much is lined up just below it.",
    teach: [
      "Whisper into a microphone that stands near its own loudspeaker. The loudspeaker gives back part of your whisper, the microphone picks that up too, and so on. If each round returns half, you get 1 + ½ + ¼ and so on, which adds up to 2 whispers. If it returns nine tenths, you get 10. If it returns all of it, the thing howls by itself, and nobody has to whisper anymore.",
      "Atoms do this with order. An outside field lines up a few of them. Those push on their neighbors and line up some more, T_c/T times as many as the first, and so on. At twice the Curie temperature that share is a half, and the response is doubled. At T_c the share is 1, and that's the howl. Below T_c you don't need an outside field at all.",
      "All the rounds together add up to T/(T − T_c). Heat alone, by Curie's law, gave 1/T. Multiply the two and T cancels, so the response goes as 1/(T − T_c). Only the distance above T_c counts, and at twice the distance you get half the response.",
      "A howl doesn't grow forever, because a loudspeaker can only get so loud. Iron has a limit too, with all its atoms in line. How far it gets is where two curves cross: heat allows tanh x, and the neighbors need (T/T_c) x.",
    ],
    see: {
      demo: { plot: "selfalign" },
      guess: "Set the outside field to 0.02 and the temperature to 1.4, which is 0.4 above the Curie temperature. Read off how much is lined up. Then go to 1.2, half as far above. Will the share grow a little, or double?",
      saw: "It doubles, from 5% to 10%, even though the temperature dropped by only a seventh. At 1.6 it's 3%. Very close to 1 the rule stops working, because by then so many atoms are lined up that there are fewer left to add.",
    },
    plan: [
      "Subtract the Curie temperature from every temperature first.",
      "Above it, the response goes as 1 over this distance. Twice the distance gives half the response.",
      "Below it, the share that's lined up is where tanh x meets (T/T_c) x. So T/T_c = share / x.",
      "Check the direction. Closer to T_c from above means more response, and closer to T_c from below means less order.",
    ],
    say: {
      ask: "Why does iron line up by itself below 770 °C, when nobody tells the atoms which way to point?",
      points: ["A few atoms that agree by chance push on their neighbors", "The neighbors join in, and that makes the push stronger", "Heat keeps breaking up the order", "Below the Curie temperature the push wins, and any small chance grows"],
      model: "There are always a few atoms that happen to agree. They push their neighbors to agree too, and each one that joins makes the push stronger. Heat works against this by shaking them. Above 770 degrees heat wins, and every small group falls apart again. Below that, each group gains more than it loses, so it grows until nearly all of them agree. Which way they end up pointing is left to chance.",
    },
    step: "The Curie temperature",
    before: { lesson: "paramagnetism", what: "Curie's law, and how tanh x tells you what share heat allows to line up" },
    make: (r, level): Made | null => {
      /** Up to here the metal stays the same kind of crystal: iron changes its crystal at 1,185 K, the others melt or change later. */
      const [metal, Tc] = r.pick(CURIE), top = { nickel: 1700, iron: 1185, cobalt: 1740, gadolinium: 1500, magnetite: 1850 }[metal], distances = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150];
      if (level === 1) {
        const d1 = r.pick(distances), d2 = r.pick(distances), first = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 24, 30]), second = (first * d1) / d2, celsius = r.chance(0.4) && metal !== "magnetite", tc = celsius ? { nickel: 355, iron: 770, cobalt: 1115, gadolinium: 20, magnetite: 585 }[metal] : Tc, unit = celsius ? "°C" : "K", zero = celsius ? 273 : 0;
        if (d1 === d2 || Tc + Math.max(d1, d2) > top || Math.max(d1 / d2, d2 / d1) < 1.5 || round(second, 3) !== round(second, 6)) return null;
        const T1 = tc + d1, T2 = tc + d2, step = Math.abs(d2 - d1);
        return {
          question: `${capital(metal)} loses its order at ${num(tc)} ${unit}. At ${num(T1)} ${unit} its response M/H is ${num(first)} thousandths. In our simple picture, how many thousandths is it at ${num(T2)} ${unit}?`,
          right: { value: second, why: `The distance above ${num(tc)} ${unit} goes from ${d1} to ${d2} degrees. The response goes the other way: ${num(first)} × ${d1} / ${d2} = ${num(second)}.` },
          wrong: [
            { value: (first * (T1 + zero)) / (T2 + zero), why: "You used the whole temperature, as in Curie's law for salts. Here the atoms help each other, and only the distance above the Curie temperature counts.", mistake: "wrong-zero", work: [`${num(first)} × ${num(T1 + zero)} / ${num(T2 + zero)} = ${num((first * (T1 + zero)) / (T2 + zero))}`] },
            { value: (first * d2) / d1, why: `You turned the rule upside down. ${d2 > d1 ? "Farther above" : "Closer to"} the Curie temperature, the response has to be ${d2 > d1 ? "smaller" : "larger"}.`, mistake: "upside-down", work: [`${num(first)} × ${d2} / ${d1} = ${num((first * d2) / d1)}`] },
            { value: (first * d1) / step, why: `${step} degrees is the step between the two measurements. What counts is how far each one is above ${num(tc)} ${unit}.`, mistake: "wrong-zero", work: [`${num(T2)} − ${num(T1)} = ${num(T2 - T1)} degrees`, `${num(first)} × ${d1} / ${step} = ${num((first * d1) / step)}`] },
          ],
          typed: { unit: "thousandths", hint: `How many degrees above ${num(tc)} ${unit} is each of the two temperatures?` },
          solution: ["Above the Curie temperature, the response goes as 1/(T − T_c).", `The first measurement is ${num(T1)} − ${num(tc)} = ${d1} degrees above it, and the second is ${num(T2)} − ${num(tc)} = ${d2} degrees above it.`, `The distance changes by a factor of ${d2}/${d1}, so the response changes by ${d1}/${d2}: ${num(first)} × ${d1} / ${d2} = ${num(second)} thousandths.`],
          sense: celsius ? "Degrees Celsius are fine here, because only temperature differences come in." : `A plain salt goes by the whole temperature, so its response would only have changed from ${num(first)} to ${num((first * T1) / T2)}.`,
          proof: () => (first * echo(T2 + zero, tc + zero)) / echo(T1 + zero, tc + zero),
        };
      }
      if (level === 2) {
        const alloy = r.chance(0.5) ? "a new alloy" : r.pick(["a nickel alloy", "a magnetic oxide", "a cobalt compound", "a chromium compound"]);
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 6]), d = r.pick([5, 10, 12, 15, 20, 25, 30, 40]), step = d * (k - 1), T1 = 10 * r.int(35, 95), first = r.pick([2, 3, 5]) * k;
          return {
            question: `Someone measures the response of ${alloy} above its Curie temperature, which isn't known yet. At ${T1} K it's ${first} thousandths, and at ${T1 + step} K it's ${first / k} thousandths. In our simple picture, how many degrees below the first measurement is the Curie temperature?`,
            right: { value: d, why: `The response dropped to 1/${k}, so the distance above T_c became ${k} times as large. The step of ${step} degrees is ${k === 2 ? "one more distance" : `${k - 1} more distances`} like the first, so the first is ${d} degrees.` },
            wrong: [
              { value: step / k, why: `You divided the step by ${k}. But the first distance was already there, so the step adds only ${k - 1} more of them.`, mistake: "one-part-only", work: [`${step} / ${k} = ${num(step / k)}`] },
              { value: step, why: `${step} degrees is the step between the two measurements. The question is how far the first one is above T_c.`, mistake: "wrong-zero", work: [`${T1 + step} − ${T1} = ${step}`] },
              { value: step * (k - 1), why: `You multiplied where you should divide. The step is ${k - 1 === 1 ? "as long as" : `${k - 1} times`} the first distance.`, mistake: "upside-down", work: [`${step} × ${k - 1} = ${step * (k - 1)}`] },
              { value: T1 / k, why: "You worked with the whole temperature. The rule counts from the Curie temperature, not from absolute zero.", mistake: "wrong-zero", work: [`${T1} / ${k} = ${num(T1 / k)}`] },
            ],
            typed: { unit: "degrees", hint: "Let d be the first distance above the Curie temperature. How large is the second one in terms of d?" },
            solution: [`Let d be the first distance above T_c. The second measurement is at d + ${step}.`, `The response goes as 1 over the distance. It dropped to 1/${k}, so the second distance is ${k} times the first: d + ${step} = ${k} d.`, `Subtract d from both sides: ${step} = ${k - 1 === 1 ? "" : `${k - 1} `}d, so d = ${d} degrees.`, `The Curie temperature is ${T1} − ${d} = ${T1 - d} K.`],
            sense: "People really do find Curie temperatures this way. They plot 1 over the response, get a straight line, and see where it reaches zero.",
            proof: () => T1 - solve((c) => echo(T1, c) / echo(T1 + step, c) - k, T1 - step * 1.6, T1 - d * 0.3),
          };
        }
        const k = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([5, 10, 15, 20, 25, 30, 40]), T1 = Tc + d, up = d * (k - 1);
        if (up > 300 || Tc + k * d > top) return null;
        return {
          question: `The Curie temperature of ${metal} is ${num(Tc)} K, and a sample is a little above that, at ${num(T1)} K. By how many degrees do you have to warm it so that its response to a weak field drops to 1/${k}?`,
          right: { value: up, why: `It's ${d} degrees above T_c now and has to get to ${k} × ${d} = ${k * d} degrees above. That's ${up} degrees more.` },
          wrong: [
            { value: k * d, why: `${k * d} degrees is how far above T_c it has to be in the end, but it's already ${d} degrees above.`, mistake: "stopped-early", work: [`${k} × ${d} = ${k * d}`] },
            { value: T1 * (k - 1), why: "You scaled up the whole temperature, counted from absolute zero. That would be right for Curie's law. Here it's the distance above T_c that counts.", mistake: "wrong-zero", work: [`${num(T1)} × ${k} = ${num(T1 * k)} K`, `${num(T1 * k)} − ${num(T1)} = ${num(T1 * (k - 1))} degrees`] },
            { value: d / k, why: `You divided. But for a weaker response it has to get farther from T_c, ${k} times as far.`, mistake: "upside-down", work: [`${d} / ${k} = ${num(d / k)}`] },
          ],
          typed: { unit: "degrees", hint: `How far above ${num(Tc)} K is it now? And how far does it have to be for 1/${k} of the response?` },
          solution: [`Right now it's ${num(T1)} − ${num(Tc)} = ${d} degrees above the Curie temperature.`, `The response goes as 1 over this distance. To get 1/${k} of it, the distance has to be ${k} times as large, or ${k * d} degrees.`, `So you warm it by ${k * d} − ${d} = ${up} degrees.`],
          sense: `In a plain salt, where the neighbors don't help, you'd have to make the whole temperature ${k} times as large.`,
          proof: () => solve((t) => echo(T1 + t, Tc) - echo(T1, Tc) / k, 0.01, 3000),
        };
      }
      if (r.chance(0.5)) {
        const x = r.pick([0.5493, 0.6184, 0.6931, 0.7753, 0.8673, 0.973, 1.0986, 1.2562, 1.4722, 1.8318]), share = round(Math.tanh(x), 2), T = (Tc * share) / x, X = num(x), pct = num(100 * share);
        return {
          question: `At what temperature does ${metal}, with a Curie temperature of ${num(Tc)} K, still have ${pct}% of its atoms' magnetism lined up in each domain, with no outside field? (Heat allows the share tanh x, and tanh ${X} = ${num(share)}. The neighbors need the share (T/T_c) x.)`,
          right: { value: T, why: `Where the two curves cross, ${num(share)} = (T/T_c) × ${X}. So T = ${num(Tc)} × ${num(share)} / ${X} = ${num(T)} K.` },
          wrong: [
            { value: Tc * share, why: `You let order and temperature change in step, ${pct}% for ${pct}%. But the order holds on for a long time and then drops quickly.`, mistake: "grows-evenly", work: [`${num(Tc)} × ${num(share)} = ${num(Tc * share)} K`] },
            { value: Tc * (1 - share), why: `You assumed that the first ${num(100 - 100 * share)}% of the way to T_c costs ${num(100 - 100 * share)}% of the order. It doesn't go down in a straight line.`, mistake: "grows-evenly", work: [`${num(Tc)} × ${num(1 - share)} = ${num(Tc * (1 - share))} K`] },
            { value: Tc / x, why: `You left out the share, ${num(share)}. The straight line has to reach it at x = ${X}, so its slope is ${num(share)} / ${X}.`, mistake: "one-part-only", work: [`${num(Tc)} / ${X} = ${num(Tc / x)} K`] },
            { value: (Tc * x) / share, why: `That comes out above ${num(Tc)} K, where nothing lines up by itself. The fraction is upside down.`, mistake: "upside-down", work: [`${num(Tc)} × ${X} / ${num(share)} = ${num((Tc * x) / share)} K`] },
          ],
          typed: { unit: "K", hint: "In the actual state, both curves give the same share. Write down share = (T/T_c) x, and put in the two numbers you know." },
          solution: [`The actual state is where both curves give the same share, ${num(share)}.`, `Heat allows ${num(share)} at x = ${X}, because tanh ${X} = ${num(share)}.`, `The neighbors' line has to go through the same point: ${num(share)} = (T/T_c) × ${X}. So T/T_c = ${num(share)} / ${X} = ${num(share / x)}.`, `T = ${num(Tc)} × ${num(share / x)} = ${num(T)} K.`],
          sense: `It has to be below ${num(Tc)} K, and it is. ${share > 0.65 ? `Most of the order is still there, even at ${num(100 * (share / x), 2)}% of T_c.` : "This close to T_c, the order is dropping fast."}`,
          // Begin with full order at each temperature, and let heat and neighbors settle it round by round.
          proof: () => solve((t) => { let m = 1; for (let i = 0; i < 500; i++) m = Math.tanh(m / t); return share - m; }, 0.05, 0.9999) * Tc,
        };
      }
      const d = r.pick([20, 25, 30, 40, 50, 60, 75, 80, 100, 125, 150, 200, 250, 300]), T = Tc + d, factor = T / d;
      if (T > top || factor < 1.5) return null;
      return {
        question: `Above its Curie temperature of ${num(Tc)} K, ${metal} is only weakly magnetic, but its atoms still help each other. How many times larger does that make its response at ${num(T)} K? (Without the help, the response would be T_c/(λ T), and with it, it's T_c/(λ (T − T_c)).)`,
        right: { value: factor, why: `Divide the two: T/(T − T_c) = ${num(T)} / ${d} = ${num(factor)}.` },
        wrong: [
          { value: Tc / d, why: "That counts only what the neighbors add. You also need the first round, the order that the outside field makes by itself.", mistake: "one-part-only", work: [`${num(Tc)} / ${d} = ${num(Tc / d)}`] },
          { value: T / Tc, why: "You divided the temperature by T_c. What counts is the distance between them.", mistake: "wrong-zero", work: [`${num(T)} / ${num(Tc)} = ${num(T / Tc)}`] },
          { value: d / T, why: "The fraction is upside down. Help makes the response larger, so the answer has to be more than 1.", mistake: "upside-down", work: [`${d} / ${num(T)} = ${num(d / T)}`] },
        ],
        typed: { unit: "times", hint: "Divide the response with help by the one without. λ and the T_c on top cancel. Which two temperatures are left?" },
        solution: ["With help it's T_c/(λ (T − T_c)), and without it T_c/(λ T).", "Divide the first by the second. The λ and the T_c on top are in both, so they cancel, and T/(T − T_c) is left.", `T − T_c = ${num(T)} − ${num(Tc)} = ${d} degrees.`, `${num(T)} / ${d} = ${num(factor)}.`],
        sense: `Like an echo, each round brings back ${num(Tc / T, 2)} of the round before. The closer that is to 1, the longer the echo goes on.`,
        proof: () => echo(T, Tc) / (Tc / T),
      };
    },
  },
  {
    id: "hole-and-push", name: "What one atom feels",
    spot: "There's a hole or a crack in a magnet, and you're asked for the field in it. Or the question is whether magnetic forces could hold the atoms in line, and up to what temperature.",
    teach: [
      "When you cut a piece out of something, you lose what that piece did. That settles every hole. Start with the field in the solid iron, and subtract the field that the missing piece used to make at that spot. What's left is the field in the hole.",
      "A long needle, magnetized along its length, is a long coil. In its middle it makes M's whole share, so when you cut it out, that share is gone and only H is left. A flat slice, magnetized through its thickness, is a coil with hardly any length and makes almost nothing, so when you cut it out, the full H + M is still there. A ball makes two thirds of M's share, so a third is left: H + M/3.",
      "The space around an atom is like a ball. In iron at full order M gives 2.2 teslas, and a third of that is 0.73. Is that a lot? One Bohr magneton in 1 tesla can hold out against heat only up to 0.672 K, and an iron atom has 2.2 of them: 2.2 × 0.73 × 0.672 = 1.1 K. But iron stays in order up to 1,043 K. So the neighbors do help each other, but not by magnetism.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil is 4 cm wide, and 2,000 A run around each meter of it, just as around a piece of a magnet with M = 2,000 A/m. If you cut such a piece out of a very large block, the hole is missing what the piece made in its middle. Make the coil 40 cm long, like a needle, and then 4 cm, as long as it is wide. How much of the endless coil's 2.51 mT is left in the hole each time?",
      saw: "The needle makes 2.50 of the 2.51 mT, so there's hardly anything left in its hole. The short piece makes 1.78, which leaves 0.73, or 29 percent. A ball is a lot like that short piece, and it leaves a third. A thin slice would make almost nothing, so nearly everything would be left in the crack.",
    },
    plan: [
      "For a hole, ask how much of M's share it keeps. A needle along M keeps none, a ball a third, and a flat crack across M all of it.",
      "Add H, which is the same in every hole. Then multiply by 1.257 millionths.",
      "For the temperature, multiply the moment of one atom in Bohr magnetons by the field in tesla and by 0.672 K.",
      "Compare with the real Curie temperature. What magnetism can't explain is the work of the exchange effect.",
    ],
    say: {
      ask: "If the atoms of iron are magnets, why is it wrong to say that they line up because magnets attract each other?",
      points: ["You can work out the magnetic field that the neighbors make at an atom", "It could keep order only up to about 1 degree above absolute zero", "Iron stays in order up to 770 °C", "So the real push is about a thousand times stronger, and it's electric"],
      model: "They do push on each other as magnets, but far too weakly. The field of all the neighbors at one atom is about 0.7 tesla. Heat would beat that at 1 degree above absolute zero, but iron stays in order up to about a thousand. The real reason is electric. Electrons with the same spin stay out of each other's way, and that saves a lot of electric energy.",
    },
    step: "What field does an atom sit in?",
    before: { lesson: "inside-dielectrics", what: "the field in a round hole in an insulator, and where the third comes from" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const M = r.int(8, 34) * 50000, H = r.pick([20000, 30000, 40000, 50000, 80000, 100000, 150000, 200000]);
        const holes = [["a needle-thin hole along the direction of M", 0, "This hole is nearly all wall, and the current on the wall takes away the atoms' whole share."], ["a small hole shaped like a ball", 1 / 3, "The wall of a round hole takes away two thirds of the atoms' share, so a third is left."], ["a flat, narrow crack straight across M", 1, "Field lines of B go right across a flat crack. It has almost no wall, so nothing is taken away."]] as const;
        const [hole, part, reason] = r.pick(holes), value = K * (H + part * M), [thing, act] = r.pick([["A magnetized rod lies in a coil", "makes"], ["A bar of iron lies in a coil", "makes"], ["A block of steel sits in a strong coil", "cuts"]] as const), who = r.pick(PEOPLE);
        const others = holes.filter((h) => h[1] !== part);
        return {
          question: `${thing}. Inside the metal, M is ${num(M)} A/m, and H is ${num(H)} A/m in the same direction. Imagine that ${who} ${act} ${hole}, far from the ends. How strong is B in the middle of it?`,
          right: { value, why: `${reason} That leaves ${part === 0 ? num(H) : part === 1 ? `${num(H)} + ${num(M)}` : `${num(H)} + ${num(M)} / 3`} = ${num(H + part * M)} A/m, times 1.257 millionths.`.replace(/leaves ([\d,]+) = \1/, "leaves $1") },
          wrong: [
            ...others.map(([, p]) => ({ value: K * (H + p * M), why: `${p === 0 ? "That's the field in a needle-shaped hole along M, where none of the atoms' share is left." : p === 1 ? "That's the field in the solid material, or in a flat crack across M." : "That's the field in a round hole, where a third of the atoms' share is left."}`, mistake: "wrong-hole", work: [`${num(H)} + ${num(p * M)} = ${num(H + p * M)} A/m`, `Times 1.257 millionths, that's ${num(K * (H + p * M))} T.`] })),
            { value: 0, why: "There are no atoms in the hole, but the ones around it still make a field there, and so does the coil.", mistake: "empty-no-field", work: ["Nothing in it, so no field"] },
          ],
          typed: { unit: "T", hint: "What did the missing piece add at that spot? Subtract that from (H + M) × 1.257 millionths." },
          solution: [`In the solid material, B = (H + M) × 1.257 millionths = ${num(K * (H + M))} T.`, `${reason}`, `That leaves H and ${part === 0 ? "none of M" : part === 1 ? "all of M" : "a third of M"}: ${num(H)} + ${num(part * M)} = ${num(H + part * M)} A/m.`, `Times 1.257 millionths, that's ${num(value)} T.`],
          sense: "It always comes out this way. The needle has the weakest field, then comes the round hole, and the crack has the strongest.",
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
        question: `In ${name}, ${atom} has a moment of ${num(p)} Bohr magnetons. At full order M is ${num(M)} A/m, and the order lasts up to ${num(Tc)} K. Now suppose that only plain magnetism held the atoms in line, with each one feeling the field of a round hole, and no H. Up to about what temperature would the order last? (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: T, why: `The field in a round hole is ${num(M)} / 3 × 1.257 millionths = ${num(third)} T. Then ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K.` },
        wrong: [
          { value: 3 * T, why: "You used the full field of M, but in a round hole only a third of it is left.", mistake: "wrong-hole", work: [`${num(M)} × 1.257 millionths = ${num(3 * third)} T`, `${num(p)} × ${num(3 * third)} × 0.672 = ${num(3 * T)} K`] },
          { value: third * BOHR, why: `That's for one Bohr magneton. ${capital(atom)} has ${num(p)} of them.`, mistake: "one-part-only", work: [`${num(third)} × 0.672 = ${num(third * BOHR)} K`] },
          { value: Tc, why: `${num(Tc)} K is where the order really ends. The question is how far magnetism alone would get, and that's far less.`, mistake: "magnetism-holds", work: [`Its Curie temperature is ${num(Tc)} K.`] },
          { value: third, why: "That's the field at the atom, in tesla. You still have to multiply by the atom's moment and by 0.672 K.", mistake: "stopped-early", work: [`${num(M)} / 3 × 1.257 millionths = ${num(third)}`] },
        ],
        typed: { unit: "K", hint: "First find the field in a round hole: a third of M, times 1.257 millionths. Then multiply the atom's moment by the field and by 0.672 K." },
        solution: [`The other atoms make the field of a round hole: M/3 × 1.257 millionths = ${num(third)} T.`, `The atom's moment times this field is ${num(p)} × ${num(third)} = ${num(p * third)}, in Bohr magnetons times tesla.`, `Each of these is worth 0.672 K of heat: ${num(p * third)} × 0.672 = ${num(T)} K.`, `The order really lasts up to ${num(Tc)} K.`],
        sense: "In materials like these, plain magnetism can't keep order beyond a few degrees above absolute zero.",
        proof: () => { const ball = inBall(0, M); return lost((m) => ball * m); },
      };
      const need = Tc / (p * BOHR);
      if (r.chance(0.5)) return {
        question: `${capital(name)} stays in order up to ${num(Tc)} K, and ${atom} has a moment of ${num(p)} Bohr magnetons. How strong would a magnetic field have to be to hold the atoms in line that well? (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: need, why: `${num(p)} Bohr magnetons in 1 T are worth ${num(p * BOHR)} K. For ${num(Tc)} K you need ${num(Tc)} / ${num(p * BOHR)} = ${num(need)} T.` },
        wrong: [
          { value: Tc / BOHR, why: `That would be for an atom with one Bohr magneton. This one has ${num(p)}.`, mistake: "one-part-only", work: [`${num(Tc)} / 0.672 = ${num(Tc / BOHR)} T`] },
          { value: Tc / p, why: "You counted one Bohr magneton in 1 tesla as a whole kelvin. It's worth only 0.672 K, so you need more field.", mistake: "one-part-only", work: [`${num(Tc)} / ${num(p)} = ${num(Tc / p)} T`] },
          { value: (Tc * p) * BOHR, why: "You multiplied. But a stronger magnet needs less field for the same effect, so you have to divide by its moment.", mistake: "upside-down", work: [`${num(Tc)} × ${num(p)} × 0.672 = ${num(Tc * p * BOHR)}`] },
          { value: (Tc * BOHR) / p, why: "The 0.672 went to the wrong side. If 1 tesla is worth less than a kelvin, you need more teslas, not fewer.", mistake: "upside-down", work: [`${num(Tc)} × 0.672 / ${num(p)} = ${num((Tc * BOHR) / p)}`] },
        ],
        typed: { unit: "T", hint: "How many kelvins is this atom worth in 1 tesla? Then how many teslas do you need to reach the Curie temperature?" },
        solution: ["The order ends where the heat is worth as much as the push at full order: T_c = moment × field × 0.672 K.", `In 1 T, this atom is worth ${num(p)} × 0.672 = ${num(p * BOHR)} K.`, `So the field would have to be ${num(Tc)} / ${num(p * BOHR)} = ${num(need)} T.`],
        sense: `${made ? "The neighbors' magnets make a field of less than 1 T at an atom." : `The neighbors' magnets make a field of only ${num(third, 2)} T at an atom.`}${need > 45 ? " Even the strongest steady magnets that people can build stop at about 45 T." : ""} So this push isn't a magnetic field. It's electric and only acts like one.`,
        // Try fields one after the other: for each, find by halving where a self-made order would end.
        proof: () => solve((b) => lost((m) => b * m) - Tc, 1, 1e4),
      };
      const times = Tc / T;
      return {
        question: `In ${name}, ${atom} has a moment of ${num(p)} Bohr magnetons, M at full order is ${num(M)} A/m, and the order lasts up to ${num(Tc)} K. How many times stronger is the real push between the atoms than plain magnetism could be? Let each atom feel the field of a round hole. (One Bohr magneton in 1 tesla is worth 0.672 K.)`,
        right: { value: times, why: `Plain magnetism would keep order up to ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K. The real ${num(Tc)} K is ${num(times)} times as much.` },
        wrong: [
          { value: times / 3, why: "You gave the atom the full field of M, but in a round hole only a third of it is left.", mistake: "wrong-hole", work: [`${num(p)} × ${num(3 * third)} × 0.672 = ${num(3 * T)} K`, `${num(Tc)} / ${num(3 * T)} = ${num(times / 3)}`] },
          { value: times * p, why: `You counted one Bohr magneton for the atom, but it has ${num(p)}.`, mistake: "one-part-only", work: [`${num(third)} × 0.672 = ${num(T / p)} K`, `${num(Tc)} / ${num(T / p)} = ${num(times * p)}`] },
          { value: T, why: `${num(T)} K is how far plain magnetism would get. Now compare it with the real ${num(Tc)} K.`, mistake: "stopped-early", work: [`${num(p)} × ${num(third)} × 0.672 = ${num(T)}`] },
          { value: 1, why: "It would be 1 if magnetism held the atoms in line. But if you work it out, magnetism gets only a few degrees above absolute zero.", mistake: "magnetism-holds", work: ["They're magnets, so all of the push is magnetism: 1"] },
        ],
        typed: { unit: "times", hint: "First work out up to what temperature plain magnetism would keep order. Then compare that with the real one." },
        solution: [`In a round hole, the field of the other atoms is M/3 × 1.257 millionths = ${num(third)} T.`, `It's worth ${num(p)} × ${num(third)} × 0.672 = ${num(T)} K, so that's where plain magnetism would lose against heat.`, `The order really lasts up to ${num(Tc)} K, and that temperature is proportional to the strength of the push.`, `${num(Tc)} / ${num(T)} = ${num(times)} times.`],
        sense: "The rest is the exchange effect: electric forces, together with the rule that keeps electrons with the same spin apart.",
        proof: () => { const ball = inBall(0, M); return solve((q) => lost((m) => q * ball * m) - Tc, 0.1, 1e5); },
      };
    },
  },
  {
    id: "hidden-order", name: "The magnet that was there all along", concept: true,
    spot: "Something gets magnetized, heated, knocked, cut or cooled, and you're asked what happens to its magnetism, or why.",
    teach: [
      "Picture a stadium where everybody holds up an arrow. Within a section all the arrows agree, but every section has picked its own direction, so from an airplane you can't make out any direction. A nail is like that. Each section is a domain, too small to see, and nearly as strongly magnetized as iron can be, but on the outside they cancel.",
      "So a magnet that comes near doesn't have to win over the atoms one by one. At the border between two domains, a few rows switch to the side that already points the right way, and then a few more. That takes very little. In soft iron the borders move back afterwards. In hard steel they get stuck, and you have a permanent magnet.",
      "There are two ways to spoil it. You can shake the borders loose with a hammer or some heat, and the domains go back to canceling. Or you can heat it above the Curie temperature, and then even the order within each domain is gone. When it cools, that order comes back by itself, but each domain picks its own direction again. The atoms themselves were never harmed.",
    ],
    see: {
      demo: { plot: "curie" },
      guess: "Iron on your table is at 293 K, and its Curie temperature is 1,043 K. That's 0.28 on this axis. How much of the magnetism is lined up inside each domain there: a little, about half, or nearly all? Then find 0.9 on the axis.",
      saw: "At 0.28 nearly all of it is lined up, more than 99 percent on this curve and about 98 in real iron. That's true in every nail and every iron pan. At 0.9 it's still about half. All the rest goes in the last tenth before 1.",
    },
    plan: [
      "First ask whether it's above or below the Curie temperature. Above it, atoms don't line up by themselves.",
      "Below it, every domain is fully magnetized. So ask what the domains do: do they cancel, or does one direction win?",
      "Did something move their borders, like a field, a knock or some heat? And do they move back?",
      "Never look for something that went in or came out. The atoms are always magnets.",
    ],
    say: {
      ask: "A friend says: \"This screwdriver absorbed magnetism from the magnet.\" What do you answer?",
      points: ["The atoms of the screwdriver were magnets already", "They were lined up in domains that canceled", "The magnet made the domains that point its way grow", "In hard steel the borders got stuck, and the magnet itself lost nothing"],
      model: "Nothing went from the magnet into the screwdriver, and the magnet is as strong as before. The screwdriver was full of magnetism all along, but in small domains that pointed different ways and canceled. The magnet made the ones that point its way grow. In hard steel the borders got stuck there, so one direction still has the upper hand.",
    },
    step: "Then why isn't every nail a magnet?",
    make: fromCases({
      1: [
        (r) => {
          const who = r.pick(PEOPLE), [thing, count] = r.pick([["nails", 50], ["sewing needles", 100], ["screwdrivers", 20], ["steel pins", 200], ["paper clips", 80]] as const);
          return {
            question: `${who} strokes ${count} ${thing} with the same strong magnet, one after the other. All of them become weak magnets. How strong is the magnet afterwards?`,
            right: ["As strong as before, because it gave nothing away", "It only made domains grow that were already in the steel."],
            wrong: [["Weaker, because it had to share its magnetism", "Magnetism isn't a substance you can share. Each piece had its own all along.", "something-added"], [`A little weaker for each of the ${count} pieces`, "Nothing goes over, not even a little. Otherwise the magnets in a factory would soon be used up.", "something-added"]],
            solution: [`In all of the ${thing}, the atoms are magnets, lined up in small domains that cancel.`, "The strong magnet makes the domains that point its way grow. The energy for that comes from the hand that pulls each piece off again.", "The magnet's own domains stay as they are, so it's as strong as before."],
            sense: "A magnet on a kitchen wall can hold knives for years without wearing out.",
            because: `If you weigh the magnet and the ${thing} before and after, the scale shows no difference. Nothing went from one to the other.`,
          };
        },
        (r) => {
          const [fire, hot] = r.pick([["a campfire", 900], ["the flame of a gas burner", 1000], ["a pottery kiln", 950], ["a blacksmith's fire", 1100]] as const), thing = r.pick(["an iron nail", "an iron key", "a piece of iron wire", "an iron washer"]);
          return {
            question: `${capital(thing)} lies in ${fire} until it's at ${num(hot)} °C. While it glows, you bring a magnet close on a long handle that has no iron in it. What happens?`,
            right: ["Nothing you'd notice", "Above 770 °C the atoms of iron no longer agree. What's left is a response thousands of times weaker."],
            wrong: [["It's pulled harder than when it's cold", "Heat shakes the atoms out of line. It never helps them agree.", "heat-has-aim"], ["It's pushed away", "Heat doesn't turn the atoms around. It mixes up their directions, and a mixture has no side to push with.", "heat-has-aim"]],
            solution: ["Iron is drawn to a magnet so strongly because its atoms agree by themselves within each domain.", `They only do that below the Curie temperature, 770 °C. At ${num(hot)} °C the order is gone.`, "Without order there are no domains that could grow, so the magnet has almost nothing to hold on to."],
            sense: "Blacksmiths use this. When the steel stops sticking to a magnet, they know how hot it is.",
            because: "Once it cools below 770 °C, it jumps to the magnet again. So the iron itself never changed, only its order.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["nail", "nail"], ["iron key", "iron key"], ["iron hook", "paper clip"], ["iron bolt", "iron nut"], ["sewing needle", "pin"]] as const);
          return {
            question: `The atoms in ${an(a)} are magnets, and at room temperature they're almost perfectly lined up by themselves. Why doesn't ${an(a)} from the drawer pull on ${a === b ? "another one" : an(b)}?`,
            right: ["It's divided into small domains that cancel on the outside", "Inside each domain the order is nearly perfect, but the domains point in different directions."],
            wrong: [["Its atoms only become magnets when a magnet touches them", "They're magnets all the time. A magnet only decides which domains grow.", "something-added"], ["At room temperature the heat has mixed up the atoms completely", "That takes 770 °C. At room temperature about 98 percent of the order is there, within each domain.", "heat-has-aim"]],
            solution: ["Below 770 °C the atoms of iron line up by themselves, so each small domain is almost as strongly magnetized as it can be.", "But one domain points this way and the next one that way.", "On the outside their fields cancel, and that saves the energy that a big outside field would cost."],
            sense: "The same piece jumps to a magnet right away. Something without any magnets in it wouldn't.",
            because: "Fine magnetic dust on a polished piece gathers along thin lines. Those are the borders between the domains, and you can see them under a microscope.",
          };
        },
        (r) => {
          const [thing, tool] = r.pick([["bar magnet", "a saw"], ["magnetized needle", "a pair of pliers"], ["magnetized knitting needle", "wire cutters"], ["long flat magnet", "a fine metal saw"]] as const);
          return {
            question: `You cut a ${thing} in half with ${tool}. What are the two pieces?`,
            right: ["Two shorter magnets, each with a north and a south pole", "The domains in each piece still point the same way, and where a magnetized piece ends, it has a pole."],
            wrong: [["One piece with only a north pole and one with only a south pole", "Poles aren't things that sit in the ends. A pole is where the lined-up atoms stop, and now they stop at the cut too.", "something-added"], ["Two pieces without magnetism, because the circle is broken", "Field lines of B cross a cut without any trouble, and the atoms on both sides are lined up as before.", "empty-no-field"]],
            solution: [`In a ${thing}, the domains along the whole length mostly point the same way.`, "The cut doesn't change that. It only makes two new ends.", "An end of a magnetized piece is a pole, so each half has two of them."],
            sense: "You could go on cutting down to a single atom, and it would still be a magnet with two poles.",
            because: "Think of each piece as a coil with the current on its surface. If you cut a coil in two, you have two shorter coils, and each one still has both of its ends.",
          };
        },
        (r) => {
          const [place, temp] = r.pick([["on a summer day of 30 °C", 30], ["in a cup of tea at 60 °C", 60], ["on a warm heater at 45 °C", 45], ["in a car in the sun at 50 °C", 50]] as const);
          return {
            question: `Gadolinium is a metal with a Curie temperature of about 20 °C. In a refrigerator, a piece of it sticks to a magnet. What does it do ${place}?`,
            right: ["It hardly sticks anymore, because its order is gone", `${temp} °C is above its Curie temperature. Its atoms no longer line up by themselves, and there's only a weak pull left.`],
            wrong: [["It sticks even better, because warmth stirs up its atoms", "More shaking means less order, and the pull comes from order.", "heat-has-aim"], ["It has become an ordinary metal for good", "Its atoms are still magnets. If you cool it below 20 °C, it sticks again.", "something-added"]],
            solution: ["Every ferromagnet has its own Curie temperature. For iron it's 770 °C, for gadolinium about 20 °C.", `${temp} °C is above that, so the order that the atoms make by themselves is gone.`, "A magnet still lines up a small share of them, so there's a weak pull left."],
            sense: "Iron does the same thing. You just have to heat it until it glows.",
            because: "Put it back in the refrigerator and it sticks as before. What comes and goes with the temperature is the order, not the atoms.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, way] = r.pick([["A steel magnet", "in a very hot oven"], ["An iron horseshoe magnet", "in a blacksmith's fire"], ["A steel compass needle", "over a gas flame"], ["The steel magnet from an old telephone", "in a kiln"]] as const), hot = r.pick([800, 850, 900]);
          return {
            question: `${thing} is heated to ${hot} °C ${way}. Then it cools slowly, far from other magnets and shielded from the Earth's field. What do you have in the end?`,
            right: ["A piece of steel whose magnetized domains cancel", "Below 770 °C the atoms agree again, so every domain is fully magnetized. But nothing tells the domains which direction to choose."],
            wrong: [["The same magnet as before, because the order comes back", "The order within each domain does come back, but the shared direction of all the domains doesn't.", "heat-has-aim"], ["A piece of steel whose atoms are no longer magnets", "Every atom still has its spinning electrons. Heat only mixed up their directions.", "something-added"]],
            solution: [`At ${hot} °C the steel is above 770 °C, so all the order is gone.`, "As it cools through 770 °C, the atoms start to agree again, first here, then there, and each group settles on its own direction.", "So every domain is magnetized as strongly as before, but the domains cancel, and there's hardly any field outside."],
            sense: "If you bring a strong magnet near it afterwards, it becomes a magnet again. Nothing was lost for good.",
            because: "For the old direction to come back, something in the steel would have to remember it. But above the Curie temperature, every trace of a direction gets shaken away.",
          };
        },
        (r) => {
          const metal = r.pick([["nickel", 355, "a candle"], ["nickel", 355, "a small gas flame"], ["gadolinium", 20, "a cup of hot water"]] as const);
          return {
            question: `A small piece of ${metal[0]} hangs on a thin wire like a pendulum, and a magnet holds it off to one side. Now you put ${metal[2]} just under it. (${capital(metal[0])} loses its order at about ${metal[1]} °C, and the room is colder than that.) What do you see?`,
            right: ["It drops away and gets caught again, over and over", `Above ${metal[1]} °C the magnet can't hold it. Away from the heat it cools, and its atoms line up again.`],
            wrong: [["It drops away once and then hangs straight down for good", "Its atoms aren't ruined. As soon as it's cooler they agree again, and the magnet can catch it.", "something-added"], ["The magnet holds it more firmly the hotter it gets", "Heat breaks up the order that the magnet needs. The pull gets weaker, and near the Curie temperature it collapses.", "heat-has-aim"]],
            solution: [`Below ${metal[1]} °C the metal is ferromagnetic, and the magnet holds it.`, "The heat brings it above that temperature. The order is gone, the pull collapses, and it swings away.", "Out there it cools below the Curie temperature and the order comes back, so when it swings close, the magnet catches it again."],
            sense: "People have built little motors that run on exactly this. Heat goes in and motion comes out.",
            because: "The metal can cross its Curie temperature in both directions. Heat breaks the order and cooling lets it form again, so this can go on for as long as the heat lasts.",
          };
        },
        (r) => {
          const [soft, hard] = r.pick([["The soft iron core in a doorbell", "a steel screwdriver"], ["The soft iron core of a relay", "the steel needle of a compass"], ["The soft iron core of a scrapyard magnet", "a magnetized steel file"], ["The soft iron core in a school kit", "a steel knitting needle"]] as const);
          return {
            question: `${soft} lets go as soon as the current is off. But ${hard} that has been in a strong coil stays a magnet. What's the difference between the two?`,
            right: ["In hard steel, the borders of the domains get stuck", "Both were full of magnetized domains all along. In soft iron the borders between them move back freely, and the domains cancel again."],
            wrong: [["The hard steel absorbed more magnetism from the coil", "Neither one absorbed anything. The coil only moved the borders of domains that were already there.", "something-added"], ["The atoms of soft iron are magnets only while a current flows", "They're always magnets. Without a current, their domains go back to canceling.", "no-wire-nothing"]],
            solution: ["In both materials, the coil makes the domains that point its way grow.", "In pure soft iron the borders slide easily. When the current is off they slide back, and the domains cancel again.", "Hard steel is full of small obstacles. The borders get caught on them, and the domains stay mostly as the coil left them."],
            sense: "So a doorbell needs soft iron and a compass needs hard steel. Swap them, and neither one works.",
            because: "If you hit the magnetized steel hard a few times, it loses much of its strength, because the knocks free the borders. Soft iron doesn't need any knocks.",
          };
        },
        (r) => {
          const field = r.pick(["a coil that makes a thousandth of a tesla", "the weak field of a coil, a thousandth of a tesla"]), salt = r.pick(["a crystal of copper sulfate", "a paramagnetic salt", "a piece of a manganese salt"]);
          return {
            question: `In ${field}, a closed ring of soft iron gets magnetized to more than half of its maximum. In ${salt}, the same field lines up less than a hundred-thousandth. Both have atoms that are small magnets. Why is it so easy with iron?`,
            right: ["The iron's atoms were lined up already, domain by domain", "Only the borders between the domains had to move. The field didn't have to beat the heat atom by atom, because the push between neighbors had already done that."],
            wrong: [["The atoms of iron are magnets a hundred thousand times stronger", "An iron atom has about two Bohr magnetons, and an atom in the salt has from one to about six. That's no great difference.", "something-added"], ["Magnetism between the iron atoms is so strong that it takes over", "The magnetic push between the atoms is far too weak for that. What holds them in line is electric.", "magnetism-holds"]],
            solution: ["In the salt, every atom is on its own. The field has to line them up against the heat, and at room temperature heat wins by far.", "In iron the neighbors hold each other in line. Within a domain, the order is nearly perfect before you switch on the coil.", "So the coil only has to move the borders between the domains. In soft iron that takes hardly any field."],
            sense: "It's like the difference between turning every leaf on a tree and opening a door.",
            because: "If you heat the iron above 770 °C, where the domains are gone, it responds thousands of times more weakly. So it was the domains that made it easy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, use] = r.pick([["a steel screwdriver", "to pick up a screw"], ["a pair of steel scissors", "to pick up a pin"], ["a steel sewing needle", "for a compass"]] as const);
          return {
            question: `${who} strokes ${thing} several times with a magnet, always in the same direction, ${use}. Why always in the same direction?`,
            right: ["So that the same domains grow with each stroke", "Each stroke pushes their borders a little farther. Going back and forth would push them one way and then the other."],
            wrong: [["So that more magnetism flows into the steel", "Nothing flows in. The steel had all its magnetism before the first stroke.", "something-added"], ["So that the rubbing warms the atoms into line", "Warmth shakes the atoms and can only disturb their order. It has no direction.", "heat-has-aim"]],
            solution: ["The steel is full of domains that cancel. The end of the magnet makes the ones that point along its field grow.", "In hard steel the borders move in small jumps from obstacle to obstacle, and then stay there.", "Each stroke in the same direction brings more of them over. A stroke backward would undo some of that."],
            sense: "After twenty strokes or so there's hardly any gain, because by then the borders are as far as this magnet can push them.",
            because: "If you then stroke it in the other direction, it first gets weaker and then becomes a magnet with its poles switched.",
          };
        },
      ],
      3: [
        (r) => {
          const hot = r.pick([150, 160, 180, 200]), who = r.pick(PEOPLE);
          return {
            question: `${who} heats a neodymium magnet to ${hot} °C, which is well below its Curie temperature of about 310 °C, and lets it cool. Now it's much weaker. What happened?`,
            right: ["Some domains came loose and turned against the others", "Heat loosened what held them in place. The order within each domain mostly stayed, and only the balance between the domains changed."],
            wrong: [["The atoms lost their order and never got it back", `At ${hot} °C most of the atoms in a domain still agree. That order ends only at about 310 °C, and it comes back by itself anyway.`, "heat-has-aim"], ["Some of the magnetism left the metal along with the heat", "Magnetism isn't a substance that could leave. Every domain is as strongly magnetized as before.", "something-added"]],
            solution: [`${hot} °C is below 310 °C, so inside each domain most of the order is still there.`, "But a magnet works only because its domains are held in a state where one direction wins.", "Heat loosens that hold. Here and there a domain flips over, because that makes the field outside smaller and saves energy.", "After cooling, the domains are fully magnetized again, but now some of them point against the others."],
            sense: "This is why magnet makers list a maximum working temperature far below the Curie temperature. For simple neodymium magnets it's about 80 °C.",
            because: "If you put it in a strong coil, without heating it again, it gets its old strength back. So neither its atoms nor their order were damaged.",
          };
        },
        (r) => {
          const [where, what] = r.pick([["On the floor of an ocean", "stripes of old lava"], ["On the slope of a volcano", "layers of old lava"], ["In an old river valley", "sheets of basalt, one on top of the other"]] as const);
          return {
            question: `${where} there are ${what}. Lava contains magnetite, which becomes ordered below 585 °C, and this lava cooled in the Earth's field. Some of these rocks are magnetized along today's field, and others exactly against it. What does that tell us?`,
            right: ["When those others cooled, the Earth's field pointed the other way", "As they cool, the domains take on the direction of the field at that moment, and later they're stuck."],
            wrong: [["Heat had turned their magnetism around before they cooled", "Heat mixes up directions and never chooses one. The choice came from the field outside.", "heat-has-aim"], ["Today's field has slowly turned them around since then", "A weak field can't move borders that are stuck in cold rock. And if it could, it would turn them along itself, not against.", "lost-direction"]],
            solution: ["Hot lava is above the Curie temperature of magnetite, so it holds no direction at all.", "As it cools through 585 °C, the atoms fall into order, and at that moment even a weak field is enough to tip the choice its way.", "In the cold rock, the direction is stuck for millions of years.", "So each layer has kept the direction the Earth's field had when that layer cooled."],
            sense: "The Earth's field has flipped hundreds of times. The last time was about 780,000 years ago.",
            because: "Rocks of the same age from all over the world agree with one another. If each one had flipped by chance, they wouldn't.",
          };
        },
        (r) => {
          const metal = r.pick([["iron", 770], ["nickel", 355], ["cobalt", 1115]] as const);
          return {
            question: `${capital(an(metal[0]))} rod gets the same amount of heat every second, and a thermometer shows how fast it warms up. As it gets close to ${num(metal[1])} °C, it warms more and more slowly. Just above that temperature, it suddenly warms faster again. Why?`,
            right: [`Up to ${num(metal[1])} °C, part of the heat breaks up the magnetic order`, "Order has less energy than disorder, so breaking it up costs energy, and most of that cost comes near the Curie temperature. Above it, there's almost no order left to break."],
            wrong: [[`Up to ${num(metal[1])} °C, part of the heat turns the magnetism around`, "Heat doesn't turn the magnetism around. It breaks up the agreement of the atoms, and above that temperature there's almost none left to break.", "heat-has-aim"], ["The magnetism leaves the rod and takes heat along with it", "Nothing leaves the rod. The heat stays in it, as the energy of spins that no longer agree.", "something-added"]],
            solution: ["Atoms that agree have less energy than atoms that don't, so breaking up the order costs energy.", "Far below the Curie temperature, the order hardly changes with each degree. Close to it, the order drops steeply, so each degree costs much more heat.", `Above ${num(metal[1])} °C the order is gone. From here on nearly all the heat goes into warming, so the thermometer rises faster.`],
            sense: "So you can find the Curie temperature with a heater and a thermometer, without any magnet.",
            because: "When it cools, the same thing happens in reverse. Near that temperature the rod gives off extra heat, and for a while it cools more slowly.",
          };
        },
        (r) => {
          const metal = r.pick([["nickel", "0.1", 627], ["iron", "1", 1043], ["cobalt", "0.7", 1388]] as const);
          return {
            question: `The atoms of ${metal[0]} feel each other's magnetic fields. If you calculate it, this alone could keep them in line only up to about ${metal[1]} K. In fact ${metal[0]} stays in order up to ${num(metal[2])} K. What must we conclude?`,
            right: ["Something much stronger than magnetism holds the atoms in line", "It's the exchange effect: electrons with the same spin stay apart, and that saves electric energy."],
            wrong: [["The magnetic fields between atoms are much stronger than we calculate", "They follow from the moments of the atoms and the distances between them, and we know both well. There's no room for an error of a thousand times.", "magnetism-holds"], ["The metal's own heat helps to line them up", "Heat only disturbs order. It's what the push between the atoms has to win against.", "heat-has-aim"]],
            solution: ["We know the moment of each atom and the distance between atoms, so we can calculate the magnetic push.", `Above ${metal[1]} K it would lose against heat.`, `The order lasts up to ${num(metal[2])} K, so the real push has to be stronger by a factor of a thousand or more.`, "Only electric forces are that strong between atoms. Together with the rule that keeps equal spins apart, they make neighbors agree."],
            sense: "So magnetism isn't what makes a magnet. It's just the part we notice from outside.",
            because: "If magnetism did it, gadolinium would beat them all, because its atoms are more than three times as strong magnets as those of iron. In fact it loses its order at only 20 °C, long before iron, nickel and cobalt.",
          };
        },
        (r) => {
          const [first, second] = r.pick([["north", "south"], ["east", "west"], ["left", "right"]] as const);
          return {
            question: `A tiny grain of iron, so small that it's a single domain, is heated above 770 °C and cooled again, with no field around. This is done many times. How does it end up magnetized?`.replace("many times", r.pick(["many times", "a hundred times", "a thousand times"])),
            right: [`Fully each time, but as often to the ${first} as to the ${second}`, "Below 770 °C the neighbors make each other agree, but chance decides which direction they agree on."],
            wrong: [[`Fully each time, and to the ${first}, as it was at the beginning`, "Above 770 °C every trace of the old direction gets shaken away, so nothing is left that could remember it.", "heat-has-aim"], ["Not at all, because no field tells it which way to point", "It doesn't need a field. A few atoms that agree by chance pull all the others along.", "no-wire-nothing"]],
            solution: ["Above the Curie temperature there's no order, so nothing remembers the old direction.", "As it cools, the state without order can't last. The smallest group that agrees by chance draws in its neighbors.", "So the grain ends up fully magnetized. No direction is better than its opposite, so both come up equally often."],
            sense: "It's like a coin that you stand on its edge. It will fall over sooner or later, but you can't say to which side.",
            because: `The curve and the line in the lesson look the same when you swap ${first} and ${second}, so they can't prefer one over the other.`,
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
        { value: 1.075, why: "That's the field at the flat end, where there's rod on only one side of you. Inside a long rod, both halves count.", mistake: "one-part-only", work: ["2.15 / 2 = 1.075 T"] },
        { value: 0, why: "There's no wire and no battery, but every atom carries a tiny current, and at the surface of the rod those are left over.", mistake: "no-wire-nothing", work: ["No current in a wire, so no field"] },
      ],
      solution: ["M = 1,710,000 A/m means that the atoms leave a current of 1,710,000 A around each meter of the rod.", "So the rod is a long coil with 1,710,000 ampere-turns on each meter.", "In a long coil, B is that number times 1.257 millionths: 1.71 × 1.257 = 2.15 T. The million and the millionth cancel."],
      sense: "This is the most that iron's own atoms can do at room temperature. That's why it's hard to push electromagnets with iron much beyond 2 teslas.",
    },
    // Now let the magnetization be uneven. In a block it points upward everywhere, but it is strong on the left side and weaker on the right.
    "68jgaz": {
      idea: "leftover-current", level: 1, options: [{ mistake: "always-cancel" }, null, { mistake: "lost-direction", work: ["M is strong on the left and weak on the right.", "So something flows from left to right and out."] }],
      solution: ["Look at the wall between two neighbors. There, the left atom's current runs one way and the right atom's current runs the other way.", "If both were equally strong, nothing would be left. Here the left one is a little stronger, so a little is left over.", "This happens at every wall, so there's a current through the inside. Through each square meter, it's how much M changes for each meter sideways."],
      sense: "In the extreme case, M drops to zero all at once. Then all of the current is left, and that's the surface current of a magnet.",
    },
    // A ring of iron has a coil wound all the way around it. A second ring, of wood, has the same coil and the same current.
    glyh84: {
      idea: "h-bookkeeping", level: 2, options: [{ mistake: "h-is-b", work: ["Iron makes the field stronger.", "H and B are both the field, so both are larger."] }, { mistake: "h-is-b" }, null],
      solution: ["Go once around inside each ring and add up H. You get the ampere-turns of the coil, which are the same for both rings, so H is the same.", "B comes from the coil and the atoms together: B = (H + M)/(ε₀ c²).", "In wood M is practically zero. In iron the atoms line up, and M can be thousands of times as large as H, so B is much larger there."],
      sense: "The current is the same in both coils, and in a ring like this H depends only on the current and the coil. It can't know what's inside.",
    },
    // A transformer core of 0.01 cubic meters has a nearly square loop.
    "1tpyub5": {
      idea: "loop-area", level: 2,
      typed: [
        { value: 37.5, why: "You measured the loop from its middle, 50 wide and 1.5 high. That's only a quarter of it.", mistake: "half-loop", work: ["50 × 1.5 = 75 J", "75 × 0.01 × 50 = 37.5 W"] },
        { value: 75, why: "You took one side in full but the other only from the middle, and that's half of the loop.", mistake: "half-loop", work: ["100 × 1.5 = 150 J", "150 × 0.01 × 50 = 75 W"] },
        { value: 3, why: "3 J is the heat of one trip, and there are 50 trips every second.", mistake: "stopped-early", work: ["100 × 3 × 0.01 = 3"] },
        { value: 300, why: "300 J is the heat of one trip in a whole cubic meter. You still need the volume and the 50 trips.", mistake: "stopped-early", work: ["100 × 3 = 300"] },
        { value: 15000, why: "That would be for a whole cubic meter of iron. This core has a hundredth of that.", mistake: "one-part-only", work: ["300 × 50 = 15,000 W"] },
      ],
      solution: ["The loop is 100 A/m wide, from −50 to +50, and 3 T high, from −1.5 to +1.5.", "Its area is 100 × 3 = 300 J in each cubic meter on each trip.", "In 0.01 cubic meters, that's 3 J on each trip.", "50 trips a second make 3 × 50 = 150 J each second, which is 150 W."],
      sense: "The core weighs about 77 kg, and 150 W is a little more than the heat a person gives off at rest. It can get rid of that through its surface.",
    },
    // You want 1 tesla in a gap of 0.02 m. Neglect the iron.
    vfoy11: {
      idea: "once-around", level: 1,
      typed: [
        { value: 796000, why: "That's H in the gap, the ampere-turns for a whole meter of air. This gap is only 0.02 m wide.", mistake: "stopped-early", work: ["1 / 0.000001257 = 796,000"] },
        { value: 15920000, why: "You put the gap in as 20 mm. H counts amperes on each meter, so use 0.02 m.", mistake: "unit-slipped", work: ["796,000 × 20 = 15,920,000"] },
        { value: 39800000, why: "You divided by the width. But a wider gap needs more ampere-turns, not fewer.", mistake: "upside-down", work: ["796,000 / 0.02 = 39,800,000"] },
        { value: 0.0159, why: "You used 1.257 for the constant. It's 1.257 millionths, so the answer is a million times larger.", mistake: "unit-slipped", work: ["0.02 / 1.257 = 0.0159"] },
      ],
      solution: ["Once around, H adds up to N I. The iron takes almost nothing, so all of it goes to the gap: N I = H₂ l₂.", "There's only air in the gap, so H₂ = 1 / 0.000001257 = 796,000 A/m.", "The gap is 0.02 m wide: 796,000 × 0.02 = 15,920, so about 15,900 ampere-turns."],
      sense: "With 10 amperes that's 1,590 turns, a coil about as big as a cake. A lot of laboratories have magnets like that.",
    },
    // Now switch the current off, so that N I is zero. The iron remembers, and there is still some B across the gap.
    "6k74nf": {
      idea: "once-around", level: 3, options: [{ mistake: "no-wire-nothing", work: ["N I = 0, so H = 0 everywhere"] }, { mistake: "h-is-b", work: ["B points forward in the iron, so H does too."] }, null],
      solution: ["The rule still holds without a current: H₁ l₁ + H₂ l₂ = N I = 0.", "There's only air in the gap, so H₂ = ε₀ c² B. There is some B, so H₂ isn't zero, and it points along B.", "The two parts have to cancel, so H₁ in the iron has to be negative. It points backward, against B."],
      sense: "It's much smaller than H in the gap, because the iron is long and the gap is short. But in soft iron, even a small backward H is enough to undo the magnet.",
    },
    // Nickel loses its order at 627 K. In this simple picture its response M/H at 647 K comes out as 12 thousandths.
    oxk7ao: {
      idea: "feeds-itself", level: 1,
      typed: [
        { value: 10.98, why: "You used the whole temperature, as in Curie's law for a salt. Here the atoms help each other, and only the distance above 627 K counts.", mistake: "wrong-zero", work: ["12 × 647 / 707 = 10.98"] },
        { value: 48, why: "You turned the rule upside down. Farther above the Curie temperature, the response gets smaller.", mistake: "upside-down", work: ["12 × 80 / 20 = 48"] },
        { value: 4, why: "60 degrees is the step between the two measurements. What counts is that 707 K is 80 degrees above 627 K.", mistake: "wrong-zero", work: ["707 − 647 = 60", "12 × 20 / 60 = 4"] },
        { value: 80, why: "80 degrees is how far 707 K is above the Curie temperature. Compare it with the 20 degrees from before.", mistake: "stopped-early", work: ["707 − 627 = 80"] },
      ],
      solution: ["Above the Curie temperature, the response goes as 1/(T − T_c).", "647 K is 20 degrees above 627 K, and 707 K is 80 degrees above it, which is 4 times as far.", "So the response is a quarter: 12 / 4 = 3 thousandths."],
      sense: "It drops fast, even though the temperature itself went up by less than a tenth. Close to T_c the atoms help each other a lot, and that help fades quickly.",
    },
    // You heat a magnet until it glows bright orange.
    h25nac: {
      idea: "hidden-order", level: 1, options: [{ mistake: "heat-has-aim" }, null, { mistake: "heat-has-aim" }],
      solution: ["Heat shakes the atoms. The hotter it is, the harder it is for them to agree.", "Iron that glows bright orange is far above 770 °C, its Curie temperature, so the order is completely gone.", "As it cools, the atoms agree again, domain by domain. But the domains don't agree on one direction, so there's hardly any magnet left."],
      sense: "If you shake a box of neatly sorted matches, they never end up neater, and they never all end up turned around.",
    },
    // A magnetized rod is sawn straight through, and the two pieces are held a hair's breadth apart.
    "1eyxrbv": {
      idea: "hole-and-push", level: 1, options: [{ mistake: "empty-no-field" }, { mistake: "wrong-hole", work: ["In a hole a third is left."] }, null],
      solution: ["Field lines of B never end, so whatever comes up to the cut on one side has to go across it.", "The crack is flat and narrow, so the lines have no room to spread out to the sides, and all of them cross.", "So B in the crack is the same as in the iron next to it. (H is different. It's much larger in the crack, because there's no M there.)"],
      sense: "If you pull the pieces far apart, the lines do spread out, and the field between them gets weak.",
    },
    // Could the neighbors talk by plain magnetic forces, with λ = ⅓?
    "1myf44b": {
      idea: "hole-and-push", level: 2,
      typed: [
        { value: 0.491, why: "That's for one Bohr magneton, but an iron atom has 2.2 of them.", mistake: "one-part-only", work: ["0.73 × 0.672 = 0.491 K"] },
        { value: 1.606, why: "That's the atom's moment times the field. You still have to multiply by 0.672 K, which is what each Bohr magneton in 1 tesla is worth.", mistake: "stopped-early", work: ["2.2 × 0.73 = 1.606"] },
        { value: 2.39, why: "You divided by 0.672. It says how many kelvins one Bohr magneton in 1 tesla is worth, so you have to multiply by it.", mistake: "upside-down", work: ["2.2 × 0.73 / 0.672 = 2.39"] },
        { value: 3.24, why: "You gave the atom the full field of a flat crack. Where an atom sits, a third is right, and the 0.73 tesla already includes it.", mistake: "wrong-hole", work: ["3 × 0.73 = 2.19 T", "2.2 × 2.19 × 0.672 = 3.24 K"] },
        { value: 1043, why: "That's iron's real Curie temperature. The question is how far plain magnetism alone would get.", mistake: "magnetism-holds", work: ["770 °C is 1,043 K."] },
      ],
      solution: ["The order lasts until the heat is worth as much as the push that one atom feels at full order.", "The push: 2.2 Bohr magnetons in a field of 0.73 tesla make 2.2 × 0.73 = 1.606.", "Each Bohr magneton in 1 tesla is worth 0.672 K: 1.606 × 0.672 = 1.08 K."],
      sense: "Iron stays in order up to 1,043 K, about a thousand times that. So something else holds the atoms in line, and it's electric.",
    },
    // What changes when you magnetize a nail?
    uvuld1: {
      idea: "hidden-order", level: 1, options: [null, { mistake: "something-added" }, { mistake: "something-added" }],
      solution: ["At room temperature, the atoms of a nail are already nearly all lined up, within small domains.", "These domains point in different directions, so on the outside they cancel, and the nail doesn't seem to be magnetic.", "A magnet makes the domains that point its way grow, and it turns others. Nothing goes in. The domains just stop canceling."],
      sense: "That's why it takes so little. A weak magnet does in a moment what would be hopeless if every atom had to be lined up against the heat.",
    },
  },
};
