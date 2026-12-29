/** Using magnets: the turning rod, counting spins, messengers between atoms, the price of order, stripes, easy lines, and the right material for a job. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, HBAR, num as plain, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "must-be-pushed", habit: "cause", name: "Looked for something that pushes",
    thinking: "For something to start turning, something has to push it, like a hand, a field or maybe heat. In daily life that's nearly always how it goes, because a door doesn't swing unless a hand or a draft moves it.",
    why: [
      "Sit on a swivel chair with a spinning bicycle wheel in your hands and flip the wheel over. The chair starts to turn, even though nobody outside touched you. Whatever the wheel lost, you got.",
      "In the iron rod, the field can't be doing it. A field twists a compass needle only until the needle lines up with it, and the rod hangs along the field from the start. Heat can't do it either, because it has no direction and couldn't choose between left and right.",
    ],
    fix: "Add up the angular momentum of all the parts before, because the total has to be the same afterward. If one part has flipped, the others must make up for it.",
    always: "With no twist from outside, the total stays the same. Ask who gave some up.",
  },
  {
    id: "only-to-zero", habit: "change", name: "Stopped counting at zero",
    thinking: "It had a certain amount and that amount flipped, so it seems the change must be that same amount. It's easy to miss that flipping goes down to zero first and then just as far on the other side.",
    why: [
      "Say you owe a friend 10 dollars, and after a good day your friend owes you 10. You're 20 dollars better off, because the first 10 only got you to zero.",
      "It's the same with any arrow you flip. Going from +5 to −5 is a change of 10. And when an atom leaves one side and joins the other, it counts twice too, because it's missing here and added there.",
    ],
    fix: "Write down the amount before and the amount after, each with its sign, and then take the difference.",
    always: "Flipping something changes it by twice its size.",
  },
  {
    id: "spin-is-orbit", habit: "names", name: "Took spin for circling",
    thinking: "A charge running around in a circle is a magnet, and its ratio of magnetism to angular momentum is e/(2m). So it seems natural that the electron's own spin should follow the same rule.",
    why: [
      "It seemed so natural that Einstein and de Haas thought they had measured it in 1915. But when others repeated the experiment more carefully, they kept getting about twice that.",
      "Spin isn't a little ball running around in a circle. For the same angular momentum it makes twice the magnetism, so its ratio is e/m. Iron's magnetism is almost all spin, and that's why the rod turns only half as fast as it would with circling electrons.",
    ],
    fix: "First ask where the magnetism comes from. For spin use e/m, and for circling use e/(2m). In iron it's spin.",
    always: "Spin counts double: e/m, not e/(2m).",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is correct, and you do need it. But it comes from the middle of the calculation, and after all that work it's easy to take it for the answer.",
    why: [
      "Try saying in words what your number is. “The magnetic moment of one atom” isn't yet “how many electrons”, and “the square of the order” isn't yet “the order”.",
      "It can make a big difference. If the square of a fraction is 3 percent, the fraction itself is 17 percent, because 0.17 × 0.17 is 0.03.",
    ],
    fix: "Before you answer, say what your number is and give its unit. Then compare that with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then something got switched around: you multiplied where you should divide, put a number in the wrong place, or lost a factor. That happens easily with formulas.",
    why: [
      "Imagine one number getting much larger and ask what should happen. If each electron were a stronger magnet, you'd need fewer of them to make the same iron. So if your formula says you need more, it's upside down.",
      "Or try a case you already know. Iron has to come out at 2.2 lined-up electrons for each atom, so if you get 0.45, you've turned the fraction over.",
    ],
    fix: "Before you trust a formula, ask in words whether more of this should give more or less of that.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "power-slip", habit: "units", name: "Let a unit or a power of ten slip",
    thinking: "Your method is right. But atoms come with huge and tiny powers of ten, and widths come in micrometers and millimeters, so it's easy to lose one along the way.",
    why: [
      "The size of the answer usually gives it away. An atom of these metals has between about half and ten lined-up electrons, so if you get 600 or 0.006, you've lost a power of ten somewhere.",
      "Stripes in iron are a few micrometers wide, which is thinner than a hair. If yours come out as wide as your hand or smaller than an atom, look for the place where millimeters met micrometers.",
    ],
    fix: "Do the powers of ten on a line of their own, away from the other digits, and convert all lengths to one unit before you start.",
    always: "Powers of ten on their own line, all lengths in one unit.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, so you worked with that. But something quieter belongs in the calculation too, like a cost that goes with a gain, a second group of atoms, or a number in the rule.",
    why: [
      "If a store buys something for 90 dollars and sells it for 100, it hasn't earned 100, and it hasn't lost 90 either. You need both numbers to see what happened.",
      "Magnets are full of bargains like that. Lining up saves electric energy but costs energy of motion, and splitting into stripes saves field energy but costs walls. If only one side counted, every metal would be a magnet and every stripe would be as thin as an atom.",
    ],
    fix: "Before you calculate, write down everything you gain and everything you pay.",
    always: "Every gain comes with a cost, so write down both.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows as if they all agreed",
    thinking: "Each of these small magnets has its full strength, so you counted all of it. That would be right if every one of them pointed the same way.",
    why: [
      "If five people pull a rope to the left and five pull just as hard to the right, the rope doesn't move. In magnetite, two groups of five electrons oppose each other in just that way.",
      "Spins that lean are somewhere in between. At 45° to the direction you're measuring, a spin contributes 71 percent of itself, and at 90° it contributes nothing.",
    ],
    fix: "Draw the arrows. The ones pointing against your direction count as minus, and for the ones that lean, only the part along your direction counts. That's the cosine.",
    always: "Spins are arrows, so always ask which way each one points.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost count of the flips",
    thinking: "You read “opposite” once and stopped there, or flipped the arrow one time too many or too few. In a chain of neighbors every step counts, and it's easy to lose one.",
    why: [
      "Try it with coins. Put down heads. The next coin has to be the opposite, so it's tails, and the one after that has to be the opposite again, so it's heads. Two opposites bring you back to where you started.",
      "So all you need to know is whether the number of flips is even or odd. Even gives the same way, and odd gives the other way.",
    ],
    fix: "Go from atom to atom and write down up or down for each one, instead of trying to see the end right away.",
    always: "The opposite of the opposite is the same. Count the flips.",
  },
  {
    id: "must-touch", habit: "everyday", name: "Thought only touching things affect each other",
    thinking: "To push something you usually have to touch it, like a hand on a door or a bat on a ball. The electrons that make iron magnetic sit deep in their atoms and hardly touch the next one, so it seems the neighbors can't know about each other.",
    why: [
      "But two people who never meet can still agree on something, if a third one goes back and forth between them and passes on what each one says.",
      "A metal has messengers like that: electrons that wander freely from atom to atom. In an oxide the message goes through the oxygen atom between two metal atoms. And we know it arrives, because without it a little warmth would be enough to wipe out the order in iron.",
    ],
    fix: "Ask what's in between the two, and whether it could carry a message.",
    always: "Atoms that don't touch can still talk. Look for the messenger.",
  },
  {
    id: "many-help", habit: "scaling", name: "Thought many could do what a few can't",
    thinking: "A big crowd can often do what a few people can't, and magnets are all about atoms helping each other. So it seems that if you flip enough spins at once, it has to pay off.",
    why: [
      "Every electron you flip has to come from deeper down in one pile and go higher up on the other. If you flip ten times as many, each one also has to be lifted ten times as far, so the cost is a hundred times as large.",
      "The gain is a hundred times as large too, but no more than that. If you get back 0.8 dollars for each dollar you pay, that's true for one spin and for a billion. You can't make up a loss on every sale by selling more.",
    ],
    fix: "Compare the gain and the cost for the same number of electrons. If both grow with the same power, their ratio never changes.",
    always: "If you lose on each one, you can't win by doing more.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow in proportion",
    thinking: "Twice as much of one thing gives twice as much of the other. That works for prices and for distances at a steady speed, and so often elsewhere that you come to expect it.",
    why: [
      "Think of tiling a square room. If it's twice as long on each side, you need four times the tiles. And going the other way, four times the tiles only get you a room twice as wide.",
      "Magnets are full of squares and roots. With 83 percent of the order left, only 69 percent of the energy is left, because the energy goes as the square. And a slab four times as thick has stripes only twice as wide.",
    ],
    fix: "Before you scale anything, look for the power in the rule. Is it a square or a square root?",
    always: "Ask which power it goes with before you double anything.",
  },
  {
    id: "atoms-changed", habit: "cause", name: "Thought the atoms themselves had changed",
    thinking: "When something behaves differently than before, it's natural to think it's made of something different now. Maybe its atoms got broken or packed more tightly, or something was put in or knocked out.",
    why: [
      "A hammer bends the crystal and a fire shakes it, but neither one can take an iron atom apart. You can forge a piece of iron a hundred times, and it still has the same atoms with the same spinning electrons.",
      "Think of people marching in step who then fall out of step. Nobody got hurt and nobody went home. They've only stopped agreeing, and that can be brought back.",
    ],
    fix: "Leave the atoms alone and ask what happened to their arrangement: the domains, and the walls between them.",
    always: "The atoms stay the same. What changes is the order and the walls.",
  },
  {
    id: "order-is-magnet", habit: "names", name: "Took order inside for a magnet outside",
    thinking: "Lined-up spins are what makes a magnet. So if the spins in a piece of iron are in order, it seems the piece should be a magnet you can use.",
    why: [
      "But look at an ordinary nail. Inside each of its domains the spins are in nearly perfect order, and yet it won't pick up a pin, because the domains point different ways and cancel.",
      "Order between neighbors comes by itself, since neighbors push each other into line. But nothing makes the whole piece choose one direction. Something from outside has to do that.",
    ],
    fix: "Ask two questions. Are the spins in order inside each domain? And do the domains agree with each other?",
    always: "Order inside each domain isn't enough. The domains have to agree.",
  },
  {
    id: "soft-and-hard", habit: "names", name: "Mixed up the two jobs of a magnet",
    thinking: "It sounds sensible that iron is iron, or that the strongest magnet is the best one for any job. But magnets have two opposite jobs. Some have to follow every change, and others have to resist every change.",
    why: [
      "A transformer flips its iron 100 times or more every second, and a material that resisted would waste energy each time and get hot. But a refrigerator magnet that gave in to every small field would soon fall off the door.",
      "The two are very far apart. A good core gives in at a few amperes per meter, while a good permanent magnet can hold out against a million.",
    ],
    fix: "Ask whether the material has to follow or to stay. To follow, it needs walls that slide. To stay, it needs no walls, or none that can move.",
    always: "Must it follow or must it stay? Soft follows, hard stays.",
  },
  {
    id: "forgot-whirls", habit: "part", name: "Forgot that iron conducts",
    thinking: "You chose the material for its magnetism, and there iron is hard to beat. But iron is also a metal, so currents can run in it. That's easy to forget, because in a steady field it doesn't matter.",
    why: [
      "A changing field drives whirling currents in any piece of metal. That's what heats the pot on an induction stove, but in a core it's just waste.",
      "The faster the field changes, the stronger these currents get. At 50 cycles a second, building the core from thin sheets is enough to hold them down. At 100,000 cycles a second you need something that hardly conducts at all, like a ferrite.",
    ],
    fix: "Ask how fast the field changes. The faster it is, the more it matters that the core is a poor conductor.",
    always: "If the field is fast, first ask whether the core conducts.",
  },
];

/** Four digits, as many as the key has: with three, a result that is used again on the next line would no longer give what is written there. */
const num = (x: number, digits = 4): string => {
  const exact = Number.isInteger(x) || Math.abs(round(x, 4) - x) < 1e-10 * Math.abs(x), shown = round(x, exact ? 12 : digits);
  return Math.abs(shown) >= 1e-4 && Math.abs(shown) < 1e-3 ? String(shown).replace("-", "−") : plain(shown, digits);
};
/** Always with a power of ten, as the lesson writes the numbers of atoms: 5.1 × 10⁵. */
const sci = (x: number, digits = 4): string => { const p = Math.floor(Math.log10(Math.abs(x)) + 1e-9), front = round(x / 10 ** p, digits); return `${front} × 10${raised(p)}`; };

/** The electron's charge divided by its mass: magnetism for each unit of turning momentum, for spin. */
const EM = 1.76e11;
/** One electron as a magnet, in A·m², as the lesson rounds it. */
const ONE = 9.3e-24;
/** Turning momentum handed over when a magnet of this strength is reversed: count its electrons, each of which changes by one ħ. */
const byCounting = (strength: number) => (strength / 9.274e-24) * HBAR;
/** Share still lined up at t times the Curie temperature: where tanh(m/t) = m. */
const order = (t: number) => solve((m) => m - Math.tanh(m / t), 1e-4, 1);

