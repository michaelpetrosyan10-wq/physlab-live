/** Using magnets: the turning rod, counting spins, messengers between atoms, the price of order, stripes, easy lines, and the right material for a job. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, HBAR, num as plain, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "must-be-pushed", habit: "cause", name: "Looked for somebody who pushes",
    thinking: "Something begins to turn, so something must have pushed it around: the field, or perhaps heat. Around us that is nearly always so. A door does not swing without a hand or a draft.",
    why: [
      "Sit on a swivel chair with a spinning bicycle wheel in your hands and turn the wheel over. The chair starts to turn. Nobody outside has touched you. What the wheel lost, you got.",
      "A field cannot do it here. It turns a compass needle that lies across it, until the needle points along it. The rod hangs along the field from the start. And heat has no left and no right, so it could never decide which way to turn.",
    ],
    fix: "Ask how much turning there was before, all parts counted. After it there must be just as much. If one part has changed over, the others have to make up for it.",
    always: "No twist from outside: the total turning stays. Ask who gave it up.",
  },
  {
    id: "only-to-zero", habit: "change", name: "Stopped counting at zero",
    thinking: "It had a certain amount, and that amount changed over. So the change seems to be that same amount. It is easy to miss that turning over goes through zero and then on to the other side.",
    why: [
      "You owe a friend 10 dollars, and after a good day your friend owes you 10. You are 20 dollars better off, not 10. The first 10 only brought you to zero.",
      "It is the same with every arrow that is turned around. From +5 to −5 is a change of 10. A magnet that leaves one side and joins the other also counts twice: it is missing there, and it is added here.",
    ],
    fix: "Write the amount before and the amount after, each with its sign. Then take the difference.",
    always: "Turning something over changes it by twice its size.",
  },
  {
    id: "spin-is-orbit", habit: "names", name: "Took spin for circling",
    thinking: "A charge that runs around in a circle is a magnet, and its rule is well known: e/(2m) of magnetism for each unit of turning. It seems natural that the electron's own spin should follow the same rule.",
    why: [
      "It seemed so natural that Einstein and de Haas believed they had measured it, in 1915. Others repeated the test with more care and got twice as much, again and again.",
      "The spin of an electron is not a little ball going around. It is twice as good a magnet for the same turning momentum, e/m. For iron, where nearly all is spin, a rod therefore turns only half as fast as circling electrons would make it.",
    ],
    fix: "Ask first where the magnetism comes from. For spin take e/m, for circling e/(2m). In iron it is spin.",
    always: "Spin counts double: e/m, not e/(2m).",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Say in words what your number is. \"The magnet of one atom\" is not yet \"how many electrons\". \"The square of the order\" is not yet \"the order\".",
      "The square of a share shows it well. If 3 percent is the square, the share itself is 17 percent, because 0.17 × 0.17 is 0.03. The two are far apart, so it matters which one was asked.",
    ],
    fix: "Before you answer, name your number and its unit. Then compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then multiplied where you should divide, put one number into the place of another, or lost a factor on the way. A formula turns over easily.",
    why: [
      "Make one number much larger and ask what should happen. If each electron were a stronger magnet, fewer of them would be needed for the same iron. If your way gives more, something is turned over.",
      "Or put in a case that you know. Iron must come out at 2.2 lined-up electrons for each atom. A way that gives 0.45 has the fraction upside down.",
    ],
    fix: "Before you trust a formula, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "power-slip", habit: "units", name: "Let a unit or a power of ten slip",
    thinking: "Your way of doing it is right. But atoms bring huge and tiny powers of ten along, and widths come in micrometers and millimeters. One such step is quickly lost.",
    why: [
      "The size gives it away. An atom of these metals has between one half and ten lined-up electrons. If you get 600, or 0.006, a power of ten is missing somewhere.",
      "Stripes in iron are some micrometers wide, thinner than a hair. If they come out as wide as a hand or smaller than an atom, look for the place where millimeters met micrometers.",
    ],
    fix: "Do the powers of ten in a line of their own, apart from the other digits. Turn all lengths into one unit first.",
    always: "Powers of ten in a separate line, lengths all in one unit.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, and you worked with that. Another one belongs to the sum too, but it is quieter: a cost beside the gain, a second group of atoms, or a number that stands in the rule.",
    why: [
      "A shop sells for 100 dollars what it bought for 90. It has not earned 100, and it has not lost 90 either. Only both numbers together say what happened.",
      "Magnets are full of such accounts. Lining up saves electric energy and costs energy of motion. Many stripes save outside field and cost walls. If only one side counted, every metal would be a magnet and every stripe as thin as an atom.",
    ],
    fix: "Write down everything that pays in and everything that pays out before you calculate.",
    always: "Every gain has a cost beside it. Write down both.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows as if all pointed the same way",
    thinking: "Every one of these small magnets has its full strength, and you added up the strengths. That would be right if all of them pointed the same way.",
    why: [
      "Five people pull a rope to the left and five to the right. Everybody pulls with full strength, and the rope stays where it is. In magnetite two groups of five electrons stand against each other just like that.",
      "Spins that lean are in between. One that stands at 45° to the direction you measure gives 71 percent of itself along it, and one at 90° gives nothing.",
    ],
    fix: "Draw the arrows. Those against count as minus. Of those that lean, only the part along your direction counts, which is the cosine.",
    always: "Spins are arrows. Ask for each which way it points.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost count of the turnings",
    thinking: "You read \"against\" once and stopped there, or you turned the arrow one time too many or too few. In a chain of neighbors every step counts, and they are easy to lose.",
    why: [
      "Play it with coins. Lay down heads. The next coin must be the opposite of this one: tails. The one after that must be the opposite again: heads. So two steps of \"opposite\" bring you back to the same.",
      "Only one thing counts: is the number of \"opposites\" even or odd? Even means the same way, odd means the other way.",
    ],
    fix: "Go from atom to atom and write up or down at each one. Do not try to see the end at once.",
    always: "Against, twice, is with. Count the turnings.",
  },
  {
    id: "must-touch", habit: "everyday", name: "Thought that what does not touch has no effect",
    thinking: "A push needs contact: a hand on a door, a ball on a bat. The electrons that make iron magnetic sit deep in their atoms and hardly reach the next one. So it seems that the neighbors cannot know of each other.",
    why: [
      "Two people who never meet can still agree, if a third one walks back and forth between them and passes on what each has said.",
      "In a metal there are such messengers: electrons that wander freely from atom to atom. In oxides it is the oxygen atom between two metal atoms. That the message arrives is a fact. Without it iron would lose its order at the first bit of warmth.",
    ],
    fix: "Ask what lies between the two, and whether it could carry a message.",
    always: "Not touching is not the same as not talking. Look for the messenger.",
  },
  {
    id: "many-help", habit: "scaling", name: "Thought that many can do what few cannot",
    thinking: "A large crowd often gets done what a few people cannot, and magnets are all about atoms that help each other. So it seems that with enough spins at once it must pay after all.",
    why: [
      "Every spin you turn over must be taken from deeper down in the one pile and put higher up on the other. Turn over ten times as many, and each is lifted ten times as far. The cost is a hundred times as large.",
      "The saving is also a hundred times as large, no more. So 0.8 dollars won for each dollar paid stays 0.8, for one spin or for a billion. You cannot make up for a loss on every sale by selling more.",
    ],
    fix: "Compare gain and cost for the same number. If both grow with the same power, their ratio never changes.",
    always: "A loss on each does not become a gain on many.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. That is true so often, for prices and for distances at a steady speed, that it feels like a law of nature.",
    why: [
      "Tile a square room. Twice as long on each side takes four times the tiles. The other way around, four times the tiles make a room only twice as wide.",
      "Magnets are full of squares and roots. With 83 percent of the order left, only 69 percent of the energy is left, for energy goes as the square. And a slab four times as thick has stripes only twice as wide.",
    ],
    fix: "Find the power in the rule before you scale anything: a square, or a square root?",
    always: "Ask which power it goes with before you double anything.",
  },
  {
    id: "atoms-changed", habit: "cause", name: "Thought that the atoms themselves had changed",
    thinking: "When something behaves differently from before, the first idea is that it is made of something else now: its atoms are broken, spoiled or packed more tightly, or something has been put in or knocked out.",
    why: [
      "A hammer bends the crystal and a fire shakes it, but neither can take an iron atom apart. A piece of iron that was forged a hundred times still has the same atoms, each with the same spinning electrons.",
      "Think of a crowd that walks in step and then falls out of step. Nobody was hurt, and nobody has gone home. Only the agreement is gone, and it can be brought back.",
    ],
    fix: "Leave the atoms alone and ask what happened to their arrangement: to the regions, and to the walls between them.",
    always: "The atoms stay. What changes is the order and the walls.",
  },
  {
    id: "order-is-magnet", habit: "names", name: "Took order inside for a magnet outside",
    thinking: "The spins are lined up, and lined-up spins are what makes a magnet. So a piece of iron in which they are in order should be a magnet that you can use.",
    why: [
      "A nail from the drawer shows that it is not so. Within each of its regions the spins are in nearly perfect order, and still it does not lift a pin. The regions point different ways and cancel.",
      "Order between neighbors comes by itself, for neighbors push on each other. A common direction for the whole piece does not. Someone has to choose it.",
    ],
    fix: "Ask two questions: are the spins in order within a region? And do the regions agree with one another?",
    always: "Order in each region is not yet a magnet. The regions must agree.",
  },
  {
    id: "soft-and-hard", habit: "names", name: "Mixed up the two jobs of a magnet",
    thinking: "Iron is iron, or the strongest magnet is the best one: that sounds sensible for any job. But magnets have two opposite jobs. Some have to follow every change, and others have to refuse any change.",
    why: [
      "A transformer turns its iron over 100 times or more in every second. A material that resists would eat up energy each time and get hot. A refrigerator magnet that gave in to every small field would fall off the door.",
      "The two are far apart. A good core gives in at a few amperes per meter, and a good permanent magnet holds out against a million.",
    ],
    fix: "Ask what the material has to do: follow, or stay? For following you want walls that slide. For staying you want no walls, or none that can move.",
    always: "Must it follow or must it stay? Soft follows, hard stays.",
  },
  {
    id: "forgot-whirls", habit: "part", name: "Forgot that iron conducts",
    thinking: "You chose the material by its magnetism, and there iron is hard to beat. That it is also a metal, in which currents can run, is easy to forget, because in a steady field it does not matter.",
    why: [
      "A changing field drives currents in a circle through every piece of metal. On an induction stove this is what heats the pot. In a core it would be waste.",
      "The faster the change, the stronger these currents. At 50 cycles a second thin sheets are enough to hold them down. At 100,000 cycles a second you need a material that hardly conducts at all, such as a ferrite.",
    ],
    fix: "Ask how fast the field changes. The faster it is, the more it matters that the core is a poor conductor.",
    always: "Fast field: first ask whether the core conducts.",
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
    spot: "Something spins or is turned over, and something else starts to turn: a wheel and a swivel chair, or the spins in a rod and the rod itself.",
    teach: [
      "Think of turning momentum as money in a closed room. People may pass it around as they like. The sum in the room stays, unless someone reaches in from outside. For turning, reaching in means a twist from outside, about the same line.",
      "In the iron rod there are two owners, the electrons and the rod as a whole. The electrons' share points along the rod, say 5 units up. Now they are all turned over, and their share is 5 down, which counts as −5. They have lost 10. Nobody reached in, so the rod must have gained 10.",
      "How much do the electrons own? That can be read from how strong a magnet the rod is. For every 1.76 × 10¹¹ units of magnetism, spins have one unit of turning momentum. So a strong magnet hides very little turning. A rod 2 mm thick, all turned over, gets to one turn in about twenty minutes.",
      "For electrons that circle it would be twice as much turning for the same magnetism. By measuring the rod you can tell which of the two makes iron magnetic. It is spin.",
    ],
    plan: [
      "Name the owners of turning momentum, and write down what each has before, with a sign.",
      "Is there a twist from outside about this line? If not, the total stays.",
      "Turning something over changes it by twice its amount.",
      "To go from magnetism to turning momentum, divide by 1.76 × 10¹¹ for spin, and by half of that for circling.",
      "If a speed is asked: turning momentum divided by the moment of inertia.",
    ],
    say: {
      ask: "The rod hangs on a thread, and nobody touches it. How can reversing a current in a coil make it turn?",
      points: ["The electrons in the rod have turning momentum along the rod", "The coil turns them over, so theirs changes sign", "Nothing twists the rod from outside, so the total must stay", "The rod takes up what the electrons lost"],
      model: "The magnets inside the rod are spinning electrons, and spin is turning momentum. When the current is reversed, they all turn over, so their turning momentum points the other way. But nothing from outside has twisted the rod about its long axis, so the total has to stay as it was. The rod as a whole must turn to make up for what the electrons have changed.",
    },
    step: "Turn the magnets, turn the rod",
    before: { lesson: "gyroscopes", what: "the arrow of a spin, and the wheel that you turn over while you sit on a swivel chair" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const L = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8]), act = r.int(0, 2), [seat, wheel] = r.pick([["a swivel chair", "a bicycle wheel"], ["a turntable", "a heavy wheel"], ["a stool that turns easily", "a spinning wheel with two handles"], ["a small playground carousel", "a loaded bicycle wheel"]] as const);
        const does = [`turns it over, so that it points down`, `brakes it with a hand until it stands still`, `tilts it until its axle lies level`][act], gain = [2 * L, L, L][act], after = [-L, 0, 0][act];
        return {
          question: `${who} sits on ${seat}, at rest, and holds ${wheel} with its axle upright. The wheel has a turning momentum of ${num(L)} kg·m²/s, pointing up. Now ${who} ${does}. How much turning momentum about the upright line do ${who} and the seat have now?`,
          right: { value: gain, why: `The wheel's upright part went from ${num(L)} to ${num(after)}. That is a loss of ${num(gain)}, and nothing outside gives a twist about this line. So ${who} and the seat have gained ${num(gain)}.` },
          wrong: [
            act === 0
              ? { value: L, why: "That would bring the wheel only to a stop. It goes on to the other side and loses the same amount once more.", mistake: "only-to-zero", work: [`The wheel had ${num(L)}, so ${who} gets ${num(L)}.`] }
              : { value: 2 * L, why: `That would be right if the wheel had been turned over. Here its upright part only goes to zero.`, mistake: "upside-down", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
            { value: 0, why: "Nobody outside pushed, that is true. But this means that the total stays, not that everyone stays at rest.", mistake: "must-be-pushed", work: ["Nobody pushes the seat, so it does not turn: 0"] },
          ],
          typed: { unit: "kg·m²/s", hint: "Write down the upright part of the wheel's turning momentum before and after, with signs. The total of wheel, person and seat does not change." },
          solution: [`Before: the wheel has ${num(L)}, pointing up. ${who} and the seat have 0. The total is ${num(L)}.`, `After: the upright part of the wheel is ${num(after)}.`, `There is no twist from outside about the upright line, so the total is still ${num(L)}. ${who} and the seat have ${num(L)} ${act === 0 ? `− (−${num(L)})` : "− 0"} = ${num(gain)}.`],
          sense: act === 0 ? "They turn the way the wheel turned at first. In the iron rod the electrons are the wheel, and the rod is the person." : "They turn the way the wheel turned at first. The turning has only changed hands.",
          // Tilt or brake the wheel in small steps, and book every change on the other side.
          proof: () => { let seatHas = 0, wheelHas = L; for (let i = 1; i <= 1000; i++) { const s = i / 1000, now = act === 1 ? L * (1 - s) : L * Math.cos(s * (act === 0 ? Math.PI : Math.PI / 2)); seatHas += wheelHas - now; wheelHas = now; } return seatHas; },
        };
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const L = r.pick([2, 2.5, 3, 4, 5, 6]), I = r.pick([2, 2.5, 3, 4, 5, 6, 8]), w = (2 * L) / I;
          return {
            question: `${who} sits on a swivel chair at rest, with a spinning wheel whose turning momentum is ${num(L)} kg·m²/s, pointing up. ${who} turns the wheel over. The moment of inertia of ${who}, the chair and the wheel together is ${num(I)} kg·m². How fast do they turn, in radians per second?`,
            right: { value: w, why: `The wheel changes by 2 × ${num(L)} = ${num(2 * L)}, and the chair takes that up: ${num(2 * L)} / ${num(I)} = ${num(w)} rad/s.` },
            wrong: [
              { value: L / I, why: "The wheel does not only stop. It goes from pointing up to pointing down, and that is twice its amount.", mistake: "only-to-zero", work: [`${num(L)} / ${num(I)} = ${num(L / I)} rad/s`] },
              { value: 2 * L * I, why: "You multiplied by the moment of inertia. But the harder they are to turn, the slower they must be.", mistake: "upside-down", work: [`${num(2 * L)} × ${num(I)} = ${num(2 * L * I)}`] },
              { value: 2 * L, why: "That is the turning momentum they get. The speed depends on how hard they are to turn.", mistake: "stopped-early", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
            ],
            typed: { unit: "rad/s", hint: "How much does the wheel's turning momentum change? Then divide by the moment of inertia." },
            solution: [`The wheel goes from +${num(L)} to −${num(L)}. It has lost ${num(2 * L)}.`, `Nothing twists the chair from outside, so ${who} and the chair gain ${num(2 * L)}.`, `Turning momentum is moment of inertia times speed of turning: ${num(2 * L)} / ${num(I)} = ${num(w)} rad/s.`],
            sense: `That is ${num((w * 60) / (2 * Math.PI), 2)} turns a minute. A person can feel it well. For the iron rod the same sum gives a turn in many minutes.`,
            proof: () => solve((q) => -L + I * q - L, 0, 100),
          };
        }
        const strength = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15]), metal = r.pick(["iron", "nickel", "cobalt"]), L = (2 * strength) / EM, unit = 1e-12, val = L / unit;
        return {
          question: `${capital(an(metal))} rod is a magnet of ${num(strength)} A·m² when all its spins are lined up. Spins have one unit of turning momentum for every 1.76 × 10¹¹ units of magnetism. The rod hangs at rest, and then all its spins are turned over. How much turning momentum does the rod as a whole get, in units of 10⁻¹² kg·m²/s?`,
          right: { value: val, why: `The spins have ${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} units of 10⁻¹². Turned over, they change by twice that, ${num(val)}, and the rod makes up for it.` },
          wrong: [
            { value: val / 2, why: "That is what the spins have. But they go from one side to the other, and that changes it by twice as much.", mistake: "only-to-zero", work: [`${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} × 10⁻¹²`] },
            { value: 2 * val, why: "You took the ratio of circling electrons, half as large. In these metals the magnetism is spin.", mistake: "spin-is-orbit", work: [`e/(2m) = 0.88 × 10¹¹`, `2 × ${num(strength)} / (0.88 × 10¹¹) = ${num(2 * val)} × 10⁻¹²`] },
            { value: val / 10, why: "The digits are right, and one power of ten is lost. 10¹¹ below the line is 10⁻¹¹, which is 10 units of 10⁻¹².", mistake: "power-slip", work: [`2 × ${num(strength)} / 1.76 = ${num(val / 10)}`] },
          ],
          typed: { unit: "× 10⁻¹² kg·m²/s", hint: "First how much turning momentum the spins have: the strength divided by 1.76 × 10¹¹. Then: by how much does it change when they turn over?" },
          solution: [`The spins of the rod have a turning momentum of ${num(strength)} / (1.76 × 10¹¹) = ${num(val / 2, 4)} × 10⁻¹² kg·m²/s.`, "Turned over, they have the same amount the other way. So it changes by twice that.", `The rod must make up for it: 2 × ${num(val / 2, 4)} = ${num(val)}, in units of 10⁻¹² kg·m²/s.`],
          sense: "This is tiny, less than a billionth of what a person on a slowly turning chair has. So the experiment needs a thin rod, a fine thread and a lot of patience.",
          proof: () => byCounting(strength) / unit,
        };
      }
      const [metal, M, dense] = r.pick([["iron", 1.71e6, 7870], ["nickel", 4.9e5, 8900], ["cobalt", 1.42e6, 8900]] as const);
      if (r.chance(0.65)) {
        const mm = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]), part = r.pick([1, 1, 0.8, 0.6, 0.5]), R = mm / 2000, spin = (part * M) / EM, w = (4 * spin) / (dense * R * R), T = (2 * Math.PI) / w / 60;
        if (T < 1 || T > 200) return null;
        return {
          question: `${capital(an(metal))} rod ${num(mm)} mm thick hangs at rest on a fine thread. Its magnetization is ${part === 1 ? "" : `${num(100 * part)}% of the full one, `}${sci(part * M)} A·m² in each cubic meter, and all of it is spin, with 1.76 × 10¹¹ units of magnetism for each unit of turning momentum. The metal has ${num(dense)} kg in each cubic meter, and a round rod has the moment of inertia ½ × mass × R². The magnetization is reversed. How many minutes does the rod need for one full turn?`,
          right: { value: T, why: `In each cubic meter the spins hand over 2 × ${num(spin * 1e6)} = ${num(2 * spin * 1e6)} millionths. The moment of inertia is ½ × ${num(dense)} × (${num(R * 1000)} mm)². That gives ${num(w * 1000)} thousandths of a radian a second, and a full turn takes ${num(T)} minutes.` },
          wrong: [
            { value: 2 * T, why: "You let the spins give up their turning momentum once. Turned over, they change by twice the amount, so the rod turns twice as fast.", mistake: "only-to-zero", work: [`Half the turning momentum, half the speed: ${num(2 * T)} minutes`] },
            { value: T / 2, why: "You used the ratio for circling electrons, e/(2m). Spin has only half as much turning momentum for the same magnetism, so the rod is slower.", mistake: "spin-is-orbit", work: [`Twice the turning momentum, twice the speed: ${num(T / 2)} minutes`] },
            { value: 4 * T, why: `You put the thickness of ${num(mm)} mm where the radius belongs. It enters with its square, so the rod seems four times as hard to turn.`, mistake: "upside-down", work: [`R = ${num(mm)} mm: 4 times the moment of inertia, ${num(4 * T)} minutes`] },
            { value: 1 / w / 60, why: "That is the time for one radian. A full turn has 2π of them.", mistake: "stopped-early", work: [`1 / ${num(w)} = ${num(1 / w)} s`, `${num(1 / w)} / 60 = ${num(1 / w / 60)} minutes`] },
          ],
          typed: { unit: "minutes", hint: "The length of the rod does not matter, so take as much of it as makes one cubic meter. Turning momentum handed over, divided by moment of inertia, is the speed of turning." },
          solution: [
            "The length is not given and not needed: a longer rod has more spins and is harder to turn, by the same factor. So work with one cubic meter of rod.",
            `Its spins have ${sci(part * M)} / (1.76 × 10¹¹) = ${sci(spin)} kg·m²/s. Turned over, they hand twice that, ${sci(2 * spin)}, to the rod.`,
            `R is half the thickness, ${num(R)} m. The moment of inertia is ½ × ${num(dense)} × ${num(R)}² = ${num((dense * R * R) / 2)} kg·m².`,
            `Speed: ${sci(2 * spin)} / ${num((dense * R * R) / 2)} = ${num(w)} rad/s.`,
            `A full turn is 2π = 6.283 radians: 6.283 / ${num(w)} = ${num(T * 60)} s, which is ${num(T)} minutes.`,
          ],
          sense: "Such a slow turn is hidden by every breath of air. So the experimenters reversed the current again and again, in step with the swinging of the thread.",
          // Take 5 cm of the rod, count its electrons, and add up the moment of inertia ring by ring.
          proof: () => { const long = 0.05, volume = Math.PI * R * R * long, inertia = area((x) => dense * long * 2 * Math.PI * x ** 3, 0, R, 400); return (2 * Math.PI * inertia) / byCounting(part * M * volume) / 60; },
        };
      }
      const f = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]), B = f / 28;
      return {
        question: `Samuel Barnett did it the other way around. He spun ${an(metal)} rod very fast, and it became a weak magnet. For the spins it is as if they were in a magnetic field: the one in which free spins would circle just as often. In 1 tesla free spins circle 28 billion times a second. How strong is this field for a rod that turns ${num(f)} times a second, in billionths of a tesla?`,
        right: { value: B, why: `${num(f)} turns a second are ${num(f)} / (28 × 10⁹) of what 1 tesla does: ${num(B)} billionths of a tesla.` },
        wrong: [
          { value: 2 * B, why: "You used the rate of circling electrons, 14 billion turns a second in 1 tesla. Spin is twice as good a magnet for its turning, so it circles twice as fast.", mistake: "spin-is-orbit", work: [`${num(f)} / 14 = ${num(2 * B)}`] },
          { value: f * 28, why: "You multiplied. Turn it around: 28 billion turns belong to 1 tesla, so a few hundred turns belong to a tiny part of it.", mistake: "upside-down", work: [`${num(f)} × 28 = ${num(f * 28)}`] },
          { value: B * 2 * Math.PI, why: "The 2π is not needed. Both numbers count whole turns in each second.", mistake: "upside-down", work: [`2π × ${num(f)} / 28 = ${num(B * 2 * Math.PI)}`] },
        ],
        typed: { unit: "billionths of a tesla", hint: "28 billion turns a second go with 1 tesla. How many teslas go with one turn a second?" },
        solution: ["Sit on the rod and turn along with it. A spin that keeps its direction in space seems to circle around you, just as if there were a field.", "In 1 tesla free spins circle 28 × 10⁹ times a second. So one turn a second belongs to 1/28 of a billionth of a tesla.", `${num(f)} turns a second belong to ${num(f)} / 28 = ${num(B)} billionths of a tesla.`],
        sense: `The Earth's field is about 50,000 billionths of a tesla, ${num(50000 / B, 2)} times as much. It had to be kept out with great care.`,
        // The rate of circling is e/m times B, in radians.
        proof: () => ((2 * Math.PI * f) / 1.7588e11) * 1e9,
      };
    },
  },
  {
    id: "count-spins", name: "Counting lined-up electrons",
    spot: "A greatest magnetization and a number of atoms are given, or the groups of spins in a ferrite, and it is asked how many electrons do the work.",
    teach: [
      "You weigh a sack of coins, and you know what one coin weighs. Divide, and you know how many there are, without opening the sack. The atoms can be counted the same way. Measure how strong a magnet a whole piece is when all is lined up. Divide by the number of atoms, and you have the magnet of one atom. Divide by 9.3 × 10⁻²⁴ A·m², the magnet of one electron, and you have the number of electrons that count.",
      "Most electrons do not count, because they sit in pairs, one up and one down. Iron has 26 electrons in each atom, and only 2.2 show. The number need not be whole: in a metal the outer electrons belong to all atoms together, and 2.2 is an average.",
      "In a ferrite there is one more step. Its atoms sit in two kinds of places, and atoms in unlike places stand against each other. So first give each group a sign, then add. In magnetite 5 stand against 5, and the 4 of the third atom are left over. That is what you measure.",
    ],
    plan: [
      "Write down what is given for the whole piece, for one atom, and for one electron.",
      "Whole piece divided by atoms gives the magnet of one atom.",
      "That divided by 9.3 × 10⁻²⁴ A·m² gives the lined-up electrons. Do the powers of ten in a line of their own.",
      "In a ferrite give every group a sign first: like places together, unlike places against each other.",
      "Check: a metal atom shows between about one half and ten electrons.",
    ],
    say: {
      ask: "Iron has 26 electrons in each atom. Why do only about two of them make it magnetic?",
      points: ["Electrons sit in pairs, one up and one down, and cancel", "Only electrons without a partner count", "In a metal the outer electrons are shared, so the count is an average", "You find it by dividing the greatest magnetization by the number of atoms"],
      model: "Most of the 26 sit in pairs, one with its spin up and one with it down, and each pair cancels. Only those without a partner show outside. If you share the greatest magnetization of iron out among its atoms, you find about 2.2 electrons for each. It is not a whole number because the outer electrons of a metal belong to all atoms together.",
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
            question: `In ${groups === 1 ? "each unit" : `${groups} units`} of ${name} there are ${groups === 1 ? "three metal atoms" : `${3 * groups} metal atoms, three in each unit`}. Two iron atoms of a unit have 5 lined-up electrons each and stand against each other. The third atom, ${an(third)} atom, has ${left}. How many electron magnets do you measure from outside for ${groups === 1 ? "each unit" : `the ${groups} units`}?`,
            right: { value: own, why: `The two fives cancel. ${groups === 1 ? `Only the ${left} of the third atom ${left === 1 ? "is" : "are"} left.` : `${left} for each unit are left, and ${groups} × ${left} = ${own}.`}` },
            wrong: [
              { value: all, why: "You added all of them. That would be right if they all pointed the same way. The two fives stand against each other.", mistake: "arrows-as-numbers", work: [`${groups === 1 ? "" : `${groups} × (`}5 + 5 + ${left}${groups === 1 ? "" : ")"} = ${all}`] },
              { value: (10 - left) * groups, why: "You set the third atom against both of the others. But those two already stand against each other.", mistake: "lost-sign", work: [`${groups === 1 ? "" : `${groups} × (`}5 + 5 − ${left}${groups === 1 ? "" : ")"} = ${(10 - left) * groups}`] },
              { value: (5 + left) * groups, why: "You counted one group of five with the third atom and forgot the other one, which points the opposite way.", mistake: "one-part-only", work: [`${groups === 1 ? "" : `${groups} × (`}5 + ${left}${groups === 1 ? "" : ")"} = ${(5 + left) * groups}`] },
            ],
            typed: { unit: "electron magnets", hint: "Draw three arrows for one unit. Two of them are equally long. Which way does each point?" },
            solution: [`Give each atom a sign. The two iron atoms with 5 electrons stand against each other: +5 and −5.`, `The third atom adds its ${left}: 5 − 5 + ${left} = ${left} for each unit.`, ...(groups === 1 ? [] : [`${groups} units give ${groups} × ${left} = ${own}.`])],
            sense: "Measured values are close to this, and far from the plain sum. That was strong evidence for Néel's idea.",
            // Lay out the atoms one by one and add up their arrows.
            proof: () => { let sum = 0; for (let i = 0; i < 3 * groups; i++) sum += [5, -5, left][i % 3]; return sum; },
          };
        }
        const [place, count] = r.pick([["an iron atom in the metal", 2.2], ["a cobalt atom in the metal", 1.7], ["a nickel atom in the metal", 0.6], ["a gadolinium atom", 7.6], ["a manganese atom in Heusler's alloy", 4.1], ["an iron atom in a new alloy", r.pick([1.2, 1.6, 1.9, 2.4, 2.5, 2.8])], ["a cobalt atom in a new compound", r.pick([0.8, 1.1, 1.4, 2.1, 2.7])], ["an atom of a rare metal", r.pick([3.4, 5.2, 6.8, 8.5, 9.4, 10.2])]] as const), strength = round((count * ONE) / 1e-24, 3), found = (strength * 1e-24) / ONE;
        if (kind === 1) return {
          question: `When all is lined up, ${place} is a magnet of ${num(strength)} × 10⁻²⁴ A·m². One electron is a magnet of 9.3 × 10⁻²⁴ A·m². How many lined-up electrons does the atom have?`,
          right: { value: found, why: `Divide the atom's magnet by that of one electron: ${num(strength)} / 9.3 = ${num(found)}.` },
          wrong: [
            { value: strength * 9.3, why: "You multiplied. To see how many electrons fit into the atom's magnet, you have to divide.", mistake: "upside-down", work: [`${num(strength)} × 9.3 = ${num(strength * 9.3)}`] },
            { value: 9.3 / strength, why: "You divided the wrong way around. The question is how often one electron fits into the atom's magnet.", mistake: "upside-down", work: [`9.3 / ${num(strength)} = ${num(9.3 / strength)}`] },
            { value: 2 * found, why: "You let each electron count twice, perhaps because spin counts double. But that is already in the 9.3 × 10⁻²⁴ of one electron.", mistake: "upside-down", work: [`2 × ${num(found)} = ${num(2 * found)}`] },
          ],
          typed: { unit: "electrons", hint: "How often does the magnet of one electron fit into that of the atom?" },
          solution: ["Every lined-up electron adds one magnet of 9.3 × 10⁻²⁴ A·m². The electrons in pairs add nothing.", `${num(strength)} × 10⁻²⁴ / (9.3 × 10⁻²⁴) = ${num(strength)} / 9.3 = ${num(found)}. The powers of ten cancel.`],
          sense: "It need not be a whole number. In a metal the outer electrons are shared, so this is an average.",
          proof: () => solve((q) => q * ONE - strength * 1e-24, 0, 100),
        };
        const atoms = r.pick([100, 1000, 50, 200]), units = round(atoms * count, 4), whole = units * 9.3;
        return {
          question: `${capital(place)} shows ${num(count)} lined-up electrons on average. How strong a magnet are ${num(atoms)} such atoms together, in units of 10⁻²⁴ A·m²? One electron is a magnet of 9.3 of these units.`,
          right: { value: whole, why: `${num(atoms)} atoms show ${num(atoms)} × ${num(count)} = ${num(units)} electrons, and ${num(units)} × 9.3 = ${num(whole)}.` },
          wrong: [
            { value: atoms * 9.3, why: `You counted one electron for each atom. On average there are ${num(count)}.`, mistake: "one-part-only", work: [`${num(atoms)} × 9.3 = ${num(atoms * 9.3)}`] },
            { value: units, why: `${num(units)} is the number of electrons. Each of them is a magnet of 9.3 units.`, mistake: "stopped-early", work: [`${num(atoms)} × ${num(count)} = ${num(units)}`] },
            { value: units / 9.3, why: "You divided. Each electron adds its 9.3 units, so it has to be multiplied.", mistake: "upside-down", work: [`${num(units)} / 9.3 = ${num(units / 9.3)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ A·m²", hint: "First count the electrons in all these atoms. Then give each its 9.3." },
          solution: [`Lined-up electrons: ${num(atoms)} × ${num(count)} = ${num(units)}.`, `Each is a magnet of 9.3 units of 10⁻²⁴ A·m²: ${num(units)} × 9.3 = ${num(whole)}.`],
          sense: "You would need a few billion times as many atoms before a fine instrument noticed anything.",
          proof: () => { let sum = 0; for (let i = 0; i < atoms; i++) sum += count * 9.3; return sum; },
        };
      }
      if (level === 2) {
        const real = r.pick([["iron", 1.74e6, 8.5e28], ["cobalt", 1.45e6, 9.1e28], ["gadolinium", 2.12e6, 3e28], ["dysprosium", 3e6, 3.2e28], ["an alloy of iron and cobalt", 1.95e6, 8.6e28], ["permalloy", 8.6e5, 9e28]] as const), made = r.chance(0.65);
        const [name, M, n] = made ? [r.pick(["a new alloy", "a cheap alloy without cobalt", "a thin film for a disk", "an alloy from a recycling plant", "a new sort of steel"]), r.int(4, 19) * 1e5, r.pick([7.5, 7.8, 8, 8.2, 8.5, 8.8, 9]) * 1e28] as const : real;
        const atom = M / n, count = atom / ONE, hundred = 100 * count;
        // No common alloy gets beyond about 2.45 electrons for each atom.
        if (count < 0.25 || count > (made ? 2.45 : 11)) return null;
        if (r.chance(0.3)) {
          const c = round(count, 2), whole = c * ONE * n;
          return {
            question: `In ${name} each atom shows ${num(c)} lined-up electrons on average, and a cubic meter holds ${sci(n)} atoms. One electron is a magnet of 9.3 × 10⁻²⁴ A·m². How strong a magnet can a cubic meter be at most, in units of 10⁵ A·m²?`,
            right: { value: whole / 1e5, why: `${num(c)} × 9.3 × 10⁻²⁴ × ${sci(n)} = ${sci(whole)} A·m², which is ${num(whole / 1e5)} units of 10⁵.` },
            wrong: [
              { value: whole / 1e5 / c, why: `You counted one electron for each atom. There are ${num(c)}.`, mistake: "one-part-only", work: [`9.3 × 10⁻²⁴ × ${sci(n)} = ${sci(whole / c)}`] },
              { value: whole / 1e5 / c / c, why: `You divided by the ${num(c)}. More electrons in each atom make a stronger magnet.`, mistake: "upside-down", work: [`${sci(whole / c)} / ${num(c)} = ${sci(whole / c / c)}`] },
              { value: whole / 1e6, why: "One power of ten was lost. Count the tens in a line of their own: −24 + 28 = 4.", mistake: "power-slip", work: [`${num(c)} × 9.3 × ${num(n / 1e28)} = ${num(c * 9.3 * (n / 1e28))}, taken as units of 10³`] },
            ],
            typed: { unit: "× 10⁵ A·m²", hint: "Electrons in each atom, times atoms, times the magnet of one electron. Do the powers of ten apart." },
            solution: [`Lined-up electrons in a cubic meter: ${num(c)} × ${sci(n)} = ${sci(c * n)}.`, `Each is a magnet of 9.3 × 10⁻²⁴ A·m²: ${sci(c * n)} × 9.3 × 10⁻²⁴ = ${sci(whole)}.`, `In units of 10⁵ that is ${num(whole / 1e5)}.`],
            sense: "Iron in the cold comes to 17.4 of these units, and the best alloy of iron and cobalt to 19.5. Only a few rare metals in great cold get beyond that.",
            proof: () => solve((q) => (q * 1e5) / n / ONE - c, 0, 1000),
          };
        }
        return {
          question: `At its strongest, a cubic meter of ${name} is a magnet of ${sci(M)} A·m². It holds ${sci(n)} atoms. One electron is a magnet of 9.3 × 10⁻²⁴ A·m². How many lined-up electrons are there for every 100 atoms?`,
          right: { value: hundred, why: `${sci(M)} / (${sci(n)}) = ${sci(atom)} for each atom. Divided by 9.3 × 10⁻²⁴ that is ${num(count)}, so ${num(hundred)} for 100 atoms.` },
          wrong: [
            { value: count, why: "That is for one atom. The question is about 100 of them.", mistake: "stopped-early", work: [`${sci(atom)} / (9.3 × 10⁻²⁴) = ${num(count)}`] },
            { value: 100 / count, why: "The last division was turned over. The question is how often one electron fits into the atom's magnet.", mistake: "upside-down", work: [`9.3 × 10⁻²⁴ / (${sci(atom)}) = ${num(1 / count)}`, `100 × ${num(1 / count)} = ${num(100 / count)}`] },
            { value: hundred * 10, why: "One power of ten was lost in the first division, so the answer came out ten times too large.", mistake: "power-slip", work: [`${sci(M)} / (${sci(n)}), read as ${sci(atom * 10)}`, `This gives ${num(hundred * 10)} for 100 atoms.`] },
            { value: hundred * 2, why: "You let each electron count twice, because spin makes twice the magnetism of circling. But that is already in the 9.3 × 10⁻²⁴ of one electron.", mistake: "upside-down", work: [`2 × ${num(hundred)} = ${num(hundred * 2)}`] },
          ],
          typed: { unit: "electrons", hint: "Whole strength divided by the atoms, then by the strength of one electron, then times 100." },
          solution: [`Share the whole strength among the atoms: ${sci(M)} / (${sci(n)}) = ${sci(atom)} A·m² for each.`, `One electron gives 9.3 × 10⁻²⁴, so each atom shows ${num(atom / 1e-24)} / 9.3 = ${num(count)} electrons.`, `For 100 atoms: ${num(hundred)}.`],
          sense: `Compare with iron, 220, and nickel, 60. ${hundred > 250 ? "So many are found in rare metals, whose deep electrons keep their spins." : "This lies in the range of the common magnetic metals."}`,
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
          question: `In ${name} each unit has an iron atom in a small gap (5 lined-up electrons), which stands against another iron atom (5) and ${guest} (${m}) in the large gaps. In ${x} of 100 units ${leaves} is replaced by zinc, which has no lined-up electrons. The zinc takes the small gap, and the iron atom from there moves to a large gap. How many electron magnets do you measure for the 100 units?`,
          right: { value: per * H, why: `In the ${x} units with zinc both iron atoms sit in large gaps and point the same way: 10 each. The other ${100 - x} units give ${m} each. Together ${x} × 10 + ${100 - x} × ${m} = ${num(per * H)}.` },
          wrong: [
            { value: plain_, why: `You took away ${leaves} and gave nothing for the zinc. But the zinc pushes an iron atom out of the small gap, and that atom no longer pulls the wrong way.`, mistake: "one-part-only", work: [`${100 - x} × ${m} = ${num(plain_)}`] },
            { value: once, why: "The iron atom that moves counts twice: its 5 are no longer taken away in the small gap, and they are added in the large one.", mistake: "only-to-zero", work: [`${x} × 5 + ${100 - x} × ${m} = ${num(once)}`] },
            { value: (10 + (1 - s) * m) * H, why: "You let all iron atoms point the same way. In the units without zinc they still stand against each other.", mistake: "arrows-as-numbers", work: [`100 × 10 + ${100 - x} × ${m} = ${num((10 + (1 - s) * m) * H)}`] },
          ],
          typed: { unit: "electron magnets", hint: "Make two lists, large gaps with plus and small gaps with minus. Who sits where in a unit with zinc, and in one without?" },
          solution: [`A unit without zinc: large gaps 5 + ${m}, small gap −5. That leaves ${m}.`, "A unit with zinc: the zinc sits in the small gap and gives 0. Both iron atoms are in large gaps: 5 + 5 = 10.", `${100 - x} units without zinc give ${100 - x} × ${m} = ${(100 - x) * m}, and ${x} with zinc give ${x} × 10 = ${x * 10}.`, `Together ${(100 - x) * m} + ${x * 10} = ${num(per * H)}.`],
          sense: `Without zinc it was ${m * 100}. ${per > m ? "So the magnet got stronger, though a part was replaced by atoms that are not magnetic at all." : "Something was lost and something won."} With much more zinc this ends: the small gaps get too empty to hold the others in line.`,
          // Fill the gaps atom by atom.
          proof: () => { let sum = 0; for (let i = 0; i < 100; i++) { const zinc = i < x; const small = zinc ? [0] : [5], large = zinc ? [5, 5] : [5, m]; for (const a of large) sum += a; for (const a of small) sum -= a; } return sum; },
        };
      }
      const units = r.pick([1.3, 1.32, 1.35, 1.38, 1.4]), whole = m * units * 1e28 * ONE, iron = 1.71e6, ask = r.chance(0.5);
      const good = ask ? (100 * whole) / iron : whole / 1000, all = 10 + m, scale = good / m;
      return {
        question: `A cubic meter of ${name} holds ${num(units)} × 10²⁸ units. In each, two iron atoms with 5 lined-up electrons stand against each other, and ${third === "iron" ? "a third iron atom" : `${an(third)} atom`} adds ${m}. One electron is a magnet of 9.3 × 10⁻²⁴ A·m². ${ask ? "Full iron has 1.71 × 10⁶ A·m² in each cubic meter. How much of that does the ferrite reach at most, in percent" : "How strong is its full magnetization, in thousands of A/m"}?`,
        right: { value: good, why: `${m} for each unit are left. ${m} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci(whole)} A/m${ask ? `, which is ${num(good)}% of iron's 1.71 × 10⁶` : ""}.` },
        wrong: [
          { value: scale * all, why: "You added all lined-up electrons. The two groups of five stand against each other and cancel.", mistake: "arrows-as-numbers", work: [`5 + 5 + ${m} = ${all}`, `${all} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci((whole * all) / m)}`] },
          { value: scale * (5 + m), why: "You left out the iron atoms in the small gaps. They pull the other way.", mistake: "one-part-only", work: [`5 + ${m} = ${5 + m}`, `${5 + m} × ${num(units)} × 10²⁸ × 9.3 × 10⁻²⁴ = ${sci((whole * (5 + m)) / m)}`] },
          { value: m * units * 9.3, why: ask ? `That is ${sci(whole)} A/m, counted in units of 10⁴. Now compare it with iron.` : "The powers of ten got lost: −24 + 28 = 4, so the digits count tens of thousands.", mistake: ask ? "stopped-early" : "power-slip", work: [`${m} × ${num(units)} × 9.3 = ${num(m * units * 9.3)}`] },
        ],
        typed: { unit: ask ? "%" : "× 1,000 A/m", hint: "How many electron magnets are left over in each unit? Then times the units, times the magnet of one electron." },
        solution: [`Signs first: 5 − 5 + ${m} = ${m} for each unit.`, `In a cubic meter: ${m} × ${num(units)} × 10²⁸ = ${sci(m * units * 1e28)} lined-up electrons that are not cancelled.`, `Times 9.3 × 10⁻²⁴: ${sci(whole)} A/m.`, ask ? `Compared with iron: ${sci(whole)} / (1.71 × 10⁶) = ${num(whole / iron)}, which is ${num(good)}%.` : `That is ${num(good)} thousand A/m.`],
        sense: "Ferrites are weak magnets beside iron, because many of their spins work against the others. They are used because they hardly conduct.",
        // Go through all the groups of one cubic meter, a hundredth of it at a time.
        proof: () => { let sum = 0; for (let i = 0; i < 100; i++) for (const g of [5, -5, m]) sum += g * ONE * (units * 1e26); return ask ? (100 * sum) / iron : sum / 1000; },
      };
    },
  },
  {
    id: "messenger", name: "With, against, and passing it on", concept: true,
    spot: "Neighbors want to agree or to be opposite, or something between them passes the message on, and the question is how the spins stand in the end.",
    teach: [
      "Think of children in a row who whisper a word along, and each one is told: say the opposite of what you hear. The first says up, the second down, the third up. So the first and the third agree, though nobody asked them to. If the rule is \"say the same\", everybody says up. The rule between two neighbors decides about the whole row.",
      "Atoms do this. In iron the rule comes out as \"the same\". In manganese oxide it is \"the opposite\", and up, down, up, down cancels to nothing outside. The row is in perfect order, and a compass does not notice it.",
      "Often two atoms are too far apart to talk directly. Then a messenger goes between them: a free electron in a metal, an oxygen atom in an oxide. Count how often the message is turned over on the way. Twice against is with. All that matters is whether the number of turnings is even or odd.",
      "How would you see an order that cancels? Send in neutrons. They are tiny magnets themselves, so for them an up atom is not the same as a down atom, and the pattern repeats only after two atoms.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Send neutrons at a crystal. Let their wavelength be 0.8 of the distance between two layers, set that, and note the angle of the first strong beam. Now the crystal gets cold, and its layers stand up, down, up, down. For a neutron the pattern repeats only after two layers, and compared with that distance the wavelength is 0.4. Will the first beam come at a larger angle or at a smaller one?",
      saw: "It moves from 23.6° to 11.5°. So in the cold there is a beam at a small angle, where there was none before. That new spot shows that the layers take turns, though no compass notices anything.",
    },
    plan: [
      "Find the rule between two neighbors, or between an atom and the messenger: with or against.",
      "Go step by step from atom to atom, and write up or down at each.",
      "Even number of turnings: the same way. Odd: opposite.",
      "Then ask what is left outside when you add up all the arrows.",
    ],
    say: {
      ask: "How can a material be in perfect magnetic order and still not act as a magnet at all?",
      points: ["In some materials neighbors want to be opposite", "So the spins stand up, down, up, down through the whole crystal", "Every up is cancelled by a down, so outside nothing is left", "Neutrons can tell up from down and show the order"],
      model: "In some materials the push between neighbors makes them stand opposite instead of the same way. Then the spins go up, down, up, down through the whole crystal. That is as orderly as in iron, but each up is cancelled by a down, so outside there is nothing. You can show the order with neutrons. They are little magnets, and an up atom deflects them differently from a down atom.",
    },
    step: "How does one atom tell the next?",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8, 9]), [thing, start, other] = r.pick([["atoms", "up", "down"], ["compass needles", "north", "south"], ["coins", "heads", "tails"]] as const), same = n % 2 === 1;
          return {
            question: `${capital(thing)} lie in a row, and each one must be the opposite of the one before it. Number 1 shows ${start}. What does number ${n} show?`,
            right: [capital(same ? start : other), `From number 1 to number ${n} there are ${n - 1} turnings. That is an ${same ? "even" : "odd"} number, so it ends ${same ? "as it began" : "the other way"}.`],
            wrong: [[capital(same ? other : start), `Count the steps: from 1 to ${n} there are ${n - 1}, not ${n}. Each step turns it over once.`, "lost-sign", [`${n} turnings, so ${same ? other : start}`]], [`Nothing can be said, because number 1 and number ${n} do not touch`, "They need not touch. The rule is passed on from each one to the next, and so it fixes them all.", "must-touch"]],
            solution: [`Number 1 shows ${start}, number 2 ${other}, number 3 ${start} again.`, `So all odd numbers show ${start}, and all even ones ${other}.`, `Number ${n} is ${same ? "odd" : "even"}: ${same ? start : other}.`],
            sense: "In an antiferromagnet the spins stand like this, through millions of atoms.",
            because: `Number ${n} can be reached in pairs of steps, and each pair brings back the same side. ${same ? "Here nothing is left over after the pairs." : "Here one single step is left over after the pairs."}`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["against", "against"], ["with", "with"]] as const), metal = r.pick(["iron", "nickel", "gadolinium", "cobalt"]);
          return {
            question: `A free electron wanders through ${metal}. Each atom that it meets lines it up ${a} its own spin, and each atom answers in the same way: it lines up ${b} the electron. Two atoms are visited by the same electron, one after the other. How do they stand to each other?`,
            right: ["The same way", a === "against" ? "The electron is against the first atom, and the second atom is against the electron. Against, twice, is with." : "The electron is with the first atom, and the second atom is with the electron. So both agree."],
            wrong: [["Opposite ways", a === "against" ? "That is what one turning would do. Here the message is turned over twice." : "Nothing is turned over on the way here, so nothing can end up opposite.", "lost-sign"], ["Each as it likes, since they do not touch", "They do not touch, but the electron has been at both and carries the message.", "must-touch"]],
            solution: [`Say that the first atom points up. Then the electron points ${a === "against" ? "down" : "up"}.`, `The second atom lines up ${b} the electron, so it points up.`, "Up and up: they stand the same way."],
            sense: "What counts is only that both atoms treat the messenger alike.",
            because: "Turn everything over, first atom, electron and second atom. The rules still hold, and the two atoms still agree. An agreement does not depend on which way is called up.",
          };
        },
        (r) => {
          const [name, cold] = r.pick([["manganese oxide", "at −200 °C"], ["chromium", "on your table"], ["nickel oxide", "on your table"], ["iron oxide with one oxygen for each iron", "at −150 °C"]] as const);
          return {
            question: `In ${name} ${cold} the spins of the atoms are in perfect order: up, down, up, down. You hold a refrigerator magnet to it. What do you notice?`,
            right: ["Almost nothing", "Each up is cancelled by a down next to it. Outside there is nothing for the magnet to hold."],
            wrong: [["It sticks hard, because all its spins are in order", "Order alone does not make a magnet. Here the order is one in which everything cancels.", "order-is-magnet"], ["It is pushed away hard, because half of the spins point against it", "The other half points along it, and the two halves cancel.", "one-part-only"]],
            solution: ["Add up the arrows of two neighbors: up and down make zero.", "The whole crystal is made of such pairs, so nothing is left outside.", "The field of the magnet can only tilt the spins a little, and that gives a very weak pull."],
            sense: "For this reason nobody knew of such materials for a long time, though some are quite common.",
            because: "Shift the whole crystal by one atom, and every up becomes a down. It is still the same crystal. A magnet would have to turn its poles around by that, so it cannot be one.",
          };
        },
        (r) => {
          const metal = r.pick(["iron", "cobalt", "nickel"]);
          return {
            question: `The electrons that make ${metal} magnetic sit rather deep inside their atoms and hardly reach those of the next atom. Yet each atom seems to know how its neighbor stands. How can that be?`,
            right: ["Other electrons move from atom to atom and carry the message", "They are lined up by one atom and influence the next one."],
            wrong: [["It cannot be, so each atom must line up by chance", "By chance the spins would point all ways. In a region of a magnet nearly all agree.", "must-touch"], ["Each atom feels the magnetic field of its neighbor, and that is strong enough", "That field exists. But heat stands on the other side of the account, and it is about a thousand times stronger.", "one-part-only"]],
            solution: ["Two electrons with the same spin keep out of each other's way, and that saves electric energy. This effect needs electrons that come close to each other.", "The deep electrons of two atoms hardly do. But a free electron comes close to both, one after the other.", "So the first atom sets the electron, and the electron sets the second atom."],
            sense: "In iron the magnetic electrons also do some wandering themselves, so there the full story is longer.",
            because: "In a crystal with no free electrons and no atom in between, no such order is found at ordinary temperatures. It takes somebody to carry the message.",
          };
        },
        (r) => {
          const [name, temp] = r.pick([["manganese oxide", "−155 °C"], ["nickel oxide", "about 250 °C"], ["cobalt oxide", "about 18 °C"], ["iron oxide with one oxygen for each iron", "about −75 °C"]] as const);
          return {
            question: `Up to ${temp}, ${name} has the order up, down, up, down. What happens to it when it gets warmer than that?`,
            right: ["The spins point all ways, as in iron above its Curie temperature", "Heat wins against the push between neighbors, whether this push wants them the same or opposite."],
            wrong: [["It turns into an ordinary magnet, because the downs turn up", "For that the rule between neighbors would have to change. Heat does not change the rule. It breaks the order.", "lost-sign"], ["Its atoms lose their magnetism", "Each atom keeps its lined-up electrons. Only the agreement between the atoms is gone.", "atoms-changed"]],
            solution: ["The order comes from a push between neighbors.", `Heat shakes the spins, and at ${temp} the push can no longer hold them.`, "Above that temperature each spin points its own way. The material then answers a magnet weakly, like any other with loose spins."],
            sense: "This temperature is named after Louis Néel. It does for up and down what the Curie temperature does for iron.",
            because: "Neutrons show it: the extra spots that belong to the order get weaker on warming and are gone above this temperature.",
          };
        },
      ],
      2: [
        (r) => {
          const metal = r.pick(["manganese", "nickel", "iron", "cobalt"]);
          return {
            question: `In an oxide an oxygen atom sits between two ${metal} atoms. It has a pair of electrons, one up and one down. The up one leans over to the ${metal} atom on the left, the down one to the ${metal} atom on the right. Both ${metal} atoms want to be opposite to the electron that visits them. How do the two ${metal} atoms stand?`,
            right: ["Opposite ways", "The left one is against an up electron, so it points down. The right one is against a down electron, so it points up."],
            wrong: [["The same way", "Against, twice, would be with. But here there is one more turning: the two electrons of the pair are opposite to each other. Three turnings make opposite.", "lost-sign"], ["Each as it likes", "Oxygen as a whole is no magnet, because its pair cancels. But its two electrons reach out to different sides and carry the message.", "must-touch"]],
            solution: ["Left side: the visiting electron is up, so the metal atom points down.", "Right side: the visiting electron is down, so the metal atom points up.", "So the two metal atoms stand opposite, though they never touch. Count the turnings: atom to electron, electron to its partner, electron to atom. That makes three."],
            sense: "This is why so many oxides are antiferromagnets.",
            because: "Try the other case. If both metal atoms pointed down, both would want an up electron from the pair. But a pair has only one up electron to give.",
          };
        },
        (r) => {
          const [name, warm] = r.pick([["manganese oxide", "at room temperature"], ["nickel oxide", "at 300 °C"], ["iron oxide with one oxygen for each iron", "at room temperature"]] as const);
          return {
            question: `A beam of neutrons is sent through a crystal of ${name}. In the cold there are extra spots at new angles, which belong to twice the distance between the layers. ${capital(warm)} these spots are gone. X-rays show no extra spots at any temperature. What does this tell you?`,
            right: ["In the cold the spins stand up, down, up, down", "Warmth breaks this order. A neutron is a small magnet, so for it an up layer differs from a down layer. The pattern repeats only after two layers."],
            wrong: [["In the cold the atoms move twice as far apart", "Then X-rays would show it as well, for they see where the atoms are.", "atoms-changed"], ["In the cold every second atom is missing", "X-rays see the same atoms at the same places all the time. What changes is something that only a magnet can feel.", "atoms-changed"]],
            solution: ["X-rays see the electrons of the atoms, whichever way their spins point. They find no change, so the atoms stay where they are.", "A neutron has no charge but is a tiny magnet. It can tell an up atom from a down atom.", "If ups and downs take turns, the pattern repeats after twice the distance. That gives extra spots.", "When the spots disappear, the order of the spins has gone."],
            sense: "Shull and Smart saw this in 1949. It was the first direct proof of an order that nobody can feel with a magnet.",
            because: "If all spins pointed the same way instead, each layer would look like the next one to the neutrons too, and there would be no spots for twice the distance.",
          };
        },
        (r) => {
          const parts = r.pick(["copper, manganese and aluminum", "copper, manganese and tin"]);
          return {
            question: `None of the metals ${parts} is a magnet that you could pick up a nail with. Melted together in the right parts they make one. The manganese atoms carry the spins, in the pure metal as well as in the alloy. What has changed?`,
            right: ["The manganese atoms sit farther apart and now agree", "The push between neighbors depends on their distance. In pure manganese they work against each other, and in the alloy it makes them agree."],
            wrong: [["The other metals became magnetic in the mixture", "They hardly do anything themselves. They only keep the manganese atoms at the right distance.", "atoms-changed"], ["The manganese atoms got more lined-up electrons by touching the others", "The spins of the manganese atoms were there before. In the pure metal they only stand so that they cancel.", "atoms-changed"]],
            solution: ["A manganese atom has several lined-up electrons, in the pure metal too.", "There neighbors want to be opposite, and all cancels.", "In the alloy other atoms sit in between, and the manganese atoms are farther apart. At this distance the push has changed its sign.", "Now neighbors want to agree, and the piece becomes a magnet."],
            sense: "Friedrich Heusler found it in 1903, and it is still a warning against easy answers about which materials are magnets.",
            because: "Squeeze or stretch certain crystals only a little, and their order jumps from opposite to equal. The atoms are the same, and only their distance has changed.",
          };
        },
        (r) => {
          const [name, neel] = r.pick([["manganese oxide", 118], ["a crystal of iron fluoride", 78], ["a crystal of manganese fluoride", 67]] as const);
          return {
            question: `${capital(name)} is cooled in a weak field. Its weak response grows at first, as with any loose spins. At ${neel} K it stops growing, and in greater cold it even gets smaller for a field along the spins. Why?`,
            right: ["The spins now hold each other in the order up, down", "Then the field can hardly turn them any more. Loose spins follow a field more easily the colder it is. Spins that hold each other do not."],
            wrong: [["The cold has weakened the atoms' magnets", "Each atom has the same lined-up electrons as before. They are only held fast by their neighbors.", "atoms-changed"], ["All spins have lined up along the field already, so nothing is left to gain", "Then the crystal would be a strong magnet. But its response is tiny.", "order-is-magnet"]],
            solution: [`Above ${neel} K heat keeps the spins loose. The colder it gets, the less heat works against the field, so the response grows.`, `At ${neel} K the push between neighbors wins. The spins settle as up, down, up, down.`, "Now each one is held by its neighbors, and a weak field can hardly do anything against that."],
            sense: "Such a kink in the curve was the first hint of this hidden order, years before anyone could see it.",
            because: "Iron does the opposite at its Curie temperature: its response shoots up. The difference is only the sign of the push between neighbors.",
          };
        },
        (r) => {
          const n = r.pick([3, 5, 7]), k = (n + 1) / 2;
          return {
            question: `A tiny crystal is built up layer by layer. Within each layer all spins agree, and neighboring layers stand opposite. All layers are equally strong. The crystal has ${n} layers. How strong a magnet is it, compared with one single layer?`,
            right: ["As strong as one layer", `${k} layers point one way and ${k - 1} the other. One is left over.`],
            wrong: [[`${n} times as strong`, "That would need all layers to point the same way. Here neighbors cancel.", "arrows-as-numbers", [`1 × ${n} = ${n}`]], ["It is no magnet at all", `Opposite layers do cancel, but only in pairs. With ${n} layers one has no partner.`, "lost-sign"]],
            solution: [`Go through the layers: up, down, up and so on. There are ${k} ups and ${k - 1} ${k === 2 ? "down" : "downs"}.`, k === 2 ? "One up and the down cancel." : `${k - 1} pairs of up and down cancel.`, "One up layer is left over, so the crystal is as strong as one layer."],
            sense: "Such films are really made, and one can see their magnetism come and go with every layer that is added.",
            because: "Add one more layer, and it cancels the one that was left. So the crystal can only have the strength of one layer or of none, however thick it is.",
          };
        },
      ],
      3: [
        (r) => {
          const shape = r.pick(["at the three corners of a triangle", "in a triangle, each one next to the two others"]);
          return {
            question: `Three atoms sit ${shape}. Each pair wants to be opposite. The spins can only point up or down. What is the best that they can do?`,
            right: ["Two pairs are content, and the third one is not", "If the first is up and the second down, the third cannot be opposite to both. So one pair has to stand the same way."],
            wrong: [["All three pairs are content, as in a row: up, down, up", "In a row that works. But here the third atom is also a neighbor of the first, and both are up.", "lost-sign"], ["No pair can be content, so there is no order at all", "Two of the three pairs can always be content. It is only never all of them.", "one-part-only"]],
            solution: ["Begin with the first atom up. The second one wants to be opposite: down.", "The third has two neighbors, one up and one down. Whatever it does, it agrees with one of them.", "So one of the three pairs always loses out. There are six equally good ways to arrange it."],
            sense: "Crystals built from such triangles are studied a lot today. Some of them seem to find no order even close to absolute zero.",
            because: "Walk once around the triangle: opposite, three times, is an odd number of turnings. But you are back at the first atom, which cannot be opposite to itself.",
          };
        },
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8, 9]), same = n % 2 === 1;
          return {
            question: `Two iron films are kept apart by a film of a metal in which each layer of atoms stands opposite to the next one, ${n} layers thick. The first layer of this film stands opposite to the iron below it, and the iron above stands opposite to the last layer. How do the two iron films stand to each other?`,
            right: [same ? "The same way" : "Opposite ways", `From iron to iron there are ${n + 1} steps, and each one turns the direction over. ${n + 1} is ${same ? "even" : "odd"}.`],
            wrong: [[same ? "Opposite ways" : "The same way", `You counted the ${n} layers. But the steps count, and there is one more: into the film, ${n - 1} times within it, and out of it.`, "lost-sign", [`${n} is ${same ? "odd" : "even"}`]], ["Each as it likes", "They do not touch, but the film between them passes the message on, layer by layer.", "must-touch"]],
            solution: ["Say that the lower iron points up. Then the first layer points down.", `Within the film there are ${n - 1} more turnings, so layer ${n} points ${n % 2 === 1 ? "down" : "up"}.`, `The upper iron is opposite to that: ${same ? "up" : "down"}. So the two iron films stand ${same ? "the same way" : "opposite"}.`],
            sense: "Stacks like this are inside the reading heads of hard disks. Their electric resistance changes a lot when the two films turn from opposite to equal.",
            because: "One layer more or less turns the answer over, and this has been seen: grow the film like a wedge, and the upper iron changes its direction again and again along it.",
          };
        },
        (r) => {
          const metal = r.pick(["holmium", "terbium", "dysprosium"]);
          return {
            question: `In a cold crystal of ${metal} all spins of one layer agree. Each layer wants to agree with the next one. It also wants to be opposite to the next but one, and this second wish is half as strong as the first. What does such a crystal do?`,
            right: ["Turn each layer by the same angle, like a spiral staircase", "Each layer then agrees partly with its neighbor, and is turned far away from the next but one."],
            wrong: [["Point all layers the same way, since neighbors count most", "The neighbors do have the stronger wish. But a small turn costs very little with the neighbor, and the next but one is turned twice as far. So turning wins more than it costs.", "one-part-only"], ["Give up all order, since the two wishes contradict each other", "They do not contradict each other if the arrows may turn. Up and down are not the only choices.", "one-part-only"]],
            solution: ["Let each layer be turned by an angle. If it is small, neighbors still nearly agree.", "The next but one is turned by twice the angle, so it is well on its way to being opposite.", "The best compromise is the same angle at each step. That makes a spiral."],
            sense: "Neutrons have shown such spirals. In holmium the angle even changes with the temperature.",
            because: "For a small turn the loss with the neighbor goes as the square of the angle. The next but one is turned by twice the angle, and that squared is four times as much. So turning pays as soon as the second wish is more than a quarter of the first, and here it is a half.",
          };
        },
        (r) => {
          const [rare, common] = r.pick([["gadolinium", "cobalt"], ["terbium", "iron"], ["gadolinium", "iron"]] as const);
          return {
            question: `In an alloy of ${rare} and ${common} the free electrons line up with the spins of the ${rare} atoms, but against those of the ${common} atoms. How do ${rare} and ${common} stand to each other, and what about two ${common} atoms?`,
            right: [`${capital(rare)} and ${common} stand opposite, two ${common} atoms the same way`, "Between unlike atoms the message is turned over once. Between two like atoms it is turned over twice, or not at all."],
            wrong: [[`${capital(rare)} and ${common} stand the same way, and so do two ${common} atoms`, "That holds only if both atoms treat the electron alike. Here one goes with it and the other against it.", "lost-sign"], [`${capital(rare)} and ${common} stand opposite, and so do two ${common} atoms`, `Two ${common} atoms are both against the electron. Against, twice, is with.`, "lost-sign"]],
            solution: [`Let the electron point up. The ${rare} atoms are with it: up.`, `The ${common} atoms are against it: down.`, `So the two sorts stand opposite, and all ${common} atoms agree with one another.`],
            sense: "The two sorts are not equally strong and do not react to warmth in the same way. With the right mixture there is one temperature at which such an alloy cancels itself completely. Below it one sort wins, and above it the other.",
            because: `Turn all spins of the ${common} atoms over in your mind. You get an alloy in which both sorts are with the electron, and there all agree. Turn them back, and only the pairs of unlike atoms change.`,
          };
        },
        (r) => {
          const metal = r.pick(["iron", "nickel", "cobalt"]);
          return {
            question: `Someone wants to know whether a new oxide of ${metal} has no order at all, or a hidden order of the kind up, down, up, down. A strong magnet hardly pulls it at any temperature. Which test can decide?`,
            right: ["Send neutrons through it, cold and warm, and compare the spots", "Neutrons are small magnets and tell an up atom from a down atom. Only an order of the spins makes extra spots that come and go with the temperature."],
            wrong: [["Magnetize it in a strong field and see whether it keeps its magnetism", "It would keep none in either case. Up and down cancel, and without order there is nothing to keep.", "order-is-magnet"], ["Look at it with X-rays, which show where every atom is", "They show where the atoms are, but not which way their spins point.", "one-part-only"]],
            solution: ["Outside, both cases look alike: almost no pull.", "To tell them apart you need a probe that feels the direction of single spins. A neutron does.", "In the cold, up and down in turn repeat after twice the distance and give extra spots. Warm it above the Néel temperature, and they must disappear.", "If no spots come at any temperature, there is no such order."],
            sense: "Another sign would be a kink in the weak response, or extra heat needed near one temperature. But only neutrons show the pattern itself.",
            because: "The extra spots belong to twice the distance between the atoms. Nothing else in the crystal repeats at that distance.",
          };
        },
      ],
    }),
  },
  {
    id: "does-it-pay", name: "Does it pay to turn spins over?",
    spot: "States crowded at the top energy (D), an energy I that each saved pair brings, and the question whether a metal magnetizes itself.",
    teach: [
      "Two stacks of chairs stand side by side, equally high. You take chairs from the one and put them on the other. The first chair is hardly lifted at all, for it comes from the top of one stack and goes to the top of the other. But then the one stack is lower and the other higher. The next chair has a longer way, and the one after that a longer one still. So the work does not go as the number of chairs. It goes as the square.",
      "The chairs are electrons, the stacks are the states for spin up and spin down. How high a layer of them is depends on how crowded the states are. With D states for each electron volt, n electrons make a layer of n/D. All in all the lifting costs n²/D. If D is large, many chairs fit into a thin layer, and the work is small.",
      "What do you win? Every pair of opposite spins that disappears saves an energy I, and after n electrons have moved there are n² such pairs fewer. So the gain is I n².",
      "Both sides go as n². So divide one by the other, and n drops out: gain divided by cost is I × D. More than 1, and the metal magnetizes itself. Less than 1, and it never pays, neither for few nor for many.",
    ],
    plan: [
      "Write down both sides: cost n²/D, gain I n².",
      "Is only the yes or no asked? Then work out I × D and compare it with 1.",
      "If an energy is asked, put in the numbers, and do not forget the square of n.",
      "Gain minus cost says what is really won.",
      "Below 1 nothing happens by itself. But an outside field gets help: the response is 1/(1 − I D) times as large.",
    ],
    say: {
      ask: "Why is iron magnetic, and copper, only three places farther in the table, is not?",
      points: ["Electrons with the same spin keep apart and save electric energy", "Lining up means lifting electrons to higher states, and that costs energy", "In iron many states crowd together at the top, so the lifting is cheap", "In copper there are few states at the top, so it costs too much"],
      model: "In both metals it would save electric energy if more electrons had the same spin. But to get there, electrons have to be taken from one pile and put on top of the other, and lifting costs energy. In iron the states at the top are crowded, so the pile hardly gets higher and the bargain pays. In copper the crowded states are all full. At the top there are few, the pile rises quickly, and it does not pay.",
    },
    step: "Going deeper: does it pay to turn a spin over?",
    before: { lesson: "paramagnetism", what: "how the electrons of a metal fill their states from the bottom up, one spin up and one spin down in each" },
    make: (r, level): Made | null => {
      const [metal, I, D] = r.chance(0.4) ? r.pick([["iron", 0.93, 1.5], ["nickel", 1, 2], ["cobalt", 0.98, 1.7], ["palladium", 0.7, 1.14], ["platinum", 0.6, 0.9], ["copper", 0.7, 0.15], ["aluminum", 0.6, 0.2]] as const) : [r.pick(["a new alloy", "a metal film", "a compound of iron", "a metal under high pressure", "a rare alloy"]), r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1]), r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 1.6, 2, 2.5])] as const;
      const n = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), cost = (n * n) / D * 1000, gain = I * n * n * 1000, ID = I * D, states = `${num(D)} states for each atom and electron volt, for one kind of spin`;
      /** Move the electrons over one thin layer at a time, and add up how far each one is lifted. */
      const lift = (much: number) => area((x) => x / D - -x / D, 0, much, 400) * 1000;
      /** Count the pairs of opposite spins before and after, for 5 electrons in each pile. */
      const saved = (much: number) => (5 * 5 - (5 + much) * (5 - much)) * I * 1000;
      if (level === 1) {
        if (r.chance(0.6)) return {
          question: `In ${metal} there are ${states}, at the top of the pile. ${num(n)} electrons for each atom are taken from the down pile and put on the up pile. How much energy does the lifting cost, in thousandths of an electron volt for each atom?`,
          right: { value: cost, why: `The cost is n²/D = ${num(n)}² / ${num(D)} = ${num(cost / 1000)} eV, or ${num(cost)} thousandths.` },
          wrong: [
            { value: (n / D) * 1000, why: `${num(n / D)} eV is how far each electron is lifted. There are ${num(n)} of them for each atom.`, mistake: "stopped-early", work: [`${num(n)} / ${num(D)} = ${num(n / D)} eV`] },
            { value: n * n * D * 1000, why: "You multiplied by D. But the more crowded the states are, the thinner the layer, and the less it costs.", mistake: "upside-down", work: [`${num(n)}² × ${num(D)} = ${num(n * n * D)} eV`] },
            { value: cost / 2, why: "You lifted the electrons only as far as the old top. They go on above it, another half layer on average.", mistake: "one-part-only", work: [`½ × ${num(n)}² / ${num(D)} = ${num(cost / 2000)} eV`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "How high is a layer of n electrons? Each one is lifted by that much on average. Then multiply by how many there are." },
          solution: [`With ${num(D)} states for each electron volt, ${num(n)} electrons fill a layer of ${num(n)} / ${num(D)} = ${num(n / D)} eV.`, `They come from half a layer below the old top and end half a layer above it. So each is lifted by ${num(n / D)} eV on average.`, `There are ${num(n)} of them for each atom: ${num(n)} × ${num(n / D)} = ${num(cost / 1000)} eV, or ${num(cost)} thousandths.`],
          sense: "Twice as many electrons would cost four times as much, because each one would also be lifted twice as far.",
          proof: () => lift(n),
        };
        return {
          question: `In ${metal} each pair of opposite spins costs ${num(I)} eV more than a pair of equal ones. ${num(n)} electrons for each atom are turned from down to up. How much energy does this save, in thousandths of an electron volt for each atom?`,
          right: { value: gain, why: `There are n² = ${num(n * n)} pairs of opposite spins fewer, and each saves ${num(I)} eV: ${num(gain)} thousandths.` },
          wrong: [
            { value: I * n * 1000, why: "You let the saving grow evenly with the number. But the pairs that disappear go as the square, n².", mistake: "grows-evenly", work: [`${num(I)} × ${num(n)} = ${num(I * n)} eV`] },
            { value: 2 * gain, why: "The pairs were counted twice. (N/2 + n) × (N/2 − n) is N²/4 − n², so n² are gone, once.", mistake: "upside-down", work: [`2 × ${num(I)} × ${num(n)}² = ${num(gain / 500)} eV`] },
            { value: ((n * n) / I) * 1000, why: "You divided by the energy of a pair. The more each pair saves, the more is saved in all.", mistake: "upside-down", work: [`${num(n)}² / ${num(I)} = ${num((n * n) / I)} eV`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "By how many pairs of opposite spins are there fewer? Multiply (N/2 + n) (N/2 − n) out." },
          solution: ["At first there are N/2 up and N/2 down, so N/2 × N/2 = N²/4 pairs of opposite spins.", "Then there are (N/2 + n) (N/2 − n) = N²/4 − n². So n² pairs are gone, whatever N is.", `${num(n)}² = ${num(n * n)} pairs, and each saves ${num(I)} eV: ${num(gain / 1000)} eV, or ${num(gain)} thousandths.`],
          sense: "The saving comes from electrons with equal spins keeping out of each other's way.",
          proof: () => saved(n),
        };
      }
      if (level === 2) {
        const net = gain - cost;
        if (Math.abs(net) < 0.12 * Math.max(gain, cost)) return null;
        const wins = net > 0;
        return {
          question: `In ${metal} there are ${states}. Each pair of opposite spins that disappears saves ${num(I)} eV. ${num(n)} electrons for each atom are turned from down to up. How does the energy of each atom change in all, in thousandths of an electron volt?`,
          right: { text: `It ${wins ? "falls" : "rises"} by ${num(Math.abs(net), 4)}`, value: net, why: `The saving is ${num(gain, 4)} and the lifting costs ${num(cost, 4)}. ${wins ? "More is saved than paid" : "More is paid than saved"}, by ${num(Math.abs(net), 4)}.` },
          wrong: [
            { text: `It ${wins ? "rises" : "falls"} by ${num(Math.abs(net), 4)}`, value: -net, why: `The size is right, and the two sides changed places. Here the ${wins ? "saving" : "cost"} is the larger one.`, mistake: "upside-down", work: [`Cost ${num(gain, 4)}, saving ${num(cost, 4)}`] },
            { text: `It falls by ${num(gain, 4)}`, value: gain, why: "That is the saving alone. The electrons also have to be lifted, and this costs.", mistake: "one-part-only", work: [`${num(I)} × ${num(n)}² = ${num(gain / 1000, 4)} eV`] },
            { text: `It rises by ${num(cost, 4)}`, value: -cost, why: "That is the lifting alone. Pairs of opposite spins disappear as well, and this saves.", mistake: "one-part-only", work: [`${num(n)}² / ${num(D)} = ${num(cost / 1000, 4)} eV`] },
          ],
          solution: [`Cost: n²/D = ${num(n)}² / ${num(D)} = ${num(cost / 1000, 4)} eV, or ${num(cost, 4)} thousandths.`, `Gain: I n² = ${num(I)} × ${num(n)}² = ${num(gain / 1000, 4)} eV, or ${num(gain, 4)} thousandths.`, `Gain minus cost is ${num(gain, 4)} − ${num(cost, 4)} = ${num(net, 4)}. So the energy ${wins ? "falls" : "rises"} by ${num(Math.abs(net), 4)} thousandths of an electron volt.`],
          sense: `Check with I × D = ${num(I)} × ${num(D)} = ${num(ID)}. It is ${wins ? "more" : "less"} than 1, so it ${wins ? "pays, and the metal magnetizes itself" : "does not pay, and nothing happens by itself"}.`,
          proof: () => saved(n) - lift(n),
        };
      }
      if (ID >= 0.95 || ID < 0.1) return null;
      if (r.chance(0.5)) {
        const more = 100 * (1 / ID - 1);
        return {
          question: `In ${metal} I × D is ${num(I)} × ${num(D)} = ${num(ID)}, so it is not a magnet by itself. Suppose one could crowd the states at the top closer together and leave I as it is. By how many percent would D have to grow at least, for the metal to magnetize itself?`,
          right: { value: more, why: `D must reach 1/I = ${num(1 / I)}. That is ${num(1 / I)} / ${num(D)} = ${num(1 / ID)} times as much, so ${num(more)}% more.` },
          wrong: [
            { value: 100 * (1 - ID), why: `You took the ${num(1 - ID)} that are missing to 1 as the share. But the percent have to be counted from the D that is there, and that is smaller.`, mistake: "grows-evenly", work: [`1 − ${num(ID)} = ${num(1 - ID)}`] },
            { value: 100 / ID, why: "That is how large D must be, in percent of what it is now. The question is how much more.", mistake: "stopped-early", work: [`1 / ${num(ID)} = ${num(1 / ID)}`] },
            { value: 100 * (1 / I - D), why: "You gave the difference of the two values of D. Percent need the comparison with what is there now.", mistake: "stopped-early", work: [`${num(1 / I)} − ${num(D)} = ${num(round(1 / I, 4) - D)}`] },
          ],
          typed: { unit: "%", hint: "The border is at I × D = 1. Which D belongs to it? How much more is that than now?" },
          solution: ["It pays as soon as the gain I n² is larger than the cost n²/D. The border is I × D = 1.", `With I = ${num(I)} that needs D = 1 / ${num(I)} = ${num(1 / I)}.`, `Now D is ${num(D)}. ${num(1 / I)} / ${num(D)} = ${num(1 / ID)}, so D must grow by ${num(more)}%.`],
          sense: ID > 0.7 ? "That is not so far away. Palladium is such a metal, and a little iron or cobalt in it makes it magnetic." : "That is a long way. Most metals are like this.",
          // Raise D bit by bit until moving a few electrons no longer costs anything.
          proof: () => 100 * (solve((d) => saved(0.1) - area((x) => (2 * x) / d, 0, 0.1, 200) * 1000, 0.01, 50) / D - 1),
        };
      }
      const help = 1 / (1 - ID);
      return {
        question: `${capital(metal)} is not a magnet by itself: I × D is ${num(I)} × ${num(D)} = ${num(ID)}. But when a field from outside turns some spins over, the pairs saved help it along. How many times larger is the response than it would be if equal spins saved nothing (I = 0)?`,
        right: { value: help, why: `The field has to pay only what the gain does not cover: the share 1 − ${num(ID)} = ${num(1 - ID)} of the cost. So it turns 1 / ${num(1 - ID)} = ${num(help)} times as many.` },
        wrong: [
          { value: 1 + ID, why: "That is only the first round of help. The spins that it turns over help again, and so on.", mistake: "one-part-only", work: [`1 + ${num(ID)} = ${num(1 + ID)}`] },
          { value: 1 / ID, why: "You divided by I × D. Then a metal with more help would answer less. What counts is how much of the cost is left.", mistake: "upside-down", work: [`1 / ${num(ID)} = ${num(1 / ID)}`] },
          { value: 1, why: "It would be 1 if the gain did nothing as long as I × D is below 1. It does not pay for everything, but it pays a part.", mistake: "one-part-only", work: ["Below 1 nothing happens, so no help"] },
        ],
        typed: { unit: "times", hint: "Which share of the cost is not covered by the gain? The field has to pay only this." },
        solution: [`Turning n electrons costs n²/D, and I n² of that comes back. What is left is (n²/D) × (1 − I D) = ${num(1 - ID)} of the cost.`, "The field pays for the rest, and its help grows evenly with n. So the electrons stop where the slope of the cost meets the push of the field.", `If the cost is only ${num(1 - ID)} times as steep, that point lies 1 / ${num(1 - ID)} = ${num(help)} times as far out.`],
        sense: `Add up the echo: 1 + ${num(ID)} + ${num(ID * ID)} and so on gives the same ${num(help)}. At I × D = 1 it would never end, and that is the border to a magnet.`,
        // Find the lowest point of the energy in a weak field, with the help and without it.
        proof: () => { const push = 0.001, rest = (i: number) => solve((q) => slope((x) => (x * x) / D - i * x * x - push * x, q, 1e-5), 0, 10); return rest(I) / rest(0); },
      };
    },
  },
  {
    id: "price-of-order", name: "The price of breaking the order",
    spot: "A share of the magnetization is left, or a temperature near the Curie temperature is given, and energy, heat or the order itself is asked.",
    teach: [
      "At a dance everybody holds hands with everybody. If one in ten goes home, how many hands are let go? More than a tenth, because each person who leaves breaks up many pairs, and pairs are what counts. With 90 percent of the people, only 0.9 × 0.9 = 81 percent of the pairs are left.",
      "Lined-up spins are such pairs. The energy that holds them goes as the square of the order. With half of the magnetization left, only a quarter of the energy is left, so three quarters of the price has been paid already.",
      "The whole price for one spin is ½ k T_c. Why the half? The push on one spin at full order is worth k T_c. But spins hold each other, so if you give each its full share, every pair is counted twice.",
      "Near the Curie temperature the square of the order runs down along a straight line, 3 × (1 − T/T_c). The order itself is the root of that. At 1 percent below T_c the square is 0.03, and the order is still 17 percent. So the last bit goes very steeply, and there the iron swallows the most heat: 1.5 k for each spin and each degree.",
    ],
    see: {
      demo: { plot: "spinheat" },
      guess: "Iron: read off how much is lined up at 900 K, 1,000 K and 1,040 K. Its Curie temperature is 1,043 K. Does the share fall evenly? And where on the way is the extra heat for one more degree the largest?",
      saw: "61%, 35% and 9%. The last 43 degrees take away as much as the first 870 together. The extra heat gets larger all the way, up to 1.5 k just below 1,043 K, and beyond that there is nothing left to pay.",
    },
    plan: [
      "Is the order asked, or its energy? The energy goes as the square of the order.",
      "Paid and still to be paid add up to 100 percent.",
      "Near T_c: square of the order = 3 × (1 − T/T_c). Take the root for the order.",
      "For joules: ½ k T_c for each spin at full order, or 1.5 k for each degree close to T_c. Then times the number of spins.",
    ],
    say: {
      ask: "Why does iron need so much extra heat just below 770 °C, and none just above?",
      points: ["Lined-up spins have less energy, so breaking the order costs heat", "Far below the Curie temperature the order hardly changes", "Close to it the order falls very steeply, so each degree breaks a lot", "Above it no order is left to break"],
      model: "Spins that agree have less energy, so to break their order you must pay with heat. Far below 770 degrees each degree breaks only a little. Close to it the order falls faster and faster, so each degree costs more and more. At 770 it is all gone. After that no heat goes into breaking order any more, and the extra cost is suddenly zero.",
    },
    step: "Paying to break the order",
    before: { lesson: "ferromagnetism", what: "the two curves that cross, tanh x and (T/T_c) x, and how the crossing slides down to zero at the Curie temperature" },
    make: (r, level): Made | null => {
      const [metal, Tc, spins] = r.pick([["iron", 1043, 1.08e25], ["nickel", 627, 1.03e25], ["cobalt", 1388, 1.02e25], ["gadolinium", 293, 3.83e24]] as const);
      /** Break the order bit by bit, from `from` down to `to`. The push on a spin is k T_c times the order that is left. */
      const paid = (from: number, to: number) => area((m) => m, to, from, 400);
      if (level === 1) {
        const pct = r.pick([95, 90, 85, 80, 75, 70, 60, 55, 50, 45, 40, 30, 25, 20]), m = pct / 100, ask = r.int(0, 2), which = r.pick(["A piece of iron", "A nickel wire", "A cobalt magnet", "A bar of steel", "A gadolinium disc", "An alloy"]);
        if (ask < 2) {
          const left = 100 * m * m, value = ask ? left : 100 - left;
          return {
            question: `${which} is warmed until ${pct}% of the full magnetization is left within its regions. How much of the energy for breaking the order ${ask ? "is still to be paid" : "has been paid by then"}, in percent of the whole?`,
            right: { value, why: `The energy goes as the square: ${num(m)}² = ${num(m * m)}. So ${num(left)}% is still to be paid${ask ? "" : `, and ${num(100 - left)}% has been paid`}.` },
            wrong: [
              { value: ask ? pct : 100 - pct, why: "You let the energy go evenly with the order. It goes as the square, because the spins hold each other in pairs.", mistake: "grows-evenly", work: [ask ? `${pct}% left, so ${pct}% to be paid` : `100 − ${pct} = ${100 - pct}`] },
              { value: ask ? 100 - left : left, why: ask ? "That is what has been paid already. The question is about the rest." : "That is what is still to be paid. The question is what has been paid already.", mistake: "stopped-early", work: [ask ? `100 − ${num(left)} = ${num(100 - left)}` : `${num(m)}² = ${num(m * m)}`] },
              { value: ask ? 100 * Math.sqrt(m) : 100 * (1 - Math.sqrt(m)), why: "You took the root where the square belongs. Fewer spins in line means much less energy left, not a little less.", mistake: "upside-down", work: [`√${num(m)} = ${num(Math.sqrt(m))}`] },
            ],
            typed: { unit: "%", hint: `The energy that is still held goes as the square of the order. What is ${num(m)} × ${num(m)}?` },
            solution: ["Each spin is held by a push that grows with the order, and the number of spins in line grows with it too. So the energy goes as the square of the order.", `${num(m)}² = ${num(m * m)}: of the whole energy ${num(left)}% is still in the order, and that has yet to be paid.`, ...(ask ? [] : [`So 100 − ${num(left)} = ${num(100 - left)}% has been paid.`])],
            sense: m >= 0.5 ? `Only ${100 - pct}% of the order is gone, but ${num(100 - left)}% of the energy is paid. The first bits of order are the most expensive ones.` : "Little order is left, and its energy is smaller still.",
            proof: () => 100 * (ask ? paid(m, 0) : paid(1, m)) / paid(1, 0),
          };
        }
        const x = r.pick([10, 19, 20, 25, 30, 36, 40, 50, 51, 60, 64, 70, 75, 80, 84, 90, 91, 96]), rest = Math.sqrt(1 - x / 100);
        return {
          question: `${which} is warmed until ${x}% of the energy for breaking its order has been paid. How much of the full magnetization is left within its regions, in percent?`,
          right: { value: 100 * rest, why: `${100 - x}% of the energy is left. It is the square of the order, so the order is √${num(1 - x / 100)} = ${num(rest)}, or ${num(100 * rest)}%.` },
          wrong: [
            { value: 100 - x, why: "That is the energy that is left. The order is the root of it.", mistake: "stopped-early", work: [`100 − ${x} = ${100 - x}`] },
            { value: 100 * (1 - x / 100) ** 2, why: "You squared where the root belongs. The energy is the square of the order, so the order is the root of the energy.", mistake: "upside-down", work: [`${num(1 - x / 100)}² = ${num((1 - x / 100) ** 2)}`] },
            { value: 100 * Math.sqrt(x / 100), why: `You took the root of the ${x}% that are paid. What still stands in line belongs to the part that is not paid.`, mistake: "one-part-only", work: [`√${num(x / 100)} = ${num(Math.sqrt(x / 100))}`] },
          ],
          typed: { unit: "%", hint: "How much of the energy is left? It is the square of the order." },
          solution: [`If ${x}% is paid, ${100 - x}% of the energy is still held in the order.`, "This energy goes as the square of the order. So to get the order, take the root.", `√${num(1 - x / 100)} = ${num(rest)}, which is ${num(100 * rest)}%.`],
          sense: `The order is always larger than its square here: ${num(100 * rest)}% of the order holds ${100 - x}% of the energy.`,
          proof: () => 100 * solve((q) => paid(1, q) / paid(1, 0) - x / 100, 0, 1),
        };
      }
      if (level === 2) {
        const below = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), eps = below / Tc;
        if (eps > 0.02) return null;
        const sq = 3 * eps, m = 100 * Math.sqrt(sq), byPercent = r.chance(0.3), pc = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 1.8, 2]), e = byPercent ? pc / 100 : eps, square = 3 * e, share = 100 * Math.sqrt(square);
        return {
          question: byPercent ? `A magnet is warmed to ${num(pc)}% below its Curie temperature, counted from absolute zero. In the simple theory, how much of its full magnetization is left within the regions, in percent?` : `${capital(metal)} has a Curie temperature of ${num(Tc)} K. ${r.pick(["It is warmed to", "A piece of it sits in an oven at", "On cooling from a higher temperature it has reached"])} ${num(Tc - below)} K, ${below === 1 ? "one degree" : `${below} degrees`} below that. In the simple theory, how much of its full magnetization is left within the regions, in percent?`,
          right: { value: byPercent ? share : m, why: `1 − T/T_c is ${num(e)}. Three times that is ${num(square)}, and the root is ${num(Math.sqrt(square))}: ${num(share)}%.` },
          wrong: [
            { value: 100 * square, why: "That is the square of the order. The root is still missing.", mistake: "stopped-early", work: [`3 × ${num(e)} = ${num(square)}`] },
            { value: 100 * Math.sqrt(e), why: "The 3 was left out. It comes from the way tanh x bends, x − x³/3.", mistake: "one-part-only", work: [`√${num(e)} = ${num(Math.sqrt(e))}`] },
            { value: 100 * e, why: "You let the order go down evenly with the temperature. But near the Curie temperature it holds on, and then drops off a cliff.", mistake: "grows-evenly", work: [`${num(100 * e)}% before the end, ${num(100 * e)}% left`] },
          ],
          typed: { unit: "%", hint: "First 1 − T/T_c. Three times that is the square of the order. Then take the root." },
          solution: [byPercent ? `${num(pc)}% below the Curie temperature means 1 − T/T_c = ${num(e)}.` : `1 − T/T_c = ${below} / ${num(Tc)} = ${num(e)}.`, "Near T_c the two curves of the theory give: square of the order = 3 × (1 − T/T_c).", `3 × ${num(e)} = ${num(square)}, and √${num(square)} = ${num(Math.sqrt(square))}.`, `So ${num(share)}% is left.`],
          sense: `Only ${num(100 * e, 2)}% of the way is left, and still ${num(share, 2)}% of the order is there. All of it goes in this last short stretch.`,
          proof: () => 100 * order(1 - e),
        };
      }
      const kg = r.pick([0.1, 0.2, 0.5, 1, 2]), k = BOLTZMANN;
      if (r.chance(0.5)) {
        const last = r.pick([2, 3, 4, 5, 6, 8]);
        if (last / Tc > 0.0105) return null;
        const N = spins * kg, heat = 1.5 * k * last * N;
        return {
          question: `${num(kg)} kg of ${metal} holds ${sci(N)} atoms. Count one spin for each atom, as the simple theory does. How much extra heat, in joules, does breaking the order take in the last ${last} degrees below the Curie temperature? (k = 1.38 × 10⁻²³ J for each degree.)`,
          right: { value: heat, why: `Close to T_c each spin takes 1.5 k for each degree: 1.5 × 1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(heat)} J.` },
          wrong: [
            { value: heat / 1.5, why: "You counted one k for each spin and degree. Close to the Curie temperature it is 1.5 k.", mistake: "one-part-only", work: [`1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(heat / 1.5)} J`] },
            { value: heat / last, why: `That is for one degree. There are ${last} of them.`, mistake: "stopped-early", work: [`1.5 × 1.38 × 10⁻²³ × ${sci(N)} = ${num(heat / last)}`] },
            { value: 2 * heat, why: "You used the full push, 3 k for each degree. Then every pair of spins would be counted twice.", mistake: "upside-down", work: [`3 × 1.38 × 10⁻²³ × ${last} × ${sci(N)} = ${num(2 * heat)} J`] },
            { value: heat / 10, why: "One power of ten was lost on the way.", mistake: "power-slip", work: [`${num(heat)} came out as ${num(heat / 10)}`] },
          ],
          typed: { unit: "J", hint: "How high is the cliff in the simple theory, for one spin and one degree? Times the degrees, times the spins." },
          solution: ["Close to the Curie temperature the energy of one spin is −(3/2) k (T_c − T). So each degree takes 1.5 k.", `For one spin and ${last} degrees: 1.5 × 1.38 × 10⁻²³ × ${last} = ${sci(1.5 * k * last)} J.`, `For ${sci(N)} spins: ${sci(1.5 * k * last)} × ${sci(N)} = ${num(heat)} J.`],
          sense: `To warm the metal itself, the shaking of its atoms takes about 3 k for each atom and degree, ${num(2 * heat)} J here. So the magnetism adds about half as much again. That is easy to measure.`,
          // The energy that is still in the order at the start of the stretch, from the two curves themselves.
          proof: () => { const m = order(1 - last / Tc); return paid(m, 0) * k * Tc * N; },
        };
      }
      const share = r.pick([0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 1]), N = spins * kg, all = 0.5 * k * Tc * N, need = all * share * share / 1000;
      return {
        question: `${num(kg)} kg of ${metal}, with ${sci(N)} atoms and a Curie temperature of ${num(Tc)} K, ${share === 1 ? "is in full order" : `has ${num(100 * share)}% of its order left`}. Count one spin for each atom. How many kilojoules does it take to break ${share === 1 ? "all of the order" : "what is left of the order"}? (k = 1.38 × 10⁻²³ J for each degree.)`,
        right: { value: need, why: `Full order is worth ½ k T_c for each spin, ${num(all / 1000)} kJ in all.${share === 1 ? "" : ` With ${num(100 * share)}% of the order ${num(share)}² = ${num(share * share)} of that is left: ${num(need)} kJ.`}` },
        wrong: [
          { value: 2 * need, why: "You gave each spin the full k T_c. But spins hold each other in pairs, so every pair would be paid twice.", mistake: "upside-down", work: [`1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)}${share === 1 ? "" : ` × ${num(share * share)}`} = ${num(2 * need * 1000)} J`] },
          ...(share === 1 ? [] : [
            { value: (all * share) / 1000, why: "You let the energy go evenly with the order. It goes as the square.", mistake: "grows-evenly", work: [`${num(all / 1000)} × ${num(share)} = ${num((all * share) / 1000)} kJ`] },
            { value: all / 1000, why: `That is the price for full order. Here only ${num(100 * share)}% of it is left, so a part has been paid already.`, mistake: "one-part-only", work: [`½ × 1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)} = ${num(all)} J`] },
          ]),
          { value: need * 1000, why: "That is in joules. The question asks for kilojoules.", mistake: "power-slip", work: [`${num(need * 1000)} J`] },
          { value: (1.5 * k * Tc * N * share * share) / 1000, why: "The 1.5 k for each degree holds only close to the Curie temperature. Over the whole way it is ½ k T_c.", mistake: "grows-evenly", work: [`1.5 × 1.38 × 10⁻²³ × ${num(Tc)} × ${sci(N)}${share === 1 ? "" : ` × ${num(share * share)}`} = ${num(1.5 * k * Tc * N * share * share)} J`] },
        ],
        typed: { unit: "kJ", hint: "For one spin in full order it is ½ k T_c. The energy goes as the square of the order." },
        solution: [`One spin in full order: ½ k T_c = ½ × 1.38 × 10⁻²³ × ${num(Tc)} = ${sci(0.5 * k * Tc)} J.`, `All of them: ${sci(0.5 * k * Tc)} × ${sci(N)} = ${num(all)} J, or ${num(all / 1000)} kJ.`, share === 1 ? "The order is full, so this whole price has to be paid." : `The energy goes as the square of the order: ${num(share)}² = ${num(share * share)}. So ${num(all / 1000)} × ${num(share * share)} = ${num(need)} kJ are left to pay.`],
        sense: "For comparison: melting a kilogram of iron takes about 250 kJ. So the magnetic order holds a good deal of energy, but far less than what holds the crystal together.",
        proof: () => (paid(share, 0) * k * Tc * N) / 1000,
      };
    },
  },
  {
    id: "best-stripe", name: "The best width of the stripes",
    spot: "Domains, walls, their cost and the cost of the field outside, the thickness of a slab or the size of a grain.",
    teach: [
      "You want to dry a large wet cloth, folded into strips over a rope. Few broad folds dry badly. Many narrow folds cost a lot of folding. Somewhere in between is the best number. Two costs, one that grows with the width and one that shrinks with it: whenever you meet this, the best place is where they balance.",
      "For the stripes in iron the numbers are these. On each square meter of a slab 1 cm thick, the field outside costs half a joule for every micrometer of the stripe's width. The walls cost 30 joules divided by the width in micrometers. At 2 µm that is 1 + 15. At 30 µm it is 15 + 1. At 7.7 µm it is 3.9 + 3.9, and nothing is cheaper.",
      "Now make the slab four times as thick. Every wall is four times as high, so at the old width the walls would cost four times as much, and the balance is gone. Make the stripes twice as wide. The field now costs twice as much. The walls are four times as high but only half as many, so they cost twice as much too. Balance again. So the width goes as the root of the thickness.",
      "In a tiny grain the best stripe would be wider than the grain. Then a wall does not pay at all, and the whole grain is one domain.",
    ],
    see: {
      demo: { plot: "domainwidth" },
      guess: "Set the wall cost to 3 mJ/m² and the slab to 4 mm, and read the best width. Then make it 16 mm, four times as thick. Will the stripes be four times as wide?",
      saw: "They go from 4.9 to 9.8 µm, twice as wide. And look at the crossing of the two cost curves: it lies exactly under the lowest point of their sum.",
    },
    plan: [
      "Name the two costs: field outside, which grows with the width, and walls, which shrink with it.",
      "At the best width the two are equal.",
      "Set them equal and solve for the width. It comes out as a root.",
      "To compare two cases, take the root of every factor: thickness and wall cost above the line, magnetization outside the root and below it.",
    ],
    say: {
      ask: "If domains save the energy of the outside field, why are they not as thin as atoms?",
      points: ["Every border between two domains is a wall in which neighbors do not agree", "A wall costs energy for each square meter", "Thinner stripes need more walls", "The best width is where one more wall would cost as much as it saves"],
      model: "Because every border costs something. In a wall the spins turn bit by bit from up to down, so neighbors do not quite agree there, and they have to pay for that. Thinner stripes save more of the outside field, but they need more walls. At some width the next wall would cost more than it saves, and there the iron stops.",
    },
    step: "Why break up into regions?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([2, 3, 4, 5]), w = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), l = r.pick([1, 2, 3, 4, 5]), grow = r.chance(0.55), metal = r.pick(["silicon steel", "a nickel alloy", "a cobalt alloy", "a new alloy"]);
        const from = grow ? l : l * k * k, to = grow ? l * k * k : l, first = grow ? w : w * k, second = grow ? w * k : w;
        if (Math.max(from, to) > 60) return null;
        return {
          question: `In a slab of ${metal} ${from} mm thick the best stripes are ${first} micrometers wide. How wide are they in a slab ${to} mm thick, in micrometers?`,
          right: { value: second, why: grow ? `The slab is ${k * k} times as thick, and √${k * k} = ${k}. So the stripes are ${k} times as wide: ${second} µm.` : `The slab is only 1/${k * k} as thick, and the root of 1/${k * k} is 1/${k}. So the stripes are 1/${k} as wide: ${second} µm.` },
          wrong: [
            { value: grow ? w * k * k : w / k, why: `You let the width change evenly with the thickness. It goes as the root, so it changes by a factor of ${k} only.`, mistake: "grows-evenly", work: [`${first} ${grow ? "×" : "/"} ${k * k} = ${num(grow ? w * k * k : w / k)} µm`] },
            { value: grow ? w / k : w * k * k, why: `You turned it around. A ${grow ? "thicker" : "thinner"} slab has ${grow ? "larger" : "smaller"} walls, so ${grow ? "fewer of them and wider" : "more of them and narrower"} stripes are best.`, mistake: "upside-down", work: [`${first} ${grow ? "/" : "×"} ${k} = ${num(grow ? w / k : w * k * k)} µm`] },
            { value: first, why: "You left the width as it was. But the walls run through the whole thickness, so their cost changes with it.", mistake: "one-part-only", work: [`The metal is the same, so ${first} µm`] },
          ],
          typed: { unit: "µm", hint: "By what factor does the thickness change? Take the root of that." },
          solution: [`From ${from} mm to ${to} mm the thickness ${grow ? `grows ${k * k} times` : `shrinks to 1/${k * k}`}.`, "The best width goes as the square root of the thickness, because the walls get larger with it and the field outside gets larger with the width.", `√${k * k} = ${k}, so ${first} ${grow ? "×" : "/"} ${k} = ${second} µm.`],
          sense: "The stripes change more slowly than the slab. A hair is about 70 µm thick, so all of this happens within a hair's breadth.",
          // Take a wall cost that gives the first width, then look for the cheapest width in the second slab.
          proof: () => { const wall = (0.5 * first * first) / from; return solve((q) => slope((x) => 0.5 * x + (wall * to) / x, q, 1e-4), 0.05, 500); },
        };
      }
      if (level === 2) {
        const a = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), b = r.pick([5, 8, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 50]), w = Math.sqrt(b / a);
        if (w < 2 || w > 20) return null;
        if (r.chance(0.55)) return {
          question: `A slab is cut into upright stripes. On each square meter the field outside costs ${num(a)} J for every micrometer of the width, and the walls cost ${b} J divided by the width in micrometers. Which width is the cheapest, in micrometers?`,
          right: { value: w, why: `At the best width both cost the same: ${num(a)} w = ${b} / w. So w² = ${num(b / a)}, and w = ${num(w)} µm.` },
          wrong: [
            { value: b / a, why: `${num(b / a)} is the square of the width. The root is still missing.`, mistake: "stopped-early", work: [`${b} / ${num(a)} = ${num(b / a)}`] },
            { value: Math.sqrt(a * b), why: "You multiplied the two costs. That is what each of them costs at the best width, in joules, and not the width.", mistake: "upside-down", work: [`√(${num(a)} × ${b}) = ${num(Math.sqrt(a * b))}`] },
            { value: 2 * w, why: "There is no factor of 2. The two costs are equal, and each stands there once.", mistake: "upside-down", work: [`2 × ${num(w)} = ${num(2 * w)} µm`] },
          ],
          typed: { unit: "µm", hint: "At the lowest point the two costs are equal. Write that down as an equation for the width w." },
          solution: ["The field's cost grows with the width, and the walls' cost shrinks with it.", `Make w 1% larger. The one goes up by 1% and the other down by 1%. At the lowest point these cancel, so both are equal: ${num(a)} w = ${b} / w.`, `Times w, divided by ${num(a)}: w² = ${num(b / a)}.`, `The root is w = ${num(w)} µm.`],
          sense: `Check a neighbor: at ${num(round(w * 1.5, 2))} µm the two cost ${num(a * round(w * 1.5, 2))} + ${num(b / round(w * 1.5, 2))} J, together ${num(a * round(w * 1.5, 2) + b / round(w * 1.5, 2))}. At the best width it is ${num(2 * Math.sqrt(a * b))}.`,
          proof: () => solve((q) => slope((x) => a * x + b / x, q, 1e-4), 0.05, 500),
        };
        const mm = r.pick([1, 2, 4, 5, 8, 10, 12, 16, 20]), wide = r.pick([2, 4, 5, 8, 10]), mJ = r.pick([1, 2, 3, 4, 5]), walls = 1e6 / wide, areaAll = walls * (mm / 1000), J = (areaAll * mJ) / 1000, each = mJ === 1 ? "a thousandth" : `${mJ} thousandths`;
        return {
          question: `A slab ${mm} mm thick and one square meter large is cut into upright stripes ${wide} µm wide. The walls run through the whole thickness, and a square meter of wall costs ${each} of a joule. How much do all walls cost together, in joules?`,
          right: { value: J, why: `There are ${num(walls)} walls, each ${num(mm / 1000)} m² large. That is ${num(areaAll)} m² of wall, and each costs ${each} of a joule: ${num(J)} J.` },
          wrong: [
            { value: (walls * mJ) / 1000, why: `You gave each wall a whole square meter. It is 1 m long, but only ${mm} mm high.`, mistake: "one-part-only", work: [`${num(walls)} × ${num(mJ / 1000)} = ${num((walls * mJ) / 1000)} J`] },
            { value: J / 1000, why: "You counted the stripes in one millimeter. The slab is a meter wide, a thousand times as much.", mistake: "power-slip", work: [`1,000 / ${wide} = ${num(1000 / wide)} walls`, `${num(1000 / wide)} × ${num(mm / 1000)} × ${num(mJ / 1000)} = ${num(J / 1000)} J`] },
            { value: areaAll, why: "That is how many square meters of wall there are. What they cost is still missing.", mistake: "stopped-early", work: [`${num(walls)} × ${num(mm / 1000)} = ${num(areaAll)}`] },
          ],
          typed: { unit: "J", hint: "How many stripes fit into one meter? Each has one wall, 1 m long and as high as the slab is thick." },
          solution: [`In one meter there are 1,000,000 / ${wide} = ${num(walls)} stripes, and as many walls.`, `Each wall is 1 m long and ${num(mm / 1000)} m high, so all together have ${num(walls)} × ${num(mm / 1000)} = ${num(areaAll)} m².`, `Each square meter costs ${num(mJ / 1000)} J: ${num(areaAll)} × ${num(mJ / 1000)} = ${num(J)} J.`],
          sense: `So much wall in a slab of one square meter! It is why the stripes do not get thinner and thinner.`,
          proof: () => { let sum = 0; for (let x = 0; x < 1000; x++) sum += (1000 / wide) * (mm / 1000) * (mJ / 1000); return sum; },
        };
      }
      if (r.chance(0.5)) {
        // What the rule of the lesson gives for iron: 8 µm at 10 mm.
        const [l1, w1] = r.pick([[1, 2.5], [4, 5], [10, 8], [16, 10]] as const), kl = r.pick([1, 4, 9, 0.25]), kg = r.pick([0.5, 1, 2, 3, 4]), kM = r.pick([0.3, 0.5, 0.6, 0.8]), w2 = (w1 * Math.sqrt(kl * kg)) / kM, l2 = l1 * kl;
        if (Math.abs(w2 / w1 - 1) < 0.1 || (kl === 1 && kg === 1)) return null;
        return {
          question: `In a slab of iron ${l1} mm thick the best stripes are ${w1} µm wide. A second metal has ${num(100 * kM)}% of iron's magnetization, and a square meter of its walls costs ${kg === 1 ? "just as much" : kg < 1 ? "half as much" : `${kg} times as much`}. The field outside costs energy with the square of the magnetization. How wide are the best stripes in a slab of it ${num(l2)} mm thick, in micrometers?`,
          right: { value: w2, why: `w² goes as wall cost × thickness / magnetization². That is ${num(kg)} × ${num(kl)} / ${num(kM)}² = ${num((kg * kl) / kM ** 2)}, compared with iron. The root is ${num(w2 / w1)}, so ${num(w2)} µm.` },
          wrong: [
            { value: w1 * Math.sqrt(kl * kg), why: "You left out the magnetization. In a weaker magnet the field outside costs less, so wider stripes are fine.", mistake: "one-part-only", work: [`${w1} × √${num(kl * kg)} = ${num(w1 * Math.sqrt(kl * kg))} µm`] },
            { value: (w1 * kl * kg) / kM ** 2, why: "That is the factor for the square of the width. The root is missing.", mistake: "grows-evenly", work: [`${w1} × ${num((kl * kg) / kM ** 2)} = ${num((w1 * kl * kg) / kM ** 2)} µm`] },
            { value: w1 * Math.sqrt(kl * kg) * kM, why: "You multiplied by the magnetization. The weaker the magnet, the less there is to save by cutting it up, so the stripes get wider.", mistake: "upside-down", work: [`${w1} × √${num(kl * kg)} × ${num(kM)} = ${num(w1 * Math.sqrt(kl * kg) * kM)} µm`] },
          ],
          typed: { unit: "µm", hint: "Set the two costs equal: magnetization² × width on the one side, wall cost × thickness / width on the other." },
          solution: ["The field outside costs: magnetization² × width. The walls cost: wall cost × thickness / width. At the best width the two are equal.", "So width² goes as wall cost × thickness / magnetization².", `Compared with iron: ${num(kg)} × ${num(kl)} / ${num(kM)}² = ${num((kg * kl) / kM ** 2)}.`, `The root of that is ${num(w2 / w1)}, so ${w1} × ${num(w2 / w1)} = ${num(w2)} µm.`],
          sense: w2 > w1 ? "Wider than in iron. A weak magnet has little field to save, so it bothers less with walls." : "Narrower than in iron, because here the walls are cheap or the slab is thin.",
          proof: () => { const iron = (0.5 * w1 * w1) / l1; return solve((q) => slope((x) => 0.5 * kM * kM * x + (iron * kg * l2) / x, q, 1e-4), 0.05, 2000); },
        };
      }
      const w0 = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), mm = r.pick([1, 2, 4, 5, 8, 10, 20]), size = (w0 * w0) / (mm * 1000), nm = size * 1000;
      if (nm < 10 || nm > 500) return null;
      return {
        question: `In a slab of some magnetic material ${mm} mm thick the best stripes are ${w0} µm wide. The width goes as the root of the thickness. At what size would a grain be only as large as its own best stripe, so that a wall no longer pays? Take the same rule down to that size, and answer in billionths of a meter (nm).`,
        right: { value: nm, why: `w² / thickness stays the same: ${w0}² / ${num(mm * 1000)} = ${num(size)} µm. Where width and thickness are equal, w² / w = w, so both are ${num(size)} µm, or ${num(nm)} nm.` },
        wrong: [
          { value: w0 * 1000, why: `${w0} µm is the best width in the thick slab. In a small grain the best stripe is much narrower. It shrinks, only more slowly than the grain.`, mistake: "one-part-only", work: [`${w0} µm = ${num(w0 * 1000)} nm`] },
          { value: nm / 1000, why: "That is in micrometers. A micrometer is 1,000 nm.", mistake: "power-slip", work: [`${w0}² / ${num(mm * 1000)} = ${num(size)}`] },
          { value: w0 / mm, why: "You compared the width itself with the thickness. But the width goes as the root, so it is the square of the width that keeps step with the thickness.", mistake: "grows-evenly", work: [`${w0} / ${num(mm * 1000)} = ${num(w0 / (mm * 1000))} µm = ${num(w0 / mm)} nm`] },
        ],
        typed: { unit: "nm", hint: "Width² divided by thickness is always the same number. What is it when width and thickness are equal?" },
        solution: ["The width goes as the root of the thickness, so width² / thickness is the same number for every size.", `In the slab: ${w0}² / ${num(mm * 1000)} µm = ${num(size)} µm.`, "In the grain we look for, width and thickness are equal. Then width² / thickness is the width itself.", `So its size is ${num(size)} µm = ${num(nm)} nm.`],
        sense: `That is about ${num(round(nm / 0.25, 2))} atoms in a row. Grains of about this size have no walls, and so they are hard to turn over: a way to make a strong permanent magnet.`,
        // Shrink the grain until the cheapest stripe is as wide as the grain.
        proof: () => { const wall = (0.5 * w0 * w0) / (mm * 1000), best = (thick: number) => solve((q) => slope((x) => 0.5 * x + (wall * thick) / x, q, 1e-5 * q), 1e-5, 1e4); return 1000 * solve((d) => d - best(d), 1e-4, 100); },
      };
    },
  },
  {
    id: "easy-lines", name: "Only the part along H counts",
    spot: "Spins lie along easy lines of a crystal, a field points another way, and it is asked how much is measured. Or a transformer hums.",
    teach: [
      "Stand in the rain with an umbrella that is tilted. Seen from above it covers less ground than if you held it straight, though the umbrella is as large as ever. With spins it is the same. Each has its full strength, but it lies along an easy line of the crystal. Along your field you measure only its shadow: the cosine of the angle in between.",
      "In iron the easy lines are the edges of the cube. If you put a field along the diagonal of a face, the nearest edges lean 45° away, and cos 45° is 0.707. A weak field can only choose among the easy lines. It moves the walls until all spins lie along the nearest ones, and that gives 71 percent. For the rest the spins must be pulled out of their easy lines, and that needs a strong field.",
      "Any direction can be done without angles. Say the field goes 3 steps along one edge, 2 along the second and 1 along the third. That line is √(9 + 4 + 1) = 3.74 steps long, and 3 of these lie along the nearest edge. So the share is 3/3.74, or 80 percent.",
      "The easy lines have a second effect. Magnetized iron is a few millionths longer, and it does not matter whether north is at the left or at the right. So in each cycle of the current it gets longer twice. That is why a transformer hums at twice the frequency of its supply.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Set the arrow to 4 m east and 0 m north, and take it for one spin on its easy line. The first number, x′, is the part of it that counts along a direction that leans away by the angle. At 0° all 4 count, and at 90° nothing does. How much will count at 45°, halfway between: half of it?",
      saw: "At 45° it is still 2.83 of 4, or 71 percent. The first degrees cost hardly anything, and the last ones cost the most. Only at 60° is just half of it left.",
    },
    plan: [
      "Find the easy lines of this crystal: edges in iron, corner to corner in nickel, one line in cobalt.",
      "Which of them is nearest to H? The spins lie there after a weak field.",
      "Take the cosine of the angle in between. With steps along the edges: steps along the easy line, divided by the whole length.",
      "If there are several groups of grains, take the average with their shares.",
    ],
    say: {
      ask: "In a weak field an iron crystal reaches 71 percent and then almost stops. What is it waiting for?",
      points: ["All walls have been moved out already", "The spins lie along the nearest easy lines, 45° away from the field", "Only the part along the field is measured, cos 45°", "To get more, the spins must be turned out of their easy lines, and that takes a strong field"],
      model: "The easy part is done. The walls are gone, and every spin lies along one of the easy lines next to the field. But these lines lean 45 degrees away, so along the field only 71 percent of each spin counts. To get the rest, all spins have to be pulled out of their easy lines, and the crystal holds on to them. That takes a field hundreds of times stronger.",
    },
    step: "Easy lines, hard lines, and a hum",
    before: { lesson: "vectors", what: "how to find the part of an arrow that lies along another direction" },
    make: (r, level): Made | null => {
      const deg = Math.PI / 180;
      if (level === 1) {
        if (r.chance(0.25)) {
          const f = r.pick([50, 60, 400, 25, 40, 75, 100, 120, 150, 200, 500, 1000]), what = r.pick(["The iron core of a transformer", "The core of a choke coil", "An iron rod in a coil", "The iron of a motor that stands still"]);
          return {
            question: `${what} is magnetized back and forth by a current that makes ${num(f)} full cycles a second. Iron gets a few millionths longer when it is magnetized, whichever way. How often does it get longer in each second?`,
            right: { value: 2 * f, why: `It is longest when it is magnetized most, and that happens twice in each cycle, once each way: 2 × ${num(f)} = ${num(2 * f)} times.` },
            wrong: [
              { value: f, why: "You counted one direction of the current. The other direction makes it longer just as well.", mistake: "one-part-only", work: [`Once in each cycle: ${num(f)}`] },
              { value: f / 2, why: "You divided. The length goes through its full change twice as often as the current, not half as often.", mistake: "upside-down", work: [`${num(f)} / 2 = ${num(f / 2)}`] },
              { value: 4 * f, why: "You counted longer and shorter both. The question is how often it gets longer.", mistake: "upside-down", work: [`4 × ${num(f)} = ${num(4 * f)}`] },
            ],
            typed: { unit: "times", hint: "Follow one cycle: zero, full one way, zero, full the other way, zero. When is the iron longest?" },
            solution: ["One cycle goes: nothing, full one way, nothing, full the other way, nothing.", "The stretch does not ask which way. So the iron is longest twice in each cycle.", `2 × ${num(f)} = ${num(2 * f)} times a second. This is the pitch of the hum.`],
            sense: f === 50 || f === 60 ? "Near a transformer you can really hear it: a deep tone, close to the second lowest string of a guitar." : "Listen to such a core, and you hear a tone twice as high as the frequency of the current.",
            // Count the peaks of the stretch, which goes as the square of the magnetization, in one second.
            proof: () => { let peaks = 0; const s = (i: number) => Math.sin((2 * Math.PI * i) / 40 + 0.03) ** 2; for (let i = 0; i < 40; i++) if (s(i) > s(i - 1) && s(i) >= s(i + 1)) peaks++; return peaks * f; },
          };
        }
        const angle = r.int(2, 16) * 5, value = 100 * Math.cos(angle * deg), crystal = r.pick(["a cobalt crystal, which has one easy line", "a crystal with a single easy line", "a grain of a magnet with one easy line", "a thin film with one easy line"]);
        return {
          question: `In ${crystal}, all spins lie along that line, on the same side. You measure the magnetization along a direction that leans ${angle}° away from it. What percent of the full magnetization do you find?`,
          right: { value, why: `Of each spin the part along your direction counts: cos ${angle}° = ${num(value / 100)}, so ${num(value)}%.` },
          wrong: [
            { value: 100, why: "Every spin has its full strength, but it does not point along your direction. You measure only its shadow there.", mistake: "arrows-as-numbers", work: ["All spins agree, so 100%"] },
            { value: 100 * Math.sin(angle * deg), why: "That is the part across your direction. Check with a small angle: then nearly everything must count.", mistake: "upside-down", work: [`sin ${angle}° = ${num(Math.sin(angle * deg))}`] },
            { value: 100 * (1 - angle / 90), why: "You let it go down evenly from 0° to 90°. The cosine hardly changes at first and falls quickly later.", mistake: "grows-evenly", work: [`1 − ${angle}/90 = ${num(1 - angle / 90)}`] },
          ],
          typed: { unit: "%", hint: "Draw the spin as an arrow and drop its shadow on your direction. Which function of the angle is that?" },
          solution: [`Each spin is an arrow that leans ${angle}° away from your direction.`, "Its part along your direction is its length times the cosine of the angle.", `cos ${angle}° = ${num(value / 100)}, so you find ${num(value)}%.`],
          sense: angle < 40 ? "A small lean costs little." : angle > 65 ? "It lies nearly across, so little is left." : "A good part of it counts, but clearly not all.",
          proof: () => { const x = Math.tan(angle * deg); return 100 / Math.sqrt(1 + x * x); },
        };
      }
      if (level === 2) {
        const [a, b, c] = r.pick([[1, 1, 0], [1, 1, 1], [2, 1, 0], [2, 1, 1], [2, 2, 1], [3, 1, 0], [3, 2, 0], [3, 1, 1], [3, 2, 1], [3, 2, 2], [3, 3, 1], [4, 1, 0], [4, 3, 0], [4, 2, 1], [4, 3, 1], [4, 4, 1], [1, 0, 0], [5, 2, 1], [5, 3, 0], [4, 1, 1], [5, 4, 2]] as const);
        const nickel = r.chance(0.45), long = Math.hypot(a, b, c), part = nickel ? (a + b + c) / (Math.sqrt(3) * long) : a / long, value = 100 * part, metal = nickel ? "nickel" : r.pick(["iron", "iron", "silicon steel"]);
        if (part > 0.96) return null;
        const lines = nickel ? "from corner to corner through the cube" : "the edges of the cube", steps = [[a, "one edge"], [b, "a second"], [c, "the third"]].filter((s) => s[0]).map(([n, name], i) => `${n}${i ? "" : n === 1 ? " step" : " steps"} along ${name}${i ? "" : " of the cube"}`), way = steps.length > 1 ? `${steps.slice(0, -1).join(", ")} and ${steps[steps.length - 1]}` : "straight along an edge of the cube";
        const angleOf = Math.acos(part) / deg, tie = nickel ? c === 0 : a === b;
        return {
          question: `In a crystal of ${metal} the easy lines are ${lines}. A weak field points along the line that goes ${way}. It moves all walls out, so that every spin lies along one of the nearest easy lines. What percent of the full magnetization do you measure along the field?`,
          right: { value, why: nickel ? `The field's line is √${a * a + b * b + c * c} = ${num(long)} long and the corner line √3 = ${num(Math.sqrt(3))}. The cosine between them is (${[a, b, c].join(" + ")}) / (${num(long)} × ${num(Math.sqrt(3))}) = ${num(part)}.` : `The field's line is √${a * a + b * b + c * c} = ${num(long)} steps long, and ${a} of them ${a === 1 ? "lies" : "lie"} along the nearest edge: ${a} / ${num(long)} = ${num(part)}.` },
          wrong: [
            { value: 100, why: `The walls are gone, but the spins still lean ${num(angleOf, 2)}° away from the field. Only their part along it counts.`, mistake: "arrows-as-numbers", work: ["No walls are left, so all of it counts: 100%"] },
            { value: 100 * Math.sqrt(1 - part * part), why: "That is the part across the field. For the part along it you need the cosine, not the sine.", mistake: "upside-down", work: [`sin ${num(angleOf)}° = ${num(Math.sqrt(1 - part * part))}`] },
            { value: 100 * part * part, why: "You took the share twice, so it came out squared. One shadow is enough: the part of the spin along the field.", mistake: "upside-down", work: [`${num(part)}² = ${num(part * part)}`] },
            { value: 100 * (nickel ? a / long : (a + b + c) / (Math.sqrt(3) * long)), why: nickel ? "You took the edges as easy lines, as in iron. In nickel it is the lines from corner to corner." : "You took the lines from corner to corner, as in nickel. In iron the edges are easy.", mistake: "one-part-only", work: [nickel ? `${a} / ${num(long)} = ${num(a / long)}` : `(${[a, b, c].join(" + ")}) / (${num(long)} × ${num(Math.sqrt(3))}) = ${num((a + b + c) / (Math.sqrt(3) * long))}`] },
          ],
          typed: { unit: "%", hint: "How long is the field's line, by Pythagoras? The cosine is the length of its shadow on the easy line, divided by its own length." },
          solution: nickel
            ? [`The field's line has the length √(${a}² + ${b}² + ${c}²) = ${num(long)}.`, `The nearest corner line goes 1 step along each edge and is √3 = ${num(Math.sqrt(3))} long.`, `Multiply the steps in pairs and add: ${a} × 1 + ${b} × 1 + ${c} × 1 = ${a + b + c}. Divide by both lengths: ${a + b + c} / (${num(long)} × ${num(Math.sqrt(3))}) = ${num(part)}. This is the cosine.`, `So you measure ${num(value)}% of the full magnetization.`]
            : [`The field's line has the length √(${a}² + ${b}² + ${c}²) = ${num(long)}.`, `The nearest edge is the one with the most steps, ${a}. The part of the line along it is ${a} of its ${num(long)} steps.`, `So the cosine is ${a} / ${num(long)} = ${num(part)}.`, `Each spin gives this share along the field: ${num(value)}%.`],
          sense: `The spins lean ${num(angleOf, 2)}° away. ${tie ? "Several easy lines are equally near, and the parts across the field cancel." : "What lies across the field goes unnoticed, because you measure only along it."} To get the rest takes a strong field.`,
          // Turn the crystal in small steps from the easy line toward the field, and watch the angle.
          proof: () => { const e = nickel ? [1, 1, 1] : [1, 0, 0], le = Math.hypot(...e), u = e.map((v) => v / le), t = [a, b, c].map((v) => v / long); const cross = Math.hypot(u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]); return 100 * Math.cos(Math.asin(cross)); },
        };
      }
      if (r.chance(0.5)) {
        const angle = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90]), co = Math.cos(angle * deg), value = 50 * (1 + co), what = r.pick(["A ferrite magnet is pressed from tiny grains", "A magnet for a loudspeaker is pressed from fine powder", "A neodymium magnet is baked from fine grains", "The coating of a magnetic tape is made of tiny grains"]);
        return {
          question: `${what}. Each grain has one easy line, and in the end no walls. A field during the making has turned these lines toward the axis, but not perfectly: they are spread evenly over all directions within ${angle}° of it${angle === 90 ? ", so not turned at all" : ""}. The finished magnet is magnetized along the axis, and each grain settles along its own line. How much of the full magnetization is left along the axis, in percent?`,
          right: { value, why: `Each grain gives the cosine of its angle, between 1 and cos ${angle}° = ${num(co)}. On a sphere equal steps in height have equal area, so the average is the middle of the two: ${num((1 + co) / 2)}.` },
          wrong: [
            { value: 100 * co, why: `That holds only for the grains that lean the full ${angle}°. All others lean less and give more.`, mistake: "one-part-only", work: [`cos ${angle}° = ${num(co)}`] },
            { value: 100, why: "Each grain is fully magnetized, but along its own line. Only the part along the axis counts.", mistake: "arrows-as-numbers", work: ["All grains are full, so 100%"] },
            { value: 100 * Math.cos((angle / 2) * deg), why: `You took ${num(angle / 2)}° as the average angle. But there are many more directions far from the axis than near it, just as there is more land near the edge of a round island than at its center.`, mistake: "grows-evenly", work: [`cos ${num(angle / 2)}° = ${num(Math.cos((angle / 2) * deg))}`] },
          ],
          typed: { unit: "%", hint: "Put all directions on a sphere. The part along the axis is the height on the sphere. How are the heights spread, if equal steps in height have equal area?" },
          solution: ["Each grain gives the part along the axis, the cosine of its angle.", "Put the directions as points on a ball of radius 1, with the axis pointing up. Then this cosine is the height of the point.", `Within ${angle}° of the axis the heights go from cos ${angle}° = ${num(co)} up to 1. On a ball equal steps in height cover equal areas (Archimedes found this), so all these heights are equally common.`, `The average is halfway: (1 + ${num(co)}) / 2 = ${num((1 + co) / 2)}, or ${num(value)}%.`],
          sense: angle === 90 ? "Half is left, even though the lines point all ways. The grains need not turn around, because each can choose the better side of its line." : `It is less than 100%, and more than 50%, which is what lines in all directions would give.`,
          // Add up thin rings of directions, each with its cosine.
          proof: () => (100 * area((x) => Math.cos(x) * Math.sin(x), 0, angle * deg)) / area((x) => Math.sin(x), 0, angle * deg),
        };
      }
      const lean = r.pick([[45, "along the diagonal of a cube face"], [54.74, "from corner to corner of the cube"], [30, "30° away from an edge"], [40, "40° away from the nearest edge"]] as const), c1 = round(Math.cos(lean[0] * deg), 4), p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), seen = p + (1 - p) * c1, back = r.chance(0.5), shown = round(100 * seen, 3), share = 100 * (shown / 100 - c1) / (1 - c1);
      const sheet = r.pick(["A sheet of silicon steel is rolled", "A strip of iron for a transformer is rolled and heated", "A steel sheet is made"]);
      return {
        question: back ? `${sheet} so that in many of its grains a cube edge lies along the sheet. In the rest the sheet's direction runs ${lean[1]}. A weak field along the sheet moves all walls out and brings the magnetization to ${num(shown)}% of the full one. What percent of the iron lies with an edge along the sheet?` : `${sheet} so that in ${num(100 * p)}% of the iron a cube edge lies along the sheet. In the rest the sheet's direction runs ${lean[1]}. A weak field along the sheet moves all walls out. What percent of the full magnetization does it reach?`,
        right: { value: back ? share : 100 * seen, why: back ? `The good grains give 1 and the others cos ${num(lean[0])}° = ${num(c1)}. The sheet reaches ${num(shown / 100)}, which is ${num(shown / 100 - c1)} of the way of ${num(1 - c1)} between them.` : `The good grains give all of it, the others cos ${num(lean[0])}° = ${num(c1)}: ${num(p)} + ${num(1 - p)} × ${num(c1)} = ${num(seen)}.` },
        wrong: back ? [
          { value: shown, why: "That would be right if the other grains gave nothing along the sheet. They lean, but a good part of them still counts.", mistake: "one-part-only", work: [`${num(shown)}% magnetized, so ${num(shown)}% of the grains`] },
          { value: 100 - share, why: "That is the share of the other grains, the leaning ones.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
          { value: 100 * (shown / 100 - c1), why: `You took ${num(c1)} away, but did not compare with the whole step. From all leaning to all straight it is only ${num(1 - c1)}.`, mistake: "stopped-early", work: [`${num(shown / 100)} − ${num(c1)} = ${num(shown / 100 - c1)}`] },
        ] : [
          { value: 100 * p, why: "You let the other grains give nothing. They lean, but a good part of them still counts.", mistake: "one-part-only", work: [`Only the good grains: ${num(100 * p)}%`] },
          { value: 100, why: "The walls are gone everywhere, but in a part of the iron the spins lean away from the field.", mistake: "arrows-as-numbers", work: ["No walls are left, so 100%"] },
          { value: 100 * (p * c1 + 1 - p), why: "The two sorts of grains changed places. Those with an edge along the sheet give everything.", mistake: "upside-down", work: [`${num(p)} × ${num(c1)} + ${num(1 - p)} = ${num(p * c1 + 1 - p)}`] },
        ],
        typed: { unit: "%", hint: "What does each sort of grain give along the sheet? The whole is their average, weighted with their shares." },
        solution: back ? [`Grains with an edge along the sheet give 1. The others give cos ${num(lean[0])}° = ${num(c1)}.`, `Call the share of the good ones p. Then p + (1 − p) × ${num(c1)} = ${num(shown / 100)}.`, `Sort this: p × ${num(1 - c1)} = ${num(shown / 100)} − ${num(c1)} = ${num(shown / 100 - c1)}.`, `p = ${num(shown / 100 - c1)} / ${num(1 - c1)} = ${num(share / 100)}, or ${num(share)}%.`] : [`Grains with an edge along the sheet: all spins point along the field. They give 1.`, `The others: the nearest edge leans ${num(lean[0])}° away, so they give cos ${num(lean[0])}° = ${num(c1)}.`, `Average with the shares: ${num(p)} × 1 + ${num(1 - p)} × ${num(c1)} = ${num(seen)}.`, `So ${num(100 * seen)}%.`],
        sense: "Good sheets for transformers have nearly all their grains lying well. That saves the strong field, and much of the loss.",
        // Lay out 10,000 grains and add them up.
        proof: () => { const reach = (good: number) => { let sum = 0; for (let i = 0; i < 10000; i++) sum += i < good * 10000 ? 1 : Math.cos(lean[0] * deg); return sum / 10000; }; return back ? 100 * solve((q) => reach(q) - shown / 100, 0, 1) : 100 * reach(p); },
      };
    },
  },
  {
    id: "right-magnet", name: "Walls that slide, walls that stick", concept: true,
    spot: "A material has to be chosen for a job, or treated, or something is done to a magnet, and the question is what happens and why.",
    teach: [
      "Picture a carpet with a fold in it. To move the whole carpet by a little you would have to drag all of it. But you can push the fold across with one foot. A domain wall is such a fold. When it runs through the iron, the spins turn over row by row, and that is easy.",
      "So everything depends on the folds. On a smooth floor they slide at a touch. That is soft iron: pure, with large grains and no strain. It follows each change and wastes little. On a rough floor the fold hangs at every nail and jumps on when you push harder. That is steel. Each jump makes heat, and when you stop, the fold stays where it is. So the steel remembers.",
      "And if there is no fold at all? Then the whole carpet must move at once. That is a grain so small that a wall does not pay, or one in which no wall can get started. Such grains make the strongest permanent magnets.",
      "One more thing can decide. A changing field drives currents in everything that conducts, and iron does. At a hundred thousand cycles a second you need a magnet that is almost an insulator: a ferrite.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Make the material easy, 10 A/m, and read the heat of one trip. Then make it stubborn, 400 A/m. How many times more heat is it? And how much B is left at H = 0 in each of the two?",
      saw: "The heat goes from 68 to 2,720 J, 40 times as much, just like the backward H. The easy one keeps only a little of its B when the field is off, and the stubborn one nearly all. What makes a good magnet for the door makes a bad core.",
    },
    plan: [
      "Ask what the job is: must the material follow every change, or keep its state?",
      "To follow: walls that slide. Pure metal, large grains, no strain.",
      "To keep: no walls, or walls that cannot start. Tiny grains with one very easy line.",
      "Is the field changing fast? Then the core must be a poor conductor.",
      "After heat or knocks ask: where are the walls now, and do the regions still agree?",
    ],
    say: {
      ask: "Why can the same material not be good for a transformer and for a refrigerator magnet?",
      points: ["A transformer turns its core over many times a second, so the walls must slide", "Every sticking wall makes heat", "A permanent magnet must not change, so nothing in it may slide", "The two want exactly opposite things from the walls"],
      model: "The two jobs want opposite things. In a transformer the iron has to turn over a hundred times a second, and each time a wall sticks and jumps, heat is made. So its walls must slide freely. A refrigerator magnet must stay as it is, so nothing in it should be able to slide. A material that was good at one of them would be hopeless at the other.",
    },
    step: "Making it hard",
    before: { lesson: "ferromagnetism", what: "the loop of B and H, and why its area is heat" },
    make: fromCases({
      1: [
        (r) => {
          const [job, why] = r.pick([["the core of a transformer", "turned over a hundred times a second"], ["the core of a relay that has to let go at once", "on and off many times a day"], ["the moving core of a doorbell", "on and off with every ring"], ["the sheets in a motor", "turned over with every turn of the motor"], ["a lifting magnet that must drop its load", "on and off with every load"]] as const);
          return {
            question: `You choose a material for ${job}. It is ${why}. What should it be like?`,
            right: ["Magnetically soft, with walls that slide freely", "It has to follow every change of the current and must not keep anything back."],
            wrong: [["Magnetically hard, because that makes the strongest magnet", "Hard means that it refuses to change. It would keep its magnetism when it should let go, and get hot when it is turned over.", "soft-and-hard"], ["Any iron will do, for all iron is attracted alike", "Two sorts of iron can differ a thousand times in how much heat they make on each trip around their loop.", "soft-and-hard"]],
            solution: [`The job is to follow: ${why}.`, "Every wall that sticks costs heat, and keeps some magnetism when the current is off.", "So the walls must slide: pure iron, or iron with some silicon, with large grains and without strain."],
            sense: "Its loop should be as thin as a hair.",
            because: "The heat of one trip is the area of the loop. A soft material has a narrow loop, so it wastes least, and at zero current it is back near zero.",
          };
        },
        (r) => {
          const [event, thing] = r.pick([["falls on a stone floor several times", "A steel bar magnet"], ["is hit hard with a hammer", "An old horseshoe magnet of steel"], ["is used for knocking in nails", "A magnetized steel bar"], ["rattles in a toolbox for years", "An old steel magnet"]] as const);
          return {
            question: `${thing} ${event}. Afterwards it is clearly weaker. What has happened inside?`,
            right: ["The knocks have shaken stuck walls loose, and the regions have moved back toward cancelling", "The regions are as strongly magnetized as ever. Only their borders have moved."],
            wrong: [["Some of its atoms are broken", "No hammer can do anything to atoms. They are as before, and so are their spins.", "atoms-changed"], ["A part of the magnetism has fallen out", "Magnetism is no stuff that could fall out. It is an arrangement, and that has changed.", "atoms-changed"]],
            solution: ["Old steel is a magnet only because its walls hang on flaws in the metal.", "If they were free, they would go where the outside field is smallest, that is, toward cancelling.", "A knock shakes the metal, and some walls get over their obstacles. Each one that comes free weakens the magnet."],
            sense: "Put it into a strong coil, and it is as good as new.",
            because: "Knock the same steel while a current runs around it in a coil, and it becomes a stronger magnet, not a weaker one. So the knock only frees the walls. The field decides which way they go.",
          };
        },
        (r) => {
          const [metal, temp] = r.pick([["iron", 770], ["nickel", 355], ["cobalt", 1115]] as const), up = r.pick([20, 30, 50]);
          return {
            question: `${capital(an(metal))} magnet is heated to ${num(temp + up)} °C, a little above its Curie temperature of ${num(temp)} °C, and cools again far from any other magnet. What is it now?`,
            right: ["Hardly a magnet, though the spins within each region are in order again", "The order comes back by itself. A common direction for all regions does not."],
            wrong: [["The same strong magnet as before, because the order has come back", "It has come back within the regions. But each one has chosen a direction of its own.", "order-is-magnet"], [`Ordinary metal, because the heat has destroyed the magnets in its atoms`, "The electrons spin as before. Bring a magnet near, and it is attracted at once.", "atoms-changed"]],
            solution: [`Above ${num(temp)} °C the spins point all ways.`, "On cooling neighbors agree again, first in many small places at once.", "Each place picks its own direction. That saves the energy of a field outside, for the regions cancel."],
            sense: "To get a usable magnet, cool it in a strong field, or put it into one afterwards.",
            because: "If it came out magnetized, someone would have to tell it which end is north. Above the Curie temperature nothing in it knows that any more.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), place = r.pick(["In a museum of science", "In a physics lesson", "At a science fair"]);
          return {
            question: `${place} ${who} brings a strong magnet slowly closer to a rod of iron with a coil around it. The coil is connected to an amplifier and a loudspeaker. There is a rushing sound, made of many small clicks. What makes the clicks?`,
            right: ["Domain walls that jump from one flaw to the next", "Each jump changes the flux in the coil all at once, and that gives a small voltage."],
            wrong: [["Atoms that break out of the crystal", "Nothing breaks. You can repeat it as often as you like with the same rod.", "atoms-changed"], ["Single spins that turn over one after the other", "A single spin is far too weak to be heard. In one click a wall sweeps over a huge number of them together.", "one-part-only"]],
            solution: ["As the magnet comes closer, the regions that point its way grow. Their walls move.", "They hang on flaws, then break loose and jump. Within a tiny moment many spins turn over.", "The flux in the coil jumps, and by induction there is a short voltage: a click."],
            sense: "Heinrich Barkhausen heard it in 1919. It was the first sign that magnetizing goes in jumps.",
            because: "Take a piece of very soft, clean iron instead, and the rushing gets much quieter. Its walls have few flaws to jump from.",
          };
        },
        (r) => {
          const f = r.pick(["100,000", "200,000", "500,000"]), dev = r.pick(["A phone charger", "The power supply of a computer", "A charger for a laptop"]);
          return {
            question: `${dev} sends a current back and forth ${f} times a second through a small coil. Which core belongs in the coil?`,
            right: ["A ferrite, though it is a weaker magnet than iron", "It hardly conducts. So the fast field drives almost no currents in it."],
            wrong: [["A solid piece of soft iron, because its walls slide so easily", "The walls are not the trouble here. Iron conducts, and at this speed the currents in it would make it hot at once.", "forgot-whirls"], ["A strong permanent magnet, so that the field is large", "A permanent magnet refuses to follow. Here everything has to turn over with each cycle.", "soft-and-hard"]],
            solution: ["The core must follow, so it has to be soft. That rules out a permanent magnet.", `At ${f} cycles a second the field changes very fast, and a fast change drives strong currents in every conductor.`, "Iron conducts well, a ferrite hardly at all. So take the ferrite."],
            sense: "Break an old charger open, and you find a small dark core that looks like stone.",
            because: "The same charger with an iron core would lose most of its power as heat before anything reached the phone.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} grinds a magnetic crystal with one very easy line into finer and finer powder, presses it together again and measures how strong a backward field it stands. From a certain fineness on it stands far more. Why?`,
            right: ["The grains are now too small to have walls", "A wall that creeps through is the easy way to turn a grain over. Without it only the hard way is left: all its spins have to turn over together."],
            wrong: [["The powder has more atoms in each cubic meter", "Pressed powder has a little less, because of the gaps between the grains. Packing is not the point.", "atoms-changed"], ["The walls slide better in small grains", "Then the powder would be easier to turn over. Here it is harder, because there are no walls left.", "soft-and-hard"]],
            solution: ["In a large grain a backward field needs only to push a wall across. That is easy.", "A wall costs energy for its area and saves outside field. In a very small grain it costs more than it saves, so there is none.", "Then the grain can turn over only as a whole, with all spins going through the hard direction at once. That takes a strong field."],
            sense: "This is how many permanent magnets are made: grind fine, line up the grains in a field, press, bake.",
            because: "Grind it even finer, to a few nanometers, and it gets easier again, because now the shaking of heat is enough to turn a whole grain over. So neither packing nor smoothness decides, but how the grain turns.",
          };
        },
        (r) => {
          const what = r.pick(["bends a strip of permalloy back and forth", "drops a ring of permalloy on the floor", "winds a coil too tightly around a permalloy core"]), who = r.pick(PEOPLE);
          return {
            question: `Permalloy, about 80 parts nickel and 20 parts iron, is very easy to magnetize. ${who} ${what}. Afterwards it is much harder to magnetize. What helps?`,
            right: ["Heating it and cooling it slowly, to undo the strain", "Strain in the crystals holds the walls. Heat lets the atoms slip back into good order, and the walls slide again."],
            wrong: [["Nothing, because its atoms have lost their magnetism", "The atoms are unharmed, and in a strong field it still gets as full as before. Only the walls are held.", "atoms-changed"], ["Magnetizing it strongly, so that it gets used to it", "That moves the walls once, with force. The strain that holds them stays.", "soft-and-hard"]],
            solution: ["Permalloy is so soft because in this mixture hardly any direction is hard, and it hardly stretches when it is magnetized.", "Bending and knocks leave strain and tangles in the crystals, and these hold the walls.", "Heat makes the atoms move enough to undo this. So it is heated again after every shaping."],
            sense: "That is why instruments with such cores carry a warning: do not drop.",
            because: "It works the other way too. To make steel magnetically harder, people cool it quickly from red heat, which leaves as much strain in it as possible.",
          };
        },
        (r) => {
          const place = r.pick(["in the core of a large transformer", "in the iron of a motor", "in the core of a welding set"]);
          return {
            question: `The iron ${place} is not one solid block. It is a stack of thin sheets, each with an insulating skin. The walls would slide just as well in a block. Why the sheets?`,
            right: ["They cut off currents that run around in the iron", "Iron conducts. In a block the changing field would drive large whirls of current, and these make heat."],
            wrong: [["Thin sheets are magnetized more strongly than a block", "Full iron is full at the same 2 teslas, in a sheet as in a block. The sheets are there against waste, not for strength.", "soft-and-hard"], ["The skins hold the walls, so that the iron keeps its magnetism", "A core should not keep anything. It has to follow the current.", "soft-and-hard"]],
            solution: ["There are two bills to pay in such a core: the area of the loop, and the currents that run around in the iron.", "A changing field drives these currents in circles around its direction. The larger the circle, the more voltage there is to drive it.", "The skins cut across these circles, so only narrow ones are left. With thin sheets that makes the second bill small."],
            sense: "The same currents are useful on an induction stove. There one wants the bottom of the pot to get hot.",
            because: "The sheets must lie along the field. Stack them across it, and each sheet would be a wide plate for the currents, and nothing would be won.",
          };
        },
        (r) => {
          const who = r.pick(["A smith", "A sailor of old times", "A curious child"]);
          return {
            question: `${who} holds a soft iron rod along the direction of the Earth's field and taps it with a hammer. Afterwards the rod is a weak magnet. Why does the tapping help here, when knocks weaken other magnets?`,
            right: ["The knocks free the walls, and the Earth's field moves them", "In both cases the knock only shakes walls loose. Where they move depends on the field outside."],
            wrong: [["The hammer puts magnetism into the rod", "A wooden hammer does it just as well. Nothing goes over from the hammer.", "atoms-changed"], ["The knocks line up the atoms, which were in disorder before", "The atoms were in order before, within each region. What was missing is that the regions agree.", "order-is-magnet"]],
            solution: ["The Earth's field pushes the walls a little, but they hang on obstacles and cannot follow.", "Each tap shakes some of them loose, and they move on in the direction in which the field pushes.", "So the regions along the Earth's field grow, and the rod becomes a weak magnet."],
            sense: "In old times compass needles could be renewed this way. Ships of iron become magnets while they are being hammered in the yard.",
            because: "Turn the rod to point east and west and tap again, and most of its magnetism goes away. The same knocks, and the opposite effect.",
          };
        },
        (r) => {
          const field = r.pick(["in a strong magnetic field", "between the poles of a strong electromagnet"]);
          return {
            question: `Alnico is melted, cast and then cooled slowly ${field}. While it cools, fine needles rich in iron and cobalt form in it. What is the field for?`,
            right: ["It makes all the needles grow along one direction", "A needle likes to stay magnetized along its length. A long thin grain has small poles far apart. To turn it over, all its spins must pass through the direction across."],
            wrong: [["It fills the alloy with magnetism while it is still soft", "An alloy cannot be filled. It is magnetized at the very end, in one strong pulse.", "atoms-changed"], ["It keeps the walls sliding, so that no flaws form", "For a permanent magnet sliding walls are just what one does not want.", "soft-and-hard"]],
            solution: ["For a permanent magnet you want grains without walls that are hard to turn over.", "A needle is hard to turn over because it would get large poles along its sides on the way.", "If the needles lay in all directions, only a part of each would count. The field makes them all grow the same way, so that they work together."],
            sense: "Without the field the same alloy is a much weaker magnet along any direction.",
            because: "Measure such a magnet across the direction of the field: there it is easy to magnetize and to undo. So what the field has given it is a direction, not a strength.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["An engineer", "A student", "A maker of disks"]);
          return {
            question: `${who} wants to put more data on a hard disk and makes each magnetic grain smaller and smaller. Below some 10 nanometers the disk begins to forget: after a few weeks bits have turned over by themselves. Why, when small grains are supposed to be stubborn?`,
            right: ["Heat can turn over a grain as small as that", "A tiny grain has so few spins that the shaking of heat can turn them over all at once. The barrier that holds a grain grows with its volume. Make it small enough, and heat gets over it now and then."],
            wrong: [["In such small grains new walls form and wander", "In a grain this small a wall pays even less than before. It turns over as a whole.", "soft-and-hard"], ["The atoms in a small grain lose their spins", "Each atom has its spin as before. The whole grain is still magnetized, only its direction jumps.", "atoms-changed"]],
            solution: ["Without walls a grain turns over only as a whole, through the hard direction. Each atom adds its small share to this barrier.", "Many atoms make a high barrier, and few atoms a low one.", "Heat gives a grain a kick of about k T, again and again. When the barrier is only some tens of k T, one kick in very many succeeds.", "So for smaller grains one needs a crystal whose easy line is even easier, so that each atom adds more."],
            sense: "That is the bargain of every disk: stubborn enough for years, and still weak enough for the writing head.",
            because: "Cool the same disk, and it remembers again. Neither walls nor lost spins would explain that, but a barrier against heat does.",
          };
        },
        (r) => {
          const speed = r.pick(["20,000", "25,000", "40,000"]);
          return {
            question: `On an induction stove a coil under the glass makes a field that goes back and forth ${speed} times a second. A pot of iron gets hot. A pot of ferrite, if there were one, would stay almost cold, though a magnet sticks to both. Why?`,
            right: ["Strong currents run in iron, and hardly any in ferrite", "Iron conducts well, and ferrite hardly at all. Here the currents that are waste in a transformer do the cooking."],
            wrong: [["Ferrite is not magnetic enough to feel the field", "A magnet sticks to it. It follows the field without trouble. It only hardly conducts.", "forgot-whirls"], ["In iron the walls stick, and in ferrite there are no walls", "Both have walls, and the loop does make some heat in iron. But at this speed the currents make most of it.", "one-part-only"]],
            solution: ["A changing magnetic field drives electric currents in circles, in everything that conducts.", "Iron conducts well. Its magnetism even draws the field into a thin layer at the bottom, where the currents run strongly and make heat.", "A ferrite resists a current millions of times better. The same field drives almost nothing in it."],
            sense: "For the same reason the coil under the glass sits on bars of ferrite: they guide the field and stay cool.",
            because: "A pot of copper conducts even better and is not magnetic at all. It too gets currents, but most stoves cannot heat it well, because the field is not drawn in and the resistance is too small. So both things count, magnetism and resistance.",
          };
        },
        (r) => {
          const use = r.pick(["headphones", "a wind turbine", "the motor of an electric car"]);
          return {
            question: `The magnets in ${use} are made of neodymium, iron and boron. Their grains are some micrometers wide, large enough for walls, and still they stand a very strong backward field. How is that possible?`,
            right: ["All walls were swept out, and new ones can hardly start", "A strong field drove the walls out when the magnet was made. Without a wall a grain can turn over only as a whole, and the crystal has one very easy line that holds it."],
            wrong: [["Their walls are held fast by a great many flaws, as in old steel", "That was the old way, and it was never very good. A flaw can even be the place where a new wall gets started.", "soft-and-hard"], ["The atoms are packed so tightly that nothing can move", "No atom has to move for a spin to turn. The packing is about as in other metals.", "atoms-changed"]],
            solution: ["A wall that is there makes it easy: it sweeps through the grain.", "When the magnet is made, a very strong field drives all walls out of the grains.", "To turn a grain over now, a wall must first be born. At its birth some spins have to stand across the very easy line, and this costs a lot.", "So the magnet holds out against fields that would undo steel a hundred times over."],
            sense: "The makers take great care that the borders of the grains are smooth, because a new wall would be born at a flaw there.",
            because: "Before it is magnetized for the first time, such a magnet is quite easy to magnetize. Its walls are still there then, and they slide well. Only after they are gone does it get stubborn.",
          };
        },
        (r) => {
          const [name, loop, cond] = r.pick([["A", "a very thin loop, and it conducts like a metal", "metal"], ["B", "a thin loop, and it hardly conducts at all", "stone"]] as const);
          const metal = cond === "metal";
          return {
            question: `Material ${name} has ${loop}. It is full at ${metal ? "2 teslas" : "0.4 tesla"}. Which job suits it best?`,
            right: [metal ? "The core of a large transformer at 50 cycles a second" : "The core of a small coil at 200,000 cycles a second", metal ? "At this slow pace it is enough to build the core from thin sheets, which hold the currents down. And a high B saves a lot of iron." : "It follows easily and drives no currents. That it is full early matters little, because each cycle has little to carry."],
            wrong: [[metal ? "The core of a small coil at 200,000 cycles a second" : "The core of a large transformer at 50 cycles a second", metal ? "At this speed a metal would be heated by its own currents, even as thin sheets." : "It would work, but it carries so little field that the transformer would have to be about five times as large.", metal ? "forgot-whirls" : "one-part-only"], ["A magnet that holds a cupboard door shut", "A thin loop means that it gives in at once. It would lose its magnetism with the first small field against it.", "soft-and-hard"]],
            solution: ["A thin loop means soft: good for following, bad for keeping. So no door magnet.", metal ? "It conducts. That is harmless only when the field changes slowly and the sheets are thin." : "It does not conduct. So even the fastest changes drive no currents in it.", metal ? "It carries 2 teslas, which counts where a lot of power has to go through at a slow pace." : "It carries only 0.4 tesla, so it is no good for large power at a slow pace."],
            sense: metal ? "This is silicon steel. Millions of tons of it hum in transformers." : "This is a ferrite, the dark stone in every charger.",
            because: metal ? "Halve the frequency and the heat from its currents goes down to a quarter. So a metal core gets better the slower the job." : "Double the frequency and the core can be about half as large for the same power. So a core that is full early gets better the faster the job.",
          };
        },
        (r) => {
          const mix = r.pick(["zinc", "a little zinc"]), who = r.pick(PEOPLE);
          return {
            question: `${who} reads that ${mix} makes some ferrites stronger magnets, though zinc has no lined-up electrons. "Then pure iron must get stronger with zinc too," ${who} says. Why is this wrong?`,
            right: ["In pure iron there are no atoms that pull the wrong way", "In a ferrite there are some, and zinc helps by taking their place. Where there are no opponents, it only takes away helpers."],
            wrong: [["It is right, because zinc passes its strength on to the iron", "Zinc has nothing to pass on. All its electrons are in pairs.", "atoms-changed"], ["Zinc cannot replace an iron atom in a metal", "It can, and people make such alloys. But each zinc atom only takes the place of a spin that was helping.", "one-part-only"]],
            solution: ["In a ferrite the spins in the small gaps stand against those in the large ones.", "Zinc likes the small gaps. An iron atom that was pulling the wrong way has to leave there and moves to the other side.", "So its 5 electrons change from minus to plus. The sum gets larger.", "In iron all spins of a region agree. Each zinc atom is only a gap in the ranks."],
            sense: "Take a player out of the other team, and your team gets better. Take one out of a team where all pull together, and it gets worse.",
            because: "Put far more zinc into the ferrite, and the gain is lost again: when too few iron atoms are left in the small gaps, there is nobody to hold the others in line.",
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
      idea: "turning-rod", level: 1, options: [{ mistake: "must-be-pushed", work: ["A field turns compass needles.", "So this field turns the rod."] }, null, { mistake: "must-be-pushed" }],
      solution: ["Ask who had turning momentum before. The rod hung at rest, but its lined-up electrons all have spin, and that is turning momentum along the rod.", "When the current is reversed, they turn over, and their turning momentum points the other way.", "The coil's field points straight along the rod, so it gives no twist about that line. The total must stay as it was.", "So the rod as a whole takes up what the electrons have changed. It turns."],
      sense: "It is the same as on a swivel chair with a spinning wheel in your hands: turn the wheel over, and you begin to turn, though nobody has touched you.",
    },
    // At its strongest, a cubic meter of nickel is a magnet of strength 5.1 × 10⁵ A·m².
    "pxhbj3": {
      idea: "count-spins", level: 2,
      typed: [
        { value: 0.6, why: "That is for one atom. The question is about 100 of them.", mistake: "stopped-early", work: ["5.6 × 10⁻²⁴ / (9.3 × 10⁻²⁴) = 0.6"] },
        { value: 166, why: "The last division was turned over. The question is how often one electron fits into the atom's magnet.", mistake: "upside-down", work: ["9.3 / 5.6 = 1.66", "1.66 × 100 = 166"] },
        { value: 600, why: "One power of ten is too many. Six electrons in each atom would be far more than iron has.", mistake: "power-slip", work: ["5.1 × 10⁵ / (9.1 × 10²⁸), read as 5.6 × 10⁻²³", "5.6 × 10⁻²³ / (9.3 × 10⁻²⁴) = 6, times 100"] },
        { value: 5.6, why: "5.6, in units of 10⁻²⁴ A·m², is the magnet of one atom. Now compare it with that of one electron.", mistake: "stopped-early", work: ["5.1 × 10⁵ / (9.1 × 10²⁸) = 5.6 × 10⁻²⁴"] },
      ],
      solution: ["Share the whole strength among the atoms: 5.1 × 10⁵ / (9.1 × 10²⁸) = 5.6 × 10⁻²⁴ A·m² for each. (The digits: 5.1 / 9.1 = 0.56. The tens: 5 − 28 = −23.)", "One electron is a magnet of 9.3 × 10⁻²⁴, so each atom shows 5.6 / 9.3 = 0.6 electrons.", "For 100 atoms that makes 60."],
      sense: "Iron has 220 for every 100 atoms, so nickel is the weaker magnet, and it is. That 0.6 is not a whole number is no mistake: the outer electrons belong to all atoms together.",
    },
    // Look again at Zener's idea. Suppose the wanderers liked to line up with the atoms' spins, and not against them.
    "1fel3q2": {
      idea: "messenger", level: 1, options: [{ mistake: "lost-sign", work: ["Against gave the same way.", "So with must give the opposite."] }, null, { mistake: "must-touch" }],
      solution: ["Let the first atom point up. The wanderer lines up with it, so it points up too.", "It comes to the second atom, and this one lines up with the wanderer: up.", "Both atoms point up, the same way.", "With \"against\" it was up, down, up. The message was turned over twice, and that brings it back."],
      sense: "It would come out opposite only if one of the two atoms treated the wanderer differently. But both are iron.",
    },
    // In some metal I times D is 0.8. Turning over a few spins does not pay. Could it pay to turn over very many at once?
    "1rbp3r0": {
      idea: "does-it-pay", level: 2, options: [{ mistake: "many-help", work: ["More spins turned, more pairs saved.", "So at some number it must pay."] }, { mistake: "many-help" }, null],
      solution: ["Write down both sides for n electrons: the gain is I n², the cost is n²/D.", "Divide the gain by the cost. The n² drops out, and I × D = 0.8 is left.", "So for every number of electrons only 0.8 of the cost comes back, as long as D stays the same. It never pays."],
      sense: "Try it: with 10 times as many electrons the gain is 100 times as large, and so is the cost.",
    },
    // In the simple theory, 83% of the full magnetization is left at 0.7 of the Curie temperature.
    "1g3e35z": {
      idea: "price-of-order", level: 1,
      typed: [
        { value: 17, why: "You let the energy go evenly with the order. It goes as the square of it.", mistake: "grows-evenly", work: ["100 − 83 = 17"] },
        { value: 68.9, why: "That is what is still to be paid. The question is what has been paid by then.", mistake: "stopped-early", work: ["0.83 × 0.83 = 0.689"] },
        { value: 8.9, why: "You took the root of 0.83 where the square belongs.", mistake: "upside-down", work: ["√0.83 = 0.911", "100 − 91.1 = 8.9"] },
        { value: 2.89, why: "You squared the 17% that are gone. But the energy goes as the square of the order that is still there.", mistake: "one-part-only", work: ["0.17 × 0.17 = 0.0289"] },
      ],
      solution: ["The energy that the order holds goes as the square of the magnetization.", "Left at this temperature: 0.83 × 0.83 = 0.689, so 68.9% of the energy is still held.", "Paid already: 100 − 68.9 = 31.1%."],
      sense: "It must be more than the 17% of the order that are gone. The first spins to fall out break ties with all the others, which are still in line.",
    },
    // Warm a magnet to 1% below its Curie temperature, so that 1 − T/T_c is 0.01.
    "16zmqvv": {
      idea: "price-of-order", level: 2,
      typed: [
        { value: 3, why: "0.03 is the square of the share. The root is still missing.", mistake: "stopped-early", work: ["3 × 0.01 = 0.03"] },
        { value: 10, why: "The 3 was left out before the root.", mistake: "one-part-only", work: ["√0.01 = 0.1"] },
        { value: 1, why: "You let the order go down evenly: 1% before the end, 1% left. In truth it holds on and then drops off steeply.", mistake: "grows-evenly", work: ["1% of the way is left, so 1% of the order"] },
        { value: 0.173, why: "The share is 0.173. In percent that is 17.3.", mistake: "power-slip", work: ["√0.03 = 0.173"] },
      ],
      solution: ["Near the Curie temperature the square of the share is 3 × (1 − T/T_c).", "Here that is 3 × 0.01 = 0.03.", "The share itself is the root: √0.03 = 0.173, or 17.3%."],
      sense: "Check it backward: 0.173 × 0.173 is 0.03. For iron 1% below means about 10 degrees below 770 °C, and a sixth of the order is still there.",
    },
    // A nickel magnet is heated to a little above its Curie temperature. Then it cools again, far from any other magnet.
    "1miezp1": {
      idea: "right-magnet", level: 1, options: [{ mistake: "order-is-magnet" }, { mistake: "atoms-changed" }, null],
      solution: ["Above the Curie temperature the spins point all ways. No trace of the old direction is left.", "On cooling the push between neighbors wins again, and they line up. This begins in many places at once.", "Each place picks its own direction, so there are many regions, and outside they cancel. It hardly acts as a magnet."],
      sense: "A nail from the drawer is in just this state: in order everywhere, and no magnet.",
    },
    // In a slab 1 cm thick the best stripes are 8 micrometers wide.
    "1in588g": {
      idea: "best-stripe", level: 1,
      typed: [
        { value: 32, why: "You let the width grow evenly with the thickness. It goes as the root.", mistake: "grows-evenly", work: ["8 × 4 = 32 µm"] },
        { value: 4, why: "You turned it around. In a thicker slab each wall is larger and costs more, so fewer walls and wider stripes are best.", mistake: "upside-down", work: ["8 / 2 = 4 µm"] },
        { value: 8, why: "You left the width as it was. But the walls run through the whole thickness, so their cost changes with it.", mistake: "one-part-only", work: ["The same iron, the same stripes"] },
        { value: 2, why: "2 is the factor by which the stripes get wider. The question is how wide they are.", mistake: "stopped-early", work: ["√4 = 2"] },
      ],
      solution: ["The slab is 4 times as thick.", "The best width goes as the square root of the thickness, and √4 = 2.", "So the stripes are twice as wide: 8 × 2 = 16 micrometers."],
      sense: "Check the balance: with walls 4 times as high but half as many, the walls cost twice as much. The field of stripes twice as wide costs twice as much too. The two are equal again.",
    },
    // Take a single crystal of iron and put H along the diagonal of a cube face.
    "1ih4scn": {
      idea: "easy-lines", level: 2,
      typed: [
        { value: 100, why: "All walls are gone, but every spin still leans 45° away from the field. Only its part along H is measured.", mistake: "arrows-as-numbers", work: ["No walls left, so 100%"] },
        { value: 50, why: "Half of the spins lean left and half lean right, but each of them has a part along H. That part is cos 45°, not one half. You get one half if you square it.", mistake: "upside-down", work: ["0.707² = 0.5"] },
        { value: 57.7, why: "That belongs to a field from corner to corner, where the edges lean 55° away. Along the diagonal of a face it is 45°.", mistake: "one-part-only", work: ["cos 54.74° = 0.577"] },
        { value: 0.707, why: "0.707 is the share. In percent that is 70.7.", mistake: "power-slip", work: ["cos 45° = 0.707"] },
      ],
      solution: ["In iron the cube edges are the easy lines. The diagonal of a face lies halfway between two of them, 45° from each.", "After the walls are gone, half of the spins lie along the one edge and half along the other.", "Of each spin the part along H counts, cos 45° = 0.707. The parts to the left and to the right cancel.", "So you measure 70.7% of the full magnetization."],
      sense: "By Pythagoras: one step along each of two edges makes a diagonal of √2 = 1.414. One step is 0.707 of that.",
    },
    // Which iron would you choose for a transformer?
    "12etgtx": {
      idea: "right-magnet", level: 1, options: [null, { mistake: "soft-and-hard" }, { mistake: "soft-and-hard" }],
      solution: ["The iron of a transformer is magnetized one way and then the other, 50 or 60 times a second.", "Each trip costs the area of its loop, in heat. In soft iron the walls slide, and the loop is thin.", "In hard steel they stick and jump, and the loop is fat. It would waste power and get very hot. So take soft iron."],
      sense: "At 10 A/m a core of 10 kg makes about 4 watts. At 300 A/m it would be about 130, day and night.",
    },
    // Why can a hard knock weaken a steel magnet?
    "1tyn20x": {
      idea: "right-magnet", level: 1, options: [{ mistake: "atoms-changed" }, null, { mistake: "atoms-changed" }],
      solution: ["A steel magnet works because its walls hang on flaws, at a place where one direction has the upper hand.", "If they were free, they would move to where the field outside is smallest, toward cancelling.", "A knock shakes the crystal, and some walls get over their obstacles and move that way. So the magnet gets weaker."],
      sense: "Magnetize it again, and it is as strong as before. That would be impossible if atoms had been broken or something had fallen out.",
    },
    // You grind a magnetic material into extremely fine grains and press them together.
    "1j8svuu": {
      idea: "right-magnet", level: 2, options: [{ mistake: "atoms-changed" }, { mistake: "soft-and-hard" }, null],
      solution: ["In a large grain a backward field only has to push a wall across. That is easy.", "A wall costs energy and saves outside field. In a very small grain it costs more than it saves, so there is none.", "Then all spins of the grain have to turn over at once, through the hard direction. That takes a very strong backward field."],
      sense: "Push a fold through a carpet, or drag the whole carpet at once: that is the difference.",
    },
    // In magnetite, each unit of three iron atoms has 5, 5 and 4 lined-up electrons.
    "148ugeu": {
      idea: "count-spins", level: 1,
      typed: [
        { value: 4, why: "That is what one really measures, because the two fives cancel. But the question says: if all of them pointed the same way.", mistake: "stopped-early", work: ["5 − 5 + 4 = 4"] },
        { value: 9, why: "One group of five was left out. There are three iron atoms in each unit.", mistake: "one-part-only", work: ["5 + 4 = 9"] },
        { value: 6, why: "You set the 4 against the two fives. Here all of them are supposed to point the same way.", mistake: "lost-sign", work: ["5 + 5 − 4 = 6"] },
      ],
      solution: ["\"If all of them pointed the same way\" means that all arrows count as plus.", "5 + 5 + 4 = 14 electron magnets for each unit.", "Measured is about 4.1. So they do not all point the same way: 5 − 5 + 4 = 4 fits."],
      sense: "The question is a test of an idea. You work out what it predicts, compare with the measurement, and drop it if the two are far apart, as 14 and 4.1 are.",
    },
    // You build a charger in which the current goes back and forth 100,000 times a second.
    "1fnfayf": {
      idea: "right-magnet", level: 2, options: [{ mistake: "forgot-whirls" }, null, { mistake: "soft-and-hard" }],
      solution: ["The core has to follow 100,000 cycles a second, so it must be soft. A neodymium magnet refuses to follow.", "A field that changes so fast drives strong currents around in every conductor. Iron conducts, so it would get hot, and the field would not even get deep into it.", "A ferrite hardly conducts, so there are almost no such currents. It carries less field than iron, but with so many cycles a small core is enough."],
      sense: "At 50 cycles a second you would decide the other way: there iron in thin sheets wins, because it carries more field.",
    },
  },
};