const ideas: Idea[] = [
  {
    id: "turning-rod", name: "The rod makes up for its electrons",
    spot: "Something spins or gets flipped, and something else starts to turn, like a wheel and a swivel chair, or the spins in a rod and the rod itself.",
    teach: [
      "Think of angular momentum as money in a closed room. People can pass it around however they like, but the total stays the same unless someone reaches in from outside. For angular momentum, reaching in means twisting the thing from outside, around the same axis.",
      "In the iron rod there are two owners, the electrons and the rod as a whole. Say the electrons have 5 units, pointing up along the rod. When they all flip, they have 5 pointing down, which counts as −5, so they've lost 10. Nobody reached in, so the rod must have gained 10.",
      "How much do the electrons really own? You can tell from how strong a magnet the rod is, because spins have one unit of angular momentum for every 1.76 × 10¹¹ units of magnetism. That's very little, even in a strong magnet. If you flip all the spins in a rod 2 mm thick, it takes about twenty minutes to go around once.",
      "Circling electrons would have twice as much angular momentum for the same magnetism. So by measuring the rod you can tell which of the two makes iron magnetic, and it turns out to be spin.",
    ],
    plan: [
      "List everything that has angular momentum, and write down how much each one has before, with a sign.",
      "Is anything twisting them from outside around this axis? If not, the total stays the same.",
      "Flipping something changes it by twice its amount.",
      "To get from magnetism to angular momentum, divide by 1.76 × 10¹¹ for spin, or by half of that for circling.",
      "If you want a speed, divide the angular momentum by the moment of inertia.",
    ],
    say: {
      ask: "The rod hangs on a thread and nobody touches it. How can reversing the current in a coil make it turn?",
      points: ["The electrons have angular momentum along the rod", "The coil flips them, so their angular momentum changes sign", "Nothing twists the rod from outside, so the total has to stay the same", "The rod takes up what the electrons lost"],
      model: "The little magnets inside the rod are spinning electrons, and spin is angular momentum. When you reverse the current, they all flip, so their angular momentum points the other way. But nothing from outside has twisted the rod around its long axis, so the total has to stay what it was. The rod as a whole has to turn, to make up for the change in the electrons.",
    },
    step: "Turn the magnets, turn the rod",
    before: { lesson: "gyroscopes", what: "why a spin is an arrow, and what happens when you flip a spinning wheel while sitting on a swivel chair" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const L = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8]), act = r.int(0, 2), [seat, wheel] = r.pick([["a swivel chair", "a bicycle wheel"], ["a turntable", "a heavy wheel"], ["a stool that turns easily", "a spinning wheel with two handles"], ["a small playground carousel", "a loaded bicycle wheel"]] as const);
        const does = ["flips it over, so that it points down", "brakes it with a hand until it stands still", "tilts it until its axle is level"][act], gain = [2 * L, L, L][act], after = [-L, 0, 0][act];
        return {
          question: `${who} sits on ${seat}, at rest, and holds ${wheel} with its axle upright. The wheel has an angular momentum of ${num(L)} kg·m²/s, pointing up. Now ${who} ${does}. How much angular momentum about the vertical axis do ${who} and the seat have now?`,
          right: { value: gain, why: `The vertical part of the wheel's angular momentum went from ${num(L)} to ${num(after)}, so it lost ${num(gain)}. Nothing outside twists them around this axis, so ${who} and the seat gained ${num(gain)}.` },
          wrong: [
            act === 0
              ? { value: L, why: "That much only brings the wheel to a stop. It goes on to spin the other way and loses the same amount again.", mistake: "only-to-zero", work: [`The wheel had ${num(L)}, so ${who} gets ${num(L)}.`] }
              : { value: 2 * L, why: "That would be right if the wheel had been flipped over. Here its vertical part only goes to zero.", mistake: "upside-down", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
            { value: 0, why: "It's true that nobody outside pushed. But that means the total stays the same, not that everyone stays at rest.", mistake: "must-be-pushed", work: ["Nobody pushes the seat, so it doesn't turn: 0"] },
          ],
          typed: { unit: "kg·m²/s", hint: "Write down the vertical part of the wheel's angular momentum before and after, with signs. The total of wheel, person and seat doesn't change." },
          solution: [`Before: the wheel has ${num(L)}, pointing up, and ${who} and the seat have 0. The total is ${num(L)}.`, `After: the vertical part of the wheel's angular momentum is ${num(after)}.`, `Nothing twists them from outside around this axis, so the total is still ${num(L)}. ${who} and the seat have ${num(L)} ${act === 0 ? `− (−${num(L)})` : "− 0"} = ${num(gain)}.`],
          sense: act === 0 ? "They turn the way the wheel turned at first. In the iron rod the electrons are the wheel, and the rod is the person." : "They turn the way the wheel turned at first. The angular momentum has only changed hands.",
          // Tilt or brake the wheel in small steps, and book every change on the other side.
          proof: () => { let seatHas = 0, wheelHas = L; for (let i = 1; i <= 1000; i++) { const s = i / 1000, now = act === 1 ? L * (1 - s) : L * Math.cos(s * (act === 0 ? Math.PI : Math.PI / 2)); seatHas += wheelHas - now; wheelHas = now; } return seatHas; },
        };
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const L = r.pick([2, 2.5, 3, 4, 5, 6]), I = r.pick([2, 2.5, 3, 4, 5, 6, 8]), w = (2 * L) / I;
          return {
            question: `${who} sits on a swivel chair at rest, holding a spinning wheel with an angular momentum of ${num(L)} kg·m²/s, pointing up. Then ${who} flips the wheel over. The moment of inertia of ${who}, the chair and the wheel together is ${num(I)} kg·m². How fast do they turn, in radians per second?`,
            right: { value: w, why: `The wheel changes by 2 × ${num(L)} = ${num(2 * L)}, and the chair takes that up: ${num(2 * L)} / ${num(I)} = ${num(w)} rad/s.` },
            wrong: [
              { value: L / I, why: "The wheel doesn't just stop. It goes from pointing up to pointing down, which is a change of twice its amount.", mistake: "only-to-zero", work: [`${num(L)} / ${num(I)} = ${num(L / I)} rad/s`] },
              { value: 2 * L * I, why: "You multiplied by the moment of inertia. But the harder they are to turn, the slower they should go.", mistake: "upside-down", work: [`${num(2 * L)} × ${num(I)} = ${num(2 * L * I)}`] },
              { value: 2 * L, why: "That's the angular momentum they get. How fast they turn also depends on how hard they are to turn.", mistake: "stopped-early", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
            ],
            typed: { unit: "rad/s", hint: "By how much does the wheel's angular momentum change? Divide that by the moment of inertia." },
            solution: [`The wheel goes from +${num(L)} to −${num(L)}, so it has lost ${num(2 * L)}.`, `Nothing twists the chair from outside, so ${who} and the chair gain ${num(2 * L)}.`, `Angular momentum is moment of inertia times turning rate, so we divide: ${num(2 * L)} / ${num(I)} = ${num(w)} rad/s.`],
            sense: `That's ${num((w * 60) / (2 * Math.PI), 2)} turns a minute, which you'd certainly feel. For the iron rod the same calculation gives one turn in many minutes.`,
            proof: () => solve((q) => -L + I * q - L, 0, 100),
          };
        }
        const strength = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15]), metal = r.pick(["iron", "nickel", "cobalt"]), L = (2 * strength) / EM, unit = 1e-12, val = L / unit;
        return {
          question: `${capital(an(metal))} rod has a magnetic moment of ${num(strength)} A·m² when all its spins are lined up. Spins have one unit of angular momentum for every 1.76 × 10¹¹ units of magnetism. The rod hangs at rest, and then all its spins flip. How much angular momentum does the rod as a whole get, in units of 10⁻¹² kg·m²/s?`,
          right: { value: val, why: `The spins have ${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} units of 10⁻¹². When they flip, that changes by twice as much, ${num(val)}, and the rod makes up for it.` },
          wrong: [
            { value: val / 2, why: "That's what the spins have. But they go from one side to the other, which changes it by twice as much.", mistake: "only-to-zero", work: [`${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} × 10⁻¹²`] },
            { value: 2 * val, why: "You used the ratio for circling electrons, which is only half as large. In these metals the magnetism is spin.", mistake: "spin-is-orbit", work: [`e/(2m) = 0.88 × 10¹¹`, `2 × ${num(strength)} / (0.88 × 10¹¹) = ${num(2 * val)} × 10⁻¹²`] },
            { value: val / 10, why: "The digits are right, but you lost a power of ten. Dividing by 10¹¹ gives 10⁻¹¹, which is 10 units of 10⁻¹².", mistake: "power-slip", work: [`2 × ${num(strength)} / 1.76 = ${num(val / 10)}`] },
          ],
          typed: { unit: "× 10⁻¹² kg·m²/s", hint: "First find the angular momentum of the spins, which is the magnetic moment divided by 1.76 × 10¹¹. How much does it change when they flip?" },
          solution: [`The spins in the rod have an angular momentum of ${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} × 10⁻¹² kg·m²/s.`, "After the flip they have the same amount the other way, so it changes by twice that.", `The rod has to make up for it: 2 × ${num(val / 2, 4)} = ${num(val)}, in units of 10⁻¹² kg·m²/s.`],
          sense: "That's tiny, less than a billionth of what a person on a slowly turning chair has. So you need a thin rod, a fine thread and a lot of patience.",
          proof: () => byCounting(strength) / unit,
        };
      }
      const [metal, M, dense] = r.pick([["iron", 1.71e6, 7870], ["nickel", 4.9e5, 8900], ["cobalt", 1.42e6, 8900]] as const);
      if (r.chance(0.65)) {
        const mm = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]), part = r.pick([1, 1, 0.8, 0.6, 0.5]), R = mm / 2000, spin = (part * M) / EM, w = (4 * spin) / (dense * R * R), T = (2 * Math.PI) / w / 60;
        if (T < 1 || T > 200) return null;
        return {
          question: `${capital(an(metal))} rod ${num(mm)} mm thick hangs at rest on a fine thread. Its magnetization is ${part === 1 ? "" : `${num(100 * part)}% of the full one, `}${sci(part * M)} A·m² in each cubic meter, all of it from spin, which has 1.76 × 10¹¹ units of magnetism for each unit of angular momentum. A cubic meter of the metal has a mass of ${num(dense)} kg, and the moment of inertia of a round rod is ½ × mass × R². Now the magnetization is reversed. How many minutes does the rod need for one full turn?`,
          right: { value: T, why: `In each cubic meter the spins hand over 2 × ${num(spin * 1e6)} = ${num(2 * spin * 1e6)} millionths. The moment of inertia is ½ × ${num(dense)} × (${num(R * 1000)} mm)². That gives ${num(w * 1000)} thousandths of a radian a second, so a full turn takes ${num(T)} minutes.` },
          wrong: [
            { value: 2 * T, why: "You let the spins give up their angular momentum only once. When they flip, it changes by twice that, so the rod turns twice as fast.", mistake: "only-to-zero", work: [`Half the angular momentum, half the speed: ${num(2 * T)} minutes`] },
            { value: T / 2, why: "You used the ratio for circling electrons, e/(2m). Spin has only half as much angular momentum for the same magnetism, so the rod is slower.", mistake: "spin-is-orbit", work: [`Twice the angular momentum, twice the speed: ${num(T / 2)} minutes`] },
            { value: 4 * T, why: `You used the thickness of ${num(mm)} mm as the radius. The radius is squared, so the rod seems four times as hard to turn.`, mistake: "upside-down", work: [`R = ${num(mm)} mm: 4 times the moment of inertia, ${num(4 * T)} minutes`] },
            { value: 1 / w / 60, why: "That's the time for one radian. A full turn is 2π of them.", mistake: "stopped-early", work: [`1 / ${num(w)} = ${num(1 / w)} s`, `${num(1 / w)} / 60 = ${num(1 / w / 60)} minutes`] },
          ],
          typed: { unit: "minutes", hint: "The length of the rod doesn't matter, so take enough of it to make one cubic meter. The turning rate is the angular momentum handed over, divided by the moment of inertia." },
          solution: [
            "We don't need the length, because a longer rod has more spins but is harder to turn by the same factor. So let's work with one cubic meter of rod.",
            `Its spins have ${sci(part * M)} / (1.76 × 10¹¹) = ${sci(spin)} kg·m²/s. When they flip, they hand twice that, ${sci(2 * spin)}, to the rod.`,
            `R is half the thickness, ${num(R)} m, so the moment of inertia is ½ × ${num(dense)} × ${num(R)}² = ${num((dense * R * R) / 2)} kg·m².`,
            `Turning rate: ${sci(2 * spin)} / ${num((dense * R * R) / 2)} = ${num(w)} rad/s.`,
            `A full turn is 2π = 6.283 radians: 6.283 / ${num(w)} = ${num(T * 60)} s, which is ${num(T)} minutes.`,
          ],
          sense: "The slightest breath of air would hide such a slow turn. So the experimenters reversed the current again and again, in step with the rod's own twisting back and forth on its thread.",
          // Take 5 cm of the rod, count its electrons, and add up the moment of inertia ring by ring.
          proof: () => { const long = 0.05, volume = Math.PI * R * R * long, inertia = area((x) => dense * long * 2 * Math.PI * x ** 3, 0, R, 400); return (2 * Math.PI * inertia) / byCounting(part * M * volume) / 60; },
        };
      }
      const f = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]), B = f / 28;
      return {
        question: `Samuel Barnett did it the other way around. He spun ${an(metal)} rod very fast, and it became a weak magnet. For the spins, the rotation is just like a magnetic field, the one in which free spins would circle at the same rate. In 1 tesla free spins circle 28 billion times a second. How strong is this field for a rod that turns ${num(f)} times a second, in billionths of a tesla?`,
        right: { value: B, why: `${num(f)} turns a second are ${num(f)} / (28 × 10⁹) of what 1 tesla gives, and that's ${num(B)} billionths of a tesla.` },
        wrong: [
          { value: 2 * B, why: "You used the rate for circling electrons, 14 billion turns a second in 1 tesla. Spin has twice the magnetism for its angular momentum, so it circles twice as fast.", mistake: "spin-is-orbit", work: [`${num(f)} / 14 = ${num(2 * B)}`] },
          { value: f * 28, why: "You multiplied. But 28 billion turns a second go with 1 tesla, so a few hundred must go with a tiny part of it.", mistake: "upside-down", work: [`${num(f)} × 28 = ${num(f * 28)}`] },
          { value: B * 2 * Math.PI, why: "You don't need the 2π, because both numbers already count whole turns in each second.", mistake: "upside-down", work: [`2π × ${num(f)} / 28 = ${num(B * 2 * Math.PI)}`] },
        ],
        typed: { unit: "billionths of a tesla", hint: "28 billion turns a second go with 1 tesla. How many teslas go with one turn a second?" },
        solution: ["Imagine riding along on the rod. A spin that keeps its direction in space seems to circle around you, just as if there were a field.", "In 1 tesla free spins circle 28 × 10⁹ times a second, so one turn a second goes with 1/28 of a billionth of a tesla.", `${num(f)} turns a second go with ${num(f)} / 28 = ${num(B)} billionths of a tesla.`],
        sense: `The Earth's field is about 50,000 billionths of a tesla, which is ${num(50000 / B, 2)} times as much. Barnett had to be very careful to keep it out.`,
        // The rate of circling is e/m times B, in radians.
        proof: () => ((2 * Math.PI * f) / 1.7588e11) * 1e9,
      };
    },
  },
  {
    id: "count-spins", name: "Counting lined-up electrons",
    spot: "You're given the strongest magnetization and a number of atoms, or the groups of spins in a ferrite, and asked how many electrons are responsible.",
    teach: [
      "If you know what one coin weighs, you can weigh a whole sack of coins, divide, and know how many there are without opening it. We can count electrons in the same way. Measure the magnetic moment of a whole piece with everything lined up, and divide by the number of atoms to get the moment of one atom. Then divide by 9.3 × 10⁻²⁴ A·m², the moment of one electron, and you have the number of lined-up electrons in each atom.",
      "Most electrons don't count, because they sit in pairs, one up and one down. Of the 26 electrons in an iron atom, only 2.2 show. It doesn't have to be a whole number, because the atoms in a metal share their outer electrons, so 2.2 is an average.",
      "A ferrite needs one more step. Its atoms sit in two kinds of gaps, and atoms in different kinds of gaps point opposite ways. So first give each group a sign, and then add. In magnetite 5 and 5 cancel, and the 4 of the third atom is what you measure.",
    ],
    plan: [
      "Write down what you know about the whole piece, about one atom and about one electron.",
      "Divide the moment of the whole piece by the number of atoms to get the moment of one atom.",
      "Divide that by 9.3 × 10⁻²⁴ A·m² to get the lined-up electrons, with the powers of ten on a line of their own.",
      "In a ferrite, give every group a sign first. Atoms in the same kind of gap agree, and atoms in different kinds are opposite.",
      "Check the size: a metal atom has between about half and ten lined-up electrons.",
    ],
    say: {
      ask: "Iron has 26 electrons in each atom. Why do only about two of them make it magnetic?",
      points: ["Electrons sit in pairs, one up and one down, and cancel", "Only electrons without a partner count", "The atoms in a metal share their outer electrons, so the number is an average", "You find it by dividing the strongest magnetization by the number of atoms"],
      model: "Most of the 26 sit in pairs, one with spin up and one with spin down, and each pair cancels. Only the ones without a partner show on the outside. If you divide the strongest magnetization of iron among its atoms, you get about 2.2 electrons for each. It isn't a whole number because the atoms in a metal share their outer electrons, so it's an average.",
    },
    step: "How many spins in each atom?",
    make: (r, level): Made | null => {
      const FERRITES = [["magnetite", "iron", 4], ["manganese ferrite", "manganese", 5], ["cobalt ferrite", "cobalt", 3], ["nickel ferrite", "nickel", 2], ["copper ferrite", "copper", 1]] as const;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, third, left] = r.pick(FERRITES.filter((x) => x[2] < 5)), groups = r.pick([1, 1, 10, 100]);
          const own = left * groups, all = (10 + left) * groups;
          return {
            question: `In ${groups === 1 ? "each unit" : `${groups} units`} of ${name} there are ${groups === 1 ? "three metal atoms" : `${3 * groups} metal atoms, three in each unit`}. Two iron atoms in a unit have 5 lined-up electrons each and point opposite ways. The third atom, ${an(third)} atom, has ${left}. How many electron magnets do you measure from outside for ${groups === 1 ? "each unit" : `the ${groups} units`}?`,
            right: { value: own, why: `The two fives cancel. ${groups === 1 ? `Only the ${left} of the third atom ${left === 1 ? "is" : "are"} left.` : `That leaves ${left} for each unit, and ${groups} × ${left} = ${own}.`}` },
            wrong: [
              { value: all, why: "You added them all up. That would be right if they all pointed the same way, but the two fives point opposite ways.", mistake: "arrows-as-numbers", work: [`${groups === 1 ? "" : `${groups} × (`}5 + 5 + ${left}${groups === 1 ? "" : ")"} = ${all}`] },
              { value: (10 - left) * groups, why: "You had the third atom oppose both of the others. But those two already point opposite ways and cancel.", mistake: "lost-sign", work: [`${groups === 1 ? "" : `${groups} × (`}5 + 5 − ${left}${groups === 1 ? "" : ")"} = ${(10 - left) * groups}`] },
              { value: (5 + left) * groups, why: "You counted one of the fives and the third atom, but left out the other five, which points the opposite way.", mistake: "one-part-only", work: [`${groups === 1 ? "" : `${groups} × (`}5 + ${left}${groups === 1 ? "" : ")"} = ${(5 + left) * groups}`] },
            ],
            typed: { unit: "electron magnets", hint: "Draw three arrows for one unit. Two of them are equally long. Which way does each one point?" },
            solution: ["Give each atom a sign. The two iron atoms with 5 electrons point opposite ways: +5 and −5.", `The third atom adds its ${left}, so each unit has 5 − 5 + ${left} = ${left}.`, ...(groups === 1 ? [] : [`${groups} units give ${groups} × ${left} = ${own}.`])],
            sense: "The measured values are close to this and far from the plain sum. That was strong evidence for Néel's idea.",
            // Lay out the atoms one by one and add up their arrows.
            proof: () => { let sum = 0; for (let i = 0; i < 3 * groups; i++) sum += [5, -5, left][i % 3]; return sum; },
          };
        }
        const [place, count] = r.pick([["an iron atom in the metal", 2.2], ["a cobalt atom in the metal", 1.7], ["a nickel atom in the metal", 0.6], ["a gadolinium atom", 7.6], ["a manganese atom in Heusler's alloy", 4.1], ["an iron atom in a new alloy", r.pick([1.2, 1.6, 1.9, 2.4, 2.5, 2.8])], ["a cobalt atom in a new compound", r.pick([0.8, 1.1, 1.4, 2.1, 2.7])], ["an atom of a rare metal", r.pick([3.4, 5.2, 6.8, 8.5, 9.4, 10.2])]] as const), strength = round((count * ONE) / 1e-24, 3), found = (strength * 1e-24) / ONE;
        if (kind === 1) return {
          question: `When everything is lined up, ${place} has a magnetic moment of ${num(strength)} × 10⁻²⁴ A·m². One electron has a moment of 9.3 × 10⁻²⁴ A·m². How many lined-up electrons does the atom have?`,
          right: { value: found, why: `Divide the atom's moment by the moment of one electron: ${num(strength)} / 9.3 = ${num(found)}.` },
          wrong: [
            { value: strength * 9.3, why: "You multiplied. To find how many electrons fit into the atom's moment, you have to divide.", mistake: "upside-down", work: [`${num(strength)} × 9.3 = ${num(strength * 9.3)}`] },
            { value: 9.3 / strength, why: "You divided the wrong way around. We want to know how many times one electron fits into the atom's moment.", mistake: "upside-down", work: [`9.3 / ${num(strength)} = ${num(9.3 / strength)}`] },
            { value: 2 * found, why: "You counted each electron twice, maybe because spin counts double. But the 9.3 × 10⁻²⁴ for one electron already includes that.", mistake: "upside-down", work: [`2 × ${num(found)} = ${num(2 * found)}`] },
          ],
          typed: { unit: "electrons", hint: "How many times does the moment of one electron fit into the moment of the atom?" },
          solution: ["Every lined-up electron adds a moment of 9.3 × 10⁻²⁴ A·m², and the electrons in pairs add nothing.", `${num(strength)} × 10⁻²⁴ / (9.3 × 10⁻²⁴) = ${num(strength)} / 9.3 = ${num(found)}. The powers of ten cancel.`],
          sense: "This doesn't have to be a whole number, because it's an average over many atoms.",
          proof: () => solve((q) => q * ONE - strength * 1e-24, 0, 100),
        };
        const atoms = r.pick([100, 1000, 50, 200]), units = round(atoms * count, 4), whole = units * 9.3;
        return {
          question: `${capital(place)} has ${num(count)} lined-up electrons on average. What is the magnetic moment of ${num(atoms)} such atoms together, in units of 10⁻²⁴ A·m²? One electron has a moment of 9.3 of these units.`,
          right: { value: whole, why: `${num(atoms)} atoms have ${num(atoms)} × ${num(count)} = ${num(units)} lined-up electrons, and ${num(units)} × 9.3 = ${num(whole)}.` },
          wrong: [
            { value: atoms * 9.3, why: `You counted one electron for each atom, but on average there are ${num(count)}.`, mistake: "one-part-only", work: [`${num(atoms)} × 9.3 = ${num(atoms * 9.3)}`] },
            { value: units, why: `${num(units)} is the number of electrons. Each of them has a moment of 9.3 units.`, mistake: "stopped-early", work: [`${num(atoms)} × ${num(count)} = ${num(units)}`] },
            { value: units / 9.3, why: "You divided. But each electron adds its 9.3 units, so you have to multiply.", mistake: "upside-down", work: [`${num(units)} / 9.3 = ${num(units / 9.3)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ A·m²", hint: "First count the lined-up electrons in all these atoms. Then give each one its 9.3." },
          solution: [`Lined-up electrons: ${num(atoms)} × ${num(count)} = ${num(units)}.`, `Each has a moment of 9.3 units of 10⁻²⁴ A·m², so together they have ${num(units)} × 9.3 = ${num(whole)}.`],
          sense: "You'd need a few billion times as many atoms before even a fine instrument noticed anything.",
          proof: () => { let sum = 0; for (let i = 0; i < atoms; i++) sum += count * 9.3; return sum; },
        };
      }
      if (level === 2) {
        const real = r.pick([["iron", 1.74e6, 8.5e28], ["cobalt", 1.45e6, 9.1e28], ["gadolinium", 2.12e6, 3e28], ["dysprosium", 3e6, 3.2e28], ["an alloy of iron and cobalt", 1.95e6, 8.6e28], ["permalloy", 8.6e5, 9e28]] as const), made = r.chance(0.65);
        const [name, M, n] = made ? [r.pick(["a new alloy", "a cheap alloy without cobalt", "a thin film for a disk", "an alloy from a recycling plant", "a new kind of steel"]), r.int(4, 19) * 1e5, r.pick([7.5, 7.8, 8, 8.2, 8.5, 8.8, 9]) * 1e28] as const : real;
        const atom = M / n, count = atom / ONE, hundred = 100 * count;
        // No common alloy gets beyond about 2.45 electrons for each atom.
        if (count < 0.25 || count > (made ? 2.45 : 11)) return null;
        if (r.chance(0.3)) {
          const c = round(count, 2), whole = c * ONE * n;
          return {
            question: `In ${name} each atom has ${num(c)} lined-up electrons on average, and a cubic meter holds ${sci(n)} atoms. One electron has a magnetic moment of 9.3 × 10⁻²⁴ A·m². What is the largest moment a cubic meter can have, in units of 10⁵ A·m²?`,
            right: { value: whole / 1e5, why: `${num(c)} × 9.3 × 10⁻²⁴ × ${sci(n)} = ${sci(whole)} A·m², which is ${num(whole / 1e5)} units of 10⁵.` },
            wrong: [
              { value: whole / 1e5 / c, why: `You counted one electron for each atom, but there are ${num(c)}.`, mistake: "one-part-only", work: [`9.3 × 10⁻²⁴ × ${sci(n)} = ${sci(whole / c)}`] },
              { value: whole / 1e5 / c / c, why: `You divided by the ${num(c)}. But more electrons in each atom make a stronger magnet.`, mistake: "upside-down", work: [`${sci(whole / c)} / ${num(c)} = ${sci(whole / c / c)}`] },
              { value: whole / 1e6, why: "You lost a power of ten. Count the tens on a line of their own: −24 + 28 = 4.", mistake: "power-slip", work: [`${num(c)} × 9.3 × ${num(n / 1e28)} = ${num(c * 9.3 * (n / 1e28))}, taken as units of 10³`] },
            ],
            typed: { unit: "× 10⁵ A·m²", hint: "Multiply the electrons in each atom by the number of atoms and by the moment of one electron. Keep the powers of ten apart." },
            solution: [`Lined-up electrons in a cubic meter: ${num(c)} × ${sci(n)} = ${sci(c * n)}.`, `Each has a moment of 9.3 × 10⁻²⁴ A·m²: ${sci(c * n)} × 9.3 × 10⁻²⁴ = ${sci(whole)}.`, `In units of 10⁵ that's ${num(whole / 1e5)}.`],
            sense: "Very cold iron reaches 17.4 of these units, and the best alloy of iron and cobalt gets to 19.5. Only a few rare metals beat that, and only when they're very cold.",
            proof: () => solve((q) => (q * 1e5) / n / ONE - c, 0, 1000),
          };
        }
        return {
          question: `At its strongest, a cubic meter of ${name} has a magnetic moment of ${sci(M)} A·m². It holds ${sci(n)} atoms, and one electron has a moment of 9.3 × 10⁻²⁴ A·m². How many lined-up electrons are there for every 100 atoms?`,
          right: { value: hundred, why: `${sci(M)} / (${sci(n)}) = ${sci(atom)} for each atom. Dividing by 9.3 × 10⁻²⁴ gives ${num(count)}, so there are ${num(hundred)} for 100 atoms.` },
          wrong: [
            { value: count, why: "That's for one atom, and we want 100 of them.", mistake: "stopped-early", work: [`${sci(atom)} / (9.3 × 10⁻²⁴) = ${num(count)}`] },
            { value: 100 / count, why: "You turned the last division over. We want to know how many times one electron fits into the atom's moment.", mistake: "upside-down", work: [`9.3 × 10⁻²⁴ / (${sci(atom)}) = ${num(1 / count)}`, `100 × ${num(1 / count)} = ${num(100 / count)}`] },
            { value: hundred * 10, why: "You lost a power of ten in the first division, so the answer came out ten times too large.", mistake: "power-slip", work: [`${sci(M)} / (${sci(n)}), read as ${sci(atom * 10)}`, `This gives ${num(hundred * 10)} for 100 atoms.`] },
            { value: hundred * 2, why: "You counted each electron twice, because spin makes twice the magnetism of circling. But the 9.3 × 10⁻²⁴ for one electron already includes that.", mistake: "upside-down", work: [`2 × ${num(hundred)} = ${num(hundred * 2)}`] },
          ],
          typed: { unit: "electrons", hint: "Divide the whole moment by the number of atoms, then by the moment of one electron. That's for one atom, and we want 100." },
          solution: [`Divide the whole moment among the atoms: ${sci(M)} / (${sci(n)}) = ${sci(atom)} A·m² for each.`, `One electron has 9.3 × 10⁻²⁴, so each atom has ${num(atom / 1e-24)} / 9.3 = ${num(count)} lined-up electrons.`, `For 100 atoms: ${num(hundred)}.`],
          sense: `Compare that with 220 for iron and 60 for nickel. ${hundred > 250 ? "Only rare metals have that many, because the electrons deep in their atoms keep their spins." : "It's in the usual range for the common magnetic metals."}`,
          // Try numbers of electrons until the cubic meter is as strong as measured.
          proof: () => 100 * solve((q) => q * ONE * n - M, 0, 50),
        };
      }
      const [name, third, m] = r.pick(FERRITES);
      if (r.chance(0.65)) {
        const x = r.pick([10, 15, 20, 25, 30, 35, 40]), s = x / 100, per = 10 * s + (1 - s) * m, H = 100;
        // Magnetite has iron in all three places, so there "the iron atom" would not be clear.
        const alone = third === "iron", guest = alone ? "a third one" : `${an(third)} atom`, leaves = alone ? "the third one" : `the ${third} atom`;
        const plain_ = (1 - s) * m * H, once = (5 * s + (1 - s) * m) * H;
        return {
          question: `In ${name} each unit has an iron atom in a small gap (5 lined-up electrons), which points opposite to another iron atom (5) and ${guest} (${m}) in the large gaps. In ${x} of 100 units ${leaves} is replaced by zinc, which has no lined-up electrons. The zinc takes the small gap, and the iron atom from there moves to a large gap. How many electron magnets do you measure for the 100 units?`,
          right: { value: per * H, why: `In the ${x} units with zinc, both iron atoms sit in large gaps and point the same way, which makes 10 each. The other ${100 - x} units have ${m} each. Together that's ${x} × 10 + ${100 - x} × ${m} = ${num(per * H)}.` },
          wrong: [
            { value: plain_, why: `You took away ${leaves} and stopped there. But the zinc also pushes an iron atom out of the small gap, so that atom no longer pulls the wrong way.`, mistake: "one-part-only", work: [`${100 - x} × ${m} = ${num(plain_)}`] },
            { value: once, why: "The iron atom that moves counts twice. Its 5 are no longer subtracted in the small gap, and they're added in the large one.", mistake: "only-to-zero", work: [`${x} × 5 + ${100 - x} × ${m} = ${num(once)}`] },
            { value: (10 + (1 - s) * m) * H, why: "You had all the iron atoms point the same way. In the units without zinc they still point opposite ways.", mistake: "arrows-as-numbers", work: [`100 × 10 + ${100 - x} × ${m} = ${num((10 + (1 - s) * m) * H)}`] },
          ],
          typed: { unit: "electron magnets", hint: "Make two lists, with plus for the large gaps and minus for the small ones. Which atom sits where in a unit with zinc, and in one without?" },
          solution: [`A unit without zinc has 5 + ${m} in the large gaps and −5 in the small one. That leaves ${m}.`, "In a unit with zinc, the zinc sits in the small gap and gives 0. Both iron atoms are in large gaps, which makes 5 + 5 = 10.", `${100 - x} units without zinc give ${100 - x} × ${m} = ${(100 - x) * m}, and ${x} with zinc give ${x} × 10 = ${x * 10}.`, `Together ${(100 - x) * m} + ${x * 10} = ${num(per * H)}.`],
          sense: `Without zinc it was ${m * 100}. ${per > m ? "So the magnet got stronger, even though some of its atoms were replaced by ones that aren't magnetic at all." : "You lose the third atom, and you gain because an iron atom changes sides."} You can't keep adding zinc, though, because then too few iron atoms are left in the small gaps to hold the others in line.`,
          // Fill the gaps atom by atom.
          proof: () => { let sum = 0; for (let i = 0; i < 100; i++) { const zinc = i < x; const small = zinc ? [0] : [5], large = zinc ? [5, 5] : [5, m]; for (const a of large) sum += a; for (const a of small) sum -= a; } return sum; },
        };
      }
      const units = r.pick([1.3, 1.32, 1.35, 1.38, 1.4]), whole = m * units * 1e28 * ONE, iron = 1.71e6, ask = r.chance(0.5);
      const good = ask ? (100 * whole) / iron : whole / 1000, all = 10 + m, scale = good / m;
      return {
        question: `A cubic meter of ${name} holds ${num(units)} × 10²⁸ units. In each one, two iron atoms with 5 lined-up electrons point opposite ways, and ${third === "iron" ? "a third iron atom" : `${an(third)} atom`} adds ${m}. One electron has a magnetic moment of 9.3 × 10⁻²⁴ A·m². ${ask ? "Saturated iron has 1.71 × 10⁶ A·m² in each cubic meter. How much of that can the ferrite reach at most, in percent" : "How strong is its full magnetization, in thousands of A/m"}?`,
        right: { value: good, why: `Each unit has ${m} left over. ${m} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci(whole)} A/m${ask ? `, which is ${num(good)}% of iron's 1.71 × 10⁶` : ""}.` },
        wrong: [
          { value: scale * all, why: "You added up all the lined-up electrons. But the two groups of five point opposite ways and cancel.", mistake: "arrows-as-numbers", work: [`5 + 5 + ${m} = ${all}`, `${all} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci((whole * all) / m)}`] },
          { value: scale * (5 + m), why: "You left out the iron atoms in the small gaps, which pull the other way.", mistake: "one-part-only", work: [`5 + ${m} = ${5 + m}`, `${5 + m} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci((whole * (5 + m)) / m)}`] },
          { value: m * units * 9.3, why: ask ? `That's ${sci(whole)} A/m, counted in units of 10⁴. Now compare it with iron.` : "You lost track of the powers of ten. −24 + 28 = 4, so your digits count tens of thousands.", mistake: ask ? "stopped-early" : "power-slip", work: [`${m} × ${num(units)} × 9.3 = ${num(m * units * 9.3)}`] },
        ],
        typed: { unit: ask ? "%" : "× 1,000 A/m", hint: "How many electron magnets are left over in each unit? Multiply that by the number of units and by the moment of one electron." },
        solution: [`Signs first: each unit has 5 − 5 + ${m} = ${m}.`, `A cubic meter has ${m} × ${num(units)} × 10²⁸ = ${sci(m * units * 1e28)} lined-up electrons that aren't canceled.`, `Times 9.3 × 10⁻²⁴: ${sci(whole)} A/m.`, ask ? `Compared with iron: ${sci(whole)} / (1.71 × 10⁶) = ${num(whole / iron)}, which is ${num(good)}%.` : `That's ${num(good)} thousand A/m.`],
        sense: "Ferrites are weak magnets compared with iron, because many of their spins cancel each other. People use them because they hardly conduct.",
        // Go through all the groups of one cubic meter, a hundredth of it at a time.
        proof: () => { let sum = 0; for (let i = 0; i < 100; i++) for (const g of [5, -5, m]) sum += g * ONE * (units * 1e26); return ask ? (100 * sum) / iron : sum / 1000; },
      };
    },
  },
  {
    id: "messenger", name: "With, against, and passing it on", concept: true,
    spot: "Neighbors want to agree or be opposite, or something between them passes the message on, and you have to find out how the spins end up.",
    teach: [
      "Think of children in a row passing a word along, where each one has to say the opposite of what they hear. The first says up, the second says down, the third says up. So the first and the third agree, even though nobody asked them to. If the rule were to repeat what you hear, everybody would say up. The rule between two neighbors decides what the whole row does.",
      "Atoms do the same. In iron the rule comes out as “the same”. In manganese oxide it's “the opposite”, so the spins go up, down, up, down, and everything cancels. The row is in perfect order, but a compass doesn't notice it.",
      "Often two atoms are too far apart to affect each other directly. Then a messenger goes between them, like a free electron in a metal or an oxygen atom in an oxide. Count how many times the message is flipped on the way. If that number is even, the two atoms agree, and if it's odd, they're opposite.",
      "How can you see an order that cancels? Send in neutrons. A neutron is a tiny magnet itself, so to a neutron an up atom looks different from a down atom, and the pattern only repeats after two atoms.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Neutrons bounce off the layers of a crystal, and their wavelength is 0.8 of the distance between two layers. Set that, and note the angle of the first strong beam. Now cool the crystal until its layers go up, down, up, down. For a neutron the pattern then repeats only after two layers, and compared with that distance the wavelength is 0.4. Will the first beam come at a larger angle or a smaller one?",
      saw: "It moves from 23.6° to 11.5°. So the cold crystal has a beam at a small angle where there was none before. That new spot gives away the up and down layers, even though no compass can feel them.",
    },
    plan: [
      "Find the rule between two neighbors, or between an atom and the messenger. Is it the same or the opposite?",
      "Go from atom to atom, and write down up or down for each one.",
      "An even number of flips gives the same way, and an odd number gives opposite ways.",
      "Then add up all the arrows and see what's left on the outside.",
    ],
    say: {
      ask: "How can a material be in perfect magnetic order and still not act like a magnet at all?",
      points: ["In some materials neighbors want to be opposite", "So the spins go up, down, up, down through the whole crystal", "Every up is canceled by a down, so nothing is left on the outside", "Neutrons can tell up from down, so they show the order"],
      model: "In some materials the push between neighbors makes them point opposite ways instead of the same way. So the spins go up, down, up, down through the whole crystal. That's just as orderly as iron, but every up is canceled by a down, so there's nothing left on the outside. You can still see the order with neutrons. They're little magnets themselves, so they bounce off an up atom differently from a down atom.",
    },
    step: "How does one atom tell the next?",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8, 9]), [thing, start, other] = r.pick([["atoms", "up", "down"], ["compass needles", "north", "south"], ["coins", "heads", "tails"]] as const), same = n % 2 === 1;
          return {
            question: `${capital(thing)} lie in a row, and each one has to be the opposite of the one before it. Number 1 shows “${start}”. What does number ${n} show?`,
            right: [capital(same ? start : other), `From number 1 to number ${n} there are ${n - 1} flips. That's an ${same ? "even" : "odd"} number, so it ends ${same ? "as it began" : "the other way"}.`],
            wrong: [[capital(same ? other : start), `Count the steps. From 1 to ${n} there are ${n - 1}, not ${n}, and each step flips it once.`, "lost-sign", [`${n} flips, so ${same ? other : start}`]], [`You can't tell, because number 1 and number ${n} don't touch`, "They don't have to touch. Each one passes the rule on to the next, and that settles them all.", "must-touch"]],
            solution: [`Number 1 shows “${start}”, number 2 “${other}”, number 3 “${start}” again.`, `So all the odd numbers show “${start}”, and all the even ones show “${other}”.`, `Number ${n} is ${same ? "odd" : "even"}, so it shows “${same ? start : other}”.`],
            sense: "The spins in an antiferromagnet go on like this through millions of atoms.",
            because: `You can get to number ${n} in pairs of steps, and each pair brings you back to the same side. ${same ? "Here the pairs come out even, with nothing left over." : "Here there's one single step left over after the pairs."}`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["against", "against"], ["with", "with"]] as const), metal = r.pick(["iron", "nickel", "gadolinium", "cobalt"]);
          return {
            question: `A free electron wanders through ${metal}. Every atom it visits lines it up ${a} the atom's own spin, and in return the atom lines up ${b} the electron. The same electron visits two atoms, one after the other. How do the two atoms point?`,
            right: ["The same way", a === "against" ? "The electron is against the first atom, and the second atom is against the electron. The opposite of the opposite is the same." : "The electron goes with the first atom, and the second atom goes with the electron. So the two atoms agree."],
            wrong: [["Opposite ways", a === "against" ? "That's what one flip would do. Here the message is flipped twice." : "Nothing gets flipped along the way, so nothing can end up opposite.", "lost-sign"], ["Each in its own way, since they don't touch", "They don't touch, but the electron visits both of them and carries the message.", "must-touch"]],
            solution: [`Say the first atom points up. Then the electron points ${a === "against" ? "down" : "up"}.`, `The second atom lines up ${b} the electron, so it points up.`, "Up and up, so they point the same way."],
            sense: "All that matters is that both atoms treat the messenger alike.",
            because: "Flip everything, the first atom, the electron and the second atom. The rules still hold, and the two atoms still agree. So it doesn't matter which direction we called up.",
          };
        },
        (r) => {
          const [name, cold] = r.pick([["manganese oxide", "at −200 °C"], ["chromium", "on your table"], ["nickel oxide", "on your table"], ["iron oxide with one oxygen for each iron", "at −150 °C"]] as const);
          return {
            question: `In ${name} ${cold} the spins of the atoms are in perfect order: up, down, up, down. You hold a refrigerator magnet against it. What do you notice?`,
            right: ["Almost nothing", "Every up is canceled by the down next to it, so there's nothing on the outside for the magnet to hold on to."],
            wrong: [["It sticks hard, because all its spins are in order", "Order alone doesn't make a magnet. In this kind of order everything cancels.", "order-is-magnet"], ["It's pushed away hard, because half of the spins point against it", "The other half points along it, and the two halves cancel.", "one-part-only"]],
            solution: ["Add up the arrows of two neighbors. Up and down make zero.", "The whole crystal is made of pairs like that, so there's nothing left on the outside.", "All the magnet's field can do is tilt the spins a little, and that gives only a very weak pull."],
            sense: "That's why nobody knew about such materials for a long time, even though some of them are quite common.",
            because: "Shift the whole crystal by one atom, and every up becomes a down. It's still the same crystal, but if it were a magnet, its poles would have to trade places. So it can't be a magnet.",
          };
        },
        (r) => {
          const metal = r.pick(["iron", "cobalt", "nickel"]);
          return {
            question: `The electrons that make ${metal} magnetic sit fairly deep inside their atoms and hardly touch the next atom. Yet each atom seems to know which way its neighbor points. How is that possible?`,
            right: ["Other electrons move from atom to atom and carry the message", "One atom lines them up, and they influence the next one."],
            wrong: [["It isn't possible, so the atoms must line up by chance", "By chance the spins would point every which way. But in a domain nearly all of them agree.", "must-touch"], ["Each atom feels the magnetic field of its neighbor, and that is strong enough", "That field is real, but heat works against it, and heat is about a thousand times stronger.", "one-part-only"]],
            solution: ["Two electrons with the same spin stay out of each other's way, and that saves electric energy. But it only works for electrons that come close to each other.", "The deep electrons of two neighboring atoms hardly do. But a free electron comes close to both, one after the other.", "So the first atom lines up the electron, and the electron lines up the second atom."],
            sense: "In iron the magnetic electrons also do some wandering themselves, so the full story there is longer.",
            because: "If a crystal has no free electrons and no atoms in between that could help, you don't find this kind of order at ordinary temperatures. Something has to carry the message.",
          };
        },
        (r) => {
          const [name, temp] = r.pick([["manganese oxide", "−155 °C"], ["nickel oxide", "about 250 °C"], ["cobalt oxide", "about 18 °C"], ["iron oxide with one oxygen for each iron", "about −75 °C"]] as const);
          return {
            question: `Up to ${temp}, the spins in ${name} are in the order up, down, up, down. What happens when it gets warmer than that?`,
            right: ["The spins point every which way, as in iron above its Curie temperature", "Heat wins against the push between neighbors, no matter whether that push makes them agree or opposite."],
            wrong: [["It turns into an ordinary magnet, because the downs flip up", "For that, the rule between neighbors would have to change. Heat doesn't change the rule. It only breaks the order.", "lost-sign"], ["Its atoms lose their magnetism", "Each atom keeps its lined-up electrons. They've only stopped agreeing from atom to atom.", "atoms-changed"]],
            solution: ["The order comes from a push between neighbors.", `Heat shakes the spins, and at ${temp} the push can't hold them any longer.`, "Above that temperature each spin points its own way. The material then responds weakly to a magnet, like any other with loose spins."],
            sense: "This temperature is named after Louis Néel. It does for up and down what the Curie temperature does for iron.",
            because: "Neutrons show it. The extra spots that come from the order get weaker as you warm the crystal, and above this temperature they're gone.",
          };
        },
      ],
      2: [
        (r) => {
          const metal = r.pick(["manganese", "nickel", "iron", "cobalt"]);
          return {
            question: `In an oxide, an oxygen atom sits between two ${metal} atoms. It has a pair of electrons, one up and one down. The up one leans over to the ${metal} atom on the left, and the down one leans to the ${metal} atom on the right. Each ${metal} atom wants to be opposite to the electron that visits it. How do the two ${metal} atoms point?`,
            right: ["Opposite ways", "The left one is opposite to an up electron, so it points down. The right one is opposite to a down electron, so it points up."],
            wrong: [["The same way", "Two flips would give the same way. But there's one more here, because the two electrons of the pair are opposite to each other. Three flips give opposite ways.", "lost-sign"], ["Each in its own way", "The oxygen as a whole isn't a magnet, because its pair cancels. But its two electrons lean to different sides and carry the message.", "must-touch"]],
            solution: ["On the left the visiting electron is up, so the metal atom points down.", "On the right the visiting electron is down, so the metal atom points up.", "So the two metal atoms are opposite, even though they never touch. Count the flips: atom to electron, electron to its partner, electron to atom. That's three."],
            sense: "That's why so many oxides are antiferromagnets.",
            because: "Try the other case. If both metal atoms pointed down, both would want an up electron from the pair. But the pair has only one up electron to give.",
          };
        },
        (r) => {
          const [name, warm] = r.pick([["manganese oxide", "at room temperature"], ["nickel oxide", "at 300 °C"], ["iron oxide with one oxygen for each iron", "at room temperature"]] as const);
          return {
            question: `You send a beam of neutrons through a crystal of ${name}. When it's cold, there are extra spots at new angles, which fit twice the distance between the layers. ${capital(warm)} these spots are gone. X-rays show no extra spots at any temperature. What does this tell you?`,
            right: ["In the cold the spins go up, down, up, down", "Warmth breaks this order. A neutron is a small magnet, so an up layer looks different to it than a down layer, and the pattern only repeats after two layers."],
            wrong: [["In the cold the atoms move twice as far apart", "Then X-rays would show it too, because they see where the atoms are.", "atoms-changed"], ["In the cold every second atom is missing", "X-rays see the same atoms in the same places all the time. What changes is something only a magnet can feel.", "atoms-changed"]],
            solution: ["X-rays bounce off the electrons of the atoms, whichever way their spins point. They show no change, so the atoms stay where they are.", "A neutron has no charge, but it's a tiny magnet, so it can tell an up atom from a down atom.", "If up and down layers alternate, the pattern repeats after twice the distance, and that makes extra spots.", "So when the spots disappear, the order of the spins is gone."],
            sense: "Shull and Smart saw this in 1949. It was the first direct proof of an order you can't feel with a magnet.",
            because: "If all the spins pointed the same way instead, every layer would look like the next one to the neutrons too, and there would be no spots for twice the distance.",
          };
        },
        (r) => {
          const parts = r.pick(["copper, manganese and aluminum", "copper, manganese and tin"]);
          return {
            question: `None of the metals ${parts} is a magnet that can pick up a nail. Melt them together in the right proportions, and the result is one. The manganese atoms carry the spins, both in the pure metal and in the alloy. So what has changed?`,
            right: ["The manganese atoms sit farther apart and now agree", "The push between neighbors depends on how far apart they are. In pure manganese it makes them oppose each other, and in the alloy it makes them agree."],
            wrong: [["The other metals became magnetic in the mixture", "They hardly do anything themselves. They only keep the manganese atoms at the right distance.", "atoms-changed"], ["The manganese atoms got more lined-up electrons by touching the others", "The manganese atoms had their spins all along. In the pure metal they're only arranged so that they cancel.", "atoms-changed"]],
            solution: ["A manganese atom has several lined-up electrons, and that's true in the pure metal too.", "There the neighbors want to be opposite, and everything cancels.", "In the alloy there are other atoms in between, so the manganese atoms sit farther apart. At that distance the push has changed its sign.", "Now neighbors want to agree, and the piece becomes a magnet."],
            sense: "Friedrich Heusler found this in 1903, and it's still a good warning against easy rules about which materials are magnets.",
            because: "If you squeeze or stretch certain crystals just a little, their order jumps from opposite to the same. The atoms are the same, and only the distance between them has changed.",
          };
        },
        (r) => {
          const [name, neel] = r.pick([["manganese oxide", 118], ["a crystal of iron fluoride", 78], ["a crystal of manganese fluoride", 67]] as const);
          return {
            question: `${capital(name)} is cooled in a weak field. At first its weak response grows, as it does with any loose spins. At ${neel} K it stops growing, and when it gets even colder, the response to a field along the spins actually shrinks. Why?`,
            right: ["The spins now hold each other in the order up, down", "So the field can hardly turn them anymore. Loose spins follow a field more easily the colder it gets, but spins that hold each other don't."],
            wrong: [["The cold has weakened the magnets in the atoms", "Each atom has the same lined-up electrons as before. Now their neighbors hold them in place.", "atoms-changed"], ["All the spins have already lined up along the field, so there's nothing left to gain", "Then the crystal would be a strong magnet. But its response is tiny.", "order-is-magnet"]],
            solution: [`Above ${neel} K heat keeps the spins loose. The colder it gets, the less heat disturbs them, so the response grows.`, `At ${neel} K the push between neighbors wins, and the spins settle into up, down, up, down.`, "Now each one is held by its neighbors, and a weak field can hardly pull it away."],
            sense: "A kink like this in the curve was the first hint of the secret order, years before anyone could see it.",
            because: "Iron does the opposite at its Curie temperature, where its response shoots up. The only difference is the sign of the push between neighbors.",
          };
        },
        (r) => {
          const n = r.pick([3, 5, 7]), k = (n + 1) / 2;
          return {
            question: `A tiny crystal is built up layer by layer. Within each layer all the spins agree, and neighboring layers are opposite. All the layers are equally strong, and there are ${n} of them. How strong a magnet is the crystal, compared with a single layer?`,
            right: ["As strong as one layer", `${k} layers point one way and ${k - 1} the other, so one is left over.`],
            wrong: [[`${n} times as strong`, "For that, all the layers would have to point the same way. Here neighbors cancel.", "arrows-as-numbers", [`1 × ${n} = ${n}`]], ["It isn't a magnet at all", `Opposite layers do cancel, but only in pairs. With ${n} layers, one has no partner.`, "lost-sign"]],
            solution: [`Go through the layers: up, down, up and so on. That makes ${k} ups and ${k - 1} ${k === 2 ? "down" : "downs"}.`, k === 2 ? "One up cancels the down." : `${k - 1} pairs of up and down cancel.`, "One up layer is left over, so the crystal is as strong as a single layer."],
            sense: "People really make films like this, and you can see their magnetism come and go with every layer that's added.",
            because: "Add one more layer, and it cancels the one that was left over. So however thick the crystal is, it can only be as strong as one layer or have no magnetism at all.",
          };
        },
      ],
      3: [
        (r) => {
          const shape = r.pick(["at the three corners of a triangle", "in a triangle, each one next to the other two"]);
          return {
            question: `Three atoms sit ${shape}. Each pair wants to be opposite, and the spins can only point up or down. What's the best they can do?`,
            right: ["Two pairs are satisfied, and the third one isn't", "If the first is up and the second is down, the third can't be opposite to both. So one pair has to point the same way."],
            wrong: [["All three pairs are satisfied, as in a row: up, down, up", "That works in a row. But here the third atom is also a neighbor of the first, and both are up.", "lost-sign"], ["No pair can be satisfied, so there is no order at all", "You can always satisfy two of the three pairs. You just can't get all three.", "one-part-only"]],
            solution: ["Start with the first atom up. The second wants to be opposite, so it's down.", "The third has two neighbors, one up and one down. Whatever it does, it agrees with one of them.", "So one of the three pairs always loses out, and there are six equally good ways to arrange it."],
            sense: "People are studying crystals built from triangles like this today. Some of them don't seem to settle into any order, even close to absolute zero.",
            because: "Go once around the triangle, and you make three flips, which is an odd number. But now you're back at the first atom, and it can't be opposite to itself.",
          };
        },
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8, 9]), same = n % 2 === 1;
          return {
            question: `Two iron films are separated by a film of another metal, ${n} layers of atoms thick, in which each layer is opposite to the next. The first layer of this film is opposite to the iron below it, and the iron above is opposite to the last layer. How do the two iron films point?`,
            right: [same ? "The same way" : "Opposite ways", `From iron to iron there are ${n + 1} steps, and each one flips the direction. ${n + 1} is ${same ? "even" : "odd"}.`],
            wrong: [[same ? "Opposite ways" : "The same way", `You counted the ${n} layers. But it's the steps that count, and there's one more of those: one into the film, ${n - 1} within it, and one out of it.`, "lost-sign", [`${n} is ${same ? "odd" : "even"}`]], ["Each in its own way", "They don't touch, but the film between them passes the message on, layer by layer.", "must-touch"]],
            solution: ["Say the lower iron points up. Then the first layer points down.", `Within the film there are ${n - 1} more flips, so layer ${n} points ${n % 2 === 1 ? "down" : "up"}.`, `The upper iron is opposite to that, so it points ${same ? "up" : "down"}. The two iron films point ${same ? "the same way" : "opposite ways"}.`],
            sense: "The reading heads of hard disks contain stacks like this. Their electrical resistance changes a lot when the two films go from opposite to the same.",
            because: "One layer more or less changes the answer, and people have seen this happen. If you grow the film as a wedge, the upper iron switches direction again and again along it.",
          };
        },
        (r) => {
          const metal = r.pick(["holmium", "terbium", "dysprosium"]);
          return {
            question: `In a cold crystal of ${metal}, all the spins in one layer agree. Each layer wants to agree with the next one. It also wants to be opposite to the layer two steps away, and this second wish is half as strong as the first. What does the crystal do?`,
            right: ["It turns each layer by the same angle, like a spiral staircase", "Then each layer still partly agrees with its neighbor, and it's turned twice as far from the layer two steps away."],
            wrong: [["It points all layers the same way, since neighbors count most", "Neighbors do have the stronger wish. But a small turn costs very little there, and the layer two steps away gets turned twice as far. So turning gains more than it costs.", "one-part-only"], ["It gives up all order, since the two wishes contradict each other", "They only contradict each other if up and down are the only choices. Here the arrows can also turn partway.", "one-part-only"]],
            solution: ["Turn each layer by some angle from the one below. If the angle is small, neighbors still nearly agree.", "The layer two steps away is turned by twice the angle, so it's well on its way to being opposite.", "The best compromise is the same angle at every step, and that makes a spiral."],
            sense: "Neutrons have shown spirals like this. In holmium the angle even changes with the temperature.",
            because: "For a small turn, the loss goes as the square of the angle. The layer two steps away is turned by twice the angle, and that squared is four times as much. So turning pays off as soon as the second wish is more than a quarter as strong as the first, and here it's half.",
          };
        },
        (r) => {
          const [rare, common] = r.pick([["gadolinium", "cobalt"], ["terbium", "iron"], ["gadolinium", "iron"]] as const);
          return {
            question: `In an alloy of ${rare} and ${common}, the free electrons line up with the spins of the ${rare} atoms, but opposite to those of the ${common} atoms. How do ${rare} and ${common} point compared with each other, and what about two ${common} atoms?`,
            right: [`${capital(rare)} and ${common} are opposite, two ${common} atoms agree`, "Between two different atoms the message is flipped once. Between two atoms of the same kind it's flipped twice or not at all."],
            wrong: [[`${capital(rare)} and ${common} agree, and so do two ${common} atoms`, "That would be true if both kinds treated the electron alike. Here one goes with it and the other against it.", "lost-sign"], [`${capital(rare)} and ${common} are opposite, and so are two ${common} atoms`, `Two ${common} atoms are both opposite to the electron. The opposite of the opposite is the same.`, "lost-sign"]],
            solution: [`Say the electron points up. The ${rare} atoms go with it, so they point up.`, `The ${common} atoms go against it, so they point down.`, `So the two kinds are opposite, and all the ${common} atoms agree with one another.`],
            sense: "The two kinds aren't equally strong, and warmth affects them differently. With the right mixture there's one temperature at which such an alloy cancels itself completely. Below it one kind wins, and above it the other.",
            because: `In your mind, flip all the spins of the ${common} atoms. Now both kinds go with the electron, so they all agree. Flip them back, and the only pairs that change are the ones with two different atoms.`,
          };
        },
        (r) => {
          const metal = r.pick(["iron", "nickel", "cobalt"]);
          return {
            question: `Someone wants to know whether a new oxide of ${metal} has no order at all, or a secret order like up, down, up, down. A strong magnet hardly pulls on it at any temperature. Which test can settle it?`,
            right: ["Send neutrons through it, cold and warm, and compare the spots", "Neutrons are small magnets, so they can tell an up atom from a down atom. Only an order of the spins makes extra spots that come and go with the temperature."],
            wrong: [["Magnetize it in a strong field and see whether it keeps its magnetism", "It wouldn't keep any in either case. Up and down cancel, and without order there's nothing to keep.", "order-is-magnet"], ["Look at it with X-rays, which show where every atom is", "They show where the atoms are, but not which way their spins point.", "one-part-only"]],
            solution: ["From the outside both cases look alike, because there's almost no pull.", "To tell them apart you need something that feels the direction of single spins, and a neutron does.", "If up and down layers alternate in the cold, the pattern repeats after twice the distance and makes extra spots. When you warm the oxide above its Néel temperature, they have to disappear.", "If there are no extra spots at any temperature, there's no such order."],
            sense: "A kink in the weak response would be another sign, and so would extra heat needed near one temperature. But only neutrons show the pattern itself.",
            because: "The extra spots fit twice the distance between the atoms, and nothing else in the crystal repeats at that distance.",
          };
        },
      ],
    }),
  },
  {
    id: "does-it-pay", name: "Does it pay to flip spins?",
    spot: "States crowded at the top energy (D), an energy I saved for each pair that disappears, and the question of whether a metal magnetizes itself.",
    teach: [
      "Two stacks of chairs stand side by side, equally high, and you move chairs from one to the other. You hardly have to lift the first chair at all, since it goes from the top of one stack to the top of the other. But now one stack is lower and the other is higher, so the next chair has to go farther, and the one after that farther still. That's why the work doesn't grow in proportion to the number of chairs. It grows as the square.",
      "The chairs are electrons, and the stacks are the states for spin up and spin down. How thick a layer the electrons make depends on how crowded the states are. With D states for each electron volt, n electrons make a layer n/D thick, and all the lifting together costs n²/D. If D is large, a thin layer has room for many of them, and the work is small.",
      "What do you gain? You save an energy I for every pair of opposite spins that disappears. After you've moved n electrons, there are n² fewer of those pairs, so the gain is I n².",
      "Both go as n², so when you divide the gain by the cost, n drops out and you get I × D. If that's more than 1, the metal magnetizes itself. If it's less than 1, flipping never pays off, whether you flip a few or a great many.",
    ],
    plan: [
      "Write down both sides: the cost is n²/D and the gain is I n².",
      "If you only need a yes or no, work out I × D and compare it with 1.",
      "If you need an energy, put in the numbers, and don't forget to square n.",
      "Gain minus cost tells you what you really win.",
      "Below 1 nothing happens by itself. But the gain still helps an outside field, and makes the response 1/(1 − I D) times as large.",
    ],
    say: {
      ask: "Why is iron magnetic, when copper, only three places farther along in the periodic table, isn't?",
      points: ["Electrons with the same spin stay apart, and that saves electric energy", "To line up, electrons have to be lifted to higher states, and that costs energy", "In iron many states crowd together at the top, so the lifting is cheap", "In copper the states at the top are sparse, so it costs too much"],
      model: "In both metals it would save electric energy if more electrons had the same spin. But to get there you have to take electrons off one pile and put them on top of the other, and lifting them costs energy. In iron the states at the top are crowded, so the pile hardly gets higher, and the deal pays off. In copper the crowded states are all full. The ones at the top are sparse, so the pile rises quickly, and it doesn't pay.",
    },
    step: "Going deeper: does it pay to turn a spin over?",
    before: { lesson: "paramagnetism", what: "how the electrons in a metal fill their states from the bottom up, with one spin up and one spin down in each" },
    make: (r, level): Made | null => {
      const [metal, I, D] = r.chance(0.4) ? r.pick([["iron", 0.93, 1.5], ["nickel", 1, 2], ["cobalt", 0.98, 1.7], ["palladium", 0.7, 1.14], ["platinum", 0.6, 0.9], ["copper", 0.7, 0.15], ["aluminum", 0.6, 0.2]] as const) : [r.pick(["a new alloy", "a metal film", "a compound of iron", "a metal under high pressure", "a rare alloy"]), r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1]), r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 1.6, 2, 2.5])] as const;
      const n = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), cost = (n * n) / D * 1000, gain = I * n * n * 1000, ID = I * D, states = `the number D of states at the top of the pile is ${num(D)} for each atom and electron volt, counting one kind of spin`;
      /** Move the electrons over one thin layer at a time, and add up how far each one is lifted. */
      const lift = (much: number) => area((x) => x / D - -x / D, 0, much, 400) * 1000;
      /** Count the pairs of opposite spins before and after, for 5 electrons in each pile. */
      const saved = (much: number) => (5 * 5 - (5 + much) * (5 - much)) * I * 1000;
      if (level === 1) {
        if (r.chance(0.6)) return {
          question: `In ${metal}, ${states}. You take ${num(n)} electrons for each atom off the down pile and put them on the up pile. How much energy does the lifting cost, in thousandths of an electron volt for each atom?`,
          right: { value: cost, why: `The cost is n²/D = ${num(n)}² / ${num(D)} = ${num(cost / 1000)} eV, or ${num(cost)} thousandths.` },
          wrong: [
            { value: (n / D) * 1000, why: `${num(n / D)} eV is how far each electron is lifted. There are ${num(n)} of them for each atom.`, mistake: "stopped-early", work: [`${num(n)} / ${num(D)} = ${num(n / D)} eV`] },
            { value: n * n * D * 1000, why: "You multiplied by D. But the more crowded the states are, the thinner the layer is and the less the lifting costs.", mistake: "upside-down", work: [`${num(n)}² × ${num(D)} = ${num(n * n * D)} eV`] },
            { value: cost / 2, why: "You lifted the electrons only as far as the old top. But they go above it, by another half layer on average.", mistake: "one-part-only", work: [`½ × ${num(n)}² / ${num(D)} = ${num(cost / 2000)} eV`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "How thick is a layer of n electrons? On average each one is lifted by that much. Then multiply by how many there are." },
          solution: [`D is ${num(D)} for each electron volt, so ${num(n)} electrons fill a layer ${num(n)} / ${num(D)} = ${num(n / D)} eV thick.`, `On average they start half a layer below the old top and end half a layer above it, so each one is lifted by ${num(n / D)} eV.`, `There are ${num(n)} of them for each atom: ${num(n)} × ${num(n / D)} = ${num(cost / 1000)} eV, or ${num(cost)} thousandths.`],
          sense: "Twice as many electrons would cost four times as much, because each one would also have to be lifted twice as far.",
          proof: () => lift(n),
        };
        return {
          question: `In ${metal} each pair of opposite spins costs ${num(I)} eV more than a pair of equal ones. Now ${num(n)} electrons for each atom flip from down to up. How much energy does this save, in thousandths of an electron volt for each atom?`,
          right: { value: gain, why: `There are n² = ${num(n * n)} fewer pairs of opposite spins, and each one saves ${num(I)} eV. That's ${num(gain)} thousandths.` },
          wrong: [
            { value: I * n * 1000, why: "You let the saving grow in proportion to the number. But the pairs that disappear go as the square, n².", mistake: "grows-evenly", work: [`${num(I)} × ${num(n)} = ${num(I * n)} eV`] },
            { value: 2 * gain, why: "You counted the pairs twice. (N/2 + n) × (N/2 − n) is N²/4 − n², so n² of them are gone, and that's all.", mistake: "upside-down", work: [`2 × ${num(I)} × ${num(n)}² = ${num(gain / 500)} eV`] },
            { value: ((n * n) / I) * 1000, why: "You divided by the energy of a pair. But the more each pair saves, the more you save in all.", mistake: "upside-down", work: [`${num(n)}² / ${num(I)} = ${num((n * n) / I)} eV`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "How many fewer pairs of opposite spins are there? Multiply out (N/2 + n) (N/2 − n)." },
          solution: ["At first there are N/2 up and N/2 down, which makes N/2 × N/2 = N²/4 pairs of opposite spins.", "After the flip there are (N/2 + n) (N/2 − n) = N²/4 − n². So n² pairs are gone, whatever N is.", `That's ${num(n)}² = ${num(n * n)} pairs, and each one saves ${num(I)} eV, which makes ${num(gain / 1000)} eV, or ${num(gain)} thousandths.`],
          sense: "The saving comes from electrons with the same spin staying out of each other's way.",
          proof: () => saved(n),
        };
      }
      if (level === 2) {
        const net = gain - cost;
        if (Math.abs(net) < 0.12 * Math.max(gain, cost)) return null;
        const wins = net > 0;
        return {
          question: `In ${metal}, ${states}. Each pair of opposite spins that disappears saves ${num(I)} eV. Now ${num(n)} electrons for each atom flip from down to up. How does the energy of each atom change in all, in thousandths of an electron volt?`,
          right: { text: `It ${wins ? "falls" : "rises"} by ${num(Math.abs(net), 4)}`, value: net, why: `You save ${num(gain, 4)}, and the lifting costs ${num(cost, 4)}. ${wins ? "The saving is larger" : "The cost is larger"}, by ${num(Math.abs(net), 4)}.` },
          wrong: [
            { text: `It ${wins ? "rises" : "falls"} by ${num(Math.abs(net), 4)}`, value: -net, why: `The size is right, but you switched the two sides. Here the ${wins ? "saving" : "cost"} is the larger one.`, mistake: "upside-down", work: [`Cost ${num(gain, 4)}, saving ${num(cost, 4)}`] },
            { text: `It falls by ${num(gain, 4)}`, value: gain, why: "That's only the saving. The electrons also have to be lifted, and that costs energy.", mistake: "one-part-only", work: [`${num(I)} × ${num(n)}² = ${num(gain / 1000, 4)} eV`] },
            { text: `It rises by ${num(cost, 4)}`, value: -cost, why: "That's only the lifting. Pairs of opposite spins disappear too, and that saves energy.", mistake: "one-part-only", work: [`${num(n)}² / ${num(D)} = ${num(cost / 1000, 4)} eV`] },
          ],
          solution: [`Cost: n²/D = ${num(n)}² / ${num(D)} = ${num(cost / 1000, 4)} eV, or ${num(cost, 4)} thousandths.`, `Gain: I n² = ${num(I)} × ${num(n)}² = ${num(gain / 1000, 4)} eV, or ${num(gain, 4)} thousandths.`, `Gain minus cost is ${num(gain, 4)} − ${num(cost, 4)} = ${num(net, 4)}. So the energy ${wins ? "falls" : "rises"} by ${num(Math.abs(net), 4)} thousandths of an electron volt.`],
          sense: `Check it with I × D = ${num(I)} × ${num(D)} = ${num(ID)}. It's ${wins ? "more" : "less"} than 1, so flipping ${wins ? "pays off, and the metal magnetizes itself" : "doesn't pay off, and nothing happens by itself"}.`,
          proof: () => saved(n) - lift(n),
        };
      }
      if (ID >= 0.95 || ID < 0.1) return null;
      if (r.chance(0.5)) {
        const more = 100 * (1 / ID - 1);
        return {
          question: `In ${metal} I × D is ${num(I)} × ${num(D)} = ${num(ID)}, so it isn't a magnet by itself. Suppose we could crowd the states at the top closer together without changing I. By how many percent would D have to grow, at least, for the metal to magnetize itself?`,
          right: { value: more, why: `D has to reach 1/I = ${num(1 / I)}. That's ${num(1 / I)} / ${num(D)} = ${num(1 / ID)} times as much, so it has to grow by ${num(more)}%.` },
          wrong: [
            { value: 100 * (1 - ID), why: `You took the ${num(1 - ID)} missing from 1 as the answer. But the percentage is counted from the D there is now, and that's smaller.`, mistake: "grows-evenly", work: [`1 − ${num(ID)} = ${num(1 - ID)}`] },
            { value: 100 / ID, why: "That's how large D has to be, in percent of what it is now. The question is how much it has to grow.", mistake: "stopped-early", work: [`1 / ${num(ID)} = ${num(1 / ID)}`] },
            { value: 100 * (1 / I - D), why: "You gave the difference between the two values of D. To get percent, you have to divide it by what D is now.", mistake: "stopped-early", work: [`${num(1 / I)} − ${num(D)} = ${num(round(1 / I, 4) - D)}`] },
          ],
          typed: { unit: "%", hint: "The border is at I × D = 1. What D does that take, and how much more is it than now?" },
          solution: ["Flipping pays off as soon as the gain I n² is larger than the cost n²/D, so the border is I × D = 1.", `With I = ${num(I)}, that takes D = 1 / ${num(I)} = ${num(1 / I)}.`, `Now D is ${num(D)}. ${num(1 / I)} / ${num(D)} = ${num(1 / ID)}, so D must grow by ${num(more)}%.`],
          sense: ID > 0.7 ? "That isn't so far away. Palladium is like this, and a little iron or cobalt in it is enough to make it magnetic." : "That's a long way to go, and most metals are like this.",
          // Raise D bit by bit until moving a few electrons no longer costs anything.
          proof: () => 100 * (solve((d) => saved(0.1) - area((x) => (2 * x) / d, 0, 0.1, 200) * 1000, 0.01, 50) / D - 1),
        };
      }
      const help = 1 / (1 - ID);
      return {
        question: `${capital(metal)} isn't a magnet by itself, because I × D is ${num(I)} × ${num(D)} = ${num(ID)}. But when an outside field flips some spins, the pairs it saves help it along. How many times as large is the response as it would be if equal spins saved nothing (I = 0)?`,
        right: { value: help, why: `The field only has to pay what the gain doesn't cover, and that's 1 − ${num(ID)} = ${num(1 - ID)} of the cost. So it flips 1 / ${num(1 - ID)} = ${num(help)} times as many.` },
        wrong: [
          { value: 1 + ID, why: "That's only the first round of help. The spins it flips help again, and so on.", mistake: "one-part-only", work: [`1 + ${num(ID)} = ${num(1 + ID)}`] },
          { value: 1 / ID, why: "You divided by I × D, and then a metal with more help would respond less. What counts is how much of the cost is left.", mistake: "upside-down", work: [`1 / ${num(ID)} = ${num(1 / ID)}`] },
          { value: 1, why: "That would be right if the gain did nothing as long as I × D is below 1. It doesn't pay for everything, but it does pay part of the cost.", mistake: "one-part-only", work: ["Below 1 nothing happens, so no help"] },
        ],
        typed: { unit: "times", hint: "What fraction of the cost does the gain not cover? That's all the field has to pay." },
        solution: [`Flipping n electrons costs n²/D, and you get I n² of that back. What's left is (n²/D) × (1 − I D) = ${num(1 - ID)} of the cost.`, "The field pays the rest, and its help grows in proportion to n. So the flipping stops where the slope of the cost matches the push of the field.", `If the cost is only ${num(1 - ID)} times as steep, that point is 1 / ${num(1 - ID)} = ${num(help)} times as far out.`],
        sense: `You can also add up the rounds of help: 1 + ${num(ID)} + ${num(ID * ID)} and so on gives the same ${num(help)}. At I × D = 1 it would never end, and that's where the metal becomes a magnet.`,
        // Find the lowest point of the energy in a weak field, with the help and without it.
        proof: () => { const push = 0.001, rest = (i: number) => solve((q) => slope((x) => (x * x) / D - i * x * x - push * x, q, 1e-5), 0, 10); return rest(I) / rest(0); },
      };
    },
  },
  {
    id: "price-of-order", name: "The price of breaking the order",
    spot: "You know how much of the magnetization is left, or how close the temperature is to the Curie temperature, and you're asked for the energy, the heat or the order itself.",
    teach: [
      "At a dance everybody holds hands with everybody. If one in ten goes home, how many pairs break up? More than a tenth, because each person who leaves breaks up many pairs. With 90 percent of the people there, only 0.9 × 0.9 = 81 percent of the pairs are left.",
      "Lined-up spins hold each other in pairs like that, so their energy goes as the square of the order. When half of the magnetization is left, only a quarter of the energy is left, and you've already paid three quarters of the price.",
      "The whole price for one spin is ½ k T_c. Why the half? At full order the push on one spin is worth k T_c. But spins hold each other, so if you charged each one the full amount, you'd count every pair twice.",
      "Near the Curie temperature the square of the order goes down in a straight line, 3 × (1 − T/T_c), and the order itself is the square root of that. At 1 percent below T_c the square is 0.03, and there's still 17 percent of the order left. So the last bit disappears very steeply, and that's where iron swallows the most heat: 1.5 k for each spin and each degree.",
    ],
    see: {
      demo: { plot: "spinheat" },
      guess: "This is iron, with a Curie temperature of 1,043 K. Read off how much is lined up at 900 K, 1,000 K and 1,040 K. Does it fall evenly? And where along the way does one more degree take the most extra heat?",
      saw: "It's 61%, 35% and 9%. The last 43 degrees take away as much as the first 870 did together. The extra heat keeps growing, up to 1.5 k just below 1,043 K, and beyond that there's nothing left to pay.",
    },
    plan: [
      "Do you need the order or its energy? The energy goes as the square of the order.",
      "What's been paid and what's still to be paid add up to 100 percent.",
      "Near T_c the square of the order is 3 × (1 − T/T_c). Take the square root to get the order.",
      "For joules, use ½ k T_c for each spin at full order, or 1.5 k for each degree close to T_c. Then multiply by the number of spins.",
    ],
    say: {
      ask: "Why does iron need so much extra heat just below 770 °C, and none just above?",
      points: ["Lined-up spins have less energy, so breaking the order takes heat", "Far below the Curie temperature the order hardly changes", "Close to it the order falls very steeply, so each degree breaks a lot of it", "Above it there's no order left to break"],
      model: "Spins that agree have less energy, so you have to pay with heat to break up their order. Far below 770 degrees, each degree breaks only a little of it. As you get closer, the order falls faster and faster, so each degree costs more. At 770 it's all gone, so there's nothing left to break, and the extra cost suddenly drops to zero.",
    },
    step: "Paying to break the order",
    before: { lesson: "ferromagnetism", what: "the two curves that cross, tanh x and (T/T_c) x, and how the crossing slides down to zero at the Curie temperature" },
    make: (r, level): Made | null => {
      const [metal, Tc, spins] = r.pick([["iron", 1043, 1.08e25], ["nickel", 627, 1.03e25], ["cobalt", 1388, 1.02e25], ["gadolinium", 293, 3.83e24]] as const);
      /** Break the order bit by bit, from `from` down to `to`. The push on a spin is k T_c times the order that is left. */
      const paid = (from: number, to: number) => area((m) => m, to, from, 400);
      if (level === 1) {
        const pct = r.pick([95, 90, 85, 80, 75, 70, 60, 55, 50, 45, 40, 30, 25, 20]), m = pct / 100, ask = r.int(0, 2), which = r.pick(["A piece of iron", "A nickel wire", "A cobalt magnet", "A bar of steel", "A gadolinium disk", "An alloy"]);
        if (ask < 2) {
          const left = 100 * m * m, value = ask ? left : 100 - left;
          return {
            question: `${which} is warmed until ${pct}% of the full magnetization is left inside its domains. How much of the energy for breaking the order ${ask ? "is still to be paid" : "has been paid by then"}, in percent of the whole?`,
            right: { value, why: `The energy goes as the square, and ${num(m)}² = ${num(m * m)}. So ${num(left)}% is still to be paid${ask ? "" : `, and ${num(100 - left)}% has been paid`}.` },
            wrong: [
              { value: ask ? pct : 100 - pct, why: "You let the energy fall in proportion to the order. But it goes as the square, because the spins hold each other in pairs.", mistake: "grows-evenly", work: [ask ? `${pct}% left, so ${pct}% to be paid` : `100 − ${pct} = ${100 - pct}`] },
              { value: ask ? 100 - left : left, why: ask ? "That's what has been paid already. The question is about the rest." : "That's what is still to be paid. The question is what has been paid already.", mistake: "stopped-early", work: [ask ? `100 − ${num(left)} = ${num(100 - left)}` : `${num(m)}² = ${num(m * m)}`] },
              { value: ask ? 100 * Math.sqrt(m) : 100 * (1 - Math.sqrt(m)), why: "You took the square root, but you need the square. When fewer spins are lined up, there's a lot less energy left, not just a little less.", mistake: "upside-down", work: [`√${num(m)} = ${num(Math.sqrt(m))}`] },
            ],
            typed: { unit: "%", hint: `The energy still held in the order goes as its square. What is ${num(m)} × ${num(m)}?` },
            solution: ["Each spin is held by a push that grows with the order, and the number of lined-up spins grows with it too. So the energy goes as the square of the order.", `${num(m)}² = ${num(m * m)}, so ${num(left)}% of the whole energy is still in the order, and that has yet to be paid.`, ...(ask ? [] : [`So 100 − ${num(left)} = ${num(100 - left)}% has been paid.`])],
            sense: m >= 0.5 ? `Only ${100 - pct}% of the order is gone, but ${num(100 - left)}% of the energy has been paid. The first bits of order are the most expensive ones.` : "There's not much order left, and even less of its energy.",
            proof: () => 100 * (ask ? paid(m, 0) : paid(1, m)) / paid(1, 0),
          };
        }
        const x = r.pick([10, 19, 20, 25, 30, 36, 40, 50, 51, 60, 64, 70, 75, 80, 84, 90, 91, 96]), rest = Math.sqrt(1 - x / 100);
        return {
          question: `${which} is warmed until ${x}% of the energy for breaking its order has been paid. How much of the full magnetization is left inside its domains, in percent?`,
          right: { value: 100 * rest, why: `${100 - x}% of the energy is left, and that's the square of the order. So the order is √${num(1 - x / 100)} = ${num(rest)}, or ${num(100 * rest)}%.` },
          wrong: [
            { value: 100 - x, why: "That's the energy that's left. The order is the square root of it.", mistake: "stopped-early", work: [`100 − ${x} = ${100 - x}`] },
            { value: 100 * (1 - x / 100) ** 2, why: "You squared, but you need the square root. The energy is the square of the order, so the order is the root of the energy.", mistake: "upside-down", work: [`${num(1 - x / 100)}² = ${num((1 - x / 100) ** 2)}`] },
            { value: 100 * Math.sqrt(x / 100), why: `You took the root of the ${x}% that has been paid. But the spins still lined up belong to the part that hasn't been paid.`, mistake: "one-part-only", work: [`√${num(x / 100)} = ${num(Math.sqrt(x / 100))}`] },
          ],
          typed: { unit: "%", hint: "How much of the energy is left? That's the square of the order." },
          solution: [`If ${x}% has been paid, ${100 - x}% of the energy is still held in the order.`, "That energy goes as the square of the order, so to get the order we take the square root.", `√${num(1 - x / 100)} = ${num(rest)}, which is ${num(100 * rest)}%.`],
          sense: `The order is always larger than its square here: ${num(100 * rest)}% of the order holds ${100 - x}% of the energy.`,
          proof: () => 100 * solve((q) => paid(1, q) / paid(1, 0) - x / 100, 0, 1),
        };
      }
      if (level === 2) {
        const below = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), eps = below / Tc;
        if (eps > 0.02) return null;
        const sq = 3 * eps, m = 100 * Math.sqrt(sq), byPercent = r.chance(0.3), pc = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 1.8, 2]), e = byPercent ? pc / 100 : eps, square = 3 * e, share = 100 * Math.sqrt(square);
        return {
          question: byPercent ? `A magnet is warmed to ${num(pc)}% below its Curie temperature, counted from absolute zero. In the simple theory, how much of its full magnetization is left inside the domains, in percent?` : `${capital(metal)} has a Curie temperature of ${num(Tc)} K. ${r.pick(["It is warmed to", "A piece of it sits in an oven at", "On cooling it has reached"])} ${num(Tc - below)} K, ${below === 1 ? "one degree" : `${below} degrees`} below that. In the simple theory, how much of its full magnetization is left inside the domains, in percent?`,
          right: { value: byPercent ? share : m, why: `1 − T/T_c is ${num(e)}. Three times that is ${num(square)}, and the root is ${num(Math.sqrt(square))}: ${num(share)}%.` },
          wrong: [
            { value: 100 * square, why: "That's the square of the order. You still have to take the square root.", mistake: "stopped-early", work: [`3 × ${num(e)} = ${num(square)}`] },
            { value: 100 * Math.sqrt(e), why: "You left out the 3. It comes from the way tanh x bends, x − x³/3.", mistake: "one-part-only", work: [`√${num(e)} = ${num(Math.sqrt(e))}`] },
            { value: 100 * e, why: "You let the order go down evenly with the temperature. But near the Curie temperature it holds on for a while and then falls off a cliff.", mistake: "grows-evenly", work: [`${num(100 * e)}% before the end, ${num(100 * e)}% left`] },
          ],
          typed: { unit: "%", hint: "Start with 1 − T/T_c. Three times that is the square of the order, so then take the square root." },
          solution: [byPercent ? `${num(pc)}% below the Curie temperature means 1 − T/T_c = ${num(e)}.` : `1 − T/T_c = ${below} / ${num(Tc)} = ${num(e)}.`, "Near T_c the two curves of the theory give: square of the order = 3 × (1 − T/T_c).", `3 × ${num(e)} = ${num(square)}, and √${num(square)} = ${num(Math.sqrt(square))}.`, `So ${num(share)}% is left.`],
          sense: `Only ${num(100 * e, 2)}% of the way is left, and there's still ${num(share, 2)}% of the order. All of it goes in this last short stretch.`,
          proof: () => 100 * order(1 - e),
        };
      }
      const kg = r.pick([0.1, 0.2, 0.5, 1, 2]), k = BOLTZMANN;
      if (r.chance(0.5)) {
        const last = r.pick([2, 3, 4, 5, 6, 8]);
        if (last / Tc > 0.0105) return null;
        const N = spins * kg, heat = 1.5 * k * last * N;
        return {
          question: `${num(kg)} kg of ${metal} holds ${sci(N)} atoms. Count one spin for each atom, as the simple theory does. How much extra heat, in joules, does it take to break the order over the last ${last} degrees below the Curie temperature? (k = 1.38 × 10⁻²³ J for each degree.)`,
          right: { value: heat, why: `Close to T_c, each spin takes 1.5 k for each degree: 1.5 × 1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(heat)} J.` },
          wrong: [
            { value: heat / 1.5, why: "You counted one k for each spin and degree. Close to the Curie temperature it's 1.5 k.", mistake: "one-part-only", work: [`1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(heat / 1.5)} J`] },
            { value: heat / last, why: `That's for one degree, and there are ${last} of them.`, mistake: "stopped-early", work: [`1.5 × 1.38 × 10⁻²³ × ${sci(N)} = ${num(heat / last)}`] },
            { value: 2 * heat, why: "You used the full push, 3 k for each degree. That counts every pair of spins twice.", mistake: "upside-down", work: [`3 × 1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(2 * heat)} J`] },
            { value: heat / 10, why: "You lost a power of ten along the way.", mistake: "power-slip", work: [`${num(heat)} came out as ${num(heat / 10)}`] },
          ],
          typed: { unit: "J", hint: "In the simple theory, how high is the cliff for one spin and one degree? Multiply that by the number of degrees and the number of spins." },
          solution: ["Close to the Curie temperature the energy of one spin is −(3/2) k (T_c − T), so each degree takes 1.5 k.", `For one spin and ${last} degrees: 1.5 × 1.38 × 10⁻²³ × ${last} = ${sci(1.5 * k * last)} J.`, `For ${sci(N)} spins: ${sci(1.5 * k * last)} × ${sci(N)} = ${num(heat)} J.`],
          sense: `Warming the metal itself, so that its atoms jiggle more, takes about 3 k for each atom and degree. That's ${num(2 * heat)} J here, so the magnetism adds about half as much again, which is easy to measure.`,
          // The energy that is still in the order at the start of the stretch, from the two curves themselves.
          proof: () => { const m = order(1 - last / Tc); return paid(m, 0) * k * Tc * N; },
        };
      }
      const share = r.pick([0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 1]), N = spins * kg, all = 0.5 * k * Tc * N, need = all * share * share / 1000;
      return {
        question: `${num(kg)} kg of ${metal}, with ${sci(N)} atoms and a Curie temperature of ${num(Tc)} K, ${share === 1 ? "is at full order" : `has ${num(100 * share)}% of its order left`}. Count one spin for each atom. How many kilojoules does it take to break ${share === 1 ? "all of the order" : "what is left of the order"}? (k = 1.38 × 10⁻²³ J for each degree.)`,
        right: { value: need, why: `Full order is worth ½ k T_c for each spin, which is ${num(all / 1000)} kJ in all.${share === 1 ? "" : ` With ${num(100 * share)}% of the order left, ${num(share)}² = ${num(share * share)} of that remains, or ${num(need)} kJ.`}` },
        wrong: [
          { value: 2 * need, why: "You charged each spin the full k T_c. But spins hold each other in pairs, so that pays for every pair twice.", mistake: "upside-down", work: [`1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)}${share === 1 ? "" : ` × ${num(share * share)}`} = ${num(2 * need * 1000)} J`] },
          ...(share === 1 ? [] : [
            { value: (all * share) / 1000, why: "You let the energy fall in proportion to the order. But it goes as the square.", mistake: "grows-evenly", work: [`${num(all / 1000)} × ${num(share)} = ${num((all * share) / 1000)} kJ`] },
            { value: all / 1000, why: `That's the price for full order. Here only ${num(100 * share)}% of it is left, so part of the price has been paid already.`, mistake: "one-part-only", work: [`½ × 1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)} = ${num(all)} J`] },
          ]),
          { value: need * 1000, why: "That's in joules, and the question asks for kilojoules.", mistake: "power-slip", work: [`${num(need * 1000)} J`] },
          { value: (1.5 * k * Tc * N * share * share) / 1000, why: "The 1.5 k for each degree is only right close to the Curie temperature. Over the whole way it's ½ k T_c.", mistake: "grows-evenly", work: [`1.5 × 1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)}${share === 1 ? "" : ` × ${num(share * share)}`} = ${num(1.5 * k * Tc * N * share * share)} J`] },
        ],
        typed: { unit: "kJ", hint: "For one spin at full order it's ½ k T_c. The energy goes as the square of the order." },
        solution: [`One spin at full order: ½ k T_c = ½ × 1.38 × 10⁻²³ × ${num(Tc)} = ${sci(0.5 * k * Tc)} J.`, `All of them: ${sci(0.5 * k * Tc)} × ${sci(N)} = ${num(all)} J, or ${num(all / 1000)} kJ.`, share === 1 ? "The order is full, so the whole price has to be paid." : `The energy goes as the square of the order, and ${num(share)}² = ${num(share * share)}. So there's ${num(all / 1000)} × ${num(share * share)} = ${num(need)} kJ left to pay.`],
        sense: "For comparison, melting a kilogram of iron takes about 250 kJ. So the magnetic order holds a good deal of energy, but much less than what holds the crystal together.",
        proof: () => (paid(share, 0) * k * Tc * N) / 1000,
      };
    },
  },
  {
    id: "best-stripe", name: "The best width of the stripes",
    spot: "Domains and walls, what the walls and the outside field cost, how thick a slab is or how large a grain.",
    teach: [
      "Suppose you fold a large wet cloth into strips to dry it. With a few wide folds it dries badly, and with many narrow ones you spend a lot of time folding. The best width is somewhere in between. Whenever one cost grows with the width and another shrinks with it like one over the width, the best place is where the two are equal.",
      "Here are the numbers for a slab of iron 1 cm thick. On each square meter, the field outside costs half a joule for every micrometer of stripe width, and the walls cost 30 joules divided by the width in micrometers. At 2 µm that's 1 + 15, and at 30 µm it's 15 + 1. At 7.7 µm it's 3.9 + 3.9, and no other width is cheaper.",
      "Now make the slab four times as thick. Every wall is four times as high, so at the old width the walls would cost four times as much, and the two costs wouldn't match any more. Make the stripes twice as wide. Now the field costs twice as much, and the walls do too, because they're four times as high but there are only half as many. The costs are equal again. So the width goes as the square root of the thickness.",
      "In a tiny grain, the best stripe would be wider than the grain itself. Then a wall doesn't pay off at all, and the whole grain is one domain.",
    ],
    see: {
      demo: { plot: "domainwidth" },
      guess: "Set the wall cost to 3 mJ/m² and the slab to 4 mm, and read the best width. Then make the slab 16 mm, four times as thick. Will the stripes be four times as wide?",
      saw: "They go from 4.9 to 9.8 µm, only twice as wide. Look at where the two cost curves cross, too. It's exactly under the lowest point of their sum.",
    },
    plan: [
      "Name the two costs: the field outside, which grows with the width, and the walls, which cost less the wider the stripes are.",
      "At the best width the two costs are equal.",
      "Set them equal and solve for the width. It comes out as a square root.",
      "To compare two cases, take the square root of the factors for thickness and wall cost, and divide by the factor for the magnetization, without a root.",
    ],
    say: {
      ask: "If domains save the energy of the outside field, why aren't they as thin as atoms?",
      points: ["Every border between two domains is a wall, where neighbors don't quite agree", "Each square meter of wall costs energy", "Thinner stripes need more walls", "The best width is where one more wall would cost as much as it saves"],
      model: "Because every border costs something. In a wall the spins turn little by little from up to down, so neighbors there don't quite agree, and that costs energy. Thinner stripes save more of the outside field, but they need more walls. At some width the next wall would cost more than it saves, and that's where the iron stops splitting.",
    },
    step: "Why break up into regions?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([2, 3, 4, 5]), w = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), l = r.pick([1, 2, 3, 4, 5]), grow = r.chance(0.55), metal = r.pick(["silicon steel", "a nickel alloy", "a cobalt alloy", "a new alloy"]);
        const from = grow ? l : l * k * k, to = grow ? l * k * k : l, first = grow ? w : w * k, second = grow ? w * k : w;
        if (Math.max(from, to) > 60) return null;
        return {
          question: `In a slab of ${metal} ${from} mm thick, the best stripes are ${first} micrometers wide. How wide are they in a slab ${to} mm thick, in micrometers?`,
          right: { value: second, why: grow ? `The slab is ${k * k} times as thick, and √${k * k} = ${k}. So the stripes are ${k} times as wide, ${second} µm.` : `The slab is only 1/${k * k} as thick, and the square root of 1/${k * k} is 1/${k}. So the stripes are 1/${k} as wide, ${second} µm.` },
          wrong: [
            { value: grow ? w * k * k : w / k, why: `You let the width change in proportion to the thickness. But it goes as the square root, so it only changes by a factor of ${k}.`, mistake: "grows-evenly", work: [`${first} ${grow ? "×" : "/"} ${k * k} = ${num(grow ? w * k * k : w / k)} µm`] },
            { value: grow ? w / k : w * k * k, why: `You turned it around. A ${grow ? "thicker" : "thinner"} slab has ${grow ? "larger" : "smaller"} walls, so ${grow ? "fewer of them and wider" : "more of them and narrower"} stripes are best.`, mistake: "upside-down", work: [`${first} ${grow ? "/" : "×"} ${k} = ${num(grow ? w / k : w * k * k)} µm`] },
            { value: first, why: "You left the width as it was. But the walls run through the whole thickness, so what they cost changes with it.", mistake: "one-part-only", work: [`The metal is the same, so ${first} µm`] },
          ],
          typed: { unit: "µm", hint: "By what factor does the thickness change? Take the square root of that." },
          solution: [`From ${from} mm to ${to} mm the thickness ${grow ? `grows ${k * k} times` : `shrinks to 1/${k * k}`}.`, "The best width goes as the square root of the thickness, because the walls cost more in a thicker slab, while the field outside costs more with wider stripes.", `√${k * k} = ${k}, so ${first} ${grow ? "×" : "/"} ${k} = ${second} µm.`],
          sense: "The stripes change more slowly than the slab does. For comparison, a hair is about 70 µm thick.",
          // Take a wall cost that gives the first width, then look for the cheapest width in the second slab.
          proof: () => { const wall = (0.5 * first * first) / from; return solve((q) => slope((x) => 0.5 * x + (wall * to) / x, q, 1e-4), 0.05, 500); },
        };
      }
      if (level === 2) {
        const a = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), b = r.pick([5, 8, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 50]), w = Math.sqrt(b / a);
        if (w < 2 || w > 20) return null;
        if (r.chance(0.55)) return {
          question: `A slab is divided into upright stripes. On each square meter, the field outside costs ${num(a)} J for every micrometer of the width, and the walls cost ${b} J divided by the width in micrometers. Which width is the cheapest, in micrometers?`,
          right: { value: w, why: `At the best width both cost the same, so ${num(a)} w = ${b} / w. That gives w² = ${num(b / a)}, and w = ${num(w)} µm.` },
          wrong: [
            { value: b / a, why: `${num(b / a)} is the square of the width. You still have to take the square root.`, mistake: "stopped-early", work: [`${b} / ${num(a)} = ${num(b / a)}`] },
            { value: Math.sqrt(a * b), why: "You multiplied the two numbers. That gives what each cost is at the best width, in joules, and not the width itself.", mistake: "upside-down", work: [`√(${num(a)} × ${b}) = ${num(Math.sqrt(a * b))}`] },
            { value: 2 * w, why: "There's no factor of 2 here. The two costs are equal, and each one appears once.", mistake: "upside-down", work: [`2 × ${num(w)} = ${num(2 * w)} µm`] },
          ],
          typed: { unit: "µm", hint: "At the lowest point the two costs are equal. Write that as an equation for the width w." },
          solution: ["The field costs more as the stripes get wider, and the walls cost less.", `Make w 1% larger, and one cost goes up by 1% while the other goes down by 1%. At the lowest point these changes cancel, so both costs are equal: ${num(a)} w = ${b} / w.`, `Multiply by w and divide by ${num(a)}: w² = ${num(b / a)}.`, `The square root is w = ${num(w)} µm.`],
          sense: `Try another width. At ${num(round(w * 1.5, 2))} µm the two cost ${num(a * round(w * 1.5, 2))} + ${num(b / round(w * 1.5, 2))} J, which is ${num(a * round(w * 1.5, 2) + b / round(w * 1.5, 2))} together. At the best width it's ${num(2 * Math.sqrt(a * b))}.`,
          proof: () => solve((q) => slope((x) => a * x + b / x, q, 1e-4), 0.05, 500),
        };
        const mm = r.pick([1, 2, 4, 5, 8, 10, 12, 16, 20]), wide = r.pick([2, 4, 5, 8, 10]), mJ = r.pick([1, 2, 3, 4, 5]), walls = 1e6 / wide, areaAll = walls * (mm / 1000), J = (areaAll * mJ) / 1000, each = mJ === 1 ? "a thousandth" : `${mJ} thousandths`;
        return {
          question: `A slab ${mm} mm thick, with an area of one square meter, is divided into upright stripes ${wide} µm wide. The walls run through the whole thickness, and a square meter of wall costs ${each} of a joule. How much do all the walls cost together, in joules?`,
          right: { value: J, why: `There are ${num(walls)} walls, each with an area of ${num(mm / 1000)} m². That makes ${num(areaAll)} m² of wall, and at ${each} of a joule for each square meter it costs ${num(J)} J.` },
          wrong: [
            { value: (walls * mJ) / 1000, why: `You gave each wall a whole square meter. It's 1 m long, but only ${mm} mm high.`, mistake: "one-part-only", work: [`${num(walls)} × ${num(mJ / 1000)} = ${num((walls * mJ) / 1000)} J`] },
            { value: J / 1000, why: "You counted the stripes in one millimeter. The slab is a meter wide, so there are a thousand times as many.", mistake: "power-slip", work: [`1,000 / ${wide} = ${num(1000 / wide)} walls`, `${num(1000 / wide)} × ${num(mm / 1000)} × ${num(mJ / 1000)} = ${num(J / 1000)} J`] },
            { value: areaAll, why: "That's how many square meters of wall there are. You still need what they cost.", mistake: "stopped-early", work: [`${num(walls)} × ${num(mm / 1000)} = ${num(areaAll)}`] },
          ],
          typed: { unit: "J", hint: "How many stripes fit into one meter? Each has one wall, 1 m long and as high as the slab is thick." },
          solution: [`In one meter there are 1,000,000 / ${wide} = ${num(walls)} stripes, and just as many walls.`, `Each wall is 1 m long and ${num(mm / 1000)} m high, so together they have ${num(walls)} × ${num(mm / 1000)} = ${num(areaAll)} m².`, `Each square meter costs ${num(mJ / 1000)} J: ${num(areaAll)} × ${num(mJ / 1000)} = ${num(J)} J.`],
          sense: "That's a lot of wall for a slab of one square meter, and it's why the stripes don't keep getting thinner.",
          proof: () => { let sum = 0; for (let x = 0; x < 1000; x++) sum += (1000 / wide) * (mm / 1000) * (mJ / 1000); return sum; },
        };
      }
      if (r.chance(0.5)) {
        // What the rule of the lesson gives for iron: 8 µm at 10 mm.
        const [l1, w1] = r.pick([[1, 2.5], [4, 5], [10, 8], [16, 10]] as const), kl = r.pick([1, 4, 9, 0.25]), kg = r.pick([0.5, 1, 2, 3, 4]), kM = r.pick([0.3, 0.5, 0.6, 0.8]), w2 = (w1 * Math.sqrt(kl * kg)) / kM, l2 = l1 * kl;
        if (Math.abs(w2 / w1 - 1) < 0.1 || (kl === 1 && kg === 1)) return null;
        return {
          question: `In a slab of iron ${l1} mm thick the best stripes are ${w1} µm wide. A second metal has ${num(100 * kM)}% of iron's magnetization, and a square meter of its walls costs ${kg === 1 ? "just as much" : kg < 1 ? "half as much" : `${kg} times as much`}. The cost of the field outside goes as the square of the magnetization. How wide are the best stripes in a slab of this metal ${num(l2)} mm thick, in micrometers?`,
          right: { value: w2, why: `w² goes as wall cost × thickness / magnetization². Compared with iron that's ${num(kg)} × ${num(kl)} / ${num(kM)}² = ${num((kg * kl) / kM ** 2)}. The square root is ${num(w2 / w1)}, so the width is ${num(w2)} µm.` },
          wrong: [
            { value: w1 * Math.sqrt(kl * kg), why: "You left out the magnetization. In a weaker magnet the field outside costs less, so the stripes can be wider.", mistake: "one-part-only", work: [`${w1} × √${num(kl * kg)} = ${num(w1 * Math.sqrt(kl * kg))} µm`] },
            { value: (w1 * kl * kg) / kM ** 2, why: "That's the factor for the square of the width. You still have to take the square root.", mistake: "grows-evenly", work: [`${w1} × ${num((kl * kg) / kM ** 2)} = ${num((w1 * kl * kg) / kM ** 2)} µm`] },
            { value: w1 * Math.sqrt(kl * kg) * kM, why: "You multiplied by the magnetization. But the weaker the magnet, the less you save by splitting it up, so the stripes get wider.", mistake: "upside-down", work: [`${w1} × √${num(kl * kg)} × ${num(kM)} = ${num(w1 * Math.sqrt(kl * kg) * kM)} µm`] },
          ],
          typed: { unit: "µm", hint: "Set the two costs equal, with magnetization² × width on one side and wall cost × thickness / width on the other." },
          solution: ["The field outside costs magnetization² × width, and the walls cost wall cost × thickness / width. At the best width the two are equal.", "So width² goes as wall cost × thickness / magnetization².", `Compared with iron: ${num(kg)} × ${num(kl)} / ${num(kM)}² = ${num((kg * kl) / kM ** 2)}.`, `The square root of that is ${num(w2 / w1)}, so the width is ${w1} × ${num(w2 / w1)} = ${num(w2)} µm.`],
          sense: w2 > w1 ? "That's wider than in iron. A weak magnet has little field energy to save, so it doesn't bother with as many walls." : "That's narrower than in iron, because here the walls are cheap or the slab is thin.",
          proof: () => { const iron = (0.5 * w1 * w1) / l1; return solve((q) => slope((x) => 0.5 * kM * kM * x + (iron * kg * l2) / x, q, 1e-4), 0.05, 2000); },
        };
      }
      const w0 = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), mm = r.pick([1, 2, 4, 5, 8, 10, 20]), size = (w0 * w0) / (mm * 1000), nm = size * 1000;
      if (nm < 10 || nm > 500) return null;
      return {
        question: `In a slab of some magnetic material ${mm} mm thick, the best stripes are ${w0} µm wide. The width goes as the square root of the thickness. How small would a grain have to be to be only as large as its own best stripe, so that a wall no longer pays off? Assume the same rule holds down to that size, and answer in billionths of a meter (nm).`,
        right: { value: nm, why: `w² / thickness always stays the same, here ${w0}² / ${num(mm * 1000)} = ${num(size)} µm. When width and thickness are equal, w² / w = w, so both are ${num(size)} µm, or ${num(nm)} nm.` },
        wrong: [
          { value: w0 * 1000, why: `${w0} µm is the best width in the thick slab. In a small grain the best stripe is much narrower, because it shrinks too, only more slowly than the grain.`, mistake: "one-part-only", work: [`${w0} µm = ${num(w0 * 1000)} nm`] },
          { value: nm / 1000, why: "That's in micrometers. A micrometer is 1,000 nm.", mistake: "power-slip", work: [`${w0}² / ${num(mm * 1000)} = ${num(size)}`] },
          { value: w0 / mm, why: "You divided the width itself by the thickness. But the width goes as the square root, so it's the square of the width that stays in proportion to the thickness.", mistake: "grows-evenly", work: [`${w0} / ${num(mm * 1000)} = ${num(w0 / (mm * 1000))} µm = ${num(w0 / mm)} nm`] },
        ],
        typed: { unit: "nm", hint: "Width² divided by thickness is always the same number. What does it become when width and thickness are equal?" },
        solution: ["The width goes as the square root of the thickness, so width² / thickness is the same number for every size.", `In the slab it's ${w0}² / ${num(mm * 1000)} µm = ${num(size)} µm.`, "In the grain we're looking for, width and thickness are equal, so width² / thickness is the width itself.", `So its size is ${num(size)} µm = ${num(nm)} nm.`],
        sense: `That's about ${num(round(nm / 0.25, 2))} atoms in a row. Grains of about this size have no walls, so they're hard to flip, and that's one way to make a strong permanent magnet.`,
        // Shrink the grain until the cheapest stripe is as wide as the grain.
        proof: () => { const wall = (0.5 * w0 * w0) / (mm * 1000), best = (thick: number) => solve((q) => slope((x) => 0.5 * x + (wall * thick) / x, q, 1e-5 * q), 1e-5, 1e4); return 1000 * solve((d) => d - best(d), 1e-4, 100); },
      };
    },
  },
  {
    id: "easy-lines", name: "Only the part along H counts",
    spot: "Spins lie along the easy lines of a crystal while the field points another way, and you're asked how much you measure. Or a transformer hums.",
    teach: [
      "If you tilt an umbrella in the rain, it keeps less of the ground dry than when you hold it straight, even though the umbrella is as large as ever. It's the same with spins. Each one has its full strength, but it lies along an easy line of the crystal. Along your field you measure only its shadow, which is the cosine of the angle in between.",
      "In iron the easy lines are the edges of the cube. If you point a field along the diagonal of a face, the nearest edges lean 45° away, and cos 45° is 0.707. A weak field can only move the walls until all the spins lie along the nearest easy lines, and that gives 71 percent. For the rest it has to pull the spins away from their easy lines, and that takes a strong field.",
      "You can do any direction without angles. Say the field goes 3 steps along one edge, 2 along the second and 1 along the third. That line is √(9 + 4 + 1) = 3.74 steps long, and 3 of them lie along the nearest edge. So the fraction is 3/3.74, or 80 percent.",
      "The link between spins and crystal has a second effect. Iron gets a few millionths longer when it's magnetized, no matter which end is north. So it stretches twice in each cycle of the current, and that's why a transformer hums at twice the frequency of its supply.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Set the arrow to 4 m east and 0 m north, and think of it as one spin on its easy line. The first number, x′, is the part that counts along a direction that leans away by the angle. At 0° all 4 count, and at 90° nothing does. How much will count at 45°, halfway between? Half of it?",
      saw: "At 45° it's still 2.83 of 4, or 71 percent. The first degrees cost hardly anything, and the last ones cost the most. You have to go to 60° before you're down to half.",
    },
    plan: [
      "Find the easy lines of this crystal. They're the edges in iron, corner to corner in nickel, and a single line in cobalt.",
      "Which of them is nearest to H? That's where the spins lie after a weak field.",
      "Take the cosine of the angle in between. If the direction is given in steps along the edges, divide the steps along the easy line by the whole length.",
      "If there are several groups of grains, take the average, weighted by how much of the iron each one makes up.",
    ],
    say: {
      ask: "In a weak field an iron crystal gets to 71 percent and then almost stops. What is it waiting for?",
      points: ["All the walls have already been moved out", "The spins lie along the nearest easy lines, 45° away from the field", "You only measure the part along the field, cos 45°", "To get more, the spins have to leave their easy lines, and that takes a strong field"],
      model: "The easy part is done. The walls are gone, and every spin lies along one of the easy lines nearest to the field. But those lines lean 45 degrees away, so only 71 percent of each spin counts along the field. To get the rest, you have to pull all the spins away from their easy lines, and the crystal holds on to them. That takes a field hundreds of times stronger.",
    },
    step: "Easy lines, hard lines, and a hum",
    before: { lesson: "vectors", what: "how to find the part of an arrow that lies along another direction" },
    make: (r, level): Made | null => {
      const deg = Math.PI / 180;
      if (level === 1) {
        if (r.chance(0.25)) {
          const f = r.pick([50, 60, 400, 25, 40, 75, 100, 120, 150, 200, 500, 1000]), what = r.pick(["The iron core of a transformer", "The core of a choke coil", "An iron rod in a coil", "The iron of a motor that stands still"]);
          return {
            question: `${what} is magnetized back and forth by a current that makes ${num(f)} full cycles a second. Iron gets a few millionths longer when it's magnetized, whichever way. How many times a second does it get longer?`,
            right: { value: 2 * f, why: `It's longest when it's magnetized the most, and that happens twice in each cycle, once each way. That makes 2 × ${num(f)} = ${num(2 * f)} times.` },
            wrong: [
              { value: f, why: "You counted only one direction of the current. The other direction makes it longer just as well.", mistake: "one-part-only", work: [`Once in each cycle: ${num(f)}`] },
              { value: f / 2, why: "You divided. But the length goes through its full change twice as often as the current, not half as often.", mistake: "upside-down", work: [`${num(f)} / 2 = ${num(f / 2)}`] },
              { value: 4 * f, why: "You counted both getting longer and getting shorter. The question is only how often it gets longer.", mistake: "upside-down", work: [`4 × ${num(f)} = ${num(4 * f)}`] },
            ],
            typed: { unit: "times", hint: "Follow one cycle: zero, full one way, zero, full the other way, zero. When is the iron longest?" },
            solution: ["One cycle goes from nothing to full one way, back to nothing, to full the other way, and back to nothing.", "The iron stretches the same amount either way, so it's longest twice in each cycle.", `That's 2 × ${num(f)} = ${num(2 * f)} times a second, and it's the pitch of the hum.`],
            sense: f === 50 || f === 60 ? "You can really hear this near a transformer. It's a deep tone, close to the second lowest string of a guitar." : "If you listen to a core like this, you hear a tone at twice the frequency of the current.",
            // Count the peaks of the stretch, which goes as the square of the magnetization, in one second.
            proof: () => { let peaks = 0; const s = (i: number) => Math.sin((2 * Math.PI * i) / 40 + 0.03) ** 2; for (let i = 0; i < 40; i++) if (s(i) > s(i - 1) && s(i) >= s(i + 1)) peaks++; return peaks * f; },
          };
        }
        const angle = r.int(2, 16) * 5, value = 100 * Math.cos(angle * deg), crystal = r.pick(["a cobalt crystal, which has one easy line", "a crystal with a single easy line", "a grain of a magnet with one easy line", "a thin film with one easy line"]);
        return {
          question: `In ${crystal}, all the spins lie along that line and point the same way. You measure the magnetization along a direction that leans ${angle}° away from it. What percent of the full magnetization do you find?`,
          right: { value, why: `Only the part of each spin along your direction counts. That's cos ${angle}° = ${num(value / 100)}, so you find ${num(value)}%.` },
          wrong: [
            { value: 100, why: "Every spin has its full strength, but it doesn't point along your direction. You only measure its shadow there.", mistake: "arrows-as-numbers", work: ["All spins agree, so 100%"] },
            { value: 100 * Math.sin(angle * deg), why: "That's the part across your direction. Check it with a small angle, where nearly everything should count.", mistake: "upside-down", work: [`sin ${angle}° = ${num(Math.sin(angle * deg))}`] },
            { value: 100 * (1 - angle / 90), why: "You let it go down evenly from 0° to 90°. But the cosine hardly changes at first and falls quickly later.", mistake: "grows-evenly", work: [`1 − ${angle}/90 = ${num(1 - angle / 90)}`] },
          ],
          typed: { unit: "%", hint: "Draw the spin as an arrow and look at its shadow on your direction. Which function of the angle is that?" },
          solution: [`Each spin is an arrow that leans ${angle}° away from your direction.`, "Its part along your direction is its length times the cosine of the angle.", `cos ${angle}° = ${num(value / 100)}, so you find ${num(value)}%.`],
          sense: angle < 40 ? "A small lean doesn't cost much." : angle > 65 ? "It lies nearly across your direction, so there isn't much left." : "A good part of it counts, but clearly not all of it.",
          proof: () => { const x = Math.tan(angle * deg); return 100 / Math.sqrt(1 + x * x); },
        };
      }
      if (level === 2) {
        const [a, b, c] = r.pick([[1, 1, 0], [1, 1, 1], [2, 1, 0], [2, 1, 1], [2, 2, 1], [3, 1, 0], [3, 2, 0], [3, 1, 1], [3, 2, 1], [3, 2, 2], [3, 3, 1], [4, 1, 0], [4, 3, 0], [4, 2, 1], [4, 3, 1], [4, 4, 1], [1, 0, 0], [5, 2, 1], [5, 3, 0], [4, 1, 1], [5, 4, 2]] as const);
        const nickel = r.chance(0.45), long = Math.hypot(a, b, c), part = nickel ? (a + b + c) / (Math.sqrt(3) * long) : a / long, value = 100 * part, metal = nickel ? "nickel" : r.pick(["iron", "iron", "silicon steel"]);
        if (part > 0.96) return null;
        const lines = nickel ? "the lines from corner to corner through the cube" : "the edges of the cube", steps = [[a, "one edge"], [b, "a second"], [c, "the third"]].filter((s) => s[0]).map(([n, name], i) => `${n}${i ? "" : n === 1 ? " step" : " steps"} along ${name}${i ? "" : " of the cube"}`), way = steps.length > 1 ? `${steps.slice(0, -1).join(", ")} and ${steps[steps.length - 1]}` : "straight along an edge of the cube";
        const angleOf = Math.acos(part) / deg, tie = nickel ? c === 0 : a === b;
        return {
          question: `In a crystal of ${metal} the easy lines are ${lines}. A weak field points along the line that goes ${way}. It moves all the walls out, so every spin lies along one of the nearest easy lines. What percent of the full magnetization do you measure along the field?`,
          right: { value, why: nickel ? `The field's line is √${a * a + b * b + c * c} = ${num(long)} long, and the corner line is √3 = ${num(Math.sqrt(3))} long. The cosine of the angle between them is (${[a, b, c].join(" + ")}) / (${num(long)} × ${num(Math.sqrt(3))}) = ${num(part)}.` : `The field's line is √${a * a + b * b + c * c} = ${num(long)} steps long, and ${a} of them ${a === 1 ? "lies" : "lie"} along the nearest edge: ${a} / ${num(long)} = ${num(part)}.` },
          wrong: [
            { value: 100, why: `The walls are gone, but the spins still lean ${num(angleOf, 2)}° away from the field. Only the part along it counts.`, mistake: "arrows-as-numbers", work: ["No walls are left, so all of it counts: 100%"] },
            { value: 100 * Math.sqrt(1 - part * part), why: "That's the part across the field. For the part along it you need the cosine, not the sine.", mistake: "upside-down", work: [`sin ${num(angleOf)}° = ${num(Math.sqrt(1 - part * part))}`] },
            { value: 100 * part * part, why: "You used the cosine twice, so it came out squared. You only need it once, for the part of the spin along the field.", mistake: "upside-down", work: [`${num(part)}² = ${num(part * part)}`] },
            { value: 100 * (nickel ? a / long : (a + b + c) / (Math.sqrt(3) * long)), why: nickel ? "You used the edges as easy lines, as in iron. In nickel the easy lines go from corner to corner." : "You used the lines from corner to corner, as in nickel. In iron the edges are easy.", mistake: "one-part-only", work: [nickel ? `${a} / ${num(long)} = ${num(a / long)}` : `(${[a, b, c].join(" + ")}) / (${num(long)} × ${num(Math.sqrt(3))}) = ${num((a + b + c) / (Math.sqrt(3) * long))}`] },
          ],
          typed: { unit: "%", hint: "How long is the field's line, by Pythagoras? The cosine is the length of its shadow on the easy line, divided by its own length." },
          solution: nickel
            ? [`The field's line has the length √(${a}² + ${b}² + ${c}²) = ${num(long)}.`, `The nearest corner line goes 1 step along each edge, so it's √3 = ${num(Math.sqrt(3))} long.`, `Multiply the steps in pairs and add: ${a} × 1 + ${b} × 1 + ${c} × 1 = ${a + b + c}. Divide by both lengths, and you get the cosine: ${a + b + c} / (${num(long)} × ${num(Math.sqrt(3))}) = ${num(part)}.`, `So you measure ${num(value)}% of the full magnetization.`]
            : [`The field's line has the length √(${a}² + ${b}² + ${c}²) = ${num(long)}.`, `The nearest edge is the one with the most steps, ${a}. The line's shadow on that edge is ${a} long, out of ${num(long)} for the whole line.`, `So the cosine is ${a} / ${num(long)} = ${num(part)}.`, `Each spin contributes this fraction along the field, so you measure ${num(value)}%.`],
          sense: `The spins lean ${num(angleOf, 2)}° away. ${tie ? "Several easy lines are equally near, and the parts across the field cancel." : "You don't notice the part across the field, because you only measure along it."} It takes a strong field to get the rest.`,
          // Turn the crystal in small steps from the easy line toward the field, and watch the angle.
          proof: () => { const e = nickel ? [1, 1, 1] : [1, 0, 0], le = Math.hypot(...e), u = e.map((v) => v / le), t = [a, b, c].map((v) => v / long); const cross = Math.hypot(u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]); return 100 * Math.cos(Math.asin(cross)); },
        };
      }
      if (r.chance(0.5)) {
        const angle = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90]), co = Math.cos(angle * deg), value = 50 * (1 + co), what = r.pick(["A ferrite magnet is pressed from tiny grains", "A magnet for a loudspeaker is pressed from fine powder", "A neodymium magnet is baked from fine grains", "The coating of a magnetic tape is made of tiny grains"]);
        return {
          question: `${what}. Each grain has one easy line, and in the finished magnet it has no walls. While it was being made, a field turned these lines toward the axis, but not perfectly. They're spread evenly over all directions within ${angle}° of it${angle === 90 ? ", so they weren't really turned at all" : ""}. The finished magnet is magnetized along the axis, and then each grain settles along its own line. How much of the full magnetization is left along the axis, in percent?`,
          right: { value, why: `Each grain contributes the cosine of its angle, between 1 and cos ${angle}° = ${num(co)}. On a sphere, equal steps in height have equal area, so the average is halfway between the two, ${num((1 + co) / 2)}.` },
          wrong: [
            { value: 100 * co, why: `That's right only for the grains that lean the full ${angle}°. All the others lean less and contribute more.`, mistake: "one-part-only", work: [`cos ${angle}° = ${num(co)}`] },
            { value: 100, why: "Each grain is fully magnetized, but along its own line. Only the part along the axis counts.", mistake: "arrows-as-numbers", work: ["All grains are full, so 100%"] },
            { value: 100 * Math.cos((angle / 2) * deg), why: `You used ${num(angle / 2)}° as the average angle. But there are many more directions far from the axis than near it, just as a round island has more land near its shore than near its center.`, mistake: "grows-evenly", work: [`cos ${num(angle / 2)}° = ${num(Math.cos((angle / 2) * deg))}`] },
          ],
          typed: { unit: "%", hint: "Put all the directions on a sphere. The part along the axis is the height on the sphere. If equal steps in height have equal area, how are the heights spread?" },
          solution: ["Each grain contributes the part along the axis, which is the cosine of its angle.", "Picture the directions as points on a ball of radius 1, with the axis pointing up. Then this cosine is the height of the point.", `Within ${angle}° of the axis the heights go from cos ${angle}° = ${num(co)} up to 1. On a ball, equal steps in height cover equal areas (Archimedes found this), so all these heights are equally common.`, `The average is halfway: (1 + ${num(co)}) / 2 = ${num((1 + co) / 2)}, or ${num(value)}%.`],
          sense: angle === 90 ? "Half is left, even though the lines point every which way. That's because each grain settles on whichever side of its line is closer to the axis." : "It's less than 100%, but more than the 50% you'd get with lines in all directions.",
          // Add up thin rings of directions, each with its cosine.
          proof: () => (100 * area((x) => Math.cos(x) * Math.sin(x), 0, angle * deg)) / area((x) => Math.sin(x), 0, angle * deg),
        };
      }
      const lean = r.pick([[45, "along the diagonal of a cube face"], [54.74, "from corner to corner of the cube"], [30, "30° away from an edge"], [40, "40° away from the nearest edge"]] as const), c1 = round(Math.cos(lean[0] * deg), 4), p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), seen = p + (1 - p) * c1, back = r.chance(0.5), shown = round(100 * seen, 3), share = 100 * (shown / 100 - c1) / (1 - c1);
      const sheet = r.pick(["A sheet of silicon steel is rolled", "A strip of iron for a transformer is rolled and heated", "A steel sheet is made"]);
      return {
        question: back ? `${sheet} so that in many of its grains a cube edge lies along the sheet. In the rest, the sheet's direction runs ${lean[1]}. A weak field along the sheet moves all the walls out and brings the magnetization to ${num(shown)}% of the full value. What percent of the iron has an edge along the sheet?` : `${sheet} so that in ${num(100 * p)}% of the iron a cube edge lies along the sheet. In the rest, the sheet's direction runs ${lean[1]}. A weak field along the sheet moves all the walls out. What percent of the full magnetization does it reach?`,
        right: { value: back ? share : 100 * seen, why: back ? `The good grains contribute 1 and the others cos ${num(lean[0])}° = ${num(c1)}, a difference of ${num(1 - c1)}. The sheet reaches ${num(shown / 100)}, which is ${num(shown / 100 - c1)} above the lower value, so the good fraction is ${num(shown / 100 - c1)} / ${num(1 - c1)}.` : `The good grains contribute all of it and the others cos ${num(lean[0])}° = ${num(c1)}. That makes ${num(p)} + ${num(1 - p)} × ${num(c1)} = ${num(seen)}.` },
        wrong: back ? [
          { value: shown, why: "That would be right if the other grains contributed nothing along the sheet. They lean, but a good part of them still counts.", mistake: "one-part-only", work: [`${num(shown)}% magnetized, so ${num(shown)}% of the grains`] },
          { value: 100 - share, why: "That's how much of the iron is in the other grains, the leaning ones.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
          { value: 100 * (shown / 100 - c1), why: `You subtracted ${num(c1)}, but you still have to compare with the whole step. From all leaning to all straight is only ${num(1 - c1)}.`, mistake: "stopped-early", work: [`${num(shown / 100)} − ${num(c1)} = ${num(shown / 100 - c1)}`] },
        ] : [
          { value: 100 * p, why: "You counted nothing for the other grains. They lean, but a good part of them still counts.", mistake: "one-part-only", work: [`Only the good grains: ${num(100 * p)}%`] },
          { value: 100, why: "The walls are gone everywhere, but in part of the iron the spins lean away from the field.", mistake: "arrows-as-numbers", work: ["No walls are left, so 100%"] },
          { value: 100 * (p * c1 + 1 - p), why: "You switched the two kinds of grains. The ones with an edge along the sheet are the ones that contribute everything.", mistake: "upside-down", work: [`${num(p)} × ${num(c1)} + ${num(1 - p)} = ${num(p * c1 + 1 - p)}`] },
        ],
        typed: { unit: "%", hint: "How much does each kind of grain contribute along the sheet? The whole sheet gives their average, weighted by how much of the iron each kind makes up." },
        solution: back ? [`Grains with an edge along the sheet contribute 1. The others contribute cos ${num(lean[0])}° = ${num(c1)}.`, `Say the good ones make up a fraction p of the iron. Then p + (1 − p) × ${num(c1)} = ${num(shown / 100)}.`, `Collect the terms with p: p × ${num(1 - c1)} = ${num(shown / 100)} − ${num(c1)} = ${num(shown / 100 - c1)}.`, `p = ${num(shown / 100 - c1)} / ${num(1 - c1)} = ${num(share / 100)}, or ${num(share)}%.`] : ["In grains with an edge along the sheet, all the spins point along the field, so they contribute 1.", `In the others the nearest edge leans ${num(lean[0])}° away, so they contribute cos ${num(lean[0])}° = ${num(c1)}.`, `The weighted average is ${num(p)} × 1 + ${num(1 - p)} × ${num(c1)} = ${num(seen)}.`, `So the sheet reaches ${num(100 * seen)}%.`],
        sense: "In good transformer sheets nearly all the grains lie the right way. Then a weak field is enough, and much less energy is wasted.",
        // Lay out 10,000 grains and add them up.
        proof: () => { const reach = (good: number) => { let sum = 0; for (let i = 0; i < 10000; i++) sum += i < good * 10000 ? 1 : Math.cos(lean[0] * deg); return sum / 10000; }; return back ? 100 * solve((q) => reach(q) - shown / 100, 0, 1) : 100 * reach(p); },
      };
    },
  },
  {
    id: "right-magnet", name: "Walls that slide, walls that stick", concept: true,
    spot: "You have to choose a material for a job or treat it, or something happens to a magnet, and you're asked what it does and why.",
    teach: [
      "Imagine a big carpet with a fold in it. To move the whole carpet a little, you'd have to drag all of it at once. But you can push the fold across with one foot. A domain wall is like that fold. As it moves through the iron, the spins flip row by row, and that's easy.",
      "So everything depends on the folds. On a smooth floor they slide at a touch. That's soft iron: pure, with large grains and no strain. It follows every change and wastes little. On a rough floor the fold catches on every nail and jumps on when you push harder. That's steel. Each jump makes heat, and when you stop pushing, the fold stays where it is. So the steel remembers.",
      "And what if there's no fold at all? Then the whole carpet has to move at once. That's what happens in a grain so small that a wall doesn't pay off, or in one where no wall can get started. Grains like these make the strongest permanent magnets.",
      "There's one more thing to think about. A changing field drives currents in anything that conducts, and iron does. At a hundred thousand cycles a second you need a magnet that's almost an insulator, and that's a ferrite.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Make the material easy, at 10 A/m, and read the heat of one trip around the loop. Then make it stubborn, at 400 A/m. How many times more heat does it make? And how much B is left at H = 0 in each case?",
      saw: "The heat goes from 68 to 2,720 J, which is 40 times as much, just like the backward H. When the field is off, the easy one keeps only a little of its B, and the stubborn one keeps nearly all of it. So a good magnet for the refrigerator door makes a bad core.",
    },
    plan: [
      "Ask what the job is. Does the material have to follow every change, or keep its state?",
      "To follow, it needs walls that slide: pure metal, large grains, no strain.",
      "To stay, it needs no walls, or walls that can't get started: tiny grains, or a crystal with one very easy line.",
      "Does the field change fast? Then the core has to be a poor conductor.",
      "After heat or knocks, ask where the walls are now, and whether the domains still agree.",
    ],
    say: {
      ask: "Why can't the same material be good for both a transformer and a refrigerator magnet?",
      points: ["A transformer flips its core many times a second, so the walls have to slide", "Every wall that gets stuck and jumps makes heat", "A permanent magnet must not change, so nothing in it may slide", "The two jobs need exactly opposite things from the walls"],
      model: "The two jobs need opposite things. In a transformer the iron has to flip a hundred times a second, and every time a wall gets stuck and jumps, it makes heat. So its walls should slide freely. A refrigerator magnet has to stay the way it is, so nothing in it should be able to slide. A material that's good at one of these jobs is hopeless at the other.",
    },
    step: "Making it hard",
    before: { lesson: "ferromagnetism", what: "the loop of B and H, and why its area is heat" },
    make: fromCases({
      1: [
        (r) => {
          const [job, why] = r.pick([["the core of a transformer", "flipped a hundred times a second"], ["the core of a relay that has to let go at once", "switched on and off many times a day"], ["the moving core of a doorbell", "switched on and off with every ring"], ["the sheets in a motor", "flipped again and again as the motor turns"], ["a lifting magnet that must drop its load", "switched on and off with every load"]] as const);
          return {
            question: `You're choosing a material for ${job}. It will be ${why}. What should it be like?`,
            right: ["Magnetically soft, with walls that slide freely", "It has to follow every change of the current and must not hold on to anything."],
            wrong: [["Magnetically hard, because that makes the strongest magnet", "Hard means it resists change. It would keep its magnetism when it should let go, and it would get hot when you flip it.", "soft-and-hard"], ["Any iron will do, because all iron is attracted alike", "One kind of iron can make a thousand times more heat than another on each trip around its loop.", "soft-and-hard"]],
            solution: [`The material has to follow, because it's ${why}.`, "Every wall that gets stuck costs heat, and leaves some magnetism behind when the current is off.", "So the walls have to slide. That takes pure iron, or iron with some silicon, with large grains and no strain."],
            sense: "You want a loop as thin as a hair.",
            because: "The heat of one trip is the area of the loop. A soft material has a narrow loop, so it wastes the least, and at zero current it's back near zero.",
          };
        },
        (r) => {
          const [event, thing] = r.pick([["falls on a stone floor several times", "A steel bar magnet"], ["is hit hard with a hammer", "An old steel horseshoe magnet"], ["is used to hammer in nails", "A magnetized steel bar"], ["rattles in a toolbox for years", "An old steel magnet"]] as const);
          return {
            question: `${thing} ${event}. Afterward it's clearly weaker. What happened inside?`,
            right: ["The knocks shook stuck walls loose, so the domains cancel more", "The domains are as strongly magnetized as ever. Only the walls between them have moved."],
            wrong: [["Some of its atoms broke, and broken atoms are no longer magnets", "Knocks can't harm atoms. They're the same as before, and so are their spins.", "atoms-changed"], ["Part of the magnetism fell out of the metal with every knock", "Magnetism isn't a substance that could fall out. It's an arrangement, and the arrangement has changed.", "atoms-changed"]],
            solution: ["An old steel magnet only works because its walls are stuck at flaws in the metal.", "If they were free, they'd go where there's the least field outside, which means the domains would nearly cancel.", "A knock shakes the metal, and some walls get past the flaws that held them. Each one that comes free weakens the magnet."],
            sense: "Put it in a strong coil, and it's as good as new.",
            because: "If you knock the same steel while a current runs around it in a coil, it becomes a stronger magnet, not a weaker one. So the knock only frees the walls, and the field decides which way they go.",
          };
        },
        (r) => {
          const [metal, temp] = r.pick([["iron", 770], ["nickel", 355], ["cobalt", 1115]] as const), up = r.pick([20, 30, 50]);
          return {
            question: `${capital(an(metal))} magnet is heated to ${num(temp + up)} °C, a little above its Curie temperature of ${num(temp)} °C, and then cools again far from any other magnet. What is it now?`,
            right: ["Hardly a magnet, though the spins in each domain are in order again", "The order comes back by itself, but nothing gives all the domains a common direction."],
            wrong: [["The same strong magnet as before, because the order has come back", "It has come back inside the domains. But each one has picked its own direction.", "order-is-magnet"], ["Ordinary metal, because the heat has destroyed the magnets in its atoms", "The electrons spin as before. Bring a magnet close, and it attracts the metal right away.", "atoms-changed"]],
            solution: [`Above ${num(temp)} °C the spins point every which way.`, "As it cools, neighbors start to agree again, first in many small places at once.", "Each place picks its own direction. The domains cancel, and that saves the energy of a field outside."],
            sense: "If you want a magnet you can use, cool it in a strong field, or put it into one afterward.",
            because: "If it came out magnetized, something would have had to tell it which end is north. Above the Curie temperature, nothing in it remembers that.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), place = r.pick(["In a science museum", "In physics class", "At a science fair"]);
          return {
            question: `${place} ${who} slowly brings a strong magnet closer to an iron rod with a coil around it. The coil is connected to an amplifier and a loudspeaker, and you hear a rushing sound made of many small clicks. What makes the clicks?`,
            right: ["Domain walls that jump from one flaw to the next", "Each jump suddenly changes the flux through the coil, and that makes a short pulse of voltage."],
            wrong: [["Atoms that break out of the crystal", "Nothing breaks. You can repeat it with the same rod as often as you like.", "atoms-changed"], ["Single spins that flip one after the other", "A single spin is far too weak to hear. In one click, a wall sweeps past a huge number of them together.", "one-part-only"]],
            solution: ["As the magnet gets closer, the domains that point its way grow, so their walls move.", "The walls get stuck at flaws, then tear loose and jump. In that short moment many spins flip.", "The flux through the coil jumps, and by induction that makes a short voltage, which you hear as a click."],
            sense: "Heinrich Barkhausen heard this in 1919. It was the first sign that iron gets magnetized in jumps.",
            because: "With a piece of very soft, clean iron, the rushing gets much quieter, because there are few flaws for its walls to jump from.",
          };
        },
        (r) => {
          const f = r.pick(["100,000", "200,000", "500,000"]), dev = r.pick(["A phone charger", "The power supply of a computer", "A charger for a laptop"]);
          return {
            question: `${dev} sends a current back and forth ${f} times a second through a small coil. What do you use for the core?`,
            right: ["A ferrite, though it is a weaker magnet than iron", "It hardly conducts, so even a fast field drives almost no currents in it."],
            wrong: [["A solid piece of soft iron, because its walls slide so easily", "The walls aren't the problem here. Iron conducts, and at this speed the currents in it would quickly make it very hot.", "forgot-whirls"], ["A strong permanent magnet, so that the field is large", "A permanent magnet refuses to follow. Here everything has to flip in every cycle.", "soft-and-hard"]],
            solution: ["The core has to follow, so it must be soft. That rules out a permanent magnet.", `At ${f} cycles a second the field changes very fast, and that drives strong currents in any conductor.`, "Iron conducts well and a ferrite hardly at all, so use the ferrite."],
            sense: "Inside an old charger there's a small dark core that looks like stone.",
            because: "With a solid iron core, the same charger would lose most of its power as heat before anything reached the device.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} grinds a magnetic crystal with one very easy line into finer and finer powder, presses it together again, and measures how strong a backward field it can stand. Once the powder is fine enough, it stands far more. Why?`,
            right: ["The grains are now too small to have walls", "The easy way to flip a grain is for a wall to creep through it. Without a wall only the hard way is left, where all the spins turn together."],
            wrong: [["The powder has more atoms in each cubic meter", "Pressed powder has a little less, because of the gaps between the grains. So the packing can't be the reason.", "atoms-changed"], ["The walls slide better in small grains", "Then the powder would be easier to flip. But it's harder, because there are no walls left.", "soft-and-hard"]],
            solution: ["In a large grain, a backward field only has to push a wall across, and that's easy.", "A wall costs energy for its area and saves field energy outside. In a very small grain it costs more than it saves, so there isn't one.", "Then the grain can only flip as a whole, with all its spins going through the hard direction together. That takes a strong field."],
            sense: "Many permanent magnets are made this way. You grind the material fine, line up the grains in a field, press them and bake them.",
            because: "If you grind it even finer, to a few nanometers, it gets easier to flip again, because then the jiggling of heat is enough to turn a whole grain. So what matters isn't packing or smoothness, but how the grain flips.",
          };
        },
        (r) => {
          const what = r.pick(["bends a strip of permalloy back and forth", "drops a ring of permalloy on the floor", "winds a coil too tightly around a permalloy core"]), who = r.pick(PEOPLE);
          return {
            question: `Permalloy, about 80 parts nickel and 20 parts iron, is very easy to magnetize. ${who} ${what}, and afterward it's much harder to magnetize. What helps?`,
            right: ["Heating it and letting it cool slowly, to undo the strain", "Strain in the crystals holds the walls. Heat lets the atoms slip back into good order, so the walls can slide again."],
            wrong: [["Nothing, because its atoms have lost their magnetism", "The atoms are fine, and in a strong field it gets just as strongly magnetized as before. Only the walls are stuck.", "atoms-changed"], ["Magnetizing it strongly, so that it gets used to it", "That forces the walls to move once, but the strain that holds them is still there.", "soft-and-hard"]],
            solution: ["Permalloy is so soft because this mixture has hardly any hard directions, and it hardly stretches when it's magnetized.", "Bending and knocks leave strains and tangles in the crystals, and the walls get stuck there.", "Heat makes the atoms move enough to undo that. So permalloy has to be heated again every time it's been shaped."],
            sense: "That's why instruments with cores like this must not be dropped.",
            because: "It works the other way too. To make steel magnetically harder, you cool it quickly from red heat, which leaves as much strain in it as possible.",
          };
        },
        (r) => {
          const place = r.pick(["in the core of a large transformer", "in a motor", "in the core of a welding machine"]);
          return {
            question: `The iron ${place} isn't one solid block. It's a stack of thin sheets, each with an insulating skin. The walls would slide just as well in a block, so why use sheets?`,
            right: ["They cut off currents that run around in the iron", "Iron conducts. In a block, the changing field would drive large whirling currents, and those make heat."],
            wrong: [["Thin sheets are magnetized more strongly than a block", "Iron saturates at the same 2 teslas in a sheet as in a block. The sheets are there to avoid waste, not to make the core stronger.", "soft-and-hard"], ["The skins hold the walls, so that the iron keeps its magnetism", "A core shouldn't keep anything. It has to follow the current.", "soft-and-hard"]],
            solution: ["A core like this wastes energy in two ways, through the area of its loop and through the currents that run around in the iron.", "A changing field drives these currents in circles around its direction. The larger the circle, the more voltage there is to drive them.", "The skins cut across the large circles, so only narrow ones are left. If the sheets are thin, these currents waste very little."],
            sense: "The same currents are useful on an induction stove, where you want the bottom of the pot to get hot.",
            because: "The sheets have to lie along the field. If you stacked them across it, each sheet would be a wide plate for the currents to run around in, and you'd gain nothing.",
          };
        },
        (r) => {
          const who = r.pick(["A smith", "A sailor long ago", "A curious child"]);
          return {
            question: `${who} holds a soft iron rod along the direction of the Earth's field and taps it with a hammer. Afterward the rod is a weak magnet. Why does tapping help here, when knocks weaken other magnets?`,
            right: ["The knocks free the walls, and the Earth's field moves them", "In both cases the knocks only shake walls loose. Which way they move depends on the field outside."],
            wrong: [["The hammer puts magnetism into the rod", "A wooden hammer does it just as well, so nothing passes from the hammer into the rod.", "atoms-changed"], ["The knocks line up the atoms, which were in disorder before", "The spins were already in order inside each domain. What was missing is that the domains agree.", "order-is-magnet"]],
            solution: ["The Earth's field pushes on the walls a little, but they're stuck at flaws and can't follow.", "Each tap shakes some of them loose, and they move the way the field pushes them.", "So the domains that point along the Earth's field grow, and the rod becomes a weak magnet."],
            sense: "Long ago people could renew a compass needle this way. And iron ships become magnets while they're being hammered together in the shipyard.",
            because: "Turn the rod to point east and west and tap it again, and most of its magnetism goes away. The knocks are the same, but the effect is the opposite.",
          };
        },
        (r) => {
          const field = r.pick(["in a strong magnetic field", "between the poles of a strong electromagnet"]);
          return {
            question: `Alnico is melted, cast and then cooled slowly ${field}. As it cools, fine needles rich in iron and cobalt form in it. What is the field for?`,
            right: ["It makes all the needles grow along one direction", "A needle likes to be magnetized along its length, because then its poles are small and far apart. To flip it, all its spins have to pass through the direction across it."],
            wrong: [["It fills the alloy with magnetism while it is still soft", "You can't fill an alloy with magnetism. The magnet gets magnetized at the very end, in one strong pulse.", "atoms-changed"], ["It keeps the walls sliding, so that no flaws form", "In a permanent magnet, walls that slide are exactly what you don't want.", "soft-and-hard"]],
            solution: ["For a permanent magnet you want grains that have no walls and are hard to flip.", "A needle is hard to flip, because on the way it would have large poles along its sides.", "If the needles pointed every which way, only part of each one would count. The field makes them all grow in the same direction, so they work together."],
            sense: "Without the field, the same alloy makes a much weaker magnet in any direction.",
            because: "Measure a magnet like this across the direction of the field, and it's easy to magnetize and easy to undo. So the field gave it a preferred direction and didn't make the material itself any stronger.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["An engineer", "A student", "A disk manufacturer"]);
          return {
            question: `${who} wants to fit more data on a hard disk, so each magnetic grain has to get smaller and smaller. Below about 10 nanometers the disk begins to forget, and after a few weeks some bits have flipped by themselves. Why, when small grains are supposed to be stubborn?`,
            right: ["Heat can flip a grain that small", "The barrier that keeps a grain from flipping grows with its volume. A tiny grain has so few spins that the jiggling of heat gets them over the barrier now and then, all at once."],
            wrong: [["New walls form in such small grains and wander", "In a grain this small a wall pays off even less than before. The grain flips as a whole.", "soft-and-hard"], ["The atoms in a small grain lose their spins", "Each atom has its spin as before. The whole grain is still magnetized, and only its direction jumps.", "atoms-changed"]],
            solution: ["Without walls a grain can only flip as a whole, through the hard direction. Each atom adds its small part to this barrier.", "So many atoms make a high barrier, and few atoms make a low one.", "Heat gives the grain a kick of about k T, again and again. When the barrier is only a few tens of k T, one kick in a great many succeeds.", "So smaller grains need a crystal with an even stronger preference for its easy line, so that each atom adds more."],
            sense: "Every disk has to strike this balance. The grains must be stubborn enough to last for years, but not so stubborn that the writing head can't flip them.",
            because: "Cool the same disk, and it remembers again. Neither walls nor lost spins would explain that, but a barrier that heat has to get over does.",
          };
        },
        (r) => {
          const speed = r.pick(["20,000", "25,000", "40,000"]);
          return {
            question: `On an induction stove, a coil under the glass makes a field that goes back and forth ${speed} times a second. An iron pot gets hot. If you had a pot made of ferrite, it would stay almost cold, even though a magnet sticks to both. Why?`,
            right: ["Strong currents run in iron, and hardly any in ferrite", "Iron conducts well and ferrite hardly at all. The currents that are waste in a transformer do the cooking here."],
            wrong: [["Ferrite isn't magnetic enough to feel the field", "A magnet sticks to it, and it follows the field without any trouble. It just hardly conducts.", "forgot-whirls"], ["In iron the walls stick, and in ferrite there are no walls", "Both have walls, and in iron the loop does make some heat. But at this speed most of it comes from the currents.", "one-part-only"]],
            solution: ["A changing magnetic field drives electric currents around in circles in anything that conducts.", "Iron conducts well. Because it's magnetic, it also confines the field to a thin layer at the bottom of the pot, where the currents are strong and make heat.", "A ferrite resists a current millions of times better, so the same field drives almost nothing in it."],
            sense: "For the same reason, the coil under the glass sits on bars of ferrite. They guide the field and stay cool.",
            because: "A copper pot conducts even better and isn't magnetic at all. It gets currents too, but most stoves can't heat it well, because the field isn't drawn in and the resistance is too small. So the magnetism and the resistance both matter.",
          };
        },
        (r) => {
          const use = r.pick(["headphones", "a wind turbine", "the motor of an electric car"]);
          return {
            question: `The magnets in ${use} are made of neodymium, iron and boron. Their grains are a few micrometers wide, which is large enough for walls, and yet they can stand a very strong backward field. How is that possible?`,
            right: ["All the walls were swept out, and new ones can hardly start", "A strong field drove the walls out when the magnet was made. Without one, a grain can only flip through the hard direction, and this crystal has one very easy line that holds its spins."],
            wrong: [["Their walls are held in place by a great many flaws, as in old steel", "That's the old way, and it never worked very well. A flaw can even be the place where a new wall gets started.", "soft-and-hard"], ["The atoms are packed so tightly that nothing can move", "No atom has to move for a spin to turn. And the packing is about the same as in other metals.", "atoms-changed"]],
            solution: ["If a wall is already there, flipping is easy, because it sweeps through the grain.", "When the magnet is made, a very strong field drives all the walls out of the grains.", "To flip a grain now, a new wall has to start first. For that, some spins have to turn through the hard direction together, and in this crystal that costs a lot.", "So the magnet holds out against fields a hundred times stronger than what would undo steel."],
            sense: "The makers take great care to keep the borders of the grains smooth, because a new wall would start at a flaw there.",
            because: "Before it's magnetized for the first time, a magnet like this is quite easy to magnetize, because its walls are still there and they slide well. It only gets stubborn once they're gone.",
          };
        },
        (r) => {
          const [name, loop, cond] = r.pick([["A", "a very thin loop, and it conducts like a metal", "metal"], ["B", "a thin loop, and it hardly conducts at all", "stone"]] as const);
          const metal = cond === "metal";
          return {
            question: `Material ${name} has ${loop}. It saturates at ${metal ? "2 teslas" : "0.4 tesla"}. Which job suits it best?`,
            right: [metal ? "The core of a large transformer at 50 cycles a second" : "The core of a small coil at 200,000 cycles a second", metal ? "At this slow pace, thin sheets are enough to hold the currents down. And since it can carry a high B, you need much less iron." : "It flips easily and hardly any currents run in it. It saturates early, but that matters little, because each cycle has only a little energy to carry."],
            wrong: [[metal ? "The core of a small coil at 200,000 cycles a second" : "The core of a large transformer at 50 cycles a second", metal ? "At this speed a metal would be heated by its own currents, even as thin sheets." : "It would work, but it carries so little field that the transformer would have to be about five times as large.", metal ? "forgot-whirls" : "one-part-only"], ["A magnet that holds a cupboard door shut", "A thin loop means it gives in right away. The first small field against it would wipe out its magnetism.", "soft-and-hard"]],
            solution: ["A thin loop means soft, which is good for following and bad for keeping. So it's no good as a door magnet.", metal ? "It conducts. That does little harm only if the field changes slowly and the sheets are thin." : "It hardly conducts, so even very fast changes drive almost no currents in it.", metal ? "It carries 2 teslas, which matters when a lot of power has to go through at a slow pace." : "It carries only 0.4 tesla, so it's a poor choice for a lot of power at a slow pace."],
            sense: metal ? "This is silicon steel. Millions of tons of it are humming in transformers." : "This is a ferrite, the dark, stony core you find in chargers.",
            because: metal ? "If you halve the frequency, the heat from its currents drops to a quarter. So a metal core gets better the slower the job is." : "If you double the frequency, the core can be about half as large for the same power. So saturating early matters less the faster the job is.",
          };
        },
        (r) => {
          const mix = r.pick(["zinc", "a little zinc"]), who = r.pick(PEOPLE);
          return {
            question: `${who} reads that ${mix} makes some ferrites stronger magnets, even though zinc has no lined-up electrons. “Then zinc must make pure iron stronger too,” ${who} says. Why is that wrong?`,
            right: ["In pure iron there are no atoms that pull the wrong way", "In a ferrite there are some, and zinc helps by taking their place. In pure iron everyone is already helping, so zinc only takes helpers away."],
            wrong: [["It isn't wrong, because zinc passes its strength on to the iron", "Zinc has nothing to pass on. All its electrons are in pairs.", "atoms-changed"], ["Zinc can't replace an iron atom in a metal", "It can, and people make alloys like that. But each zinc atom only takes the place of an atom that was helping.", "one-part-only"]],
            solution: ["In a ferrite, the spins in the small gaps point opposite to the ones in the large gaps.", "Zinc goes into the small gaps. An iron atom that was pulling the wrong way has to leave and moves to the other side.", "So its 5 electrons change from minus to plus, and the total gets larger.", "In iron, all the spins in a domain already agree, so a zinc atom there only leaves a gap."],
            sense: "If a player switches from the other team to yours, your team gets better. If you just lose a player from your own team, it gets worse.",
            because: "Put in much more zinc, and the ferrite loses what it gained. With too few iron atoms left in the small gaps, there's nothing to hold the others in line.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "magnetic-materials", mistakes, ideas,
  questions: {
    // You reverse the current in the coil, and the hanging rod starts to turn. Where does its turning come from?
    acbuxd: {
      idea: "turning-rod", level: 1, options: [{ mistake: "must-be-pushed", work: ["A field twists compass needles.", "So this field twists the rod."] }, null, { mistake: "must-be-pushed" }],
      solution: ["Ask what had angular momentum before. The rod was hanging at rest, but its lined-up electrons all have spin, and that's angular momentum along the rod.", "When you reverse the current, they flip, and their angular momentum points the other way.", "The coil's field points straight along the rod, so it can't twist the rod around that line. The total has to stay what it was.", "So the rod as a whole makes up for the change in the electrons, and it turns."],
      sense: "It's the same as sitting on a swivel chair with a spinning wheel in your hands. Flip the wheel over and you start to turn, even though nobody touched you.",
    },
    // At its strongest, a cubic meter of nickel is a magnet of strength 5.1 × 10⁵ A·m².
    "pxhbj3": {
      idea: "count-spins", level: 2,
      typed: [
        { value: 0.6, why: "That's for one atom, and we want 100 of them.", mistake: "stopped-early", work: ["5.6 × 10⁻²⁴ / (9.3 × 10⁻²⁴) = 0.6"] },
        { value: 166, why: "You turned the last division over. We want to know how many times one electron fits into the atom's moment.", mistake: "upside-down", work: ["9.3 / 5.6 = 1.66", "1.66 × 100 = 166"] },
        { value: 600, why: "You have one power of ten too many. Six lined-up electrons in each atom would be far more than iron has.", mistake: "power-slip", work: ["5.1 × 10⁵ / (9.1 × 10²⁸), read as 5.6 × 10⁻²³", "5.6 × 10⁻²³ / (9.3 × 10⁻²⁴) = 6, times 100"] },
        { value: 5.6, why: "5.6, in units of 10⁻²⁴ A·m², is the moment of one atom. Now compare it with the moment of one electron.", mistake: "stopped-early", work: ["5.1 × 10⁵ / (9.1 × 10²⁸) = 5.6 × 10⁻²⁴"] },
      ],
      solution: ["Divide the whole moment among the atoms: 5.1 × 10⁵ / (9.1 × 10²⁸) = 5.6 × 10⁻²⁴ A·m² for each. (For the digits, 5.1 / 9.1 = 0.56, and for the tens, 5 − 28 = −23.)", "One electron has a moment of 9.3 × 10⁻²⁴, so each atom has 5.6 / 9.3 = 0.6 lined-up electrons.", "For 100 atoms that makes 60."],
      sense: "Iron has 220 for every 100 atoms, so nickel should be the weaker magnet, and it is. And 0.6 of an electron isn't a mistake. The atoms share their outer electrons, so it's an average.",
    },
    // Look again at Zener's idea. Suppose the wanderers liked to line up with the atoms' spins, and not against them.
    "1fel3q2": {
      idea: "messenger", level: 1, options: [{ mistake: "lost-sign", work: ["Being opposite gave the same way.", "So agreeing must give opposite ways."] }, null, { mistake: "must-touch" }],
      solution: ["Say the first atom points up. The wanderer lines up with it, so it's up too.", "It arrives at the second atom, and that one lines up with the wanderer, so it's up as well.", "Both atoms point up, the same way.", "When the wanderer was opposite, it went up, down, up. The message was flipped twice, and that brought it back."],
      sense: "They'd only end up opposite if one of the two atoms treated the wanderer differently. But both are iron.",
    },
    // In some metal I times D is 0.8. Turning over a few spins does not pay. Could it pay to turn over very many at once?
    "1rbp3r0": {
      idea: "does-it-pay", level: 2, options: [{ mistake: "many-help", work: ["If you flip more spins, you save more pairs.", "So with enough of them it has to pay off."] }, { mistake: "many-help" }, null],
      solution: ["Write down both sides for n electrons. The gain is I n², and the cost is n²/D.", "Divide the gain by the cost. The n² drops out, and what's left is I × D = 0.8.", "So as long as D stays the same, you only get back 0.8 of the cost, however many electrons you flip. It never pays off."],
      sense: "Try it with 10 times as many electrons. The gain is 100 times as large, and so is the cost.",
    },
    // In the simple theory, 83% of the full magnetization is left at 0.7 of the Curie temperature.
    "1g3e35z": {
      idea: "price-of-order", level: 1,
      typed: [
        { value: 17, why: "You let the energy fall in proportion to the order. But it goes as the square of the order.", mistake: "grows-evenly", work: ["100 − 83 = 17"] },
        { value: 68.9, why: "That's what is still to be paid. The question is what has been paid by then.", mistake: "stopped-early", work: ["0.83 × 0.83 = 0.689"] },
        { value: 8.9, why: "You took the square root of 0.83, but you need the square.", mistake: "upside-down", work: ["√0.83 = 0.911", "100 − 91.1 = 8.9"] },
        { value: 2.89, why: "You squared the 17% that's gone. But the energy goes as the square of the order that's still there.", mistake: "one-part-only", work: ["0.17 × 0.17 = 0.0289"] },
      ],
      solution: ["The energy held in the order goes as the square of the magnetization.", "At this temperature 0.83 × 0.83 = 0.689 of it is left, so 68.9% of the energy is still held.", "So 100 − 68.9 = 31.1% has been paid."],
      sense: "It has to be more than the 17% of the order that's gone. The first spins to fall out of line break ties with all the others, which are still lined up.",
    },
    // Warm a magnet to 1% below its Curie temperature, so that 1 − T/T_c is 0.01.
    "16zmqvv": {
      idea: "price-of-order", level: 2,
      typed: [
        { value: 3, why: "0.03 is the square of the fraction. You still have to take the square root.", mistake: "stopped-early", work: ["3 × 0.01 = 0.03"] },
        { value: 10, why: "You left out the 3 before taking the root.", mistake: "one-part-only", work: ["√0.01 = 0.1"] },
        { value: 1, why: "You let the order go down evenly, so 1% before the end there's 1% left. But really it holds on for a while and then drops off steeply.", mistake: "grows-evenly", work: ["1% of the way is left, so 1% of the order"] },
        { value: 0.173, why: "The fraction is 0.173. In percent that's 17.3.", mistake: "power-slip", work: ["√0.03 = 0.173"] },
      ],
      solution: ["Near the Curie temperature, the square of the fraction that's left is 3 × (1 − T/T_c).", "Here that's 3 × 0.01 = 0.03.", "The fraction itself is the square root: √0.03 = 0.173, or 17.3%."],
      sense: "Check it backward: 0.173 × 0.173 is 0.03. For iron, 1% below means about 10 degrees below 770 °C, and there's still about a sixth of the order left.",
    },
    // A nickel magnet is heated to a little above its Curie temperature. Then it cools again, far from any other magnet.
    "1miezp1": {
      idea: "right-magnet", level: 1, options: [{ mistake: "order-is-magnet" }, { mistake: "atoms-changed" }, null],
      solution: ["Above the Curie temperature the spins point every which way, and there's no trace left of the old direction.", "As it cools, the push between neighbors wins again and they line up. This begins in many places at once.", "Each place picks its own direction, so there are many domains, and on the outside they nearly cancel. It hardly acts like a magnet."],
      sense: "An ordinary nail is in just this state. Every domain is in order, but the nail isn't a magnet.",
    },
    // In a slab 1 cm thick the best stripes are 8 micrometers wide.
    "1in588g": {
      idea: "best-stripe", level: 1,
      typed: [
        { value: 32, why: "You let the width grow in proportion to the thickness. But it goes as the square root.", mistake: "grows-evenly", work: ["8 × 4 = 32 µm"] },
        { value: 4, why: "You turned it around. In a thicker slab each wall is larger and costs more, so fewer walls and wider stripes are best.", mistake: "upside-down", work: ["8 / 2 = 4 µm"] },
        { value: 8, why: "You left the width as it was. But the walls run through the whole thickness, so what they cost changes with it.", mistake: "one-part-only", work: ["The same iron, the same stripes"] },
        { value: 2, why: "2 is the factor by which the stripes get wider. The question is how wide they are.", mistake: "stopped-early", work: ["√4 = 2"] },
      ],
      solution: ["The slab is 4 times as thick.", "The best width goes as the square root of the thickness, and √4 = 2.", "So the stripes are twice as wide: 8 × 2 = 16 micrometers."],
      sense: "Check that the costs still match. The walls are 4 times as high, but there are half as many, so they cost twice as much. With stripes twice as wide, the field costs twice as much too. So the two are equal again.",
    },
    // Take a single crystal of iron and put H along the diagonal of a cube face.
    "1ih4scn": {
      idea: "easy-lines", level: 2,
      typed: [
        { value: 100, why: "All the walls are gone, but every spin still leans 45° away from the field. You only measure the part along H.", mistake: "arrows-as-numbers", work: ["No walls left, so 100%"] },
        { value: 50, why: "It's true that half of the spins lean left and half lean right. But each one has a part along H, and that's cos 45°, not one half. You get one half if you square it.", mistake: "upside-down", work: ["0.707² = 0.5"] },
        { value: 57.7, why: "That's for a field from corner to corner, where the edges lean 55° away. Along the diagonal of a face it's 45°.", mistake: "one-part-only", work: ["cos 54.74° = 0.577"] },
        { value: 0.707, why: "0.707 is the fraction. In percent that's 70.7.", mistake: "power-slip", work: ["cos 45° = 0.707"] },
      ],
      solution: ["In iron the easy lines are the cube edges. The diagonal of a face lies halfway between two of them, 45° from each.", "Once the walls are gone, half of the spins lie along one edge and half along the other.", "Only the part of each spin along H counts, and that's cos 45° = 0.707. The parts to the left and right cancel.", "So you measure 70.7% of the full magnetization."],
      sense: "Pythagoras gives the same. One step along each of two edges makes a diagonal √2 = 1.414 long, and one step is 0.707 of that.",
    },
    // Which iron would you choose for a transformer?
    "12etgtx": {
      idea: "right-magnet", level: 1, options: [null, { mistake: "soft-and-hard" }, { mistake: "soft-and-hard" }],
      solution: ["The iron in a transformer is magnetized one way and then the other, 50 or 60 times a second.", "Every trip around the loop costs its area in heat. In soft iron the walls slide, so the loop is thin.", "In hard steel they get stuck and jump, so the loop is fat. It would waste power and get very hot. So use soft iron."],
      sense: "At 10 A/m, a core of 10 kg makes about 4 watts of heat. At 300 A/m it would be about 130, day and night.",
    },
    // Why can a hard knock weaken a steel magnet?
    "1tyn20x": {
      idea: "right-magnet", level: 1, options: [{ mistake: "atoms-changed" }, null, { mistake: "atoms-changed" }],
      solution: ["A steel magnet works because its walls are stuck at flaws, in places where the domains pointing one way outweigh the others.", "If they were free, they'd move to where there's the least field outside, and the domains would nearly cancel.", "A knock shakes the crystal, and some walls get past their flaws and move that way. So the magnet gets weaker."],
      sense: "Magnetize it again, and it's as strong as before. That couldn't happen if atoms had broken or something had fallen out.",
    },
    // You grind a magnetic material into extremely fine grains and press them together.
    "1j8svuu": {
      idea: "right-magnet", level: 2, options: [{ mistake: "atoms-changed" }, { mistake: "soft-and-hard" }, null],
      solution: ["In a large grain, a backward field only has to push a wall across, and that's easy.", "A wall costs energy and saves field energy outside. In a very small grain it costs more than it saves, so there isn't one.", "Then all the spins in the grain have to flip at once, through the hard direction. That takes a very strong backward field."],
      sense: "It's like the difference between pushing a fold across a carpet and dragging the whole carpet at once.",
    },
    // In magnetite, each unit of three iron atoms has 5, 5 and 4 lined-up electrons.
    "148ugeu": {
      idea: "count-spins", level: 1,
      typed: [
        { value: 4, why: "That's what you really measure, because the two fives cancel. But the question asks what you'd get if they all pointed the same way.", mistake: "stopped-early", work: ["5 − 5 + 4 = 4"] },
        { value: 9, why: "You left out one of the fives. There are three iron atoms in each unit.", mistake: "one-part-only", work: ["5 + 4 = 9"] },
        { value: 6, why: "You had the 4 oppose the two fives. But here all of them are supposed to point the same way.", mistake: "lost-sign", work: ["5 + 5 − 4 = 6"] },
      ],
      solution: ["“If all of them pointed the same way” means that every arrow counts as plus.", "So each unit has 5 + 5 + 4 = 14 electron magnets.", "The measured value is about 4.1. So they don't all point the same way, but 5 − 5 + 4 = 4 fits."],
      sense: "The question tests an idea. You work out what it predicts and compare that with the measurement. If the two are as far apart as 14 and 4.1, you drop the idea.",
    },
    // You build a charger in which the current goes back and forth 100,000 times a second.
    "1fnfayf": {
      idea: "right-magnet", level: 2, options: [{ mistake: "forgot-whirls" }, null, { mistake: "soft-and-hard" }],
      solution: ["The core has to follow 100,000 cycles a second, so it must be soft. A neodymium magnet refuses to follow.", "A field that changes this fast drives strong whirling currents in any conductor. Iron conducts, so it would get hot, and the field wouldn't even get deep inside.", "A ferrite hardly conducts, so there are almost no currents like that. It carries less field than iron, but with so many cycles a small core is enough."],
      sense: "At 50 cycles a second you'd choose differently. There, thin iron sheets win, because they carry more field.",
    },
  },
};
